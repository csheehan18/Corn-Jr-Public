/* Corn-Jr's 1M text-world model, run where the page is.

   GitHub Pages serves files and runs nothing, so the demo page cannot ask a
   server for a reply. At about a million parameters it does not need one:
   the whole model is one 4 MB file of float32, and a reply is a few
   milliseconds of the arithmetic below. Nothing a visitor types leaves the
   page, because there is nowhere for it to go.

   This file is a port, and a port can be wrong while looking right. So it
   is written to be read against the Python it copies, one piece each:

     Tokenizer   corn/wordtok.py  WordTokenizer (pieces, spell, encode)
     SpeltTokenizer  corn/spelltok.py  SpeltTokenizer (the word-first models)
     tidy        scripts/wordfirst_typed.py  tidy()
     flags       scripts/wordfirst_talk.py  rule_flags(), the best-of rules
     Session     corn/model.py    CornModel.forward, one position at a time
                                  against a key/value cache
     sample      corn/model.py    CornModel._sample_next (min_p included)
     Chat        scripts/probe_textworld_chats.py  decode(): the frame, the
                                  window and the stop the hand-read chats used;
                 replyOne: scripts/wordfirst_talk.py best_of(), one message
                                  and one reply, for a model.json whose
                                  `turns` is "one"
     parity      what holds the port to PyTorch: scripts/export_web_demo.py
                 writes prompts with PyTorch's answers, and this replays them

   Everything about a particular model -- shape, vocabulary, the ids that
   frame a conversation, the decode settings -- is read from model.json.
   No constant here belongs to a version of the world.

   What it implements and nothing else: learned or rotary (RoPE) positions,
   pre-LayerNorm without bias, exact GELU, tied embeddings. The export refuses
   a checkpoint built otherwise.

   No DOM in here: scripts/library/demo_parity.js runs this same file under
   node, and static/demo.js is the page. */
(function (root, factory) {
  "use strict";
  var api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.CornWeb = api;
  if (typeof WorkerGlobalScope !== "undefined" && typeof self !== "undefined" && self instanceof WorkerGlobalScope) {
    api._installWorker(self);
  }
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  // ---- the tokenizer ---------------------------------------------------------
  // corn/wordtok.py's PIECE. `u`, so a character outside the basic plane is one
  // piece as it is one code point in Python.
  var PIECE = / ?[A-Za-z]+| ?[^\sA-Za-z]|\n/gu;

  function escapeRe(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }
  function capitalize(s) { return s.charAt(0).toUpperCase() + s.slice(1).toLowerCase(); }

  function Tokenizer(spec) {
    this.table = spec.table;
    this.nSpecials = spec.n_specials;
    this.nWords = spec.n_words || spec.table.length;
    this.syllables = spec.syllables || [];
    this.syl = new Set(this.syllables);
    this.id = new Map();
    for (var i = 0; i < this.table.length; i++) this.id.set(this.table[i], i);
    var marks = this.table.slice(0, this.nSpecials).sort(function (a, b) { return b.length - a.length; });
    this.special = new RegExp("(" + marks.map(escapeRe).join("|") + ")");
  }

  // A name spelt from two-letter syllables, capital first, or null.
  Tokenizer.prototype.spell = function (piece) {
    var lead = piece.charAt(0) === " " ? " " : "";
    var w = piece.slice(lead.length);
    if (!this.syl.size || w.length < 4 || w.length % 2 || !/^[A-Z]/.test(w)) return null;
    var parts = [];
    for (var i = 0; i < w.length; i += 2) parts.push(w.slice(i, i + 2));
    if (!this.syl.has(parts[0].toLowerCase()) || parts[0] !== capitalize(parts[0])) return null;
    for (i = 1; i < parts.length; i++) if (!this.syl.has(parts[i])) return null;
    var ids = [this.id.get(lead + parts[0])];
    for (i = 1; i < parts.length; i++) ids.push(this.id.get(parts[i]));
    return ids;
  };

  function split(seg) {
    var got = seg.match(PIECE) || [], n = 0;
    for (var i = 0; i < got.length; i++) n += got[i].length;
    if (n !== seg.length) throw new Error("text the word tokenizer cannot split losslessly: " + seg.slice(0, 80));
    return got;
  }

  // Python's encode, exactly: markers split out, a piece outside the
  // vocabulary is an error. Used for parity; a visitor's line goes through
  // readLine instead.
  Tokenizer.prototype.encode = function (text) {
    var out = [], segs = text.split(this.special);
    for (var s = 0; s < segs.length; s++) {
      if (s % 2) { out.push(this.id.get(segs[s])); continue; }
      if (!segs[s]) continue;
      var ps = split(segs[s]);
      for (var i = 0; i < ps.length; i++) {
        var id = this.id.get(ps[i]);
        if (id !== undefined) { out.push(id); continue; }
        var sp = this.spell(ps[i]);
        if (!sp) throw new Error(JSON.stringify(ps[i]) + " is not in the vocabulary");
        Array.prototype.push.apply(out, sp);
      }
    }
    return out;
  };

  Tokenizer.prototype.decode = function (ids) {
    var s = "";
    for (var i = 0; i < ids.length; i++) s += this.table[ids[i]] || "";
    return s;
  };

  // ---- the spelt tokenizer (the 1M word-first models) -------------------------
  // corn/spelltok.py SpeltTokenizer: taught and common words one id each, any
  // other word of letters spelt from letter chunks, greedy longest match from
  // the left. The table is specials, whole pieces, then each chunk bare and
  // with its leading space. A piece that is not letters must be in the table.
  var APOS_PIECE = / ?[A-Za-z]+(?:'[A-Za-z]+)?| ?[^\sA-Za-z]|\n/gu;

  function SpeltTokenizer(spec) {
    this.kind = "spelt";
    this.table = spec.table;
    this.nSpecials = spec.n_specials;
    this.nWords = spec.n_words;              // specials + whole pieces: what a reader counts as his words
    this.chunks = spec.chunks;
    this.apostrophe = !!spec.apostrophe;
    this.space = !!spec.space;
    this.cleanNums = !!spec.clean_nums;
    this.syllables = [];
    this.id = new Map();
    for (var i = 0; i < this.nWords; i++) this.id.set(this.table[i], i);
    this.chunk = new Map();
    for (i = 0; i < this.chunks.length; i++) this.chunk.set(this.chunks[i], this.nWords + 2 * i);
    this.longest = this.chunks.reduce(function (a, c) { return Math.max(a, c.length); }, 0);
    var marks = this.table.slice(0, this.nSpecials).sort(function (a, b) { return b.length - a.length; });
    this.special = new RegExp("(" + marks.map(escapeRe).join("|") + ")");
  }

  SpeltTokenizer.prototype.spell = function (piece) {
    var lead = piece.charAt(0) === " ", w = lead ? piece.slice(1) : piece;
    if (!w || !/^[A-Za-z]+$/.test(w)) return null;
    var ids = [], i = 0;
    while (i < w.length) {
      for (var n = Math.min(this.longest, w.length - i); n > 0; n--) {
        var c = this.chunk.get(w.slice(i, i + n));
        if (c !== undefined) { ids.push(c + (lead && i === 0 ? 1 : 0)); i += n; break; }
      }
      if (n === 0) return null;
    }
    return ids;
  };

  function splitWith(re, seg) {
    var got = seg.match(re) || [], n = 0;
    for (var i = 0; i < got.length; i++) n += got[i].length;
    if (n !== seg.length) throw new Error("text the tokenizer cannot split losslessly: " + seg.slice(0, 80));
    return got;
  }

  // One piece to ids, or null when it is neither a whole piece nor spellable.
  SpeltTokenizer.prototype.piece = function (p) {
    var id = this.id.get(p);
    if (id !== undefined) return [id];
    var sp = this.spell(p);
    if (sp) return sp;
    if (this.apostrophe && p.indexOf("'") >= 0) {   // a contraction it does not keep: the plain split
      var parts = splitWith(PIECE, p), out = [];
      for (var i = 0; i < parts.length; i++) {
        var got = this.id.has(parts[i]) ? [this.id.get(parts[i])] : this.spell(parts[i]);
        if (!got) return null;
        Array.prototype.push.apply(out, got);
      }
      return out;
    }
    return null;
  };

  SpeltTokenizer.prototype.encode = function (text) {
    var out = [], segs = text.split(this.special), re = this.apostrophe ? APOS_PIECE : PIECE;
    for (var s = 0; s < segs.length; s++) {
      if (s % 2) { out.push(this.id.get(segs[s])); continue; }
      if (!segs[s]) continue;
      var ps = splitWith(re, segs[s]);
      for (var i = 0; i < ps.length; i++) {
        var got = this.piece(ps[i]);
        if (!got) throw new Error(JSON.stringify(ps[i]) + " is not in the vocabulary and is not a word to spell");
        Array.prototype.push.apply(out, got);
      }
    }
    return out;
  };

  SpeltTokenizer.prototype.decode = Tokenizer.prototype.decode;

  // A visitor's line: tidied the way scripts/wordfirst_talk.py tidies every
  // line before he reads it (the deck has no apostrophe and writes every user
  // line capitalised and closed), then encoded as plain text. What it cannot
  // read is a symbol outside his marks (a digit, an emoji): named, not sent.
  // Mirror of scripts/wordfirst_typed.py space_start(): when the line's first
  // word is a whole lower-case mid-line piece (" fridge"), pass it with a
  // leading space so training and decoding see the same id.
  function spaceStart(line, tok) {
    var ps = line.match(PIECE) || [];
    if (!ps.length) return line;
    var w = ps[0];
    if (!/^[A-Za-z]+$/.test(w) || !tok.id.has(" " + w.toLowerCase())) return line;
    return " " + w.toLowerCase() + line.slice(w.length);
  }

  SpeltTokenizer.prototype.readLine = function (text) {
    var clean = this.rawCasual ? tidyCasual(text) : tidy(text, this.cleanNums), ids = [], unknown = [];
    var coded = (clean && this.space) ? spaceStart(clean, this) : clean;
    var ps = coded ? splitWith(this.apostrophe ? APOS_PIECE : PIECE, coded) : [];
    for (var i = 0; i < ps.length; i++) {
      var got = this.piece(ps[i]);
      if (got) { Array.prototype.push.apply(ids, got); continue; }
      var w = ps[i].trim();
      if (unknown.indexOf(w) < 0) unknown.push(w);
    }
    return { ids: ids, unknown: unknown, text: clean, coded: coded };
  };

  // ---- the tidier: scripts/wordfirst_typed.py tidy(), step for step ----------
  var T_WHOLE = { "won't": "will not", "can't": "cannot", "i'm": "I am", "gonna": "going to", "wanna": "want to",
                  "kinda": "kind of", "gotta": "have to" };
  var T_BARE = { im: "I am", ive: "I have", dont: "do not", didnt: "did not", cant: "cannot", isnt: "is not",
                 couldnt: "could not", wouldnt: "would not", shouldnt: "should not", doesnt: "does not",
                 wasnt: "was not", werent: "were not", arent: "are not", havent: "have not", hasnt: "has not",
                 theyre: "they are", youre: "you are", thats: "that is", whats: "what is", theres: "there is" };
  var T_ENDINGS = [["n't", " not"], ["'re", " are"], ["'ll", " will"], ["'ve", " have"], ["'d", " would"],
                   ["'m", " am"], ["'s", " is"]];

  function keepCase(src, out) {
    if (out.indexOf("I ") === 0) return out;
    return /^[A-Z]/.test(src) ? out.charAt(0).toUpperCase() + out.slice(1) : out;
  }

  function tidyWord(w) {
    var low = w.toLowerCase();
    if (Object.prototype.hasOwnProperty.call(T_WHOLE, low)) return keepCase(w, T_WHOLE[low]);
    if (Object.prototype.hasOwnProperty.call(T_BARE, low)) return keepCase(w, T_BARE[low]);
    for (var i = 0; i < T_ENDINGS.length; i++) {
      var end = T_ENDINGS[i][0];
      if (low.length > end.length && low.slice(-end.length) === end) return w.slice(0, -end.length) + T_ENDINGS[i][1];
    }
    return w;
  }

  function cleanNumsText(s) {
    s = s.replace(/\u00d7/g, "*").replace(/\u00f7/g, "/").replace(/\u2212/g, "-");
    s = s.replace(/([,?!])([A-Za-z])/g, "$1 $2");
    s = s.replace(/([A-Za-z]),(\d)/g, "$1, $2");
    s = s.replace(/([?!])(\d)/g, "$1 $2");
    if (!/^tool\s*:/i.test(s)) {
      s = s.replace(/([\d\)])\s*[xX]\s*(?=[\d\(])/g, "$1 * ");
      s = s.replace(/([\d\)])\s*([+\-*/^=])\s*(?=[\d\(])/g, "$1 $2 ");
    } else {
      for (var j = 0; j < 2; j++) s = s.replace(/(\d)\s*([+=-])\s*(\d)/g, "$1 $2 $3");
    }
    s = s.replace(/(\d)\s*=(?=\s|$|[?.!])/g, "$1 =");
    s = s.replace(/\$\s+(\d)/g, "$$$1");
    s = s.replace(/(\d+(?:\.\d+)?)\s*\$/g, "$$$1");
    s = s.replace(/(\d)\s*%/g, "$1 percent");
    var unit = function (re, sg, pl) {
      s = s.replace(re, function (m, d, off, str) {
        return d + (d === "1" && (off === 0 || !/\d/.test(str.charAt(off - 1))) ? " " + sg : " " + pl);
      });
    };
    unit(/(\d)\s*(?:mins?|minutes?)\b/gi, "minute", "minutes");
    unit(/(\d)\s*(?:hrs?|hours?)\b/gi, "hour", "hours");
    unit(/(\d)\s*(?:secs?|seconds?)\b/gi, "second", "seconds");
    s = s.replace(/(\d)(am|pm)\b/gi, "$1 $2");
    if (/^tool\s*:/i.test(s)) {
      s = s.replace(/^tool\s*:\s*/i, "Tool: ");
      s = s.replace(/^(Tool:\s*\S+\s*-\s*)([a-z])/, function (m, a, b) { return a + b.toUpperCase(); });
      s = s.replace(/\bmessage\s*:\s*([a-z])/i, function (m, a) { return "Message: " + a.toUpperCase(); });
      s = s.replace(/\bmessage\s*:\s*/i, "Message: ");
    }
    return s;
  }

  var DOUBLE_KEEP_2 = new Set(("good cool too feel sleep still really pretty sorry coffee pizza boss hmm oof aww err " +
    "all off see need week food mood soon room book look took door poor free tree keep deep " +
    "miss mess less pass call fall tall wall well tell sell will fill kill bill full pull " +
    "add odd egg inn yay zzz happy funny sunny puppy bunny tummy yummy dizzy fuzzy").split(" "));

  function tidyCasual(line) {
    var s = line.replace(/[\u2019\u2018]/g, "'").replace(/[\u201c\u201d]/g, "").trim();
    if (!s) return s;
    s = s.replace(/\u2014/g, " - ").replace(/\u2013/g, " - ").replace(/\u2026/g, ".");
    s = s.replace(/\.{2,}/g, ".");
    s = s.replace(/\s*&\s*/g, " and ");
    s = s.replace(/(^|\s)(?::\)|:-\)|:D|:-D|;\)|;-\)|<3)(?=\s|$|[.!?])/g, "$1 haha");
    s = s.replace(/(^|\s)(?::\(|:-\(|:'\(|T_T)(?=\s|$|[.!?])/g, "$1 sad");
    s = cleanNumsText(s);
    s = s.replace(/[^A-Za-z0-9\s'.,?!:$+\-*/^()=_]/g, " ");
    s = s.replace(/(^|\s)'+|'+$/g, "$1");
    s = s.replace(/[A-Za-z]{3,}/g, function (w) {
      if (!/([A-Za-z])\1{2,}/.test(w)) return w;
      var c2 = w.replace(/([A-Za-z])\1{2,}/g, "$1$1");
      return DOUBLE_KEEP_2.has(c2.toLowerCase()) ? c2 : w.replace(/([A-Za-z])\1{2,}/g, "$1");
    });
    var letters = s.match(/[A-Za-z]/g) || [], alphaWords = s.match(/[A-Za-z]+/g) || [], ups = 0;
    for (var i = 0; i < letters.length; i++) if (letters[i] >= "A" && letters[i] <= "Z") ups++;
    if (alphaWords.length >= 2 && letters.length >= 4 && ups / letters.length >= 0.80 && !/^tool\s*:/i.test(s)) {
      s = s.toLowerCase().replace(/\bi\b/g, "I").replace(/\bi'(m|ve|ll|d)\b/g, function (m, g) { return "I'" + g; });
      s = s.charAt(0).toUpperCase() + s.slice(1);
    }
    s = s.replace(/\bi\b/g, "I").replace(/\s+/g, " ").trim().replace(/ +([,.?!])/g, "$1");
    return s;
  }

  var NUM_WORD_RE = /\b(?:zero|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety|hundred|thousand|half|quarter|plus|minus|times|divided|multiply|multiplied|subtract|add|sum|total|squared|cubed|power|budget|dollar|dollars|buck|bucks|cent|cents|price|cost|costs|percent|clock|noon|midnight|o'clock|oclock)\b/i;
  var PRONOUN_FOCUS = new Set(["him", "her", "them", "it", "us", "me", "you", "they", "he", "she"]);
  var NON_MOOD_PREFIX = ["self", "tool", "num", "ask", "mem", "hello", "bye", "thanks", "cant", "plain", "play", "read", "join"];

  function opener2(text) {
    var ws = words(text).map(function (w) { return w.toLowerCase(); });
    return ws.length >= 2 ? ws[0] + " " + ws[1] : (ws[0] || "");
  }

  function isDeterministicRead(read) {
    var rl = (read || "").trim().toLowerCase();
    return rl === "num" || rl.indexOf("num.") === 0 ||
           rl === "tool" || rl.indexOf("tool.") === 0 ||
           rl === "mem" || rl.indexOf("mem.") === 0 ||
           rl === "read" || rl.indexOf("read.") === 0 ||
           rl === "join" || rl.indexOf("join.") === 0;
  }

  var RECENT_KEY = "corn_recent_replies_v2";
  var GUARD_CONTENT_STOP = new Set(("that this with from have your what when where which there their about would could " +
    "should just really always still right here over into some more very much good nice great like make makes feel feels " +
    "want going know").split(" "));

  function loadRecentReplies() {
    try {
      if (typeof localStorage === "undefined") return [];
      var raw = localStorage.getItem(RECENT_KEY);
      var arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr.slice(-16) : [];
    } catch (e) { return []; }
  }
  function saveRecentReply(text) {
    try {
      if (typeof localStorage === "undefined" || !text) return;
      var arr = loadRecentReplies();
      arr.push(text.trim());
      localStorage.setItem(RECENT_KEY, JSON.stringify(arr.slice(-16)));
    } catch (e) {}
  }

  function guardClauses(text) {
    var out = new Set();
    String(text || "").split(/[.!?:\n,]+/).forEach(function (seg) {
      var norm = seg.trim().toLowerCase().replace(/\s+/g, " ");
      if (norm.length >= 20) out.add(norm);
    });
    return out;
  }

  function guardContentSet(text) {
    var out = new Set();
    words(text || "").forEach(function (w) {
      var low = w.toLowerCase().replace(/'/g, ""), st = stem(low);
      if (st.length >= 4 && !GUARD_CONTENT_STOP.has(low) && !GUARD_CONTENT_STOP.has(st)) out.add(st);
    });
    return out;
  }

  function normMsg(text) {
    return (text || "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
  }

  function everydayPenalty(read, reply, curUser, checkUser, prevReplies, _histUsers) {
    var pen = 0, rd = (read || "").trim(), rl = rd.toLowerCase();
    var isNonMood = false;
    for (var i = 0; i < NON_MOOD_PREFIX.length; i++) {
      var p = NON_MOOD_PREFIX[i];
      if (rl === p || rl.indexOf(p + ".") === 0 || rl.indexOf(p + " ") === 0) { isNonMood = true; break; }
    }
    if (!isNonMood && rl) {
      var parts = rl.split(".").map(function (x) { return x.trim(); }).filter(Boolean);
      if (parts.length >= 3) {
        var foc = parts[2].split(/\s+/)[0].replace(/[,?!]+$/g, "");
        if (/^[a-z]+$/.test(foc) && !PRONOUN_FOCUS.has(foc)) {
          var curSeen = new Set(), allSeen = new Set();
          words(curUser || "").forEach(function (w) {
            var lw = w.toLowerCase().replace(/'/g, "");
            curSeen.add(lw); curSeen.add(stem(lw));
          });
          words(checkUser || curUser || "").forEach(function (w) {
            var lw = w.toLowerCase().replace(/'/g, "");
            allSeen.add(lw); allSeen.add(stem(lw));
          });
          if (!allSeen.has(foc) && !allSeen.has(stem(foc))) pen -= 8.0;
          else if (!curSeen.has(foc) && !curSeen.has(stem(foc))) pen -= 4.0;
        }
      }
    }
    if ((rl === "num" || rl.indexOf("num.") === 0) && !(/\d/.test(curUser || "") || NUM_WORD_RE.test(curUser || ""))) {
      pen -= 10.0;
    }
    if (prevReplies && prevReplies.length && reply) {
      var recent = prevReplies.slice(-16).map(function (x) { return String(x || "").trim(); }).filter(Boolean);
      var rLow = reply.trim().toLowerCase(), rOp = opener2(reply);
      var rCl = guardClauses(reply), rCs = guardContentSet(reply);
      if (recent.some(function (pr) { return pr.toLowerCase() === rLow; })) {
        pen -= 10.0;
      } else {
        var hasSharedClause = false;
        for (var ci = 0; ci < recent.length && !hasSharedClause; ci++) {
          var pCl = guardClauses(recent[ci]);
          rCl.forEach(function (cl) { if (pCl.has(cl)) hasSharedClause = true; });
        }
        if (hasSharedClause) {
          pen -= 8.0;
        } else {
          var hasJaccard = false;
          if (rCs.size >= 4) {
            for (var ji = 0; ji < recent.length && !hasJaccard; ji++) {
              var pCs = guardContentSet(recent[ji]);
              if (pCs.size < 4) continue;
              var inter = 0;
              rCs.forEach(function (tok) { if (pCs.has(tok)) inter++; });
              var uni = rCs.size + pCs.size - inter;
              if (uni > 0 && inter / uni >= 0.48) hasJaccard = true;
            }
          }
          if (hasJaccard) pen -= 5.0;
          else if (rOp && rOp.indexOf(" ") > 0 && recent.slice(-8).some(function (pr) { return opener2(pr) === rOp; })) pen -= 3.5;
        }
      }
    }
    if (rl === "self. repeat" || rl.indexOf("self. repeat.") === 0 || rl.indexOf("self. repeat ") === 0) {
      pen -= 10.0;
    }
    if (rl.indexOf("self. fun.") === 0 || rl.indexOf("play. story.") === 0 || rl.indexOf("play. poem.") === 0) {
      var cparts = rl.split(".").map(function (x) { return x.trim(); }).filter(Boolean);
      if (cparts.length < 3 || !/^[a-z]+$/.test(cparts[2])) pen -= 10.0;
    }
    return pen;
  }

  function tidy(line, cleanNums) {
    var s = line.replace(/[’‘]/g, "'").trim();
    if (cleanNums) s = cleanNumsText(s);
    s = s.replace(/[A-Za-z]+(?:'[A-Za-z]+)?/g, tidyWord);
    s = s.replace(/\bhave have to\b/g, "have to");
    s = s.replace(/'/g, "");
    s = s.replace(/\bi\b/g, "I");
    s = s.replace(/\s+/g, " ").trim();
    s = s.replace(/ +([,.?!])/g, "$1");
    if (!s) return s;
    s = s.replace(/([.?!] )([a-z])/g, function (m, a, b) { return a + b.toUpperCase(); });
    s = s.charAt(0).toUpperCase() + s.slice(1);
    if (".?!".indexOf(s.charAt(s.length - 1)) < 0) s += ".";
    return s;
  }

  // ---- best of N: scripts/wordfirst_talk.py's rules, exact and model-free ----
  var WORD = /[A-Za-z]+(?:'[A-Za-z]+)?/g;
  var FUNCTION = new Set(("a an the and or but so if then than that this these those it its it's is am are was were be been " +
    "being do does did done have has had having i me my mine you your yours he him his she her hers we us our they them " +
    "their there here what who how why when where which to of in on at for from with by about as up out off over into not " +
    "no yes oh ah aw too very just really so all any some one more most much many can could will would should may might " +
    "must let us that's i'm you're what's well now still also").split(" "));

  function words(text) { return text.match(WORD) || []; }

  function stem(w) {
    w = w.toLowerCase();
    var ends = ["ing", "ed", "es", "s", "d"];
    for (var i = 0; i < ends.length; i++) {
      var s = ends[i];
      if (w.length - s.length >= 3 && w.slice(-s.length) === s) return w.slice(0, -s.length);
    }
    return w;
  }

  function pyCapitalize(w) { return w.charAt(0).toUpperCase() + w.slice(1).toLowerCase(); }

  // Rule (a): words of his reply that are neither whole pieces nor in the
  // user's line (case and one ending aside) nor words he says in his own deck.
  function speltWords(tok, said, user, text) {
    var have = new Set();
    words(user).forEach(function (w) { have.add(w.toLowerCase()); });
    Array.from(have).forEach(function (w) { have.add(stem(w)); });
    return words(text).filter(function (w) {
      var forms = [w, w.toLowerCase(), pyCapitalize(w)], whole = false;
      for (var i = 0; i < forms.length && !whole; i++) whole = tok.id.has(forms[i]) || tok.id.has(" " + forms[i]);
      var low = w.toLowerCase();
      return !whole && !have.has(low) && !said.has(low) && !have.has(stem(w)) && !said.has(stem(w));
    });
  }

  // Rule (b): three or more words said twice back to back, or one content word four times.
  function repeats(text) {
    var ws = words(text).map(function (w) { return w.toLowerCase(); }), k, i, j;
    for (k = 3; k <= Math.floor(ws.length / 2); k++) {
      for (i = 0; i + 2 * k <= ws.length; i++) {
        for (j = 0; j < k && ws[i + j] === ws[i + k + j]; j++);
        if (j === k) return true;
      }
    }
    var c = new Map();
    for (i = 0; i < ws.length; i++) if (!FUNCTION.has(ws[i])) c.set(ws[i], (c.get(ws[i]) || 0) + 1);
    return Array.from(c.values()).some(function (n) { return n >= 4; });
  }

  function flags(tok, said, user, text, ended) {
    var sp = speltWords(tok, said, user, text);
    return { a: sp.length > 0, b: repeats(text), c: !ended, spelt: sp };
  }

  // He was taught without contractions ("I am", "do not"), and has no
  // apostrophe to read one with. Only where the expansion is the one reading:
  // a possessive 's is left alone and reported.
  var CONTRACTED = [
    [/\b(can)['’]t\b/gi, "$1not"], [/\bwon['’]t\b/gi, "will not"], [/\b(\w+)n['’]t\b/gi, "$1 not"],
    [/\b(i)['’]m\b/gi, "$1 am"], [/\b(you|we|they)['’]re\b/gi, "$1 are"],
    [/\b(i|you|we|they)['’]ve\b/gi, "$1 have"], [/\b(i|you|we|they|it|he|she)['’]ll\b/gi, "$1 will"],
    [/\b(it|that|what|how|he|she|there|here|who|where)['’]s\b/gi, "$1 is"], [/\blet['’]s\b/gi, "let us"]
  ];

  // A visitor's line, read as kindly as it can be without changing what it
  // says: whitespace folded, contractions opened, and a word he knows only in
  // another case taken in that case ("hi" as "Hi", "i" as "I"). It is plain
  // text -- a typed "<|say|>" is characters and never a marker. Returns the
  // ids, the line as he reads it, and the words he cannot read at all. A name
  // is spelt only when it is written with its capital: lower case, an unknown
  // word that happens to split into syllables would be read as somebody. And
  // a word is looked up among the words only: the syllables have ids too, so
  // a line opening "do you" would otherwise read "do" as a piece of a name
  // (he answered "Nodo" -- first read of this port, 2026-12-01).
  Tokenizer.prototype.readLine = function (text) {
    var self = this;
    function known(s) { var id = self.id.get(s); return id !== undefined && id < self.nWords ? id : undefined; }
    var clean = text.replace(/\s+/g, " ").trim();
    if (!this.id.has("'") && !this.id.has(" '")) {
      for (var c = 0; c < CONTRACTED.length; c++) clean = clean.replace(CONTRACTED[c][0], CONTRACTED[c][1]);
    }
    var ps = clean ? split(clean) : [], words = clean ? clean.split(" ") : [], ids = [], unknown = [], word = 0;
    for (var i = 0; i < ps.length; i++) {
      var p = ps[i], lead = p.charAt(0) === " " && p.length > 1 ? " " : "", w = p.slice(lead.length);
      if (i && lead) word++;
      var tries = [p, lead + capitalize(w), lead + w.toLowerCase()], hit = null;
      for (var t = 0; t < tries.length && !hit; t++) {
        if (known(tries[t]) !== undefined) hit = [known(tries[t])];
        else if (t === 0) hit = this.spell(p);
      }
      if (hit) { Array.prototype.push.apply(ids, hit); continue; }
      // A word he has never seen is named as it was typed; a mark he cannot
      // read is named by the whole word it sits in ("dog's", not "'").
      var name = /^[A-Za-z]+$/.test(w) ? w : words[word];
      if (unknown.indexOf(name) < 0 && !unknown.some(function (u) { return u === words[word]; })) unknown.push(name);
    }
    return { ids: ids, unknown: unknown, text: unknown.length ? clean : this.decode(ids) };
  };

  // ---- the model -------------------------------------------------------------
  function floats(buffer) {
    var little = new Uint8Array(new Uint16Array([1]).buffer)[0] === 1;
    if (little) return new Float32Array(buffer);
    var view = new DataView(buffer), out = new Float32Array(buffer.byteLength / 4);
    for (var i = 0; i < out.length; i++) out[i] = view.getFloat32(4 * i, true);
    return out;
  }

  function Model(meta, buffer) {
    this.rawBuffer = buffer;
    var w = floats(buffer), last = meta.tensors[meta.tensors.length - 1];
    var total = last.offset + last.shape.reduce(function (a, b) { return a * b; }, 1);
    if (w.length !== total) throw new Error("model.bin holds " + w.length + " weights; model.json describes " + total);
    this.meta = meta;
    this.tok = meta.tokenizer.kind === "spelt" ? new SpeltTokenizer(meta.tokenizer) : new Tokenizer(meta.tokenizer);
    this.tok.rawCasual = !!meta.raw_casual;
    this.said = new Set(meta.said || []);
    this.oneLine = meta.turns === "one";
    this.multiWf = meta.turns === "multi" && (meta.tokenizer.kind === "spelt" || !!meta.reads || !!(meta.decode && meta.decode.best));
    this.posEnc = meta.pos_enc || "learned";
    this.ropeTheta = meta.rope_theta || 10000.0;
    this.C = meta.n_embd; this.H = meta.n_head; this.L = meta.n_layer;
    this.T = meta.block_size; this.V = meta.vocab_size; this.eps = meta.ln_eps;
    this.params = total;
    var t = {};
    meta.tensors.forEach(function (x) {
      t[x.name] = w.subarray(x.offset, x.offset + x.shape.reduce(function (a, b) { return a * b; }, 1));
    });
    this.wte = t["wte.weight"]; this.wpe = t["wpe.weight"]; this.lnf = t["ln_f.weight"];
    if (this.posEnc === "rope") {
      var D = this.C / this.H, half = D / 2;
      this.ropeCos = new Float64Array(this.T * D);
      this.ropeSin = new Float64Array(this.T * D);
      var inv = new Float64Array(half);
      for (var ri = 0; ri < half; ri++) inv[ri] = 1 / Math.pow(this.ropeTheta, (2 * ri) / D);
      for (var pos = 0; pos < this.T; pos++) {
        var rbase = pos * D;
        for (var rj = 0; rj < half; rj++) {
          var ang = pos * inv[rj], cs = Math.cos(ang), sn = Math.sin(ang);
          this.ropeCos[rbase + rj] = cs; this.ropeCos[rbase + half + rj] = cs;
          this.ropeSin[rbase + rj] = sn; this.ropeSin[rbase + half + rj] = sn;
        }
      }
    }
    this.blocks = [];
    for (var l = 0; l < this.L; l++) {
      var p = "blocks." + l + ".";
      this.blocks.push({ ln1: t[p + "ln_1.weight"], attn: t[p + "attn.c_attn.weight"], proj: t[p + "attn.c_proj.weight"],
                         ln2: t[p + "ln_2.weight"], fc: t[p + "mlp.c_fc.weight"], out: t[p + "mlp.c_proj.weight"] });
    }
    var need = this.posEnc === "rope" ? [this.wte, this.lnf] : [this.wte, this.wpe, this.lnf];
    this.blocks.forEach(function (b) { need.push(b.ln1, b.attn, b.proj, b.ln2, b.fc, b.out); });
    if (need.some(function (x) { return !x; })) throw new Error("model.json is missing a tensor this port reads");
  }

  // y = W x for a Linear's weight, (rows, cols) row-major, no bias.
  function matvec(W, rows, cols, x, y) {
    for (var r = 0, o = 0; r < rows; r++) {
      var s = 0;
      for (var c = 0; c < cols; c++) s += W[o++] * x[c];
      y[r] = s;
    }
  }

  // nn.LayerNorm(bias=False): the biased variance, eps inside the root.
  function layernorm(x, weight, eps, y) {
    var n = x.length, mean = 0, v = 0, i;
    for (i = 0; i < n; i++) mean += x[i];
    mean /= n;
    for (i = 0; i < n; i++) v += (x[i] - mean) * (x[i] - mean);
    var inv = 1 / Math.sqrt(v / n + eps);
    for (i = 0; i < n; i++) y[i] = (x[i] - mean) * inv * weight[i];
  }

  // erf by its Maclaurin series: F.gelu is the exact form, so an approximation
  // here would make every parity difference a question about erf. Past 4 it is
  // 1 to within 1.6e-8.
  function erf(z) {
    if (z >= 4) return 1;
    if (z <= -4) return -1;
    var z2 = z * z, term = z, sum = z;
    for (var n = 1; n < 120; n++) {
      term *= -z2 / n;
      var d = term / (2 * n + 1);
      sum += d;
      if (Math.abs(d) < 1e-17 * Math.abs(sum)) break;
    }
    return 1.1283791670955126 * sum;
  }

  // One conversation's cache: the keys and values of every position read so
  // far, so a new piece costs one position and not the whole window.
  function Session(model) {
    var m = this.m = model;
    this.ids = [];                       // what the cache holds, position by position
    this.K = []; this.V = [];
    for (var l = 0; l < m.L; l++) { this.K.push(new Float32Array(m.T * m.C)); this.V.push(new Float32Array(m.T * m.C)); }
    this.x = new Float64Array(m.C); this.h = new Float64Array(m.C); this.y = new Float64Array(m.C);
    this.qkv = new Float64Array(3 * m.C); this.mid = new Float64Array(4 * m.C);
    this.att = new Float64Array(m.T); this.out = new Float64Array(m.C);
    this.lg = new Float64Array(m.V);
  }

  // Read one more piece. Leaves the last block's output in this.x.
  Session.prototype.push = function (id) {
    var m = this.m, C = m.C, H = m.H, D = C / H, p = this.ids.length, x = this.x, h = this.h, y = this.y;
    if (p >= m.T) throw new Error("the window is full");
    var scale = 1 / Math.sqrt(D), i, t, d;
    if (m.posEnc === "rope") {
      for (i = 0; i < C; i++) x[i] = m.wte[id * C + i];
    } else {
      for (i = 0; i < C; i++) x[i] = m.wte[id * C + i] + m.wpe[p * C + i];
    }
    for (var l = 0; l < m.L; l++) {
      var b = m.blocks[l], K = this.K[l], V = this.V[l], qkv = this.qkv, att = this.att;
      layernorm(x, b.ln1, m.eps, h);
      matvec(b.attn, 3 * C, C, h, qkv);
      if (m.posEnc === "rope") {
        var half = D / 2, rb = p * D;
        for (var rh = 0; rh < H; rh++) {
          var qo = rh * D, ko = C + rh * D;
          for (d = 0; d < half; d++) {
            var cs = m.ropeCos[rb + d], sn = m.ropeSin[rb + d];
            var q0 = qkv[qo + d], q1 = qkv[qo + half + d];
            qkv[qo + d] = q0 * cs - q1 * sn;
            qkv[qo + half + d] = q1 * cs + q0 * sn;
            var k0 = qkv[ko + d], k1 = qkv[ko + half + d];
            qkv[ko + d] = k0 * cs - k1 * sn;
            qkv[ko + half + d] = k1 * cs + k0 * sn;
          }
        }
      }
      for (i = 0; i < C; i++) { K[p * C + i] = qkv[C + i]; V[p * C + i] = qkv[2 * C + i]; }
      for (var hd = 0; hd < H; hd++) {
        var o = hd * D, top = -Infinity, sum = 0;
        for (t = 0; t <= p; t++) {
          var s = 0, kb = t * C + o;
          for (d = 0; d < D; d++) s += qkv[o + d] * K[kb + d];
          att[t] = s * scale;
          if (att[t] > top) top = att[t];
        }
        for (t = 0; t <= p; t++) { att[t] = Math.exp(att[t] - top); sum += att[t]; }
        for (d = 0; d < D; d++) y[o + d] = 0;
        for (t = 0; t <= p; t++) {
          var a = att[t] / sum, vb = t * C + o;
          for (d = 0; d < D; d++) y[o + d] += a * V[vb + d];
        }
      }
      matvec(b.proj, C, C, y, this.out);
      for (i = 0; i < C; i++) x[i] += this.out[i];
      layernorm(x, b.ln2, m.eps, h);
      matvec(b.fc, 4 * C, C, h, this.mid);
      for (i = 0; i < 4 * C; i++) this.mid[i] = 0.5 * this.mid[i] * (1 + erf(this.mid[i] * Math.SQRT1_2));
      matvec(b.out, C, 4 * C, this.mid, this.out);
      for (i = 0; i < C; i++) x[i] += this.out[i];
    }
    this.ids.push(id);
  };

  // The next-word scores after the last piece read (the tied output layer).
  Session.prototype.logits = function () {
    var m = this.m, out = new Float64Array(m.V);
    layernorm(this.x, m.lnf, m.eps, this.h);
    matvec(m.wte, m.V, m.C, this.h, out);
    return out;
  };

  // Allocation-free greedy argmax over the tied output layer (for high-speed swarm scanning).
  Session.prototype.topToken = function () {
    var m = this.m;
    layernorm(this.x, m.lnf, m.eps, this.h);
    matvec(m.wte, m.V, m.C, this.h, this.lg);
    return argmax(this.lg);
  };

  // How much of the cache is still good for this window: positions are
  // absolute and attention is causal, so everything up to the first id that
  // differs. The last piece is always read again, to leave its output in x.
  Session.prototype.keep = function (ids) {
    var n = 0;
    while (n < this.ids.length && n < ids.length - 1 && this.ids[n] === ids[n]) n++;
    this.ids.length = n;
    return n;
  };

  // corn/model.py _sample_next + standard nucleus (top_p): temperature, top_k,
  // min_p (relative to peak probability), and top_p (cumulative nucleus mass),
  // always keeping at least the top-1 token so creative sampling stays coherent.
  function sample(logits, temperature, topK, rng, minP, topP) {
    var n = logits.length, k = Math.min(topK || n, n), temp = Math.max(temperature, 1e-6);
    var sorted = Float64Array.from(logits).sort(), thresh = sorted[n - k], top = sorted[n - 1];
    if (minP) thresh = Math.max(thresh, top + temp * Math.log(minP));
    var cand = [], sum = 0, i, best = 0;
    for (i = 0; i < n; i++) {
      if (logits[i] > logits[best]) best = i;
      if (logits[i] >= thresh) {
        var w = Math.exp((logits[i] - top) / temp);
        cand.push([i, w]);
        sum += w;
      }
    }
    if (!cand.length) return best;
    if (topP && topP > 0 && topP < 1 && cand.length > 1) {
      cand.sort(function (a, b) { return b[1] - a[1]; });
      var cut = topP * sum, acc = 0, kept = [];
      for (i = 0; i < cand.length; i++) {
        kept.push(cand[i]);
        acc += cand[i][1];
        if (acc >= cut) break;
      }
      cand = kept;
      sum = acc;
    }
    var r = rng() * sum;
    for (i = 0; i < cand.length; i++) {
      r -= cand[i][1];
      if (r < 0) return cand[i][0];
    }
    return cand[0][0];
  }

  function argmax(a) { var b = 0; for (var i = 1; i < a.length; i++) if (a[i] > a[b]) b = i; return b; }

  // ---- a conversation --------------------------------------------------------
  // scripts/probe_textworld_chats.py decode(), which is how his chats were
  // read by hand: the history opens at the frame's boundary and header, he
  // reads its last (block_size - max_new) ids, a reply stops at the first
  // marker he writes, and what he wrote goes back into the history as the ids
  // he wrote. A long chat loses its start, as it did when it was measured.
  function Chat(model, rng) {
    this.m = model; this.s = new Session(model); this.rng = rng || Math.random;
    this.window = model.T - model.meta.decode.max_new - (model.meta.decode.read_extra || 0);
    this.reset();
  }

  Chat.prototype.reset = function () {
    this.hist = this.m.meta.frame.open.slice();
    this.turnStarts = [this.hist.length];
    this.turnTexts = [];
    this.replyTexts = [];
    this.viewStart = 0;
    this.s.ids.length = 0;
  };

  // The first position of the history he still reads.
  Chat.prototype.view = function () {
    if (this.m.oneLine) return this.hist.length;
    if (this.m.multiWf) return this.viewStart;
    return Math.max(0, this.hist.length - this.window);
  };

  // One candidate reply to the prompt in `ids`: drawn at `how`, scored as
  // scripts/wordfirst_talk.py score() scores it -- the mean log-probability,
  // at temperature 1, of each piece he wrote and of the end marker. A reply
  // stops at the first marker; only <|end|> counts as ended (rule c).
  Chat.prototype.draw = function* (ids, how) {
    var m = this.m, s = this.s, out = [], lp = 0, n = 0, ended = false, i;
    var reads = !!m.meta.reads, limit = m.meta.decode.max_new + (m.meta.decode.read_extra || 0);
    // Two-phase decoding: keep `<|obs|>` routing greedy so skill tags never
    // drift, allow controlled key sampling only after creative key prefixes
    // (`self. fun.`, `play. story.`, `play. poem.`), then switch to creative
    // nucleus + min-p sampling after `<|say|>`.
    var twoPhase = !how.greedy && !!how.twoPhase && reads;
    var curHow = twoPhase ? { greedy: true } : how, seenSay = !reads;
    for (i = s.keep(ids); i < ids.length; i++) s.push(ids[i]);
    for (var k = 0; k < limit && s.ids.length <= m.T; k++) {
      var lg = s.logits(), top = lg[argmax(lg)], z = 0;
      for (i = 0; i < lg.length; i++) z += Math.exp(lg[i] - top);
      var t = curHow.greedy ? argmax(lg) : sample(lg, curHow.temperature, curHow.top_k, this.rng, curHow.min_p, curHow.top_p);
      lp += lg[t] - top - Math.log(z); n++;
      var piece = m.tok.table[t];
      if (piece.indexOf("<|") === 0 && !(reads && piece === "<|say|>")) {
        ended = piece === "<|end|>";
        if (!ended) { lp -= lg[t] - top - Math.log(z); n--; }
        break;
      }
      if (!seenSay && piece === "<|say|>") {
        seenSay = true;
        if (twoPhase) {
          var obsLow = m.tok.decode(out).trim().toLowerCase();
          if (obsLow.indexOf("self. fun") === 0) {
            curHow = { greedy: true };
          } else if (obsLow.indexOf("play. story") === 0 || obsLow.indexOf("play. poem") === 0) {
            curHow = { temperature: 0.55, top_k: 24, top_p: 0.88, min_p: 0.22 };
          } else {
            curHow = { temperature: 0.78, top_k: 40, top_p: 0.90, min_p: 0.12 };
          }
        }
      }
      out.push(t);
      if (!seenSay && twoPhase) {
        var partialObs = m.tok.decode(out).trim().toLowerCase();
        if (partialObs === "self. fun." || partialObs === "play. story." || partialObs === "play. poem.") {
          curHow = { temperature: 0.90, top_k: 32, top_p: 0.92, min_p: 0.05 };
        } else if (partialObs.indexOf("self. fun.") === 0 || partialObs.indexOf("play. story.") === 0 || partialObs.indexOf("play. poem.") === 0) {
          curHow = { greedy: true };
        }
      }
      if (s.ids.length >= m.T) break;
      s.push(t);
      if (k % 12 === 11) yield -1;
    }
    var readIds = [], replyIds = out;
    if (reads) {
      var sayId = m.tok.id.get("<|say|>"), si = out.indexOf(sayId);
      if (si >= 0) { readIds = out.slice(0, si); replyIds = out.slice(si + 1); }
      else { readIds = out; replyIds = []; }
    }
    return { ids: out, readIds: readIds, replyIds: replyIds, ended: ended, score: n ? lp / n : -Infinity };
  };

  function obsFamily(read) {
    var rl = (read || "").trim().toLowerCase();
    if (!rl) return "";
    var parts = rl.split(".").map(function (x) { return x.trim(); }).filter(Boolean);
    if (!parts.length) return "";
    if ((parts[0] === "self" || parts[0] === "play") && parts.length >= 2) return parts[0] + "." + parts[1];
    return parts[0];
  }

  // Word-first reply with best-of-N scoring: single-turn (`oneLine`) or
  // multi-turn (`multiWf`, sliding cleanly on complete turn boundaries so
  // earlier `<|obs|>` notes stay intact and never produce half-turns).
  // Yields -1 while he works, then the kept reply's ids. this.last says what
  // he weighed.
  Chat.prototype.replyOne = function* (lineIds, userText) {
    var m = this.m, f = m.meta.frame, d = m.meta.decode, tok = m.tok, reads = !!m.meta.reads;
    var cur = f.user.concat(lineIds, reads ? f.obs : f.say);
    var useGuards = !!m.meta.everyday_guards;
    var ids, checkUser = userText;
    if (m.multiWf) {
      // Keep multi-turn history inside the model's trained effective window
      // (at most 5 prior turns and 220 tokens when guards are active) so long
      // chats slide cleanly without drifting into untrained RoPE distances.
      var maxCtx = useGuards ? Math.min(this.window, 220) : this.window;
      var maxPriorTurns = useGuards ? 5 : Infinity;
      var ti = Math.max(0, (this.turnStarts.length - 1) - maxPriorTurns);
      while (ti < this.turnStarts.length - 1 &&
             f.open.length + (this.hist.length - this.turnStarts[ti]) + cur.length > maxCtx) ti++;
      var start = this.turnStarts[ti];
      this.viewStart = ti === 0 ? 0 : start;
      ids = f.open.concat(this.hist.slice(start), cur);
      if (this.turnTexts.length > ti) checkUser = this.turnTexts.slice(ti).join(" ") + " " + userText;
    } else {
      ids = f.open.concat(cur);
    }
    var best = d.best || 0, cands = [];
    var effBest = useGuards ? Math.max(best || 6, 8) : best;
    var sampHow = useGuards
      ? { temperature: 0.78, top_k: 40, top_p: 0.90, min_p: 0.12, twoPhase: true }
      : { temperature: d.temperature, top_k: d.top_k, top_p: d.top_p, min_p: d.min_p };
    var hows = effBest ? [{ greedy: true }] : [];
    for (var k = 0; k < (effBest || 1); k++) hows.push(sampHow);
    var antiRepReplies = useGuards ? loadRecentReplies().concat(this.replyTexts) : this.replyTexts;
    for (k = 0; k < hows.length; k++) {
      var c = yield* this.draw(ids, hows[k]);
      c.idx = k;
      c.read = reads ? tok.decode(c.readIds).trim() : "";
      c.text = tok.decode(c.replyIds).trim();
      c.flags = flags(tok, m.said, checkUser, c.text, c.ended);
      c.guardPen = useGuards ? everydayPenalty(c.read, c.text, userText, checkUser, antiRepReplies, this.turnTexts) : 0;
      c.adjScore = c.score + c.guardPen;
      cands.push(c);
      yield -1;
      // Fast-path exact deterministic skills (math, tools, name recall) directly from greedy cand[0]
      if (k === 0 && useGuards && isDeterministicRead(c.read) && c.ended && c.text) break;
    }
    var ok = cands.filter(function (c) { return !(c.flags.a || c.flags.b || c.flags.c); });
    var pool = ok.length ? ok : cands, pick = pool[0];
    pool.forEach(function (c) { if (c.adjScore > pick.adjScore) pick = c; });
    if (useGuards && !isDeterministicRead(pick.read)) {
      var greedyFam = cands[0] && cands[0].guardPen === 0 ? obsFamily(cands[0].read) : "";
      var seenTxt = new Set(), sampledClean = [];
      pool.forEach(function (c) {
        var key = (c.text || "").trim().toLowerCase();
        if (c.idx > 0 && c.guardPen === 0 && key && c.ended && !seenTxt.has(key)) {
          if (greedyFam && obsFamily(c.read) !== greedyFam) return;
          seenTxt.add(key);
          sampledClean.push(c);
        }
      });
      // Coherence-gated Boltzmann selection: keep only sampled candidates within
      // a tight log-prob margin of the best clean score so creative variety is
      // preserved without ever picking low-probability word salad.
      var cleanPool = sampledClean.length ? sampledClean : pool.filter(function (c) { return c.guardPen === 0 && c.text && c.ended; });
      if (cleanPool.length) {
        var bestClean = -Infinity;
        cleanPool.forEach(function (c) { if (c.adjScore > bestClean) bestClean = c.adjScore; });
        var coherent = cleanPool.filter(function (c) { return c.adjScore >= bestClean - 0.22; });
        if (coherent.length === 1) {
          pick = coherent[0];
        } else if (coherent.length > 1) {
          var wSum = 0, ws = coherent.map(function (c) {
            var w = Math.exp((c.adjScore - bestClean) / 0.08);
            wSum += w;
            return w;
          });
          var rPick = this.rng() * wSum;
          pick = coherent[0];
          for (var ci = 0; ci < coherent.length; ci++) {
            rPick -= ws[ci];
            if (rPick < 0) { pick = coherent[ci]; break; }
          }
        }
      }
      saveRecentReply(pick.text);
    }
    this.last = { cands: cands, pick: cands.indexOf(pick), nonePass: !ok.length, read: pick.read || "" };
    if (m.multiWf) {
      this.hist = this.hist.concat(cur, pick.ids, f.end);
      this.turnTexts.push(userText);
      this.replyTexts.push(pick.text || "");
      this.turnStarts.push(this.hist.length);
    } else {
      this.hist = ids.concat(pick.ids, f.end);
    }
    for (k = 0; k < pick.replyIds.length; k++) yield pick.replyIds[k];
  };

  // One exchange, as a generator so the page can show each piece as he writes
  // it: yields -1 while he is reading a long history, then each id of his
  // reply. Returns after the reply is closed in the history.
  Chat.prototype.reply = function* (lineIds, userText) {
    if (this.m.oneLine || this.m.multiWf) { yield* this.replyOne(lineIds, userText || this.m.tok.decode(lineIds)); return; }
    var m = this.m, f = m.meta.frame, d = m.meta.decode, s = this.s;
    this.hist = this.hist.concat(f.user, lineIds, f.say);
    var ids = this.hist.slice(-this.window);
    for (var i = s.keep(ids); i < ids.length; i++) {
      s.push(ids[i]);
      if ((ids.length - i) % 48 === 0) yield -1;
    }
    for (var n = 0; n < d.max_new && s.ids.length < m.T; n++) {
      var t = sample(s.logits(), d.temperature, d.top_k, this.rng);
      if (m.tok.table[t].indexOf("<|") === 0) break;
      s.push(t);
      this.hist.push(t);
      yield t;
    }
    this.hist = this.hist.concat(f.end);
  };

  // ---- parity ----------------------------------------------------------------
  // Replays parity.json: each line must encode to Python's ids; each prompt's
  // next-word scores must be PyTorch's to `tol`; and reading PyTorch's greedy
  // continuation back, each of its words must be this port's top word too (or
  // within `tol` of it -- two scores that close are a tie, not a difference).
  function parity(model, ref, tol) {
    tol = tol || 1e-3;
    var out = { lines: ref.encode.length, prompts: ref.forward.length, longest: 0, worst: 0, bad: [] };
    ref.encode.forEach(function (e) {
      var got;
      try { got = model.tok.encode(e.text); } catch (err) { got = [String(err.message)]; }
      if (got.join() !== e.ids.join()) out.bad.push("encode " + JSON.stringify(e.text) + ": " + got.join(" ") + ", not " + e.ids.join(" "));
    });
    ref.forward.forEach(function (f, k) {
      var s = new Session(model), i, lg, diff = 0;
      for (i = 0; i < f.ids.length; i++) s.push(f.ids[i]);
      lg = s.logits();
      if (lg.length !== f.logits.length) { out.bad.push("prompt " + k + ": " + lg.length + " scores, not " + f.logits.length); return; }
      for (i = 0; i < lg.length; i++) diff = Math.max(diff, Math.abs(lg[i] - f.logits[i]));
      out.worst = Math.max(out.worst, diff);
      out.longest = Math.max(out.longest, f.ids.length);
      if (!(diff <= tol)) out.bad.push("prompt " + k + ": scores differ by " + diff.toFixed(5));
      for (i = 0; i < f.greedy.length && s.ids.length < model.T; i++) {
        if (i) lg = s.logits();
        var gap = lg[argmax(lg)] - lg[f.greedy[i]];
        if (!(gap <= tol)) { out.bad.push("prompt " + k + ": word " + i + " of the continuation is " + gap.toFixed(5) + " under this port's choice"); break; }
        s.push(f.greedy[i]);
      }
    });
    // The word-first models' extras: the tidier, the best-of rules, and the
    // score each greedy reply gets (scripts/wordfirst_talk.py, run in Python).
    (ref.tidy || []).forEach(function (e) {
      var got = model.meta.raw_casual ? tidyCasual(e.typed) : tidy(e.typed, !!model.meta.clean_nums);
      if (got !== e.tidied) out.bad.push("tidy " + JSON.stringify(e.typed) + ": " + JSON.stringify(got) + ", not " + JSON.stringify(e.tidied));
    });
    (ref.flags || []).forEach(function (e) {
      var got = flags(model.tok, model.said, e.user, e.text, true);
      if (got.a !== e.a || got.b !== e.b) out.bad.push("rules on " + JSON.stringify(e.text) + ": a " + got.a + " b " + got.b + ", not a " + e.a + " b " + e.b);
    });
    (ref.scored || []).forEach(function (e, k) {
      var chat = new Chat(model), it = chat.draw(e.ids, { greedy: true }), n;
      while (!(n = it.next()).done);
      var c = n.value;
      if (c.ids.join() !== e.reply.join() || c.ended !== e.ended) out.bad.push("greedy reply " + k + ": " + model.tok.decode(c.ids) + ", not " + model.tok.decode(e.reply));
      else if (!(Math.abs(c.score - e.score) <= tol)) out.bad.push("greedy reply " + k + " scores " + c.score.toFixed(5) + ", not " + e.score.toFixed(5));
      else out.worst = Math.max(out.worst, Math.abs(c.score - e.score));
      out.prompts++;
    });
    out.ok = !out.bad.length && out.prompts > 0;
    return out;
  }

  // ---- loading ---------------------------------------------------------------
  // model.json is always revalidated; model.bin is asked for by its hash, so
  // a swapped model is never paired with a cached copy of the last one.
  function load(metaUrl, binUrl) {
    return fetch(metaUrl, { cache: "no-cache" }).then(function (r) {
      if (!r.ok) throw new Error(metaUrl + ": " + r.status);
      return r.json();
    }).then(function (meta) {
      return fetch(binUrl + "?v=" + String(meta.sha256 || "").slice(0, 12)).then(function (r) {
        if (!r.ok) throw new Error(binUrl + ": " + r.status);
        return r.arrayBuffer();
      }).then(function (buf) { return new Model(meta, buf); });
    });
  }

  // Isolated single-turn greedy check for binary tool descriptions (does not
  // alter the active multi-turn chat history). Mirrors scripts/probe_tools.py.
  function checkTool(model, lineIds) {
    var f = model.meta.frame, d = model.meta.decode, tok = model.tok;
    var tail = model.meta.reads ? f.obs : f.say;
    var ids = f.open.concat(f.user, lineIds, tail);
    var s = new Session(model), i, out = [];
    var limit = (d.max_new || 48) + (d.read_extra || 36);
    for (i = 0; i < ids.length; i++) s.push(ids[i]);
    for (var k = 0; k < limit && s.ids.length <= model.T; k++) {
      var t = argmax(s.logits());
      var piece = tok.table[t];
      if (piece.indexOf("<|") === 0 && !(model.meta.reads && piece === "<|say|>")) break;
      out.push(t);
      if (s.ids.length >= model.T) break;
      s.push(t);
    }
    var read = "", reply = "";
    if (model.meta.reads) {
      var sayId = tok.id.get("<|say|>"), si = out.indexOf(sayId);
      if (si >= 0) { read = tok.decode(out.slice(0, si)).trim(); reply = tok.decode(out.slice(si + 1)).trim(); }
      else { read = tok.decode(out).trim(); }
    } else {
      reply = tok.decode(out).trim();
    }
    var ol = read.toLowerCase(), verdict = "other";
    if (ol.indexOf("tool.") === 0) {
      if (/\byes$/.test(ol)) verdict = "yes";
      else if (/\bno$/.test(ol)) verdict = "no";
    }
    return { read: read, reply: reply, verdict: verdict };
  }

  // ---- Document Window Swarm & Iterative Note Synthesis (corn/swarm.py) ------
  var SWARM_STOPWORDS = new Set(("a an the is are was were be been being do does did have has had will would can " +
    "could should may might in on at to for of with by from about as into what where when who whom which how why " +
    "much many and or but if then than that this these those it its they them their there here any all total " +
    "overall document page file notes text mention mentioned according").split(" "));
  var SWARM_WORD_RX = /[A-Za-z0-9]+(?:'[A-Za-z]+)?/g;
  var SWARM_SENT_SPLIT_RX = /(?<=[.!?])\s+|\n+/;

  function swarmCleanText(raw) {
    var s = String(raw || "").replace(/\r\n/g, "\n").replace(/\r/g, "\n");
    s = s.replace(/\$\s*(\d+(?:\.\d+)?)/g, function (_m, d) { return d + (d === "1" ? " dollar" : " dollars"); });
    s = s.replace(/;/g, ",").replace(/%/g, " percent");
    s = s.replace(/[\[{]/g, "(").replace(/[\]}]/g, ")");
    s = s.replace(/\|/g, ",").replace(/#/g, " ");
    s = tidyCasual(s);
    s = s.replace(/\s*-\s*(?=[.,?!:)]|$)/g, "");
    s = s.replace(/\(\s*\)/g, "");
    s = s.replace(/\s+/g, " ").trim();
    if (s && ".?!".indexOf(s.charAt(s.length - 1)) < 0) s += ".";
    return s;
  }

  function swarmCleanQuestion(rawQ) {
    var s = swarmCleanText(rawQ);
    if (s.slice(-1) === ".") s = s.slice(0, -1) + "?";
    return s;
  }

  function swarmEncodeSafe(tok, text) {
    if (!text) return [];
    if (tok.kind !== "spelt") {
      try { return tok.encode(text); } catch (e) { return tok.readLine(text).ids; }
    }
    var re = tok.apostrophe ? APOS_PIECE : PIECE;
    var ps = text.match(re) || [], out = [];
    for (var i = 0; i < ps.length; i++) {
      var got = tok.piece(ps[i]);
      if (got) Array.prototype.push.apply(out, got);
    }
    return out;
  }

  function swarmFormatReadUser(question, chunk, tok) {
    var line = "Read: " + swarmCleanQuestion(question) + " Text: " + swarmCleanText(chunk);
    return (tok.kind === "spelt" && tok.space) ? spaceStart(line, tok) : line;
  }

  function swarmFormatNotesUser(notes, question, tok) {
    var q = swarmCleanQuestion(question), body;
    if (!notes || !notes.length) {
      body = "none.";
    } else {
      var parts = [];
      for (var i = 0; i < Math.min(notes.length, 6); i++) {
        var nc = tidyCasual(notes[i]).trim().replace(/[.?!]+$/, "");
        parts.push("(" + (i + 1) + ") " + nc);
      }
      body = parts.join(" ") + ".";
    }
    var line = "Notes: " + body + " Ask: " + q;
    return (tok.kind === "spelt" && tok.space) ? spaceStart(line, tok) : line;
  }

  var SWARM_META_HDR_RX = /^(?:from|to|cc|bcc|date|sent|subject)\s*:.+$/i;
  var SWARM_PURE_TITLE_RX = /^(?:#{1,6}\s+.+|\d+[.)]\s+[A-Z][^\n.?!]{1,68}|[A-Z0-9][A-Z0-9\s&/\-(),]{3,72}|[A-Z][A-Za-z0-9\s&/\-(),'’]{2,64})$/;

  function swarmStripSectionHeaders(para) {
    var lines = String(para || "").split(/\n+/).map(function (l) { return l.trim(); }).filter(Boolean);
    if (lines.length <= 1) return String(para || "").trim().replace(/^#{1,6}\s+/, "");
    var kept = [];
    for (var i = 0; i < lines.length; i++) {
      var ln = lines[i];
      if (SWARM_META_HDR_RX.test(ln)) continue;
      if (i === 0 && ".?!".indexOf(ln.slice(-1)) < 0 && SWARM_PURE_TITLE_RX.test(ln)) continue;
      kept.push(ln.replace(/^#{1,6}\s+/, ""));
    }
    return kept.length ? kept.join(" ") : lines[lines.length - 1].replace(/^#{1,6}\s+/, "");
  }

  function swarmChunkDocument(text, tok, opts) {
    opts = opts || {};
    var winTok = opts.windowTokens || 168;
    var ovTok = opts.overlapTokens || 32;
    var mergeTok = opts.mergeParaTokens || 28;
    var raw = String(text || "").replace(/\r\n/g, "\n").replace(/\r/g, "\n");
    var rawParas = raw.split(/\n\s*\n/).map(function (p) { return p.trim(); }).filter(Boolean);
    if (!rawParas.length) {
      var c = swarmCleanText(raw);
      if (!c) return { windows: [], docTokens: 0, windowTokens: [] };
      var cLen = swarmEncodeSafe(tok, c).length;
      return { windows: [c], docTokens: cLen, windowTokens: [cLen] };
    }

    function paraPieces(p) {
      var pNorm = swarmStripSectionHeaders(p);
      var out = [], sents = pNorm.split(SWARM_SENT_SPLIT_RX);
      for (var si = 0; si < sents.length; si++) {
        var st = sents[si];
        var stC = st && st.trim() ? swarmCleanText(st) : "";
        if (!stC || stC === ".") continue;
        var nIds = swarmEncodeSafe(tok, " " + stC).length;
        if (nIds <= winTok) {
          out.push([stC, nIds]);
        } else {
          var ws = stC.split(/\s+/), curW = [], curN = 0;
          for (var wi = 0; wi < ws.length; wi++) {
            var wn = swarmEncodeSafe(tok, " " + ws[wi]).length;
            if (curW.length && curN + wn > winTok - 4) {
              var sub = swarmCleanText(curW.join(" "));
              out.push([sub, swarmEncodeSafe(tok, " " + sub).length]);
              curW = [ws[wi]]; curN = wn;
            } else {
              curW.push(ws[wi]); curN += wn;
            }
          }
          if (curW.length) {
            var sub2 = swarmCleanText(curW.join(" "));
            out.push([sub2, swarmEncodeSafe(tok, " " + sub2).length]);
          }
        }
      }
      return out;
    }

    var totalDocTokens = 0, windows = [], winTokCounts = [], bufSents = [], bufTok = 0;
    for (var pi = 0; pi < rawParas.length; pi++) {
      var pieces = paraPieces(rawParas[pi]);
      if (!pieces.length) continue;
      var pTok = 0;
      for (var k = 0; k < pieces.length; k++) pTok += pieces[k][1];
      totalDocTokens += pTok;

      if (pTok <= winTok) {
        if (bufSents.length && (bufTok + pTok <= mergeTok)) {
          for (k = 0; k < pieces.length; k++) bufSents.push(pieces[k][0]);
          bufTok += pTok;
        } else {
          if (bufSents.length) { windows.push(bufSents.join(" ")); winTokCounts.push(bufTok); }
          bufSents = pieces.map(function (x) { return x[0]; });
          bufTok = pTok;
        }
      } else {
        if (bufSents.length) {
          windows.push(bufSents.join(" ")); winTokCounts.push(bufTok);
          bufSents = []; bufTok = 0;
        }
        var idx = 0, nP = pieces.length;
        while (idx < nP) {
          var curS = [], curT = 0, j = idx;
          while (j < nP && (!curS.length || curT + pieces[j][1] <= winTok)) {
            curS.push(pieces[j][0]); curT += pieces[j][1]; j++;
          }
          windows.push(curS.join(" ")); winTokCounts.push(curT);
          if (j >= nP) break;
          var backTok = 0, nextI = j;
          while (nextI > idx + 1 && backTok + pieces[nextI - 1][1] <= ovTok) {
            nextI--; backTok += pieces[nextI][1];
          }
          idx = Math.max(idx + 1, nextI);
        }
      }
    }
    if (bufSents.length) { windows.push(bufSents.join(" ")); winTokCounts.push(bufTok); }
    return { windows: windows, docTokens: totalDocTokens, windowTokens: winTokCounts };
  }

  function swarmSharedOverlap(prevWin, curWin) {
    if (!prevWin || !curWin) return "";
    var lim = Math.min(prevWin.length, curWin.length, 360);
    for (var k = lim; k > 11; k--) {
      var pref = curWin.slice(0, k);
      if (prevWin.slice(-k) === pref) return pref;
    }
    return "";
  }

  function swarmPreskim(windows, query, maxWindows) {
    var all = windows.map(function (w, i) { return { index: i, text: w }; });
    if (!maxWindows || maxWindows <= 0 || windows.length <= maxWindows) return all;
    var qWords = (String(query || "").match(SWARM_WORD_RX) || []).map(function (w) { return w.toLowerCase(); });
    var qTerms = qWords.filter(function (w) { return w.length >= 2 && !SWARM_STOPWORDS.has(w); });
    if (!qTerms.length) return all.slice(0, maxWindows);
    var qPrefSet = new Set();
    qTerms.forEach(function (t) { if (t.length >= 5) qPrefSet.add(t.slice(0, 4)); });
    var qPrefs = Array.from(qPrefSet);

    var nDocs = windows.length, docSets = [], docPref = [], df = {}, pfDf = {};
    qTerms.forEach(function (t) { df[t] = 0; });
    qPrefs.forEach(function (p) { pfDf[p] = 0; });

    for (var i = 0; i < nDocs; i++) {
      var ws = new Set(), ps = new Set();
      var matches = windows[i].match(SWARM_WORD_RX) || [];
      for (var m = 0; m < matches.length; m++) {
        var lw = matches[m].toLowerCase();
        ws.add(lw);
        if (lw.length >= 5) ps.add(lw.slice(0, 4));
      }
      docSets.push(ws); docPref.push(ps);
      Object.keys(df).forEach(function (t) { if (ws.has(t)) df[t]++; });
      Object.keys(pfDf).forEach(function (p) { if (ps.has(p)) pfDf[p]++; });
    }

    var scored = [];
    for (i = 0; i < nDocs; i++) {
      var sc = 0, wsI = docSets[i], psI = docPref[i];
      for (var ti = 0; ti < qTerms.length; ti++) {
        var t = qTerms[ti];
        if (wsI.has(t)) sc += Math.log(1 + (nDocs - df[t] + 0.5) / (df[t] + 0.5));
      }
      for (var pi2 = 0; pi2 < qPrefs.length; pi2++) {
        var p = qPrefs[pi2];
        if (psI.has(p)) sc += 0.35 * Math.log(1 + (nDocs - pfDf[p] + 0.5) / (pfDf[p] + 0.5));
      }
      scored.push({ sc: sc, idx: i });
    }
    scored.sort(function (a, b) { return b.sc !== a.sc ? b.sc - a.sc : a.idx - b.idx; });
    var topIdxs = scored.slice(0, maxWindows).map(function (x) { return x.idx; }).sort(function (a, b) { return a - b; });
    return topIdxs.map(function (idx) { return { index: idx, text: windows[idx] }; });
  }

  var SWARM_CARRIER = new Set(("spent budget dollars dollar total left city where room people person team home " +
    "office stationed price cost fee time day date same place location coach captain professor dr chef director " +
    "pastor aunt uncle cousin grandma grandpa lives arrives percent field court studio hall confirmed paid crew " +
    "specialists laptops volunteers seats boxes attendees miles hours held used").split(" "));

  function swarmStemS(w) {
    var s = w.toLowerCase().replace(/'/g, "");
    if (s.length > 4 && s.slice(-1) === "s" && s.slice(-2) !== "ss") return s.slice(0, -1);
    return s;
  }

  function swarmTokMatch(a, b) {
    return a === b || (a.length >= 5 && b.length >= 5 && a.slice(0, 5) === b.slice(0, 5));
  }

  function swarmInVocabPref(t, wordSet, rawArr) {
    if (wordSet.has(t)) return true;
    if (t.length >= 5) {
      var p5 = t.slice(0, 5);
      for (var i = 0; i < rawArr.length; i++) {
        if (rawArr[i].slice(0, 5) === p5) return true;
      }
    }
    return false;
  }

  var SWARM_STRUCTURAL_CAPS = new Set(("project projects room rooms field fields court studio hall " +
    "aunt uncle cousin grandma grandpa coach captain professor dr chef director pastor " +
    "monday tuesday wednesday thursday friday saturday sunday january february march april " +
    "may june july august september october november december").split(" "));
  var SWARM_GENERIC_Q_WORDS = new Set(("time begin begins began start starts started arrive arrives " +
    "scheduled located held cost costs charge charges much many each person people split " +
    "equally among left after across visits combined remain remaining list listed taking place").split(" "));

  function swarmVerifyGroundedHit(obs, fact, chunk, query) {
    if (!fact || /^\s*\//.test(fact)) return false;
    var cWords = new Set(), cRaw5Set = new Set();
    ((String(chunk || "").match(SWARM_WORD_RX)) || []).forEach(function (rawW) {
      var lw = rawW.toLowerCase();
      if (lw.slice(-2) === "'s") {
        var base = lw.slice(0, -2);
        cWords.add(base); cWords.add(swarmStemS(base));
        if (base.length >= 5) cRaw5Set.add(base);
      }
      var clean = lw.replace(/'/g, "");
      cWords.add(clean); cWords.add(swarmStemS(clean));
      if (clean.length >= 5) cRaw5Set.add(clean);
    });
    var cRaw5 = Array.from(cRaw5Set);

    var qWords = new Set(), qRaw5Set = new Set(), qProper = [], qDistinctive = [];
    if (query) {
      var rawQToks = String(query || "").match(SWARM_WORD_RX) || [];
      for (var qi = 0; qi < rawQToks.length; qi++) {
        var rawQw = rawQToks[qi];
        var isCap = rawQw.charAt(0) >= "A" && rawQw.charAt(0) <= "Z";
        var lqw = rawQw.toLowerCase();
        var qbase = lqw.slice(-2) === "'s" ? lqw.slice(0, -2) : lqw.replace(/'/g, "");
        var qstem = swarmStemS(qbase);
        qWords.add(qbase); qWords.add(qstem);
        if (qbase.length >= 5) qRaw5Set.add(qbase);
        if (qi > 0 && isCap && qbase.length >= 2 && !SWARM_STRUCTURAL_CAPS.has(qbase) && !SWARM_STRUCTURAL_CAPS.has(qstem)) {
          if (qProper.indexOf(qstem) < 0) qProper.push(qstem);
        }
        if (qstem.length >= 4 && !SWARM_STOPWORDS.has(qstem) && !SWARM_STOPWORDS.has(qbase) &&
            !SWARM_GENERIC_Q_WORDS.has(qstem) && !SWARM_GENERIC_Q_WORDS.has(qbase)) {
          if (qDistinctive.indexOf(qstem) < 0) qDistinctive.push(qstem);
        }
      }
    }
    var qRaw5 = Array.from(qRaw5Set);
    if (query) {
      if (qProper.length && !qProper.some(function (qp) { return swarmInVocabPref(qp, cWords, cRaw5); })) return false;
      if (!qProper.length && qDistinctive.length && !qDistinctive.some(function (qd) { return swarmInVocabPref(qd, cWords, cRaw5); })) return false;
    }

    var m = String(obs || "").trim().match(/^read\.\s*check\.\s*([^/.]+?)\s*\/\s*([^/.]+?)\./i);
    if (m) {
      var a = m[1].toLowerCase().replace(/[^a-z0-9 ]+/g, "").trim();
      var b = m[2].toLowerCase().replace(/[^a-z0-9 ]+/g, "").trim();
      if (!a || !b) return false;
      var normToks = function (str) {
        return str.split(/\s+/).filter(function (w) { return w.length >= 2; })
          .map(swarmStemS).filter(function (w) { return !SWARM_STOPWORDS.has(w); });
      };
      var aArr = normToks(a), bArr = normToks(b);
      var bInQ = (!query) || bArr.some(function (bt) { return swarmInVocabPref(bt, qWords, qRaw5); });
      if (bInQ) {
        var matchedAnchor = false;
        for (var ia = 0; ia < aArr.length && !matchedAnchor; ia++) {
          for (var ib = 0; ib < bArr.length; ib++) {
            var at = aArr[ia], bt = bArr[ib];
            if (!swarmTokMatch(at, bt)) continue;
            var inC = swarmInVocabPref(at, cWords, cRaw5) || swarmInVocabPref(bt, cWords, cRaw5);
            var inQ = (!query) || swarmInVocabPref(bt, qWords, qRaw5) || swarmInVocabPref(at, qWords, qRaw5);
            if (inC && inQ) { matchedAnchor = true; break; }
          }
        }
        if (!matchedAnchor) return false;
      } else {
        if (qProper.length) {
          if (!qProper.every(function (qp) { return swarmInVocabPref(qp, cWords, cRaw5); })) return false;
        } else if (qDistinctive.length) {
          var needN = Math.min(2, qDistinctive.length);
          var hitsN = qDistinctive.filter(function (qd) { return swarmInVocabPref(qd, cWords, cRaw5); }).length;
          if (hitsN < needN) return false;
        } else {
          return false;
        }
      }
    }

    var fTokens = ((String(fact || "").match(SWARM_WORD_RX)) || []).map(function (w) { return w.toLowerCase(); });
    if (!fTokens.length) return false;
    var cleanFtoks = [];
    for (var j = 0; j < fTokens.length; j++) {
      var rawFw = fTokens[j];
      var fw = rawFw.slice(-2) === "'s" ? rawFw.slice(0, -2) : rawFw.replace(/'/g, "");
      cleanFtoks.push(fw);
      if (SWARM_CARRIER.has(fw) || SWARM_STOPWORDS.has(fw)) continue;
      if (/^\d+$/.test(fw)) {
        if (!cWords.has(fw)) return false;
        continue;
      }
      var fws = swarmStemS(fw);
      if (fws.length <= 2) continue;
      if (!cWords.has(fw) && !cWords.has(fws)) return false;
    }

    if (query && (" " + String(query).toLowerCase() + " ").indexOf(" or ") < 0 && !/\d/.test(fact)) {
      var nonStop = cleanFtoks.filter(function (fw2) { return !SWARM_STOPWORDS.has(fw2); });
      if (nonStop.length && nonStop.every(function (fw2) { return qWords.has(fw2) || qWords.has(swarmStemS(fw2)); })) {
        return false;
      }
    }
    return true;
  }

  function swarmParseReadObs(obs, chunk, query) {
    var s = String(obs || "").trim().replace(/\.+$/, "");
    if (!s || s === "skip" || /\. skip$/.test(s) || s.indexOf("read. skip") === 0) {
      var checked = s.indexOf("read. check.") === 0;
      return { kind: "skip", checked: checked, fact: "", need: null };
    }
    var body = "";
    var hi = s.indexOf(". hit.");
    if (hi >= 0) body = s.slice(hi + 6).trim();
    else if (s.indexOf("hit.") === 0) body = s.slice(4).trim();
    else return { kind: "skip", checked: s.indexOf("read. check.") === 0, fact: "", need: null };

    var needQ = null;
    var ni = body.indexOf(". need.");
    if (ni >= 0) {
      var factPart = body.slice(0, ni).trim();
      var needPart = body.slice(ni + 7).trim().replace(/[.?!]+$/, "");
      body = factPart;
      needQ = needPart || null;
    }
    body = body.replace(/\.+$/, "").trim();
    if (!body) return { kind: "skip", checked: true, fact: "", need: null };
    if (chunk !== undefined && chunk !== null && !swarmVerifyGroundedHit(s, body, chunk, query)) {
      return { kind: "skip", checked: false, fact: "", need: null };
    }
    return { kind: "hit", checked: true, fact: body, need: needQ };
  }

  function swarmReadWindow(model, session, query, chunk) {
    var s = session || new Session(model);
    var f = model.meta.frame, tok = model.tok;
    var uLine = swarmFormatReadUser(query, chunk, tok);
    var uIds = swarmEncodeSafe(tok, uLine);
    var tail = model.meta.reads ? f.obs : f.say;
    var maxPrompt = model.T - 72 - f.open.length - f.user.length - tail.length;
    if (uIds.length > maxPrompt) uIds = uIds.slice(0, Math.max(1, maxPrompt));
    var ids = f.open.concat(f.user, uIds, tail);

    var endId = tok.id.get("<|end|>"), sayId = tok.id.get("<|say|>"), nlId = tok.id.get("\n");
    var skipId = tok.id.get(" skip");
    for (var i = s.keep(ids); i < ids.length; i++) s.push(ids[i]);

    var out = [], genToks = 0, maxNew = Math.min(68, model.T - s.ids.length);
    for (var k = 0; k < maxNew; k++) {
      var t = s.topToken();
      genToks++;
      if (t === endId || t === sayId || t === nlId) break;
      out.push(t);
      if (t === skipId || s.ids.length >= model.T) break;
      s.push(t);
    }
    var obsTxt = tok.decode(out).trim();
    var parsed = swarmParseReadObs(obsTxt, chunk, query);
    var status = parsed.kind === "hit" ? "hit" : (parsed.checked ? "decoy" : "skip");
    return {
      status: status,
      obs: obsTxt,
      fact: parsed.fact,
      need: parsed.need,
      genTokens: genToks,
      promptTokens: ids.length
    };
  }

  function swarmSynthesize(model, session, notes, question) {
    var s = session || new Session(model);
    var f = model.meta.frame, tok = model.tok;
    var uLine = swarmFormatNotesUser(notes, question, tok);
    var uIds = swarmEncodeSafe(tok, uLine);
    var tail = model.meta.reads ? f.obs : f.say;
    var maxPrompt = model.T - 88 - f.open.length - f.user.length - tail.length;
    if (uIds.length > maxPrompt) uIds = uIds.slice(0, Math.max(1, maxPrompt));
    var ids = f.open.concat(f.user, uIds, tail);

    var endId = tok.id.get("<|end|>"), sayId = tok.id.get("<|say|>");
    for (var i = s.keep(ids); i < ids.length; i++) s.push(ids[i]);

    var out = [], genToks = 0, maxNew = Math.min(84, model.T - s.ids.length);
    for (var k = 0; k < maxNew; k++) {
      var t = s.topToken();
      genToks++;
      if (t === endId) break;
      out.push(t);
      if (s.ids.length >= model.T) break;
      s.push(t);
    }
    var joinObs = "", answer = "";
    var si = out.indexOf(sayId);
    if (si >= 0) {
      joinObs = tok.decode(out.slice(0, si)).trim();
      answer = tok.decode(out.slice(si + 1)).trim();
    } else {
      joinObs = tok.decode(out).trim();
    }
    return { joinObs: joinObs, answer: answer, genTokens: genToks, prompt: uLine };
  }

  function _installWorker(scope) {
    var wModel = null, wSession = null;
    scope.onmessage = function (ev) {
      var msg = ev.data || {};
      try {
        if (msg.type === "init") {
          wModel = new Model(msg.meta, msg.buffer);
          wSession = new Session(wModel);
          scope.postMessage({ type: "ready" });
          return;
        }
        if (!wModel) throw new Error("Worker model not initialized");
        if (msg.type === "readWindow") {
          var t0 = performance.now();
          var res = swarmReadWindow(wModel, wSession, msg.query, msg.chunk);
          var ms = performance.now() - t0;
          scope.postMessage({
            type: "windowDone",
            jobId: msg.jobId,
            wave: msg.wave,
            windowIdx: msg.windowIdx,
            query: msg.query,
            res: res,
            ms: ms
          });
          return;
        }
        if (msg.type === "synthesize") {
          var t1 = performance.now();
          var syn = swarmSynthesize(wModel, wSession, msg.notes, msg.question);
          var ms2 = performance.now() - t1;
          scope.postMessage({
            type: "synthDone",
            jobId: msg.jobId,
            res: syn,
            ms: ms2
          });
          return;
        }
      } catch (err) {
        scope.postMessage({ type: "error", jobId: msg.jobId, error: String(err && err.message ? err.message : err) });
      }
    };
  }

  return { Tokenizer: Tokenizer, SpeltTokenizer: SpeltTokenizer, Model: Model, Session: Session, Chat: Chat,
           sample: sample, argmax: argmax, tidy: tidy, tidyCasual: tidyCasual, everydayPenalty: everydayPenalty,
           flags: flags, parity: parity, load: load, checkTool: checkTool,
           SWARM_STOPWORDS: SWARM_STOPWORDS, swarmCleanText: swarmCleanText, swarmCleanQuestion: swarmCleanQuestion,
           swarmChunkDocument: swarmChunkDocument, swarmSharedOverlap: swarmSharedOverlap, swarmPreskim: swarmPreskim,
           swarmParseReadObs: swarmParseReadObs, swarmReadWindow: swarmReadWindow, swarmSynthesize: swarmSynthesize,
           _installWorker: _installWorker };
});
