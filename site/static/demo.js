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
   a click anywhere else; Escape leaves the log as it was). */
(function () {
  "use strict";
  var talk = document.getElementById("talk");
  if (!talk || !window.CornWeb) return;
  function $(id) { return document.getElementById(id); }
  var lines = $("lines"), form = $("say"), input = $("line"), send = form.querySelector("button"),
      again = $("again"), cannot = $("cannot"), room = $("room"), check = $("check"),
      save = $("save"), kept = $("kept"), log = [], slip = lines.parentNode, box = null, boxIn = null, boxFor = null,
      picks = Array.prototype.slice.call(document.querySelectorAll("#openers button"));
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
      say("He cannot read " + quote(read.unknown) + ": he knows letters and the marks of his messages, and no numbers or other symbols.");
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

  function shut(keep) {
    if (!boxFor) return;
    var f = boxFor;
    boxFor = null;
    if (keep) { f.entry.expected = boxIn.value.replace(/\s+/g, " ").trim(); mark(f.btn, f.entry); }
    box.hidden = true; f.btn.setAttribute("aria-expanded", "false");
  }

  function hope(btn, entry) {
    var same = boxFor && boxFor.btn === btn;
    shut(true);
    if (same) return;
    if (!box) {
      var lab = document.createElement("label"), ok = document.createElement("button");
      box = document.createElement("form"); boxIn = document.createElement("input");
      box.className = "hopebox"; box.setAttribute("autocomplete", "off");
      boxIn.type = "text"; boxIn.id = "hoped"; boxIn.maxLength = 200; boxIn.spellcheck = false;
      boxIn.setAttribute("enterkeyhint", "done"); boxIn.setAttribute("autocapitalize", "sentences");
      lab.htmlFor = "hoped"; lab.textContent = "The reply you hoped for";
      ok.type = "submit"; ok.textContent = "Keep";
      box.appendChild(lab); box.appendChild(boxIn); box.appendChild(ok);
      box.addEventListener("submit", function (e) { e.preventDefault(); shut(true); input.focus(); });
      box.addEventListener("keydown", function (e) {
        if (e.key !== "Escape" || !boxFor) return;
        var b = boxFor.btn;
        shut(false); b.focus();
      });
      slip.appendChild(box);
    }
    boxFor = { btn: btn, entry: entry };
    boxIn.value = entry.expected || "";
    box.style.top = (btn.offsetTop + btn.offsetHeight + 4) + "px";
    box.hidden = false; btn.setAttribute("aria-expanded", "true");
    boxIn.focus(); boxIn.select();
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
    if (kept && log.length) kept.textContent = log.length + (log.length === 1 ? " exchange" : " exchanges") +
      " kept in this page; nothing leaves it unless you save. The arrow beside a reply of his takes the one you hoped for.";
  }

  function download() {
    if (!log.length) return;
    var d = new Date(), two = function (n) { return (n < 10 ? "0" : "") + n; };
    var stamp = d.getFullYear() + two(d.getMonth() + 1) + two(d.getDate()) + "-" + two(d.getHours()) + two(d.getMinutes());
    var blob = new Blob([log.map(function (e) { return JSON.stringify(e); }).join("\n") + "\n"], { type: "application/x-ndjson" });
    var a = document.createElement("a"), url = URL.createObjectURL(blob);
    a.href = url; a.download = "corn-jr-talk-" + stamp + ".jsonl";
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 2000);
  }

  function lock(on) {
    send.disabled = on;
    picks.forEach(function (b) { b.disabled = on; });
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
      room.textContent = rows.length ? "he answers each message on its own: he does not see the ones before it" : "";
      again.disabled = !rows.length;
      return;
    }
    var from = chat.view(), seen = Math.min(chat.hist.length, chat.window);
    rows.forEach(function (r) { r.el.classList.toggle("gone", r.end <= from); });
    room.textContent = rows.length ? "he is reading " + seen + " of " + chat.window + " pieces" +
      (from > 0 ? "; the pale lines have slid out of his view" : "") : "";
    again.disabled = !rows.length;
  }

  function follow() {
    var over = form.getBoundingClientRect().bottom - (innerHeight - 12);
    if (over > 0) scrollBy({ top: over, behavior: reduce ? "auto" : "smooth" });
  }

  function tell(text, refocus) {
    if (busy || !chat) return;
    var read = model.tok.readLine(text), f = model.meta.frame;
    if (!read.ids.length && !read.unknown.length) return;
    if (read.unknown.length) { complain(read); return; }
    if (f.open.length + f.user.length + read.ids.length + f.say.length > chat.window) { say("That is more than he reads at once."); return; }
    var typed = text.replace(/\s+/g, " ").trim(), card = model.meta.card || {};
    shut(true); say(""); input.removeAttribute("aria-invalid"); input.value = "";
    var mine = row("you", "you", read.text), his = row("him", "he wrote", ""), ids = [];
    mine.end = chat.hist.length + f.user.length + read.ids.length + f.say.length;
    his.el.classList.add("writing");
    busy = true; lock(true); again.disabled = false;
    if (model.oneLine && read.text !== typed) mine.body.title = "you typed: " + typed;
    var run = ++epoch, it = chat.reply(read.ids, read.text);
    (function step() {
      if (run !== epoch) return;        // the conversation was cleared under him
      var n = it.next();
      if (n.done) {
        his.el.classList.remove("writing");
        if (!ids.length) { his.body.textContent = "(he wrote nothing)"; his.body.className = "m"; }
        his.end = chat.hist.length;
        var entry = { at: new Date().toISOString(), model: card.name || "", seed: card.seed, typed: typed, read: read.text,
                      reply: ids.length ? his.body.textContent : "", expected: "" };
        log.push(entry); arrow(his, entry); tally();
        busy = false; lock(false); refresh(); follow();
        if (refocus) input.focus();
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
    shut(true);
    chat.reset();
    rows = []; lines.textContent = ""; input.value = "";
    busy = false; lock(false); say(""); input.removeAttribute("aria-invalid");
    refresh();
    input.focus();
  }

  form.addEventListener("submit", function (e) { e.preventDefault(); tell(input.value, true); });
  document.addEventListener("mousedown", function (e) {      // a click anywhere else keeps what was written
    if (boxFor && !box.contains(e.target) && !boxFor.btn.contains(e.target)) shut(true);
  });
  if (save) save.addEventListener("click", download);
  again.addEventListener("click", function () { if (chat) fresh(); });
  picks.forEach(function (b) { b.addEventListener("click", function () { tell(b.textContent, false); }); });
  input.addEventListener("input", function () {
    if (!model) return;
    var read = model.tok.readLine(input.value);
    if (read.unknown.length) complain(read); else { say(""); input.removeAttribute("aria-invalid"); }
  });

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
    open.textContent = on ? "Hide the words" : "Show every word he " + (model && model.tok.kind === "spelt" ? "reads whole" : "can read");
  });

  // PyTorch's answers, replayed here one prompt at a time so the page never
  // stalls on them. Resolves to the merged result, or null when parity.json
  // could not be fetched (then he is unchecked, which the page says).
  function verify() {
    return fetch($("demo-parity").href, { cache: "no-cache" }).then(function (r) {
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

  shown(function () {
    CornWeb.load($("demo-model").href, $("demo-weights").href).then(function (m) {
      model = m;
      say("Checking him against PyTorch.");
      return verify();
    }).then(function (got) {
      if (got && !got.ok) {
        check.textContent = "differs from PyTorch: " + got.bad[0];
        say("This browser computes him differently from PyTorch, so the page will not put words in his mouth.");
        if (window.console) console.warn("corn-web parity", got.bad);
        return;
      }
      check.textContent = got ? "agrees with PyTorch on " + got.prompts + " prompts, to " + got.worst.toFixed(5)
                              : "could not be checked against PyTorch";
      chat = new CornWeb.Chat(model);
      input.disabled = false; lock(false); say(""); refresh();
      talk.classList.add("ready");
    }).catch(function (err) {
      say("He could not be fetched. Reload the page to try again.");
      if (window.console) console.error(err);
    });
  });
})();
