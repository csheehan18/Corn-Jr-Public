/* Corn-Jr's 1M text-world model, run where the page is.

   GitHub Pages serves files and runs nothing, so the demo page cannot ask a
   server for a reply. At about a million parameters it does not need one:
   the whole model is one 4 MB file of float32, and a reply is a few
   milliseconds of the arithmetic below. Nothing a visitor types leaves the
   page, because there is nowhere for it to go.

   This file is a port, and a port can be wrong while looking right. So it
   is written to be read against the Python it copies, one piece each:

     Tokenizer   corn/wordtok.py  WordTokenizer (pieces, spell, encode)
     Session     corn/model.py    CornModel.forward, one position at a time
                                  against a key/value cache
     sample      corn/model.py    CornModel._sample_next
     Chat        scripts/probe_textworld_chats.py  decode(): the frame, the
                                  window and the stop the hand-read chats used
     parity      what holds the port to PyTorch: scripts/export_web_demo.py
                 writes prompts with PyTorch's answers, and this replays them

   Everything about a particular model -- shape, vocabulary, the ids that
   frame a conversation, the decode settings -- is read from model.json.
   No constant here belongs to a version of the world.

   What it implements and nothing else: learned positions, pre-LayerNorm
   without bias, exact GELU, tied embeddings. The export refuses a
   checkpoint built otherwise.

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
    this.tok = new Tokenizer(meta.tokenizer);
    this.C = meta.n_embd; this.H = meta.n_head; this.L = meta.n_layer;
    this.T = meta.block_size; this.V = meta.vocab_size; this.eps = meta.ln_eps;
    this.params = total;
    var t = {};
    meta.tensors.forEach(function (x) {
      t[x.name] = w.subarray(x.offset, x.offset + x.shape.reduce(function (a, b) { return a * b; }, 1));
    });
    this.wte = t["wte.weight"]; this.wpe = t["wpe.weight"]; this.lnf = t["ln_f.weight"];
    this.blocks = [];
    for (var l = 0; l < this.L; l++) {
      var p = "blocks." + l + ".";
      this.blocks.push({ ln1: t[p + "ln_1.weight"], attn: t[p + "attn.c_attn.weight"], proj: t[p + "attn.c_proj.weight"],
                         ln2: t[p + "ln_2.weight"], fc: t[p + "mlp.c_fc.weight"], out: t[p + "mlp.c_proj.weight"] });
    }
    var need = [this.wte, this.wpe, this.lnf];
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
    for (i = 0; i < C; i++) x[i] = m.wte[id * C + i] + m.wpe[p * C + i];
    for (var l = 0; l < m.L; l++) {
      var b = m.blocks[l], K = this.K[l], V = this.V[l], qkv = this.qkv, att = this.att;
      layernorm(x, b.ln1, m.eps, h);
      matvec(b.attn, 3 * C, C, h, qkv);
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

  // corn/model.py _sample_next: temperature, keep the top k, draw.
  function sample(logits, temperature, topK, rng) {
    var n = logits.length, k = Math.min(topK || n, n), temp = Math.max(temperature, 1e-6);
    var sorted = Float64Array.from(logits).sort(), thresh = sorted[n - k], top = sorted[n - 1];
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
    this.window = model.T - model.meta.decode.max_new;
    this.reset();
  }

  Chat.prototype.reset = function () { this.hist = this.m.meta.frame.open.slice(); this.s.ids.length = 0; };

  // The first position of the history he still reads.
  Chat.prototype.view = function () { return Math.max(0, this.hist.length - this.window); };

  // One exchange, as a generator so the page can show each piece as he writes
  // it: yields -1 while he is reading a long history, then each id of his
  // reply. Returns after the reply is closed in the history.
  Chat.prototype.reply = function* (lineIds) {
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

  return { Tokenizer: Tokenizer, Model: Model, Session: Session, Chat: Chat,
           sample: sample, argmax: argmax, parity: parity, load: load };
});
