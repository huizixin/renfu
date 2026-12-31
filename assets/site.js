(function () {
  'use strict';

  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var A = window.anime || null;
  var canAnim = !!A && !reduceMotion;

  /* ---------- 移动导航 ---------- */

  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');
  var links = nav ? Array.prototype.slice.call(nav.querySelectorAll('a[href^="#"]')) : [];

  function closeNav() {
    if (!nav || !toggle) return;
    nav.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
  }

  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });

    links.forEach(function (link) {
      link.addEventListener('click', closeNav);
    });

    document.addEventListener('click', function (event) {
      if (nav.classList.contains('is-open') && !nav.contains(event.target) && !toggle.contains(event.target)) closeNav();
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') closeNav();
    });
  }

  /* ---------- 当前锚点高亮 ---------- */

  var sections = links
    .map(function (link) { return document.getElementById(link.getAttribute('href').slice(1)); })
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        links.forEach(function (link) {
          if (link.getAttribute('href') === '#' + entry.target.id) {
            link.setAttribute('aria-current', 'true');
          } else {
            link.removeAttribute('aria-current');
          }
        });
      });
    }, { rootMargin: '-25% 0px -65% 0px' });
    sections.forEach(function (section) { spy.observe(section); });
  }

  /* ---------- 顶栏：向上滚动出现玻璃态背景 + 顶部进度线 ---------- */

  var header = document.querySelector('.site-header');
  var progress = document.querySelector('.scroll-line');
  var lastY = window.scrollY || window.pageYOffset || 0;
  var ticking = false;

  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    if (header) {
      if (y <= 24) {
        header.classList.remove('is-scrolled');
      } else if (y < lastY - 2) {
        header.classList.add('is-scrolled');
      } else if (y > lastY + 2) {
        header.classList.remove('is-scrolled');
      }
    }
    lastY = y;
    if (progress) {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      var ratio = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
      progress.style.transform = 'scaleX(' + ratio.toFixed(4) + ')';
    }
    ticking = false;
  }

  window.addEventListener('scroll', function () {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(onScroll);
    }
  }, { passive: true });
  onScroll();

  /* ---------- 滚动渐显（anime.js：淡入上移 + 兄弟元素错开） ---------- */

  var revealEls = Array.prototype.slice.call(document.querySelectorAll('.reveal'));

  function revealNow(el) {
    if (el.classList.contains('is-visible')) return;
    el.classList.add('is-visible');
    if (!canAnim) return;
    var parent = el.parentNode;
    var idx = 0;
    if (parent && parent.children) {
      var sibs = Array.prototype.filter.call(parent.children, function (c) {
        return c.classList && c.classList.contains('reveal');
      });
      idx = Math.max(0, sibs.indexOf(el));
    }
    A.animate(el, {
      opacity: [0, 1],
      translateY: [18, 0],
      duration: 720,
      delay: Math.min(idx, 5) * 70,
      ease: 'out(3)'
    });
  }

  if (!canAnim || !('IntersectionObserver' in window)) {
    revealEls.forEach(function (el) { el.classList.add('is-visible'); });
  } else {
    var revealObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        revealObs.unobserve(entry.target);
        revealNow(entry.target);
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.06 });
    revealEls.forEach(function (el) { revealObs.observe(el); });
  }

  /* ---------- 标题逐字渐显（anime.js Text split + stagger） ---------- */

  function splitHeading(h2) {
    if (!canAnim || h2.getAttribute('data-split') === '1') return;
    h2.setAttribute('data-split', '1');
    try {
      var split = A.splitText(h2, { chars: true });
      A.animate(split.chars, {
        opacity: [0, 1],
        translateY: ['0.6em', '0em'],
        duration: 760,
        delay: A.stagger(16),
        ease: 'out(3)'
      });
    } catch (err) {
      h2.removeAttribute('data-split');
    }
  }

  if (canAnim && 'IntersectionObserver' in window) {
    var heads = document.querySelectorAll('.sec-head h2');
    if (heads.length) {
      var headObs = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          headObs.unobserve(entry.target);
          splitHeading(entry.target);
        });
      }, { rootMargin: '0px 0px -10% 0px', threshold: 0.2 });
      Array.prototype.forEach.call(heads, function (h) { headObs.observe(h); });
    }
  }

  /* ---------- 小节编号乱码落定（anime.js Text scramble） ---------- */

  function scrambleNo(el) {
    if (!canAnim || el.getAttribute('data-scrambled') === '1') return;
    el.setAttribute('data-scrambled', '1');
    try {
      A.animate(el, {
        innerHTML: A.scrambleText({
          chars: '0123456789',
          duration: 1400,
          revealRate: 45,
          settleDuration: 360,
          cursor: ' '
        })
      });
    } catch (err) {
      el.removeAttribute('data-scrambled');
    }
  }

  if (canAnim && 'IntersectionObserver' in window) {
    var nos = document.querySelectorAll('.sec-no');
    if (nos.length) {
      var noObs = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          noObs.unobserve(entry.target);
          scrambleNo(entry.target);
        });
      }, { threshold: 0.4 });
      Array.prototype.forEach.call(nos, function (el) { noObs.observe(el); });
    }
  }

  /* ---------- 背景场景：太阳光线绘制、星点闪烁、设备漂浮 ---------- */

  function initSceneAnim() {
    if (!canAnim) return;

    try {
      if (document.querySelector('.bg-scene .rays line')) {
        A.animate(A.createDrawable('.bg-scene .rays line'), {
          draw: ['0 0', '0 1'],
          duration: 1200,
          delay: A.stagger(34),
          ease: 'out(3)'
        });
      }
    } catch (err) { /* 保持静态光线 */ }

    try {
      A.animate('.bg-scene .stars circle', {
        opacity: [0.3, 0.95],
        duration: function (el, i) { return 1500 + (i % 6) * 380; },
        delay: function (el, i) { return (i % 10) * 180; },
        loop: true,
        alternate: true,
        ease: 'inOutSine'
      });
    } catch (err) { /* 保持静态星空 */ }

    try {
      A.animate('.bg-scene .devices', {
        translateY: [0, -7],
        duration: 5200,
        loop: true,
        alternate: true,
        ease: 'inOutSine'
      });
    } catch (err) { /* 保持静态设备 */ }
  }

  /* ---------- 首屏大字符轮播（两个核心观念） ---------- */

  var slides = [
    {
      l1: '能力服务端',
      l2: '来登记备案',
      sub: '所有能力服务端把能力提交到能力登记台：签名能力清单 · 注册与备案 · 可回源验证<br>登记台只记录、验证与中性检索，不排序'
    },
    {
      l1: '个人终端',
      l2: '自有云助手',
      sub: '个人终端 + 自己部署的云服务（开源 harness）＝ 自己的个人助手<br>不依赖大厂的助手 · 可使用登记台里的全部能力'
    }
  ];

  var heroL1 = document.getElementById('hero-l1');
  var heroL2 = document.getElementById('hero-l2');
  var heroSub = document.getElementById('hero-sub');
  var heroCopy = document.querySelector('.hero-copy');
  var dots = Array.prototype.slice.call(document.querySelectorAll('.hero-dot'));
  var current = 0;
  var timer = null;
  var switching = false;

  function renderSlide(index) {
    var slide = slides[index];
    if (!slide || !heroL1) return;
    heroL1.textContent = slide.l1;
    heroL2.textContent = slide.l2;
    heroSub.innerHTML = slide.sub;
    dots.forEach(function (dot, i) {
      dot.classList.toggle('is-active', i === index);
      dot.setAttribute('aria-pressed', i === index ? 'true' : 'false');
    });
  }

  function animateHeroIn() {
    if (!canAnim) return;
    A.animate([heroL1, heroL2], {
      opacity: [0, 1],
      translateY: [24, 0],
      filter: ['blur(8px)', 'blur(0px)'],
      duration: 720,
      delay: A.stagger(80),
      ease: 'out(3)'
    });
    A.animate(heroSub, {
      opacity: [0, 1],
      translateY: [10, 0],
      duration: 620,
      delay: 140,
      ease: 'out(3)'
    });
  }

  function goSlide(index) {
    if (!heroL1 || !heroL2 || !heroSub || index === current) return;
    if (!canAnim || switching) {
      if (!canAnim) { current = index; renderSlide(current); }
      return;
    }
    switching = true;
    A.animate([heroL1, heroL2, heroSub], {
      opacity: [1, 0],
      translateY: [0, -12],
      duration: 230,
      ease: 'in(2)',
      onComplete: function () {
        current = index;
        renderSlide(current);
        animateHeroIn();
        switching = false;
      }
    });
  }

  function playHeroIntro() {
    if (!canAnim || !heroL1) return;
    var eyebrow = document.querySelector('.hero-copy .eyebrow');
    var cue = document.querySelector('.scroll-cue');
    var tl = A.createTimeline();
    if (eyebrow) tl.add(eyebrow, { opacity: [0, 1], translateY: [10, 0], duration: 600, ease: 'out(3)' });
    tl.add(heroL1, { opacity: [0, 1], translateY: [26, 0], filter: ['blur(8px)', 'blur(0px)'], duration: 760, ease: 'out(3)' }, '-=340');
    tl.add(heroL2, { opacity: [0, 1], translateY: [26, 0], filter: ['blur(8px)', 'blur(0px)'], duration: 760, ease: 'out(3)' }, '-=580');
    tl.add(heroSub, { opacity: [0, 1], translateY: [10, 0], duration: 600, ease: 'out(3)' }, '-=500');
    if (dots.length) tl.add(dots, { opacity: [0, 1], translateY: [8, 0], duration: 420, delay: A.stagger(60), ease: 'out(2)' }, '-=420');
    if (cue) tl.add(cue, { opacity: [0, 1], translateY: [8, 0], duration: 440, ease: 'out(2)' }, '-=300');
  }

  function startSlides() {
    if (!canAnim || timer || slides.length < 2) return;
    timer = window.setInterval(function () { goSlide((current + 1) % slides.length); }, 5200);
  }

  function stopSlides() {
    if (timer) { window.clearInterval(timer); timer = null; }
  }

  if (heroL1 && heroL2 && heroSub && dots.length) {
    dots.forEach(function (dot) {
      dot.addEventListener('click', function () {
        goSlide(Number(dot.getAttribute('data-slide')));
        stopSlides();
        startSlides();
      });
    });
    if (heroCopy) {
      heroCopy.addEventListener('mouseenter', stopSlides);
      heroCopy.addEventListener('mouseleave', startSlides);
      heroCopy.addEventListener('focusin', stopSlides);
      heroCopy.addEventListener('focusout', startSlides);
    }
  }

  /* ---------- 启动 ---------- */

  initSceneAnim();
  playHeroIntro();
  startSlides();
})();
