
/* Optional interactive identity card. Works with the site's existing vanilla JS/GSAP stack. */
(function () {
  "use strict";
  const card = document.getElementById("heroIdentityCard");
  if (!card) return;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let flipped = false, tiltX = 0, tiltY = 0, dragging = false, moved = false;
  let downX = 0, downY = 0, originX = 0, originY = 0;
  const render = () => {
    card.style.transform = "rotateY(" + ((flipped ? 180 : 0) + tiltY) + "deg) rotateX(" + tiltX + "deg)";
    card.setAttribute("aria-pressed", flipped ? "true" : "false");
  };
  const settle = () => {
    tiltX = 0; tiltY = 0;
    card.classList.remove("is-dragging");
    render();
  };
  const toggle = () => { flipped = !flipped; settle(); };
  card.addEventListener("pointerdown", (event) => {
    if (event.target.closest("a")) return;
    dragging = true; moved = false;
    downX = event.clientX; downY = event.clientY;
    originX = tiltX; originY = tiltY;
    card.setPointerCapture(event.pointerId);
    card.classList.add("is-dragging");
  });
  card.addEventListener("pointermove", (event) => {
    if (!dragging || reduced) return;
    const dx = event.clientX - downX, dy = event.clientY - downY;
    if (Math.abs(dx) + Math.abs(dy) > 8) moved = true;
    tiltY = Math.max(-28, Math.min(28, originY + dx * .21));
    tiltX = Math.max(-18, Math.min(18, originX - dy * .16));
    render();
  });
  function release(event) {
    if (!dragging) return;
    dragging = false;
    try { if (card.hasPointerCapture(event.pointerId)) card.releasePointerCapture(event.pointerId); } catch (_) {}
    if (!moved) toggle();
    else settle();
  }
  card.addEventListener("pointerup", release);
  card.addEventListener("pointercancel", release);
  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") { event.preventDefault(); toggle(); }
  });
  // Accessibility: links on the reverse remain keyboard-operable.
  render();
})();
