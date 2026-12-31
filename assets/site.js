(function () {
  'use strict';

  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- 移动导航 ---------- */

  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');
  var links = Array.prototype.slice.call(nav.querySelectorAll('a[href^="#"]'));

  function closeNav() {
    nav.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
  }

  toggle.addEventListener('click', function () {
    var open = nav.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });

  links.forEach(function (link) {
    link.addEventListener('click', closeNav);
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') closeNav();
  });

  document.addEventListener('click', function (event) {
    if (nav.classList.contains('is-open') && !nav.contains(event.target) && !toggle.contains(event.target)) closeNav();
  });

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
    }, { rootMargin: '-20% 0px -65% 0px' });
    sections.forEach(function (section) { spy.observe(section); });
  }

  /* ---------- 顶栏状态与滚动进度 ---------- */

  var header = document.querySelector('.site-header');
  var progress = document.querySelector('.progress');
  var ticking = false;

  var lastY = window.scrollY || window.pageYOffset || 0;

  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    if (y <= 24) {
      header.classList.remove('is-scrolled');
    } else if (y < lastY - 2) {
      /* 向上滚动时出现玻璃态背景 */
      header.classList.add('is-scrolled');
    } else if (y > lastY + 2) {
      header.classList.remove('is-scrolled');
    }
    lastY = y;
    var max = document.documentElement.scrollHeight - window.innerHeight;
    var ratio = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
    progress.style.transform = 'scaleX(' + ratio.toFixed(4) + ')';
    ticking = false;
  }

  window.addEventListener('scroll', function () {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(onScroll);
    }
  }, { passive: true });
  onScroll();

  /* ---------- 滚动渐显（仅由脚本添加类名，无脚本或无观察器时全部可见） ---------- */

  var targets = document.querySelectorAll('.card, .principle, .goal, .callout, .acronym-item, .roadmap, .arch-flow, .arch-independent');
  if ('IntersectionObserver' in window && !reduceMotion) {
    var reveal = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        reveal.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    Array.prototype.forEach.call(targets, function (el) {
      el.classList.add('reveal');
      reveal.observe(el);
    });
  }

  /* ---------- 背景：中性节点网络（Canvas 2D，无外部依赖） ----------
     节点等权、随机分布，仅作氛围；reduced-motion 时只绘制静态一帧。 */

  var canvas = document.getElementById('bg-net');
  if (!canvas || !canvas.getContext) return;

  var ctx = canvas.getContext('2d');
  var w = 0, h = 0, nodes = [], raf = 0, running = false;
  var pointer = { x: -9999, y: -9999 };
  var LINK = 150, LINK_POINTER = 190;

  function spawn() {
    var speed = 0.12 + Math.random() * 0.22;
    var angle = Math.random() * Math.PI * 2;
    return {
      x: Math.random() * w,
      y: Math.random() * h,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      r: 0.8 + Math.random() * 1.4,
      cool: Math.random() < 0.5
    };
  }

  function resize() {
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    canvas.style.width = w + 'px';
    canvas.style.height = h + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var count = Math.min(110, Math.max(36, Math.round((w * h) / 16000)));
    nodes = [];
    for (var i = 0; i < count; i++) nodes.push(spawn());
    draw();
  }

  function line(x1, y1, x2, y2, color) {
    ctx.strokeStyle = color;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
  }

  function draw() {
    ctx.clearRect(0, 0, w, h);
    ctx.lineWidth = 1;
    var i, j, a, b, dx, dy, dist, t;

    for (i = 0; i < nodes.length; i++) {
      a = nodes[i];
      for (j = i + 1; j < nodes.length; j++) {
        b = nodes[j];
        dx = a.x - b.x; dy = a.y - b.y;
        if (Math.abs(dx) > LINK || Math.abs(dy) > LINK) continue;
        dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < LINK) {
          t = 1 - dist / LINK;
          line(a.x, a.y, b.x, b.y, 'rgba(139,156,255,' + (t * 0.26).toFixed(3) + ')');
        }
      }
      dx = a.x - pointer.x; dy = a.y - pointer.y;
      if (Math.abs(dx) > LINK_POINTER || Math.abs(dy) > LINK_POINTER) continue;
      dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < LINK_POINTER) {
        t = 1 - dist / LINK_POINTER;
        line(a.x, a.y, pointer.x, pointer.y, 'rgba(110,231,249,' + (t * 0.45).toFixed(3) + ')');
      }
    }

    for (i = 0; i < nodes.length; i++) {
      a = nodes[i];
      ctx.fillStyle = a.cool ? 'rgba(110,231,249,0.75)' : 'rgba(255,255,255,0.7)';
      ctx.beginPath();
      ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function step() {
    for (var i = 0; i < nodes.length; i++) {
      var n = nodes[i];
      n.x += n.vx;
      n.y += n.vy;
      if (n.x < -20) n.x = w + 20; else if (n.x > w + 20) n.x = -20;
      if (n.y < -20) n.y = h + 20; else if (n.y > h + 20) n.y = -20;
    }
    draw();
    raf = window.requestAnimationFrame(step);
  }

  function start() {
    if (running || reduceMotion) return;
    running = true;
    raf = window.requestAnimationFrame(step);
  }

  function stop() {
    running = false;
    if (raf) window.cancelAnimationFrame(raf);
    raf = 0;
  }

  window.addEventListener('resize', resize);
  window.addEventListener('pointermove', function (event) {
    pointer.x = event.clientX;
    pointer.y = event.clientY;
  }, { passive: true });
  window.addEventListener('pointerleave', function () {
    pointer.x = -9999;
    pointer.y = -9999;
  });
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) stop(); else start();
  });

  resize();
  start();
})();
