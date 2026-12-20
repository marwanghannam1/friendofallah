/* friendofallah.com/inspiration: "Be Inspired" picks one of the Names of Allah badges at random (never the same one twice
   in a row) and fills the card. The address ends in #name so a Name can be shared; opening that link shows the same Name. */
(function () {
  var B = window.INSP || [];
  if (!B.length) return;
  var $ = function (id) { return document.getElementById(id); };
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  function star(cx, cy, R, r) {
    var p = [];
    for (var i = 0; i < 16; i++) {
      var a = Math.PI / 8 * i - Math.PI / 2, d = i % 2 ? r : R;
      p.push((cx + d * Math.cos(a)).toFixed(1) + "," + (cy + d * Math.sin(a)).toFixed(1));
    }
    return p.join(" ");
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function arSize(ar) { var n = ar.replace(/[ً-ٰٟۡ]/g, "").length; return n <= 7 ? 44 : n <= 9 ? 38 : n <= 12 ? 31 : n <= 16 ? 25 : 19; }
  function trSize(tr) { return tr.length <= 11 ? 17 : tr.length <= 15 ? 15 : tr.length <= 20 ? 12.5 : 10.5; }
  function svg(b) {   // the same eight-point star enamel badge as /badges
    return '<svg viewBox="0 0 260 260" role="img" aria-label="' + esc(b.tr) + ' badge"><defs>' +
      '<linearGradient id="ig" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff3c4"/><stop offset=".35" stop-color="#e9bf62"/><stop offset=".6" stop-color="#b9822f"/><stop offset=".85" stop-color="#f1d184"/><stop offset="1" stop-color="#9b6a24"/></linearGradient>' +
      '<radialGradient id="ie" cx="45%" cy="35%"><stop offset="0" stop-color="' + b.c[0] + '"/><stop offset="1" stop-color="' + b.c[1] + '"/></radialGradient>' +
      '<pattern id="ip" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M10 0L13 7L20 10L13 13L10 20L7 13L0 10L7 7Z" fill="none" stroke="rgba(244,213,141,.12)" stroke-width="1"/></pattern></defs>' +
      '<polygon points="' + star(130, 130, 124, 104) + '" fill="url(#ig)"/>' +
      '<polygon points="' + star(130, 130, 114, 96) + '" fill="url(#ie)"/>' +
      '<polygon points="' + star(130, 130, 114, 96) + '" fill="url(#ip)"/>' +
      '<circle cx="130" cy="130" r="76" fill="none" stroke="url(#ig)" stroke-width="2.5"/>' +
      '<circle cx="130" cy="130" r="70" fill="rgba(0,0,0,.25)"/>' +
      '<text x="130" y="136" text-anchor="middle" font-family="Amiri, serif" font-size="' + arSize(b.ar) + '" font-weight="700" fill="url(#ig)">' + esc(b.ar) + "</text>" +
      '<text x="130" y="172" text-anchor="middle" font-family="Nunito Sans, sans-serif" font-size="' + trSize(b.tr) + '" font-weight="800" fill="#fbe9b8">' + esc(b.tr) + "</text></svg>";
  }

  var card = $("insp-card"), cur = -1;
  function text(id, s) { $(id).textContent = s || ""; }
  function show(i) {
    cur = i; var b = B[i];
    card.className = "insp-card st-" + b.sk;
    $("insp-badge").innerHTML = svg(b);
    text("insp-ar", b.ar); text("insp-tr", b.tr); text("insp-en", b.en);
    // one coloured label for every stage this Name appears in: body, mind, heart, nafs (user, 26 Nov 2026)
    var LBL = { body: "Body", mind: "Mind", heart: "Heart", nafs: "Nafs", steps: "3 simple steps", khalwa: "In-person gathering" };
    var seen = [], chips = $("insp-chips"); chips.innerHTML = "";
    ((window.INSP_PL || [])[b.nk] || []).forEach(function (s) { if (seen.indexOf(s.s) < 0) seen.push(s.s); });
    if (seen.indexOf(b.sk) < 0) seen.push(b.sk);
    seen.sort(function (x, y) { var o = ["body", "mind", "heart", "nafs", "steps", "khalwa"]; return o.indexOf(x) - o.indexOf(y); });
    seen.forEach(function (k) { var sp = document.createElement("span"); sp.className = "insp-stage st-" + k; sp.textContent = LBL[k] || k; chips.appendChild(sp); });
    text("insp-group", b.sk === "steps" || !b.g ? "" : "This badge: " + b.g); $("insp-group").hidden = b.sk === "steps" || !b.g;
    text("insp-ln", b.ln ? "“" + b.ln + "”" : ""); $("insp-ln").hidden = !b.ln;
    var WY = (window.INSP_WAYS || [])[b.nk] || [], wol = $("insp-ways"); wol.innerHTML = "";   // 5 ways to reflect the Name today
    $("insp-ways-h").textContent = b.tr === "Dhikr" ? "5 ways to remember Allah today" : "5 ways to reflect " + b.tr + " (" + b.en + ") today";
    WY.forEach(function (w) {
      var li = document.createElement("li"), tag = document.createElement("span"), p = document.createElement("p");
      tag.className = "iw-area iw-" + w[0].toLowerCase().replace(/\s+/g, "-"); tag.textContent = w[0] === "Work" ? "Work / School" : w[0]; p.textContent = w[1];
      li.appendChild(tag); li.appendChild(p); wol.appendChild(li);
    });
    $("insp-ways-box").hidden = !WY.length;
    var PL = (window.INSP_PL || [])[b.nk] || [];
    var ul = $("insp-sheets"); ul.innerHTML = "";   // every sheet that has this Name: body, mind, heart, nafs
    if (b.sk === "khalwa") { var kl = document.createElement("li"); kl.textContent = "Day 40 · The in-person gathering"; ul.appendChild(kl); }
    PL.forEach(function (s) {
      var li = document.createElement("li"), a = document.createElement("a");
      a.href = s.u; a.target = "_blank"; a.rel = "noopener"; a.textContent = s.l;
      li.appendChild(a); li.appendChild(langLinks(s)); ul.appendChild(li);
    });
    var box = $("insp-tasks"); box.innerHTML = "";   // one box per sheet, worded exactly as on the sheet
    PL.forEach(function (s) {
      var d = document.createElement("section"); d.className = "insp-task st-" + s.s;
      var hd = document.createElement("header");
      hd.innerHTML = '<span class="it-stage"></span><span class="it-kick"></span><h4></h4>';
      hd.querySelector(".it-stage").textContent = s.st; hd.querySelector(".it-kick").textContent = s.k; hd.querySelector("h4").textContent = s.h;
      d.appendChild(hd);
      s.t.forEach(function (t) {
        var w = document.createElement("div"); w.className = "it-item";
        var lab = document.createElement("b"); lab.textContent = t[0]; w.appendChild(lab);
        t[1].forEach(function (line) { var p = document.createElement("p"); p.textContent = line; w.appendChild(p); });
        d.appendChild(w);
      });
      if (s.w) {   // how doing these actions reflects the Name
        var y = document.createElement("div"); y.className = "it-why";
        var yh = document.createElement("b"); yh.textContent = s.w[0]; y.appendChild(yh);
        var yp = document.createElement("p"); yp.textContent = s.w[1]; y.appendChild(yp);
        if (s.w[2]) { var yq = document.createElement("p"); yq.className = "it-q"; yq.textContent = "“" + s.w[2] + "”"; y.appendChild(yq); }
        d.appendChild(y);
      }
      var a = document.createElement("a"); a.className = "it-open"; a.href = s.u; a.target = "_blank"; a.rel = "noopener";
      a.textContent = "Open this sheet (page " + s.pg + ")"; d.appendChild(a); d.appendChild(langLinks(s));
      box.appendChild(d);
    });
    document.querySelector(".insp-tasks-h").hidden = !PL.length; $("insp-tasks-note").hidden = !PL.length;
    text("insp-e", b.e); text("insp-r", b.r); $("insp-quote").hidden = !b.e;
    text("insp-ea", b.ea); $("insp-ea").hidden = !b.ea;   // the Arabic of the ayah or hadith
    paintTick(b);
    $("insp-print").href = b.p;
    $("insp-print").setAttribute("aria-label", "Print the " + b.tr + " certificate (PDF)");
    paintAyahs(b);
    try { history.replaceState(null, "", "#" + b.id); } catch (e) {}
  }
  // The root in the Qur'an: one green box, always open (user, 18 Dec 2026): opening paragraph, the main ways it is used,
  // the ayahs title + tip, then each way as a twisty holding its ayah lines (18 Dec 2026); each ayah opens when tapped.
  var ROOTC = {}, ay = $("insp-ayahs");
  function paintAyahs(b) {
    var rt = b.rt || ""; ay.setAttribute("data-rt", rt); ay.hidden = !rt; $("insp-ayahs-body").innerHTML = "";
    if (!rt) return;
    $("insp-ayahs-h").textContent = "📖 The root of " + b.tr + " in the Qur'an";
    if (ROOTC[rt]) return fillAyahs(ROOTC[rt]);
    $("insp-ayahs-body").textContent = "Loading…";
    fetch("/js/roots/" + rt + ".json").then(function (r) { return r.json(); }).then(function (d) { ROOTC[rt] = d; if (ay.getAttribute("data-rt") === rt) fillAyahs(d); })
      .catch(function () { if (ay.getAttribute("data-rt") === rt) $("insp-ayahs-body").textContent = "Couldn't load the ayahs. Check your connection and try again."; });
  }
  // a small inline button for one ayah; tapping opens the ayah (Arabic, English, copy) under its bullet (19 Dec 2026)
  function themePill(v, pans) {
    var el = function (tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };
    var b = el("button", "ia-tp"); b.type = "button"; b.setAttribute("aria-expanded", "false"); b.setAttribute("aria-label", "Show ayah " + v.k);
    b.innerHTML = '<span class="ia-tp-k"></span><span class="ia-tp-c" aria-hidden="true">\u25B8</span>'; b.firstChild.textContent = v.k;
    var pan = null;
    b.addEventListener("click", function () {
      if (!pan) {
        pan = el("div", "ia-tpan");
        var ar = el("p", "ia-tpan-ar"); ar.lang = "ar"; ar.dir = "rtl";
        v.w.forEach(function (w, i) { ar.appendChild(el("span", v.h.indexOf(i + 1) >= 0 ? "ia-hl" : "", w)); ar.appendChild(document.createTextNode(" ")); });
        pan.appendChild(ar); pan.appendChild(el("p", "ia-tpan-en", v.t)); pan.appendChild(el("p", "ia-tpan-ref", "Qur'an " + v.k + " \u00B7 Saheeh International"));
        var cp = el("button", "ia-copy"); cp.type = "button"; cp.setAttribute("aria-label", "Copy ayah " + v.k + " in Arabic and English");
        cp.innerHTML = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1"/></svg><span>Copy ayah</span>';
        cp.addEventListener("click", function () {
          var c = v.w.join(" ") + " \uFD3F" + v.k.split(":")[1] + "\uFD3E\n" + v.t + "\n(Qur'an " + v.k + ", Saheeh International)";
          iaCopy(c, function () { var s = cp.querySelector("span"); s.textContent = "Copied \u2713"; cp.classList.add("ok"); setTimeout(function () { s.textContent = "Copy ayah"; cp.classList.remove("ok"); }, 2000); });
        });
        pan.appendChild(cp); pan.hidden = true; pans.appendChild(pan);
      }
      var o = pan.hidden; pan.hidden = !o; b.setAttribute("aria-expanded", String(o)); b.classList.toggle("open", o);
    });
    return b;
  }
  // copy text to the clipboard, with a fallback for older phones (17 Dec 2026)
  function iaCopy(txt, done) {
    if (navigator.clipboard && window.isSecureContext) { navigator.clipboard.writeText(txt).then(done, function () { iaCopyOld(txt); done(); }); }
    else { iaCopyOld(txt); done(); }
  }
  function iaCopyOld(txt) {
    var ta = document.createElement("textarea"); ta.value = txt; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = "0";
    document.body.appendChild(ta); ta.select(); try { document.execCommand("copy"); } catch (e) {} document.body.removeChild(ta);
  }

  function fillAyahs(d) {
    var box = $("insp-ayahs-body"); box.innerHTML = "";
    function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
    // opening paragraph with the root letters and how many times it appears (user, 17-18 Dec 2026), then the main ways it is used
    var times = d.n === 1 ? "once" : d.n === 2 ? "twice" : d.n + " times";
    box.appendChild(el("p", "ia-intro", (d.intro || "").replace(/^(The root [^A-Za-z]+?)( is | means )/, "$1, which appears " + times + " in the Qur'an,$2")));
    var ul = el("ul", "ia-themes");
    var VK = {}; d.forms.forEach(function (f) { f.v.forEach(function (v) { VK[v.k] = v; }); });
    // each bullet: its ayahs as small buttons inside the text, on the same line; the ayah opens under the bullet (user, 19 Dec 2026)
    (d.themes || []).forEach(function (x, i) {
      var li = el("li"), txt = el("span"), pans = el("div", "ia-tpans"), refs = (d.tk || [])[i] || [];
      li.appendChild(el("b", null, x[0])); li.appendChild(document.createTextNode(": "));
      var s = x[1], marks = [];   // [position, key, replace length]
      refs.forEach(function (r) {
        if (r[1] === "ref") { var m = new RegExp("(^|[^\\d:])" + r[0].replace(":", "\\:") + "(?![\\d:])").exec(s); if (m) { var p0 = m.index + m[1].length, ln = r[0].length; if (s.charAt(p0 - 1) === "(" && s.charAt(p0 + ln) === ")") { p0--; ln += 2; } marks.push([p0, r[0], ln]); return; } }
        if (r[1] === "quote" && r[2]) { var q = s.indexOf(r[2]); if (q >= 0) { var e = q + r[2].length; if (/['"\u201d\u2019]/.test(s.charAt(e))) e++; marks.push([e, r[0], 0]); return; } }
        marks.push([s.length, r[0], 0]);
      });
      marks.sort(function (a, b) { return a[0] - b[0]; });
      var at = 0;
      marks.forEach(function (m) {
        txt.appendChild(document.createTextNode(s.slice(at, m[0]) + (m[2] ? "" : " "))); at = m[0] + m[2];
        txt.appendChild(themePill(VK[m[1]], pans));
      });
      txt.appendChild(document.createTextNode(s.slice(at))); li.appendChild(txt); li.appendChild(pans); ul.appendChild(li);
    });
    box.appendChild(ul);
    // bold white title, then the count, then how to use it (user, 16 Dec 2026)
    var hd = el("h3", "ia-title", "Every ayah with the root of "); hd.appendChild(el("span", "ia-nowrap", B[cur] ? B[cur].tr : "this Name"));
    hd.appendChild(document.createTextNode(" ")); hd.appendChild(el("span", "ia-title-ar", d.root)); box.appendChild(hd);
    var cnt = el("p", "ia-count"); var nA = {}; d.forms.forEach(function (f) { f.v.forEach(function (v) { nA[v.k] = 1; }); }); nA = Object.keys(nA).length;
    // make clear this is the full list, not a selection (user, 19 Dec 2026)
    cnt.innerHTML = "<b>This is the complete list, not a selection:</b> " + (d.n === 1 ? "the only time" : "all <b>" + d.n + "</b> times") + " this root appears in the Qur'an" +
      (nA !== d.n ? " (in " + nA + " ayah" + (nA === 1 ? "" : "s") + ")" : "") + (d.forms.length > 1 ? ", grouped by word form" : "") + ". The word from this root is shown in white.";
    box.appendChild(cnt);
    var tip = el("p", "ia-tip"); tip.innerHTML = "👇 <b>Tap any heading below</b> to see its ayahs, then tap an ayah to read it in full.";
    box.appendChild(tip);
    // one twisty per way the word is used, then one line per ayah, then the full ayah
    d.forms.forEach(function (f) {
      // each way is a twisty: the ayah examples stay hidden until it is tapped (user, 18 Dec 2026)
      var fd = el("details", "ia-form"), fs = el("summary", "ia-fhead");
      // one line: title + (tap to see the ayahs); then the reflection with the word form in brackets (user, 16 Dec 2026)
      var t1 = el("span", "ia-fl", f.l || (f.m ? f.m.charAt(0).toUpperCase() + f.m.slice(1) : f.f));
      t1.appendChild(document.createTextNode(" ")); t1.appendChild(el("span", "ia-fn", f.v.length === 1 ? "1 ayah" : f.v.length + " ayahs"));
      t1.appendChild(document.createTextNode(" ")); t1.appendChild(el("span", "ia-hint", f.v.length === 1 ? "(tap to see the ayah)" : "(tap to see the ayahs)"));
      fs.appendChild(t1);
      var gram = f.f.replace(/\s*\((form [IVX]+)\)/, " $1") + " · " + f.x;
      var t4 = el("span", "ia-fr");
      if (f.r) { t4.appendChild(el("b", null, "🌱 In your life: ")); t4.appendChild(document.createTextNode(f.r + " ")); }
      t4.appendChild(el("small", "ia-fg", "(" + gram + ")"));
      // the heading and "In your life" show without tapping; only the ayahs sit inside the twisty (user, 18 Dec 2026)
      fs.appendChild(t4); fd.appendChild(fs);
      f.v.forEach(function (v) {
        var it = el("details", "ia-item"), sm = el("summary");
        // corpus.quran.com's own Arabic line for this ayah, root word in white (user, 16 Dec 2026)
        if (v.a && v.a.length) { var sa = el("span", "ia-sa"); sa.lang = "ar"; sa.dir = "rtl";
          v.a.forEach(function (g) { sa.appendChild(el("span", g[1] ? "ia-hl" : "", g[0])); sa.appendChild(document.createTextNode(" ")); }); sm.appendChild(sa); }
        sm.appendChild(el("span", "ia-ref", v.k)); var su = el("span", "ia-sum");
        // corpus.quran.com's own English for the root word (user chose it, 16 Dec 2026)
        var gl = v.g || v.s || ""; su.appendChild(document.createTextNode(gl.charAt(0).toUpperCase() + gl.slice(1) + " "));
        su.appendChild(el("span", "ia-hint", "(tap to see the Arabic)")); sm.appendChild(su); it.appendChild(sm);
        var ar = el("p", "ia-ar"); ar.lang = "ar"; ar.dir = "rtl";
        v.w.forEach(function (w, i) { ar.appendChild(el("span", v.h.indexOf(i + 1) >= 0 ? "ia-hl" : "", w)); ar.appendChild(document.createTextNode(" ")); });
        it.appendChild(ar); it.appendChild(el("p", "ia-en", v.t));
        // copy button: ayah in Arabic and English (user, 17 Dec 2026)
        var cp = el("button", "ia-copy"); cp.type = "button"; cp.setAttribute("aria-label", "Copy ayah " + v.k + " in Arabic and English");
        cp.innerHTML = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1"/></svg><span>Copy ayah</span>';
        cp.addEventListener("click", function () {
          var txt = v.w.join(" ") + " \uFD3F" + v.k.split(":")[1] + "\uFD3E\n" + v.t + "\n(Qur'an " + v.k + ", Saheeh International)";
          iaCopy(txt, function () { var s = cp.querySelector("span"); s.textContent = "Copied \u2713"; cp.classList.add("ok");
            setTimeout(function () { s.textContent = "Copy ayah"; cp.classList.remove("ok"); }, 2000); });
        });
        it.appendChild(cp); fd.appendChild(it);
      });
      box.appendChild(fd);
    });
    box.appendChild(el("p", "ia-src", "Root list from corpus.quran.com. Translation: " + d.tr + "."));
  }
  function langLinks(s) {   // the same sheet in Arabic, Urdu and Bangla
    var sp = document.createElement("span"); sp.className = "it-langs";
    [["English", s.u]].concat(s.tl || []).forEach(function (x) {   // English first, so every language is a clear button
      var a = document.createElement("a"); a.href = x[1]; a.target = "_blank"; a.rel = "noopener"; a.textContent = x[0];
      a.setAttribute("aria-label", "Open this sheet in " + ({ "English": "English", "العربية": "Arabic", "اردو": "Urdu", "বাংলা": "Bangla" }[x[0]] || x[0]));
      sp.appendChild(a);
    });
    return sp;
  }
  function pick() { var i; do { i = Math.floor(Math.random() * B.length); } while (B.length > 1 && i === cur); return i; }

  var go = $("insp-go"), busy = false;
  go.addEventListener("click", function () {
    if (busy) return;
    var target = pick();
    if (reduce) { show(target); card.scrollIntoView({ block: "start" }); return; }
    busy = true; go.disabled = true;
    card.classList.add("shuffling");
    var n = 0, steps = 9;
    (function tick() {   // a short shuffle through a few badges, then land on the chosen one
      if (n++ < steps) { show(pick()); card.className += " shuffling"; setTimeout(tick, 60 + n * 14); return; }
      show(target); card.classList.add("landed");
      busy = false; go.disabled = false;
      var top = card.getBoundingClientRect().top;
      if (top > innerHeight * 0.6 || top < 0) card.scrollIntoView({ behavior: "smooth", block: "start" });
    })();
  });

  $("insp-copy").addEventListener("click", function () {
    var url = location.href, btn = this;
    var done = function () { btn.textContent = "Link copied ✓"; setTimeout(function () { btn.textContent = "Copy a link to this Name"; }, 2000); };
    if (navigator.clipboard) navigator.clipboard.writeText(url).then(done, function () { prompt("Copy this link:", url); });
    else prompt("Copy this link:", url);
  });

  // "Reflected for a day" tick box: remembered on this device, counted out of all the badges, with a celebration
  var KEY = "foa_reflected_v1";
  function loadR() { try { return JSON.parse(localStorage.getItem(KEY) || "[]"); } catch (e) { return []; } }
  function saveR(a) { try { localStorage.setItem(KEY, JSON.stringify(a)); } catch (e) {} }
  var ids = {}; B.forEach(function (b) { ids[b.id] = 1; });
  var done = new Set(loadR().filter(function (x) { return ids[x]; }));
  function paintTick(b) {
    var t = $("insp-tick"), on = done.has(b.id);
    t.classList.toggle("on", on); t.setAttribute("aria-checked", on ? "true" : "false");
    $("insp-count").textContent = done.size;
  }
  // the count opens a list of every Name reflected, each with a tick box to untick, and a way back (user, 27 Nov 2026)
  var hero = document.querySelector(".insp-hero"), main = document.querySelector("section.insp"), list = $("insp-list");
  function svgSmall(b) { return svg(b).replace(/id="(ig|ie|ip)"/g, 'id="$1' + b.id + '"').replace(/url\(#(ig|ie|ip)\)/g, "url(#$1" + b.id + ")"); }
  function renderList() {
    var ul = $("il-ul"); ul.innerHTML = "";
    B.forEach(function (b) {
      if (!done.has(b.id) && !shown[b.id]) return;
      shown[b.id] = 1;   // stays in the list after unticking, so it can be ticked again
      var li = document.createElement("li"); li.className = "il-row st-" + b.sk;
      var t = document.createElement("button"); t.type = "button"; t.className = "itick" + (done.has(b.id) ? " on" : "");
      t.setAttribute("role", "checkbox"); t.setAttribute("aria-checked", done.has(b.id) ? "true" : "false");
      t.setAttribute("aria-label", "Reflected " + b.tr + " for a day"); t.innerHTML = '<span aria-hidden="true">✓</span>';
      t.addEventListener("click", function () {
        if (done.has(b.id)) done.delete(b.id); else { done.add(b.id); celebrate(); }
        saveR(Array.from(done)); renderList();
      });
      var a = document.createElement("a"); a.href = "#" + b.id; a.className = "il-name";
      a.innerHTML = '<span class="il-badge"></span><span class="il-txt"><b></b><i></i><small></small></span><span class="il-ar" lang="ar" dir="rtl"></span>';
      a.querySelector(".il-badge").innerHTML = svgSmall(b);
      a.querySelector("b").textContent = b.tr; a.querySelector("i").textContent = b.en; a.querySelector("small").textContent = b.g;
      a.querySelector(".il-ar").textContent = b.ar;
      a.addEventListener("click", function (ev) { ev.preventDefault(); closeList(B.indexOf(b)); });
      li.appendChild(t); li.appendChild(a); ul.appendChild(li);
    });
    $("il-count").textContent = done.size;
    $("il-empty").hidden = !!ul.children.length;
  }
  var shown = {};
  function openList() {
    shown = {}; renderList();
    hero.hidden = true; main.hidden = true; list.hidden = false;
    try { history.replaceState(null, "", "#reflected"); } catch (e) {}
    window.scrollTo(0, 0);
  }
  function closeList(i) {
    list.hidden = true; hero.hidden = false; main.hidden = false;
    show(typeof i === "number" && i >= 0 ? i : cur);
    window.scrollTo(0, 0);
  }
  document.querySelectorAll(".ian-chip").forEach(function (x) {   // the Names list at the foot of the page (user, 13 Dec 2026)
    x.addEventListener("click", function () {
      show(+x.getAttribute("data-i"));
      card.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    });
  });
  $("insp-count-btn").addEventListener("click", openList);
  document.querySelectorAll(".insp-back").forEach(function (x) { x.addEventListener("click", function () { closeList(); }); });

  $("insp-tick").addEventListener("click", function () {
    var b = B[cur];
    if (done.has(b.id)) done.delete(b.id); else { done.add(b.id); celebrate(); }
    saveR(Array.from(done)); paintTick(b);
  });
  function celebrate() {
    var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
    var cv = document.createElement("canvas");
    cv.className = "bconfetti"; cv.setAttribute("aria-hidden", "true");
    document.body.appendChild(cv);
    var dpr = Math.min(window.devicePixelRatio || 1, 2), W = innerWidth, H = innerHeight;
    cv.width = W * dpr; cv.height = H * dpr;
    var ctx = cv.getContext("2d"); ctx.scale(dpr, dpr);
    var golds = ["#f4d58d", "#e9bf62", "#fff3c4", "#d4a24a", "#f1d184", "#b9822f"];
    var n = reduce ? 30 : Math.min(160, Math.round(W / 3)), P = [];
    for (var i = 0; i < n; i++) {
      var kind = i % 3 === 0 ? "star" : "piece";   // a third stars, the rest thick confetti (no flowers, user 12 Nov 2026)
      P.push({ x: Math.random() * W, y: -20 - Math.random() * H * 0.6, vx: (Math.random() - 0.5) * 1.6,
               vy: 1.6 + Math.random() * 2.4, r: kind === "piece" ? 7 + Math.random() * 5 : 8 + Math.random() * 6,
               a: Math.random() * Math.PI * 2, va: (Math.random() - 0.5) * 0.2, w: Math.random() * Math.PI * 2,
               c: golds[i % golds.length], k: kind });
    }
    function drawStar(p) {   // five-point gold star with a darker gold edge
      ctx.beginPath();
      for (var k = 0; k < 10; k++) {
        var rr = k % 2 ? p.r * 0.45 : p.r, an = k * Math.PI / 5 - Math.PI / 2;
        ctx.lineTo(Math.cos(an) * rr, Math.sin(an) * rr);
      }
      ctx.closePath(); ctx.fillStyle = p.c; ctx.fill();
      ctx.lineWidth = 1; ctx.strokeStyle = "#a8742a"; ctx.stroke();
    }
    var t0 = performance.now(), dur = reduce ? 1200 : 3200;
    (function frame(now) {
      var t = now - t0; ctx.clearRect(0, 0, W, H);
      ctx.globalAlpha = t > dur - 600 ? Math.max(0, (dur - t) / 600) : 1;
      P.forEach(function (p) {
        p.w += 0.05; p.x += p.vx + Math.sin(p.w) * 0.6; p.y += p.vy; p.a += p.va;
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.a);
        if (p.k === "star") drawStar(p);
        else { ctx.fillStyle = p.c; ctx.scale(1, Math.abs(Math.cos(p.w * 2)) * 0.65 + 0.35); ctx.fillRect(-p.r / 2, -p.r * 0.35, p.r, p.r * 0.7); }   // thick confetti pieces
        ctx.restore();
      });
      if (t < dur) requestAnimationFrame(frame); else cv.remove();
    })(t0);
  }

  var h = decodeURIComponent(location.hash.slice(1)), start = -1;
  B.forEach(function (b, i) { if (b.id === h) start = i; });
  show(start >= 0 ? start : pick());
  if (h === "reflected") openList();
})();
