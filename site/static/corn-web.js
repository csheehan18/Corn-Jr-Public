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
  var NON_MOOD_PREFIX = ["self", "tool", "num", "ask", "mem", "hello", "bye", "thanks", "cant", "plain", "play"];

  function opener2(text) {
    var ws = words(text).map(function (w) { return w.toLowerCase(); });
    return ws.length >= 2 ? ws[0] + " " + ws[1] : (ws[0] || "");
  }

  function isDeterministicRead(read) {
    var rl = (read || "").trim().toLowerCase();
    return rl === "num" || rl.indexOf("num.") === 0 ||
           rl === "tool" || rl.indexOf("tool.") === 0 ||
           rl === "mem" || rl.indexOf("mem.") === 0;
  }

  var RECENT_KEY = "corn_recent_replies_v1";
  function loadRecentReplies() {
    try {
      if (typeof localStorage === "undefined") return [];
      var raw = localStorage.getItem(RECENT_KEY);
      var arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr.slice(-6) : [];
    } catch (e) { return []; }
  }
  function saveRecentReply(text) {
    try {
      if (typeof localStorage === "undefined" || !text) return;
      var arr = loadRecentReplies();
      arr.push(text.trim());
      localStorage.setItem(RECENT_KEY, JSON.stringify(arr.slice(-6)));
    } catch (e) {}
  }

  function normMsg(text) {
    return (text || "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
  }

  function everydayPenalty(read, reply, curUser, checkUser, prevReplies, histUsers) {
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
      var recent = prevReplies.slice(-2), rLow = reply.trim().toLowerCase(), rOp = opener2(reply);
      if (recent.some(function (pr) { return pr.trim().toLowerCase() === rLow; })) pen -= 6.0;
      else if (rOp && rOp.indexOf(" ") > 0 && recent.some(function (pr) { return opener2(pr) === rOp; })) pen -= 2.5;
    }
    var curNorm = normMsg(curUser);
    var isRepObs = (rl === "self. repeat" || rl.indexOf("self. repeat.") === 0 || rl.indexOf("self. repeat ") === 0);
    var recU = (histUsers || []).slice(-5).map(normMsg).filter(Boolean);
    if (isRepObs) {
      if (!curNorm || recU.indexOf(curNorm) < 0) pen -= 10.0;
    } else if (curNorm && recU.slice(-2).indexOf(curNorm) >= 0) {
      pen -= 4.0;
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

  // How much of the cache is still good for this window: positions are
  // absolute and attention is causal, so everything up to the first id that
  // differs. The last piece is always read again, to leave its output in x.
  Session.prototype.keep = function (ids) {
    var n = 0;
    while (n < this.ids.length && n < ids.length - 1 && this.ids[n] === ids[n]) n++;
    this.ids.length = n;
    return n;
  };

  // corn/model.py _sample_next: temperature, keep the top k, drop every word
  // under min_p times the likeliest (on the tempered scores), draw.
  function sample(logits, temperature, topK, rng, minP) {
    var n = logits.length, k = Math.min(topK || n, n), temp = Math.max(temperature, 1e-6);
    var sorted = Float64Array.from(logits).sort(), thresh = sorted[n - k], top = sorted[n - 1];
    if (minP) thresh = Math.max(thresh, top + temp * Math.log(minP));
    var p = new Float64Array(n), sum = 0, i, best = 0;
    for (i = 0; i < n; i++) {
      if (logits[i] > logits[best]) best = i;
      if (logits[i] >= thresh) { p[i] = Math.exp((logits[i] - top) / temp); sum += p[i]; }
    }
    var r = rng() * sum;
    for (i = 0; i < n; i++) { if (p[i] > 0) { r -= p[i]; if (r < 0) return i; } }
    return best;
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
    for (i = s.keep(ids); i < ids.length; i++) s.push(ids[i]);
    for (var k = 0; k < limit && s.ids.length <= m.T; k++) {
      var lg = s.logits(), top = lg[argmax(lg)], z = 0;
      for (i = 0; i < lg.length; i++) z += Math.exp(lg[i] - top);
      var t = how.greedy ? argmax(lg) : sample(lg, how.temperature, how.top_k, this.rng, how.min_p);
      lp += lg[t] - top - Math.log(z); n++;
      var piece = m.tok.table[t];
      if (piece.indexOf("<|") === 0 && !(reads && piece === "<|say|>")) {
        ended = piece === "<|end|>";
        if (!ended) { lp -= lg[t] - top - Math.log(z); n--; }
        break;
      }
      out.push(t);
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

  // Word-first reply with best-of-N scoring: single-turn (`oneLine`) or
  // multi-turn (`multiWf`, sliding cleanly on complete turn boundaries so
  // earlier `<|obs|>` notes stay intact and never produce half-turns).
  // Yields -1 while he works, then the kept reply's ids. this.last says what
  // he weighed.
  Chat.prototype.replyOne = function* (lineIds, userText) {
    var m = this.m, f = m.meta.frame, d = m.meta.decode, tok = m.tok, reads = !!m.meta.reads;
    var cur = f.user.concat(lineIds, reads ? f.obs : f.say);
    var ids, checkUser = userText;
    if (m.multiWf) {
      var ti = 0;
      while (ti < this.turnStarts.length - 1 &&
             f.open.length + (this.hist.length - this.turnStarts[ti]) + cur.length > this.window) ti++;
      var start = this.turnStarts[ti];
      this.viewStart = ti === 0 ? 0 : start;
      ids = f.open.concat(this.hist.slice(start), cur);
      if (this.turnTexts.length > ti) checkUser = this.turnTexts.slice(ti).join(" ") + " " + userText;
    } else {
      ids = f.open.concat(cur);
    }
    var best = d.best || 0, cands = [];
    var hows = best ? [{ greedy: true }] : [];
    for (var k = 0; k < (best || 1); k++) hows.push({ temperature: d.temperature, top_k: d.top_k, min_p: d.min_p });
    var useGuards = !!m.meta.everyday_guards;
    var antiRepReplies = useGuards ? loadRecentReplies().concat(this.replyTexts) : this.replyTexts;
    for (k = 0; k < hows.length; k++) {
      var c = yield* this.draw(ids, hows[k]);
      c.read = reads ? tok.decode(c.readIds).trim() : "";
      c.text = tok.decode(c.replyIds).trim();
      c.flags = flags(tok, m.said, checkUser, c.text, c.ended);
      c.guardPen = useGuards ? everydayPenalty(c.read, c.text, userText, checkUser, antiRepReplies, this.turnTexts) : 0;
      c.adjScore = c.score + c.guardPen;
      cands.push(c);
      yield -1;
    }
    var ok = cands.filter(function (c) { return !(c.flags.a || c.flags.b || c.flags.c); });
    var pool = ok.length ? ok : cands, pick = pool[0];
    pool.forEach(function (c) { if (c.adjScore > pick.adjScore) pick = c; });
    if (useGuards && !isDeterministicRead(pick.read)) {
      var cleanChat = pool.filter(function (c) { return c.guardPen === 0 && c.text && c.ended; });
      if (cleanChat.length > 1) {
        pick = cleanChat[Math.floor(Math.random() * cleanChat.length)];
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

  return { Tokenizer: Tokenizer, SpeltTokenizer: SpeltTokenizer, Model: Model, Session: Session, Chat: Chat,
           sample: sample, argmax: argmax, tidy: tidy, tidyCasual: tidyCasual, everydayPenalty: everydayPenalty,
           flags: flags, parity: parity, load: load, checkTool: checkTool };
});
