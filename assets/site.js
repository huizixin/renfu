(function () {
  'use strict';

  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var A = window.anime || null;
  var canAnim = !!A && !reduceMotion;
  var I18N = window.RENFU_I18N || { zh: {}, en: {} };
  var lang = 'zh';
  try {
    var saved = window.localStorage.getItem('renfu-lang');
    if (saved === 'en' || saved === 'zh') lang = saved;
  } catch (err) { /* ignore */ }

  function t(key) {
    if (I18N[lang] && I18N[lang][key]) return I18N[lang][key];
    if (I18N.zh && I18N.zh[key]) return I18N.zh[key];
    return '';
  }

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

  /* ---------- 顶栏：滚动即出现玻璃态背景 + 顶部进度线 + 背景视差 ---------- */

  var header = document.querySelector('.site-header');
  var progress = document.querySelector('.scroll-line');
  var sceneSky = document.querySelector('.bg-scene .nightsky');
  var sceneStars = document.querySelector('.bg-scene .stars');
  var sceneSun = document.querySelector('.bg-scene .sun-scene');
  var sceneDevices = document.querySelector('.bg-scene .devices-wrap');
  var ticking = false;

  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    if (header) {
      /* 只要不是贴着顶部，顶栏都保持半透明玻璃态，避免内容从透明顶栏下面穿过 */
      header.classList.toggle('is-scrolled', y > 20);
    }
    if (progress) {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      var ratio = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
      progress.style.transform = 'scaleX(' + ratio.toFixed(4) + ')';
    }
    if (canAnim) {
      var skyY = (y * 0.08).toFixed(1);
      var sunY = (-y * 0.085).toFixed(1);
      if (sceneSky) sceneSky.style.transform = 'translate3d(0,' + skyY + 'px,0)';
      if (sceneStars) sceneStars.style.transform = 'translate3d(0,' + skyY + 'px,0)';
      if (sceneSun) sceneSun.style.transform = 'translate3d(0,' + sunY + 'px,0)';
      if (sceneDevices) sceneDevices.style.transform = 'translate3d(' + (-y * 0.018).toFixed(1) + 'px,' + (-y * 0.04).toFixed(1) + 'px,0)';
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

  /* ---------- 滚动渐显（anime.js：淡入上浮 + 兄弟元素错开） ---------- */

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
      translateY: [26, 0],
      duration: 780,
      delay: Math.min(idx, 6) * 80,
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

  var seenHeads = [];

  function splitHeading(h2) {
    if (!canAnim || !h2) return;
    if (h2.__splitter) {
      try { h2.__splitter.revert(); } catch (e) {}
      h2.__splitter = null;
    }
    try {
      var split = A.splitText(h2, { chars: true });
      h2.__splitter = split;
      h2.setAttribute('data-split', '1');
      if (seenHeads.indexOf(h2) < 0) seenHeads.push(h2);
      A.animate(split.chars, {
        opacity: [0, 1],
        translateY: ['0.7em', '0em'],
        duration: 820,
        delay: A.stagger(22),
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
      }, { rootMargin: '0px 0px -12% 0px', threshold: 0.2 });
      Array.prototype.forEach.call(heads, function (h) { headObs.observe(h); });
    }
  }

  /* ---------- 小节编号乱码落定（anime.js Text scramble） ---------- */

  function scrambleNo(el) {
    if (!canAnim || !el || el.getAttribute('data-scrambled') === '1') return;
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

  /* ---------- 首屏大字符轮播（两个核心理念） ---------- */

  var heroL1 = document.getElementById('hero-l1');
  var heroL2 = document.getElementById('hero-l2');
  var heroSub = document.getElementById('hero-sub');
  var heroConcept = document.getElementById('hero-concept');
  var heroCopy = document.querySelector('.hero-copy');
  var dots = Array.prototype.slice.call(document.querySelectorAll('.hero-dot'));
  var current = 0;
  var timer = null;
  var switching = false;

  function slideData(index) {
    var p = 'hero.s' + index + '.';
    return { tag: t(p + 'tag'), l1: t(p + 'l1'), l2: t(p + 'l2'), sub: t(p + 'sub') };
  }

  function revertHeroSplit() {
    [heroL1, heroL2].forEach(function (el) {
      if (el && el.__splitter) {
        try { el.__splitter.revert(); } catch (e) {}
        el.__splitter = null;
      }
      if (el) el.__chars = null;
    });
  }

  function splitHeroLine(el) {
    if (!canAnim || !el) return [el];
    try {
      var sp = A.splitText(el, { chars: true });
      el.__splitter = sp;
      return sp.chars;
    } catch (e) {
      return [el];
    }
  }

  function renderSlide(index, withSplit) {
    var d = slideData(index);
    if (!d.l1) return;
    revertHeroSplit();
    if (heroConcept) heroConcept.textContent = d.tag;
    heroL1.textContent = d.l1;
    heroL2.textContent = d.l2;
    heroSub.innerHTML = d.sub;
    if (withSplit) {
      heroL1.__chars = splitHeroLine(heroL1);
      heroL2.__chars = splitHeroLine(heroL2);
    }
    dots.forEach(function (dot, i) {
      dot.classList.toggle('is-active', i === index);
      dot.setAttribute('aria-pressed', i === index ? 'true' : 'false');
      dot.setAttribute('aria-label', t('hero.s' + i + '.aria'));
    });
  }

  function animateHeroIn() {
    if (!canAnim) return;
    var c1 = heroL1.__chars || [heroL1];
    var c2 = heroL2.__chars || [heroL2];
    A.set(c1.concat(c2), { opacity: 0 });
    A.set(heroSub, { opacity: 0 });
    A.animate(c1, {
      opacity: [0, 1],
      translateY: ['0.55em', '0em'],
      duration: 640,
      delay: A.stagger(26),
      ease: 'out(3)'
    });
    A.animate(c2, {
      opacity: [0, 1],
      translateY: ['0.55em', '0em'],
      duration: 640,
      delay: A.stagger(26, { start: 220 }),
      ease: 'out(3)'
    });
    A.animate(heroSub, {
      opacity: [0, 1],
      translateY: [10, 0],
      duration: 560,
      delay: 420,
      ease: 'out(3)'
    });
    if (heroConcept) {
      A.animate(heroConcept, {
        opacity: [0, 1],
        translateY: [6, 0],
        duration: 480,
        ease: 'out(2)'
      });
    }
  }

  function goSlide(index) {
    if (!heroL1 || index === current) return;
    if (!canAnim) {
      current = index;
      renderSlide(index, false);
      return;
    }
    if (switching) return;
    switching = true;
    var c1 = heroL1.__chars || [heroL1];
    var c2 = heroL2.__chars || [heroL2];
    A.animate([].concat(c1, c2, [heroSub], heroConcept ? [heroConcept] : []), {
      opacity: [1, 0],
      translateY: [0, -10],
      duration: 200,
      ease: 'in(2)',
      onComplete: function () {
        current = index;
        renderSlide(current, true);
        animateHeroIn();
        switching = false;
      }
    });
  }

  function playHeroIntro() {
    if (!canAnim || !heroL1) return;
    try {
      var c1 = heroL1.__chars || [heroL1];
      var c2 = heroL2.__chars || [heroL2];
      var eyebrow = document.querySelector('.hero-copy .eyebrow');
      A.set(c1.concat(c2), { opacity: 0 });
      A.set(heroSub, { opacity: 0 });
      if (heroConcept) A.set(heroConcept, { opacity: 0 });
      if (dots.length) A.set(dots, { opacity: 0 });
      var tl = A.createTimeline();
      if (eyebrow) tl.add(eyebrow, { opacity: [0, 1], translateY: [10, 0], duration: 520, ease: 'out(3)' });
      if (heroConcept) tl.add(heroConcept, { opacity: [0, 1], translateY: [8, 0], duration: 480, ease: 'out(3)' }, '-=320');
      tl.add(c1, { opacity: [0, 1], translateY: ['0.55em', '0em'], duration: 680, delay: A.stagger(26), ease: 'out(3)' }, '-=260');
      tl.add(c2, { opacity: [0, 1], translateY: ['0.55em', '0em'], duration: 680, delay: A.stagger(26), ease: 'out(3)' }, '-=520');
      tl.add(heroSub, { opacity: [0, 1], translateY: [10, 0], duration: 560, ease: 'out(3)' }, '-=440');
      if (dots.length) tl.add(dots, { opacity: [0, 1], translateY: [8, 0], duration: 400, delay: A.stagger(50), ease: 'out(2)' }, '-=360');
    } catch (err) {
      A.set([heroL1, heroL2, heroSub, heroConcept].filter(Boolean), { opacity: 1 });
      if (dots.length) A.set(dots, { opacity: 1 });
    }
  }

  function startSlides() {
    if (!canAnim || timer) return;
    timer = window.setInterval(function () { goSlide((current + 1) % 2); }, 5200);
  }

  function stopSlides() {
    if (timer) { window.clearInterval(timer); timer = null; }
  }

  /* ---------- 国际化（中 / EN 切换） ---------- */

  var langBtns = Array.prototype.slice.call(document.querySelectorAll('.lang-btn'));

  function applyLang(next, initial) {
    lang = next === 'en' ? 'en' : 'zh';
    document.documentElement.lang = lang === 'en' ? 'en' : 'zh-CN';
    if (!initial) {
      try { window.localStorage.setItem('renfu-lang', lang); } catch (e) {}
    }

    Array.prototype.forEach.call(document.querySelectorAll('[data-i18n]'), function (el) {
      var key = el.getAttribute('data-i18n');
      var val = t(key);
      if (!val) return;
      if (el.tagName === 'META') el.setAttribute('content', val);
      else el.innerHTML = val;
    });

    /* 标题曾被拆字：先还原，换语言后再重新拆分并播放动画 */
    var toResplit = [];
    seenHeads.forEach(function (h) {
      if (h.__splitter) {
        try { h.__splitter.revert(); } catch (e) {}
        h.__splitter = null;
      }
      h.removeAttribute('data-split');
      toResplit.push(h);
    });

    langBtns.forEach(function (btn) {
      var on = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    });

    if (heroL1) {
      renderSlide(current, canAnim);
      if (canAnim && !initial) animateHeroIn();
    }

    toResplit.forEach(function (h) { splitHeading(h); });
  }

  if (langBtns.length) {
    langBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var next = btn.getAttribute('data-lang');
        if (next === lang) return;
        applyLang(next, false);
        stopSlides();
        startSlides();
      });
    });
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

  if (lang !== 'zh') applyLang(lang, true);
  else renderSlide(0, canAnim);

  try { initSceneAnim(); } catch (e) {}
  try { playHeroIntro(); } catch (e) {}
  startSlides();
})();
