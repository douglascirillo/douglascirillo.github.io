(function () {
  "use strict";

  var DATA = {"records":[{"id":"r1","person":"maya","channel":"Web store","name":"Maya Reyes","email":"maya.reyes@fastmail.example","device":"Maya's phone","loyalty":null,"zip":"19103","note":"Ordered a standing mixer and a set of mixing bowls."},{"id":"r2","person":"maya","channel":"App","name":"Maya Reyes","email":"maya.reyes@fastmail.example","device":"Maya's new phone","loyalty":"HP-4471","zip":"19103","note":"Joined the loyalty program from the app. Scans a digital card at the register."},{"id":"r3","person":"maya","channel":"Register","name":"Maya Reyes","email":null,"device":null,"loyalty":"HP-4471","zip":"19103","note":"Pays cash in the store and gives the loyalty number. Nothing else was ever captured."},{"id":"r4","person":"daniel","channel":"Web store","name":"Daniel Okafor","email":"daniel.o@postmail.example","device":"Daniel's phone","loyalty":null,"zip":"19104","note":"Orders online for pickup. Never joined the loyalty program on the web."},{"id":"r5","person":"daniel","channel":"App","name":"Daniel Okafor","email":null,"device":"Daniel's phone","loyalty":null,"zip":null,"note":"Browses in the app without signing in. The app knows the phone and nothing else."},{"id":"r6","person":"daniel","channel":"Register","name":"Daniel Okafor","email":"daniel.o@postmail.example","device":null,"loyalty":"HP-9021","zip":"19104","note":"Enrolled in loyalty at the register with his email. Pays by card, shops in person."},{"id":"r7","person":"priya","channel":"Web store","name":"Priya Nair","email":"priya.nair@fastmail.example","device":"Kitchen tablet","loyalty":null,"zip":"19103","note":"Orders the household groceries from the tablet that lives in the kitchen."},{"id":"r8","person":"arun","channel":"App","name":"Arun Nair","email":"arun.nair@postmail.example","device":"Kitchen tablet","loyalty":null,"zip":"19103","note":"Checks the weekly circular and clips coupons on the same kitchen tablet."},{"id":"r9","person":"briggs-sr","channel":"Register","name":"Walter Briggs","email":"w.briggs@oldmail.example","device":null,"loyalty":"HP-2210","zip":"19087","note":"Has shopped at the same store for thirty years. Pays by check."},{"id":"r10","person":"briggs-jr","channel":"Web store","name":"Walter Briggs","email":"walter.briggs@fastmail.example","device":"Walt's phone","loyalty":"HP-7854","zip":"19087","note":"Lives in the carriage house behind his father's place. Orders online, picks up in store."},{"id":"r11","person":"sofia","channel":"Web store","name":"Sofia Marino","email":"sofia.m@oldmail.example","device":"Sofia's phone","loyalty":null,"zip":"19107","note":"Her original account, opened years ago. The email provider shut down last spring."},{"id":"r12","person":"sofia","channel":"App","name":"Sofia Marino","email":"sofia.marino@newmail.example","device":"Sofia's phone","loyalty":"HP-6108","zip":"19107","note":"Started over in the app with a new email. Kept the phone. Enrolled in loyalty this time. Same apartment."},{"id":"r13","person":"june","channel":"Web store","name":"June Park","email":"june.park@fastmail.example","device":"June's phone","loyalty":"HP-3305","zip":"19106","note":"Orders online with the same email and loyalty number every time."},{"id":"r14","person":"june","channel":"Register","name":"June Park","email":"june.park@fastmail.example","device":null,"loyalty":"HP-3305","zip":"19106","note":"Shops in person on Saturdays and gives the same loyalty number at the register."}],"rules":[{"id":"email","label":"Email match","text":"Two records that share an email address are the same person.","default":true},{"id":"loyalty","label":"Loyalty match","text":"Two records that share a loyalty number are the same person.","default":true},{"id":"device","label":"Device match","text":"Two records that share a device are the same person.","default":true},{"id":"guard","label":"Shared-device check","text":"A device match never merges two records that carry different email addresses. A family tablet can sit in two people's records; if each record already carries a different email, the device alone will not join them.","default":false},{"id":"fuzzy","label":"Name and ZIP match","text":"Two records whose full names match and whose ZIP codes agree are the same person. The smart match, as most systems ship it.","default":true},{"id":"evidence","label":"Evidence needed","text":"How much agreement two records need before they merge. The name-and-ZIP match counts as one signal, not two.","default":"one","options":[["one","One matching signal is enough"],["two","Two signals must agree"]]},{"id":"activation","label":"Activation","text":"After profiles are built, every profile that spans more than one channel gets a welcome-back message at the first email address on the profile, in arrival order.","default":true}],"people":{"maya":"Maya Reyes","daniel":"Daniel Okafor","priya":"Priya Nair","arun":"Arun Nair","briggs-sr":"Walter Briggs Sr.","briggs-jr":"Walter Briggs Jr.","sofia":"Sofia Marino","june":"June Park"}};
  var RECORDS = DATA.records;
  var RULES_META = DATA.rules;
  var PEOPLE = DATA.people;
  var PAGE = "/merge-court/";
  var SHARE_URL = "https://douglascirillo.com/merge-court/?ref=share";

  var REC_BY_ID = {};
  RECORDS.forEach(function (r) { REC_BY_ID[r.id] = r; });
  var PERSON_ORDER = ["maya", "daniel", "priya", "arun", "briggs-sr", "briggs-jr", "sofia", "june"];

  function defaultRules() {
    var rules = {};
    RULES_META.forEach(function (m) { rules[m.id] = m.default; });
    return rules;
  }

  function normName(s) {
    return String(s).toLowerCase().replace(/\s+/g, " ").trim();
  }

  // The signals connecting two records under the rules. The
  // shared-device check voids the device signal when both records
  // carry email addresses and they differ; a voided signal counts
  // for nothing, including under two-signal evidence.
  function pairSignals(a, b, rules) {
    var sigs = [];
    if (rules.email && a.email && b.email && a.email === b.email) sigs.push("email");
    if (rules.loyalty && a.loyalty && b.loyalty && a.loyalty === b.loyalty) sigs.push("loyalty");
    if (rules.device && a.device && b.device && a.device === b.device) {
      if (!(rules.guard && a.email && b.email && a.email !== b.email)) sigs.push("device");
    }
    if (rules.fuzzy && a.zip && b.zip && a.zip === b.zip && normName(a.name) === normName(b.name)) sigs.push("fuzzy");
    return sigs;
  }

  // Profiles are connected components of the pairwise edge graph.
  function buildProfiles(rules) {
    var n = RECORDS.length;
    var parent = [];
    for (var i = 0; i < n; i++) parent.push(i);
    function find(x) { while (parent[x] !== x) { parent[x] = parent[parent[x]]; x = parent[x]; } return x; }
    var need = rules.evidence === "two" ? 2 : 1;
    for (var a = 0; a < n; a++) {
      for (var b = a + 1; b < n; b++) {
        if (pairSignals(RECORDS[a], RECORDS[b], rules).length >= need) {
          var ra = find(a), rb = find(b);
          if (ra !== rb) parent[ra] = rb;
        }
      }
    }
    var groups = {};
    var order = [];
    for (var k = 0; k < n; k++) {
      var root = find(k);
      if (!groups[root]) { groups[root] = []; order.push(root); }
      groups[root].push(RECORDS[k]);
    }
    return order.map(function (root) {
      var recs = groups[root];
      var people = [];
      var channels = [];
      recs.forEach(function (r) {
        if (people.indexOf(r.person) === -1) people.push(r.person);
        if (channels.indexOf(r.channel) === -1) channels.push(r.channel);
      });
      return { records: recs, people: people, channels: channels };
    });
  }

  function firstEmail(profile) {
    for (var i = 0; i < profile.records.length; i++) {
      if (profile.records[i].email) return profile.records[i];
    }
    return null;
  }

  // The score. Missed merges are counted per person. Activation
  // messages go to every profile spanning more than one channel;
  // a message is a wrong inbox only when its profile is fused.
  function scoreRun(profiles, rules) {
    var falseProfiles = profiles.filter(function (p) { return p.people.length > 1; });
    var splitPeople = PERSON_ORDER.filter(function (person) {
      var count = 0;
      profiles.forEach(function (p) { if (p.people.indexOf(person) !== -1) count++; });
      return count > 1;
    });
    var messages = [];
    if (rules.activation) {
      profiles.forEach(function (p) {
        if (p.channels.length > 1) {
          var holder = firstEmail(p);
          if (holder) messages.push({ profile: p, toRecord: holder, toPerson: holder.person });
        }
      });
    }
    var wrong = messages.filter(function (m) { return m.profile.people.length > 1; });
    var totalErrors = falseProfiles.length + splitPeople.length;
    return {
      profiles: profiles,
      falseProfiles: falseProfiles,
      falseMerges: falseProfiles.length,
      splitPeople: splitPeople,
      missedMerges: splitPeople.length,
      messages: messages,
      wrongInboxes: wrong.length,
      totalErrors: totalErrors,
      complete: totalErrors <= 1 && wrong.length === 0
    };
  }

  function runRules(rules) {
    var profiles = buildProfiles(rules);
    return scoreRun(profiles, rules);
  }

  function profilesOf(score, person) {
    return score.profiles.filter(function (p) { return p.people.indexOf(person) !== -1; });
  }
  function isSingleton(score, recordId) {
    return score.profiles.some(function (p) {
      return p.records.length === 1 && p.records[0].id === recordId;
    });
  }
  function peopleKey(profile) {
    return profile.people.slice().sort().join("|");
  }

  // Named cases, keyed to exact configurations. A case names a
  // cause only where the cast makes that cause the only possible
  // one; otherwise the text describes the state and the harm.
  function casesFor(score, rules) {
    var cases = [];
    score.falseProfiles.forEach(function (p) {
      var key = peopleKey(p);
      if (key === "arun|priya") {
        cases.push({
          name: "The Household Tablet",
          text: "Priya Nair and Arun Nair are two people who share a kitchen tablet. The device rule read the tablet as a person and built one profile out of both of them. Their orders, their coupons, and their preferences now sit in a single record that belongs to neither of them."
        });
      } else if (key === "briggs-jr|briggs-sr") {
        cases.push({
          name: "Junior, Senior",
          text: "Walter Briggs and his son Walter Briggs share a name and a ZIP code. The name-and-ZIP rule read them as one man holding two loyalty numbers. The father now holds his son's pickup orders, and the son holds thirty years of his father's shopping."
        });
      }
    });
    score.messages.forEach(function (m) {
      if (m.profile.people.length > 1) {
        var others = m.profile.people.filter(function (x) { return x !== m.toPerson; });
        cases.push({
          name: "The Wrong Inbox",
          text: "Activation sent the merged profile's welcome-back message to " + PEOPLE[m.toPerson] + ", at " + m.toRecord.email + ". The message was built from two people's activity, and the profile it answered also holds " + PEOPLE[others[0]] + "'s records."
        });
      }
    });
    PERSON_ORDER.forEach(function (person) {
      var mine = profilesOf(score, person);
      if (mine.length <= 1) return;
      var named = false;
      if (person === "maya" && mine.length === 3) {
        named = true;
        cases.push({
          name: "One Person, Three Profiles",
          text: "Maya Reyes is one person standing in three profiles. Her web record, her app record, and her register record share one signal apiece, and under these rules no pair of them made the cut. She gets three welcome offers and a loyalty balance in pieces."
        });
      } else if (person === "sofia") {
        named = true;
        cases.push({
          name: "Points in the Wrong Pocket",
          text: "Sofia Marino changed her email provider, kept her phone, and never moved. Under these rules her two records never met. Her loyalty points sit in the app profile. Her order history sits in the other one."
        });
      } else if (person === "daniel" && isSingleton(score, "r5")) {
        named = true;
        cases.push({
          name: "The Stranger in the App",
          text: "Daniel Okafor's app record stands alone. It holds his browsing and his phone, and no email, no loyalty number, and no ZIP. The store knows what he looked at and has no way to reach him, and his web profile has no idea the app activity is his."
        });
      }
      // A register record standing alone gets its own case,
      // whichever person it belongs to, unless a named case
      // already covers this person's split.
      if (!named) mine.forEach(function (p) {
        if (p.records.length === 1 && p.records[0].channel === "Register") {
          var r = p.records[0];
          var carries = [];
          if (r.email) carries.push("an email address");
          if (r.loyalty) carries.push("a loyalty number");
          if (r.zip) carries.push("a ZIP code");
          cases.push({
            name: "The Register Record",
            text: PEOPLE[person] + "'s register record stands alone. It carries " + carries.join(", ") + ", and under these rules none of it joined the record to the rest of " + (person === "maya" ? "her" : "his") + " profile."
          });
        }
      });
      var covered = cases.some(function (c) {
        return c.text.indexOf(PEOPLE[person]) !== -1;
      });
      if (!covered) {
        cases.push({
          name: PEOPLE[person] + ", in " + mine.length + " profiles",
          text: PEOPLE[person] + " stands in " + mine.length + " profiles. The rules kept the records apart, so the store knows this person in pieces and serves each piece as a stranger."
        });
      }
    });
    return cases;
  }

  // The verdict paragraph, branched on the run. The complete
  // branch is fenced to these fourteen records and these
  // switches, and names the rule this rulebook does not have.
  function verdictFor(score, rules) {
    var closing = " Change a rule and run the records again. Same eight people, different rulings.";
    if (score.complete) {
      var base = "One case wrong is the fewest these switches allow on these fourteen records.";
      var mid;
      if (score.falseMerges === 1 && peopleKey(score.falseProfiles[0]) === "briggs-jr|briggs-sr") {
        mid = " The match that keeps Sofia Marino in one profile is the same match that fuses the Briggses, so one of them has to give. A rule that refused to merge two different loyalty numbers would separate the Briggses, but it is not on this rulebook.";
      } else if (score.falseMerges === 1 && peopleKey(score.falseProfiles[0]) === "arun|priya") {
        mid = " The device rule that keeps Daniel Okafor in one profile is the same rule that fuses the Nairs on their shared tablet. The shared-device check would separate the Nairs, and switching it on moves the one wrong case to Sofia Marino's split rather than removing it. Under these rules the tablet is where the case gives.";
      } else if (score.splitPeople.indexOf("sofia") !== -1) {
        mid = " The match that keeps the Briggses apart is the same restraint that leaves Sofia Marino in two profiles, so one of them has to give. A rule that refused to merge two different loyalty numbers would separate the Briggses on its own, but it is not on this rulebook.";
      } else if (score.splitPeople.indexOf("daniel") !== -1) {
        mid = " The case that gives is Daniel Okafor's app record. It carries a device and nothing else, so an evidence bar above one signal leaves it standing alone, and a bar at one signal lets a shared tablet through unless the shared-device check catches it. Something has to give, and here it is the record with the least on it.";
      } else {
        mid = " The case that gives is the one named above, and every other setting this court tried gives at least as much away somewhere else.";
      }
      return base + mid + closing;
    }
    if (score.totalErrors === 1 && score.wrongInboxes > 0) {
      return "Your rules left one case wrong, which is the floor, and activation then mailed it. With activation off, these same rules would have completed." + closing;
    }
    if (score.falseMerges > 0) {
      var labels = [];
      score.falseProfiles.forEach(function (p) {
        var key = peopleKey(p);
        if (key === "arun|priya" && labels.indexOf("a shared device") === -1) labels.push("a shared device");
        if (key === "briggs-jr|briggs-sr" && labels.indexOf("a shared name and ZIP") === -1) labels.push("a shared name and ZIP");
      });
      var text = "The rules did what they were told. Every fusion above traces to a signal the rulebook trusted on its own: " + labels.join(", and ") + ".";
      if (score.missedMerges > 0) text += " The splits cost the same way in the other direction, one person known as more than one customer.";
      if (score.wrongInboxes > 0) text += " Activation then mailed the mistake to " + score.wrongInboxes + (score.wrongInboxes === 1 ? " wrong inbox." : " wrong inboxes.");
      return text + closing;
    }
    return "Nobody got fused and nobody got the wrong message, and the court still finds against the rules. Caution has a cost side: every split above is a person the store now knows as more than one customer." + closing;
  }

  function plural(n, one, many) { return n + " " + (n === 1 ? one : many); }

  // The share line, generated from the actual run, in the
  // visitor's first person. The fiction is carried in every
  // branch, and the activation state is stated, never implied.
  function shareLine(score, rules) {
    var opener = "I ruled in Merge Court, a game about merging a fictional retailer's customer records. ";
    var cast = "Fourteen records, eight made-up customers";
    if (score.complete) {
      if (rules.activation) {
        return opener + cast + ", and my rules left one case wrong, the fewest these switches allow, with nothing sent to the wrong inbox. Your turn.";
      }
      return opener + cast + ", and my rules left one case wrong, the fewest these switches allow. Activation was off, so nothing went out at all. Your turn.";
    }
    if (score.wrongInboxes > 0) {
      var fused = plural(score.falseMerges, "pair", "pairs") + " of different people fused into single profiles";
      var split = plural(score.missedMerges, "person", "people") + " split across duplicates";
      var parts = [];
      if (score.falseMerges > 0) parts.push(fused);
      if (score.missedMerges > 0) parts.push(split);
      return "I ruled in Merge Court, a game about merging a fictional retailer's customer records, and I sent " + plural(score.wrongInboxes, "message", "messages") + " to the wrong inbox. My rules left " + parts.join(" and ") + ". " + cast + ", and the rules did exactly what I told them to. Your turn.";
    }
    if (score.falseMerges > 0) {
      var f2 = plural(score.falseMerges, "pair", "pairs") + " of different people fused into single profiles";
      var s2 = plural(score.missedMerges, "person", "people") + " split across duplicates";
      var parts2 = [f2];
      if (score.missedMerges > 0) parts2.push(s2);
      return opener + "My rules left " + parts2.join(" and ") + ". Activation was off, so at least nothing went out. " + cast + ". Your turn.";
    }
    return opener + "I split " + plural(score.missedMerges, "person", "people") + " into duplicate profiles. Nobody got fused and nobody got the wrong message. My rules were too careful to merge anything risky, including records that belonged together. Your turn.";
  }

  if (typeof module !== "undefined" && module.exports) {
    module.exports = {
      RECORDS: RECORDS, RULES_META: RULES_META, PEOPLE: PEOPLE,
      defaultRules: defaultRules, pairSignals: pairSignals,
      buildProfiles: buildProfiles, scoreRun: scoreRun,
      runRules: runRules, casesFor: casesFor, verdictFor: verdictFor,
      shareLine: shareLine, SHARE_URL: SHARE_URL
    };
  }

  if (typeof document === "undefined") return;

  var PAGE_NAME = "Merge Court";
  var started = false, ruledOnce = false, ranOnce = false, completedOnce = false, sharedOnce = false;

  function track(name, extra) {
    try {
      if (window.amplitude && typeof window.amplitude.track === "function") {
        var props = { page: PAGE };
        if (extra) { for (var k in extra) props[k] = extra[k]; }
        window.amplitude.track(name, props);
      }
    } catch (e) {}
  }
  function markStarted() { if (!started) { started = true; track("Court Started"); } }
  function markRuled() {
    markStarted();
    if (!ruledOnce) { ruledOnce = true; track("Court Rule Changed"); }
  }

  function $(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  var inputs = {};

  function currentRules() {
    var rules = {};
    RULES_META.forEach(function (m) {
      if (m.options) {
        rules[m.id] = inputs[m.id].value;
      } else {
        rules[m.id] = inputs[m.id].checked;
      }
    });
    return rules;
  }

  function buildRecords() {
    var html = "";
    RECORDS.forEach(function (r) {
      html += '<article class="court-record"><div class="court-record-head"><span class="court-record-name">' + esc(r.name) + '</span><span class="court-tag">' + esc(r.channel) + "</span></div>";
      html += '<dl class="court-signals">';
      html += "<div><dt>Email</dt><dd>" + (r.email ? esc(r.email) : "none on file") + "</dd></div>";
      html += "<div><dt>Device</dt><dd>" + (r.device ? esc(r.device) : "none on file") + "</dd></div>";
      html += "<div><dt>Loyalty</dt><dd>" + (r.loyalty ? esc(r.loyalty) : "none on file") + "</dd></div>";
      html += "<div><dt>ZIP</dt><dd>" + (r.zip ? esc(r.zip) : "none on file") + "</dd></div>";
      html += "</dl>";
      html += '<p class="court-record-note">' + esc(r.note) + "</p></article>";
    });
    $("record-list").innerHTML = html;
  }

  function buildEditor() {
    var html = "";
    RULES_META.forEach(function (m) {
      html += '<div class="court-rule"><div class="court-rule-main">';
      if (m.options) {
        html += '<label class="court-rule-label" for="rule-' + m.id + '">' + esc(m.label) + "</label>";
        html += '<select class="court-select" id="rule-' + m.id + '">';
        m.options.forEach(function (o) {
          html += '<option value="' + o[0] + '"' + (o[0] === m.default ? " selected" : "") + ">" + esc(o[1]) + "</option>";
        });
        html += "</select>";
      } else {
        html += '<label class="court-rule-label"><input type="checkbox" id="rule-' + m.id + '"' + (m.default ? " checked" : "") + "> " + esc(m.label) + "</label>";
      }
      html += '<p class="court-rule-text">' + esc(m.text) + "</p></div></div>";
    });
    $("rule-list").innerHTML = html;
    RULES_META.forEach(function (m) {
      inputs[m.id] = $("rule-" + m.id);
      inputs[m.id].addEventListener("change", function () {
        markRuled();
        markStale();
      });
    });
  }

  function markStale() {
    if (!ranOnce) return;
    var note = $("stale-note");
    if (note) note.hidden = false;
    var mount = $("share-mount");
    if (mount) mount.innerHTML = "";
  }

  function signalList(r) {
    var parts = [];
    parts.push("email " + (r.email || "none"));
    parts.push("device " + (r.device || "none"));
    parts.push("loyalty " + (r.loyalty || "none"));
    return parts.join(", ");
  }

  function renderResults(score, rules) {
    var stale = $("stale-note");
    if (stale) stale.hidden = true;
    $("court-results").hidden = false;
    $("court-debrief").hidden = false;
    $("score-line").textContent =
      "Your rules built " + score.profiles.length + " profiles from fourteen records. " +
      score.falseMerges + (score.falseMerges === 1 ? " false merge, " : " false merges, ") +
      score.missedMerges + (score.missedMerges === 1 ? " person split, " : " people split, ") +
      score.wrongInboxes + (score.wrongInboxes === 1 ? " message" : " messages") + " to the wrong inbox.";
    var html = "";
    score.profiles.forEach(function (p, idx) {
      var fused = p.people.length > 1;
      html += '<li class="court-profile' + (fused ? " court-profile-fused" : "") + '">';
      html += '<p class="court-profile-head">Profile ' + (idx + 1) + ": " + p.records.length + (p.records.length === 1 ? " record" : " records");
      if (fused) {
        html += '<span class="court-badge court-badge-fused">False merge</span>';
        html += '</p><p class="court-truth">Two people: ' + p.people.map(function (x) { return PEOPLE[x]; }).join(" and ") + "</p>";
      } else {
        html += '</p><p class="court-truth">One person: ' + PEOPLE[p.people[0]] + "</p>";
      }
      html += '<ul class="court-profile-records">';
      p.records.forEach(function (r) {
        html += "<li>" + esc(r.channel) + " record, " + esc(r.name) + " (" + esc(signalList(r)) + ")</li>";
      });
      html += "</ul>";
      if (rules.activation && p.channels.length > 1) {
        var holder = null;
        for (var i = 0; i < p.records.length; i++) { if (p.records[i].email) { holder = p.records[i]; break; } }
        if (holder) {
          html += '<p class="court-message">Welcome-back message sent to ' + esc(holder.email) + (fused ? ". That inbox belongs to one of the two people in this profile." : ".") + "</p>";
        }
      }
      html += "</li>";
    });
    $("results-list").innerHTML = html;
    var cases = casesFor(score, rules);
    var chtml = "";
    if (cases.length === 0) {
      chtml = "<p>No cases. Every profile your rules built is one person, whole.</p>";
    } else {
      cases.forEach(function (c) {
        chtml += '<div class="court-case"><h3>' + esc(c.name) + "</h3><p>" + esc(c.text) + "</p></div>";
      });
    }
    $("case-list").innerHTML = chtml;
    $("verdict-body").innerHTML = "<p>" + esc(verdictFor(score, rules)) + "</p>";
    renderShare(score, rules);
  }

  function renderShare(score, rules) {
    var mount = $("share-mount");
    if (!mount) return;
    var text = shareLine(score, rules) + "\n" + SHARE_URL;
    var html = '<div class="court-share"><h3>Share your rulings</h3>' +
      '<p class="court-share-hint">The text is yours. Edit it before you send it.</p>' +
      '<textarea id="share-text" rows="5">' + esc(text) + "</textarea>" +
      '<p class="court-share-actions">' +
      (typeof navigator !== "undefined" && navigator.share ? '<button type="button" class="btn" id="share-native">Share...</button>' : "") +
      '<button type="button" class="btn btn-ghost" id="share-linkedin">LinkedIn</button>' +
      '<button type="button" class="btn btn-ghost" id="share-x">X</button>' +
      '<button type="button" class="btn btn-ghost" id="share-copy">Copy text</button>' +
      "</p></div>";
    mount.innerHTML = html;
    function shareText() { return $("share-text").value; }
    function fire(target) {
      if (!sharedOnce) { sharedOnce = true; }
      track("Court Shared", { share_target: target });
    }
    var native = $("share-native");
    if (native) {
      native.addEventListener("click", function () {
        navigator.share({ text: shareText() }).then(function () { fire("native_share"); }, function () {});
      });
    }
    $("share-linkedin").addEventListener("click", function () {
      fire("linkedin");
      window.open("https://www.linkedin.com/sharing/share-offsite/?url=" + encodeURIComponent(SHARE_URL), "_blank", "noopener");
    });
    $("share-x").addEventListener("click", function () {
      fire("x");
      var t = shareText().replace("\n" + SHARE_URL, "");
      window.open("https://twitter.com/intent/tweet?url=" + encodeURIComponent(SHARE_URL) + "&text=" + encodeURIComponent(t), "_blank", "noopener");
    });
    $("share-copy").addEventListener("click", function () {
      var btn = $("share-copy");
      function done() {
        fire("copy_link");
        btn.textContent = "Copied";
        setTimeout(function () { btn.textContent = "Copy text"; }, 2000);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareText()).then(done, function () {});
      }
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    if (!$("record-list")) return;
    buildRecords();
    buildEditor();
    $("run-btn").addEventListener("click", function () {
      markStarted();
      if (!ranOnce) { ranOnce = true; track("Court Session Run"); }
      var rules = currentRules();
      var score = runRules(rules);
      renderResults(score, rules);
      if (!completedOnce && score.complete) {
        completedOnce = true;
        track("Court Completed");
      }
    });
    $("reset-btn").addEventListener("click", function () {
      var d = defaultRules();
      RULES_META.forEach(function (m) {
        if (m.options) inputs[m.id].value = d[m.id];
        else inputs[m.id].checked = d[m.id];
      });
      markRuled();
      markStale();
    });
  });
})();
