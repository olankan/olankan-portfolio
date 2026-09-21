(function () {
  const loader = document.getElementById('loader');
  const menuToggle = document.getElementById('menuToggle');
  const mobileMenu = document.getElementById('mobileMenu');

  function hideLoader() {
    if (!loader || loader.classList.contains('is-hidden')) return;
    loader.classList.add('is-hidden');
    window.setTimeout(() => {
      loader.style.display = 'none';
    }, 600);
  }

  window.addEventListener('load', () => {
    window.setTimeout(hideLoader, 500);
  });
  window.setTimeout(hideLoader, 1800);

  const TOGGLE_MS = 650;

  function setNavTab(tab) {
    document.querySelectorAll('.nav-toggle').forEach((toggle) => {
      toggle.classList.toggle('is-active', toggle.dataset.nav === tab);
    });
    document.querySelectorAll('.nav-indicator-glow, .nav-indicator-pill').forEach((el) => {
      const next = tab === 'info';
      if (el.classList.contains('info') === next) return;
      void el.offsetWidth;
      el.classList.toggle('info', next);
    });
  }

  function showLoader() {
    if (!loader) return;
    loader.style.display = 'flex';
    requestAnimationFrame(() => loader.classList.remove('is-hidden'));
  }

  function goTo(href, isExternal) {
    if (isExternal) {
      window.open(href, '_blank', 'noopener');
      hideLoader();
      return;
    }
    window.location.href = href;
  }

  function navigateWithDelay(event) {
    const link = event.currentTarget;
    const href = link.getAttribute('href');
    const delay = Number(link.dataset.delay || 0);
    const isExternal = link.target === '_blank' || (href && href.startsWith('http'));
    const isNavToggle = link.classList.contains('nav-toggle');

    if (!href || href === '#') return;
    if (!isNavToggle && delay <= 0) return;
    if (isNavToggle && link.classList.contains('is-active')) return;

    event.preventDefault();

    if (isNavToggle) {
      setNavTab(link.dataset.nav);
      window.setTimeout(() => {
        showLoader();
        window.setTimeout(() => goTo(href, isExternal), 200);
      }, TOGGLE_MS);
      return;
    }

    showLoader();
    window.setTimeout(() => goTo(href, isExternal), delay);
  }

  document.querySelectorAll('[data-delay], .nav-toggle').forEach((link) => {
    link.addEventListener('click', navigateWithDelay);
  });

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', () => {
      const open = mobileMenu.classList.toggle('is-open');
      menuToggle.classList.toggle('is-open', open);
      menuToggle.setAttribute('aria-label', open ? 'Close contact menu' : 'Open contact menu');
    });

    document.addEventListener('click', (event) => {
      if (!mobileMenu.classList.contains('is-open')) return;
      if (mobileMenu.contains(event.target) || menuToggle.contains(event.target)) return;
      mobileMenu.classList.remove('is-open');
      menuToggle.classList.remove('is-open');
    });
  }

  const swipe = document.querySelector('.swipe-indicator-wrapper');
  if (swipe) {
    window.addEventListener('scroll', () => {
      swipe.style.opacity = window.scrollY > 40 ? '0' : '';
    }, { passive: true });
  }
})();
