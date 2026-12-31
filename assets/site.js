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

  /* ---------- 顶栏：滚动实底 + 进度线 + 背景整体轻视差 ---------- */

  var header = document.querySelector('.site-header');
  var progress = document.querySelector('.scroll-line');
  var bg = document.querySelector('.bg');
  var ticking = false;

  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    if (header) {
      var scrolled = y > 20;
      if (scrolled !== header.classList.contains('is-scrolled')) header.classList.toggle('is-scrolled', scrolled);
    }
    if (progress) {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      var ratio = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
      progress.style.transform = 'scaleX(' + ratio.toFixed(4) + ')';
    }
    if (bg && canAnim) {
      bg.style.transform = 'translate3d(0,' + (-Math.min(y, 3000) * 0.035).toFixed(1) + 'px,0)';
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

  /* ---------- 背景：太阳光线一次性绘制（星点闪烁交给 CSS） ---------- */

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
  }

  /* ---------- 首屏大字符轮播（两个核心理念） ---------- */

  var heroL1 = document.getElementById('hero-l1');
  var heroL2 = document.getElementById('hero-l2');
  var heroSub = document.getElementById('hero-sub');
  var heroCopy = document.querySelector('.hero-copy');
  var dots = Array.prototype.slice.call(document.querySelectorAll('.hero-dot'));
  var current = 0;
  var timer = null;
  var switching = false;

  function slideData(index) {
    var p = 'hero.s' + index + '.';
    return { l1: t(p + 'l1'), l2: t(p + 'l2'), sub: t(p + 'sub') };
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
    A.animate([].concat(c1, c2, [heroSub]), {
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
      if (dots.length) A.set(dots, { opacity: 0 });
      var tl = A.createTimeline();
      if (eyebrow) tl.add(eyebrow, { opacity: [0, 1], translateY: [10, 0], duration: 520, ease: 'out(3)' });
      tl.add(c1, { opacity: [0, 1], translateY: ['0.55em', '0em'], duration: 680, delay: A.stagger(26), ease: 'out(3)' }, '-=260');
      tl.add(c2, { opacity: [0, 1], translateY: ['0.55em', '0em'], duration: 680, delay: A.stagger(26), ease: 'out(3)' }, '-=520');
      tl.add(heroSub, { opacity: [0, 1], translateY: [10, 0], duration: 560, ease: 'out(3)' }, '-=440');
      if (dots.length) tl.add(dots, { opacity: [0, 1], translateY: [8, 0], duration: 400, delay: A.stagger(50), ease: 'out(2)' }, '-=360');
    } catch (err) {
      A.set([heroL1, heroL2, heroSub].filter(Boolean), { opacity: 1 });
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

  /* ---------- Header 文档标签：点击打开对应仓库文档 ---------- */

  var DOCS = {
    architecture: { file: 'docs/ARCHITECTURE.md', nav: 'nav.arch' },
    vision: { file: 'docs/vision/RENFU-00-vision-naming-v1.5.md', nav: 'nav.vision', section: ['## 一、理念', '## 二、目标'] },
    goals: { file: 'docs/vision/RENFU-00-vision-naming-v1.5.md', nav: 'nav.goals', section: ['## 二、目标', '## 三、要做的东西'] },
    domains: { file: 'docs/INDEX.md', nav: 'nav.domains' },
    roadmap: { file: 'docs/plans/IMPLEMENTATION-PLAN.md', nav: 'nav.roadmap' },
    contribute: { file: 'docs/governance/AGENT-OWNERSHIP.md', nav: 'nav.contribute' }
  };
  var docCache = {};
  var currentDoc = null;

  var docTabs = Array.prototype.slice.call(document.querySelectorAll('.doc-tab'));
  var docOverlay = document.getElementById('doc-overlay');
  var docTitle = document.getElementById('doc-title');
  var docSource = document.getElementById('doc-source');
  var docRaw = document.getElementById('doc-raw');
  var docBody = document.getElementById('doc-body');
  var docClose = document.getElementById('doc-close');

  function escapeHtml(str) {
    return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function inlineMd(str) {
    var s = escapeHtml(str);
    s = s.replace(/`([^`]+)`/g, '<code>$1</code>');
    s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    s = s.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');
    return s;
  }

  function slugHeading(text) {
    return inlineMd(text);
  }

  function renderMarkdown(md) {
    var lines = String(md).replace(/\r\n/g, '\n').split('\n');
    var html = '';
    var i = 0;
    var listType = null;
    var inFence = false;
    var fenceBuf = [];

    function closeList() {
      if (listType) { html += '</' + listType + '>'; listType = null; }
    }

    while (i < lines.length) {
      var line = lines[i];

      if (/^```/.test(line)) {
        if (!inFence) {
          closeList();
          inFence = true;
          fenceBuf = [];
        } else {
          html += '<pre><code>' + escapeHtml(fenceBuf.join('\n')) + '</code></pre>';
          inFence = false;
        }
        i++;
        continue;
      }
      if (inFence) { fenceBuf.push(line); i++; continue; }

      if (/^\s*$/.test(line)) { closeList(); i++; continue; }
      if (/^\s*---+\s*$/.test(line)) { closeList(); html += '<hr>'; i++; continue; }

      var h = line.match(/^(#{1,4})\s+(.*)$/);
      if (h) {
        closeList();
        var lvl = Math.min(h[1].length, 3);
        html += '<h' + lvl + '>' + slugHeading(h[2]) + '</h' + lvl + '>';
        i++;
        continue;
      }

      if (/^>\s?/.test(line)) {
        closeList();
        var quote = [];
        while (i < lines.length && /^>\s?/.test(lines[i])) {
          quote.push(lines[i].replace(/^>\s?/, ''));
          i++;
        }
        html += '<blockquote><p>' + inlineMd(quote.join(' ')) + '</p></blockquote>';
        continue;
      }

      if (line.indexOf('|') >= 0 && i + 1 < lines.length && /^\s*\|?\s*:?-{2,}/.test(lines[i + 1])) {
        closeList();
        var headerCells = line.replace(/^\s*\|/, '').replace(/\|\s*$/, '').split('|');
        var tb = '<table><thead><tr>';
        headerCells.forEach(function (c) { tb += '<th>' + inlineMd(c.trim()) + '</th>'; });
        tb += '</tr></thead><tbody>';
        i += 2;
        while (i < lines.length && lines[i].indexOf('|') >= 0 && !/^\s*$/.test(lines[i])) {
          var cells = lines[i].replace(/^\s*\|/, '').replace(/\|\s*$/, '').split('|');
          tb += '<tr>';
          cells.forEach(function (c) { tb += '<td>' + inlineMd(c.trim()) + '</td>'; });
          tb += '</tr>';
          i++;
        }
        tb += '</tbody></table>';
        html += tb;
        continue;
      }

      var ul = line.match(/^\s*[-*]\s+(.*)$/);
      var ol = line.match(/^\s*\d+\.\s+(.*)$/);
      if (ul || ol) {
        var want = ul ? 'ul' : 'ol';
        if (listType && listType !== want) closeList();
        if (!listType) { listType = want; html += '<' + want + '>'; }
        html += '<li>' + inlineMd((ul || ol)[1]) + '</li>';
        i++;
        continue;
      }

      closeList();
      var para = [];
      while (i < lines.length && !/^\s*$/.test(lines[i]) &&
             !/^(#{1,4})\s+/.test(lines[i]) && !/^>\s?/.test(lines[i]) &&
             !/^```/.test(lines[i]) && !/^\s*[-*]\s+/.test(lines[i]) &&
             !/^\s*\d+\.\s+/.test(lines[i]) && !/^\s*---+\s*$/.test(lines[i])) {
        para.push(lines[i]);
        i++;
      }
      html += '<p>' + inlineMd(para.join(' ')) + '</p>';
    }
    closeList();
    if (inFence) html += '<pre><code>' + escapeHtml(fenceBuf.join('\n')) + '</code></pre>';
    return html;
  }

  function extractSection(md, section) {
    if (!section) return md;
    var lines = md.replace(/\r\n/g, '\n').split('\n');
    var start = -1, end = lines.length;
    for (var i = 0; i < lines.length; i++) {
      if (lines[i].trim() === section[0].trim()) { start = i; break; }
    }
    if (start < 0) return md;
    for (var j = start + 1; j < lines.length; j++) {
      if (lines[j].trim() === section[1].trim()) { end = j; break; }
    }
    return lines.slice(start + 1, end).join('\n');
  }

  function docTitleFor(key) {
    var doc = DOCS[key];
    return doc ? t(doc.nav) : '';
  }

  function updateDocHeader(key) {
    var doc = DOCS[key];
    if (!doc) return;
    if (docTitle) docTitle.textContent = docTitleFor(key) + (lang === 'en' ? ' · Document' : ' · 文档');
    if (docSource) docSource.textContent = doc.file + (doc.section ? ' › ' + doc.section[0].replace(/^##\s*/, '') : '');
    if (docRaw) docRaw.setAttribute('href', doc.file);
    if (docClose) docClose.setAttribute('aria-label', t('doc.close'));
  }

  function markActiveTab(key) {
    docTabs.forEach(function (tab) {
      var on = tab.getAttribute('data-doc') === key;
      tab.classList.toggle('is-active', on);
      tab.setAttribute('aria-selected', on ? 'true' : 'false');
    });
  }

  function closeDoc() {
    if (!docOverlay || docOverlay.hidden) return;
    docOverlay.hidden = true;
    document.documentElement.classList.remove('doc-open');
    markActiveTab(null);
    currentDoc = null;
  }

  function openDoc(key) {
    var doc = DOCS[key];
    if (!doc || !docOverlay || !docBody) return;
    currentDoc = key;
    markActiveTab(key);
    docOverlay.hidden = false;
    document.documentElement.classList.add('doc-open');
    updateDocHeader(key);
    docBody.innerHTML = '<p class="doc-missing">' + escapeHtml(t('doc.loading')) + '</p>';
    if (docClose) docClose.focus();

    var render = function (md) {
      docBody.innerHTML = renderMarkdown(extractSection(md, doc.section));
      docBody.scrollTop = 0;
    };

    if (docCache[doc.file]) {
      render(docCache[doc.file]);
      return;
    }
    fetch(doc.file).then(function (res) {
      if (!res.ok) throw new Error('HTTP ' + res.status);
      return res.text();
    }).then(function (md) {
      docCache[doc.file] = md;
      if (currentDoc === key) render(md);
    }).catch(function () {
      if (currentDoc === key) {
        docBody.innerHTML = '<p class="doc-missing">' + escapeHtml(t('doc.error')) +
          ' <a href="' + doc.file + '" target="_blank" rel="noopener">' + escapeHtml(t('doc.raw')) + '</a></p>';
      }
    });
  }

  if (docTabs.length && docOverlay) {
    docTabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        openDoc(tab.getAttribute('data-doc'));
      });
    });
    if (docClose) docClose.addEventListener('click', closeDoc);
    docOverlay.addEventListener('click', function (event) {
      if (event.target === docOverlay) closeDoc();
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') closeDoc();
    });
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

    if (currentDoc) updateDocHeader(currentDoc);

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
