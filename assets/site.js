(function () {
  'use strict';

  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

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

  /* ---------- 滚动渐显（无脚本或无观察器时内容默认可见） ---------- */

  var targets = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduceMotion && targets.length) {
    var reveal = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        reveal.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.06 });
    Array.prototype.forEach.call(targets, function (el) { reveal.observe(el); });
  } else {
    Array.prototype.forEach.call(targets, function (el) { el.classList.add('is-visible'); });
  }

  /* ---------- 首屏大字符轮播 ---------- */

  var slides = [
    { l1: '所有终端', l2: '都是入口', sub: '手机 · PC · 眼镜 · 耳机 · 手链 · 手表 · 车机 · 音箱……<br>n 多用户端 → 服务端 → n 个 MCP 能力' },
    { l1: '个人助手', l2: '是核心', sub: '连接所有设备入口 · 端侧守门 · 密钥与审批留在用户端<br>服务端运行开源可审计、可替换的 harness' },
    { l1: '能力登记台', l2: '只记录不排序', sub: '独立主线产品，不是个人助手的延伸<br>服务方自发布签名能力清单 · 不竞价、不落用户数据' }
  ];

  var heroL1 = document.getElementById('hero-l1');
  var heroL2 = document.getElementById('hero-l2');
  var heroSub = document.getElementById('hero-sub');
  var heroTitle = document.getElementById('hero-title');
  var heroCopy = document.querySelector('.hero-copy');
  var dots = Array.prototype.slice.call(document.querySelectorAll('.hero-dot'));
  var current = 0;
  var timer = null;
  var switching = false;

  function renderSlide(index) {
    var slide = slides[index];
    if (!slide) return;
    heroL1.textContent = slide.l1;
    heroL2.textContent = slide.l2;
    heroSub.innerHTML = slide.sub;
    dots.forEach(function (dot, i) {
      dot.classList.toggle('is-active', i === index);
      dot.setAttribute('aria-pressed', i === index ? 'true' : 'false');
    });
  }

  function goSlide(index) {
    if (!heroL1 || !heroL2 || !heroSub) return;
    if (index === current) return;
    if (reduceMotion || switching) {
      if (reduceMotion) { current = index; renderSlide(current); }
      return;
    }
    switching = true;
    heroTitle.classList.add('is-switching');
    heroSub.classList.add('is-switching');
    window.setTimeout(function () {
      current = index;
      renderSlide(current);
      heroTitle.classList.remove('is-switching');
      heroSub.classList.remove('is-switching');
      switching = false;
    }, 260);
  }

  function startSlides() {
    if (reduceMotion || timer) return;
    timer = window.setInterval(function () { goSlide((current + 1) % slides.length); }, 4600);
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
    startSlides();
  }
})();
