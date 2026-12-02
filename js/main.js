/* ==========================================================================
   Portfólio — Pedro Paulo Lopes Alves
   JavaScript vanilla: tema, menu mobile, nav ativa, animações de entrada,
   header com blur ao rolar.
   ========================================================================== */
(function () {
  'use strict';

  var root = document.documentElement;

  /* ----------------------------------------------------------------------
     1) Tema (dark/light) com persistência em localStorage
        — o tema inicial já foi aplicado pelo script anti-FOUC no <head>.
     ---------------------------------------------------------------------- */
  var themeToggle = document.getElementById('theme-toggle');
  var themeColorMeta = document.querySelector('meta[name="theme-color"]');

  function syncTheme() {
    var isLight = root.getAttribute('data-theme') === 'light';
    if (themeColorMeta) {
      themeColorMeta.setAttribute('content', isLight ? '#fbf1c7' : '#1d2021');
    }
    if (themeToggle) {
      themeToggle.setAttribute(
        'aria-label',
        isLight ? 'Ativar tema escuro' : 'Ativar tema claro'
      );
    }
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('theme', next); } catch (e) { /* noop */ }
      syncTheme();
    });
  }
  syncTheme();

  /* ----------------------------------------------------------------------
     2) Menu mobile (hambúrguer)
     ---------------------------------------------------------------------- */
  var menuToggle = document.getElementById('menu-toggle');
  var nav = document.getElementById('primary-nav');
  var backdrop = document.getElementById('nav-backdrop');

  function openMenu() {
    nav.classList.add('open');
    backdrop.hidden = false;
    menuToggle.setAttribute('aria-expanded', 'true');
    menuToggle.setAttribute('aria-label', 'Fechar menu');
    document.body.classList.add('nav-open');
    var first = nav.querySelector('.nav-link');
    if (first) { first.focus(); }
  }

  function closeMenu() {
    nav.classList.remove('open');
    backdrop.hidden = true;
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Abrir menu');
    document.body.classList.remove('nav-open');
  }

  if (menuToggle && nav && backdrop) {
    menuToggle.addEventListener('click', function () {
      if (nav.classList.contains('open')) { closeMenu(); } else { openMenu(); }
    });

    backdrop.addEventListener('click', closeMenu);

    // Fecha ao clicar em qualquer link do menu
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) { closeMenu(); }
    });

    // Fecha com Esc
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('open')) {
        closeMenu();
        menuToggle.focus();
      }
    });

    // Garante estado correto ao voltar para desktop
    window.addEventListener('resize', function () {
      if (window.innerWidth > 860 && nav.classList.contains('open')) { closeMenu(); }
    });
  }

  /* ----------------------------------------------------------------------
     3) Header com blur/borda ao rolar
     ---------------------------------------------------------------------- */
  var header = document.getElementById('site-header');
  function onScrollHeader() {
    if (!header) return;
    header.classList.toggle('scrolled', window.scrollY > 10);
  }
  onScrollHeader();
  window.addEventListener('scroll', onScrollHeader, { passive: true });

  /* ----------------------------------------------------------------------
     4) Animações de entrada ao rolar (IntersectionObserver)
     ---------------------------------------------------------------------- */
  var animated = document.querySelectorAll('[data-animate]');
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reduceMotion || !('IntersectionObserver' in window)) {
    // Fallback: mostra tudo imediatamente
    animated.forEach(function (el) { el.classList.add('is-visible'); });
  } else {
    var io = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var el = entry.target;
          // Stagger: atraso conforme a posição entre os irmãos [data-animate] (teto de 5)
          var parent = el.parentElement;
          if (parent) {
            var sibs = Array.prototype.filter.call(parent.children, function (c) {
              return c.hasAttribute('data-animate');
            });
            var idx = Math.min(sibs.indexOf(el), 5);
            if (idx > 0) { el.style.setProperty('--reveal-delay', (idx * 70) + 'ms'); }
          }
          el.classList.add('is-visible');
          observer.unobserve(el);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });

    root.classList.add('reveal-ready');
    animated.forEach(function (el) { io.observe(el); });
  }

  /* ----------------------------------------------------------------------
     5) Link de navegação ativo conforme a seção visível
     ---------------------------------------------------------------------- */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav-link'));
  var sections = navLinks
    .map(function (link) { return document.querySelector(link.getAttribute('href')); })
    .filter(Boolean);

  if (sections.length && 'IntersectionObserver' in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var id = entry.target.getAttribute('id');
        navLinks.forEach(function (link) {
          var active = link.getAttribute('href') === '#' + id;
          if (active) {
            link.setAttribute('aria-current', 'location');
          } else {
            link.removeAttribute('aria-current');
          }
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });

    sections.forEach(function (section) { spy.observe(section); });
  }

  /* ----------------------------------------------------------------------
     6) Ano dinâmico no rodapé
     ---------------------------------------------------------------------- */
  var yearEl = document.getElementById('year');
  if (yearEl) { yearEl.textContent = String(new Date().getFullYear()); }

  /* ----------------------------------------------------------------------
     7) Discord — clique abre meu perfil em nova aba; se o pop-up for
        bloqueado (window.open === null), copia o usuário como fallback.
     ---------------------------------------------------------------------- */
  var copyBtn = document.querySelector('.js-copy-discord');
  if (copyBtn) {
    var labelEl = copyBtn.querySelector('.copy-label');
    var defaultLabel = labelEl ? labelEl.textContent : 'Discord';

    var flashLabel = function (text) {
      if (!labelEl) return;
      labelEl.textContent = text;
      copyBtn.classList.add('copied');
      window.setTimeout(function () {
        labelEl.textContent = defaultLabel;
        copyBtn.classList.remove('copied');
      }, 1600);
    };

    var copyUsername = function () {
      var user = copyBtn.getAttribute('data-username') || '';
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(user).then(
          function () { flashLabel('Copiado!'); },
          function () { flashLabel('Copiado!'); }
        );
      } else {
        var tmp = document.createElement('input');
        tmp.value = user;
        document.body.appendChild(tmp);
        tmp.select();
        try { document.execCommand('copy'); } catch (e) { /* noop */ }
        document.body.removeChild(tmp);
        flashLabel('Copiado!');
      }
    };

    copyBtn.addEventListener('click', function () {
      var userId = copyBtn.getAttribute('data-userid') || '';
      if (userId) {
        var win = window.open('https://discord.com/users/' + userId, '_blank', 'noopener');
        if (win) { return; } // perfil abriu; nada mais a fazer
      }
      copyUsername(); // sem ID ou pop-up bloqueado → fallback
    });
  }

  /* ----------------------------------------------------------------------
     7b) Botão "Enviar e-mail" — abre o compositor do Gmail em nova aba.
         Não depende de app de e-mail padrão (problema comum do mailto:).
         O href mailto: do HTML permanece como fallback sem JS.
     ---------------------------------------------------------------------- */
  var emailBtn = document.querySelector('.js-email');
  if (emailBtn) {
    emailBtn.addEventListener('click', function (e) {
      var href = emailBtn.getAttribute('href') || '';
      var to = href.replace(/^mailto:/i, '').split('?')[0];
      if (!to) { return; }
      var subject = emailBtn.getAttribute('data-subject') || '';
      var url = 'https://mail.google.com/mail/?view=cm&fs=1&to=' +
        encodeURIComponent(to) + '&su=' + encodeURIComponent(subject);
      var win = window.open(url, '_blank', 'noopener');
      // Só impede o mailto: se a aba do Gmail realmente abriu.
      if (win) { e.preventDefault(); }
    });
  }

  /* ----------------------------------------------------------------------
     7c) Progresso de leitura, header que some ao descer, linha do tempo
     ---------------------------------------------------------------------- */
  var progress = document.getElementById('progress');
  var expList = document.querySelector('.exp');
  var expItems = expList ? Array.prototype.slice.call(expList.querySelectorAll('.exp-item')) : [];
  var lastY = window.scrollY;
  var scrollTick = false;

  function onScrollFx() {
    var y = window.scrollY;
    var max = document.documentElement.scrollHeight - window.innerHeight;
    if (progress) { progress.style.setProperty('--scroll', max > 0 ? Math.min(y / max, 1).toFixed(4) : 0); }

    if (header && !reduceMotion) {
      var goingDown = y > lastY + 4;
      var goingUp = y < lastY - 4;
      var menuOpen = nav && nav.classList.contains('open');
      var focusInside = header.contains(document.activeElement);
      if (y < 160 || goingUp || menuOpen || focusInside) {
        header.classList.remove('is-hidden');
      } else if (goingDown) {
        header.classList.add('is-hidden');
      }
    }
    lastY = y;

    if (expList) {
      var r = expList.getBoundingClientRect();
      var p = (window.innerHeight * 0.6 - r.top) / r.height;
      expList.style.setProperty('--p', Math.max(0, Math.min(p, 1)).toFixed(4));
      expItems.forEach(function (item) {
        var ir = item.getBoundingClientRect();
        item.classList.toggle('is-reached', ir.top < window.innerHeight * 0.6);
      });
    }
    scrollTick = false;
  }
  window.addEventListener('scroll', function () {
    if (!scrollTick) { window.requestAnimationFrame(onScrollFx); scrollTick = true; }
  }, { passive: true });
  window.addEventListener('resize', onScrollFx);
  onScrollFx();

  /* ----------------------------------------------------------------------
     7d) Inclinação 3D e spotlight nos cards de projeto (só mouse/caneta,
         sem reduced-motion). Atualiza só variáveis CSS, uma vez por frame.
     ---------------------------------------------------------------------- */
  var fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (fine && !reduceMotion) {
    Array.prototype.forEach.call(document.querySelectorAll('.project'), function (card) {
      var maxTilt = card.classList.contains('feature') ? 2 : 5;
      var raf = 0;
      var evt = null;
      function paint() {
        raf = 0;
        var b = card.getBoundingClientRect();
        var px = (evt.clientX - b.left) / b.width;
        var py = (evt.clientY - b.top) / b.height;
        card.style.setProperty('--ry', ((px - 0.5) * 2 * maxTilt).toFixed(2) + 'deg');
        card.style.setProperty('--rx', ((0.5 - py) * 2 * maxTilt).toFixed(2) + 'deg');
        card.style.setProperty('--mx', (px * 100).toFixed(1) + '%');
        card.style.setProperty('--my', (py * 100).toFixed(1) + '%');
      }
      card.addEventListener('pointermove', function (e) {
        evt = e;
        if (!raf) { raf = window.requestAnimationFrame(paint); }
      });
      card.addEventListener('pointerleave', function () {
        card.style.setProperty('--rx', '0deg');
        card.style.setProperty('--ry', '0deg');
      });
    });
  }

  /* ----------------------------------------------------------------------
     8) Capa alternável do card (arquitetura × dashboard)
        — sem JS os botões ficam ocultos (CSS) e só a primeira imagem aparece.
     ---------------------------------------------------------------------- */
  Array.prototype.forEach.call(document.querySelectorAll('[data-media-toggle]'), function (media) {
    var panels = media.querySelectorAll('[data-media-panel]');
    var buttons = media.querySelectorAll('[data-media-show]');

    Array.prototype.forEach.call(buttons, function (btn) {
      btn.addEventListener('click', function () {
        var target = btn.getAttribute('data-media-show');
        Array.prototype.forEach.call(panels, function (panel) {
          panel.hidden = panel.getAttribute('data-media-panel') !== target;
        });
        Array.prototype.forEach.call(buttons, function (b) {
          b.setAttribute('aria-pressed', String(b === btn));
        });
      });
    });
  });
})();
