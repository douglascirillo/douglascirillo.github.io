(function () {
  "use strict";
  // Wrong Door — Every Page Is a Front Door. Spec: hidden_files/shipshow-dec26/
  // specs-wrong-door-v1-2026-12-19.md as amended by specs-wrong-door-v2-amendments-2026-12-19.md
  // (Claude design review, Dec 19, 2026). The visitor picks one of three link structures
  // for a fictional museum and runs six find-it errands: three from the homepage, then the
  // same three from a search deep link. Scoring counts backtracks first, clicks second, and
  // links on screen third (v2 fix 1: scanning is priced, not caveated).
  var AREAS = [
    { slug: "visit", title: "Visit" },
    { slug: "exhibitions", title: "Exhibitions" },
    { slug: "collections", title: "Collections" },
    { slug: "events", title: "Events" },
    { slug: "learn", title: "Learn" },
    { slug: "support", title: "Support" }
  ];
  var PAGES = [
    { id: "hours-tickets", title: "Hours & Tickets", area: "visit" },
    { id: "directions-parking", title: "Directions & Parking", area: "visit" },
    { id: "accessibility-entrances", title: "Accessibility & Entrances", area: "visit" },
    { id: "current-exhibitions", title: "Current Exhibitions", area: "exhibitions" },
    { id: "upcoming-exhibitions", title: "Upcoming Exhibitions", area: "exhibitions" },
    { id: "past-exhibitions", title: "Past Exhibitions", area: "exhibitions" },
    { id: "art-collection", title: "Art Collection", area: "collections" },
    { id: "history-collection", title: "History Collection", area: "collections" },
    { id: "science-collection", title: "Science Collection", area: "collections" },
    { id: "talks-lectures", title: "Talks & Lectures", area: "events" },
    { id: "family-days", title: "Family Days", area: "events" },
    { id: "evening-events", title: "Evening Events", area: "events" },
    { id: "school-programs", title: "School Programs", area: "learn" },
    { id: "guided-tours", title: "Guided Tours", area: "learn" },
    { id: "workshops", title: "Workshops", area: "learn" },
    { id: "membership", title: "Membership", area: "support" },
    { id: "donate", title: "Donate", area: "support" },
    { id: "contact-faqs", title: "Contact & FAQs", area: "support" }
  ];
  // Fixed cross-links on hub pages only (v1 spec; selection rule and disclosure in v2 fix 4).
  var CROSS_LINKS = {
    visit: ["guided-tours", "family-days"],
    exhibitions: ["evening-events", "art-collection"],
    collections: ["current-exhibitions", "evening-events"],
    events: ["membership", "hours-tickets"],
    learn: ["membership", "family-days"],
    support: ["hours-tickets", "guided-tours"]
  };
  var ERRANDS = [
    {
      id: "accessible-entrance", label: "The accessible entrance",
      text: "Your grandmother uses a wheelchair and Saturday is her first visit. How does she get in?",
      target: "accessibility-entrances",
      landing: "directions-parking", query: "tidemill museum parking",
      snippet: "Directions & Parking — The Tidemill Museum. Surface lot off Mill Street, garage two blocks north, step-free drop-off at the west gate."
    },
    {
      id: "membership", label: "Membership",
      text: "The school trip went well and you want to keep coming back. Find out how to join.",
      target: "membership",
      landing: "school-programs", query: "tidemill museum school trips",
      snippet: "School Programs — The Tidemill Museum. Curriculum-linked visits for school groups, booked by term, led by museum educators."
    },
    {
      id: "friday-night", label: "Friday night",
      text: "A friend is in town Friday and wants something after dark. Find something to do.",
      target: "evening-events",
      landing: "art-collection", query: "tidemill museum art collection",
      snippet: "Art Collection — The Tidemill Museum. Four centuries of paintings, prints, and photographs, hung by theme instead of date.",
      bridge: "Halfway through the art, your friend texts: anything after dark?"
    }
  ];
  var SEQUENCE = [
    { errand: 0, phase: 1 }, { errand: 1, phase: 1 }, { errand: 2, phase: 1 },
    { errand: 0, phase: 2 }, { errand: 1, phase: 2 }, { errand: 2, phase: 2 }
  ];
  var LAYOUTS = ["flat", "nested", "hub_and_spoke"];
  var LAYOUT_NAMES = { flat: "flat menu", nested: "nested tree", hub_and_spoke: "hub-and-spoke" };
  var PAGE = "/wrong-door/";
  var EXHIBIT_ID = "wrong-door";
  var SHARE_URL = "https://douglascirillo.com/wrong-door/?utm_source=lab-share&utm_medium=referral&utm_campaign=shipshow-wrong-door-202612&utm_content=share-card";

  function pageById(id) { for (var i = 0; i < PAGES.length; i++) if (PAGES[i].id === id) return PAGES[i]; return null; }
  function areaBySlug(slug) { for (var i = 0; i < AREAS.length; i++) if (AREAS[i].slug === slug) return AREAS[i]; return null; }
  function pagesInArea(slug) { return PAGES.filter(function (p) { return p.area === slug; }); }
  function alphaPages() {
    return PAGES.slice().sort(function (a, b) { return a.title < b.title ? -1 : (a.title > b.title ? 1 : 0); });
  }
  function nodeTitle(node) {
    if (node === "home") return "Homepage";
    var parts = node.split(":");
    if (parts[0] === "page") return pageById(parts[1]).title;
    return areaBySlug(parts[1]).title;
  }
  // Link lists are ordered exactly as a visitor meets them (v2 fix 5: the flat menu is
  // alphabetical and ungrouped; every other list follows the spec's page order).
  function buildGraph(layout) {
    var g = {};
    function add(node, to, label, sub) {
      if (!g[node]) g[node] = [];
      g[node].push({ to: to, label: label, sub: sub || null });
    }
    var i, j, p, a;
    if (layout === "flat") {
      var alpha = alphaPages();
      g.home = alpha.map(function (pg) { return { to: "page:" + pg.id, label: pg.title, sub: null }; });
      PAGES.forEach(function (pg) {
        g["page:" + pg.id] = [{ to: "home", label: "Home", sub: null }].concat(
          alpha.filter(function (o) { return o.id !== pg.id; })
            .map(function (o) { return { to: "page:" + o.id, label: o.title, sub: null }; }));
      });
      return g;
    }
    if (layout === "nested") {
      g.home = AREAS.map(function (ar) { return { to: "area:" + ar.slug, label: ar.title, sub: null }; });
      AREAS.forEach(function (ar) {
        g["area:" + ar.slug] = [{ to: "home", label: "Home", sub: null }].concat(
          pagesInArea(ar.slug).map(function (pg) { return { to: "page:" + pg.id, label: pg.title, sub: null }; }));
      });
      PAGES.forEach(function (pg) {
        var links = [{ to: "home", label: "Home", sub: null },
                     { to: "area:" + pg.area, label: areaBySlug(pg.area).title, sub: null }];
        pagesInArea(pg.area).forEach(function (sib) {
          if (sib.id !== pg.id) links.push({ to: "page:" + sib.id, label: sib.title, sub: null });
        });
        g["page:" + pg.id] = links;
      });
      return g;
    }
    // hub_and_spoke (v2 fix 4b: spokes link home and their hub only; no sibling links)
    g.home = AREAS.map(function (ar) { return { to: "hub:" + ar.slug, label: ar.title, sub: null }; });
    AREAS.forEach(function (ar) {
      var links = [{ to: "home", label: "Home", sub: null }].concat(
        pagesInArea(ar.slug).map(function (pg) { return { to: "page:" + pg.id, label: pg.title, sub: null }; }));
      CROSS_LINKS[ar.slug].forEach(function (cid) {
        var cp = pageById(cid);
        links.push({ to: "page:" + cid, label: cp.title, sub: areaBySlug(cp.area).title });
      });
      g["hub:" + ar.slug] = links;
    });
    PAGES.forEach(function (pg) {
      g["page:" + pg.id] = [{ to: "home", label: "Home", sub: null },
                            { to: "hub:" + pg.area, label: areaBySlug(pg.area).title, sub: null }];
    });
    return g;
  }
  var GRAPHS = {};
  LAYOUTS.forEach(function (l) { GRAPHS[l] = buildGraph(l); });
  function linkCount(layout, node) { return GRAPHS[layout][node].length; }
  function minPath(layout, from, to) {
    var g = GRAPHS[layout];
    var prev = {}, seen = {}, queue = [from];
    seen[from] = true;
    while (queue.length) {
      var cur = queue.shift();
      if (cur === to) break;
      g[cur].forEach(function (lk) {
        if (!seen[lk.to]) { seen[lk.to] = true; prev[lk.to] = cur; queue.push(lk.to); }
      });
    }
    var path = [to], n = to;
    while (n !== from) { n = prev[n]; path.unshift(n); }
    return { clicks: path.length - 1, path: path };
  }
  // Structural floor for one errand: BFS clicks, plus links on screen along that shortest
  // path (every page shown except the target page).
  function floorFor(layout, seqEntry) {
    var errand = ERRANDS[seqEntry.errand];
    var from = seqEntry.phase === 1 ? "home" : "page:" + errand.landing;
    var mp = minPath(layout, from, "page:" + errand.target);
    var links = 0;
    mp.path.forEach(function (node) { if (node !== "page:" + errand.target) links += linkCount(layout, node); });
    return { clicks: mp.clicks, links: links, path: mp.path };
  }
  function floorsFor(layout) { return SEQUENCE.map(function (s) { return floorFor(layout, s); }); }

  function bandFor(key) {
    if (key <= 0) return { slug: "never_went_backwards", label: "Never went backwards" };
    if (key <= 3) return { slug: "a_few_wrong_doors", label: "A few wrong doors" };
    if (key <= 6) return { slug: "the_scenic_route", label: "The scenic route" };
    return { slug: "back_to_google", label: "Back to Google" };
  }
  function createRun(layout) {
    return { layout: layout, idx: 0, results: [], cur: null, completed: false };
  }
  function startErrand(run) {
    var seq = SEQUENCE[run.idx];
    var errand = ERRANDS[seq.errand];
    var start = seq.phase === 1 ? "home" : "page:" + errand.landing;
    var cur = {
      seq: seq, errand: errand, node: start, targetNode: "page:" + errand.target,
      visited: {}, history: [start], clicks: 0, backtracks: 0, links: 0, done: false, result: null
    };
    cur.visited[start] = true;
    cur.links += linkCount(run.layout, start);
    run.cur = cur;
    return cur;
  }
  function finishErrand(run, result) {
    var cur = run.cur;
    var floor = floorFor(run.layout, cur.seq);
    cur.done = true; cur.result = result;
    run.results.push({
      errand_id: cur.errand.id, phase: cur.seq.phase, clicks: cur.clicks,
      backtracks: cur.backtracks, links_on_screen: cur.links, result: result,
      floor_clicks: floor.clicks, floor_links: floor.links,
      clicks_over_floor: result === "found" ? cur.clicks - floor.clicks : null
    });
    run.idx++;
    if (run.idx >= SEQUENCE.length) run.completed = true;
    run.cur = null;
  }
  function clickLink(run, to) {
    var cur = run.cur;
    if (!cur || cur.done) return false;
    var links = GRAPHS[run.layout][cur.node];
    var ok = false;
    links.forEach(function (lk) { if (lk.to === to) ok = true; });
    if (!ok) return false;
    cur.clicks++;
    if (cur.visited[to]) cur.backtracks++;
    cur.history.push(to);
    cur.visited[to] = true;
    cur.node = to;
    if (to === cur.targetNode) { finishErrand(run, "found"); return true; }
    cur.links += linkCount(run.layout, to);
    return true;
  }
  function goBack(run) {
    var cur = run.cur;
    if (!cur || cur.done || cur.history.length <= 1) return false;
    cur.history.pop();
    var to = cur.history[cur.history.length - 1];
    cur.clicks++;
    cur.backtracks++;
    cur.node = to;
    cur.links += linkCount(run.layout, to);
    return true;
  }
  function giveUp(run) {
    if (!run.cur || run.cur.done) return false;
    finishErrand(run, "gave_up");
    return true;
  }
  function grade(run) {
    var t = { total_clicks: 0, total_backtracks: 0, links_on_screen: 0, tasks_found: 0, gave_up: 0, phase1_clicks: 0, phase2_clicks: 0 };
    run.results.forEach(function (r) {
      t.total_clicks += r.clicks;
      t.total_backtracks += r.backtracks;
      t.links_on_screen += r.links_on_screen;
      if (r.phase === 1) t.phase1_clicks += r.clicks; else t.phase2_clicks += r.clicks;
      if (r.result === "found") t.tasks_found++; else t.gave_up++;
    });
    t.band_key = t.total_backtracks + 2 * t.gave_up;
    var b = bandFor(t.band_key);
    t.band = b.label; t.band_slug = b.slug;
    return t;
  }
  function shareLine(g, layout) {
    var bt = g.total_backtracks === 0 ? "no backtracks" :
      (g.total_backtracks === 1 ? "1 backtrack" : g.total_backtracks + " backtracks");
    var s = "I picked the " + LAYOUT_NAMES[layout] + " for a fictional museum and ran six errands." +
      " I needed " + g.phase1_clicks + " clicks from the homepage and " + g.phase2_clicks +
      " from a search landing, with " + bt + " and " + g.links_on_screen + " links on screen.";
    if (g.gave_up > 0) s += " I gave up on " + g.gave_up + (g.gave_up === 1 ? " errand." : " errands.");
    s += " " + g.band + ". Think you'd do better in another shape?";
    return s;
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = {
      AREAS: AREAS, PAGES: PAGES, CROSS_LINKS: CROSS_LINKS, ERRANDS: ERRANDS, SEQUENCE: SEQUENCE,
      LAYOUTS: LAYOUTS, LAYOUT_NAMES: LAYOUT_NAMES, buildGraph: buildGraph, GRAPHS: GRAPHS,
      linkCount: linkCount, minPath: minPath, floorFor: floorFor, floorsFor: floorsFor,
      bandFor: bandFor, createRun: createRun, startErrand: startErrand, clickLink: clickLink,
      goBack: goBack, giveUp: giveUp, grade: grade, shareLine: shareLine,
      nodeTitle: nodeTitle, SHARE_URL: SHARE_URL
    };
  }
  if (typeof document === "undefined") return;

  var started = false, stepFront = false, stepDeep = false, completedFired = false, againWired = false;
  function track(name, extra) {
    try { if (window.amplitude && typeof window.amplitude.track === "function") { var p = { page: PAGE, exhibit_id: EXHIBIT_ID }; if (extra) for (var k in extra) p[k] = extra[k]; window.amplitude.track(name, p); } } catch (e) {}
  }
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;"); }

  var run = null;
  var pickerEl = document.getElementById("wd-picker");
  var playEl = document.getElementById("wd-play");
  var searchEl = document.getElementById("wd-search");
  var errandEl = document.getElementById("wd-errand");
  var viewEl = document.getElementById("wd-view");
  var betweenEl = document.getElementById("wd-between");
  var debriefEl = document.getElementById("wd-debrief");

  pickerEl.querySelectorAll("button[data-layout]").forEach(function (b) {
    b.addEventListener("click", function () {
      run = createRun(b.getAttribute("data-layout"));
      if (!started) { started = true; track("Exhibit Started"); }
      pickerEl.hidden = true;
      playEl.hidden = false;
      beginErrand();
    });
  });

  function beginErrand() {
    var cur = startErrand(run);
    debriefEl.hidden = true;
    betweenEl.hidden = true;
    if (cur.seq.phase === 2) {
      // Search-result interstitial: arriving on the landing page costs no click.
      searchEl.hidden = false;
      searchEl.innerHTML = '<p class="wd-query">Search: &ldquo;' + esc(cur.errand.query) + '&rdquo;</p>' +
        '<p class="wd-snippet"><strong>' + esc(nodeTitle("page:" + cur.errand.landing)) + ' — The Tidemill Museum</strong><br>' + esc(cur.errand.snippet) + '</p>' +
        '<p><button type="button" id="wd-land">You landed here. Start the errand.</button></p>';
      errandEl.hidden = true;
      viewEl.hidden = true;
      document.getElementById("wd-land").addEventListener("click", function () {
        searchEl.hidden = true;
        errandEl.hidden = false;
        viewEl.hidden = false;
        renderErrand();
        renderView(true);
      });
      document.getElementById("wd-land").focus();
    } else {
      searchEl.hidden = true;
      errandEl.hidden = false;
      viewEl.hidden = false;
      renderErrand();
      renderView(true);
    }
  }

  function renderErrand() {
    var cur = run.cur;
    var phaseName = cur.seq.phase === 1 ? "From the front door" : "From a search result";
    errandEl.innerHTML =
      '<p class="wd-phase">' + phaseName + ' · Errand ' + (run.idx + 1) + ' of 6: ' + esc(cur.errand.label) + '</p>' +
      '<p class="wd-task">' + esc(cur.errand.text) + '</p>' +
      (cur.seq.phase === 2 && cur.errand.bridge ? '<p class="wd-bridge">' + esc(cur.errand.bridge) + '</p>' : '') +
      '<p class="wd-counts">Clicks: <strong id="wd-clicks">' + cur.clicks + '</strong> · Backtracks: <strong id="wd-backtracks">' + cur.backtracks + '</strong> · Links on screen: <strong id="wd-links">' + cur.links + '</strong></p>' +
      '<p class="wd-rule">Revisiting a page counts as a backtrack. Back counts too.</p>' +
      '<p class="ship-actions"><button type="button" id="wd-backbtn">Back</button>' +
      '<button type="button" id="wd-giveup">Give up on this errand</button></p>';
    document.getElementById("wd-backbtn").addEventListener("click", function () {
      if (goBack(run)) { renderErrand(); renderView(true); }
    });
    document.getElementById("wd-giveup").addEventListener("click", function () {
      if (giveUp(run)) endErrand();
    });
    syncCounts();
  }
  function syncCounts() {
    if (!run || !run.cur) return;
    var c = document.getElementById("wd-clicks"), b = document.getElementById("wd-backtracks"), l = document.getElementById("wd-links"), bk = document.getElementById("wd-backbtn");
    if (c) c.textContent = run.cur.clicks;
    if (b) b.textContent = run.cur.backtracks;
    if (l) l.textContent = run.cur.links;
    if (bk) bk.disabled = run.cur.history.length <= 1;
  }
  function renderView(focusIt) {
    var cur = run.cur;
    var links = GRAPHS[run.layout][cur.node];
    var trail = cur.history.map(function (n) { return nodeTitle(n); }).join(" › ");
    var html = '<h3 id="wd-view-title" tabindex="-1">' + esc(nodeTitle(cur.node)) + '</h3>' +
      '<p class="wd-trail">You are here: ' + esc(trail) + '</p>' +
      '<p class="visually-hidden" role="status" aria-live="polite">Now on: ' + esc(nodeTitle(cur.node)) + '</p>' +
      '<ul class="wd-links">';
    links.forEach(function (lk) {
      var visited = !!cur.visited[lk.to];
      html += '<li><button type="button" data-to="' + esc(lk.to) + '">' + esc(lk.label) +
        (lk.sub ? ' <span class="wd-sub">(' + esc(lk.sub) + ')</span>' : '') +
        (visited ? ' <span class="wd-visited">(visited)</span>' : '') + '</button></li>';
    });
    html += '</ul>';
    viewEl.innerHTML = html;
    viewEl.querySelectorAll("button[data-to]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var wasCur = run.cur;
        if (clickLink(run, btn.getAttribute("data-to"))) {
          if (!wasCur || wasCur.done) { endErrand(); return; }
          renderErrand();
          renderView(true);
        }
      });
    });
    if (focusIt) {
      var h = document.getElementById("wd-view-title");
      if (h) h.focus();
    }
  }
  function endErrand() {
    var last = run.results[run.results.length - 1];
    var errand = ERRANDS.filter(function (e) { return e.id === last.errand_id; })[0];
    searchEl.hidden = true;
    errandEl.hidden = true;
    viewEl.hidden = true;
    if (last.phase === 1 && run.idx === 3 && !stepFront) {
      stepFront = true; track("Exhibit Step Completed", { step_name: "front_door_done" });
    }
    if (run.completed) {
      if (!stepDeep) { stepDeep = true; track("Exhibit Step Completed", { step_name: "deep_link_done" }); }
      finishRun();
      return;
    }
    betweenEl.hidden = false;
    var nextSeq = SEQUENCE[run.idx];
    var lead = last.result === "found"
      ? "Found it: " + errand.label + ", in " + last.clicks + (last.clicks === 1 ? " click" : " clicks") + " with " + last.backtracks + (last.backtracks === 1 ? " backtrack." : " backtracks.")
      : "Given up: " + errand.label + ". The page was there. The route was not.";
    if (nextSeq.phase === 2 && last.phase === 1) {
      lead += " That was the front door. Now the same three errands again, the way most visitors actually arrive: from a search result, deep inside the site. Same errands, so you know where things live. A real visitor does not.";
    }
    betweenEl.innerHTML = '<p>' + esc(lead) + '</p><p><button type="button" id="wd-next">Next errand</button></p>';
    document.getElementById("wd-next").addEventListener("click", function () { beginErrand(); });
    document.getElementById("wd-next").focus();
  }
  function finishRun() {
    var g = grade(run);
    if (!completedFired) {
      completedFired = true;
      track("Exhibit Completed", {
        layout: run.layout, total_clicks: g.total_clicks, total_backtracks: g.total_backtracks,
        tasks_found: g.tasks_found, gave_up: g.gave_up, band: g.band_slug
      });
    }
    playEl.hidden = true;
    debriefEl.hidden = false;
    var rows = "";
    run.results.forEach(function (r) {
      var errand = ERRANDS.filter(function (e) { return e.id === r.errand_id; })[0];
      rows += "<tr><td>" + esc(errand.label) + "</td><td>" + (r.phase === 1 ? "Homepage" : "Search landing") + "</td><td>" +
        r.clicks + "</td><td>" + (r.clicks_over_floor === null ? "n/a" : r.clicks_over_floor) + "</td><td>" +
        r.backtracks + "</td><td>" + r.links_on_screen + "</td><td>" + (r.result === "found" ? "Found" : "Gave up") + "</td></tr>";
    });
    var floorRows = "";
    LAYOUTS.forEach(function (l) {
      var f = floorsFor(l);
      var home = f.slice(0, 3).reduce(function (s, x) { return s + x.clicks; }, 0);
      var deep = f.slice(3).reduce(function (s, x) { return s + x.clicks; }, 0);
      var links = f.reduce(function (s, x) { return s + x.links; }, 0);
      floorRows += "<tr><td>" + esc(LAYOUT_NAMES[l]) + (l === run.layout ? " (yours)" : "") + "</td><td>" + home + "</td><td>" + deep + "</td><td>" + links + "</td></tr>";
    });
    document.getElementById("wd-score-line").textContent =
      "Six errands in the " + LAYOUT_NAMES[run.layout] + ": " + g.total_clicks + " clicks, " +
      g.total_backtracks + (g.total_backtracks === 1 ? " backtrack" : " backtracks") + ", " +
      g.links_on_screen + " links on screen. " + g.band + ".";
    document.getElementById("wd-results").innerHTML = rows;
    document.getElementById("wd-floors").innerHTML = floorRows;
    renderShare(g);
    var again = document.getElementById("wd-again");
    if (again && !againWired) {
      againWired = true;
      again.addEventListener("click", function () {
        debriefEl.hidden = true;
        pickerEl.hidden = false;
        playEl.hidden = true;
        window.scrollTo(0, 0);
      });
    }
  }
  function renderShare(g) {
    var mount = document.getElementById("share-mount");
    var text = shareLine(g, run.layout) + "\n" + SHARE_URL;
    mount.innerHTML = '<div class="ship-share"><h3>Share your score</h3><p>The text is yours. Edit it before you send it.</p>' +
      '<textarea id="share-text" rows="5">' + esc(text) + "</textarea>" +
      '<p class="ship-actions">' + (navigator.share ? '<button type="button" id="share-native">Share...</button>' : "") +
      '<button type="button" id="share-linkedin">LinkedIn</button><button type="button" id="share-x">X</button><button type="button" id="share-copy">Copy text</button></p></div>';
    function fire(t) { track("Exhibit Shared", { share_target: t }); }
    function st() { return document.getElementById("share-text").value; }
    var n = document.getElementById("share-native");
    if (n) n.addEventListener("click", function () { navigator.share({ text: st() }).then(function () { fire("native_share"); }, function () {}); });
    document.getElementById("share-linkedin").addEventListener("click", function () { fire("linkedin"); window.open("https://www.linkedin.com/sharing/share-offsite/?url=" + encodeURIComponent(SHARE_URL), "_blank", "noopener"); });
    document.getElementById("share-x").addEventListener("click", function () { fire("x"); window.open("https://twitter.com/intent/tweet?text=" + encodeURIComponent(st()), "_blank", "noopener"); });
    document.getElementById("share-copy").addEventListener("click", function () { if (navigator.clipboard) navigator.clipboard.writeText(st()).then(function () { fire("copy_link"); }, function () {}); });
  }
})();
