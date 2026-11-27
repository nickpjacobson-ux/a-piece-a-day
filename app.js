(function () {
  "use strict";

  var data = window.PIECES || { entries: [] };
  var entries = data.entries.slice().sort(function (a, b) { return a.date < b.date ? -1 : 1; });
  var app = document.getElementById("app");
  var previewBar = document.getElementById("preview");
  var params = new URLSearchParams(location.search);

  var ICON = {
    heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M12 20.5s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 7.5 2.7c0 5.6-7.5 10.2-7.5 10.2z"/></svg>',
    heartFull: '<svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M12 20.5s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 7.5 2.7c0 5.6-7.5 10.2-7.5 10.2z"/></svg>',
    days: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg>',
    players: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M10 9.2v5.6l5-2.8z" fill="currentColor"/></svg>',
    score: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 7h18M3 11h18M3 15h18M3 19h18"/><ellipse cx="9" cy="16.5" rx="2.6" ry="1.9" fill="currentColor" stroke="none"/><path d="M11.4 16.5V5.5"/></svg>',
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.5 5.5 8 12l6.5 6.5"/></svg>'
  };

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

  /* ---------- favorites, kept on this iPad ---------- */
  var KEY = "piece-a-day.favorites";
  function loadFavs() {
    try { var v = JSON.parse(localStorage.getItem(KEY) || "[]"); return Array.isArray(v) ? v : []; }
    catch (e) { return []; }
  }
  var favs = loadFavs();
  function saveFavs() { try { localStorage.setItem(KEY, JSON.stringify(favs)); } catch (e) {} }
  function isFav(date) { return favs.indexOf(date) !== -1; }
  function toggleFav(date) {
    var i = favs.indexOf(date);
    if (i === -1) favs.push(date); else favs.splice(i, 1);
    saveFavs();
  }

  /* ---------- players or score: remember which she chose last ---------- */
  var VIEW_KEY = "piece-a-day.view";
  function wantsScore() {
    try { var v = localStorage.getItem(VIEW_KEY); if (v) return v === "score"; } catch (e) {}
    return data.startWith === "score";
  }
  function rememberScore(on) { try { localStorage.setItem(VIEW_KEY, on ? "score" : "players"); } catch (e) {} }

  /* ---------- which day ---------- */
  var today = realToday();
  var launched = entries.length > 0 && today >= entries[0].date;
  var preview = params.has("preview") || !launched;

  function available() {
    if (preview) return entries;
    return entries.filter(function (e) { return e.date <= today; });
  }
  function todaysEntry() {
    var list = entries.filter(function (e) { return e.date <= today; });
    return list.length ? list[list.length - 1] : entries[0];
  }
  function byDate(date) {
    for (var i = 0; i < entries.length; i++) if (entries[i].date === date) return entries[i];
    return null;
  }

  var state = { view: "day", date: null };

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
    render();
    window.scrollTo(0, 0);
  }

  /* ---------- the day ---------- */
  function renderDay() {
    var current = todaysEntry();
    var entry = state.date ? byDate(state.date) : current;
    if (!entry) { app.appendChild(el("p", { class: "empty", text: "The first piece arrives soon." })); return; }
    var isToday = entry === current;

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
    } else if (!preview && entry.date !== today) {
      app.appendChild(el("div", { class: "away" }, [
        el("span", { text: "The next piece is on its way. Here is the most recent one." })
      ]));
    }

    /* Two ways to hear it: the players on stage, or a video that shows the score as it plays */
    var hasScore = !!(entry.score && entry.score.youtube);
    var mode = hasScore && wantsScore() ? "score" : "players";
    var playerBox = el("div", { class: "player" });
    var performersLine = el("p", { class: "meta" });
    var lengthLine = el("p", { class: "meta" });
    var playersBtn, scoreBtn;

    function paintPlayer() {
      var src = mode === "score" ? entry.score : entry;
      playerBox.textContent = "";
      playerBox.appendChild(el("iframe", {
        src: "https://www.youtube.com/embed/" + encodeURIComponent(src.youtube) + "?rel=0&playsinline=1" + (src.start ? "&start=" + src.start : ""),
        title: entry.title + ", " + entry.composer + (mode === "score" ? ", with the score" : ""),
        allow: "accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen",
        allowfullscreen: "",
        referrerpolicy: "strict-origin-when-cross-origin",
        loading: "eager"
      }));
      performersLine.textContent = mode === "score" ? (entry.score.performers || "A different recording, with the score on screen.") : entry.performers;
      lengthLine.textContent = mode === "score" ? (entry.score.length || "") : entry.length;
      if (hasScore) {
        playersBtn.className = "btn seg" + (mode === "players" ? " solid" : "");
        scoreBtn.className = "btn seg" + (mode === "score" ? " solid" : "");
        playersBtn.setAttribute("aria-pressed", mode === "players" ? "true" : "false");
        scoreBtn.setAttribute("aria-pressed", mode === "score" ? "true" : "false");
      }
    }
    function choose(m) {
      if (m === mode) return;
      mode = m;
      rememberScore(m === "score");
      paintPlayer();
    }
    if (hasScore) {
      playersBtn = button("Watch the players", ICON.players, "seg", function () { choose("players"); });
      scoreBtn = button("Follow the score", ICON.score, "seg", function () { choose("score"); });
    }
    paintPlayer();

    var favBtn = button("", "", "", function () {
      toggleFav(entry.date);
      paintFav();
    });
    function paintFav() {
      var on = isFav(entry.date);
      favBtn.className = "btn" + (on ? " solid" : "");
      favBtn.innerHTML = on ? ICON.heartFull : ICON.heart;
      favBtn.appendChild(el("span", { text: on ? "In your favorites" : "I loved this" }));
      favBtn.setAttribute("aria-pressed", on ? "true" : "false");
    }
    paintFav();

    var story = el("section", { class: "story" }, [
      el("p", { class: "kicker", text: entry.kicker }),
      el("h2", { text: entry.headline })
    ]);
    (entry.story || []).forEach(function (p) { story.appendChild(el("p", { text: p })); });
    if (entry.listenFor) {
      story.appendChild(el("div", { class: "listen" }, [
        el("h3", { text: "Listen for" }),
        el("p", { text: entry.listenFor })
      ]));
    }
    if (entry.page && /^scores\/[\w.-]+$/.test(entry.page.src || "")) {
      story.appendChild(el("figure", { class: "page" }, [
        el("img", { src: entry.page.src, alt: entry.page.alt || "", loading: "lazy" }),
        el("figcaption", { text: entry.page.caption || "" })
      ]));
    }
    if (entry.note && (entry.note.text || entry.note.audio)) {
      var note = el("div", { class: "note" }, [
        el("h3", { text: "A note from " + (entry.note.from || data.from || "the family") })
      ]);
      if (entry.note.text) note.appendChild(el("p", { text: entry.note.text }));
      if (entry.note.audio) note.appendChild(el("audio", { controls: "", preload: "none", src: entry.note.audio }));
      story.appendChild(note);
    }

    app.appendChild(el("div", { class: "day-grid" }, [
      el("section", { class: "music", "aria-label": "The music" }, [
        playerBox,
        hasScore ? el("div", { class: "switch", role: "group", "aria-label": "How to watch" }, [playersBtn, scoreBtn]) : null,
        el("div", { class: "piece" }, [
          el("h1", { text: entry.title }),
          el("p", { class: "composer", text: entry.composer }),
          performersLine,
          lengthLine
        ]),
        el("div", { class: "actions" }, [favBtn])
      ]),
      story
    ]));

    var foot = el("footer", { class: "foot" }, [
      el("span", { text: "Made for you by " + (data.from || "your family") + "." })
    ]);
    if (preview && entry.sources && entry.sources.length) {
      var src = el("div", { class: "sources" }, [el("div", { text: "Facts checked against (preview only):" })]);
      entry.sources.forEach(function (u) {
        if (/^https:\/\//.test(u)) src.appendChild(el("div", {}, [el("a", { href: u, target: "_blank", rel: "noopener", text: decodeURI(u) })]));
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
      var row = el("button", { class: "row", type: "button", onclick: function () { show("day", e.date); } }, [
        el("span", { class: "when", text: fullDay(e.date) }),
        el("span", {}, [
          el("span", { class: "what", text: e.title, style: "display:block" }),
          el("span", { class: "who", text: e.composer, style: "display:block" })
        ]),
        el("span", { class: "mark", html: isFav(e.date) ? ICON.heartFull : "", "aria-label": isFav(e.date) ? "In your favorites" : "" })
      ]);
      ul.appendChild(el("li", {}, [row]));
    });
    app.appendChild(ul);
  }

  /* ---------- preview strip, for the person setting this up ---------- */
  function renderPreview() {
    if (!preview) { previewBar.hidden = true; return; }
    previewBar.hidden = false;
    previewBar.textContent = "";
    var current = state.date ? byDate(state.date) : todaysEntry();
    var idx = entries.indexOf(current);
    var msg = launched
      ? "Preview: every day is unlocked. She only sees days up to today."
      : "Preview. She sees the first piece on " + fullDay(entries[0].date) + ". Until then, every day is unlocked here.";
    var steps = el("div", { class: "steps" }, [
      el("button", { type: "button", text: "Previous day", onclick: function () { if (idx > 0) show("day", entries[idx - 1].date); } }),
      el("button", { type: "button", text: "Next day", onclick: function () { if (idx < entries.length - 1) show("day", entries[idx + 1].date); } })
    ]);
    previewBar.appendChild(el("div", { class: "in" }, [el("span", { text: msg }), steps]));
  }

  function render() {
    app.textContent = "";
    if (state.view === "earlier") {
      var past = available().slice().reverse();
      renderList("Earlier days", past, "Earlier pieces will be kept here, starting tomorrow.");
    } else if (state.view === "favorites") {
      var mine = available().filter(function (e) { return isFav(e.date); }).reverse();
      renderList("Your favorites", mine, "Nothing here yet. Tap “I loved this” under any piece and it will be kept here.");
    } else {
      renderDay();
    }
    renderPreview();
  }

  /* ---------- turn the page when the day changes ---------- */
  var lastTouch = Date.now();
  ["pointerdown", "keydown", "scroll"].forEach(function (ev) {
    window.addEventListener(ev, function () { lastTouch = Date.now(); }, { passive: true });
  });
  function checkDay(force) {
    var now = realToday();
    if (now === today) return;
    var idle = Date.now() - lastTouch > 30 * 60 * 1000;
    if (!force && !idle) return;
    today = now;
    launched = entries.length > 0 && today >= entries[0].date;
    preview = params.has("preview") || !launched;
    favs = loadFavs();
    show("day");
  }
  document.addEventListener("visibilitychange", function () { if (!document.hidden) checkDay(true); });
  window.addEventListener("pageshow", function () { checkDay(true); });
  setInterval(function () { checkDay(false); }, 60 * 1000);

  render();
})();
