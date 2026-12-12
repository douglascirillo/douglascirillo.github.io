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
  if (!cards.length) return;
  Array.prototype.forEach.call(cards, function (d) {
    var fired = false;
    d.addEventListener("toggle", function () {
      if (d.open && !fired) {
        fired = true;
        track("Fence Card Opened", { page: "/fence/" });
      }
    });
  });
})();
