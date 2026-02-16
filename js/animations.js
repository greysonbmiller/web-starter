/* =========================================
   Scroll Animations — Reusable Module

   Intersection Observer-based scroll reveals,
   count-up numbers, and timeline activation.
   Works with any visual style.

   Required CSS classes:
   - .reveal          (base: opacity 0)
   - .reveal.visible  (revealed: opacity 1, transform none)
   - .reveal--up/down/left/right/scale (direction variants)
   - .stagger-1 through .stagger-6 (transition-delay)
   - .hero-line / .hero-line.visible (hero text reveal)
   - .accent-line / .accent-line.visible (animated line)
   - .count-up[data-target] (number animation)
   - .timeline / .timeline__step.active (step activation)
   ========================================= */

(function () {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReducedMotion) {
    document.querySelectorAll('.reveal, .hero-line, .accent-line').forEach(el => {
      el.classList.add('visible');
    });
    return;
  }

  /* ---- Scroll Reveal ---- */

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -60px 0px'
  });

  function observeReveals() {
    document.querySelectorAll('.reveal, .accent-line').forEach(el => {
      revealObserver.observe(el);
    });
  }

  /* ---- Hero Line Reveal ---- */

  function revealHeroLines() {
    const heroLines = document.querySelectorAll('.hero-line');
    if (!heroLines.length) return;
    setTimeout(() => {
      heroLines.forEach(line => line.classList.add('visible'));
    }, 300);
  }

  /* ---- Count-Up Animation ---- */

  function animateCountUp(el) {
    const target = parseFloat(el.getAttribute('data-target'));
    if (isNaN(target)) return;

    const suffix = el.getAttribute('data-suffix') || '';
    const prefix = el.getAttribute('data-prefix') || '';
    const decimals = (target % 1 !== 0) ? 1 : 0;
    const duration = 2000;
    const startTime = performance.now();

    function easeOutCubic(t) {
      return 1 - Math.pow(1 - t, 3);
    }

    function update(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const current = easeOutCubic(progress) * target;

      el.textContent = prefix + (decimals ? current.toFixed(decimals) : Math.round(current).toLocaleString()) + suffix;

      if (progress < 1) {
        requestAnimationFrame(update);
      }
    }

    requestAnimationFrame(update);
  }

  const countUpObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCountUp(entry.target);
        countUpObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  function observeCountUps() {
    document.querySelectorAll('.count-up').forEach(el => {
      const prefix = el.getAttribute('data-prefix') || '';
      const suffix = el.getAttribute('data-suffix') || '';
      el.textContent = prefix + '0' + suffix;
      countUpObserver.observe(el);
    });
  }

  /* ---- Timeline Step Activation ---- */

  const timelineObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const steps = entry.target.querySelectorAll('.timeline__step');
        steps.forEach((step, i) => {
          setTimeout(() => step.classList.add('active'), i * 200);
        });
        timelineObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  function observeTimelines() {
    document.querySelectorAll('.timeline').forEach(el => {
      timelineObserver.observe(el);
    });
  }

  /* ---- Scroll Progress Bar ---- */

  function initScrollProgress() {
    const bar = document.getElementById('scrollProgress');
    if (!bar) return;

    let ticking = false;
    window.addEventListener('scroll', () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const progress = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
          bar.style.width = progress + '%';
          ticking = false;
        });
        ticking = true;
      }
    }, { passive: true });
  }

  /* ---- Init ---- */

  function init() {
    observeReveals();
    revealHeroLines();
    observeCountUps();
    observeTimelines();
    initScrollProgress();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
