/* LC Visia Digital — script.js (compartilhado por todas as páginas) */
document.addEventListener('DOMContentLoaded', function () {
  'use strict';

  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ── menu mobile ───────────────────────────────────────────────────
  var header = document.querySelector('.lcv-header');
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');

  function closeNav() {
    if (!toggle || !nav) return;
    nav.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Abrir menu');
  }
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) closeNav();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeNav();
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 1020) closeNav();
    });
  }

  // sombra do cabeçalho ao rolar
  if (header) {
    var onScroll = function () {
      header.classList.toggle('is-scrolled', window.scrollY > 8);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  // ── animação de revelação ao rolar a página ──────────────────────
  var revealEls = document.querySelectorAll('.reveal');
  if (revealEls.length) {
    if ('IntersectionObserver' in window && !reduceMotion) {
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
      revealEls.forEach(function (el) { observer.observe(el); });
    } else {
      revealEls.forEach(function (el) { el.classList.add('is-in'); });
    }
  }

  // ── acordeão de perguntas frequentes (FAQ) ───────────────────────
  document.querySelectorAll('.faq-item').forEach(function (item) {
    var button = item.querySelector('.faq-question');
    var answer = item.querySelector('.faq-answer');
    if (!button || !answer) return;

    button.addEventListener('click', function () {
      var isOpen = item.classList.contains('is-open');

      document.querySelectorAll('.faq-item.is-open').forEach(function (openItem) {
        openItem.classList.remove('is-open');
        openItem.querySelector('.faq-answer').style.maxHeight = '0px';
        openItem.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
      });

      if (!isOpen) {
        item.classList.add('is-open');
        answer.style.maxHeight = answer.scrollHeight + 24 + 'px';
        button.setAttribute('aria-expanded', 'true');
      }
    });
  });

  // ── demonstração animada de busca (typing) ───────────────────────
  var panel = document.querySelector('.beacon-panel[data-phrases]');
  var queryEl = document.querySelector('.beacon-query');
  var mapEl = document.querySelector('.beacon-map');
  var cardEl = document.querySelector('.beacon-card');
  var phrases = [];
  if (panel) {
    try { phrases = JSON.parse(panel.getAttribute('data-phrases')) || []; } catch (err) { phrases = []; }
  }

  if (phrases.length && queryEl && mapEl && cardEl) {
    var nameEl = cardEl.querySelector('[data-biz-name]');
    var openEl = cardEl.querySelector('[data-biz-open]');
    var bizNames = [];
    try { bizNames = JSON.parse(panel.getAttribute('data-biz') || '[]'); } catch (err2) { bizNames = []; }

    var setBiz = function (idx) {
      if (nameEl && bizNames[idx]) nameEl.textContent = bizNames[idx][0];
      if (openEl && bizNames[idx]) openEl.textContent = bizNames[idx][1];
    };

    if (reduceMotion) {
      queryEl.textContent = phrases[0];
      setBiz(0);
      mapEl.classList.add('is-found');
      cardEl.classList.add('is-visible');
    } else {
      var phraseIndex = 0;

      var typeStep = function () {
        var phrase = phrases[phraseIndex];
        var i = 0;
        mapEl.classList.remove('is-found');
        cardEl.classList.remove('is-visible');
        queryEl.textContent = '';

        var typeChar = function () {
          if (i <= phrase.length) {
            queryEl.textContent = phrase.slice(0, i);
            i += 1;
            setTimeout(typeChar, 45);
          } else {
            setBiz(phraseIndex);
            mapEl.classList.add('is-found');
            cardEl.classList.add('is-visible');
            setTimeout(function () {
              mapEl.classList.remove('is-found');
              cardEl.classList.remove('is-visible');
              setTimeout(function () {
                phraseIndex = (phraseIndex + 1) % phrases.length;
                typeStep();
              }, 900);
            }, 1800);
          }
        };
        typeChar();
      };
      typeStep();
    }
  }

  // ── filtro de categorias do blog ─────────────────────────────────
  var filterBtns = document.querySelectorAll('[data-filter]');
  var cards = document.querySelectorAll('.post-card[data-cat], .proj-card[data-cat]');
  if (filterBtns.length && cards.length) {
    var emptyMsg = document.getElementById('blog-empty');
    var applyFilter = function (cat) {
      var shown = 0;
      cards.forEach(function (card) {
        var match = cat === 'todos' || (' ' + card.getAttribute('data-cat') + ' ').indexOf(' ' + cat + ' ') > -1;
        card.hidden = !match;
        if (match) shown += 1;
      });
      filterBtns.forEach(function (b) {
        b.setAttribute('aria-pressed', b.getAttribute('data-filter') === cat ? 'true' : 'false');
      });
      if (emptyMsg) emptyMsg.hidden = shown !== 0;
    };
    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var cat = btn.getAttribute('data-filter');
        applyFilter(cat);
        try {
          var url = new URL(window.location.href);
          if (cat === 'todos') url.searchParams.delete('categoria'); else url.searchParams.set('categoria', cat);
          window.history.replaceState({}, '', url);
        } catch (err3) { /* ignora */ }
      });
    });
    try {
      var initial = new URLSearchParams(window.location.search).get('categoria');
      var valid = Array.prototype.some.call(filterBtns, function (b) { return b.getAttribute('data-filter') === initial; });
      if (initial && valid) applyFilter(initial);
    } catch (err4) { /* ignora */ }
  }

  // ── sumário do artigo: destaca a seção visível ───────────────────
  var tocLinks = document.querySelectorAll('.post-toc a[href^="#"]');
  if (tocLinks.length && 'IntersectionObserver' in window) {
    var map = {};
    var heads = [];
    tocLinks.forEach(function (a) {
      var id = decodeURIComponent(a.getAttribute('href').slice(1));
      var h = document.getElementById(id);
      if (h) { map[id] = a; heads.push(h); }
    });
    var current = null;
    var tocObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          if (current) current.classList.remove('is-active');
          current = map[entry.target.id];
          if (current) current.classList.add('is-active');
        }
      });
    }, { rootMargin: '-90px 0px -70% 0px', threshold: 0 });
    heads.forEach(function (h) { tocObserver.observe(h); });
  }
});


/* ── Privacidade (LGPD) + Google Analytics 4 só após consentimento ── */
(function () {
  'use strict';
  var GA_ID = 'G-84VEXQNQ3C';
  var KEY = 'lcv-consent';
  function get() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function set(v) { try { localStorage.setItem(KEY, v); } catch (e) { /* ignora */ } }

  function loadGA() {
    if (window.__gaLoaded) return;
    window.__gaLoaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('consent', 'default', { analytics_storage: 'granted', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
    window.gtag('js', new Date());
    window.gtag('config', GA_ID, { anonymize_ip: true });
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
    document.head.appendChild(s);
  }

  function build() {
    var box = document.createElement('div');
    box.className = 'lgpd';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-live', 'polite');
    box.setAttribute('aria-label', 'Aviso de privacidade');
    box.hidden = true;
    box.innerHTML =
      '<p class="lgpd-title">Sua privacidade</p>' +
      '<p>Usamos cookies de medição para entender como o site é usado e melhorá-lo. Eles só são ativados se você aceitar. Saiba mais na <a href="/politica-de-privacidade/">Política de Privacidade</a>.</p>' +
      '<div class="lgpd-actions"><button type="button" class="lgpd-btn" data-act="deny">Recusar</button><button type="button" class="lgpd-btn is-primary" data-act="allow">Aceitar</button></div>';
    document.body.appendChild(box);
    box.addEventListener('click', function (e) {
      var act = e.target && e.target.getAttribute && e.target.getAttribute('data-act');
      if (!act) return;
      set(act === 'allow' ? 'granted' : 'denied');
      if (act === 'allow') loadGA();
      box.classList.remove('is-in');
      setTimeout(function () { box.hidden = true; }, 350);
    });
    return box;
  }

  function show(box) {
    box.hidden = false;
    requestAnimationFrame(function () { box.classList.add('is-in'); });
  }

  document.addEventListener('DOMContentLoaded', function () {
    var state = get();
    var box = null;
    if (state === 'granted') loadGA();
    else if (!state) { box = build(); setTimeout(function () { show(box); }, 900); }
    document.addEventListener('click', function (e) {
      var t = e.target.closest && e.target.closest('[data-cookie-settings]');
      if (!t) return;
      if (!box) box = build();
      show(box);
    });
  });
})();
