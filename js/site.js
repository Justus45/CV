(function () {
  'use strict';

  var D = document;
  var root = D.documentElement;
  var $ = function (s, r) { return (r || D).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || D).querySelectorAll(s)); };

  var reduceMotion = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  var finePointer = !!(window.matchMedia && matchMedia('(hover: hover) and (pointer: fine)').matches);

  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) { }
    }
  };

  var lang = root.getAttribute('lang') === 'en' ? 'en' : 'fi';

  function t(key, vars) {
    var dict = window.I18N || {};
    var v = dict[lang] && dict[lang][key] !== undefined ? dict[lang][key]
          : dict.fi && dict.fi[key] !== undefined ? dict.fi[key] : key;
    if (vars && typeof v === 'string') {
      Object.keys(vars).forEach(function (k) { v = v.split('{' + k + '}').join(vars[k]); });
    }
    return v;
  }
  window.jpT = t;

  function applyLang(next, persist) {
    lang = next === 'en' ? 'en' : 'fi';
    root.setAttribute('lang', lang);
    if (persist) store.set('jp-lang', lang);

    var apply = function (selector, attr, setter) {
      $$(selector).forEach(function (el) {
        var key = el.getAttribute(attr);
        var val = t(key);
        if (val !== key) setter(el, val);
      });
    };
    apply('[data-i18n]', 'data-i18n', function (el, v) { el.textContent = v; });
    apply('[data-i18n-ph]', 'data-i18n-ph', function (el, v) { el.setAttribute('placeholder', v); });
    apply('[data-i18n-aria]', 'data-i18n-aria', function (el, v) { el.setAttribute('aria-label', v); });
    apply('[data-i18n-title]', 'data-i18n-title', function (el, v) { el.setAttribute('title', v); });
    apply('[data-i18n-alt]', 'data-i18n-alt', function (el, v) { el.setAttribute('alt', v); });

    var tk = D.body.getAttribute('data-title-key');
    if (tk) D.title = t(tk);
    var dk = D.body.getAttribute('data-desc-key');
    var md = $('meta[name="description"]');
    if (dk && md) md.setAttribute('content', t(dk));

    $$('.lang button').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-lang') === lang));
    });

    root.classList.remove('i18n-pending');
    D.dispatchEvent(new CustomEvent('langchange', { detail: { lang: lang } }));
  }

  function applyTheme(th, persist) {
    th = th === 'light' ? 'light' : 'dark';
    root.setAttribute('data-theme', th);
    if (persist) store.set('jp-theme', th);
    var meta = $('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', th === 'light' ? '#F6F9F8' : '#0B0F1A');
  }
  function toggleTheme() {
    applyTheme(root.getAttribute('data-theme') === 'light' ? 'dark' : 'light', true);
  }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function L(obj) { return obj[lang] || obj.fi; }

  var ICON = {
    out: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7"/><path d="M7 7h10v10"/></svg>',
    down: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/></svg>',
    gh: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>',
    eye: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>'
  };

  function hostOf(u) {
    try {
      var x = new URL(u);
      var h = x.hostname.replace(/^www\./, '');
      return h === 'github.com' ? h + x.pathname.replace(/\/$/, '') : h;
    } catch (e) { return u; }
  }

  function toast(msg) {
    var el = $('#toast');
    if (!el) {
      el = D.createElement('div');
      el.id = 'toast';
      el.setAttribute('role', 'status');
      el.setAttribute('aria-live', 'polite');
      D.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toast.timer);
    toast.timer = setTimeout(function () { el.classList.remove('show'); }, 2400);
  }

  function emailAddress() {
    var a = $('a[href^="mailto:"]');
    return a ? a.getAttribute('href').replace('mailto:', '') : '';
  }
  function copyEmail() {
    var addr = emailAddress();
    if (!addr) return;
    var done = function () { toast(t('contact.copied')); };
    var fail = function () { toast(t('contact.copyFail')); };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(addr).then(done, fail);
    } else {
      try {
        var ta = D.createElement('textarea');
        ta.value = addr; ta.setAttribute('readonly', '');
        ta.style.position = 'fixed'; ta.style.opacity = '0';
        D.body.appendChild(ta); ta.select();
        var ok = D.execCommand('copy');
        D.body.removeChild(ta);
        ok ? done() : fail();
      } catch (e) { fail(); }
    }
  }

  function go(href) {
    if (href.charAt(0) === '#') {
      var el = $(href);
      if (el) {
        el.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
        try { history.replaceState(null, '', href); } catch (e) { }
      }
    } else {
      location.href = href;
    }
  }

  var PROJECTS = window.PROJECTS || [];
  var currentFilter = 'all';

  function visibleProjects() {
    return PROJECTS.filter(function (p) { return currentFilter === 'all' || p.category === currentFilter; });
  }

  function linkInfo(p) {
    return p.link.type === 'github'
      ? { label: t('project.github'), icon: ICON.gh }
      : { label: t('project.open'), icon: ICON.out };
  }

  function badge(p) {
    return '<span class="badge badge--' + p.category + '">' + esc(t('badge.' + p.category)) + '</span>';
  }

  function tagList(p) {
    if (!p.tags || !p.tags.length) return '';
    return '<ul class="tags">' + p.tags.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>';
  }

  function actions(p) {
    var li = linkInfo(p);
    var h = '<a class="project-link" href="' + esc(p.link.url) + '" target="_blank" rel="noopener">' + esc(li.label) + li.icon + '</a>';
    if (p.file) {
      h += '<a class="project-link project-link--quiet" href="' + esc(p.file) + '" download>' + esc(t('project.download')) + ICON.down + '</a>';
    }
    return h;
  }

  function cardHTML(p, wide) {
    var title = L(p.title);
    return '' +
      '<article class="project-card' + (wide ? ' project-card--wide' : '') + '" data-category="' + p.category + '">' +
        '<button type="button" class="project-media" data-open="' + p.id + '" aria-label="' + esc(t('project.details') + ': ' + title) + '">' +
          '<span class="media-bar" aria-hidden="true"><span class="media-url">' + esc(hostOf(p.link.url)) + '</span></span>' +
          '<span class="media-shot"><img src="' + esc(p.image) + '" alt="" loading="lazy" decoding="async"></span>' +
          '<span class="media-hint" aria-hidden="true">' + ICON.eye + esc(t('project.details')) + '</span>' +
        '</button>' +
        '<div class="project-body">' +
          badge(p) +
          '<h3>' + esc(title) + '</h3>' +
          '<p>' + esc(L(p.text)) + '</p>' +
          tagList(p) +
          '<div class="project-actions">' + actions(p) + '</div>' +
        '</div>' +
      '</article>';
  }

  function renderProjects(animate) {
    $$('[data-projects]').forEach(function (box) {
      var mode = box.getAttribute('data-projects');
      if (mode === 'featured') {
        var n = parseInt(box.getAttribute('data-limit'), 10) || 2;
        box.innerHTML = PROJECTS.slice(0, n).map(function (p) { return cardHTML(p, true); }).join('');
      } else {
        var list = visibleProjects();
        box.innerHTML = list.map(function (p) { return cardHTML(p, false); }).join('');
        if (animate && !reduceMotion) {
          $$('.project-card', box).forEach(function (c, i) {
            c.style.setProperty('--i', i);
            c.classList.add('is-entering');
          });
        }
        var cnt = $('#projectCount');
        if (cnt) cnt.textContent = list.length === 1 ? t('projects.countOne') : t('projects.count', { n: list.length });
      }
    });
  }

  function bindFilters() {
    $$('[data-filter]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        currentFilter = btn.getAttribute('data-filter');
        $$('[data-filter]').forEach(function (b) {
          b.setAttribute('aria-pressed', String(b === btn));
        });
        renderProjects(true);
      });
    });
  }

  var pd = $('#projectDialog');
  var pdList = [];
  var pdIndex = 0;

  function fillProjectDialog() {
    var p = pdList[pdIndex];
    if (!p) return;
    var title = L(p.title);
    var img = $('#pdImg');
    img.src = p.image;
    img.alt = t('project.alt', { title: title });
    $('#pdUrl').textContent = hostOf(p.link.url);
    var b = $('#pdBadge');
    b.className = 'badge badge--' + p.category;
    b.textContent = t('badge.' + p.category);
    $('#pdTitle').textContent = title;
    $('#pdText').textContent = L(p.text);
    var more = $('#pdMore');
    var paras = p.details ? L(p.details) : [];
    more.innerHTML = paras.map(function (x) { return '<p>' + esc(x) + '</p>'; }).join('');
    more.hidden = !paras.length;
    $('#pdTags').innerHTML = (p.tags || []).map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('');
    $('#pdTags').hidden = !(p.tags && p.tags.length);
    $('#pdActions').innerHTML = actions(p);
    $('#pdCount').textContent = (pdIndex + 1) + ' / ' + pdList.length;
    $('#pdPrev').disabled = pdList.length < 2;
    $('#pdNext').disabled = pdList.length < 2;
  }

  function openProject(id) {
    if (!pd || typeof pd.showModal !== 'function') return;
    pdList = $('[data-projects="all"]') ? visibleProjects() : PROJECTS.slice();
    pdIndex = Math.max(0, pdList.findIndex(function (p) { return p.id === id; }));
    fillProjectDialog();
    if (!pd.open) {
      pd.showModal();
      root.classList.add('modal-open');
    }
  }
  function stepProject(dir) {
    if (pdList.length < 2) return;
    pdIndex = (pdIndex + dir + pdList.length) % pdList.length;
    fillProjectDialog();
  }

  function bindProjectDialog() {
    if (!pd) return;
    D.addEventListener('click', function (e) {
      var opener = e.target.closest('[data-open]');
      if (opener) openProject(opener.getAttribute('data-open'));
    });
    pd.addEventListener('click', function (e) { if (e.target === pd) pd.close(); });
    pd.addEventListener('close', function () { root.classList.remove('modal-open'); });
    $('#pdClose').addEventListener('click', function () { pd.close(); });
    $('#pdPrev').addEventListener('click', function () { stepProject(-1); });
    $('#pdNext').addEventListener('click', function () { stepProject(1); });
    pd.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') { stepProject(-1); }
      else if (e.key === 'ArrowRight') { stepProject(1); }
    });
  }

  function bindChipFilter(attr, itemSelector, itemAttr) {
    var chips = $$('[' + attr + ']');
    if (!chips.length) return;
    chips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        var val = chip.getAttribute(attr);
        chips.forEach(function (c) { c.setAttribute('aria-pressed', String(c === chip)); });
        $$(itemSelector).forEach(function (it) {
          it.hidden = !(val === 'all' || it.getAttribute(itemAttr) === val);
        });
        updateTimeline();
      });
    });
  }

  var timeline = $('.timeline');
  function updateTimeline() {
    if (!timeline) return;
    var r = timeline.getBoundingClientRect();
    var mid = window.innerHeight * 0.55;
    var p = Math.min(1, Math.max(0, (mid - r.top) / Math.max(1, r.height)));
    timeline.style.setProperty('--tl', p.toFixed(4));
    $$('.timeline-item', timeline).forEach(function (it) {
      if (it.hidden) return;
      var top = it.getBoundingClientRect().top;
      it.classList.toggle('is-reached', top < mid);
    });
  }

  var parallaxEls = [];
  function updateParallax() {
    if (reduceMotion) return;
    var vh = window.innerHeight;
    parallaxEls.forEach(function (el) {
      var box = el.parentElement.parentElement.getBoundingClientRect();
      if (box.bottom < -200 || box.top > vh + 200) return;
      var speed = parseFloat(el.getAttribute('data-parallax')) || 0.15;
      var off = (box.top + box.height / 2) - vh / 2;
      var max = box.height * 0.11;
      var y = Math.max(-max, Math.min(max, -off * speed));
      el.style.transform = 'translate3d(0,' + y.toFixed(1) + 'px,0)';
    });
  }

  var nav = $('nav.site-nav');
  var progress = $('#progress');
  var toTop = $('#toTop');
  var ticking = false;

  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      ticking = false;
      var y = window.scrollY || window.pageYOffset;
      var max = D.documentElement.scrollHeight - window.innerHeight;
      if (nav) nav.classList.toggle('scrolled', y > 8);
      if (progress) progress.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, y / max) : 0).toFixed(4) + ')';
      if (toTop) toTop.classList.toggle('show', y > 700);
      updateTimeline();
      updateParallax();
    });
  }

  function bindActiveSection() {
    var ids = ['home', 'projects', 'skills', 'contact'];
    var secs = ids.map(function (id) { return D.getElementById(id); }).filter(Boolean);
    if (!secs.length || !('IntersectionObserver' in window)) return;
    var links = $$('#navMenu a[href^="#"]');
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        links.forEach(function (a) {
          if (a.getAttribute('href') === '#' + en.target.id) a.setAttribute('aria-current', 'true');
          else a.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });
    secs.forEach(function (s) { io.observe(s); });
  }

  var typeTimer = null;
  function startTyping() {
    var el = $('#typed');
    if (!el) return;
    clearTimeout(typeTimer);
    var roles = t('hero.roles');
    if (!Array.isArray(roles) || !roles.length) return;
    if (reduceMotion) { el.textContent = roles[0]; return; }
    var i = 0, j = 0, del = false;
    (function tick() {
      var w = roles[i];
      el.textContent = w.slice(0, j);
      var delay;
      if (!del) {
        if (j < w.length) { j++; delay = 58; } else { del = true; delay = 1900; }
      } else {
        if (j > 0) { j--; delay = 26; } else { del = false; i = (i + 1) % roles.length; delay = 380; }
      }
      typeTimer = setTimeout(tick, delay);
    })();
  }

  function bindCounters() {
    var els = $$('[data-count]');
    if (!els.length) return;
    var pc = $('[data-count-projects]');
    if (pc) pc.setAttribute('data-count', PROJECTS.length);
    var run = function (el) {
      var to = parseInt(el.getAttribute('data-count'), 10) || 0;
      if (reduceMotion) { el.textContent = to; return; }
      var start = performance.now(), dur = 1100;
      (function frame(now) {
        var p = Math.min(1, (now - start) / dur);
        el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(frame);
      })(start);
    };
    if (!('IntersectionObserver' in window)) { els.forEach(function (el) { el.textContent = el.getAttribute('data-count'); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { run(en.target); io.unobserve(en.target); }
      });
    }, { threshold: 0.6 });
    els.forEach(function (el) { io.observe(el); });
  }

  function bindPointerFx() {
    if (!finePointer || reduceMotion) return;
    $$('.tilt').forEach(function (el) {
      el.addEventListener('pointermove', function (e) {
        var r = el.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - 0.5;
        var y = (e.clientY - r.top) / r.height - 0.5;
        el.style.setProperty('--rx', (-y * 6).toFixed(2) + 'deg');
        el.style.setProperty('--ry', (x * 8).toFixed(2) + 'deg');
      });
      el.addEventListener('pointerleave', function () {
        el.style.setProperty('--rx', '0deg');
        el.style.setProperty('--ry', '0deg');
      });
    });
  }

  function init() {
    D.addEventListener('langchange', function () {
      renderProjects(false);
      startTyping();
      if (pd && pd.open) fillProjectDialog();
      var yr = $('#year');
      if (yr) yr.textContent = new Date().getFullYear();
    });

    applyTheme(root.getAttribute('data-theme'), false);
    applyLang(lang, false);

    $$('.lang button').forEach(function (b) {
      b.addEventListener('click', function () { applyLang(b.getAttribute('data-lang'), true); });
    });
    $$('.theme-toggle').forEach(function (b) { b.addEventListener('click', toggleTheme); });

    var burger = $('#menuToggle');
    var menu = $('#navMenu');
    if (burger && menu) {
      var closeMenu = function () {
        menu.classList.remove('active');
        burger.classList.remove('open');
        burger.setAttribute('aria-expanded', 'false');
      };
      burger.addEventListener('click', function () {
        var open = menu.classList.toggle('active');
        burger.classList.toggle('open', open);
        burger.setAttribute('aria-expanded', String(open));
      });
      $$('a', menu).forEach(function (a) { a.addEventListener('click', closeMenu); });
      D.addEventListener('click', function (e) {
        if (!menu.contains(e.target) && !burger.contains(e.target)) closeMenu();
      });
      D.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMenu(); });
    }

    bindFilters();
    bindProjectDialog();
    bindChipFilter('data-skill-filter', '.skill-tile', 'data-group');
    bindChipFilter('data-tl-filter', '.timeline-item', 'data-type');
    bindActiveSection();
    bindCounters();
    bindPointerFx();

    $$('[data-copy-email]').forEach(function (b) { b.addEventListener('click', copyEmail); });
    if (toTop) toTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    });

    parallaxEls = $$('[data-parallax]');
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    onScroll();
  }

  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', init);
  else init();
})();