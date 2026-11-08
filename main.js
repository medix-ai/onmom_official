/* 온맘 랜딩 · 인터랙션 (의존성 없음) */
(function () {
  "use strict";

  /* ---- 1. 스크롤 리빌 ---- */
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("in"); });
  }

  /* ---- 2. 헤더 그림자 + 하단 고정 CTA ---- */
  var header = document.getElementById("siteHeader");
  var sticky = document.getElementById("stickyCta");
  var finalCta = document.getElementById("start");
  var hero = document.querySelector(".hero");

  function onScroll() {
    var y = window.pageYOffset || document.documentElement.scrollTop;
    if (header) header.classList.toggle("scrolled", y > 8);

    // 히어로를 지나면 노출, 최종 CTA가 보이면 숨김
    if (sticky && hero) {
      var pastHero = y > hero.offsetHeight - 120;
      var ctaTop = finalCta ? finalCta.getBoundingClientRect().top : Infinity;
      var ctaVisible = ctaTop < window.innerHeight * 0.85;
      sticky.classList.toggle("show", pastHero && !ctaVisible);
    }
  }
  var ticking = false;
  window.addEventListener(
    "scroll",
    function () {
      if (!ticking) {
        window.requestAnimationFrame(function () { onScroll(); ticking = false; });
        ticking = true;
      }
    },
    { passive: true }
  );
  onScroll();

})();
