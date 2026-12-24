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
  var slotUrls = { model: $("demo-model").href, weights: $("demo-weights").href, parity: $("demo-parity").href };
  var activeUrls = slotUrls;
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
    lockSwarm(on);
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

  // ---- Document Window Swarm playground (comp_v8p / v0.11+) ------------------
  var swarmBox = $("swarm-box"), swarmPresetsEl = $("swarm-presets"), swarmDrop = $("swarm-drop"),
      swarmFile = $("swarm-file"), swarmUpBtn = $("swarm-up-btn"), swarmFileName = $("swarm-file-name"),
      swarmDocStats = $("swarm-doc-stats"), swarmDocToggle = $("swarm-doc-toggle"), swarmDocWrap = $("swarm-doc-wrap"),
      swarmDoc = $("swarm-doc"), swarmForm = $("swarm-form"), swarmQ = $("swarm-q"),
      swarmNWorkers = $("swarm-nworkers"), swarmMaxWin = $("swarm-maxwin"), swarmRun = $("swarm-run"),
      swarmStop = $("swarm-stop"), swarmErr = $("swarm-err"), swarmStage = $("swarm-stage"),
      swarmPhase = $("swarm-phase"), swarmStatusTxt = $("swarm-status-txt"), swarmTele = $("swarm-tele"),
      swarmWorkersEl = $("swarm-workers"), swarmWorkerSub = $("swarm-worker-sub"), swarmGrid = $("swarm-grid"),
      swarmInspect = $("swarm-inspect"), swarmInsTitle = $("swarm-ins-title"), swarmInsMeta = $("swarm-ins-meta"),
      swarmInsTraces = $("swarm-ins-traces"), swarmInsText = $("swarm-ins-text"),
      swarmNotesList = $("swarm-notes-list"), swarmFinal = $("swarm-final"),
      swarmVerdict = $("swarm-verdict"), swarmAnswer = $("swarm-answer"),
      swarmJoinSent = $("swarm-join-sent"), swarmJoinObs = $("swarm-join-obs"), swarmPerf = $("swarm-perf");

  var SWARM_FILLER_PARAS = [
    "Facilities maintenance log. Regional technicians calibrated the rooftop airflow sensors across the north wing before dawn. Spare copper brackets were cataloged inside the basement tool cage for next month's filter inspection. Floor supervisors signed the morning inspection sheet at seven sharp.",
    "Fleet scheduling bulletin. Delivery vans returning from the river depot completed brake pad checks on Thursday afternoon. Drivers submitted mileage sheets to the central dispatch desk before locking the courtyard gate. Fuel receipts were placed in the weekly accounting tray.",
    "Warehouse inventory memo. Forklift operators stacked forty crates of insulated conduit along the west loading bay. Barcode scanners at the receiving dock were updated with the spring firmware patch. Pallet wrap supplies remain stocked through the end of next month.",
    "Campus dining update. Kitchen staff replaced two steam valves on the main espresso counter after the breakfast rush. Fresh baking trays arrived from the regional supplier ahead of the Friday banquet. Dishwashing racks were inspected by the shift lead before closing.",
    "IT infrastructure digest. Network engineers rotated firewall certificates on the secondary mail relay at midnight. Patch cords in the third-floor closet were labeled by rack number for faster troubleshooting. Routine backups finished ahead of the morning login window.",
    "Groundskeeping report. Crew members mulched the pine walkway beside the south courtyard fountain on Monday morning. Irrigation timers were lowered by ten minutes following steady overnight rain. Gravel paths along the east garden were raked level.",
    "Safety compliance note. Fire marshals tested emergency stairwell lighting across all four annex floors without incident. Replacement battery packs were shelved in the facilities locker near reception. Exit signage passed visual checks in every corridor.",
    "Procurement ledger summary. Accounting reconciled seventeen vendor invoices for recycled printer paper and toner cartridges. Quarterly shipping rebates were credited back to the general operations account. Updated vendor forms are stored in the shared binder.",
    "Library archive log. Historical archivists digitized transit maps from the municipal canal district. Acid-free storage folders were ordered for the upcoming summer conservation workshop. Reading room lamps were fitted with warm bulbs.",
    "Audio visual checklist. Stage technicians balanced ceiling grilles and podium microphones inside the main lecture hall. Spare display cables were coiled in the booth drawer for visiting presenters. Projector lenses were dusted prior to the afternoon rehearsal.",
    "Security desk bulletin. Evening guards issued temporary visitor badges to three contractors at the east gate. Exterior camera housings along the bicycle shed were wiped clean after the windstorm. Night patrol logs showed all perimeter doors secured.",
    "Mailroom routing memo. Outbound courier pouches for the northern branch were sealed at four thirty sharp. Oversized blueprint tubes were moved to the rolling cart beside the freight elevator. Postage meters were refilled for morning priority parcels.",
    "Laboratory equipment log. Calibration weights for the bench balances were verified against reference standards on Wednesday. Glassware drying racks in the west alcove were restocked with rinse bottles. Sample cabinets remained locked at stable room temperature.",
    "Training coordination note. First-aid binders were distributed to floor wardens ahead of next week's safety drill. Attendance rosters will be archived by human resources at the close of the quarter. Practice kits were returned to the second-floor cabinet.",
    "Energy conservation report. Automated occupancy dimmers reduced hallway power draw by twelve percent across the administration block. Rooftop meter readings remained steady throughout the clear afternoon. Monthly utility summaries were posted on the operations board.",
    "Records retention update. Sealed tax ledgers from seven years ago were transferred to cold vault shelving on level two. Index cards were stamped and filed by fiscal quarter. Vault humidity stayed within the target band all week."
  ];

  function buildSampleDoc(inserts) {
    var paras = SWARM_FILLER_PARAS.slice();
    inserts.forEach(function (pair) {
      var idx = Math.min(Math.max(0, pair[0]), paras.length);
      paras.splice(idx, 0, pair[1]);
    });
    return paras.join("\n\n");
  }

  var SWARM_PRESETS = [
    {
      label: "2-Wave Multi-Hop (18 windows)",
      file: "falcon_multihop_dossier.txt",
      q: "Where is Project Falcon based?",
      doc: buildSampleDoc([
        [2, "Personnel directory: Nora's home office is in Madison near the capitol square. She coordinates regional engineering schedules each Monday."],
        [13, "Charter addendum: Project Falcon is based in Nora's home office city for the entire fiscal year. Hardware shipments route through that regional hub."]
      ])
    },
    {
      label: "Cross-Page Budget Math (19 windows)",
      file: "harbor_budget_ledger.txt",
      q: "How much budget does Project Harbor have left after the cable purchase?",
      doc: buildSampleDoc([
        [2, "Q1 allocation memo: Project Harbor has a quarterly supply budget of 95 dollars approved by regional finance for hardware maintenance and testing."],
        [7, "Reserve ledger note: Project Cobalt holds a separate supply budget of 80 dollars for laboratory shelving and replacement adapters."],
        [13, "March receipt log: Project Harbor spent 38 dollars on shielded network cables for the primary server rack on Tuesday afternoon."]
      ])
    },
    {
      label: "5-Way Decoy Audit (21 windows)",
      file: "regional_audit_roster.txt",
      q: "Who audits Project Orion?",
      doc: buildSampleDoc([
        [1, "Compliance roster: Gavin audits Project Beacon at the close of every quarter and files the summary."],
        [5, "Testing memo: Project Orion completed its load testing in Burlington ahead of schedule."],
        [9, "Compliance roster: Nora audits Project Summit for annual regional compliance."],
        [12, "Compliance roster: Kieran audits Project Orion and signs the annual ledger."],
        [15, "Compliance roster: Elena audits Project Willow every January with the finance lead."]
      ])
    },
    {
      label: "Contradiction Audit (18 windows)",
      file: "falcon_shipping_audit.txt",
      q: "On what day does the Project Falcon shipment arrive?",
      doc: buildSampleDoc([
        [2, "Early dispatch sheet: Logistics confirmed that the Project Falcon shipment arrives on Tuesday before noon."],
        [13, "Revised dock schedule: Due to freight rerouting, the Project Falcon shipment arrives on Friday afternoon."]
      ])
    },
    {
      label: "Unanswerable Refusal (17 windows)",
      file: "falcon_visitor_notes.txt",
      q: "What is the guest wifi password for Project Falcon?",
      doc: buildSampleDoc([
        [7, "Meeting summary: Project Falcon met in Madison to review timeline milestones and hardware enclosures with Nora."]
      ])
    }
  ];

  var swarmPresetBtns = [], swarmActivePreset = 0, swarmRunning = false, swarmJobSeq = 0;
  var swarmPool = { model: null, workers: [], fallback: false };
  var swarmCurrentWindows = [], swarmWindowRecords = [], swarmSelectedIdx = -1;

  if (swarmNWorkers && typeof navigator !== "undefined" && navigator.hardwareConcurrency) {
    var hw = Math.min(8, Math.max(2, Math.floor(navigator.hardwareConcurrency / 2) * 2));
    Array.prototype.forEach.call(swarmNWorkers.options, function (opt) {
      if (Number(opt.value) === hw) swarmNWorkers.value = String(hw);
    });
  }

  function cornWebScriptUrl() {
    var el = document.querySelector('script[src*="corn-web.js"]');
    return el ? el.src : "/static/corn-web.js";
  }

  function destroySwarmPool() {
    swarmPool.workers.forEach(function (w) {
      try { if (w.worker) w.worker.terminate(); } catch (e) {}
    });
    swarmPool.workers = [];
    swarmPool.model = null;
  }

  function ensureSwarmPool(nWanted) {
    if (!model) return Promise.reject(new Error("Model not loaded"));
    if (swarmPool.model !== model) {
      destroySwarmPool();
      swarmPool.model = model;
      swarmPool.fallback = (typeof Worker === "undefined" || !model.rawBuffer);
    }
    if (swarmPool.fallback) return Promise.resolve({ fallback: true, count: nWanted });

    var readyPromises = [];
    while (swarmPool.workers.length < nWanted) {
      (function (slotIdx) {
        var p = new Promise(function (resolve) {
          try {
            var wk = new Worker(cornWebScriptUrl());
            var entry = { id: slotIdx + 1, worker: wk, ready: false, onMsg: null };
            wk.onmessage = function (ev) {
              var d = ev.data || {};
              if (d.type === "ready" && !entry.ready) {
                entry.ready = true;
                resolve(entry);
                return;
              }
              if (entry.onMsg) entry.onMsg(d);
            };
            wk.onerror = function () {
              swarmPool.fallback = true;
              resolve(null);
            };
            swarmPool.workers.push(entry);
            wk.postMessage({ type: "init", meta: model.meta, buffer: model.rawBuffer });
          } catch (err) {
            swarmPool.fallback = true;
            resolve(null);
          }
        });
        readyPromises.push(p);
      })(swarmPool.workers.length);
    }
    return Promise.all(readyPromises).then(function () {
      if (swarmPool.fallback) {
        destroySwarmPool();
        swarmPool.model = model;
        swarmPool.fallback = true;
        return { fallback: true, count: nWanted };
      }
      return { fallback: false, workers: swarmPool.workers.slice(0, nWanted) };
    });
  }

  function lockSwarm(on) {
    if (!swarmBox) return;
    var dis = on || swarmRunning || !model || !model.meta.swarm;
    if (swarmUpBtn) swarmUpBtn.disabled = dis;
    if (swarmDoc) swarmDoc.disabled = dis;
    if (swarmQ) swarmQ.disabled = dis;
    if (swarmNWorkers) swarmNWorkers.disabled = dis;
    if (swarmMaxWin) swarmMaxWin.disabled = dis;
    if (swarmRun) swarmRun.disabled = dis;
    swarmPresetBtns.forEach(function (b) { b.disabled = dis; });
  }

  function refreshSwarmDocStats() {
    if (!swarmDoc || !swarmDocStats) return;
    if (!model || !model.meta.swarm) { swarmDocStats.textContent = ""; return; }
    var ch = CornWeb.swarmChunkDocument(swarmDoc.value, model.tok);
    var mult = (ch.docTokens / Math.max(1, model.T)).toFixed(1);
    swarmDocStats.textContent = ch.docTokens.toLocaleString() + " tokens · " + ch.windows.length +
      (ch.windows.length === 1 ? " window" : " windows") +
      (ch.docTokens > model.T ? " (" + mult + "× his " + model.T + "-tok window)" : "");
  }

  function loadSwarmPreset(idx, runNow) {
    if (!SWARM_PRESETS[idx]) return;
    swarmActivePreset = idx;
    var p = SWARM_PRESETS[idx];
    if (swarmFileName) swarmFileName.textContent = p.file;
    if (swarmDoc) swarmDoc.value = p.doc;
    if (swarmQ) swarmQ.value = p.q;
    if (swarmErr) swarmErr.textContent = "";
    swarmPresetBtns.forEach(function (b, i) { b.classList.toggle("active", i === idx); });
    refreshSwarmDocStats();
    if (runNow && model && model.meta.swarm && !busy && !swarmRunning) runSwarmDemo();
  }

  function handleSwarmFile(file) {
    if (!file) return;
    if (file.size > 4 * 1024 * 1024) {
      if (swarmErr) swarmErr.textContent = "File is over 4 MB — trim or split it for smooth in-browser CPU scanning.";
      return;
    }
    var reader = new FileReader();
    reader.onload = function () {
      var txt = String(reader.result || "");
      if (!txt.trim()) {
        if (swarmErr) swarmErr.textContent = "That file appears to be empty.";
        return;
      }
      swarmActivePreset = -1;
      swarmPresetBtns.forEach(function (b) { b.classList.remove("active"); });
      if (swarmFileName) swarmFileName.textContent = file.name;
      if (swarmDoc) swarmDoc.value = txt;
      if (swarmErr) swarmErr.textContent = "";
      refreshSwarmDocStats();
    };
    reader.onerror = function () {
      if (swarmErr) swarmErr.textContent = "Could not read that file in the browser.";
    };
    reader.readAsText(file);
  }

  function selectSwarmWindow(idx) {
    if (idx < 0 || idx >= swarmWindowRecords.length) return;
    swarmSelectedIdx = idx;
    var rec = swarmWindowRecords[idx];
    Array.prototype.forEach.call(swarmGrid.children, function (el, i) {
      el.classList.toggle("is-selected", i === idx);
    });
    swarmInspect.hidden = false;
    var numStr = (idx + 1 < 10 ? "0" : "") + (idx + 1);
    swarmInsTitle.textContent = "Window #" + numStr + " (" + rec.tokens + " tokens)";
    if (!rec.traces.length) {
      swarmInsMeta.textContent = rec.skimmed ? "Skipped by BM25 pre-skim (not sent to neural worker)" : "Queued";
    } else {
      var lastT = rec.traces[rec.traces.length - 1];
      swarmInsMeta.textContent = "Worker " + lastT.workerId + " · " + Math.round(lastT.ms) + " ms · " + lastT.genTokens + " gen tokens";
    }
    swarmInsTraces.textContent = "";
    if (!rec.traces.length) {
      var emptyDiv = document.createElement("div");
      emptyDiv.className = "swarm-ins-trace";
      emptyDiv.textContent = rec.skimmed ? "(pre-skimmed out before neural pass)" : "(waiting for worker…)";
      swarmInsTraces.appendChild(emptyDiv);
    } else {
      rec.traces.forEach(function (tr) {
        var d = document.createElement("div");
        d.className = "swarm-ins-trace" + (tr.status === "hit" ? " is-hit" : tr.status === "decoy" ? " is-decoy" : "");
        d.textContent = "[Wave " + tr.wave + " · W" + tr.workerId + "] <|obs|> " + (tr.obs || "(empty)");
        swarmInsTraces.appendChild(d);
      });
    }
    swarmInsText.textContent = rec.text;
  }

  function renderWorkerCards(nWorkers, isFallback) {
    swarmWorkersEl.textContent = "";
    if (swarmWorkerSub) {
      swarmWorkerSub.textContent = isFallback
        ? "Async time-sliced workers running locally in this tab"
        : nWorkers + " dedicated Web Workers running the 3.06M model in parallel";
    }
    var cards = [];
    for (var i = 0; i < nWorkers; i++) {
      var c = document.createElement("div");
      c.className = "swarm-wcard";
      var h = document.createElement("div");
      h.className = "swarm-whead";
      var idSpan = document.createElement("span");
      idSpan.className = "swarm-wid";
      var dot = document.createElement("i");
      dot.className = "swarm-wdot";
      idSpan.appendChild(dot);
      idSpan.appendChild(document.createTextNode("Worker " + (i + 1)));
      var stSpan = document.createElement("span");
      stSpan.className = "swarm-wstate";
      stSpan.textContent = "standing by";
      h.appendChild(idSpan); h.appendChild(stSpan);
      var obsDiv = document.createElement("div");
      obsDiv.className = "swarm-wobs";
      obsDiv.textContent = "idle";
      c.appendChild(h); c.appendChild(obsDiv);
      swarmWorkersEl.appendChild(c);
      cards.push({ el: c, stateEl: stSpan, obsEl: obsDiv });
    }
    return cards;
  }

  function renderNotesScratchpad(notes) {
    swarmNotesList.textContent = "";
    if (!notes.length) {
      var sp = document.createElement("span");
      sp.className = "swarm-notes-empty";
      sp.textContent = "No matching notes yet…";
      swarmNotesList.appendChild(sp);
      return;
    }
    notes.forEach(function (n, idx) {
      var pill = document.createElement("span");
      pill.className = "swarm-note-pill";
      pill.textContent = "(" + (idx + 1) + ") " + n;
      swarmNotesList.appendChild(pill);
    });
  }

  function stopSwarmDemo(msg) {
    if (!swarmRunning) return;
    swarmJobSeq++;
    destroySwarmPool();
    swarmRunning = false;
    if (swarmStop) swarmStop.hidden = true;
    lockSwarm(busy);
    if (swarmStatusTxt && msg) swarmStatusTxt.textContent = msg;
  }

  function runSwarmDemo() {
    if (!model || !model.meta.swarm || busy || swarmRunning) return;
    var docRaw = (swarmDoc ? swarmDoc.value : "").trim();
    var qRaw = (swarmQ ? swarmQ.value : "").trim();
    if (!docRaw || !qRaw) {
      if (swarmErr) swarmErr.textContent = "Provide both a document and a question.";
      return;
    }
    var chunked = CornWeb.swarmChunkDocument(docRaw, model.tok);
    if (!chunked.windows.length) {
      if (swarmErr) swarmErr.textContent = "Could not extract readable text windows from that document.";
      return;
    }
    swarmErr.textContent = "";
    var jobId = ++swarmJobSeq;
    swarmRunning = true;
    lockSwarm(true);
    if (swarmStop) swarmStop.hidden = false;
    swarmStage.hidden = false;
    swarmFinal.hidden = true;
    swarmInspect.hidden = true;

    var nWorkers = Math.max(1, Math.min(8, Number(swarmNWorkers ? swarmNWorkers.value : 4) || 4));
    var maxWin = Number(swarmMaxWin ? swarmMaxWin.value : 48) || 0;
    swarmCurrentWindows = chunked.windows;
    swarmWindowRecords = chunked.windows.map(function (w, i) {
      return { index: i, text: w, tokens: chunked.windowTokens[i] || 0, status: "queued", skimmed: false, traces: [] };
    });
    swarmSelectedIdx = -1;

    // Build window tiles
    swarmGrid.textContent = "";
    var tiles = swarmWindowRecords.map(function (rec, idx) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "swarm-tile";
      btn.setAttribute("role", "listitem");
      var num = document.createElement("span");
      num.className = "st-num";
      num.textContent = "#" + (idx + 1 < 10 ? "0" : "") + (idx + 1);
      var tag = document.createElement("span");
      tag.className = "st-tag";
      tag.textContent = "queued";
      btn.appendChild(num); btn.appendChild(tag);
      btn.addEventListener("click", function () { selectSwarmWindow(idx); });
      swarmGrid.appendChild(btn);
      return { el: btn, tagEl: tag };
    });

    renderNotesScratchpad([]);
    swarmPhase.className = "swarm-phase";
    swarmPhase.textContent = "INIT";
    swarmStatusTxt.textContent = "Spinning up " + nWorkers + " parallel Corn-Jr workers…";
    swarmTele.textContent = "";

    var tStart = performance.now();
    var totalScanned = 0, totalSkipped = 0, totalGenTokens = 0, wavesUsed = 1;
    var finalNotes = [], seenNotesLow = new Set();
    var seenQueries = new Set([qRaw.toLowerCase()]);

    ensureSwarmPool(nWorkers).then(function (poolInfo) {
      if (jobId !== swarmJobSeq) return;
      var effWorkers = Math.min(nWorkers, chunked.windows.length);
      var wCards = renderWorkerCards(effWorkers, poolInfo.fallback);

      function updateTelemetry(doneInWave, totalInWave) {
        var elapsed = ((performance.now() - tStart) / 1000).toFixed(2);
        var skipPct = totalScanned ? Math.round((100 * totalSkipped) / totalScanned) : 0;
        swarmTele.textContent = doneInWave + "/" + totalInWave + " win · " + skipPct + "% skip · " + elapsed + "s";
      }

      function executeWave(waveNum, queries) {
        wavesUsed = waveNum;
        swarmPhase.className = "swarm-phase" + (waveNum > 1 ? " is-wave2" : "");
        swarmPhase.textContent = waveNum === 1 ? "WAVE 1" : "WAVE 2 · MULTI-HOP";
        swarmStatusTxt.textContent = waveNum === 1
          ? "Scanning windows for: “" + qRaw + "”"
          : "Autonomous sub-query: “" + queries.join(" / ") + "”";

        // Build candidate tasks across queries in this wave
        var tasks = [];
        var candSet = new Set();
        queries.forEach(function (q) {
          var cands = CornWeb.swarmPreskim(chunked.windows, q, maxWin);
          cands.forEach(function (c) {
            candSet.add(c.index);
            tasks.push({ wave: waveNum, windowIdx: c.index, query: q, chunk: c.text });
          });
        });
        if (waveNum === 1 && maxWin > 0 && chunked.windows.length > maxWin) {
          swarmWindowRecords.forEach(function (rec, idx) {
            if (!candSet.has(idx)) {
              rec.skimmed = true;
              tiles[idx].el.classList.add("is-skimmed");
              tiles[idx].tagEl.textContent = "skim";
            }
          });
        }

        var totalTasks = tasks.length, nextTask = 0, finishedTasks = 0;
        var waveResults = [];
        updateTelemetry(0, totalTasks);
        if (!totalTasks) return Promise.resolve([]);

        return new Promise(function (resolveWave) {
          function onTaskStart(workerIdx, task) {
            var wc = wCards[workerIdx];
            var numS = "#" + (task.windowIdx + 1 < 10 ? "0" : "") + (task.windowIdx + 1);
            wc.el.className = "swarm-wcard is-busy";
            wc.stateEl.textContent = "Win " + numS + " · Wv" + task.wave;
            wc.obsEl.textContent = "reading " + swarmWindowRecords[task.windowIdx].tokens + " tok…";
            var tile = tiles[task.windowIdx];
            if (!tile.el.classList.contains("is-hit")) {
              tile.el.className = "swarm-tile is-active" + (swarmSelectedIdx === task.windowIdx ? " is-selected" : "");
              tile.tagEl.textContent = "W" + (workerIdx + 1) + "…";
            }
          }

          function onTaskFinish(workerIdx, task, res, ms) {
            if (jobId !== swarmJobSeq) return;
            finishedTasks++;
            totalScanned++;
            totalGenTokens += res.genTokens || 0;
            if (res.status !== "hit") totalSkipped++;

            var rec = swarmWindowRecords[task.windowIdx];
            rec.traces.push({
              wave: task.wave,
              workerId: workerIdx + 1,
              query: task.query,
              status: res.status,
              obs: res.obs,
              fact: res.fact,
              need: res.need,
              ms: ms,
              genTokens: res.genTokens
            });
            if (res.status === "hit") rec.status = "hit";
            else if (rec.status !== "hit" && res.status === "decoy") rec.status = "decoy";
            else if (rec.status === "queued") rec.status = "skip";

            var tile = tiles[task.windowIdx];
            var selCls = swarmSelectedIdx === task.windowIdx ? " is-selected" : "";
            if (rec.status === "hit") {
              tile.el.className = "swarm-tile is-hit" + selCls;
              tile.tagEl.textContent = res.need ? "HIT+W2" : "HIT";
            } else if (rec.status === "decoy") {
              tile.el.className = "swarm-tile is-decoy" + selCls;
              tile.tagEl.textContent = "decoy";
            } else {
              tile.el.className = "swarm-tile is-skip" + selCls;
              tile.tagEl.textContent = "skip";
            }
            if (swarmSelectedIdx === task.windowIdx) selectSwarmWindow(task.windowIdx);

            var wc = wCards[workerIdx];
            var numS = "#" + (task.windowIdx + 1 < 10 ? "0" : "") + (task.windowIdx + 1);
            if (res.status === "hit") {
              wc.el.className = "swarm-wcard is-hit";
              wc.stateEl.textContent = "HIT " + numS + " (" + Math.round(ms) + "ms)";
              wc.obsEl.textContent = "hit. " + res.fact + (res.need ? " → need!" : "");
            } else {
              wc.el.className = "swarm-wcard";
              wc.stateEl.textContent = "Win " + numS + " (" + Math.round(ms) + "ms)";
              wc.obsEl.textContent = res.status === "decoy" ? res.obs : "read. skip (3 tok)";
            }

            waveResults.push({ task: task, res: res });
            // Live preview of notes found so far (ordered by window index)
            var liveHits = waveResults.filter(function (x) { return x.res.status === "hit" && x.res.fact; })
              .sort(function (a, b) { return a.task.windowIdx - b.task.windowIdx; })
              .map(function (x) { return x.res.fact; });
            var previewNotes = finalNotes.concat(liveHits).slice(0, 6);
            if (previewNotes.length) renderNotesScratchpad(previewNotes);

            updateTelemetry(finishedTasks, totalTasks);
            if (finishedTasks >= totalTasks) {
              resolveWave(waveResults);
            } else {
              dispatchNext(workerIdx);
            }
          }

          function dispatchNext(workerIdx) {
            if (jobId !== swarmJobSeq || nextTask >= totalTasks) return;
            var task = tasks[nextTask++];
            onTaskStart(workerIdx, task);
            if (poolInfo.fallback) {
              setTimeout(function () {
                if (jobId !== swarmJobSeq) return;
                var t0 = performance.now();
                var res = CornWeb.swarmReadWindow(model, null, task.query, task.chunk);
                onTaskFinish(workerIdx, task, res, performance.now() - t0);
              }, 0);
            } else {
              var wkEntry = poolInfo.workers[workerIdx];
              wkEntry.onMsg = function (msg) {
                if (msg.jobId !== jobId) return;
                if (msg.type === "windowDone") {
                  onTaskFinish(workerIdx, task, msg.res, msg.ms);
                } else if (msg.type === "error") {
                  onTaskFinish(workerIdx, task, { status: "skip", obs: "error", fact: "", need: null, genTokens: 0 }, 0);
                }
              };
              wkEntry.worker.postMessage({
                type: "readWindow",
                jobId: jobId,
                wave: task.wave,
                windowIdx: task.windowIdx,
                query: task.query,
                chunk: task.chunk
              });
            }
          }

          for (var w = 0; w < effWorkers && nextTask < totalTasks; w++) {
            dispatchNext(w);
          }
        });
      }

      function integrateWaveResults(waveNum, waveResults) {
        // Canonical sort by query order & document windowIdx so multi-thread scheduling never alters math/note order!
        waveResults.sort(function (a, b) { return a.task.windowIdx - b.task.windowIdx; });
        var nextNeeds = [], waveHits = [];
        waveResults.forEach(function (item) {
          var res = item.res, wIdx = item.task.windowIdx, q = item.task.query;
          if (res.status !== "hit" || !res.fact) return;
          var curHit = { wave: waveNum, windowIdx: wIdx, query: q, fact: res.fact, need: res.need };
          var isOverlapEcho = false;
          if (waveHits.length >= 1) {
            var prevH = waveHits[waveHits.length - 1];
            if (prevH.query === q && prevH.windowIdx === wIdx - 1) {
              var ov = CornWeb.swarmSharedOverlap(chunked.windows[wIdx - 1], chunked.windows[wIdx]).toLowerCase();
              if (ov) {
                var fTerms = (res.fact.match(/[A-Za-z0-9]+(?:'[A-Za-z]+)?/g) || [])
                  .map(function (t) { return t.toLowerCase(); })
                  .filter(function (t) { return !CornWeb.SWARM_STOPWORDS.has(t); });
                var pLow = prevH.fact.toLowerCase();
                if (fTerms.length && fTerms.every(function (t) { return ov.indexOf(t) >= 0 || pLow.indexOf(t) >= 0; })) {
                  isOverlapEcho = true;
                }
              }
            }
          }
          waveHits.push(curHit);
          var fk = res.fact.toLowerCase();
          var hasDigit = /\d/.test(fk);
          if (!isOverlapEcho && finalNotes.length < 6 && (hasDigit || !seenNotesLow.has(fk))) {
            seenNotesLow.add(fk);
            finalNotes.push(res.fact);
          }
          if (res.need && waveNum < 2) {
            var nk = res.need.toLowerCase();
            if (!seenQueries.has(nk) && nextNeeds.length < 2) {
              seenQueries.add(nk);
              nextNeeds.push(res.need);
            }
          }
        });
        renderNotesScratchpad(finalNotes);
        return nextNeeds;
      }

      function runPassB() {
        swarmPhase.className = "swarm-phase is-synth";
        swarmPhase.textContent = "PASS B · SYNTHESIS";
        swarmStatusTxt.textContent = finalNotes.length
          ? "Worker 1 synthesizing " + finalNotes.length + (finalNotes.length === 1 ? " note…" : " notes…")
          : "Worker 1 verifying zero-note honest refusal…";
        if (wCards[0]) {
          wCards[0].el.className = "swarm-wcard is-busy";
          wCards[0].stateEl.textContent = "Pass B";
          wCards[0].obsEl.textContent = "joining " + finalNotes.length + " note(s)…";
        }

        return new Promise(function (resolveSynth) {
          if (poolInfo.fallback) {
            setTimeout(function () {
              var t0 = performance.now();
              var syn = CornWeb.swarmSynthesize(model, null, finalNotes, qRaw);
              resolveSynth({ res: syn, ms: performance.now() - t0 });
            }, 0);
          } else {
            var wk0 = poolInfo.workers[0];
            wk0.onMsg = function (msg) {
              if (msg.jobId !== jobId) return;
              if (msg.type === "synthDone") resolveSynth({ res: msg.res, ms: msg.ms });
              else if (msg.type === "error") resolveSynth({ res: { joinObs: "error", answer: msg.error, genTokens: 0, prompt: "" }, ms: 0 });
            };
            wk0.worker.postMessage({ type: "synthesize", jobId: jobId, notes: finalNotes, question: qRaw });
          }
        });
      }

      return executeWave(1, [qRaw]).then(function (w1Res) {
        if (jobId !== swarmJobSeq) return null;
        var needs = integrateWaveResults(1, w1Res);
        if (needs.length && finalNotes.length < 6) {
          return executeWave(2, needs).then(function (w2Res) {
            if (jobId !== swarmJobSeq) return null;
            integrateWaveResults(2, w2Res);
            return runPassB();
          });
        }
        return runPassB();
      }).then(function (synthOut) {
        if (!synthOut || jobId !== swarmJobSeq) return;
        var syn = synthOut.res;
        totalGenTokens += syn.genTokens || 0;
        var totalSec = (performance.now() - tStart) / 1000;
        var skipPct = totalScanned ? ((100 * totalSkipped) / totalScanned).toFixed(1) : "0.0";
        var tokPerSec = Math.round(chunked.docTokens / Math.max(totalSec, 0.001));

        if (wCards[0]) {
          wCards[0].el.className = "swarm-wcard is-hit";
          wCards[0].stateEl.textContent = "Synthesized (" + Math.round(synthOut.ms) + "ms)";
          wCards[0].obsEl.textContent = syn.joinObs || "done";
        }
        if (!finalNotes.length) {
          swarmNotesList.textContent = "";
          var noneSp = document.createElement("span");
          noneSp.className = "swarm-notes-empty";
          noneSp.textContent = "none — every window evicted cleanly";
          swarmNotesList.appendChild(noneSp);
        }

        swarmPhase.className = "swarm-phase is-done";
        swarmPhase.textContent = wavesUsed > 1 ? "DONE · 2 WAVES" : "DONE";
        swarmStatusTxt.textContent = "Completed across " + effWorkers + (effWorkers === 1 ? " worker" : " parallel workers");
        swarmTele.textContent = totalScanned + " win scanned · " + skipPct + "% skip · " + totalSec.toFixed(2) + "s";

        var isRefusal = syn.joinObs.indexOf("join. none") === 0 || !finalNotes.length;
        swarmFinal.hidden = false;
        swarmFinal.className = "tool-result swarm-final " + (isRefusal ? "is-no" : "is-yes");
        swarmVerdict.textContent = isRefusal ? "NOT IN FILE" : (wavesUsed > 1 ? "LINKED (2-WAVE)" : "SYNTHESIZED");
        swarmAnswer.textContent = syn.answer || "(no answer)";
        swarmJoinSent.textContent = syn.prompt || "";
        swarmJoinObs.textContent = syn.joinObs || "(none)";
        swarmPerf.textContent = chunked.docTokens.toLocaleString() + " doc tokens (" + chunked.windows.length + " windows) · " +
          effWorkers + (poolInfo.fallback ? " async workers" : " Web Workers") + " · " +
          wavesUsed + (wavesUsed === 1 ? " wave" : " waves") + " · " + skipPct + "% skipped · " +
          totalSec.toFixed(2) + "s (" + tokPerSec.toLocaleString() + " doc tok/s in browser JS)";

        // Auto-open inspector on the first hit window (or window #01 if refusal) so visitors see a worker's thought immediately!
        var firstHitIdx = -1;
        for (var hi = 0; hi < swarmWindowRecords.length; hi++) {
          if (swarmWindowRecords[hi].status === "hit") { firstHitIdx = hi; break; }
        }
        selectSwarmWindow(firstHitIdx >= 0 ? firstHitIdx : 0);

        swarmRunning = false;
        if (swarmStop) swarmStop.hidden = true;
        lockSwarm(busy);
      });
    }).catch(function (err) {
      if (jobId !== swarmJobSeq) return;
      swarmRunning = false;
      if (swarmStop) swarmStop.hidden = true;
      lockSwarm(busy);
      if (swarmErr) swarmErr.textContent = "Swarm error: " + String(err && err.message ? err.message : err);
    });
  }

  if (swarmPresetsEl && swarmForm) {
    swarmPresetBtns = SWARM_PRESETS.map(function (p, i) {
      var b = document.createElement("button");
      b.type = "button"; b.textContent = p.label; b.disabled = true;
      b.addEventListener("click", function () { loadSwarmPreset(i, true); });
      swarmPresetsEl.appendChild(b);
      return b;
    });
    swarmForm.addEventListener("submit", function (e) { e.preventDefault(); runSwarmDemo(); });
    if (swarmStop) swarmStop.addEventListener("click", function () { stopSwarmDemo("Stopped by user."); });
    if (swarmUpBtn && swarmFile) {
      swarmUpBtn.addEventListener("click", function () { swarmFile.click(); });
      swarmFile.addEventListener("change", function () {
        if (swarmFile.files && swarmFile.files[0]) handleSwarmFile(swarmFile.files[0]);
        swarmFile.value = "";
      });
    }
    if (swarmDrop) {
      ["dragenter", "dragover"].forEach(function (evName) {
        swarmDrop.addEventListener(evName, function (e) {
          e.preventDefault(); e.stopPropagation();
          if (model && model.meta.swarm && !swarmRunning) swarmDrop.classList.add("is-drag");
        });
      });
      ["dragleave", "drop"].forEach(function (evName) {
        swarmDrop.addEventListener(evName, function (e) {
          e.preventDefault(); e.stopPropagation();
          swarmDrop.classList.remove("is-drag");
        });
      });
      swarmDrop.addEventListener("drop", function (e) {
        if (!model || !model.meta.swarm || swarmRunning) return;
        var dt = e.dataTransfer;
        if (dt && dt.files && dt.files[0]) handleSwarmFile(dt.files[0]);
      });
    }
    if (swarmDocToggle && swarmDocWrap) {
      swarmDocToggle.addEventListener("click", function () {
        var openDoc = swarmDocWrap.hidden;
        swarmDocWrap.hidden = !openDoc;
        swarmDocToggle.setAttribute("aria-expanded", openDoc ? "true" : "false");
        swarmDocToggle.textContent = openDoc ? "Hide text" : "View / edit text";
      });
    }
    if (swarmDoc) {
      swarmDoc.addEventListener("input", function () {
        swarmErr.textContent = "";
        if (swarmActivePreset >= 0 && swarmDoc.value !== SWARM_PRESETS[swarmActivePreset].doc) {
          swarmActivePreset = -1;
          swarmPresetBtns.forEach(function (b) { b.classList.remove("active"); });
          if (swarmFileName) swarmFileName.textContent = "edited_document.txt";
        }
        refreshSwarmDocStats();
      });
    }
    if (swarmQ) {
      swarmQ.addEventListener("input", function () { swarmErr.textContent = ""; });
    }
  }

  function updateSwarmPanel(m) {
    if (!swarmBox) return;
    stopSwarmDemo();
    destroySwarmPool();
    var hasSwarm = !!(m && m.meta && m.meta.swarm);
    swarmBox.hidden = !hasSwarm;
    if (swarmStage) swarmStage.hidden = true;
    if (swarmFinal) swarmFinal.hidden = true;
    if (swarmErr) swarmErr.textContent = "";
    if (hasSwarm) {
      loadSwarmPreset(0, false);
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
    updateSwarmPanel(m);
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
      var urlsFor = function (id) { return id === "slot" ? slotUrls : releaseUrls(relManifestEl.href, id); };
      modelPick.addEventListener("change", function () {
        var id = modelPick.value;
        var u = new URL(location.href);
        if (id === "slot") u.searchParams.delete("model"); else u.searchParams.set("model", id);
        history.replaceState(null, "", u.toString());
        loadModel(urlsFor(id), id === "slot" ? null : id, true);
      });
      if (chosen) {
        modelPick.value = chosen;
        loadModel(urlsFor(chosen), chosen === "slot" ? null : chosen, false);
        return;
      }
    }
    loadModel(activeUrls, null, false);
  });
})();
