(function () {
  "use strict";
  // The Open Scar — a public ledger of measurement disagreements.
  // Reference exhibit: no score, no completion. Cards render from
  // open-scar-ledger.json (inlined at build time into LEDGER below by the
  // build check; the JSON file is the source of truth). Fail-closed both
  // directions: a closed card renders closed ONLY with a verification_note;
  // an open card must carry none (build check pins both).
  var LEDGER = null; // replaced by build check with the ledger JSON contents
  var PAGE = "/open-scar/", EXHIBIT_ID = "open-scar";
  function cardShareUrl(slug) {
    return "https://douglascirillo.com/open-scar/?utm_source=lab-share&utm_medium=referral&utm_campaign=shipshow-open-scar-202612&utm_content=" + slug;
  }
  function validate(cards) {
    var errs = [];
    cards.forEach(function (c) {
      if (c.state === "closed" && !c.verification_note) errs.push(c.slug + ": closed without verification_note");
      if (c.state === "open" && c.verification_note) errs.push(c.slug + ": open with verification_note");
      if (c.state === "open" && !c.closes_when) errs.push(c.slug + ": open without closes_when");
      if (!c.slug || !c.title) errs.push("card missing slug/title");
    });
    return errs;
  }
  if (typeof module !== "undefined" && module.exports) { module.exports = { validate: validate, cardShareUrl: cardShareUrl }; }
  if (typeof document === "undefined") return;
  var started = false;
  function track(name, extra) { try { if (window.amplitude && typeof window.amplitude.track === "function") { var p = { page: PAGE, exhibit_id: EXHIBIT_ID }; if (extra) for (var k in extra) p[k] = extra[k]; window.amplitude.track(name, p); } } catch (e) {} }
  function markStarted() { if (!started) { started = true; track("Exhibit Started"); } }
  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;"); }
  fetch("open-scar-ledger.json").then(function (r) { return r.json(); }).then(function (data) {
    var errs = validate(data.cards);
    var mount = document.getElementById("scar-list");
    if (errs.length) { mount.innerHTML = "<p>The ledger failed its own check and renders nothing until it passes: " + esc(errs.join("; ")) + "</p>"; return; }
    function render(filter) {
      mount.innerHTML = "";
      data.cards.filter(function (c) { return filter === "all" || c.state === filter; }).forEach(function (c) {
        var div = document.createElement("article"); div.className = "ship-case";
        var closed = c.state === "closed";
        div.innerHTML = "<h3>" + esc(c.title) + "</h3>" +
          "<p><strong>State:</strong> " + (closed ? "Closed" : "Open") + " &middot; as of " + esc(data.as_of) + "</p>" +
          "<p>" + esc(c.disagreement) + "</p>" +
          "<p><strong>One count said:</strong> " + esc(c.source_a) + "</p>" +
          "<p><strong>The other count said:</strong> " + esc(c.source_b) + "</p>" +
          (closed ? "<p><strong>Verification note:</strong> " + esc(c.verification_note) + "</p>" : "<p><strong>What would close this:</strong> " + esc(c.closes_when) + "</p>") +
          '<p class="ship-actions"><button type="button" class="scar-share" data-slug="' + esc(c.slug) + '">Copy this card\u2019s link</button></p>';
        mount.appendChild(div);
      });
      mount.querySelectorAll(".scar-share").forEach(function (b) {
        b.addEventListener("click", function () {
          markStarted();
          var url = cardShareUrl(b.getAttribute("data-slug"));
          if (navigator.clipboard) navigator.clipboard.writeText(url).then(function () { track("Exhibit Shared", { share_target: "copy_link", card_slug: b.getAttribute("data-slug") }); b.textContent = "Link copied"; }, function () {});
        });
      });
    }
    render("all");
    document.querySelectorAll("button[data-filter]").forEach(function (b) {
      b.addEventListener("click", function () { markStarted(); render(b.getAttribute("data-filter")); });
    });
  }).catch(function () {
    document.getElementById("scar-list").innerHTML = "<p>The ledger could not be loaded. An open scar, appropriately.</p>";
  });
})();
