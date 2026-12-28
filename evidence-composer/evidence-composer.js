/* Evidence Composer — a Lab exhibit.
 *
 * Selection only. The Composer fetches the public claim registry
 * (/record/registry.json, generated from the claim registry),
 * matches a visitor's question against the claims using the same
 * discipline as the MCP record server (stopwords, entity
 * scoping, keyword overlap), and renders the selected claims
 * verbatim with their scope, source, source type, and citation.
 * No claim is rewritten and no sentence about the record is
 * generated; the only prose is fixed orientation text. If
 * nothing matches, the record's fixed refusal is shown.
 *
 * An assembled view is reproducible: its address carries the
 * claim IDs (?claims=id,id,...), and opening that address
 * renders the same claims in the same order.
 *
 * Analytics: the shared Lab lifecycle only (Exhibit Started,
 * Exhibit Step Completed, Exhibit Completed, Exhibit Shared),
 * exhibit_id = evidence-composer, counts and enums only. The
 * question text is never a property and is never sent anywhere.
 */
(function () {
  "use strict";
  var PAGE = "/evidence-composer/";
  var EXHIBIT_ID = "evidence-composer";
  var REGISTRY_URL = "/record/registry.json";
  var REFUSAL = "I only know what Douglas has published here. " +
                "For anything else, reach him directly.";
  var MAX_CLAIMS = 6;

  var STOPWORDS = {
    "a": 1, "an": 1, "the": 1, "for": 1, "of": 1, "at": 1, "in": 1,
    "on": 1, "to": 1, "and": 1, "or": 1, "how": 1, "many": 1,
    "much": 1, "did": 1, "does": 1, "do": 1, "what": 1, "was": 1,
    "were": 1, "is": 1, "are": 1, "his": 1, "he": 1, "him": 1,
    "about": 1, "with": 1, "from": 1, "by": 1, "has": 1, "had": 1,
    "have": 1, "there": 1, "their": 1, "it": 1, "its": 1, "big": 1,
    "large": 1, "small": 1, "size": 1, "sized": 1
  };
  var ENTITIES = {
    "sothebys": ["sotheby's", "sothebys", "sotheby"],
    "lindblad": ["lindblad"],
    "apfm": ["a place for mom", "apfm"],
    "msg": ["madison square garden", "msg"],
    "gangverk": ["gangverk"],
    "ae": ["a+e", "a&e", "history.com"]
  };

  var started = false, completed = false, inspected = false;
  function track(name, extra) {
    try {
      if (window.amplitude &&
          typeof window.amplitude.track === "function") {
        var p = { page: PAGE, exhibit_id: EXHIBIT_ID };
        if (extra) for (var k in extra) p[k] = extra[k];
        window.amplitude.track(name, p);
      }
    } catch (e) {}
  }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;",
               '"': "&quot;", "'": "&#39;" }[ch];
    });
  }

  function tokens(text) {
    var raw = String(text).toLowerCase()
      .replace(/[^a-z0-9\s'-]/g, " ").split(/\s+/);
    var out = [];
    for (var i = 0; i < raw.length; i++) {
      var t = raw[i].replace(/^[-']+|[-']+$/g, "");
      if (t && !STOPWORDS[t]) out.push(t);
    }
    return out;
  }

  function detectEntity(qLower) {
    for (var key in ENTITIES) {
      var forms = ENTITIES[key];
      for (var i = 0; i < forms.length; i++) {
        if (qLower.indexOf(forms[i]) !== -1) return key;
      }
    }
    return null;
  }

  function entityOf(claim) {
    var id = claim.id;
    if (id.indexOf("sothebys-") === 0) return "sothebys";
    if (id.indexOf("lindblad-") === 0) return "lindblad";
    if (id.indexOf("apfm-") === 0) return "apfm";
    if (id.indexOf("msg-") === 0) return "msg";
    if (id.indexOf("gangverk-") === 0) return "gangverk";
    if (id.indexOf("ae-") === 0) return "ae";
    return null;
  }

  // Tokens too generic to carry a match on their own. A question
  // whose only overlap with the record is one of these gets the
  // refusal, not a loosely related claim (the salary gotcha:
  // "current" alone must not surface the current-role claim).
  var WEAK = {
    "current": 1, "role": 1, "work": 1, "worked": 1, "job": 1,
    "team": 1, "built": 1, "build": 1
  };

  function select(claims, question) {
    var qLower = question.toLowerCase();
    var qTokens = tokens(question);
    if (!qTokens.length) return [];
    var entity = detectEntity(qLower);
    var scored = [];
    for (var i = 0; i < claims.length; i++) {
      var c = claims[i];
      if (entity && entityOf(c) && entityOf(c) !== entity) continue;
      var hay = tokens(c.text + " " + c.id.replace(/-/g, " ") +
                       " " + (c.qualifiers || ""));
      var haySet = {};
      for (var j = 0; j < hay.length; j++) haySet[hay[j]] = 1;
      var score = 0, distinctive = 0;
      for (var k = 0; k < qTokens.length; k++) {
        if (haySet[qTokens[k]]) {
          score++;
          if (!WEAK[qTokens[k]]) distinctive++;
        }
      }
      // A named entity is itself evidence of relevance.
      if (entity && entityOf(c) === entity) score += 1;
      var serves = distinctive > 0 || (entity && score >= 2);
      if (score > 0 && serves) {
        scored.push({ claim: c, score: score, idx: i });
      }
    }
    scored.sort(function (a, b) {
      return (b.score - a.score) || (a.idx - b.idx);
    });
    return scored.slice(0, MAX_CLAIMS).map(function (s) {
      return s.claim;
    });
  }

  function cardHtml(c) {
    var def = c.definition
      ? "<dt>What the figure measures</dt><dd>" + esc(c.definition) +
        "</dd>"
      : "";
    return '<div class="ec-card">' +
      "<blockquote><p>" + esc(c.text) + "</p></blockquote>" +
      '<dl class="ec-meta">' +
      "<dt>Scope</dt><dd>" + esc(c.qualifiers || "") + "</dd>" +
      def +
      '<dt>Source</dt><dd><a href="' + esc(c.source_url) + '">' +
      esc(c.source_url) + "</a> (" + esc(c.source_type) + ")</dd>" +
      "<dt>Status</dt><dd>" + esc(c.status) + ", version " +
      c.version + ", recorded " + esc(c.capture_date || "") +
      "</dd>" +
      '<dt>Claim</dt><dd><a href="' + esc(c.permalink) + '">' +
      esc(c.id) + "</a></dd>" +
      "</dl>" +
      "<details class=\"ec-cite\"><summary>Cite as</summary><p><code>" +
      esc(c.cite_as) + "</code></p></details>" +
      "</div>";
  }

  var registry = null;
  var out = document.getElementById("ec-out");
  var shareMount = document.getElementById("ec-share");

  function compositionUrl(ids) {
    return "https://douglascirillo.com/evidence-composer/?claims=" +
      ids.join(",");
  }

  function renderShare(ids, count) {
    var url = compositionUrl(ids) +
      "&utm_source=lab-share&utm_medium=referral" +
      "&utm_campaign=lab-evidence-composer-202612" +
      "&utm_content=share-card";
    var text = "I asked Douglas Cirillo's published record a " +
      "question, and the Evidence Composer answered with " + count +
      " claim" + (count === 1 ? "" : "s") + ", each with its scope " +
      "and source attached. Nothing generated, nothing paraphrased." +
      "\n" + url;
    shareMount.innerHTML =
      '<div class="ship-share"><h3>Share this composition</h3>' +
      "<p>The text is yours. Edit it before you send it.</p>" +
      '<textarea id="ec-share-text" rows="5">' + esc(text) +
      "</textarea>" +
      '<p class="ship-actions">' +
      (navigator.share
        ? '<button type="button" id="ec-share-native">Share...</button>'
        : "") +
      '<button type="button" id="ec-share-linkedin">LinkedIn</button>' +
      '<button type="button" id="ec-share-x">X</button>' +
      '<button type="button" id="ec-share-copy">Copy text</button>' +
      "</p></div>";
    function fire(t) {
      track("Exhibit Shared", { share_target: t });
    }
    function st() {
      return document.getElementById("ec-share-text").value;
    }
    var n = document.getElementById("ec-share-native");
    if (n) n.addEventListener("click", function () {
      navigator.share({ text: st() }).then(function () {
        fire("native_share");
      }, function () {});
    });
    document.getElementById("ec-share-linkedin")
      .addEventListener("click", function () {
        fire("linkedin");
        window.open("https://www.linkedin.com/sharing/share-offsite/" +
          "?url=" + encodeURIComponent(url), "_blank", "noopener");
      });
    document.getElementById("ec-share-x")
      .addEventListener("click", function () {
        fire("x");
        window.open("https://twitter.com/intent/tweet?text=" +
          encodeURIComponent(st()), "_blank", "noopener");
      });
    document.getElementById("ec-share-copy")
      .addEventListener("click", function () {
        if (navigator.clipboard) {
          navigator.clipboard.writeText(st()).then(function () {
            fire("copy_link");
          }, function () {});
        }
      });
  }

  // ---- No dead ends (Douglas's standing site rule, applied to
  // the refusal state): a question the record cannot answer
  // still leaves the visitor somewhere to go. Adjacent claims
  // are selected by ID from the same registry; suggested
  // questions are questions only, and each one is test-run
  // through select() before it is offered, so the exhibit never
  // suggests a question it cannot answer.
  var ENTITY_LABELS = {
    "sothebys": "Sotheby's",
    "lindblad": "Lindblad Expeditions - National Geographic",
    "apfm": "A Place for Mom",
    "msg": "Madison Square Garden",
    "gangverk": "Gangverk",
    "ae": "A+E Networks and History.com"
  };
  var QUESTION_POOL = [
    "What were the results at Sotheby's?",
    "How did bookings change at Lindblad?",
    "What happened to digital ticket sales at Madison Square Garden?",
    "What is a CDP, in his framing?",
    "How did organic share change at A Place for Mom?",
    "What did he build at Gangverk?"
  ];

  function adjacentClaims(question) {
    var claims = registry.claims;
    var entity = question ? detectEntity(question.toLowerCase())
                          : null;
    var outList = [], i, c;
    if (entity) {
      for (i = 0; i < claims.length && outList.length < 3; i++) {
        if (entityOf(claims[i]) === entity) outList.push(claims[i]);
      }
      if (outList.length) return outList;
    }
    if (question) {
      var qTokens = tokens(question);
      var scored = [];
      for (i = 0; i < claims.length; i++) {
        c = claims[i];
        var hay = tokens(c.text + " " + c.id.replace(/-/g, " ") +
                         " " + (c.qualifiers || ""));
        var haySet = {};
        for (var j = 0; j < hay.length; j++) haySet[hay[j]] = 1;
        var score = 0;
        for (var k = 0; k < qTokens.length; k++) {
          if (haySet[qTokens[k]]) score++;
        }
        if (score > 0) scored.push({ claim: c, score: score, idx: i });
      }
      scored.sort(function (a, b) {
        return (b.score - a.score) || (a.idx - b.idx);
      });
      outList = scored.slice(0, 3).map(function (s) {
        return s.claim;
      });
      if (outList.length) return outList;
    }
    // No signal at all: open three doors into the record.
    var doors = ["sothebys", "lindblad", "msg"];
    for (var d = 0; d < doors.length; d++) {
      for (i = 0; i < claims.length; i++) {
        if (entityOf(claims[i]) === doors[d]) {
          outList.push(claims[i]);
          break;
        }
      }
    }
    return outList;
  }

  function suggestedQuestions(question) {
    var pool = [];
    var entity = question ? detectEntity(question.toLowerCase())
                          : null;
    if (entity && ENTITY_LABELS[entity]) {
      pool.push("What does the record say about " +
                ENTITY_LABELS[entity] + "?");
    }
    for (var i = 0; i < QUESTION_POOL.length; i++) {
      if (pool.indexOf(QUESTION_POOL[i]) === -1) {
        pool.push(QUESTION_POOL[i]);
      }
    }
    var ok = [];
    for (var j = 0; j < pool.length && ok.length < 3; j++) {
      if (select(registry.claims, pool[j]).length) ok.push(pool[j]);
    }
    return ok;
  }

  function refusalHtml(question) {
    var adjacent = adjacentClaims(question || "");
    var questions = suggestedQuestions(question || "");
    var html = '<p class="ec-refusal">' + esc(REFUSAL) + "</p>";
    if (adjacent.length) {
      html += '<p class="ec-orient">The record does cover nearby ' +
        "ground. The closest claims:</p>";
      for (var i = 0; i < adjacent.length; i++) {
        html += cardHtml(adjacent[i]);
      }
    }
    if (questions.length) {
      html += '<p class="ec-orient">Questions the record can ' +
        "answer:</p><p class=\"ec-chips\">";
      for (var q = 0; q < questions.length; q++) {
        html += '<button type="button" class="ec-suggest">' +
          esc(questions[q]) + "</button> ";
      }
      html += "</p>";
    }
    html += '<p class="ec-onward">Or keep moving: ' +
      '<a href="/lab/">the Lab index</a> has every exhibit, and ' +
      '<a href="https://www.linkedin.com/in/douglascirillo/">a ' +
      "conversation on LinkedIn</a> reaches Douglas directly.</p>";
    return html;
  }

  function wireSuggestions() {
    var btns = out.querySelectorAll(".ec-suggest");
    for (var i = 0; i < btns.length; i++) {
      btns[i].addEventListener("click", function () {
        document.getElementById("ec-q").value = this.textContent;
        render(select(registry.claims, this.textContent),
               this.textContent);
      });
    }
  }

  function render(selected, question) {
    if (!started) {
      started = true;
      track("Exhibit Started");
    }
    if (!selected.length) {
      out.innerHTML = refusalHtml(question);
      shareMount.innerHTML = "";
      wireSuggestions();
      if (!completed) {
        completed = true;
        track("Exhibit Completed",
              { claims_shown: 0, outcome: "refused" });
      }
      return;
    }
    var ids = selected.map(function (c) { return c.id; });
    var html = '<p class="ec-orient">Selected from the published ' +
      "record: " + selected.length + " claim" +
      (selected.length === 1 ? "" : "s") +
      " made the cut, in the order shown. The wording is the " +
      "published wording; nothing was rewritten.</p>";
    for (var i = 0; i < selected.length; i++) {
      html += cardHtml(selected[i]);
    }
    html += '<p class="ec-cut">Claims in this composition: ' +
      ids.map(function (id) { return esc(id); }).join(", ") +
      '.<br />Reproduce it: <a href="' +
      esc(compositionUrl(ids)) + '">' +
      esc(compositionUrl(ids)) + "</a></p>";
    out.innerHTML = html;
    var details = out.querySelectorAll("details.ec-cite");
    for (var d = 0; d < details.length; d++) {
      details[d].addEventListener("toggle", function () {
        if (!inspected) {
          inspected = true;
          track("Exhibit Step Completed",
                { step_name: "evidence_inspected" });
        }
      });
    }
    if (!completed) {
      completed = true;
      track("Exhibit Completed",
            { claims_shown: selected.length, outcome: "answered" });
    }
    renderShare(ids, selected.length);
  }

  function byIds(ids) {
    var map = {};
    for (var i = 0; i < registry.claims.length; i++) {
      map[registry.claims[i].id] = registry.claims[i];
    }
    var outList = [];
    for (var j = 0; j < ids.length; j++) {
      if (map[ids[j]]) outList.push(map[ids[j]]);
    }
    return outList;
  }

  function ready() {
    var params = new URLSearchParams(window.location.search);
    var idsParam = params.get("claims");
    if (idsParam) {
      var ids = idsParam.split(",").map(function (s) {
        return s.trim();
      }).filter(Boolean).slice(0, MAX_CLAIMS);
      var selected = byIds(ids);
      if (selected.length) {
        render(selected, "");
        return;
      }
      // A shared link whose claims no longer resolve lands on
      // the same no-dead-end state as an unanswerable question.
      out.innerHTML = refusalHtml("");
      wireSuggestions();
    }
    var form = document.getElementById("ec-form");
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var q = document.getElementById("ec-q").value.trim();
      if (!q) return;
      render(select(registry.claims, q), q);
    });
    var chips = document.querySelectorAll(".ec-chip");
    for (var i = 0; i < chips.length; i++) {
      chips[i].addEventListener("click", function () {
        document.getElementById("ec-q").value = this.textContent;
        render(select(registry.claims, this.textContent),
               this.textContent);
      });
    }
  }

  fetch(REGISTRY_URL, { credentials: "omit" })
    .then(function (r) { return r.json(); })
    .then(function (data) {
      registry = data;
      ready();
    })
    .catch(function () {
      out.innerHTML = '<p class="ec-refusal">' + esc(REFUSAL) +
        "</p>" +
        '<p class="ec-onward">Or keep moving: ' +
        '<a href="/lab/">the Lab index</a> has every exhibit, ' +
        'and <a href="https://www.linkedin.com/in/' +
        'douglascirillo/">a conversation on LinkedIn</a> reaches ' +
        "Douglas directly.</p>";
    });
})();
