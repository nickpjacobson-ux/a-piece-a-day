(function () {
  "use strict";

  var data = window.PIECES || { entries: [] };
  var LIB = window.LIBRARY || { sets: {}, items: [] };
  /* Days tied to the calendar. Each comes back on the same date every year. */
  var fixed = (data.entries || []).filter(function (e) { return e && /^\d{4}-\d{2}-\d{2}$/.test(e.date || ""); })
    .sort(function (a, b) { return a.date < b.date ? -1 : 1; });
  var START = /^\d{4}-\d{2}-\d{2}$/.test(data.start || "") ? data.start : (fixed.length ? fixed[0].date : "2026-12-25");
  var app = document.getElementById("app");
  var previewBar = document.getElementById("preview");
  var netBar = document.getElementById("net");
  var params = new URLSearchParams(location.search);
  var loadedAt = Date.now();

  var ICON = {
    heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M12 20.5s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 7.5 2.7c0 5.6-7.5 10.2-7.5 10.2z"/></svg>',
    heartFull: '<svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M12 20.5s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 7.5 2.7c0 5.6-7.5 10.2-7.5 10.2z"/></svg>',
    days: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg>',
    players: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M10 9.2v5.6l5-2.8z" fill="currentColor"/></svg>',
    score: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 7h18M3 11h18M3 15h18M3 19h18"/><ellipse cx="9" cy="16.5" rx="2.6" ry="1.9" fill="currentColor" stroke="none"/><path d="M11.4 16.5V5.5"/></svg>',
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.5 5.5 8 12l6.5 6.5"/></svg>',
    down: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5.5 9.5 12 16l6.5-6.5"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.2v13.6a.6.6 0 0 0 .92.5l10.6-6.8a.6.6 0 0 0 0-1L8.92 4.7a.6.6 0 0 0-.92.5z"/></svg>',
    pause: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="4.8" width="4.2" height="14.4" rx="1"/><rect x="13.8" y="4.8" width="4.2" height="14.4" rx="1"/></svg>',
    restart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 12a7.5 7.5 0 1 0 2.4-5.5"/><path d="M4.5 4.5v4.2h4.2"/></svg>'
  };

  /* ---------- small storage helpers: everything is kept on this iPad ---------- */
  function read(key, fallback) {
    try { var v = localStorage.getItem(key); return v === null ? fallback : v; } catch (e) { return fallback; }
  }
  function write(key, value) { try { localStorage.setItem(key, value); } catch (e) {} }

  /* ---------- dates ---------- */
  function pad(n) { return n < 10 ? "0" + n : "" + n; }
  function realToday() {
    var forced = params.get("date");
    if (forced && /^\d{4}-\d{2}-\d{2}$/.test(forced)) return forced;
    var d = new Date();
    return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
  }
  function asDate(s) { var p = s.split("-"); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function weekday(s) { return asDate(s).toLocaleDateString("en-US", { weekday: "long" }); }
  function monthDay(s) { return asDate(s).toLocaleDateString("en-US", { month: "long", day: "numeric" }); }
  function fullDay(s) { return weekday(s) + ", " + monthDay(s); }
  function iso(d) { return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); }
  function addDays(s, n) { var d = asDate(s); d.setDate(d.getDate() + n); return iso(d); }
  function dayDiff(a, b) {
    var x = asDate(a), y = asDate(b);
    return Math.round((Date.UTC(y.getFullYear(), y.getMonth(), y.getDate()) - Date.UTC(x.getFullYear(), x.getMonth(), x.getDate())) / 86400000);
  }
  function clock(sec) {
    if (!isFinite(sec) || sec < 0) sec = 0;
    sec = Math.floor(sec);
    return Math.floor(sec / 60) + ":" + pad(sec % 60);
  }

  /* ---------- favorites ---------- */
  var KEY = "piece-a-day.favorites";
  function loadFavs() {
    try { var v = JSON.parse(read(KEY, "[]")); return Array.isArray(v) ? v : []; }
    catch (e) { return []; }
  }
  var favs = loadFavs();
  function isFav(date) { return favs.indexOf(date) !== -1; }
  function toggleFav(date) {
    var i = favs.indexOf(date);
    if (i === -1) favs.push(date); else favs.splice(i, 1);
    write(KEY, JSON.stringify(favs));
  }

  /* ---------- players or score: remember which she chose last ---------- */
  var VIEW_KEY = "piece-a-day.view";
  function wantsScore() {
    var v = read(VIEW_KEY, "");
    return v ? v === "score" : data.startWith === "score";
  }

  /* ---------- text size ---------- */
  var SIZE_KEY = "piece-a-day.textsize";
  var SIZES = [
    { label: "Regular", root: "100%" },
    { label: "Larger", root: "112.5%" },
    { label: "Largest", root: "125%" }
  ];
  function textSize() { var n = parseInt(read(SIZE_KEY, "0"), 10); return n >= 0 && n < SIZES.length ? n : 0; }
  function applyTextSize() { document.documentElement.style.fontSize = SIZES[textSize()].root; }
  applyTextSize();

  /* ---------- which day ---------- */
  var today = realToday();
  var launched = today >= START;
  var preview = params.has("preview") || !launched;

  /* ---------- which piece belongs to which day ----------
     Every day from the first one on has a piece, for as long as the page is used:
     1. a dated entry, on its date and on the same date in later years;
     2. otherwise, on the concert day of the week, the next filmed concert;
     3. otherwise the next piece from the library.
     Concerts and the library are endless: when a list runs out it starts again. */
  function copyOf(o) { var c = {}; Object.keys(o).forEach(function (k) { c[k] = o[k]; }); return c; }
  var fixedByDay = {};
  fixed.forEach(function (e) { fixedByDay[e.date.slice(5)] = e; });
  function fixedFor(date) { var e = fixedByDay[date.slice(5)]; return e && date >= e.date ? e : null; }

  var concerts = (data.concerts || []).map(function (c) {
    if (c && c.again) {
      var src = fixedByDay[String(c.again).slice(5)];
      if (!src) return null;
      var again = copyOf(src); again.seen = src.date; delete again.date; delete again.note;
      return again;
    }
    return c;
  }).filter(function (c) { return c && c.youtube; });
  var CONCERT_DAY = typeof data.concertDay === "number" ? data.concertDay : 0;   /* 0 is Sunday */

  function lengthWords(sec) {
    var m = Math.round(sec / 60);
    return m <= 1 ? "About a minute." : "About " + m + " minutes.";
  }
  var placeInSet = {};
  var library = (LIB.items || []).map(function (it) {
    var set = (LIB.sets || {})[it.set] || {};
    placeInSet[it.set] = (placeInSet[it.set] || 0) + 1;
    var pages = it.pages || [], sec = 0;
    var parts = (it.parts || []).map(function (p) { sec += p.sec || 0; return { src: "audio/" + p.id + ".mp3", sec: p.sec || 0, name: p.name || "" }; });
    return {
      kicker: it.kicker || ((set.name || "From the library") + ": " + placeInSet[it.set] + " of " + (set.count || "")),
      title: it.title, composer: it.composer || set.composer || "", headline: it.headline, intro: it.intro || "", story: it.story, listenFor: it.listenFor,
      audio: { parts: parts, performers: it.performers || set.performers || "", length: lengthWords(sec) },
      pages: pages.map(function (p, k) {
        return { src: "scores/" + p[0] + ".png", w: p[1], h: p[2], alt: "Page " + (k + 1) + " of " + pages.length + " of the score." };
      }),
      pagesCaption: pages.length ? (set.caption || "") : "", sources: (it.sources || []).concat(set.sources || [])
    };
  });

  var walk = [];              /* walk[n] is the day n days after the first */
  var firstLib = [], firstCon = [];
  function dayInfo(date) {
    var n = Math.max(0, dayDiff(START, date));
    for (var i = walk.length; i <= n; i++) {
      var d = addDays(START, i);
      var lib = i ? walk[i - 1].libNext : 0, con = i ? walk[i - 1].conNext : 0;
      var kind = fixedFor(d) ? "fixed"
        : (concerts.length && asDate(d).getDay() === CONCERT_DAY) ? "concert"
        : library.length ? "library"
        : concerts.length ? "concert" : "none";
      if (kind === "library" && lib < library.length) firstLib[lib] = d;
      if (kind === "concert" && con < concerts.length) firstCon[con] = d;
      walk.push({ kind: kind, lib: lib, con: con, libNext: lib + (kind === "library" ? 1 : 0), conNext: con + (kind === "concert" ? 1 : 0) });
    }
    return walk[n];
  }
  var pieceCache = {};
  function pieceFor(date) {
    if (date < START) date = START;
    if (pieceCache[date]) return pieceCache[date];
    var info = dayInfo(date), src = null, first = null;
    if (info.kind === "fixed") { src = fixedFor(date); first = src.date; }
    else if (info.kind === "concert") { var c = info.con % concerts.length; src = concerts[c]; first = src.seen || firstCon[c]; }
    else if (info.kind === "library") { var l = info.lib % library.length; src = library[l]; first = firstLib[l]; }
    else { src = fixed.length ? fixed[fixed.length - 1] : null; first = src && src.date; }
    if (!src) return null;
    var piece = copyOf(src);
    piece.date = date;
    piece.kind = info.kind;
    piece.first = first && first < date ? first : null;        /* the day she first had this piece, if this is a return */
    if (src.date !== date) delete piece.note;                   /* letters belong to their own day */
    return (pieceCache[date] = piece);
  }
  /* If neither video for a day can be played, the day gets a library piece she is not about to hear anyway. */
  function standIn(date) {
    if (!library.length) return null;
    var info = dayInfo(date);
    var piece = copyOf(library[(info.lib + Math.floor(library.length / 2)) % library.length]);
    piece.date = date; piece.kind = "standin"; piece.first = null;
    return piece;
  }
  var dead = {};              /* videos found to be gone, by day: { players: true, score: true } */
  function todaysDate() { return today < START ? START : today; }
  function lastListed() {
    if (!preview) return todaysDate();
    var ahead = addDays(START, 120);
    return today > ahead ? today : ahead;
  }
  function dayNote(date) {
    var list = data.notes || [];
    for (var i = 0; i < list.length; i++) if (list[i] && list[i].on === date.slice(5)) return list[i];
    return null;
  }

  var state = { view: "day", date: null, mode: null, rows: 30 };
  var playing = false;          /* is music sounding right now? */
  var stopCurrent = null;       /* stops whatever is playing before the page changes */

  /* ---------- small DOM helper ---------- */
  function el(tag, attrs, kids) {
    var n = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      if (k === "class") n.className = attrs[k];
      else if (k === "text") n.textContent = attrs[k];
      else if (k === "html") n.innerHTML = attrs[k];
      else if (k === "onclick") n.addEventListener("click", attrs[k]);
      else n.setAttribute(k, attrs[k]);
    });
    (kids || []).forEach(function (c) { if (c) n.appendChild(c); });
    return n;
  }
  function button(label, icon, cls, onclick) {
    var b = el("button", { class: "btn" + (cls ? " " + cls : ""), type: "button", onclick: onclick });
    if (icon) b.insertAdjacentHTML("beforeend", icon);
    b.appendChild(el("span", { text: label }));
    return b;
  }
  function show(view, date) {
    state.view = view;
    state.date = date || null;
    state.mode = null;
    state.rows = 30;
    render();
    window.scrollTo(0, 0);
  }
  function okFile(dir, src) { return new RegExp("^" + dir + "\\/[\\w.-]+$").test(src || ""); }

  /* ---------- YouTube: listen for "ended" and "this video is gone" ---------- */
  var ytReady = null;
  function loadYT() {
    if (ytReady) return ytReady;
    ytReady = new Promise(function (resolve) {
      if (window.YT && window.YT.Player) { resolve(window.YT); return; }
      var prev = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = function () { if (prev) prev(); resolve(window.YT); };
      var s = document.createElement("script");
      s.src = "https://www.youtube.com/iframe_api";
      s.async = true;
      s.onerror = function () { resolve(null); };
      document.head.appendChild(s);
      setTimeout(function () { resolve(window.YT && window.YT.Player ? window.YT : null); }, 12000);
    });
    return ytReady;
  }
  function embedUrl(v) {
    var q = "rel=0&playsinline=1&enablejsapi=1";
    if (/^https?:$/.test(location.protocol)) q += "&origin=" + encodeURIComponent(location.origin);
    if (v.start) q += "&start=" + Math.floor(v.start);
    if (v.end) q += "&end=" + Math.floor(v.end);
    return "https://www.youtube.com/embed/" + encodeURIComponent(v.id) + "?" + q;
  }

  /* Builds the video box for one day. opts: { title, video:{id,start,end}, backup, onEnded, onGone } */
  function videoBox(opts) {
    var box = el("div", { class: "player" });
    var current = opts.video;
    /* For testing only: ?breakvideo pretends the videos have been taken down,
       and ?breakvideo=players only the film of the players */
    if (params.has("breakvideo") && (params.get("breakvideo") !== "players" || opts.kind === "players")) current = { id: "aaaaaaaaaaa" };
    var usedBackup = false;
    var player = null;

    function mount() {
      box.textContent = "";
      var frame = el("iframe", {
        src: embedUrl(current),
        title: opts.title,
        allow: "accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen",
        allowfullscreen: "",
        referrerpolicy: "strict-origin-when-cross-origin",
        loading: "eager"
      });
      box.appendChild(frame);
      loadYT().then(function (YT) {
        if (!YT || !frame.isConnected) return;
        try {
          player = new YT.Player(frame, { events: { onStateChange: onState, onError: onError } });
        } catch (e) { player = null; }
      });
    }
    function onState(ev) {
      if (!box.isConnected) return;
      if (ev.data === 1) playing = true;
      if (ev.data === 2 || ev.data === 0) playing = false;
      if (ev.data === 0) {
        /* Back to the opening picture, so no wall of suggested videos */
        try {
          player.cueVideoById({ videoId: current.id, startSeconds: current.start || 0, endSeconds: current.end || undefined });
        } catch (e) {}
        if (opts.onEnded) opts.onEnded();
      }
    }
    function onError(ev) {
      if (!box.isConnected) return;
      playing = false;
      if ([2, 5, 100, 101, 150].indexOf(ev.data) === -1) return;
      if (opts.backup && !usedBackup) { usedBackup = true; current = { id: opts.backup }; mount(); return; }
      box.textContent = "";
      if (opts.onGone) box.appendChild(opts.onGone());
    }
    mount();
    return box;
  }

  /* ---------- our own audio, for days with no video ---------- */
  /* One recording, or several played one after another as a single piece
     (a prelude and its fugue). parts: [{ src, sec, name }] */
  function makeAudio(parts) {
    var audio = new Audio();
    audio.preload = "metadata";
    var many = parts.length > 1;
    var at = 0, finished = false, moving = false, starts = [], total = 0;
    parts.forEach(function (p) { starts.push(total); total += (p.sec || 0); });
    audio.src = parts[0].src;
    var listeners = [], enders = [];
    function tell() { listeners.forEach(function (f) { f(); }); }
    function go() { var p = audio.play(); if (p && p.catch) p.catch(function () { moving = false; playing = false; tell(); }); }
    /* move to another part, at a place in it, and carry on playing if we were */
    function load(k, t, play) {
      at = k; finished = false;
      audio.src = parts[k].src;
      if (t > 0) {
        var once = function () { audio.removeEventListener("loadedmetadata", once); try { audio.currentTime = t; } catch (e) {} };
        audio.addEventListener("loadedmetadata", once);
      }
      if (play) { moving = true; go(); } else { moving = false; audio.load(); }
    }
    ["play", "pause", "ended", "timeupdate", "loadedmetadata", "durationchange", "waiting", "playing", "error"].forEach(function (ev) {
      audio.addEventListener(ev, function () {
        if (ev === "ended" && at < parts.length - 1) { load(at + 1, 0, true); tell(); return; }   /* straight on to the next part */
        if (ev === "play" || ev === "playing") { playing = true; finished = false; }
        if (ev === "playing" || ev === "error") moving = false;
        if (ev === "pause" && moving) return;                     /* the gap between two parts is not a pause */
        if (ev === "pause" || ev === "ended" || ev === "error") playing = false;
        if (ev === "ended") { finished = true; enders.forEach(function (f) { f(); }); }
        tell();
      });
    });
    /* What the buttons and the slider read: the parts added together as one piece */
    var view = {
      get duration() { return many ? total : audio.duration; },
      get currentTime() { return many ? starts[at] + (audio.currentTime || 0) : audio.currentTime; },
      set currentTime(t) {
        if (!many) { audio.currentTime = t; return; }
        var k = parts.length - 1;
        for (var i = 0; i < parts.length; i++) if (t < starts[i] + parts[i].sec) { k = i; break; }
        var inside = Math.max(0, t - starts[k]);
        if (k === at) { try { audio.currentTime = inside; } catch (e) {} }
        else load(k, inside, !audio.paused || moving);
        tell();
      },
      get paused() { return audio.paused && !moving; },
      get ended() { return finished; },
      get error() { return audio.error; }
    };
    return {
      audio: view,
      onChange: function (f) { listeners.push(f); },
      onEnded: function (f) { enders.push(f); },
      partName: function () { return many ? (parts[at].name || "") : ""; },
      toggle: function () {
        if (finished && many) { load(0, 0, true); return; }
        if (audio.paused) go(); else audio.pause();
      },
      restart: function () { if (many && at !== 0) load(0, 0, true); else { audio.currentTime = 0; go(); } },
      stop: function () { moving = false; audio.pause(); playing = false; }
    };
  }
  /* A play button, a clock and a slider. Two of these can drive the same audio. */
  function transport(a, compact) {
    var playBtn = el("button", { class: "round", type: "button", onclick: a.toggle });
    var time = el("span", { class: "time" });
    var seek = el("input", { type: "range", min: "0", max: "1000", value: "0", step: "1", "aria-label": "Place in the music" });
    var again = compact ? null : button("Start again", ICON.restart, "quiet", a.restart);
    var dragging = false;
    seek.addEventListener("input", function () {
      dragging = true;
      var d = a.audio.duration;
      if (isFinite(d) && d > 0) time.textContent = clock(d * seek.value / 1000) + " of " + clock(d);
    });
    function label() { var n = a.partName && a.partName(); return n ? n + ": " : ""; }
    seek.addEventListener("change", function () {
      var d = a.audio.duration;
      if (isFinite(d) && d > 0) a.audio.currentTime = d * seek.value / 1000;
      dragging = false;
    });
    function paint() {
      var au = a.audio, d = au.duration;
      var on = !au.paused && !au.ended;
      playBtn.innerHTML = on ? ICON.pause : ICON.play;
      playBtn.setAttribute("aria-label", on ? "Pause" : "Play");
      playBtn.classList.toggle("on", on);
      if (au.error) { time.textContent = "The music could not be loaded."; return; }
      if (!dragging) {
        if (isFinite(d) && d > 0) {
          seek.value = Math.round(1000 * au.currentTime / d);
          time.textContent = label() + clock(au.currentTime) + " of " + clock(d);
        } else {
          time.textContent = on ? "Starting…" : "Press play";
        }
      }
      seek.style.setProperty("--done", (seek.value / 10) + "%");
    }
    a.onChange(paint);
    seek.addEventListener("input", function () { seek.style.setProperty("--done", (seek.value / 10) + "%"); });
    paint();
    return el("div", { class: "transport" + (compact ? " compact" : "") }, [
      playBtn,
      el("div", { class: "track" }, [seek, time]),
      again
    ]);
  }

  /* ---------- the day ---------- */
  function renderDay() {
    var entry = pieceFor(state.date || todaysDate());
    if (!entry) { app.appendChild(el("p", { class: "empty", text: "The first piece arrives soon." })); return; }
    var isToday = entry.date === todaysDate();
    /* A video day whose videos are both gone becomes a library day, by itself */
    var lost = dead[entry.date] || (dead[entry.date] = {});
    var replaced = false;
    if (entry.youtube && lost.players && (lost.score || !(entry.score && entry.score.youtube))) {
      var sub = standIn(entry.date);
      if (sub) { entry = sub; replaced = true; }
    }

    app.appendChild(el("header", { class: "top" }, [
      el("div", { class: "date" }, [
        el("div", { class: "weekday", text: weekday(entry.date) }),
        el("div", { class: "day", text: monthDay(entry.date) })
      ]),
      el("nav", { class: "nav", "aria-label": "Other days" }, [
        button("Earlier days", ICON.days, "", function () { show("earlier"); }),
        button("Your favorites", ICON.heart, "", function () { show("favorites"); })
      ])
    ]));

    if (!isToday) {
      app.appendChild(el("div", { class: "away" }, [
        el("span", { text: "This is the piece from " + fullDay(entry.date) + "." }),
        button("Back to today", ICON.back, "solid", function () { show("day"); })
      ]));
    }
    if (replaced) {
      app.appendChild(el("div", { class: "away soft" }, [
        el("span", { text: "The concert film for this day can’t be shown, so here is some Bach in its place." })
      ]));
    }

    /* A letter at the top of the day: the first morning, or a date in the notes list */
    var note = entry.note && (entry.note.text || entry.note.audio) ? entry.note : null;
    var yearly = dayNote(entry.date);
    if (yearly && !(note && note.lead)) { note = copyOf(yearly); note.lead = true; }
    var letter = null;
    if (note && note.lead) {
      letter = el("section", { class: "letter" + (note.text || note.audio ? "" : " brief") }, [
        el("h2", { text: note.heading || ("A note from " + (note.from || data.from || "the family")) })
      ]);
      String(note.text || "").split(/\n+/).forEach(function (para) { if (para.trim()) letter.appendChild(el("p", { text: para.trim() })); });
      if (note.sign) letter.appendChild(el("p", { class: "sign", text: note.sign }));
      if (okFile("notes", note.audio)) letter.appendChild(el("audio", { controls: "", preload: "none", src: note.audio }));
    }

    /* Favorite button */
    var favBtn = button("", "", "", function () { toggleFav(entry.date); paintFav(); });
    function paintFav() {
      var on = isFav(entry.date);
      favBtn.className = "btn fav" + (on ? " solid" : "");
      favBtn.innerHTML = on ? ICON.heartFull : ICON.heart;
      favBtn.appendChild(el("span", { text: on ? "In your favorites" : "I loved this" }));
      favBtn.setAttribute("aria-pressed", on ? "true" : "false");
    }
    paintFav();
    function nudgeFav() { if (!isFav(entry.date)) { favBtn.classList.remove("nudge"); void favBtn.offsetWidth; favBtn.classList.add("nudge"); } }

    /* The story */
    var story = el("section", { class: "story" }, [
      el("p", { class: "kicker", text: replaced ? "In place of the concert" : entry.kicker }),
      el("h2", { text: entry.headline })
    ]);
    if (entry.first) {
      story.appendChild(el("p", { class: "again", text: "You first heard this on " + fullDay(entry.first) + ", " + entry.first.slice(0, 4) + "." }));
    }
    if (entry.intro && !entry.first) story.appendChild(el("p", { text: entry.intro }));
    (entry.story || []).forEach(function (p) { story.appendChild(el("p", { text: p })); });
    if (entry.listenFor) {
      story.appendChild(el("div", { class: "listen" }, [
        el("h3", { text: "Listen for" }),
        el("p", { text: entry.listenFor })
      ]));
    }
    if (entry.page && okFile("scores", entry.page.src)) {
      story.appendChild(el("figure", { class: "page" }, [
        el("img", { src: entry.page.src, alt: entry.page.alt || "", loading: "lazy" }),
        el("figcaption", { text: entry.page.caption || "" })
      ]));
    }
    if (note && !note.lead) {
      var n = el("div", { class: "note" }, [el("h3", { text: "A note from " + (note.from || data.from || "the family") })]);
      if (note.text) n.appendChild(el("p", { text: note.text }));
      if (okFile("notes", note.audio)) n.appendChild(el("audio", { controls: "", preload: "none", src: note.audio }));
      story.appendChild(n);
    }

    var performersLine = el("p", { class: "meta" });
    var lengthLine = el("p", { class: "meta" });
    var info = el("div", { class: "piece" }, [
      el("h1", { text: entry.title }),
      el("p", { class: "composer", text: entry.composer }),
      performersLine,
      lengthLine
    ]);
    var actions = el("div", { class: "actions" }, [favBtn]);
    /* The letter opens the day, except when the score has the stage; then it waits underneath */
    function placeLetter(first) { if (letter && first) app.appendChild(letter); }

    /* ----- A day with our own recording and the score on the page ----- */
    var tracks = !entry.audio ? [] : (entry.audio.parts || [{ src: entry.audio.src, sec: 0, name: "" }]).filter(function (p) { return p && okFile("audio", p.src); });
    if (tracks.length) {
      var a = makeAudio(tracks);
      stopCurrent = a.stop;
      a.onEnded(nudgeFav);
      performersLine.textContent = entry.audio.performers || "";
      lengthLine.textContent = entry.audio.length || "";
      var pages = (entry.pages || []).filter(function (p) { return okFile("scores", p.src); });
      var sheet = null;
      if (pages.length) {
        sheet = el("section", { class: "sheet", "aria-label": "The score" }, [
          el("div", { class: "sheet-bar" }, [el("h2", { text: "The score" }), transport(a, true)])
        ]);
        pages.forEach(function (p, i) {
          var pic = el("img", { class: "sheet-page", src: p.src, alt: p.alt || ("Page " + (i + 1) + " of the score"), loading: i ? "lazy" : "eager" });
          if (p.w && p.h) { pic.setAttribute("width", p.w); pic.setAttribute("height", p.h); }
          sheet.appendChild(pic);
        });
        if (entry.pagesCaption) sheet.appendChild(el("p", { class: "sheet-caption", text: entry.pagesCaption }));
      }
      var card = el("div", { class: "audio-card" }, [
        el("p", { class: "audio-lead", text: sheet ? "Press play, then follow the score below." : "Press play." }),
        transport(a, false),
        sheet ? button("Go to the score", ICON.down, "onDark", function () { sheet.scrollIntoView({ behavior: "smooth", block: "start" }); }) : null
      ]);
      placeLetter(true);
      app.appendChild(el("div", { class: "day-grid" }, [
        el("section", { class: "music", "aria-label": "The music" }, [card, info, actions]),
        story
      ]));
      if (sheet) app.appendChild(sheet);
      finishDay(entry);
      return;
    }

    /* ----- A day with video: the players, or a video of the score ----- */
    var scoreExists = !!(entry.score && entry.score.youtube);
    var hasScore = scoreExists && !lost.score;
    var hasPlayers = !lost.players;
    var mode = state.mode || (hasScore && wantsScore() ? "score" : "players");
    if (mode === "score" && !hasScore) mode = "players";
    if (mode === "players" && !hasPlayers && hasScore) mode = "score";
    state.mode = mode;
    var theater = mode === "score";

    function choose(m) {
      if (m === mode) return;
      state.mode = m;
      write(VIEW_KEY, m);
      render();
    }
    /* A video that has been taken down: remember it and draw the day again.
       The day then shows the other video for the piece, or a library piece. */
    function gone() {
      lost[mode] = true;
      state.mode = null;
      setTimeout(function () { if (state.view === "day") render(); }, 0);
      return el("div", { class: "gone" }, [el("p", { text: "One moment…" })]);
    }
    var v = theater ? entry.score : entry;
    var box = videoBox({
      kind: mode,
      title: entry.title + ", " + entry.composer + (theater ? ", with the score" : ""),
      video: { id: v.youtube, start: v.start, end: v.end },
      backup: theater ? entry.score.backup : entry.backup,
      onEnded: nudgeFav,
      onGone: gone
    });
    stopCurrent = function () { playing = false; };

    performersLine.textContent = theater ? (entry.score.performers || "A different recording, with the score on screen.") : entry.performers;
    lengthLine.textContent = theater ? (entry.score.length || "") : entry.length;
    if (data.adNote !== false) info.appendChild(el("p", { class: "meta ad", text: "YouTube may play an advertisement first. When “Skip” appears in the corner of the video, tap it to go straight to the music." }));

    if (lost.players && theater) info.appendChild(el("p", { class: "meta ad", text: "The film of the players can’t be shown today, so this is the same music with the score on screen." }));
    var sw = null;
    if (hasScore && hasPlayers) {
      var pb = button("Watch the players", ICON.players, "seg" + (theater ? "" : " solid"), function () { choose("players"); });
      var sb = button("Follow the score", ICON.score, "seg" + (theater ? " solid" : ""), function () { choose("score"); });
      pb.setAttribute("aria-pressed", theater ? "false" : "true");
      sb.setAttribute("aria-pressed", theater ? "true" : "false");
      sw = el("div", { class: "switch", role: "group", "aria-label": "How to watch" }, [pb, sb]);
    }

    if (theater) {
      /* The score needs room: the video takes the full width, the story sits underneath */
      app.appendChild(el("section", { class: "stage", "aria-label": "The music" }, [box, sw]));
      if (letter) app.appendChild(letter);
      app.appendChild(el("div", { class: "day-grid under" }, [
        el("section", { class: "music" }, [info, actions]),
        story
      ]));
    } else {
      placeLetter(true);
      app.appendChild(el("div", { class: "day-grid" }, [
        el("section", { class: "music", "aria-label": "The music" }, [box, sw, info, actions]),
        story
      ]));
    }
    finishDay(entry);
  }

  function finishDay(entry) {
    var sizeBtns = SIZES.map(function (s, i) {
      var b = el("button", { type: "button", class: "size size" + i + (i === textSize() ? " on" : ""), text: "A", "aria-label": s.label + " text", "aria-pressed": i === textSize() ? "true" : "false", onclick: function () {
        write(SIZE_KEY, "" + i); applyTextSize();
        sizeBtns.forEach(function (x, j) { x.classList.toggle("on", j === i); x.setAttribute("aria-pressed", j === i ? "true" : "false"); });
      } });
      return b;
    });
    var foot = el("footer", { class: "foot" }, [
      el("div", { class: "foot-row" }, [
        el("span", { text: "Made for you by " + (data.from || "your family") + "." }),
        el("span", { class: "sizes", role: "group", "aria-label": "Text size" }, [el("span", { text: "Text size" })].concat(sizeBtns))
      ])
    ]);
    if (preview && entry.sources && entry.sources.length) {
      var src = el("div", { class: "sources" }, [el("div", { text: "Facts checked against (preview only):" })]);
      entry.sources.forEach(function (u) {
        var shown = u; try { shown = decodeURI(u); } catch (e) {}
        if (/^https:\/\//.test(u)) src.appendChild(el("div", {}, [el("a", { href: u, target: "_blank", rel: "noopener", text: shown })]));
      });
      foot.appendChild(src);
    }
    app.appendChild(foot);
  }

  /* ---------- lists ---------- */
  function renderList(title, list, emptyText) {
    app.appendChild(el("header", { class: "top" }, [
      el("h1", { class: "list-head", text: title }),
      el("nav", { class: "nav" }, [button("Back to today", ICON.back, "solid", function () { show("day"); })])
    ]));
    if (!list.length) { app.appendChild(el("p", { class: "empty", text: emptyText })); return; }
    var ul = el("ul", { class: "rows" });
    list.forEach(function (e) {
      var thumb = el("span", { class: "thumb", "aria-hidden": "true" });
      if (e.youtube) {
        var img = el("img", { src: "https://i.ytimg.com/vi/" + encodeURIComponent(e.youtube) + "/mqdefault.jpg", alt: "", loading: "lazy" });
        img.addEventListener("error", function () { img.remove(); thumb.innerHTML = ICON.players; });
        thumb.appendChild(img);
      } else {
        thumb.innerHTML = ICON.score;
      }
      var row = el("button", { class: "row", type: "button", onclick: function () { show("day", e.date); } }, [
        thumb,
        el("span", { class: "words" }, [
          el("span", { class: "when", text: fullDay(e.date) }),
          el("span", { class: "what", text: e.title }),
          el("span", { class: "who", text: e.composer })
        ]),
        el("span", { class: "mark", html: isFav(e.date) ? ICON.heartFull : "" })
      ]);
      if (isFav(e.date)) row.setAttribute("aria-label", fullDay(e.date) + ". " + e.title + ", " + e.composer + ". In your favorites.");
      ul.appendChild(el("li", {}, [row]));
    });
    app.appendChild(ul);
  }
  /* The days up to today, newest first, a screenful at a time */
  function renderEarlier() {
    var last = lastListed(), total = dayDiff(START, last) + 1;
    var n = Math.min(state.rows, total), list = [];
    for (var i = 0; i < n; i++) { var p = pieceFor(addDays(last, -i)); if (p) list.push(p); }
    renderList("Earlier days", list, "Earlier pieces will be kept here, starting tomorrow.");
    if (n < total) {
      app.appendChild(el("div", { class: "more" }, [button("Show more days", ICON.down, "", function () {
        var y = window.scrollY; state.rows += 30; render(); window.scrollTo(0, y);
      })]));
    }
  }

  /* ---------- preview strip, for the person setting this up ---------- */
  function renderPreview() {
    if (!preview) { previewBar.hidden = true; return; }
    previewBar.hidden = false;
    previewBar.textContent = "";
    var shown = state.date || todaysDate();
    var idx = dayDiff(START, shown);
    var msg = (launched
      ? "Preview: every day is unlocked. She only sees days up to today."
      : "Preview. She sees the first piece on " + fullDay(START) + ". Until then, every day is unlocked here.")
      + " Day " + (idx + 1) + ".";
    var steps = el("div", { class: "steps" }, [
      el("button", { type: "button", text: "Previous day", onclick: function () { if (idx > 0) show("day", addDays(shown, -1)); } }),
      el("button", { type: "button", text: "Next day", onclick: function () { if (idx < 1200) show("day", addDays(shown, 1)); } })
    ]);
    previewBar.appendChild(el("div", { class: "in" }, [el("span", { text: msg }), steps]));
  }

  function render() {
    if (stopCurrent) { try { stopCurrent(); } catch (e) {} stopCurrent = null; }
    playing = false;
    app.textContent = "";
    if (state.view === "earlier") {
      renderEarlier();
    } else if (state.view === "favorites") {
      var until = lastListed();
      var mine = favs.filter(function (d) { return /^\d{4}-\d{2}-\d{2}$/.test(d) && d >= START && d <= until; })
        .sort().reverse().map(pieceFor).filter(Boolean);
      renderList("Your favorites", mine, "Nothing here yet. Tap “I loved this” under any piece and it will be kept here.");
    } else {
      renderDay();
    }
    renderPreview();
    app.classList.remove("enter"); void app.offsetWidth; app.classList.add("enter");
  }

  /* ---------- no internet ---------- */
  function paintNet() {
    if (!netBar) return;
    var off = navigator.onLine === false;
    netBar.hidden = !off;
    netBar.textContent = off ? "The iPad is not connected to the internet right now, so the music cannot play. It will work again as soon as the connection is back." : "";
  }
  window.addEventListener("online", paintNet);
  window.addEventListener("offline", paintNet);
  paintNet();

  /* ---------- turn the page when the day changes, and pick up anything new ---------- */
  var lastTouch = Date.now();
  ["pointerdown", "keydown", "scroll"].forEach(function (ev) {
    window.addEventListener(ev, function () { lastTouch = Date.now(); }, { passive: true });
  });
  function freshCopy() {
    /* Load the page again so new pieces and fixes arrive by themselves. Never more than once every two minutes. */
    if (navigator.onLine === false) return false;
    try {
      var last = +sessionStorage.getItem("piece-a-day.reloaded") || 0;
      if (Date.now() - last < 120000) return false;
      sessionStorage.setItem("piece-a-day.reloaded", "" + Date.now());
    } catch (e) { return false; }
    location.reload();
    return true;
  }
  function checkDay(returning) {
    if (playing) return;
    var now = realToday();
    var idle = Date.now() - lastTouch > 30 * 60 * 1000;
    if (now !== today) {
      if (!returning && !idle) return;
      if (freshCopy()) return;
      today = now;
      launched = today >= START;
      preview = params.has("preview") || !launched;
      favs = loadFavs();
      show("day");
      return;
    }
    /* Same day: if the page has been open a long while, quietly load it again when she comes back */
    if (returning && Date.now() - loadedAt > 6 * 3600 * 1000) freshCopy();
  }
  document.addEventListener("visibilitychange", function () { if (!document.hidden) checkDay(true); });
  window.addEventListener("pageshow", function (ev) { if (ev.persisted) checkDay(true); });
  setInterval(function () { checkDay(false); }, 60 * 1000);

  /* ---------- keep a copy of the page on the iPad, so it still opens without internet ---------- */
  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) {
    window.addEventListener("load", function () { navigator.serviceWorker.register("sw.js").catch(function () {}); });
  }

  render();
})();
