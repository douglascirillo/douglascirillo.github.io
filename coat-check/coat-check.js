(function () {
  "use strict";
  // Coat Check — Name, Property, or Profile. Answer key from the Dec 13, 2026
  // event-naming and tracking-plan-optimization rounds. Rails: name | property | profile | neither.
  var COATS = [
    { id: "c1", title: "A newsletter form is submitted", detail: "The form captures an email. Other forms on the site are submitted too, and a submission is a submission.", rail: "property", rule: "Same trigger, same required fields, same counting rule: one shared event, Form Submitted, and the form's identity rides in a property (form_id)." },
    { id: "c2", title: "The email address itself, given at signup", detail: "The one string that turns an anonymous visitor into a known person.", rail: "profile", rule: "Identity keys live on the profile, set at the identify moment. An email is never an event name and never a high-cardinality event property." },
    { id: "c3", title: "A visitor grants analytics consent", detail: "A state changed: measurement may now begin for this person.", rail: "name", rule: "Anything that grants or withdraws consent, or changes identity state, earns its own event name regardless of payload." },
    { id: "c4", title: "A visitor declines analytics consent", detail: "The answer was no.", rail: "neither", reason: "fires_nothing", rule: "A decline fires no analytics event. Reporting the no to the measurement system would spend the very consent just withheld. A consent manager may record the choice itself; the event stream stays silent." },
    { id: "c5", title: "A share-card click on a Lab exhibit", detail: "The visitor clicked LinkedIn on one exhibit's results card.", rail: "property", rule: "The exhibit is the instance, not the action. One share event, with exhibit_id and share_target as properties, counts every exhibit's shares in one place." },
    { id: "c6", title: "A scorecard dimension is completed", detail: "All four statements in one dimension of the site's scorecard are now scored.", rail: "name", rule: "This name is driven by a consumer, not a universal rule: an Amplitude checklist matches this event's exact dimension strings, so generalizing it would silently break that checklist. Inventory consumers before consolidating anything." },
    { id: "c7", title: "A question to the record twin finds no evidence", detail: "The twin answered a question by saying the record holds nothing on it.", rail: "property", rule: "Forward rule: an outcome of one object is a property, not a name. One resolution event, outcome carried as a property. Existing live names are not renamed; the rule binds new instrumentation." },
    { id: "c8", title: "A visitor starts a brand-new Lab exhibit", detail: "Next Saturday's exhibit needs its start measured, like the five before it.", rail: "property", rule: "New exhibits share one lifecycle: Exhibit Started, with the exhibit in exhibit_id. A bespoke start name per exhibit makes cross-exhibit comparison a list you have to remember to update." },
    { id: "c9", title: "A visitor's preferred language", detail: "Set once, true across sessions, describes the person rather than any single visit.", rail: "profile", rule: "A durable trait belongs on the profile as a user property. Hanging it on an event repeats it on every firing and still cannot answer 'which people prefer French' cleanly." },
    { id: "c10", title: "A plain navigation link is clicked", detail: "A footer link, a next-page link, a card on an index page.", rail: "property", rule: "Navigation clicks share one event, Link Clicked, with destination and link_label as properties. A new name per link is a name per instance." },
    { id: "c11", title: "A video is watched to the end", detail: "Playback reached 100 percent. Started, progress, and paused are its siblings.", rail: "name", rule: "A distinct terminal state with its own payload earns its name. Completion is an outcome a funnel ends on, not a variant of starting." },
    { id: "c12", title: "The timestamp and the session id", detail: "They arrive with every single event, whatever the event is.", rail: "neither", reason: "envelope", rule: "What rides on every event is the envelope, not a coat. Timestamps and session identity are carried by the instrumentation itself, identically everywhere, or cross-surface ordering falls apart." }
  ];
  var PAGE = "/coat-check/";
  var EXHIBIT_ID = "coat-check";
  var SHARE_URL = "https://douglascirillo.com/coat-check/?utm_source=lab-share&utm_medium=referral&utm_campaign=shipshow-coat-check-202612&utm_content=share-card";
  function bandFor(score) {
    if (score >= 11) return "Nothing lost, nothing bloated";
    if (score >= 9) return "A working coat check";
    if (score >= 6) return "Some coats on the floor";
    return "The rail collapsed";
  }
  function grade(answers) {
    var score = 0, detail = [];
    COATS.forEach(function (c) { var ok = answers[c.id] === c.rail; if (ok) score++; detail.push({ id: c.id, ok: ok, rail: c.rail }); });
    return { score: score, total: COATS.length, band: bandFor(score), detail: detail };
  }
  function shareLine(score) {
    return "I checked 12 coats in Coat Check, the Lab game of Name, Property, or Profile, and scored " + score + "/12: " + bandFor(score) + ". Two of them were not coats at all. Think you can hang all 12?";
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { COATS: COATS, bandFor: bandFor, grade: grade, shareLine: shareLine, SHARE_URL: SHARE_URL };
  }
  if (typeof document === "undefined") return;
  var started = false, stepped = false, completed = false;
  function track(name, extra) {
    try { if (window.amplitude && typeof window.amplitude.track === "function") { var p = { page: PAGE, exhibit_id: EXHIBIT_ID }; if (extra) for (var k in extra) p[k] = extra[k]; window.amplitude.track(name, p); } } catch (e) {}
  }
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;"); }
  var answers = {}, hung = 0;
  var list = document.getElementById("coat-list");
  COATS.forEach(function (c, i) {
    var div = document.createElement("div"); div.className = "ship-case"; div.id = "case-" + c.id;
    div.innerHTML = "<h3>Coat " + (i + 1) + ": " + esc(c.title) + "</h3><p>" + esc(c.detail) + "</p>" +
      '<p class="ship-actions">' +
      '<button type="button" data-rail="name">Event name</button>' +
      '<button type="button" data-rail="property">Event property</button>' +
      '<button type="button" data-rail="profile">Profile</button>' +
      '<button type="button" data-rail="neither">Neither</button></p>' +
      '<p class="ship-reveal" hidden></p>';
    list.appendChild(div);
    div.querySelectorAll("button[data-rail]").forEach(function (b) {
      b.addEventListener("click", function () {
        if (answers[c.id]) return;
        answers[c.id] = b.getAttribute("data-rail"); hung++;
        if (!started) { started = true; track("Exhibit Started"); }
        var ok = answers[c.id] === c.rail;
        var rev = div.querySelector(".ship-reveal"); rev.hidden = false;
        rev.textContent = (ok ? "Right rail. " : "Lost coat. It belonged on " + ({ name: "an event name", property: "an event property", profile: "the profile", neither: "neither rail" })[c.rail] + ". ") + c.rule;
        div.querySelectorAll("button[data-rail]").forEach(function (x) { x.disabled = true; });
        if (hung === COATS.length) finish();
      });
    });
  });
  function finish() {
    var g = grade(answers);
    if (!stepped) { stepped = true; track("Exhibit Step Completed", { step_name: "finale_viewed" }); }
    var fin = document.getElementById("finale"); if (fin) fin.hidden = false;
    var d = document.getElementById("debrief"); d.hidden = false;
    document.getElementById("score-line").textContent = "You scored " + g.score + "/12: " + g.band + ".";
    if (!completed) { completed = true; track("Exhibit Completed", { score: g.score, band: g.band }); }
    renderShare(g.score);
  }
  function renderShare(score) {
    var mount = document.getElementById("share-mount");
    var text = shareLine(score) + "\n" + SHARE_URL;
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
