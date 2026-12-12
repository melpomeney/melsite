// /* fx.js: tiny scroll-reveal. Safe to delete (and remove the <script> line from the pages):
//    everything just shows normally without it. */
// (function () {
//   if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
//   document.documentElement.classList.add('js');
//   var io = new IntersectionObserver(function (es) {
//     es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
//   }, { threshold: 0.1 });
//   document.querySelectorAll('.band, .statbar').forEach(function (n) { n.classList.add('rv'); io.observe(n); });
// })();
