(function () {
  "use strict";

  // Lab results share cards (Dec 12, 2026). One shared module for
  // the scored Lab exhibits: each exhibit calls DCLabShare.render
  // at its results moment with plain summary data, and the card
  // composes the visitor's share text in the visitor's browser.
  // Nothing leaves the browser to compose the text. Measurement
  // fires one event per exhibit through the standard consent
  // gate (the guarded window.amplitude.track pattern), carrying
  // page and share_target only, never the result text.

  var SITES = {
    handoff: {
      url: "https://douglascirillo.com/the-handoff/?ref=share",
      page: "/the-handoff/",
      event: "Handoff Shared",
      heading: "Share your handover"
    },
    clinic: {
      url: "https://douglascirillo.com/taxonomy-clinic/?ref=share",
      page: "/taxonomy-clinic/",
      event: "Clinic Shared",
      heading: "Share your rebuild"
    },
    scorecard: {
      url: "https://douglascirillo.com/scorecard/?ref=share",
      page: "/scorecard/",
      event: "Scorecard Shared",
      heading: "Share your score"
    },
    plug: {
      url: "https://douglascirillo.com/pull-the-plug/?ref=share",
      page: "/pull-the-plug/",
      event: "Plug Shared",
      heading: "Share your outage"
    }
  };

  // Line builders. Each takes plain summary data from one real
  // run and returns the visitor's first-person result line. Every
  // line must stay true for the exact run that generated it.

  function handoffLine(d) {
    var tail = " The site search died in week 2 no matter what I did. Your turn.";
    if (d.complete) {
      return "I handed a fictional ferry booking site to my successor, and " + d.full +
        " of 13 things were running at full strength six weeks later." + tail;
    }
    if (d.coreShort > 0) {
      return "I handed a fictional ferry booking site to my successor. Six weeks later, " + d.full +
        " of 13 things were running at full strength and " + d.coreShort +
        " of the 4 core elements came up short." + tail;
    }
    return "I handed a fictional ferry booking site to my successor, and " + d.full +
      " of 13 things were running at full strength six weeks later. Every core element made it." + tail;
  }

  function clinicLine(d) {
    if (!d.changed) {
      return "I ran thirteen shoppers through a fictional store's catalog, exactly as it shipped. They found " +
        d.found + " of 13. One record was never filed, and no structure can fix that. Your turn.";
    }
    if (d.found >= 12) {
      return "I rebuilt a fictional store's catalog and ran thirteen shoppers through it. They found " +
        d.found + " of 13, which is everything structure can earn. The thirteenth needed a record nobody ever filed. Your turn.";
    }
    return "I rebuilt a fictional store's catalog and ran thirteen shoppers through it. They found " +
      d.found + " of 13. One record was never filed, and no structure can fix that. See if yours does better.";
  }

  function scorecardLine(d) {
    return "I scored my digital experience function on what I could prove to a skeptic. " +
      d.total + " of 40, which puts me in the \u201C" + d.band + "\u201D band. Score yours the same hard way.";
  }

  function plugLine(d) {
    var head = "I pulled the plug on a fictional museum's search provider";
    var cta = " Try it before your provider does it for you.";
    if (d.route === "reveal") {
      return head + ", then used the button that shows where the standing regulator clock was. " +
        "The fallback only matches titles exactly as typed." + cta;
    }
    var peek = d.peeked ? " I peeked at the show-me answer first." : "";
    if (d.route === "browse") {
      return head + " and found a standing regulator clock in the browse index. " +
        (d.peeked ? "The fallback only matches titles exactly as typed."
                  : "The fallback that replaced it only matches titles exactly as typed.") + peek + cta;
    }
    return head + " and found a standing regulator clock with the fallback that replaced it. " +
      "Exact titles only." + peek + cta;
  }

  var LINES = {
    handoff: handoffLine,
    clinic: clinicLine,
    scorecard: scorecardLine,
    plug: plugLine
  };

  function track(event, page, target) {
    try {
      if (window.amplitude && typeof window.amplitude.track === "function") {
        window.amplitude.track(event, { page: page, share_target: target });
      }
    } catch (e) {}
  }

  function copyText(text, done) {
    function fallback() {
      try {
        var ta = document.createElement("textarea");
        ta.value = text;
        ta.setAttribute("readonly", "");
        ta.style.position = "absolute";
        ta.style.left = "-9999px";
        document.body.appendChild(ta);
        ta.select();
        var ok = document.execCommand("copy");
        document.body.removeChild(ta);
        done(!!ok);
      } catch (e) { done(false); }
    }
    if (typeof navigator !== "undefined" && navigator.clipboard &&
        typeof navigator.clipboard.writeText === "function") {
      navigator.clipboard.writeText(text).then(function () { done(true); }, fallback);
    } else {
      fallback();
    }
  }

  var CSS = [
    ".lab-share{border:1px solid var(--line,#e6e3db);border-radius:12px;padding:14px 16px;background:var(--surface,#ffffff);margin-top:18px}",
    ".lab-share-h{margin:0 0 4px;font-size:1.05rem}",
    ".lab-share-hint{margin:0 0 10px;color:var(--muted,#676b6f);font-size:.92rem}",
    ".lab-share-text{width:100%;box-sizing:border-box;font:inherit;font-size:.95rem;color:var(--ink,#1c1e20);background:var(--bg,#fcfcf9);border:1px solid var(--line,#e6e3db);border-radius:8px;padding:9px 11px;resize:vertical}",
    ".lab-share-actions{display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin:10px 0 0}",
    ".lab-share-actions a,.lab-share-actions button{font:inherit;font-size:.92rem;color:var(--ink,#1c1e20);background:var(--surface,#ffffff);border:1px solid var(--line-strong,#d8d3c6);border-radius:8px;padding:6px 12px;text-decoration:none;cursor:pointer}",
    ".lab-share-note{margin:8px 0 0;color:var(--muted,#676b6f);font-size:.88rem}",
    ".lab-share-status{color:var(--muted,#676b6f);font-size:.9rem}"
  ].join("\n");

  var styleDone = false;
  function ensureStyle() {
    if (styleDone || typeof document === "undefined") return;
    styleDone = true;
    var s = document.createElement("style");
    s.setAttribute("data-lab-share", "");
    s.textContent = CSS;
    document.head.appendChild(s);
  }

  var uid = 0;

  function render(mount, key, data) {
    if (!mount || typeof document === "undefined") return;
    var site = SITES[key];
    var builder = LINES[key];
    if (!site || !builder) return;
    var full = builder(data) + " " + site.url;
    // Re-render only when the generated text actually changes, so
    // a re-run that lands on the same line never wipes an edit.
    if (mount.getAttribute("data-lab-share-text") === full) return;
    mount.setAttribute("data-lab-share-text", full);
    ensureStyle();
    uid += 1;
    var textId = "lab-share-text-" + uid;

    var card = document.createElement("div");
    card.className = "lab-share";

    var h = document.createElement("h3");
    h.className = "lab-share-h";
    h.textContent = site.heading;
    card.appendChild(h);

    var hint = document.createElement("p");
    hint.className = "lab-share-hint";
    hint.textContent = "The text is yours. Edit it before you send it.";
    card.appendChild(hint);

    var label = document.createElement("label");
    label.className = "visually-hidden";
    label.setAttribute("for", textId);
    label.textContent = "Your share text";
    card.appendChild(label);

    var ta = document.createElement("textarea");
    ta.className = "lab-share-text";
    ta.id = textId;
    ta.rows = 4;
    ta.value = full;
    card.appendChild(ta);

    var actions = document.createElement("p");
    actions.className = "lab-share-actions";

    var nativeBtn = document.createElement("button");
    nativeBtn.type = "button";
    nativeBtn.textContent = "Share\u2026";
    nativeBtn.hidden = true;
    actions.appendChild(nativeBtn);

    var li = document.createElement("a");
    li.href = "https://www.linkedin.com/sharing/share-offsite/?url=" + encodeURIComponent(site.url);
    li.target = "_blank";
    li.rel = "noopener";
    li.textContent = "LinkedIn";
    li.setAttribute("aria-label", "Share on LinkedIn");
    actions.appendChild(li);

    var xa = document.createElement("a");
    xa.href = "https://twitter.com/intent/tweet?url=" + encodeURIComponent(site.url);
    xa.target = "_blank";
    xa.rel = "noopener";
    xa.textContent = "X";
    xa.setAttribute("aria-label", "Share on X");
    actions.appendChild(xa);

    var copyBtn = document.createElement("button");
    copyBtn.type = "button";
    copyBtn.textContent = "Copy text";
    actions.appendChild(copyBtn);

    var status = document.createElement("span");
    status.className = "lab-share-status";
    status.setAttribute("aria-live", "polite");
    actions.appendChild(status);

    card.appendChild(actions);

    var note = document.createElement("p");
    note.className = "lab-share-note";
    note.textContent = "LinkedIn only takes the link, so copy the text and paste it in.";
    card.appendChild(note);

    mount.innerHTML = "";
    mount.appendChild(card);

    li.addEventListener("click", function () {
      track(site.event, site.page, "linkedin");
    });

    xa.addEventListener("click", function () {
      // Read the text at click time so edits are honored. When the
      // text still ends with the exhibit URL, send the URL as the
      // intent's url param instead of duplicating it in the text.
      var value = ta.value;
      var href;
      if (value.slice(-site.url.length) === site.url) {
        var text = value.slice(0, value.length - site.url.length).replace(/\s+$/, "");
        href = "https://twitter.com/intent/tweet?url=" + encodeURIComponent(site.url) +
          "&text=" + encodeURIComponent(text);
      } else {
        href = "https://twitter.com/intent/tweet?text=" + encodeURIComponent(value);
      }
      xa.href = href;
      track(site.event, site.page, "x");
    });

    copyBtn.addEventListener("click", function () {
      copyText(ta.value, function (ok) {
        if (ok) {
          track(site.event, site.page, "copy_link");
          status.textContent = "Copied";
          copyBtn.textContent = "Copied";
          window.setTimeout(function () {
            status.textContent = "";
            copyBtn.textContent = "Copy text";
          }, 2000);
        } else {
          status.textContent = "Copy failed";
          ta.focus();
          ta.select();
        }
      });
    });

    if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
      nativeBtn.hidden = false;
      nativeBtn.addEventListener("click", function () {
        navigator.share({ title: document.title, text: ta.value }).then(function () {
          track(site.event, site.page, "native_share");
        }, function () {});
      });
    }
  }

  var api = { lines: LINES, sites: SITES, render: render };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
  if (typeof window !== "undefined") {
    window.DCLabShare = api;
  }
})();
