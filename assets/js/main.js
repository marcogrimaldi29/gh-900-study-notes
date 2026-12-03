document.addEventListener('DOMContentLoaded', () => {
  const menuToggle = document.querySelector('.menu-toggle');
  const sidebar = document.querySelector('.sidebar');
  const overlay = document.querySelector('.sidebar-overlay');
  const backToTop = document.querySelector('.back-to-top');
  const homeFab = document.querySelector('.home-fab');

  if (menuToggle && sidebar && overlay) {
    const isOpen = () => sidebar.classList.contains('open');

    const openDrawer = () => {
      sidebar.classList.add('open');
      overlay.classList.add('show');
      menuToggle.setAttribute('aria-expanded', 'true');
      // The drawer is visible from the first frame of its slide, so focus can
      // move straight in.
      const first = sidebar.querySelector('a, button');
      if (first) first.focus();
    };

    const closeDrawer = (returnFocus) => {
      sidebar.classList.remove('open');
      overlay.classList.remove('show');
      menuToggle.setAttribute('aria-expanded', 'false');
      if (returnFocus) menuToggle.focus();
    };

    menuToggle.addEventListener('click', () => (isOpen() ? closeDrawer(false) : openDrawer()));
    overlay.addEventListener('click', () => closeDrawer(true));

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && isOpen()) {
        e.preventDefault();
        closeDrawer(true);
      }
    });

    sidebar.querySelectorAll('.sidebar-link').forEach(link => {
      link.addEventListener('click', () => closeDrawer(false));
    });

    // Widening past the drawer breakpoint leaves the sidebar in place, so
    // reset the drawer state rather than leave the overlay showing.
    window.matchMedia('(min-width: 901px)').addEventListener('change', (e) => {
      if (e.matches && isOpen()) closeDrawer(false);
    });
  }

  if (backToTop || homeFab) {
    // Both buttons appear together once the reader has scrolled past the fold.
    // Run once on load too, for pages opened part-way down (e.g. a search result).
    const update = () => {
      const show = window.scrollY > 400;
      if (backToTop) backToTop.classList.toggle('visible', show);
      if (homeFab) homeFab.classList.toggle('visible', show);
    };
    window.addEventListener('scroll', update, { passive: true });
    update();
  }

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
      // The button hides at the top of the page, so hand keyboard focus to the
      // logo rather than leave it on a hidden control. preventScroll stops the
      // focus change from cancelling the smooth scroll.
      const logo = document.querySelector('.header-logo');
      if (logo) logo.focus({ preventScroll: true });
    });
  }

  const getSlug = (path) => {
    const clean = path.replace(/index\.html?$/, '').replace(/\/+$/, '');
    const parts = clean.split('/').filter(Boolean);
    return parts.length ? parts[parts.length - 1] : '';
  };

  const currentSlug = getSlug(window.location.pathname);
  document.querySelectorAll('.sidebar-link').forEach(link => {
    const href = link.getAttribute('href');
    if (/^https?:\/\//.test(href)) return;
    if (getSlug(href) === currentSlug) {
      link.classList.add('active');
      link.setAttribute('aria-current', 'page');
    } else {
      link.classList.remove('active');
      link.removeAttribute('aria-current');
    }
  });

  initScrollRegions();
  initCodeRain();
  loadUmami();
});

// ---------- Sideways-scrolling tables and code ----------
// A table or code block wider than its column scrolls inside its own box.
// While it overflows it takes keyboard focus (so the arrow keys can scroll
// it) and is a region named after the nearest heading above it.
function initScrollRegions() {
  const boxes = document.querySelectorAll('.main-content .table-wrap, .main-content pre');
  if (!boxes.length) return;

  const headingFor = (el) => {
    for (let n = el; n && !n.classList?.contains('main-content'); n = n.parentElement) {
      for (let p = n.previousElementSibling; p; p = p.previousElementSibling) {
        if (/^H[1-6]$/.test(p.tagName)) return p.textContent.trim();
        const inner = p.querySelectorAll && p.querySelectorAll('h1, h2, h3, h4, h5, h6');
        if (inner && inner.length) return inner[inner.length - 1].textContent.trim();
      }
    }
    return document.title.split('|')[0].trim();
  };

  const update = (box) => {
    if (box.scrollWidth > box.clientWidth + 1) {
      if (box.getAttribute('tabindex') !== '0') {
        const kind = box.tagName === 'PRE' ? 'Code' : 'Table';
        box.setAttribute('tabindex', '0');
        box.setAttribute('role', 'region');
        box.setAttribute('aria-label', `${kind}: ${headingFor(box)}`);
      }
    } else if (box.hasAttribute('tabindex')) {
      box.removeAttribute('tabindex');
      box.removeAttribute('role');
      box.removeAttribute('aria-label');
    }
  };

  boxes.forEach(update);
  if ('ResizeObserver' in window) {
    const ro = new ResizeObserver((entries) => entries.forEach((e) => update(e.target)));
    boxes.forEach((b) => ro.observe(b));
  } else {
    window.addEventListener('resize', () => boxes.forEach(update));
  }
}

// ---------- UMAMI (cookieless analytics) ----------
// The website ID is injected at deploy time from the UMAMI_WEBSITE_ID secret
// (see .github/workflows/deploy-pages.yml). The placeholder below is split when
// compared so the build-time replace never touches the guard string.
function loadUmami() {
  var id = "__UMAMI_WEBSITE_ID__";
  var unreplaced = "__UMAMI" + "_WEBSITE_ID__";
  if (!id || id === unreplaced) return; // not configured (local dev / secret unset)
  var s = document.createElement("script");
  s.defer = true;
  s.src = "https://cloud.umami.is/script.js";
  s.setAttribute("data-website-id", id);
  document.head.appendChild(s);
}

function initCodeRain() {
  const container = document.querySelector('.code-rain');
  if (!container) return;

  const symbols = ['git', 'clone', 'init', 'add', 'commit', 'push', 'pull',
    'branch', 'merge', 'fetch', 'rebase', 'checkout', 'fork', 'PR', 'issue',
    'main', 'HEAD', 'origin', 'remote', 'stash', 'tag', 'blame', 'diff',
    'README', 'LICENSE', '.gitignore', 'Actions', 'CI/CD', 'YAML', 'workflow',
    '{', '}', '(', ')', ';', '//', '=>', '#', '##', '```', '&&', '||', '...'];

  const columns = Math.floor(window.innerWidth / 40);

  // Under reduced motion the words are placed but never fall. Otherwise the
  // background (rain and clouds) drifts for 5 seconds and then stays put, so
  // nothing keeps moving beside the notes (WCAG 2.2.2 Pause, Stop, Hide).
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduced) {
    window.setTimeout(() => document.documentElement.classList.add('bg-still'), 5000);
  }

  for (let i = 0; i < columns; i++) {
    const col = document.createElement('div');
    col.style.cssText = `
      position: absolute;
      top: ${-Math.random() * 100}%;
      left: ${(i / columns) * 100}%;
      writing-mode: vertical-rl;
      ${reduced ? '' : `animation: rain ${15 + Math.random() * 20}s linear infinite;
      animation-delay: ${-Math.random() * 20}s;`}
    `;

    const count = 8 + Math.floor(Math.random() * 12);
    for (let j = 0; j < count; j++) {
      const span = document.createElement('span');
      span.textContent = symbols[Math.floor(Math.random() * symbols.length)] + ' ';
      col.appendChild(span);
    }
    container.appendChild(col);
  }

  if (!document.querySelector('#rain-keyframes')) {
    const style = document.createElement('style');
    style.id = 'rain-keyframes';
    style.textContent = `@keyframes rain { 0% { transform: translateY(-100%); } 100% { transform: translateY(100vh); } }`;
    document.head.appendChild(style);
  }
}
