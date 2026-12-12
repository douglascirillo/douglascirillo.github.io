(function () {
  "use strict";

  var DATA = {"budget":9,"choices":[{"id":"keep","label":"Leave it as is","cost":0,"verb":"left it as is"},{"id":"document","label":"Write it down","cost":1,"verb":"wrote it down"},{"id":"handover","label":"Hand it over in person","cost":2,"verb":"handed it over in person"},{"id":"die","label":"Let it die","cost":0,"verb":"let it die"}],"elements":[{"id":"booking","name":"The booking engine","kind":"Vendor","core":true,"needs":"none","week":null,"blurb":"A hosted booking platform takes the reservations, the payments, and the waitlist. It has run for four years, and nobody has touched it in three.","state":"The company card pays the invoice. The office manager holds an admin login. This one runs itself.","kept":"Still running. It never needed you, and it still does not.","dark":"You switched off the booking engine before Friday. The site now takes bookings by telephone, and the phone is not enjoying it. The bookings the engine would have caught went to whoever answered, whenever they answered."},{"id":"fares","name":"The fares table","kind":"Pricing","core":true,"needs":"notes","week":3,"blurb":"Every fare on the site, edited by hand. Spring fares, fall fares, the group rate, the resident discount, and the unwritten rule about kids who look young.","state":"The logic lives in your head. The page only shows numbers.","kept":"The fare logic is written down now, quirks and all. Sam posts the spring fares from the note and gets every one right.","broke":"The spring fare change landed in week 3. Sam guessed at the resident discount, applied it to everyone, and spent week 4 issuing refunds and apologizing to the harbor board.","dark":"The fares page froze at last season's prices, and passengers noticed before Sam did. A booking site with dead fares is a brochure with a payment button."},{"id":"emails","name":"The confirmation emails","kind":"Automation","core":true,"needs":"notes","week":2,"blurb":"The messages that tell passengers where to stand and when to be there. They pull sailing times from the booking engine through a script you wrote in 2023.","state":"The script runs in the company account. Why it sends what it sends lives in your head.","kept":"The script is documented, triggers and exceptions both. When the timetable shifted in week 2, Sam changed the times in one place and the emails followed.","broke":"The timetable changed in week 2 and the emails kept sending the old departure times. Passengers arrived an hour late to a boat that had left on time. Sam found the script in week 5.","dark":"No confirmation emails at all. Passengers booked, paid, and heard nothing, so they called. All of them. The dock phone became the confirmation system."},{"id":"refunds","name":"Refunds and storm days","kind":"Judgment","core":true,"needs":"walkthrough","week":5,"blurb":"When weather cancels a sailing, somebody decides who gets money back, who gets rebooked, and who gets a call before the email.","state":"Six years of judgment calls, none of them written down. The regulars know your voice on the phone.","kept":"Sam watched you work a cancellation before it counted. When the storm came in week 5, the calls went in the right order and nobody felt handled.","limping":"Your note covers the rules and none of the judgment. Sam refunded by the book, in the wrong order, and the regulars got the email before the call. Correct, and colder than you would have done it.","broke":"The first storm hit in week 5. Sam improvised refunds one passenger at a time, in the order the complaints arrived. Two regulars have stopped booking, and the reviews have started using the word fairness.","dark":"You abolished the refund process before Friday. The first cancelled sailing produced thirteen different outcomes for thirteen passengers, decided by whoever picked up the phone."},{"id":"rota","name":"The charter inquiry rota","kind":"Practice","core":false,"needs":"walkthrough","week":1,"blurb":"Charter inquiries land in a shared inbox. The page promises an answer inside the hour, because that promise wins charters.","state":"The rota is you, plus a deckhand on Thursdays. Nobody wrote that down either.","kept":"Sam sat with you through a Thursday rush and now runs the rota like a person who has seen one. The one-hour promise holds.","limping":"The note says answer within the hour. It does not say who, or what to do when three arrive at once. Sam answers in about three hours, politely, and two charters went to the company up the coast.","broke":"The first inquiry arrived on Monday of week 1 and sat for six days. The one-hour promise on the page became the first promise the site broke after the handover.","dark":"The charter form is gone and the inquiries go with it. Charters were a third of the spring revenue. The inbox is very quiet now, which is one way to keep a promise."},{"id":"measurement","name":"The measurement setup","kind":"Measurement","core":false,"needs":"notes","week":6,"blurb":"The events that say whether booking works. Booking started, fare picked, payment made, confirmation seen.","state":"The definitions sit in a notebook in your desk drawer. The event names carry your habits in them.","kept":"The events are defined in writing now, names and meanings both. When Sam renames a button, the funnel survives the edit, and the numbers stay comparable to last season.","broke":"Sam renamed a button in week 2 and a funnel event died with it. Nobody knew until the week 6 review, when the funnel showed a cliff that never happened. The dashboard kept reporting and quietly stopped being true.","dark":"No measurement at all. The site still sells tickets, and nobody can say why, or whether it is selling fewer than it should."},{"id":"results","name":"The season results page","kind":"Claims","core":false,"needs":"notes","week":5,"blurb":"The page that says how the season went. Passengers carried, sailings run, the on-time record.","state":"You can rebuild every number on it from the raw bookings. Nobody else has ever tried.","kept":"The numbers have a recipe now. Sam rebuilt the page for the new season, and the harbor board checked the math and nodded, which is the highest praise that board gives.","broke":"The new season's numbers came due in week 5. Sam could not rebuild a single figure, so the page still shows last season, quietly pretending to be current. A claims page nobody can re-derive is a rumor with good typography.","dark":"The results page came down. The harbor board noticed at the next meeting and asked what the site was hiding. The answer was nothing, and the asking did the damage."},{"id":"tide","name":"The tide table feed","kind":"Integration","core":false,"needs":"notes","week":4,"blurb":"Tide times arrive from the harbor authority's feed, once an hour, against a key the authority issues to one named person.","state":"The key renews every spring, by email, to you. The date lives in your inbox and nowhere else.","kept":"The renewal is written down with the date circled. Sam renewed the key in week 4. Ten minutes, no drama.","broke":"The key lapsed in week 4, because the renewal email went to an inbox nobody reads anymore. The tide table froze at a Tuesday. Ferries and tides have a relationship, and the passengers noticed.","dark":"The tide table is gone from a ferry site. Passengers now check a printed board at the pier, which is charming, historical, and a demotion."},{"id":"webcam","name":"The harbor webcam","kind":"Content","core":false,"needs":"notes","week":3,"blurb":"A camera on the pier, pointed at the water. The most visited page on the site, by a wide and slightly embarrassing margin.","state":"The feed runs on a small server in the ticket office. Restarting it takes a trick you invented in 2022 and never wrote down.","kept":"The restart trick is written down, in order, with the embarrassing part included. The feed blipped in week 3 and Sam had it back before the comments noticed.","broke":"The ticket office moved furniture in week 3 and unplugged the little server. Nobody knew the restart trick, so the most visited page on the site showed a frozen harbor for a month. People wrote in about the stillness. Some were worried about the water.","dark":"You took the webcam down. Traffic fell by a third, and the regulars held a small, sincere grudge."},{"id":"board","name":"The monthly board report","kind":"Reporting","core":false,"needs":"notes","week":4,"blurb":"One page, every month, for the harbor board. Bookings, revenue, the funnel, the complaints, in that order.","state":"The numbers come from three places, assembled in a sequence only you know. The board has never missed a report.","kept":"The recipe is written down, sources and order both. The week 4 report arrived on time, and the board meeting was as dull as it should be.","broke":"The first report came due in week 4. Sam found two of the three sources and built the page from those. The board asked about the missing third, and the asking turned out to be the whole meeting.","dark":"No report. The board reads silence the way boards do, as a number they are not being shown. You will hear about this one at the dock, socially, forever."},{"id":"giftcards","name":"The gift card store","kind":"Vendor","core":false,"needs":"none","week":null,"blurb":"A plugin that sells gift cards in winter and redeems them at the dock in summer.","state":"It runs itself, and the vendor's support line answers faster than you ever did.","kept":"Still running. The plugin did not notice the handover, which is the nicest thing a plugin can say.","dark":"Gift cards are off. Last winter's cards still redeem, because the vendor handles that side, but the site sells no new ones. A small, steady winter income, gone by choice."},{"id":"search","name":"The site search","kind":"Vendor","core":false,"needs":"unsavable","week":2,"blurb":"A hosted search service powers the search box. It knows every sailing, fare, and page on the site.","state":"The account sits in your name, on your personal email, under a contract that does not transfer. When your access ends, the account closes with it. No choice below saves this search. The only question is whether its ending is a plan or a surprise.","surprise":"The account closed in week 2, on schedule, and it was still a surprise, because nobody had planned past it. Sam found out from a passenger. A replacement search was started in week 5 and is not done.","warned":"You wrote down that the search would die in week 2, and why. Sam started the replacement in week 1, and a smaller search, titles and timetables only, was live by week 4. The original is gone.","walked":"You spent two of your nine hours walking Sam through a search that was about to die. Sam started the replacement before the handover, and a smaller search, titles, timetables, and fares, was live by week 4.","planned":"You let it die on paper before it could die in production. Sam ordered the replacement in week 2, and a smaller search, titles and timetables only, was live by week 5."},{"id":"newsletter","name":"The Captain's Log","kind":"Content","core":false,"needs":"none","week":null,"dieCheap":true,"blurb":"A monthly email about the harbor. Eleven hundred subscribers, and open rates nobody has checked since 2024.","state":"It sends itself from a template. Nothing depends on it, and nothing would notice it leaving.","kept":"Still sending. Eleven hundred people get a monthly email about a harbor, and the site carries on.","dark":"The Captain's Log is closed. Nobody emailed to ask why."}]};
  var ELEMENTS = DATA.elements;
  var CHOICES = DATA.choices;
  var BUDGET = DATA.budget;
  var COMPLETE_AT = 11; // full-strength ceiling; see the build record

  var EL_BY_ID = {};
  ELEMENTS.forEach(function (e) { EL_BY_ID[e.id] = e; });
  var COST = {};
  var VERB = {};
  CHOICES.forEach(function (c) { COST[c.id] = c.cost; VERB[c.id] = c.verb; });

  function defaultPlan() {
    var plan = {};
    ELEMENTS.forEach(function (e) { plan[e.id] = "keep"; });
    return plan;
  }

  function planCost(plan) {
    var total = 0;
    ELEMENTS.forEach(function (e) { total += COST[plan[e.id]] || 0; });
    return total;
  }

  // The successor's six weeks, resolved per element from the choice
  // alone. Statuses: running (full strength), limping (works, at
  // half strength), rebuilt (the function is back, smaller), broke
  // (it failed on Sam's watch), dark (the visitor stopped it).
  function resolveOutcome(el, choice) {
    if (el.needs === "unsavable") {
      if (choice === "keep") {
        return { status: "broke", week: el.week, working: false, full: false, text: el.surprise };
      }
      if (choice === "document") {
        return { status: "rebuilt", week: 4, working: true, full: false, text: el.warned };
      }
      if (choice === "handover") {
        return { status: "rebuilt", week: 4, working: true, full: false, text: el.walked };
      }
      return { status: "rebuilt", week: 5, working: true, full: false, text: el.planned };
    }
    if (choice === "die") {
      return { status: "dark", week: null, working: false, full: false, text: el.dark };
    }
    if (el.needs === "none") {
      return { status: "running", week: null, working: true, full: true, text: el.kept };
    }
    if (el.needs === "notes") {
      if (choice === "keep") {
        return { status: "broke", week: el.week, working: false, full: false, text: el.broke };
      }
      return { status: "running", week: null, working: true, full: true, text: el.kept };
    }
    // walkthrough
    if (choice === "keep") {
      return { status: "broke", week: el.week, working: false, full: false, text: el.broke };
    }
    if (choice === "document") {
      return { status: "limping", week: null, working: true, full: false, text: el.limping };
    }
    return { status: "running", week: null, working: true, full: true, text: el.kept };
  }

  function runPlan(plan) {
    return ELEMENTS.map(function (e) {
      var r = resolveOutcome(e, plan[e.id]);
      r.element = e;
      r.choice = plan[e.id];
      return r;
    });
  }

  // A completed handover: every Core element running at full
  // strength and at least ten of thirteen there. The ceiling plan
  // that skips a Core element scores 11 and does not complete.
  function isComplete(results) {
    var coreOk = results.every(function (r) { return !r.element.core || r.full; });
    return coreOk && fullCount(results) >= 10;
  }
  function fullCount(results) {
    return results.filter(function (r) { return r.full; }).length;
  }
  function workingCount(results) {
    return results.filter(function (r) { return r.working; }).length;
  }
  function countStatus(results, status) {
    return results.filter(function (r) { return r.status === status; }).length;
  }

  // Hours spent writing down or walking through things that run
  // themselves. The search is excluded; its hours buy a head start
  // on the rebuild, which the debrief credits separately.
  function wastedHours(plan) {
    var total = 0;
    ELEMENTS.forEach(function (e) {
      if (e.needs === "none") total += COST[plan[e.id]] || 0;
    });
    return total;
  }

  if (typeof module !== "undefined" && module.exports) {
    module.exports = {
      ELEMENTS: ELEMENTS, CHOICES: CHOICES, BUDGET: BUDGET,
      COMPLETE_AT: COMPLETE_AT, COST: COST,
      defaultPlan: defaultPlan, planCost: planCost,
      resolveOutcome: resolveOutcome, runPlan: runPlan,
      fullCount: fullCount, workingCount: workingCount,
      countStatus: countStatus, wastedHours: wastedHours,
      isComplete: isComplete
    };
  }

  if (typeof document === "undefined") return;

  // DOM wiring
  var PAGE = "/the-handoff/";
  var started = false, decidedOnce = false, ranOnce = false, completedOnce = false;

  function track(name) {
    try {
      if (window.amplitude && typeof window.amplitude.track === "function") {
        window.amplitude.track(name, { page: PAGE });
      }
    } catch (e) {}
  }
  function markStarted() { if (!started) { started = true; track("Handoff Started"); } }
  function markDecided() {
    markStarted();
    if (!decidedOnce) { decidedOnce = true; track("Handoff Decision Made"); }
  }

  function $(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  var selects = {};

  function currentPlan() {
    var plan = {};
    ELEMENTS.forEach(function (e) { plan[e.id] = selects[e.id].value; });
    return plan;
  }

  function renderBudget() {
    var plan = currentPlan();
    var spent = planCost(plan);
    var left = BUDGET - spent;
    var line = $("budget-line");
    var runBtn = $("run-btn");
    if (left < 0) {
      line.textContent = "That plan spends " + spent + " hours. The week holds " + BUDGET +
        ". Something has to give before Sam can start.";
      runBtn.disabled = true;
    } else {
      line.textContent = "You have spent " + spent + " of the " + BUDGET +
        " hours, with " + left + " left. Unspent hours do not roll over.";
      runBtn.disabled = false;
    }
  }

  function markStale() {
    if (ranOnce) $("results-note").textContent = "The plan changed since the last run. Send Sam in again to grade the new one.";
  }

  function buildEditor() {
    var list = $("element-list");
    var html = "";
    ELEMENTS.forEach(function (e) {
      html += "<div class=\"handoff-element\">" +
        "<div class=\"handoff-element-head\">" +
        "<span class=\"handoff-element-name\">" + esc(e.name) + "</span>" +
        "<span class=\"handoff-tags\">" +
        "<span class=\"handoff-tag\">" + esc(e.kind) + "</span>" +
        (e.core ? "<span class=\"handoff-tag handoff-tag-core\">Core</span>" : "") +
        "</span></div>" +
        "<p class=\"handoff-blurb\">" + esc(e.blurb) + "</p>" +
        "<p class=\"handoff-state\">" + esc(e.state) + "</p>" +
        "<label class=\"handoff-choice-label\" for=\"sel-" + e.id + "\">Your call</label> " +
        "<select class=\"handoff-select\" id=\"sel-" + e.id + "\" data-element=\"" + e.id + "\">" +
        CHOICES.map(function (c) {
          return "<option value=\"" + c.id + "\"" + (c.id === "keep" ? " selected" : "") + ">" +
            esc(c.label) + (c.cost ? " (" + c.cost + (c.cost === 1 ? " hour" : " hours") + ")" : " (no hours)") +
            "</option>";
        }).join("") +
        "</select></div>";
    });
    list.innerHTML = html;
    ELEMENTS.forEach(function (e) {
      selects[e.id] = $("sel-" + e.id);
      selects[e.id].addEventListener("change", function () { markDecided(); renderBudget(); markStale(); });
    });
  }

  var BADGES = {
    running: "Still running",
    limping: "Limping",
    rebuilt: "Rebuilt, smaller",
    broke: "Broke",
    dark: "Went dark"
  };

  function renderResults(results, baseline) {
    var n = fullCount(results);
    $("score-line").textContent = "At the end of week six, " + n + " of " + results.length + " still run at full strength.";
    var limp = countStatus(results, "limping");
    var reb = countStatus(results, "rebuilt");
    var brk = countStatus(results, "broke");
    var drkCheap = results.filter(function (r) { return r.status === "dark" && r.element.dieCheap; }).length;
    var drkOther = countStatus(results, "dark") - drkCheap;
    var parts = [];
    if (limp) parts.push(limp + (limp === 1 ? " is" : " are") + " limping");
    if (reb) parts.push(reb + (reb === 1 ? " was" : " were") + " rebuilt smaller");
    if (brk) parts.push(brk + " broke");
    if (drkCheap) parts.push(drkCheap + (drkCheap === 1 ? " was" : " were") + " closed on purpose, nothing lost");
    if (drkOther) parts.push(drkOther + " went dark by your choice");
    $("tally-line").textContent = parts.length ?
      "Of the rest, " + parts.join(", ") + "." :
      "Nothing else to tally. Everything runs.";
    var html = "";
    results.forEach(function (r) {
      var badge = BADGES[r.status] + (r.status === "broke" && r.week ? ", week " + r.week : "");
      html += "<li class=\"handoff-result handoff-result-" + r.status + "\">" +
        "<p class=\"handoff-result-head\">" + esc(r.element.name) +
        " <span class=\"handoff-badge handoff-badge-" + r.status + "\">" + esc(badge) + "</span></p>" +
        "<p class=\"handoff-choice\">You " + esc(VERB[r.choice]) + ".</p>" +
        "<p class=\"handoff-explain\">" + esc(r.text) + "</p></li>";
    });
    $("results-list").innerHTML = html;
    $("results-note").textContent = "";
    renderDebrief(results, baseline);
    if (window.DCLabShare) {
      var coreShort = results.filter(function (r) { return r.element.core && !r.full; }).length;
      window.DCLabShare.render($("handoff-share"), "handoff", {
        full: fullCount(results), complete: isComplete(results), coreShort: coreShort
      });
    }
    $("handoff-results").hidden = false;
    $("handoff-debrief").hidden = false;
  }

  function renderDebrief(results, baseline) {
    var baseById = {};
    baseline.forEach(function (r) { baseById[r.element.id] = r; });
    var byId = {};
    results.forEach(function (r) { byId[r.element.id] = r; });
    var plan = currentPlan();
    var saved = results.filter(function (r) {
      return r.working && !baseById[r.element.id].working;
    });
    var lost = results.filter(function (r) {
      return !r.working && baseById[r.element.id].full;
    });
    var broken = results.filter(function (r) { return r.status === "broke"; });
    var died = results.filter(function (r) { return r.status === "dark"; });
    var spent = planCost(plan);
    var wasted = wastedHours(plan);
    var html = "";
    html += "<p>Left exactly as it stands, with nobody spending an hour, " + fullCount(baseline) +
      " of the " + baseline.length + " would still be running at the end of week six. Your plan got " +
      fullCount(results) + " running at full strength, and " + workingCount(results) +
      " working in some form.</p>";
    var coreShort = results.filter(function (r) { return r.element.core && !r.full; });
    if (fullCount(results) >= COMPLETE_AT) {
      html += "<p>Eleven is as high as the nine hours go" +
        (coreShort.length ? "." : ", and your plan got there.") + "</p>";
    }
    if (coreShort.length) {
      var cnames = coreShort.map(function (r) {
        return r.element.name.replace(/^The /, "the ");
      }).join(" and ");
      html += "<p>Worth naming on its own. " + esc(cnames.charAt(0).toUpperCase() + cnames.slice(1)) +
        " did not come through at full strength, and " + (coreShort.length > 1 ? "they are" : "it is") +
        " core. A strong total can hide a weak core, and the core is what passengers feel.</p>";
    }
    if (saved.length) {
      html += "<h3>What your hours saved</h3><ul class=\"handoff-debrief-list\">";
      saved.forEach(function (r) {
        var b = baseById[r.element.id];
        if (r.element.needs === "unsavable") {
          html += "<li>" + esc(r.element.name) + ". As inherited, its death in week 2 was a surprise. Your plan had a smaller search back by week " + r.week + ".</li>";
        } else {
          html += "<li>" + esc(r.element.name) + ". As inherited, this broke in week " + b.week + ". It is " +
            (r.status === "limping" ? "limping, and running beats broken." : "still running.") + "</li>";
        }
      });
      html += "</ul>";
    } else if (!lost.length) {
      html += "<p>Nothing saved yet. The plan above is no better than the one the site arrived with, and Sam can tell.</p>";
    }
    if (lost.length) {
      html += "<h3>Lost in the handover</h3><ul class=\"handoff-debrief-list\">";
      lost.forEach(function (r) {
        html += "<li>" + esc(r.element.name) + ". This one ran itself and would have kept running. You let it die.</li>";
      });
      html += "</ul>";
    }
    if (broken.length) {
      html += "<h3>What the six weeks broke anyway</h3><ul class=\"handoff-debrief-list\">";
      broken.forEach(function (r) {
        html += "<li>" + esc(r.element.name) + ", week " + r.week + ". " + esc(r.text) + "</li>";
      });
      html += "</ul>";
    } else {
      html += "<p>Nothing broke. Whatever else the six weeks did, they did not break anything on this list.</p>";
    }
    if (died.length) {
      var names = died.map(function (r) { return r.element.name; }).join(", ");
      html += "<p>You let " + died.length + (died.length === 1 ? " thing" : " things") + " die on purpose. " + esc(names) + ".";
      var cheap = died.filter(function (r) { return r.element.dieCheap; });
      var coreDied = died.filter(function (r) { return r.element.core; });
      if (cheap.length === died.length) {
        html += " The Captain\u2019s Log was closed on purpose, and nothing was lost in the closing.";
      } else if (coreDied.length) {
        var dnames = coreDied.map(function (r) { return r.element.name; }).join(" and ");
        html += " " + esc(dnames) + (coreDied.length > 1 ? " were" : " was") + " core, and the site felt it.";
      } else if (cheap.length) {
        html += " One of those deaths cost nothing at all. The Captain\u2019s Log was closed on purpose, and nothing was lost in the closing.";
      }
      html += "</p>";
    }
    html += "<p>You spent " + spent + " of the " + BUDGET + " hours.";
    if (wasted > 0) {
      html += " " + wasted + (wasted === 1 ? " hour of it" : " hours of it") +
        " went to things that run themselves.";
      if (plan.booking === "document" || plan.booking === "handover") {
        html += " The booking engine did not need a memoir.";
      }
    }
    if (spent < BUDGET) {
      html += " The rest went unspent, and unspent hours do not roll over.";
    }
    html += "</p>";
    var s = byId.search;
    if (s.choice === "keep") {
      html += "<p>About the search. It was never savable, and its card said so before you chose. Left as is, it still died in week 2. The only part ever yours to decide was whether the death came as a surprise, and it did.</p>";
    } else if (s.choice === "die") {
      html += "<p>About the search. It was the only element whose death was certain, and you were the only one who scheduled it. The replacement is smaller, and it arrived on time.</p>";
    } else {
      html += "<p>About the search. It died in week 2 exactly as its card promised. Your hours bought Sam a head start, and the smaller search that replaced it is the proof.</p>";
    }
    html += "<h3>From the real record</h3><p>We rebuilt expeditions.com at Lindblad Expeditions - National Geographic, and the rebuilt site was named a 2025 Webby Awards Honoree, Travel and Lifestyle. The <a href=\"/case-studies/lindblad-expeditions/\">case study</a> for that work states the idea this page plays with, in its own words. \u201CBuild the data foundation first, build with the people who will run it, and leave something that outlasts the handover.\u201D</p>";
    html += "<p>Spend the nine hours differently and the same six weeks go differently.</p>";
    $("debrief-body").innerHTML = html;
  }

  document.addEventListener("DOMContentLoaded", function () {
    if (!$("element-list")) return;
    buildEditor();
    renderBudget();
    var baseline = runPlan(defaultPlan());
    $("run-btn").addEventListener("click", function () {
      markStarted();
      if (!ranOnce) { ranOnce = true; track("Handoff Successor Run"); }
      var results = runPlan(currentPlan());
      renderResults(results, baseline);
      if (!completedOnce && isComplete(results)) {
        completedOnce = true;
        track("Handoff Completed");
      }
    });
    $("reset-btn").addEventListener("click", function () {
      ELEMENTS.forEach(function (e) { selects[e.id].value = "keep"; });
      markDecided();
      renderBudget();
      markStale();
    });
  });
})();
