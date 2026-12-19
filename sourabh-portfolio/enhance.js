/* Polish layer: marquee loop, card spotlight, footer clock */
(function () {
  "use strict";
  // duplicate marquee tracks so the -50% loop is seamless
  document.querySelectorAll(".mq-row").forEach(function (row) {
    var t = row.querySelector(".mq-track");
    if (!t) return;
    var c = t.cloneNode(true);
    c.setAttribute("aria-hidden", "true");
    row.appendChild(c);
  });

  // cursor spotlight on glass cards (fine pointers only)
  if (window.matchMedia("(hover: hover)").matches) {
    document.querySelectorAll(".pillar, .tl-card, .ach-card, .about-stat-card, .cta-el-link").forEach(function (card) {
      card.classList.add("spot-host");
      var g = document.createElement("span");
      g.className = "spot-glow";
      g.setAttribute("aria-hidden", "true");
      card.insertBefore(g, card.firstChild);
      card.addEventListener("pointermove", function (e) {
        var r = card.getBoundingClientRect();
        card.style.setProperty("--mx", (e.clientX - r.left) + "px");
        card.style.setProperty("--my", (e.clientY - r.top) + "px");
      });
    });
  }

  // live India time in the footer
  var clock = document.getElementById("footerClock");
  if (clock) {
    var tick = function () {
      try {
        clock.textContent = new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: "Asia/Kolkata" });
      } catch (_) {}
    };
    tick();
    setInterval(tick, 30000);
  }
})();
