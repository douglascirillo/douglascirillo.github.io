(function () {
  "use strict";
  // Seven Slots — seven header slots, 36 pages, three shapes. Spec:
  // hidden_files/shipshow-dec26/specs-seven-slots-v1-2026-12-19.md as amended by
  // specs-v2-amendments-2026-12-19.md (Claude design review fixes 1-11).
  // A step is one click or one full-page scan (game rule, stated on the page).
  var SECTIONS = ["Shop", "Trips", "Learn", "Support", "Company", "Community"];
  var PAGES = [
    { id: "hiking-boots", title: "Hiking Boots", section: "Shop" },
    { id: "tents-shelters", title: "Tents & Shelters", section: "Shop" },
    { id: "backpacks", title: "Backpacks", section: "Shop" },
    { id: "rain-jackets", title: "Rain Jackets", section: "Shop" },
    { id: "gift-cards", title: "Gift Cards", section: "Shop" },
    { id: "clearance-deals", title: "Clearance Deals", section: "Shop" },
    { id: "guided-trips", title: "Guided Trips", section: "Trips" },
    { id: "trip-calendar", title: "Trip Calendar", section: "Trips" },
    { id: "trail-maps", title: "Trail Maps", section: "Trips" },
    { id: "permits-passes", title: "Permits & Passes", section: "Trips" },
    { id: "group-outings", title: "Group Outings", section: "Trips" },
    { id: "trip-reports", title: "Trip Reports", section: "Trips" },
    { id: "beginner-guides", title: "Beginner Guides", section: "Learn" },
    { id: "buying-guides", title: "Buying Guides", section: "Learn" },
    { id: "gear-care-repair", title: "Gear Care & Repair", section: "Learn" },
    { id: "skills-videos", title: "Skills Videos", section: "Learn" },
    { id: "winter-skills", title: "Winter Skills", section: "Learn" },
    { id: "leave-no-trace", title: "Leave No Trace", section: "Learn" },
    { id: "shipping-delivery", title: "Shipping & Delivery", section: "Support" },
    { id: "returns-exchanges", title: "Returns & Exchanges", section: "Support" },
    { id: "warranty", title: "Warranty", section: "Support" },
    { id: "size-charts", title: "Size Charts", section: "Support" },
    { id: "order-status", title: "Order Status", section: "Support" },
    { id: "contact-us", title: "Contact Us", section: "Support" },
    { id: "about-us", title: "About Us", section: "Company" },
    { id: "careers", title: "Careers", section: "Company" },
    { id: "store-locations", title: "Store Locations", section: "Company" },
    { id: "sustainability", title: "Sustainability", section: "Company" },
    { id: "press", title: "Press", section: "Company" },
    { id: "affiliate-program", title: "Affiliate Program", section: "Company" },
    { id: "events", title: "Events", section: "Community" },
    { id: "local-clubs", title: "Local Clubs", section: "Community" },
    { id: "photo-contest", title: "Photo Contest", section: "Community" },
    { id: "ambassadors", title: "Ambassadors", section: "Community" },
    { id: "blog", title: "Blog", section: "Community" },
    { id: "loyalty-program", title: "Loyalty Program", section: "Community" }
  ];
  var PAGE_BY_ID = {};
  PAGES.forEach(function (p) { PAGE_BY_ID[p.id] = p; });
  // expects: the label the visitor looks under. Priya and Jordan deliberately
  // expect somewhere other than the page's true home (review fix 2).
  var VISITORS = [
    { id: "maya", name: "Maya", goal: "My boots don't fit. I need to send them back.", target: "returns-exchanges", expects: "Support" },
    { id: "tom", name: "Tom", goal: "A gift card for my brother. His birthday is Friday.", target: "gift-cards", expects: "Shop" },
    { id: "priya", name: "Priya", goal: "First winter trip. I need to not freeze.", target: "winter-skills", expects: "Trips" },
    { id: "sam", name: "Sam", goal: "The guided trip needs a permit sorted.", target: "permits-passes", expects: "Trips" },
    { id: "jordan", name: "Jordan", goal: "Is my tent still under warranty?", target: "warranty", expects: "Shop" },
    { id: "alex", name: "Alex", goal: "I want to work somewhere like this.", target: "careers", expects: "Company" },
    { id: "ruth", name: "Ruth", goal: "Cheapest tent you've got. That's the whole brief.", target: "clearance-deals", expects: "Shop" },
    { id: "ben", name: "Ben", goal: "Where is the actual store?", target: "store-locations", expects: "Company" }
  ];
  var CAPS = { link: 1, dropdown: 6, hub: 10 };
  var PAGE = "/seven-slots/";
  var EXHIBIT_ID = "seven-slots";
  var SHARE_URL = "https://douglascirillo.com/seven-slots/?utm_source=lab-share&utm_medium=referral&utm_campaign=shipshow-seven-slots-202612&utm_content=share-card";

  function emptyStructure() {
    var slots = [];
    for (var i = 0; i < 7; i++) slots.push({ type: "dropdown", label: null, pages: [] });
    return { slots: slots };
  }
  function effectivePages(slot) { return slot.pages.slice(0, CAPS[slot.type]); }
  function placedIds(structure) {
    var seen = {};
    structure.slots.forEach(function (s) { effectivePages(s).forEach(function (id) { seen[id] = true; }); });
    return seen;
  }
  function placedCount(structure) { return Object.keys(placedIds(structure)).length; }
  function footerPages(structure) {
    var seen = placedIds(structure);
    return PAGES.filter(function (p) { return !seen[p.id]; }).map(function (p) { return p.id; });
  }
  function locate(structure, pageId) {
    for (var i = 0; i < structure.slots.length; i++) {
      var s = structure.slots[i];
      if (effectivePages(s).indexOf(pageId) !== -1) return { zone: s.type, slot: i, label: s.label };
    }
    return { zone: "footer", slot: -1, label: null };
  }
  function walkVisitor(visitor, structure) {
    var target = visitor.target;
    var loc = locate(structure, target);
    var base = { visitor_id: visitor.id, name: visitor.name, target: target, expects: visitor.expects, misses: 0 };
    if (loc.zone === "link") { base.found = true; base.steps = 1; base.via = "link"; return base; }
    var steps = 0;
    for (var i = 0; i < structure.slots.length; i++) {
      var s = structure.slots[i];
      if (s.type === "link" || !s.label || s.label !== visitor.expects) continue;
      if (effectivePages(s).length === 0) continue;
      if (i === loc.slot) {
        steps += (loc.zone === "dropdown" ? 2 : 3);
        base.found = true; base.steps = steps; base.via = loc.zone; return base;
      }
      steps += (s.type === "dropdown" ? 1 : 2);
      base.misses++;
    }
    if (loc.zone === "footer") { base.found = true; base.steps = 4; base.via = "footer"; return base; }
    if (loc.zone === "hub") {
      var extra = 0;
      structure.slots.forEach(function (s, j) { if (s.type === "hub" && j < loc.slot) extra++; });
      base.found = true; base.steps = 4 + extra; base.via = "hub_crawl"; return base;
    }
    base.found = false; base.steps = null; base.via = "gave_up"; return base;
  }
  var BANDS = [
    { min: 8, key: "everybody_home_in_three", label: "Everybody home in three" },
    { min: 6, key: "a_working_front_door", label: "A working front door" },
    { min: 4, key: "half_the_site_is_a_rumor", label: "Half the site is a rumor" },
    { min: 0, key: "the_footer_is_doing_the_heavy_lifting", label: "The footer is doing the heavy lifting" }
  ];
  function bandFor(found) {
    for (var i = 0; i < BANDS.length; i++) if (found >= BANDS[i].min) return BANDS[i];
    return BANDS[BANDS.length - 1];
  }
  function simulate(structure) {
    var walks = VISITORS.map(function (v) { return walkVisitor(v, structure); });
    var r = { walks: walks, foundInThree: 0, footerFinds: 0, hubCrawls: 0, gaveUps: 0, totalSteps: 0 };
    walks.forEach(function (w) {
      if (!w.found) { r.gaveUps++; return; }
      r.totalSteps += w.steps;
      if (w.steps <= 3) r.foundInThree++;
      if (w.via === "footer") r.footerFinds++;
      if (w.via === "hub_crawl") r.hubCrawls++;
    });
    var b = bandFor(r.foundInThree);
    r.band = b.label; r.bandKey = b.key;
    return r;
  }
  function sectionStructure(type) {
    var slots = SECTIONS.map(function (sec) {
      return { type: type, label: sec, pages: PAGES.filter(function (p) { return p.section === sec && p.id !== "gift-cards"; }).map(function (p) { return p.id; }) };
    });
    slots.push({ type: "link", label: null, pages: ["gift-cards"] });
    return { slots: slots };
  }
  function canonicalNested() { return sectionStructure("dropdown"); }
  function canonicalHub() { return sectionStructure("hub"); }
  function canonicalFlat() {
    return { slots: VISITORS.slice(0, 7).map(function (v) { return { type: "link", label: null, pages: [v.target] }; }) };
  }
  var WORDS = ["None", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight"];
  function shareLine(result, placed) {
    var parts = [];
    parts.push(placed === 36 ? "I fit 36 pages into seven slots." : "I put " + placed + " of 36 pages into seven slots.");
    parts.push(WORDS[result.foundInThree] + " of eight visitors found their page in three steps.");
    var groups = [
      { n: result.footerFinds, phrase: "found the footer" },
      { n: result.hubCrawls, phrase: "got there the slow way, through a hub" },
      { n: result.gaveUps, phrase: "gave up" }
    ].filter(function (g) { return g.n > 0; }).sort(function (a, b) { return b.n - a.n; });
    if (groups.length === 0) {
      parts.push("Nobody needed the footer.");
    } else if (groups.length === 1) {
      parts.push("The other " + WORDS[groups[0].n].toLowerCase() + " " + groups[0].phrase + ".");
    } else if (groups.length === 2) {
      parts.push(WORDS[groups[0].n] + " " + groups[0].phrase + ".");
      parts.push(WORDS[groups[1].n] + " " + groups[1].phrase + ".");
    } else {
      parts.push(WORDS[groups[0].n] + " " + groups[0].phrase + ".");
      parts.push(WORDS[groups[1].n] + " " + groups[1].phrase + ", and " + WORDS[groups[2].n].toLowerCase() + " " + groups[2].phrase + ".");
    }
    parts.push("Think your seven slots would do better?");
    return parts.join(" ");
  }
  function narrate(w) {
    var t = PAGE_BY_ID[w.target].title;
    if (w.via === "link") return w.name + " went straight to " + t + ". One step.";
    if (w.via === "dropdown" || w.via === "hub") {
      return w.name + " looked under " + w.expects + (w.misses ? ", after " + w.misses + " wrong open" + (w.misses > 1 ? "s" : "") : "") + ", and found " + t + " in " + w.steps + " steps.";
    }
    if (w.via === "footer") return w.name + " never found " + t + " in the header and dug through the footer. Four steps.";
    if (w.via === "hub_crawl") return w.name + " gave up on labels and started opening hub pages one by one. Found " + t + " in " + w.steps + " steps.";
    return w.name + " looked under " + w.expects + ", never found " + t + ", and left.";
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = {
      SECTIONS: SECTIONS, PAGES: PAGES, VISITORS: VISITORS, CAPS: CAPS,
      emptyStructure: emptyStructure, effectivePages: effectivePages,
      placedCount: placedCount, footerPages: footerPages, locate: locate,
      walkVisitor: walkVisitor, simulate: simulate, bandFor: bandFor,
      canonicalNested: canonicalNested, canonicalHub: canonicalHub, canonicalFlat: canonicalFlat,
      shareLine: shareLine, narrate: narrate, SHARE_URL: SHARE_URL
    };
  }
  if (typeof document === "undefined") return;

  // ---------- DOM layer ----------
  var started = false, steppedRun = false, steppedReveal = false, completed = false;
  function track(name, extra) {
    try { if (window.amplitude && typeof window.amplitude.track === "function") { var p = { page: PAGE, exhibit_id: EXHIBIT_ID }; if (extra) for (var k in extra) p[k] = extra[k]; window.amplitude.track(name, p); } } catch (e) {}
  }
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;"); }
  var structure = emptyStructure();
  var selected = null; // selected page id from the pool
  var runResult = null;

  var poolEl = document.getElementById("page-pool");
  var slotsEl = document.getElementById("slot-list");
  var footerEl = document.getElementById("footer-list");
  var runBtn = document.getElementById("run-btn");
  var resetBtn = document.getElementById("reset-btn");
  var buildStatus = document.getElementById("build-status");

  function isPlaced(id) { return locate(structure, id).zone !== "footer"; }
  function render() {
    // Pool, grouped by section
    poolEl.innerHTML = "";
    SECTIONS.forEach(function (sec) {
      var pages = PAGES.filter(function (p) { return p.section === sec && !isPlaced(p.id); });
      if (!pages.length) return;
      var h = document.createElement("h3"); h.textContent = sec; poolEl.appendChild(h);
      var row = document.createElement("p"); row.className = "ship-actions";
      pages.forEach(function (p) {
        var b = document.createElement("button");
        b.type = "button"; b.textContent = p.title;
        if (selected === p.id) b.className = "chosen";
        b.setAttribute("aria-pressed", selected === p.id ? "true" : "false");
        b.addEventListener("click", function () { selected = (selected === p.id) ? null : p.id; render(); });
        row.appendChild(b);
      });
      poolEl.appendChild(row);
    });
    if (!poolEl.children.length) poolEl.innerHTML = "<p>Every page is in a slot. The footer is empty, which is either a triumph or a warning.</p>";
    // Slots
    slotsEl.innerHTML = "";
    structure.slots.forEach(function (slot, i) {
      var div = document.createElement("div"); div.className = "ship-case";
      var eff = effectivePages(slot);
      var head = "<h3>Slot " + (i + 1) + " <span class=\"slot-count\">" + eff.length + "/" + CAPS[slot.type] + "</span></h3>";
      var shapes = ["link", "dropdown", "hub"].map(function (t) {
        return '<button type="button" data-shape="' + t + '"' + (slot.type === t ? ' class="chosen"' : "") + ' aria-pressed="' + (slot.type === t) + '">' + t.charAt(0).toUpperCase() + t.slice(1) + "</button>";
      }).join("");
      var labelHtml = "";
      if (slot.type !== "link") {
        labelHtml = '<label>Label <select data-label><option value="">No label yet</option>' +
          SECTIONS.map(function (s) { return '<option value="' + s + '"' + (slot.label === s ? " selected" : "") + ">" + s + "</option>"; }).join("") + "</select></label>";
      }
      var chips = eff.map(function (id) {
        return '<span class="slot-chip">' + esc(PAGE_BY_ID[id].title) + ' <button type="button" data-remove="' + id + '" aria-label="Remove ' + esc(PAGE_BY_ID[id].title) + ' from slot ' + (i + 1) + '">x</button></span>';
      }).join(" ");
      div.innerHTML = head + '<p class="ship-actions">' + shapes + "</p>" + (labelHtml ? "<p>" + labelHtml + "</p>" : "") +
        '<p class="slot-pages">' + (chips || "Empty.") + "</p>" +
        '<p class="ship-actions"><button type="button" data-place>Place selected page here</button></p>' +
        '<p class="ship-reveal slot-note" hidden></p>';
      div.querySelectorAll("button[data-shape]").forEach(function (b) {
        b.addEventListener("click", function () { setShape(i, b.getAttribute("data-shape")); });
      });
      var sel = div.querySelector("select[data-label]");
      if (sel) sel.addEventListener("change", function () { slot.label = sel.value || null; render(); });
      div.querySelectorAll("button[data-remove]").forEach(function (b) {
        b.addEventListener("click", function () {
          var id = b.getAttribute("data-remove");
          slot.pages = slot.pages.filter(function (x) { return x !== id; });
          invalidateRun(); render();
        });
      });
      div.querySelector("button[data-place]").addEventListener("click", function () { placeInto(i, div); });
      div.addEventListener("dragover", function (e) { e.preventDefault(); });
      div.addEventListener("drop", function (e) {
        e.preventDefault();
        var id = e.dataTransfer && e.dataTransfer.getData("text/plain");
        if (id && PAGE_BY_ID[id]) { selected = id; placeInto(i, div); }
      });
      slotsEl.appendChild(div);
    });
    // Footer
    var foot = footerPages(structure);
    footerEl.innerHTML = "<p><strong>The footer</strong> currently holds " + foot.length + " of 36 pages" +
      (foot.length ? ": " + foot.map(function (id) { return esc(PAGE_BY_ID[id].title); }).join(", ") + "." : ".") + "</p>";
    var placed = placedCount(structure);
    buildStatus.textContent = placed + " of 36 pages in the seven slots; " + foot.length + " in the footer.";
    runBtn.disabled = placed === 0;
    // drag source on pool buttons
    poolEl.querySelectorAll("button").forEach(function (b) {
      b.draggable = true;
      b.addEventListener("dragstart", function (e) {
        var title = b.textContent;
        var page = PAGES.filter(function (p) { return p.title === title; })[0];
        if (page && e.dataTransfer) e.dataTransfer.setData("text/plain", page.id);
      });
    });
  }
  function note(div, msg) {
    var n = div.querySelector(".slot-note");
    if (n) { n.hidden = false; n.textContent = msg; }
  }
  function setShape(i, type) {
    var slot = structure.slots[i];
    if (slot.type === type) return;
    var before = effectivePages(slot).slice();
    slot.type = type;
    var after = effectivePages(slot);
    var spilled = before.filter(function (id) { return after.indexOf(id) === -1; });
    if (spilled.length) {
      slot.pages = after.slice();
      invalidateRun(); render();
      note(slotsEl.children[i], "Shrinking this slot sent " + spilled.map(function (id) { return PAGE_BY_ID[id].title; }).join(", ") + " to the footer.");
      return;
    }
    invalidateRun(); render();
  }
  function placeInto(i, div) {
    var slot = structure.slots[i];
    if (!selected) { note(div, "Pick a page from the pool first, then place it."); return; }
    if (effectivePages(slot).length >= CAPS[slot.type]) {
      note(div, "This slot is full. A " + slot.type + " holds " + CAPS[slot.type] + (slot.type === "link" ? " page." : " pages."));
      return;
    }
    // move: remove from any other slot first
    structure.slots.forEach(function (s) { s.pages = s.pages.filter(function (x) { return x !== selected; }); });
    slot.pages.push(selected);
    if (!started) { started = true; track("Exhibit Started"); }
    selected = null;
    invalidateRun(); render();
  }
  function invalidateRun() {
    runResult = null;
    document.getElementById("visitors").hidden = true;
    document.getElementById("reveal").hidden = true;
    document.getElementById("debrief").hidden = true;
  }
  runBtn.addEventListener("click", function () {
    runResult = simulate(structure);
    if (!steppedRun) { steppedRun = true; track("Exhibit Step Completed", { step_name: "visitors_run" }); }
    var sec = document.getElementById("visitors"); sec.hidden = false;
    var list = document.getElementById("walk-list"); list.innerHTML = "";
    var summary = document.getElementById("walk-summary");
    summary.textContent = "";
    var walks = runResult.walks;
    var idx = 0;
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    function showNext() {
      if (idx >= walks.length) { finishRun(); return; }
      var w = walks[idx++];
      var v = VISITORS.filter(function (x) { return x.id === w.visitor_id; })[0];
      var div = document.createElement("div"); div.className = "ship-case";
      div.innerHTML = "<h3>" + esc(v.name) + "</h3><p><em>&ldquo;" + esc(v.goal) + "&rdquo;</em></p><p>" + esc(narrate(w)) + "</p>";
      list.appendChild(div);
      if (reduce) { showNext(); return; }
      timer = setTimeout(showNext, 550);
    }
    var timer = null;
    document.getElementById("show-all-btn").onclick = function () { if (timer) clearTimeout(timer); while (idx < walks.length) { var w = walks[idx++]; var v = VISITORS.filter(function (x) { return x.id === w.visitor_id; })[0]; var div = document.createElement("div"); div.className = "ship-case"; div.innerHTML = "<h3>" + esc(v.name) + "</h3><p><em>&ldquo;" + esc(v.goal) + "&rdquo;</em></p><p>" + esc(narrate(w)) + "</p>"; list.appendChild(div); } finishRun(); };
    function finishRun() {
      summary.textContent = runResult.foundInThree + " of 8 visitors found their page in three steps. " + runResult.totalSteps + " steps in total across the visitors who found anything. " + runResult.band + ".";
      document.getElementById("reveal-btn").disabled = false;
      sec.scrollIntoView({ block: "nearest" });
    }
    showNext();
  });
  resetBtn.addEventListener("click", function () {
    structure = emptyStructure(); selected = null; invalidateRun(); render();
  });
  document.getElementById("reveal-btn").addEventListener("click", function () {
    if (!runResult) return;
    var shapes = [
      { name: "Your build", r: runResult },
      { name: "Nested", r: simulate(canonicalNested()) },
      { name: "Hub-and-spoke", r: simulate(canonicalHub()) },
      { name: "Flat (fitted to these eight questions)", r: simulate(canonicalFlat()) }
    ];
    var tbl = document.getElementById("reveal-table");
    var html = "<table><thead><tr><th>Visitor</th>" + shapes.map(function (s) { return "<th>" + s.name + "</th>"; }).join("") + "</tr></thead><tbody>";
    VISITORS.forEach(function (v, vi) {
      html += "<tr><td>" + esc(v.name) + " (" + esc(PAGE_BY_ID[v.target].title) + ")</td>";
      shapes.forEach(function (s) {
        var w = s.r.walks[vi];
        html += "<td>" + (w.found ? w.steps + (w.via === "footer" ? " (footer)" : w.via === "hub_crawl" ? " (hub crawl)" : "") : "gave up") + "</td>";
      });
      html += "</tr>";
    });
    html += "<tr><th>Found in three</th>" + shapes.map(function (s) { return "<th>" + s.r.foundInThree + " of 8</th>"; }).join("") + "</tr>";
    html += "<tr><th>Total steps</th>" + shapes.map(function (s) { return "<th>" + s.r.totalSteps + "</th>"; }).join("") + "</tr>";
    html += "</tbody></table>";
    tbl.innerHTML = html;
    document.getElementById("reveal").hidden = false;
    if (!steppedReveal) { steppedReveal = true; track("Exhibit Step Completed", { step_name: "reveal_viewed" }); }
    var d = document.getElementById("debrief"); d.hidden = false;
    document.getElementById("score-line").textContent = "Your build: " + runResult.foundInThree + "/8 home in three steps, " + runResult.totalSteps + " steps in total: " + runResult.band + ".";
    if (!completed) {
      completed = true;
      track("Exhibit Completed", { visitors_found: runResult.foundInThree, footer_finds: runResult.footerFinds, hub_crawls: runResult.hubCrawls, gave_up: runResult.gaveUps, total_steps: runResult.totalSteps, band: runResult.bandKey });
    }
    renderShare(runResult);
    document.getElementById("reveal").scrollIntoView({ block: "nearest" });
  });
  function renderShare(result) {
    var mount = document.getElementById("share-mount");
    var text = shareLine(result, placedCount(structure)) + "\n" + SHARE_URL;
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
  render();
})();
