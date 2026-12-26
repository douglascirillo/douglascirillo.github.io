(function () {
  "use strict";
  // Orphan Island — rewire a 16-page fictional site against a crawler that
  // arrives in 30 seconds and walks four clicks deep from Home. Graph, bands,
  // and share line per specs v1 + v2 amendments (Dec 19, 2026), which carry
  // the Claude design review fixes: depth cap 4, explicit Start, untimed
  // mode, arrowheads, list route, share line generated from the actual run.
  var NODES = [
    { id: "home", label: "Home", x: 90, y: 120 },
    { id: "shop", label: "Shop", x: 90, y: 230 },
    { id: "sale", label: "Sale", x: 90, y: 340 },
    { id: "recipes", label: "Recipes", x: 230, y: 70 },
    { id: "our-story", label: "Our Story", x: 230, y: 180 },
    { id: "bestsellers", label: "Bestsellers", x: 230, y: 290 },
    { id: "store-locator", label: "Store Locator", x: 370, y: 120 },
    { id: "gift-cards", label: "Gift Cards", x: 370, y: 230 },
    { id: "gift-guide", label: "Gift Guide", x: 230, y: 400 },
    { id: "wholesale", label: "Wholesale Orders", x: 560, y: 60 },
    { id: "loyalty", label: "Loyalty Program", x: 560, y: 160 },
    { id: "press-kit", label: "Press Kit", x: 670, y: 140 },
    { id: "care-repair", label: "Care & Repair", x: 420, y: 350 },
    { id: "field-notes", label: "Field Notes", x: 560, y: 290 },
    { id: "notes-archive", label: "Notes Archive", x: 660, y: 360 },
    { id: "author", label: "About the Author", x: 500, y: 390 }
  ];
  var EDGES = [
    ["home", "shop"], ["home", "recipes"], ["home", "our-story"], ["home", "sale"],
    ["shop", "bestsellers"], ["shop", "gift-cards"], ["our-story", "store-locator"],
    ["field-notes", "notes-archive"], ["notes-archive", "author"], ["author", "field-notes"]
  ];
  var ORPHANS = ["gift-guide", "wholesale", "loyalty", "press-kit", "care-repair"];
  var ISLAND = ["field-notes", "notes-archive", "author"];
  var MAX_DEPTH = 4, MAX_LINKS = 8, CLOCK_SECONDS = 30;
  var PAGE = "/orphan-island/";
  var EXHIBIT_ID = "orphan-island";
  var SHARE_URL = "https://douglascirillo.com/orphan-island/?utm_source=lab-share&utm_medium=referral&utm_campaign=shipshow-orphan-island-202612&utm_content=share-card";
  var NODE_BY_ID = {};
  NODES.forEach(function (n) { NODE_BY_ID[n.id] = n; });
  function label(id) { return NODE_BY_ID[id].label; }
  function pairKey(a, b) { return a + ">" + b; }
  function isExisting(a, b) { return EDGES.some(function (e) { return e[0] === a && e[1] === b; }); }
  function adjacency(added) {
    var adj = {};
    NODES.forEach(function (n) { adj[n.id] = []; });
    EDGES.concat(added).forEach(function (e) { adj[e[0]].push(e[1]); });
    return adj;
  }
  function bfs(added, cap) {
    var adj = adjacency(added), depth = { home: 0 }, order = ["home"], q = ["home"];
    while (q.length) {
      var cur = q.shift();
      if (depth[cur] >= cap) continue;
      adj[cur].forEach(function (t) {
        if (depth[t] === undefined) { depth[t] = depth[cur] + 1; order.push(t); q.push(t); }
      });
    }
    return { depth: depth, order: order };
  }
  function crawl(added) { return bfs(added, MAX_DEPTH); }
  function nodeState(id, added) {
    var capped = crawl(added).depth, full = bfs(added, Infinity).depth;
    if (capped[id] !== undefined) return { state: "reached", depth: capped[id] };
    if (full[id] !== undefined) return { state: "too-deep", depth: full[id] };
    return { state: "stranded", depth: null };
  }
  function canAdd(added, from, to) {
    if (from === to) return { ok: false, reason: "self" };
    if (isExisting(from, to)) return { ok: false, reason: "existing" };
    if (added.some(function (e) { return e[0] === from && e[1] === to; })) return { ok: false, reason: "duplicate" };
    if (added.length >= MAX_LINKS) return { ok: false, reason: "budget" };
    return { ok: true };
  }
  function addLink(added, from, to) {
    if (!canAdd(added, from, to).ok) return null;
    return added.concat([[from, to]]);
  }
  function score(added) {
    var c = crawl(added), reached = c.order.length;
    return {
      reached: reached,
      stranded: NODES.length - reached,
      orphans_rescued: ORPHANS.filter(function (id) { return c.depth[id] !== undefined; }).length,
      loop_pages_reached: ISLAND.filter(function (id) { return c.depth[id] !== undefined; }).length,
      wholesale_stranded: c.depth["wholesale"] === undefined,
      stranded_ids: NODES.filter(function (n) { return c.depth[n.id] === undefined; }).map(function (n) { return n.id; }),
      order: c.order, depth: c.depth
    };
  }
  var BANDS = {
    complete: "No page left behind",
    near: "One wrong turn from complete",
    half: "Half the site is a rumor",
    early: "The crawler went home early"
  };
  function bandFor(n) {
    if (n >= 16) return { slug: "complete", display: BANDS.complete };
    if (n >= 14) return { slug: "near", display: BANDS.near };
    if (n >= 10) return { slug: "half", display: BANDS.half };
    return { slug: "early", display: BANDS.early };
  }
  function shareLine(r) {
    var opener;
    if (r.linksUsed === 0) {
      opener = "I played Orphan Island in the Lab and gave the crawler no new links at all.";
    } else {
      opener = "I rewired a fictional 16-page site in Orphan Island, a Lab game, using " + r.linksUsed +
        (r.linksUsed === 1 ? " link" : " links") +
        (r.timingMode === "timed" ? " against a 30-second clock." : " with no clock running.");
    }
    var mid = " The crawler reached " + r.reached + "/16 pages: " + bandFor(r.reached).display + ".";
    var stranded = 16 - r.reached, tail;
    if (stranded === 0) {
      tail = " Nothing stranded. Think you can match it?";
    } else {
      tail = stranded === 1 ? " One page is still stranded." : " " + stranded + " pages are still stranded.";
      if (r.wholesaleStranded) tail += " The top revenue page is among them.";
      if (r.loopPages === 0) tail += " The island never got a door.";
      else if (r.loopPages < 3) tail += " The island only partly opened.";
      tail += " Think you can reach all 16?";
    }
    return opener + mid + tail;
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = {
      NODES: NODES, EDGES: EDGES, ORPHANS: ORPHANS, ISLAND: ISLAND,
      MAX_DEPTH: MAX_DEPTH, MAX_LINKS: MAX_LINKS, CLOCK_SECONDS: CLOCK_SECONDS,
      crawl: crawl, nodeState: nodeState, canAdd: canAdd, addLink: addLink,
      score: score, bandFor: bandFor, shareLine: shareLine, SHARE_URL: SHARE_URL
    };
  }
  if (typeof document === "undefined") return;

  var started = false, stepped = false, completed = false;
  function track(name, extra) {
    try { if (window.amplitude && typeof window.amplitude.track === "function") { var p = { page: PAGE, exhibit_id: EXHIBIT_ID }; if (extra) for (var k in extra) p[k] = extra[k]; window.amplitude.track(name, p); } } catch (e) {}
  }
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;"); }
  var SVGNS = "http://www.w3.org/2000/svg";
  var added = [], selected = null, phase = "ready", timingMode = "timed";
  var startStamp = null, timerId = null, crawlTimers = [];
  var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var narrow = window.matchMedia && window.matchMedia("(max-width: 560px)").matches;

  var statusEl = document.getElementById("oi-status");
  var clockEl = document.getElementById("oi-clock");
  var barEl = document.getElementById("oi-bar-inner");
  var svg = document.getElementById("oi-map");
  var linksEl = document.getElementById("oi-links");
  var fromSel = document.getElementById("oi-from");
  var toSel = document.getElementById("oi-to");
  var startBtn = document.getElementById("oi-start");
  var releaseBtn = document.getElementById("oi-release");
  var untimedBox = document.getElementById("oi-untimed");
  var addBtn = document.getElementById("oi-add");
  function say(msg) { statusEl.textContent = msg; }

  // Build the SVG map once; states re-render on change.
  var edgeLayer = document.createElementNS(SVGNS, "g");
  var nodeLayer = document.createElementNS(SVGNS, "g");
  svg.appendChild(edgeLayer); svg.appendChild(nodeLayer);
  function edgeLine(a, b, cls) {
    var A = NODE_BY_ID[a], B = NODE_BY_ID[b];
    var dx = B.x - A.x, dy = B.y - A.y, len = Math.sqrt(dx * dx + dy * dy) || 1;
    var line = document.createElementNS(SVGNS, "line");
    line.setAttribute("x1", A.x + dx / len * 32); line.setAttribute("y1", A.y + dy / len * 32);
    line.setAttribute("x2", B.x - dx / len * 36); line.setAttribute("y2", B.y - dy / len * 36);
    line.setAttribute("class", "oi-edge " + cls);
    line.setAttribute("marker-end", "url(#oi-arrow)");
    return line;
  }
  var nodeEls = {};
  NODES.forEach(function (n) {
    var g = document.createElementNS(SVGNS, "g");
    g.setAttribute("class", "oi-node"); g.setAttribute("data-id", n.id);
    var halo = document.createElementNS(SVGNS, "circle");
    halo.setAttribute("cx", n.x); halo.setAttribute("cy", n.y); halo.setAttribute("r", 30); halo.setAttribute("class", "oi-halo");
    var core = document.createElementNS(SVGNS, "circle");
    core.setAttribute("cx", n.x); core.setAttribute("cy", n.y); core.setAttribute("r", 30); core.setAttribute("class", "oi-core");
    var badge = document.createElementNS(SVGNS, "g"); badge.setAttribute("class", "oi-badge"); badge.setAttribute("hidden", "");
    var bc = document.createElementNS(SVGNS, "circle");
    bc.setAttribute("cx", n.x + 24); bc.setAttribute("cy", n.y - 24); bc.setAttribute("r", 10);
    var bt = document.createElementNS(SVGNS, "text");
    bt.setAttribute("x", n.x + 24); bt.setAttribute("y", n.y - 20); bt.setAttribute("class", "oi-badge-text");
    badge.appendChild(bc); badge.appendChild(bt);
    var text = document.createElementNS(SVGNS, "text");
    text.setAttribute("x", n.x); text.setAttribute("y", n.y + 48); text.setAttribute("class", "oi-label");
    text.textContent = n.label;
    g.appendChild(halo); g.appendChild(core); g.appendChild(badge); g.appendChild(text);
    if (!narrow) g.addEventListener("click", function () { nodeClicked(n.id); });
    nodeLayer.appendChild(g);
    nodeEls[n.id] = { g: g, badge: badge, badgeText: bt };
  });
  function render() {
    while (edgeLayer.firstChild) edgeLayer.removeChild(edgeLayer.firstChild);
    EDGES.forEach(function (e) { edgeLayer.appendChild(edgeLine(e[0], e[1], "fixed")); });
    added.forEach(function (e) { edgeLayer.appendChild(edgeLine(e[0], e[1], "added")); });
    NODES.forEach(function (n) {
      var st = nodeState(n.id, added), el = nodeEls[n.id];
      el.g.setAttribute("class", "oi-node st-" + st.state + (selected === n.id ? " st-selected" : ""));
      if (st.state === "reached" && phase !== "ready") {
        el.badge.removeAttribute("hidden"); el.badgeText.textContent = String(st.depth);
      } else if (st.state === "reached" && n.id === "home") {
        el.badge.removeAttribute("hidden"); el.badgeText.textContent = "0";
      } else { el.badge.setAttribute("hidden", ""); }
    });
    // list route options carry state in text
    [fromSel, toSel].forEach(function (sel) {
      var v = sel.value;
      sel.innerHTML = "";
      NODES.forEach(function (n) {
        var st = nodeState(n.id, added);
        var suffix = st.state === "reached" ? ", reached in " + st.depth + (st.depth === 1 ? " click" : " clicks") : (st.state === "too-deep" ? ", too deep" : ", stranded");
        var o = document.createElement("option");
        o.value = n.id; o.textContent = n.label + suffix;
        sel.appendChild(o);
      });
      sel.value = v || (sel === fromSel ? "home" : "wholesale");
    });
    // your links list
    linksEl.innerHTML = added.length ? "" : "<li>No links added yet.</li>";
    added.forEach(function (e, i) {
      var li = document.createElement("li");
      li.innerHTML = esc(label(e[0])) + " links to " + esc(label(e[1])) + ' <button type="button" data-rm="' + i + '">Remove</button>';
      linksEl.appendChild(li);
    });
    linksEl.querySelectorAll("button[data-rm]").forEach(function (b) {
      b.addEventListener("click", function () {
        if (phase !== "placing") return;
        added.splice(Number(b.getAttribute("data-rm")), 1);
        say("Link removed. " + added.length + " of " + MAX_LINKS + " links on the board.");
        render();
      });
    });
  }
  function nodeClicked(id) {
    if (phase !== "placing") { say("Press Start first. The board is read-only until the clock is running, or turned off."); return; }
    if (!selected) { selected = id; say(label(id) + " selected. Now click the page it should link to."); render(); return; }
    if (selected === id) { selected = null; say("Selection cleared."); render(); return; }
    attemptAdd(selected, id);
    selected = null;
    render();
  }
  var REASONS = {
    self: "A page cannot link to itself.",
    existing: "That link already exists.",
    duplicate: "That link is already on the board.",
    budget: "The link budget is spent. Remove one first."
  };
  function attemptAdd(from, to) {
    var chk = canAdd(added, from, to);
    if (!chk.ok) { say(REASONS[chk.reason]); return; }
    added = addLink(added, from, to);
    var st = nodeState(to, added);
    say(label(from) + " now links to " + label(to) + ". " + (st.state === "reached" ? label(to) + " is reached in " + st.depth + " clicks." : st.state === "too-deep" ? label(to) + " is connected, but too deep for this crawler." : label(to) + " is still stranded.") + " " + added.length + " of " + MAX_LINKS + " links used.");
  }
  addBtn.addEventListener("click", function () {
    if (phase !== "placing") { say("Press Start first."); return; }
    attemptAdd(fromSel.value, toSel.value);
    render();
  });
  function renderClock(left) {
    clockEl.textContent = timingMode === "timed" ? "Crawler arrives in " + left + " seconds" : "No clock. The crawler waits for you.";
    barEl.style.width = timingMode === "timed" ? (left / CLOCK_SECONDS * 100) + "%" : "100%";
  }
  function secondsLeft() {
    if (timingMode !== "timed" || !startStamp) return 0;
    return Math.max(0, CLOCK_SECONDS - Math.floor((Date.now() - startStamp) / 1000));
  }
  startBtn.addEventListener("click", function () {
    if (phase !== "ready") return;
    timingMode = untimedBox.checked ? "untimed" : "timed";
    phase = "placing";
    if (!started) { started = true; track("Exhibit Started"); }
    startBtn.disabled = true; untimedBox.disabled = true; releaseBtn.disabled = false;
    fromSel.disabled = false; toSel.disabled = false; addBtn.disabled = false;
    if (timingMode === "timed") {
      startStamp = Date.now();
      renderClock(CLOCK_SECONDS);
      timerId = setInterval(function () {
        var left = secondsLeft();
        renderClock(left);
        if (left <= 0) release();
      }, 250);
    } else { renderClock(0); }
    say(timingMode === "timed" ? "The clock is running. Place your links." : "No clock. Place your links, then release the crawler.");
    render();
  });
  document.addEventListener("visibilitychange", function () {
    if (phase === "placing" && timingMode === "timed" && secondsLeft() <= 0) release();
  });
  releaseBtn.addEventListener("click", function () { release(); });
  function release() {
    if (phase !== "placing") return;
    phase = "crawling";
    if (timerId) { clearInterval(timerId); timerId = null; }
    var leftAtRelease = secondsLeft();
    releaseBtn.disabled = true;
    if (!stepped) { stepped = true; track("Exhibit Step Completed", { step_name: "crawler_released" }); }
    var result = score(added);
    var crawlSection = document.getElementById("oi-crawl");
    crawlSection.hidden = false;
    var narration = document.getElementById("oi-narration");
    var order = result.order;
    var done = false;
    function finish() {
      if (done) return; done = true;
      crawlTimers.forEach(clearTimeout); crawlTimers = [];
      order.forEach(function (id) { nodeEls[id].g.classList.add("st-crawled"); });
      renderDebrief(result, leftAtRelease);
    }
    document.getElementById("oi-skip").addEventListener("click", finish);
    if (reduced) { finish(); return; }
    narration.textContent = "The crawler starts at Home.";
    var stepMs = Math.max(120, Math.min(350, Math.floor(4000 / order.length)));
    order.forEach(function (id, i) {
      crawlTimers.push(setTimeout(function () {
        nodeEls[id].g.classList.add("st-crawled");
        narration.textContent = "Reached " + label(id) + ", " + (i + 1) + " of " + order.length + " pages.";
        if (i === order.length - 1) finish();
      }, stepMs * (i + 1)));
    });
    crawlTimers.push(setTimeout(finish, stepMs * order.length + 600));
  }
  function renderDebrief(result, leftAtRelease) {
    var band = bandFor(result.reached);
    var d = document.getElementById("oi-debrief");
    d.hidden = false;
    document.getElementById("oi-score-line").textContent =
      "The crawler reached " + result.reached + " of 16 pages: " + band.display + ".";
    var strandedNames = result.stranded_ids.map(label);
    var islandText = result.loop_pages_reached === 3 ? "The island got its door: all three pages reached." :
      result.loop_pages_reached === 0 ? "The island never got a door. Three pages, linked to each other in a circle, and nothing on the site links in." :
      "The island partly opened: " + result.loop_pages_reached + " of its three pages reached. A door placed deeper than one click from Home cannot finish the island's walk inside four clicks.";
    var orphanText = "You rescued " + result.orphans_rescued + " of the 5 orphaned pages" +
      (result.wholesale_stranded ? ", and the page left behind that hurts most is Wholesale Orders, the site's top revenue page. It had no links in, so to a crawler that only follows links it was not there." : ".");
    document.getElementById("oi-detail").textContent =
      (strandedNames.length ? "Still stranded: " + strandedNames.join(", ") + ". " : "Nothing stranded. ") +
      orphanText + " " + islandText + " Links used: " + added.length + " of " + MAX_LINKS +
      (timingMode === "timed" ? ". Seconds left when the crawler went out: " + leftAtRelease + "." : ". No clock ran.");
    if (!completed) {
      completed = true;
      var props = {
        reached: result.reached, links_used: added.length, timing_mode: timingMode,
        orphans_rescued: result.orphans_rescued, loop_pages_reached: result.loop_pages_reached,
        band: band.slug
      };
      if (timingMode === "timed") props.seconds_left = leftAtRelease;
      track("Exhibit Completed", props);
    }
    renderShare(result);
  }
  function renderShare(result) {
    var mount = document.getElementById("share-mount");
    var r = {
      reached: result.reached, linksUsed: added.length, timingMode: timingMode,
      wholesaleStranded: result.wholesale_stranded, loopPages: result.loop_pages_reached
    };
    var text = shareLine(r) + "\n" + SHARE_URL;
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
  document.getElementById("oi-replay").addEventListener("click", function () {
    crawlTimers.forEach(clearTimeout); crawlTimers = [];
    if (timerId) { clearInterval(timerId); timerId = null; }
    added = []; selected = null; phase = "ready"; startStamp = null;
    NODES.forEach(function (n) { nodeEls[n.id].g.classList.remove("st-crawled"); });
    document.getElementById("oi-crawl").hidden = true;
    document.getElementById("oi-debrief").hidden = true;
    startBtn.disabled = false; untimedBox.disabled = false; releaseBtn.disabled = true;
    fromSel.disabled = true; toSel.disabled = true; addBtn.disabled = true;
    renderClock(CLOCK_SECONDS);
    say("Board reset. Press Start when you are ready.");
    render();
  });
  renderClock(CLOCK_SECONDS);
  render();
})();
