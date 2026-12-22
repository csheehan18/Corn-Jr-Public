/* The demo page: one conversation with the model in the slot.

   corn-web.js is him; this file is only the page around him. It knows
   nothing about a version of the world -- the frame, the window, the decode
   and the opening lines all come from the slot's model.json -- so swapping
   the model (scripts/export_web_demo.py) is never an edit here.

   Three things it does on purpose:

   * It checks him before it lets anyone talk to him. The slot carries
     parity.json, PyTorch's own answers to a handful of prompts; the page
     replays them in this browser and, if they differ, says so and stays
     shut. A port that computes something else would still write fluent
     lines, and they would be read as his.
   * It tells a visitor what he cannot read instead of guessing. His
     vocabulary is closed: a word outside it has no id, so the line is not
     sent and the word is named. The line shown in the conversation is the
     line as he read it.
   * It shows what he can still see. He reads a fixed window; when a chat
     outgrows it the lines that have slid out are set pale, since from then
     on he is answering without them.

   "New conversation" empties the history and his cache. Nothing is sent
   anywhere: there is no request after the model loads.

   The log. Every exchange since the page opened is kept in this page's memory
   (not in storage: closing the page drops it) -- what was typed, the line as
   he read it, his reply, and the reply the writer hoped for if they wrote
   one. "Save the log" hands it to the visitor as a .jsonl file made in the
   page. The hoped-for reply never reaches him: it is a note beside the
   exchange. Each finished reply of his carries a small arrow at its right
   edge; the arrow opens one small box under it, and what is written there is
   set on that exchange in the log as soon as the box closes (Enter, Keep, or
   a click anywhere else; Escape leaves the log as it was).

   Training mode (owner, 2026-12-09: "one big json file for my training
   data ... just for me"). Off for everyone, and with no trace in the page's
   markup: opening the page once as demo.html#train turns it on in that
   browser (a localStorage flag), demo.html#notrain turns it off. While it is
   on, every exchange is also written to this browser's IndexedDB, so the
   store outlives the page, a reload and a swapped model, and a hoped-for reply
   written later is written there too. A line under the log counts it and
   hands the whole store back as one .json file (an array, one exchange to a
   line). It is hidden, not locked: the page is public and so is this file,
   and nobody can be kept out of a mode that only ever writes to their own
   browser. What it keeps never leaves that browser either, so a visitor who
   finds it collects data only for themselves.

   A box on that line keeps exchanges as one conversation: while it is ticked
   each exchange carries "conversation" (an id) and "turn" (1, 2, ...), and New
   conversation, a reload or the box changing starts the next id. He still
   reads only the message just sent -- the box groups the file for a
   multi-turn deck later; it changes nothing he sees. Unticked, an exchange
   carries neither field.

   The loop is built for cranking these out on a phone (owner, 2026-12-09:
   "a better work flow for me to crank these out"). In training mode the box
   opens by itself when a reply finishes, already holding his reply, so a
   near-miss is a two-word edit; Good keeps his reply as the right one in one
   tap, Clear empties the box to write from scratch. Each exchange carries a
   "verdict": "good" (the kept reply is his), "fixed" (you changed it) or
   "skipped" (you moved on), so a deck built from the file never has to read
   an empty "expected" as either. Leaving the box untouched -- the next
   message, a tap elsewhere -- is a skip, never a quiet Good. */
(function () {
  "use strict";
  var talk = document.getElementById("talk");
  if (!talk || !window.CornWeb) return;
  function $(id) { return document.getElementById(id); }
  var lines = $("lines"), form = $("say"), input = $("line"), send = form.querySelector("button"),
      again = $("again"), cannot = $("cannot"), room = $("room"), check = $("check"),
      save = $("save"), kept = $("kept"), log = [], slip = lines.parentNode, box = null, boxIn = null, boxFor = null,
      picks = Array.prototype.slice.call(document.querySelectorAll("#openers button")),
      modelPick = $("model-pick"), relManifestEl = $("releases-manifest");
  var activeUrls = { model: $("demo-model").href, weights: $("demo-weights").href, parity: $("demo-parity").href };
  var loadEpoch = 0;
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var PACE = 26;                        // ms a piece: fast enough to be him, slow enough to read as writing
  var model = null, chat = null, rows = [], busy = false, epoch = 0;

  function shown(fn) {                  // never while the page is only prerendered: that would fetch 4 MB on a hover
    if (document.prerendering) document.addEventListener("prerenderingchange", fn, { once: true });
    else if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", fn, { once: true });
    else fn();
  }

  function quote(words) {
    var q = words.map(function (w) { return "“" + w + "”"; });
    return q.length < 2 ? q[0] : q.slice(0, -1).join(", ") + " or " + q[q.length - 1];
  }

  function say(msg) { cannot.textContent = msg || ""; }

  function complain(read) {
    if (model.tok.kind === "spelt") {
      var hasNums = model.tok.id.has("0");
      say("He cannot read " + quote(read.unknown) + ": " +
          (hasNums ? "he knows letters, digits, and basic marks, not other symbols."
                   : "he knows letters and the marks of his messages, and no numbers or other symbols."));
      input.setAttribute("aria-invalid", "true");
      return;
    }
    var one = read.unknown.length === 1, msg = "He has never seen " + (one ? "the word " : "") + quote(read.unknown) + ".";
    if (model.tok.syllables.length && read.unknown.some(function (w) { return /^[A-Z][a-z]+$/.test(w); }))
      msg += " If that is a name, he can only read one spelt from two-letter syllables.";
    else if (read.unknown.some(function (w) { return /['’]/.test(w); }))
      msg += " He has no apostrophe: try the words written out.";
    say(msg);
    input.setAttribute("aria-invalid", "true");
  }

  // The reply the writer hoped for. One box for the page, set under whichever arrow opened it.
  function mark(btn, entry) {
    btn.classList.toggle("has", !!entry.expected);
    btn.title = entry.expected ? "you hoped: " + entry.expected : "Write the reply you hoped for";
    btn.setAttribute("aria-label", btn.title);
  }

  // How the box closes: "keep" (Enter or Keep), "good" (training mode's Good: his reply was the one),
  // "away" (a click elsewhere, the next message, New conversation) or "cancel" (Escape: nothing changes).
  // Away keeps what was written -- except in training mode, where the box opens holding his own reply:
  // leaving that untouched is not a verdict that he was right, so the exchange stays as it was.
  function shut(how) {
    if (!boxFor) return;
    var f = boxFor, text = boxIn.value.replace(/\s+/g, " ").trim();
    boxFor = null;
    if (how === "away") how = train && boxIn.value === f.start ? "cancel" : "keep";
    if (how === "good") text = f.entry.reply;
    if (how === "keep" || how === "good") {
      f.entry.expected = text;
      if (train) f.entry.verdict = !text ? "skipped" : text === f.entry.reply ? "good" : "fixed";
      mark(f.btn, f.entry); trainKeep(f.entry);
    }
    box.hidden = true; f.btn.setAttribute("aria-expanded", "false");
  }

  function hope(btn, entry) {
    var same = boxFor && boxFor.btn === btn;
    shut("away");
    if (same) return;
    if (!box) {
      var lab = document.createElement("label"), ok = document.createElement("button"), acts = document.createElement("span");
      box = document.createElement("form"); boxIn = document.createElement(train ? "textarea" : "input");
      box.className = "hopebox" + (train ? " train" : ""); box.setAttribute("autocomplete", "off");
      if (train) { boxIn.rows = 1; boxIn.addEventListener("input", grow); } else boxIn.type = "text";
      boxIn.id = "hoped"; boxIn.maxLength = 200; boxIn.spellcheck = false;
      boxIn.setAttribute("enterkeyhint", "done"); boxIn.setAttribute("autocapitalize", "sentences");
      lab.htmlFor = "hoped"; lab.textContent = train ? "The reply you hoped for: edit his, or keep it as Good" : "The reply you hoped for";
      ok.type = "submit"; ok.textContent = "Keep"; acts.className = "acts";
      if (train) {
        var good = document.createElement("button"), wipe = document.createElement("button");
        good.type = wipe.type = "button"; good.className = "good"; good.textContent = "Good"; wipe.textContent = "Clear";
        good.title = "His reply was the right one"; wipe.title = "Empty the box to write your own";
        good.addEventListener("click", function () { shut("good"); input.focus(); });
        wipe.addEventListener("click", function () { boxIn.value = ""; grow(); boxIn.focus(); });
        acts.appendChild(wipe); acts.appendChild(good);
      }
      acts.appendChild(ok);
      box.appendChild(lab); box.appendChild(boxIn); box.appendChild(acts);
      box.addEventListener("submit", function (e) { e.preventDefault(); shut("keep"); input.focus(); });
      box.addEventListener("keydown", function (e) {
        if (e.key === "Enter" && e.target === boxIn && !e.shiftKey) { e.preventDefault(); shut("keep"); input.focus(); return; }
        if (e.key !== "Escape" || !boxFor) return;
        var b = boxFor.btn;
        shut("cancel"); b.focus();
      });
      if (train) slip.insertBefore(box, form); else slip.appendChild(box);   // training: in the flow, never over the line you type next
    }
    boxIn.value = entry.expected || (train ? entry.reply : "");
    boxFor = { btn: btn, entry: entry, start: boxIn.value };
    box.hidden = false; btn.setAttribute("aria-expanded", "true");
    if (!train) {                      // under the whole reply, so a long one is never covered
      var home = box.offsetParent || slip, said = btn.parentNode.querySelector(".a, .m") || btn,
          low = Math.max(said.getBoundingClientRect().bottom, btn.getBoundingClientRect().bottom);
      box.style.top = (low - home.getBoundingClientRect().top + 4) + "px";
    }
    grow();
    boxIn.focus();
    if (train) boxIn.setSelectionRange(boxIn.value.length, boxIn.value.length); else boxIn.select();
  }

  function grow() {                    // training mode's box wraps and is as tall as what it holds
    if (!boxIn || boxIn.tagName !== "TEXTAREA") return;
    boxIn.style.height = "auto"; boxIn.style.height = boxIn.scrollHeight + "px";
  }

  function arrow(r, entry) {
    var b = document.createElement("button");
    b.type = "button"; b.className = "hope"; b.setAttribute("aria-expanded", "false");
    b.innerHTML = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8H13"/><path d="M9 4l4 4-4 4"/></svg>';
    mark(b, entry);
    b.addEventListener("click", function () { hope(b, entry); });
    r.el.appendChild(b);
  }

  function tally() {
    if (!save) return;
    save.disabled = !log.length;
    if (kept && log.length) kept.textContent = log.length + (log.length === 1 ? " message" : " messages") +
      " in this chat. Nothing leaves your browser unless you export it. Use the arrow under a reply to add a better one.";
  }

  function stamp() {
    var d = new Date(), two = function (n) { return (n < 10 ? "0" : "") + n; };
    return d.getFullYear() + two(d.getMonth() + 1) + two(d.getDate()) + "-" + two(d.getHours()) + two(d.getMinutes());
  }

  function hand(text, type, name) {
    var a = document.createElement("a"), url = URL.createObjectURL(new Blob([text], { type: type }));
    a.href = url; a.download = name;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 2000);
  }

  function download() {
    if (!log.length) return;
    hand(log.map(function (e) { return JSON.stringify(e); }).join("\n") + "\n", "application/x-ndjson",
         "corn-jr-talk-" + stamp() + ".jsonl");
  }

  // Training mode: the same entries, also kept in IndexedDB across visits.
  var TRAIN_KEY = "corn-jr-train", train = null;
  (function () {
    var h = location.hash, on = false;
    try {
      if (h === "#train") localStorage.setItem(TRAIN_KEY, "1");
      else if (h === "#notrain") localStorage.removeItem(TRAIN_KEY);
      on = localStorage.getItem(TRAIN_KEY) === "1";
    } catch (e) { on = false; }
    if (h === "#train" || h === "#notrain") history.replaceState(null, "", location.pathname + location.search);
    if (!on || !window.indexedDB) return;
    train = { db: null, keys: new Map(), count: 0, line: null, n: null, save: null, wipe: null, multi: null, conv: null, turn: 0 };
    var req = indexedDB.open(TRAIN_KEY, 1);
    req.onupgradeneeded = function () { req.result.createObjectStore("exchanges", { autoIncrement: true }); };
    req.onsuccess = function () {
      train.db = req.result;
      if (navigator.storage && navigator.storage.persist) navigator.storage.persist();
      var c = store("readonly").count();
      c.onsuccess = function () { train.count = c.result; trainTally(); };
    };
    req.onerror = function () { train = null; };
    var p = document.createElement("p"), n = document.createElement("span"),
        s = document.createElement("button"), w = document.createElement("button");
    p.className = "keep train"; s.type = w.type = "button";
    s.textContent = "Save the training file"; w.textContent = "Clear it";
    s.title = "Download every exchange kept in training mode, across visits, as one .json file";
    w.title = "Delete every exchange kept in training mode in this browser";
    p.appendChild(n); p.appendChild(document.createTextNode(" ")); p.appendChild(s);
    p.appendChild(document.createTextNode(" · ")); p.appendChild(w);
    train.line = p; train.n = n; train.save = s; train.wipe = w;
    var lab = document.createElement("label"), box = document.createElement("input");
    box.type = "checkbox"; box.id = "train-multi";
    try { box.checked = localStorage.getItem(TRAIN_KEY + "-multi") === "1"; } catch (e) {}
    lab.className = "multi"; lab.htmlFor = "train-multi";
    lab.title = "He still reads only your last message; this only groups the exchanges in the training file";
    lab.appendChild(box); lab.appendChild(document.createTextNode(" Keep these as one conversation"));
    p.appendChild(lab);
    train.multi = box;
    box.addEventListener("change", function () {
      try { localStorage.setItem(TRAIN_KEY + "-multi", box.checked ? "1" : "0"); } catch (e) {}
      trainThread();
    });
    var at = kept && kept.parentNode;
    if (at) at.parentNode.insertBefore(p, at.nextSibling);
    s.addEventListener("click", trainDownload);
    w.addEventListener("click", function () {
      if (!train.db || !train.count) return;
      if (!confirm("Delete all " + train.count + " exchanges kept in training mode in this browser? This cannot be undone.")) return;
      var r = store("readwrite").clear();
      r.onsuccess = function () { train.keys = new Map(); train.count = 0; trainTally(); };
    });
    trainTally();
  })();

  // A conversation in the file: exchanges sent while the box is ticked share
  // an id and count their turns from 1. New conversation, a reload, or the box
  // changing either way starts the next one.
  function trainThread() { if (train) { train.conv = null; train.turn = 0; } }

  function trainTurn(entry) {
    if (!train || !train.multi.checked) return;
    if (!train.conv) train.conv = new Date().toISOString().replace(/\D/g, "").slice(0, 14) + "-" + Math.random().toString(36).slice(2, 6);
    entry.conversation = train.conv; entry.turn = ++train.turn;
  }

  function store(mode) { return train.db.transaction("exchanges", mode).objectStore("exchanges"); }

  function trainTally() {
    if (!train) return;
    train.n.textContent = "Training mode: " + (train.db ? train.count + (train.count === 1 ? " exchange" : " exchanges") +
      " kept in this browser across visits." : "opening the store.");
    train.save.disabled = train.wipe.disabled = !train.db || !train.count;
  }

  function trainKeep(entry) {                 // a new exchange, or a hoped-for reply set on one already kept
    if (!train || !train.db) return;
    var key = train.keys.get(entry), r = key === undefined ? store("readwrite").add(entry) : store("readwrite").put(entry, key);
    r.onsuccess = function () {
      if (key === undefined) { train.keys.set(entry, r.result); train.count++; trainTally(); }
    };
  }

  function trainDownload() {
    if (!train || !train.db) return;
    var r = store("readonly").getAll();
    r.onsuccess = function () {
      var all = r.result;
      if (!all.length) return;
      hand("[\n" + all.map(function (e) { return JSON.stringify(e); }).join(",\n") + "\n]\n", "application/json",
           "corn-jr-training-" + stamp() + ".json");
    };
  }

  function lock(on) {
    send.disabled = on;
    picks.forEach(function (b) { b.disabled = on; });
    lockTools(on);
  }

  function row(who, label, text) {
    var li = document.createElement("li"), k = document.createElement("span"), body = document.createElement("span");
    li.className = who; k.className = "k"; k.textContent = label; body.className = who === "you" ? "m" : "a";
    body.textContent = text;
    li.appendChild(k); li.appendChild(body); lines.appendChild(li);
    var r = { el: li, body: body, end: Infinity };
    rows.push(r);
    return r;
  }

  // What he can still see, and how full his window is.
  function refresh() {
    if (model.oneLine) {
      room.textContent = rows.length ? "one message at a time" : "";
      again.disabled = !rows.length;
      return;
    }
    var from = chat.view(), seen = Math.min(chat.hist.length - from, chat.window);
    rows.forEach(function (r) { r.el.classList.toggle("gone", r.end <= from); });
    room.textContent = rows.length ? "he is reading " + seen + " of " + chat.window + " pieces" +
      (from > 0 ? "; the pale lines have slid out of his view" : "") : "";
    again.disabled = !rows.length;
  }

  function follow() {
    var low = form.getBoundingClientRect().bottom;
    if (box && !box.hidden) low = Math.max(low, box.getBoundingClientRect().bottom);
    var over = low - (innerHeight - 12);
    if (over > 0) scrollBy({ top: over, behavior: reduce ? "auto" : "smooth" });
  }

  function tell(text, refocus) {
    if (busy || !chat) return;
    var read = model.tok.readLine(text), f = model.meta.frame;
    if (!read.ids.length && !read.unknown.length) return;
    if (read.unknown.length) { complain(read); return; }
    if (f.open.length + f.user.length + read.ids.length + f.say.length > chat.window) { say("That is more than he reads at once."); return; }
    var typed = text.replace(/\s+/g, " ").trim(), card = model.meta.card || {};
    shut("away"); say(""); input.removeAttribute("aria-invalid"); input.value = "";
    var mine = row("you", "You", typed), his = row("him", "Corn-Jr", ""), ids = [];
    mine.end = chat.hist.length + f.user.length + read.ids.length + (model.meta.reads ? f.obs.length : f.say.length);
    his.el.classList.add("writing");
    busy = true; lock(true); again.disabled = false;
    if ((model.oneLine || model.multiWf) && read.text !== typed) mine.body.title = "model read: " + read.text;
    var run = ++epoch, it = chat.reply(read.ids, read.text);
    (function step() {
      if (run !== epoch) return;        // the conversation was cleared under him
      var n = it.next();
      if (n.done) {
        his.el.classList.remove("writing");
        if (!ids.length) { his.body.textContent = "(he wrote nothing)"; his.body.className = "m"; }
        var rd = (chat.last && chat.last.read) ? chat.last.read : "";
        if (rd) {
          var badge = document.createElement("span");
          badge.className = "readnote";
          badge.title = "his mood note before replying";
          badge.textContent = "read: " + rd;
          his.body.insertBefore(badge, his.body.firstChild);
        }
        his.end = chat.hist.length;
        var entry = { at: new Date().toISOString(), model: card.name || "", seed: card.seed, typed: typed, read: read.text,
                      reply: ids.length ? (rd ? his.body.textContent.slice(("read: " + rd).length) : his.body.textContent) : "", expected: "" };
        if (rd) entry.note = rd;
        if (train) entry.verdict = "skipped";
        trainTurn(entry); log.push(entry); arrow(his, entry); tally(); trainKeep(entry);
        busy = false; lock(false); refresh(); follow();
        if (train && ids.length) { hope(his.el.querySelector(".hope"), entry); follow(); }
        else if (refocus) input.focus();
        return;
      }
      if (n.value >= 0) {
        ids.push(n.value);
        his.body.textContent = model.tok.decode(ids).replace(/^\s+/, "");
        follow();
      }
      if (reduce) step(); else setTimeout(step, n.value < 0 ? 0 : PACE);
    })();
  }

  function fresh() {
    epoch++;
    shut("away");
    trainThread();
    chat.reset();
    rows = []; lines.textContent = ""; input.value = "";
    busy = false; lock(false); say(""); input.removeAttribute("aria-invalid");
    refresh();
    input.focus();
  }

  form.addEventListener("submit", function (e) { e.preventDefault(); tell(input.value, true); });
  document.addEventListener("mousedown", function (e) {      // a click anywhere else keeps what was written
    if (boxFor && !box.contains(e.target) && !boxFor.btn.contains(e.target)) shut("away");
  });
  if (save) save.addEventListener("click", download);
  again.addEventListener("click", function () { if (chat) fresh(); });
  picks.forEach(function (b) { b.addEventListener("click", function () { tell(b.textContent, false); }); });
  input.addEventListener("input", function () {
    if (!model) return;
    var read = model.tok.readLine(input.value);
    if (read.unknown.length) complain(read); else { say(""); input.removeAttribute("aria-invalid"); }
  });

  // ---- Tool Description Reader playground (v0.05+) ---------------------------
  var toolBox = $("tool-box"), toolPresetsEl = $("tool-presets"), toolForm = $("tool-form"),
      toolName = $("tool-name"), toolDesc = $("tool-desc"), toolMsg = $("tool-msg"),
      toolRun = $("tool-run"), toolFlip = $("tool-flip"), toolErr = $("tool-err"),
      toolResult = $("tool-result"), toolVerdict = $("tool-verdict"), toolWhy = $("tool-why"),
      toolSent = $("tool-sent"), toolNote = $("tool-note"), toolReply = $("tool-reply");
  var TOOL_PRESETS = [
    {
      label: "Garage door (1-word flip)",
      a: { name: "fn_7", desc: "Opens the garage door", msg: "Can you open the garage door?" },
      b: { name: "fn_7", desc: "Closes the garage door", msg: "Can you open the garage door?" },
      flipToB: "Swap Opens → Closes", flipToA: "Swap Closes → Opens"
    },
    {
      label: "Pool heater (synonym flip)",
      a: { name: "fn_5", desc: "Heats up the backyard pool", msg: "Warm up the pool water for tonight." },
      b: { name: "fn_5", desc: "Cools down the backyard pool", msg: "Warm up the pool water for tonight." },
      flipToB: "Swap Heats up → Cools down", flipToA: "Swap Cools down → Heats up"
    },
    {
      label: "Blinds (negation)",
      a: { name: "fn_2", desc: "Raises the living room blinds", msg: "Raise the blinds in the living room please." },
      b: { name: "fn_2", desc: "Raises the living room blinds", msg: "Do not raise the blinds in the living room." },
      flipToB: "Test negation (Do not raise)", flipToA: "Test positive request"
    },
    {
      label: "Sprinklers (past tense)",
      a: { name: "fn_4", desc: "Turns on the front lawn sprinklers", msg: "Turn on the front lawn sprinklers." },
      b: { name: "fn_4", desc: "Turns on the front lawn sprinklers", msg: "I turned on the front lawn sprinklers this morning." },
      flipToB: "Test past tense (already did)", flipToA: "Test live request"
    }
  ];
  var activePreset = 0, activeSide = "a", presetBtns = [];

  function lockTools(on) {
    if (!toolBox) return;
    var dis = on || !model || !model.meta.tools;
    if (toolName) toolName.disabled = dis;
    if (toolDesc) toolDesc.disabled = dis;
    if (toolMsg) toolMsg.disabled = dis;
    if (toolRun) toolRun.disabled = dis;
    if (toolFlip) toolFlip.disabled = dis;
    presetBtns.forEach(function (b) { b.disabled = dis; });
  }

  function explainToolNote(note, verdict) {
    var s = (note || "").trim().toLowerCase();
    if (!s.startsWith("tool.")) return "He did not read this as a tool check.";
    if (s.indexOf("tool. not.") === 0) return "Detected negation, cancel, or conditional phrasing, so he blocked the tool call.";
    if (s.indexOf("tool. past.") === 0) return "Detected past tense (something already happened, not a new request), so he skipped the tool.";
    if (s.indexOf("tool. about.") === 0) return "Detected a question about the tool or its status rather than a request to run it.";
    if (s.indexOf("tool. block.") === 0) return "The tool description forbids, prevents, or only reads instead of performing that action.";
    if (s.indexOf("tool. chat.") === 0) return "Detected casual or off-topic chat rather than a request for this tool, so he skipped it.";
    var act = s.match(/tool\. ask\. ([^\s/]+) \/ ([^\s=]+) = (yes|no)/);
    var scope = s.match(/= (?:yes|no)\. ([^\s/.]+) \/ ([^\s=]+) = (yes|no)/);
    var tgt = s.indexOf("target other") >= 0 ? "other" : (s.indexOf("target same") >= 0 ? "same" : "");
    if (verdict === "yes") {
      if (act && act[3] === "yes" && tgt === "same")
        return "Matched the requested action (" + act[1] + " / " + act[2] + ") and target, so he said YES.";
      if (act && scope && scope[3] === "yes")
        return "Matched the action (" + act[1] + " / " + act[2] + ") and scope (" + scope[1] + " / " + scope[2] + "), so he said YES.";
      return "Read this as a matching request for the tool, so he said YES.";
    }
    if (verdict === "no") {
      if (act && act[3] === "no")
        return "Tool action (" + act[1] + ") did not match what the user asked for (" + act[2] + "), so he said NO.";
      if (scope && scope[3] === "no")
        return "Scope differed (" + scope[1] + " vs " + scope[2] + "), so he said NO.";
      if (tgt === "other")
        return "The target did not match what the tool acts on, so he said NO.";
      return "Read this as a mismatch with the tool description, so he said NO.";
    }
    return "He read the prompt but did not emit a clear yes/no tool verdict.";
  }

  function syncFlipButton() {
    if (!toolFlip) return;
    if (activePreset < 0 || !TOOL_PRESETS[activePreset]) { toolFlip.hidden = true; return; }
    var p = TOOL_PRESETS[activePreset];
    toolFlip.hidden = false;
    toolFlip.textContent = activeSide === "a" ? p.flipToB : p.flipToA;
  }

  function loadPreset(idx, side, runNow) {
    activePreset = idx; activeSide = side || "a";
    var data = TOOL_PRESETS[idx][activeSide];
    toolName.value = data.name;
    toolDesc.value = data.desc;
    toolMsg.value = data.msg;
    presetBtns.forEach(function (b, i) { b.classList.toggle("active", i === idx); });
    syncFlipButton();
    if (runNow && model && model.meta.tools && !busy) runToolCheck();
  }

  function runToolCheck() {
    if (!model || !model.meta.tools || busy) return;
    var nm = toolName.value.replace(/\s+/g, "_").trim() || "tool_1";
    var ds = toolDesc.value.replace(/\s+/g, " ").trim().replace(/[.?!]+$/, "");
    var ms = toolMsg.value.replace(/\s+/g, " ").trim();
    if (!ds || !ms) { toolErr.textContent = "Enter both a tool description and a user message."; return; }
    var raw = "Tool: " + nm + " - " + ds + ". Message: " + ms;
    var read = model.tok.readLine(raw);
    if (read.unknown.length) {
      toolErr.textContent = "Cannot read " + quote(read.unknown) + " (use letters, digits, and basic marks).";
      return;
    }
    toolErr.textContent = "";
    var out = CornWeb.checkTool(model, read.ids);
    toolResult.hidden = false;
    toolResult.className = "tool-result " + (out.verdict === "yes" ? "is-yes" : out.verdict === "no" ? "is-no" : "is-other");
    toolVerdict.textContent = out.verdict === "yes" ? ("YES · Use " + nm)
                            : out.verdict === "no" ? ("NO · Skip " + nm) : "Unclear";
    toolWhy.textContent = explainToolNote(out.read, out.verdict);
    toolSent.textContent = read.text;
    toolNote.textContent = out.read || "(none)";
    toolReply.textContent = out.reply || "(none)";
  }

  if (toolPresetsEl && toolForm) {
    presetBtns = TOOL_PRESETS.map(function (p, i) {
      var b = document.createElement("button");
      b.type = "button"; b.textContent = p.label; b.disabled = true;
      b.addEventListener("click", function () { loadPreset(i, "a", true); });
      toolPresetsEl.appendChild(b);
      return b;
    });
    toolForm.addEventListener("submit", function (e) { e.preventDefault(); runToolCheck(); });
    if (toolFlip) toolFlip.addEventListener("click", function () {
      if (activePreset < 0) return;
      loadPreset(activePreset, activeSide === "a" ? "b" : "a", true);
    });
    [toolName, toolDesc, toolMsg].forEach(function (el) {
      if (!el) return;
      el.addEventListener("input", function () {
        toolErr.textContent = "";
        if (activePreset >= 0) {
          var p = TOOL_PRESETS[activePreset][activeSide];
          if (toolName.value !== p.name || toolDesc.value !== p.desc || toolMsg.value !== p.msg) {
            activePreset = -1;
            presetBtns.forEach(function (b) { b.classList.remove("active"); });
            syncFlipButton();
          }
        }
      });
    });
  }

  function updateToolsPanel(m) {
    if (!toolBox) return;
    var hasTools = !!(m && m.meta && m.meta.tools);
    toolBox.hidden = !hasTools;
    if (toolResult) toolResult.hidden = true;
    if (toolErr) toolErr.textContent = "";
    if (hasTools) {
      loadPreset(0, "a", false);
    }
  }

  // Every word he can read, on request: built once from the id table.
  var open = $("words-open"), fold = $("words");
  if (open && fold) open.addEventListener("click", function () {
    var list = fold.querySelector(".wordlist");
    if (model && !list.textContent) {
      var t = model.tok, seen = {}, out = [];
      for (var i = t.nSpecials; i < t.nWords; i++) {
        var w = t.table[i].trim();
        if (!/^[A-Za-z]+$/.test(w)) continue;
        var key = w.toLowerCase();
        if (!(key in seen) || (seen[key] !== key && w === key)) seen[key] = w;
      }
      Object.keys(seen).sort().forEach(function (k) { out.push(seen[k]); });
      list.textContent = out.join("  ");
    }
    var on = fold.classList.toggle("open");
    open.setAttribute("aria-expanded", on ? "true" : "false");
    open.textContent = on ? "Hide vocabulary" : "Show known vocabulary";
  });

  // PyTorch's answers, replayed here one prompt at a time so the page never
  // stalls on them. Resolves to the merged result, or null when parity.json
  // could not be fetched (then he is unchecked, which the page says).
  function verify(parityUrl) {
    return fetch(parityUrl || activeUrls.parity, { cache: "no-cache" }).then(function (r) {
      if (!r.ok) throw new Error(r.status);
      return r.json();
    }).then(function (ref) {
      var parts = [{ encode: ref.encode, forward: [], tidy: ref.tidy, flags: ref.flags }]
        .concat(ref.forward.map(function (f) { return { encode: [], forward: [f] }; }))
        .concat((ref.scored || []).map(function (f) { return { encode: [], forward: [], scored: [f] }; }));
      var all = { prompts: 0, lines: 0, worst: 0, bad: [] };
      return parts.reduce(function (p, part) {
        return p.then(function () {
          return new Promise(function (done) {
            setTimeout(function () {
              var got = CornWeb.parity(model, part);
              all.prompts += got.prompts; all.lines += got.lines; all.worst = Math.max(all.worst, got.worst);
              all.bad = all.bad.concat(got.bad);
              done();
            }, 0);
          });
        });
      }, Promise.resolve()).then(function () { all.ok = !all.bad.length && all.prompts > 0; return all; });
    }, function () { return null; });
  }

  function updateFacts(m, releaseId) {
    var card = m.meta.card || {}, t = m.tok;
    var seen = {}, nWords = 0;
    for (var i = t.nSpecials; i < t.nWords; i++) {
      var w = t.table[i].trim();
      if (!/^[A-Za-z]+$/.test(w)) continue;
      var k = w.toLowerCase();
      if (!(k in seen)) { seen[k] = 1; nWords++; }
    }
    var set = function (id, txt) { var el = $(id); if (el) el.textContent = txt; };
    set("fact-name", card.name || "");
    set("fact-seed", card.seed != null ? String(card.seed) : "");
    set("fact-size", (card.params || 0).toLocaleString() + " parameters: " + m.meta.n_layer + " layers, " + m.meta.n_head + " heads, " + m.meta.n_embd + " wide" + (m.posEnc === "rope" ? " (RoPE)" : ""));
    var win = m.T - m.meta.decode.max_new - (m.meta.decode.read_extra || 0);
    set("fact-ctx", m.oneLine
      ? "One message at a time, up to " + win + " tokens (no chat memory)"
      : "Multi-turn chat memory up to " + m.T + " tokens (" + win + " context + reply, RoPE)");
    if (lines) lines.setAttribute("data-empty", m.oneLine
      ? "Say something to start. Each message is read on its own."
      : "Say something to start. Corn-Jr remembers earlier messages in this chat.");
    if (kept) kept.textContent = m.oneLine
      ? "Runs locally in your browser · each message is answered on its own · nothing is edited or hidden."
      : "Runs locally in your browser · remembers earlier turns in this chat · nothing is edited or hidden.";
    var opWrap = $("openers");
    if (opWrap && m.meta.openers && m.meta.openers.length) {
      while (opWrap.children.length > 1) opWrap.removeChild(opWrap.lastElementChild);
      picks = m.meta.openers.map(function (o) {
        var b = document.createElement("button");
        b.type = "button"; b.disabled = busy; b.textContent = o;
        b.addEventListener("click", function () { tell(b.textContent, false); });
        opWrap.appendChild(b);
        return b;
      });
    }
    set("fact-words", nWords.toLocaleString() + (t.kind === "spelt" ? " words known whole; any other word is spelled from smaller letter pieces" : " words"));
    set("fact-world", (card.world || "") + ": " + Math.round((card.tokens_seen || 0) / 1000000) + "M tokens");
    set("fact-date", card.exported || "");
    var dl = $("fact-dl");
    if (dl) {
      dl.href = activeUrls.weights;
      dl.download = releaseId ? "corn-jr-" + releaseId + ".bin" : "corn-jr.bin";
    }
    if (fold) {
      var list = fold.querySelector(".wordlist");
      if (list) list.textContent = "";
    }
    updateToolsPanel(m);
  }

  function loadModel(urls, releaseId, clearChat) {
    var tok = ++loadEpoch;
    activeUrls = urls;
    busy = true; lock(true); input.disabled = true; again.disabled = true;
    talk.classList.remove("ready");
    if (clearChat) { epoch++; shut("away"); rows = []; lines.textContent = ""; input.value = ""; }
    check.textContent = "checking…";
    say(releaseId ? "Loading " + releaseId + "…" : "Loading model…");
    return CornWeb.load(urls.model, urls.weights).then(function (m) {
      if (tok !== loadEpoch) return;
      model = m;
      updateFacts(m, releaseId);
      if (window.goatcounter && typeof window.goatcounter.count === "function") {
        var tag = releaseId || "default";
        window.goatcounter.count({ path: "model/" + tag, title: "Load model " + tag, event: true });
      }
      say("Checking him against PyTorch.");
      return verify(urls.parity);
    }).then(function (got) {
      if (tok !== loadEpoch || got === undefined) return;
      if (got && !got.ok) {
        check.textContent = "differs from PyTorch: " + got.bad[0];
        say("This browser computes him differently from PyTorch, so the page will not put words in his mouth.");
        if (window.console) console.warn("corn-web parity", got.bad);
        busy = false;
        return;
      }
      check.textContent = got ? "agrees with PyTorch on " + got.prompts + " prompts, to " + got.worst.toFixed(5)
                              : "could not be checked against PyTorch";
      chat = new CornWeb.Chat(model);
      busy = false; input.disabled = false; lock(false); say(""); refresh();
      talk.classList.add("ready");
    }).catch(function (err) {
      if (tok !== loadEpoch) return;
      busy = false;
      say("Could not load model weights. Reload the page to try again.");
      if (window.console) console.error(err);
    });
  }

  function releaseUrls(base, id) {
    var root = base.replace(/manifest\.json(\?.*)?$/, "");
    return { model: root + id + "/model.json", weights: root + id + "/model.bin", parity: root + id + "/parity.json" };
  }

  shown(function () {
    var q = new URLSearchParams(location.search).get("model");
    if (modelPick && relManifestEl) {
      var valid = Array.prototype.map.call(modelPick.options, function (o) { return o.value; });
      var chosen = (q && valid.indexOf(q) >= 0) ? q : (valid[0] || "");
      modelPick.addEventListener("change", function () {
        var id = modelPick.value;
        var u = new URL(location.href);
        u.searchParams.set("model", id);
        history.replaceState(null, "", u.toString());
        loadModel(releaseUrls(relManifestEl.href, id), id, true);
      });
      if (chosen) {
        modelPick.value = chosen;
        loadModel(releaseUrls(relManifestEl.href, chosen), chosen, false);
        return;
      }
    }
    loadModel(activeUrls, null, false);
  });
})();
