/* =========================================
   Main — Nav, Mobile Menu, Shared Behavior

   Works with any visual style. Expects:
   - #nav with .scrolled class for scroll state
   - #navToggle, #navMobile, #navOverlay for mobile menu
   - .nav__mobile-link, .btn inside mobile menu
   ========================================= */

(function () {

  /* ---- Nav Scroll State ---- */

  function initNavScroll() {
    const nav = document.getElementById('nav');
    if (!nav) return;

    let ticking = false;
    window.addEventListener('scroll', () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          nav.classList.toggle('scrolled', window.scrollY > 50);
          ticking = false;
        });
        ticking = true;
      }
    }, { passive: true });
  }

  /* ---- Mobile Menu ---- */

  function initMobileMenu() {
    const toggle = document.getElementById('navToggle');
    const mobile = document.getElementById('navMobile');
    const overlay = document.getElementById('navOverlay');
    if (!toggle || !mobile || !overlay) return;

    function close() {
      toggle.classList.remove('open');
      mobile.classList.remove('open');
      overlay.classList.remove('open');
      document.body.style.overflow = '';
    }

    function open() {
      toggle.classList.add('open');
      mobile.classList.add('open');
      overlay.classList.add('open');
      document.body.style.overflow = 'hidden';
    }

    toggle.addEventListener('click', () => {
      mobile.classList.contains('open') ? close() : open();
    });

    overlay.addEventListener('click', close);

    mobile.querySelectorAll('.nav__mobile-link, .btn').forEach(link => {
      link.addEventListener('click', close);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobile.classList.contains('open')) close();
    });
  }

  /* ---- Smooth Scroll for Anchor Links ---- */

  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', (e) => {
        const id = anchor.getAttribute('href');
        if (id === '#') return;
        const target = document.querySelector(id);
        if (target) {
          e.preventDefault();
          const offset = document.getElementById('nav')?.offsetHeight || 80;
          window.scrollTo({
            top: target.getBoundingClientRect().top + window.scrollY - offset,
            behavior: 'smooth'
          });
        }
      });
    });
  }

  /* ---- Active Nav Link (auto-detect from URL) ---- */

  function setActiveNavLink() {
    const page = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav__link, .nav__mobile-link').forEach(link => {
      const href = link.getAttribute('href');
      link.classList.toggle('active', href === page);
    });
  }

  /* ---- Expandable Content Sections ---- */

  function initExpandables() {
    document.querySelectorAll('[data-expand-toggle]').forEach(toggle => {
      toggle.addEventListener('click', () => {
        const target = toggle.closest('[data-expandable]');
        if (!target) return;
        const content = target.querySelector('[data-expand-content]');
        if (!content) return;

        const isOpen = target.classList.contains('open');
        if (isOpen) {
          content.style.maxHeight = '0';
          target.classList.remove('open');
        } else {
          content.style.maxHeight = content.scrollHeight + 'px';
          target.classList.add('open');
        }
      });
    });
  }

  /* ---- Init ---- */

  function init() {
    initNavScroll();
    initMobileMenu();
    initSmoothScroll();
    setActiveNavLink();
    initExpandables();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
