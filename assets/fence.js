(function () {
  "use strict";

  function track(name, props) {
    try {
      if (window.amplitude && typeof window.amplitude.track === "function") {
        window.amplitude.track(name, props || {});
      }
    } catch (e) {}
  }

  track("Fence Viewed", { page: "/fence/" });

  var cards = document.querySelectorAll(".fence-details");
  if (cards.length) {
    Array.prototype.forEach.call(cards, function (d) {
      var fired = false;
      d.addEventListener("toggle", function () {
        if (d.open && !fired) {
          fired = true;
          track("Fence Card Opened", { page: "/fence/" });
        }
      });
    });
  }

  // Per-card share links (Dec 12, 2026): each fence card carries a
  // copy button for its own anchor URL, tagged ?ref=share, so a
  // single figure's fence can travel on its own.
  var FENCE_URL = "https://douglascirillo.com/fence/?ref=share";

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
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      navigator.clipboard.writeText(text).then(function () { done(true); }, fallback);
    } else {
      fallback();
    }
  }

  Array.prototype.forEach.call(document.querySelectorAll(".fence-card"), function (card) {
    var id = card.getAttribute("id");
    if (!id) return;
    var p = document.createElement("p");
    p.className = "fence-share";
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "fence-share-btn";
    btn.textContent = "Copy link to this fence";
    btn.addEventListener("click", function () {
      copyText(FENCE_URL + "#" + id, function (ok) {
        if (ok) {
          track("Fence Card Shared", { page: "/fence/", share_target: "copy_link" });
          btn.textContent = "Copied";
        } else {
          btn.textContent = "Copy failed";
        }
        window.setTimeout(function () { btn.textContent = "Copy link to this fence"; }, 2000);
      });
    });
    p.appendChild(btn);
    card.appendChild(p);
  });
})();
