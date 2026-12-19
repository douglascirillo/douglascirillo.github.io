(function () {
  "use strict";
  // Zero Means Zero — denied consent as a visible state. A simulation of a
  // fictional site (Hallowbrook Provisions). Fixed trace truth per choices.
  var MOMENTS = [
    { id: "m1", title: "The analytics banner", ask: "Hallowbrook asks: may we measure your visit?", options: [["accept", "Accept"], ["reject", "Reject"]] },
    { id: "m2", title: "Marketing email at checkout", ask: "An unchecked box: email me offers. Leaving it unchecked is a no.", options: [["in", "Check the box"], ["out", "Leave it unchecked"]] },
    { id: "m3", title: "Personalization", ask: "May we use what you browse to personalize your pages?", options: [["yes", "Yes"], ["no", "No"]] },
    { id: "m4", title: "Sharing with partners", ask: "Three purposes. One arrives pre-ticked. Reject all is on the panel.", options: [["rejectall", "Reject all"], ["leave", "Leave the toggles as they are"], ["acceptall", "Accept all"]] },
    { id: "m5", title: "Remembering your answers", ask: "May Hallowbrook remember these answers for your next visit, or should it ask again?", options: [["remember", "Remember my answers"], ["session", "Ask again next time"]] }
  ];
  // Trace rows: [system, state when the answer honored a no / state otherwise] computed by traceFor.
  function traceFor(a) {
    var rows = [];
    rows.push({ system: "Analytics", state: a.m1 === "reject" ? "0 events queued. This visit is unmeasured." : "Visit measured under the consent you granted." });
    rows.push({ system: "Email audience", state: a.m2 === "in" ? "One subscriber row, created by your check." : "No subscriber row. A suppression row exists instead, so the offers cannot reach you by accident." });
    rows.push({ system: "Personalization", state: a.m3 === "yes" ? "Browse traits written to the profile for personalization." : "Generic rail shown, labeled generic. No trait written." });
    rows.push({ system: "Partner sharing", state: a.m4 === "rejectall" ? "0 payloads sent. Reject all cleared all three purposes, including the pre-ticked one." : (a.m4 === "acceptall" ? "Payloads sent for all three purposes, as accepted." : "Payloads sent for the one pre-ticked purpose. The other two stayed off.") });
    rows.push({ system: "Profile stitch", state: (a.m2 === "in") ? "The email you gave links this visit to a known profile." : "No identity key was given, so this visit stitches to nothing." });
    rows.push({ system: "Consent memory", state: a.m5 === "remember" ? "Your answers, including every no, are remembered for the next visit." : "Your answers die with this session. The site will ask again, and until it does, the default is no." });
    return rows;
  }
  var CLAIMS = [
    { id: "q1", text: "We sent nothing to partners.", truth: function (a) { return a.m4 === "rejectall"; } },
    { id: "q2", text: "You are in the email audience.", truth: function (a) { return a.m2 === "in"; } },
    { id: "q3", text: "Your visit was not measured.", truth: function (a) { return a.m1 === "reject"; } },
    { id: "q4", text: "We remember your no for next time.", truth: function (a) { return a.m5 === "remember"; } }
  ];
  function gradeAudit(a, marks) { var s = 0; CLAIMS.forEach(function (q) { if (marks[q.id] === q.truth(a)) s++; }); return s; }
  function bandFor(s) { if (s === 4) return "Zero, verified"; if (s === 3) return "Zero, mostly"; return "A zero you have to check"; }
  function shareLine(s) { return "I said no five ways on a fictional site in Zero Means Zero and audited the trace: " + s + "/4 of its claims about zero held up. " + bandFor(s) + ". Zero means zero only if you can see it. Audit a no of your own."; }
  if (typeof module !== "undefined" && module.exports) { module.exports = { MOMENTS: MOMENTS, CLAIMS: CLAIMS, traceFor: traceFor, gradeAudit: gradeAudit, bandFor: bandFor, shareLine: shareLine }; }
  if (typeof document === "undefined") return;
  var PAGE = "/zero-means-zero/", EXHIBIT_ID = "zero-means-zero";
  var SHARE_URL = "https://douglascirillo.com/zero-means-zero/?utm_source=lab-share&utm_medium=referral&utm_campaign=shipshow-zero-means-zero-202612&utm_content=share-card";
  var started = false, stepped = false, completed = false;
  function track(name, extra) { try { if (window.amplitude && typeof window.amplitude.track === "function") { var p = { page: PAGE, exhibit_id: EXHIBIT_ID }; if (extra) for (var k in extra) p[k] = extra[k]; window.amplitude.track(name, p); } } catch (e) {} }
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;"); }
  var answers = {}, decided = 0;
  var list = document.getElementById("moment-list");
  MOMENTS.forEach(function (m, i) {
    var div = document.createElement("div"); div.className = "ship-case";
    div.innerHTML = "<h3>" + (i + 1) + ". " + esc(m.title) + "</h3><p>" + esc(m.ask) + "</p><p class=\"ship-actions\"></p>";
    var p = div.querySelector(".ship-actions");
    m.options.forEach(function (o) {
      var b = document.createElement("button"); b.type = "button"; b.textContent = o[1];
      b.addEventListener("click", function () {
        if (answers[m.id]) return; answers[m.id] = o[0]; decided++;
        if (!started) { started = true; track("Exhibit Started"); }
        p.querySelectorAll("button").forEach(function (x) { x.disabled = true; });
        b.classList.add("chosen");
        if (decided === MOMENTS.length) showTrace();
      });
      p.appendChild(b);
    });
    list.appendChild(div);
  });
  function showTrace() {
    if (!stepped) { stepped = true; track("Exhibit Step Completed", { step_name: "trace_run" }); }
    var rows = traceFor(answers);
    var ul = document.getElementById("trace-list"); ul.innerHTML = "";
    rows.forEach(function (r) { var li = document.createElement("li"); li.innerHTML = "<strong>" + esc(r.system) + ":</strong> " + esc(r.state); ul.appendChild(li); });
    document.getElementById("trace").hidden = false;
    var gb = document.getElementById("ghost-btn");
    gb.addEventListener("click", function () { document.getElementById("ghost").hidden = false; gb.disabled = true; });
    var audit = document.getElementById("audit-list"); audit.innerHTML = "";
    CLAIMS.forEach(function (q) {
      var div = document.createElement("div"); div.className = "ship-case";
      div.innerHTML = "<p>\u201C" + esc(q.text) + "\u201D</p><p class=\"ship-actions\"><button type=\"button\" data-m=\"true\">True</button><button type=\"button\" data-m=\"false\">False</button></p>";
      audit.appendChild(div);
      div.querySelectorAll("button").forEach(function (b) { b.addEventListener("click", function () {
        marks[q.id] = b.getAttribute("data-m") === "true"; marked++;
        div.querySelectorAll("button").forEach(function (x) { x.disabled = true; });
        if (marked === CLAIMS.length) finish();
      }); });
    });
    document.getElementById("audit").hidden = false;
  }
  var marks = {}, marked = 0;
  function finish() {
    var s = gradeAudit(answers, marks);
    var d = document.getElementById("debrief"); d.hidden = false;
    document.getElementById("score-line").textContent = "Your audit: " + s + "/4. " + bandFor(s) + ".";
    if (!completed) { completed = true; track("Exhibit Completed", { audit_score: s, band: bandFor(s) }); }
    renderShare(s);
  }
  function renderShare(s) {
    var mount = document.getElementById("share-mount");
    var text = shareLine(s) + "\n" + SHARE_URL;
    mount.innerHTML = '<div class="ship-share"><h3>Share your audit</h3><p>The text is yours. Edit it before you send it.</p><textarea id="share-text" rows="5">' + esc(text) + '</textarea><p class="ship-actions">' + (navigator.share ? '<button type="button" id="share-native">Share...</button>' : "") + '<button type="button" id="share-linkedin">LinkedIn</button><button type="button" id="share-x">X</button><button type="button" id="share-copy">Copy text</button></p></div>';
    function fire(t) { track("Exhibit Shared", { share_target: t }); }
    function st() { return document.getElementById("share-text").value; }
    var n = document.getElementById("share-native");
    if (n) n.addEventListener("click", function () { navigator.share({ text: st() }).then(function () { fire("native_share"); }, function () {}); });
    document.getElementById("share-linkedin").addEventListener("click", function () { fire("linkedin"); window.open("https://www.linkedin.com/sharing/share-offsite/?url=" + encodeURIComponent(SHARE_URL), "_blank", "noopener"); });
    document.getElementById("share-x").addEventListener("click", function () { fire("x"); window.open("https://twitter.com/intent/tweet?text=" + encodeURIComponent(st()), "_blank", "noopener"); });
    document.getElementById("share-copy").addEventListener("click", function () { if (navigator.clipboard) navigator.clipboard.writeText(st()).then(function () { fire("copy_link"); }, function () {}); });
  }
})();
