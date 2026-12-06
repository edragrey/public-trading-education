// Lesson visuals: play each animated figure once when it scrolls into view, with a Replay button.
// With reduced motion, or without IntersectionObserver, figures stay in their final, static state.
(function () {
  if (!window.IntersectionObserver || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var figs = document.querySelectorAll(".viz[data-anim]");
  var play = function (f) {
    f.classList.remove("is-on");
    void f.offsetWidth; // restart CSS animations
    f.classList.add("is-on");
  };
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { play(e.target); io.unobserve(e.target); }
    });
  }, { threshold: 0.45 });
  figs.forEach(function (f) {
    f.classList.add("viz-armed");
    var b = document.createElement("button");
    b.type = "button";
    b.className = "viz-replay";
    b.textContent = f.getAttribute("data-replay") || "Replay";
    b.addEventListener("click", function () { play(f); });
    f.appendChild(b);
    io.observe(f);
  });
})();
