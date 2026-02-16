/* =========================================
   Micro-Interactions — Reusable Module

   Magnetic buttons, tilt cards, floating
   form labels, form validation, filtering.
   Works with any visual style.

   Required HTML patterns:
   - .magnetic-wrap > .btn  (magnetic hover)
   - .card--tilt            (tilt on mousemove)
   - .form-group > .form-group__input/.form-group__textarea (floating labels)
   - #contactForm           (validation)
   - [data-filter] buttons + [data-category] items (filtering)
   ========================================= */

(function () {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---- Magnetic Buttons ---- */

  function initMagneticButtons() {
    if (prefersReducedMotion) return;

    document.querySelectorAll('.magnetic-wrap').forEach(wrap => {
      const btn = wrap.querySelector('.btn');
      if (!btn) return;

      const strength = 0.3;

      wrap.addEventListener('mousemove', (e) => {
        const rect = wrap.getBoundingClientRect();
        const dx = (e.clientX - (rect.left + rect.width / 2)) * strength;
        const dy = (e.clientY - (rect.top + rect.height / 2)) * strength;
        btn.style.transform = `translate(${dx}px, ${dy}px)`;
      });

      wrap.addEventListener('mouseleave', () => {
        btn.style.transform = 'translate(0, 0)';
        btn.style.transition = 'transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)';
        setTimeout(() => { btn.style.transition = ''; }, 400);
      });
    });
  }

  /* ---- Tilt Cards ---- */

  function initTiltCards() {
    if (prefersReducedMotion) return;

    document.querySelectorAll('.card--tilt').forEach(card => {
      const maxTilt = 6;

      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const px = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
        const py = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
        card.style.transform = `perspective(800px) rotateX(${-py * maxTilt}deg) rotateY(${px * maxTilt}deg) scale(1.02)`;
      });

      card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(800px) rotateX(0) rotateY(0) scale(1)';
        card.style.transition = 'transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)';
        setTimeout(() => { card.style.transition = ''; }, 500);
      });
    });
  }

  /* ---- Floating Form Labels ---- */

  function initFloatingLabels() {
    document.querySelectorAll('.form-group__input, .form-group__textarea').forEach(input => {
      if (input.value.trim()) input.classList.add('has-value');

      input.addEventListener('input', () => {
        input.classList.toggle('has-value', !!input.value.trim());
      });

      input.addEventListener('focus', () => {
        input.closest('.form-group')?.classList.remove('error');
      });
    });
  }

  /* ---- Form Validation ---- */

  function initFormValidation() {
    const form = document.getElementById('contactForm');
    if (!form) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let isValid = true;
      const submitBtn = form.querySelector('[type="submit"], .btn--primary');

      form.querySelectorAll('[required]').forEach(field => {
        const group = field.closest('.form-group');
        if (!group) return;

        if (!field.value.trim()) {
          group.classList.add('error');
          isValid = false;
          if (!prefersReducedMotion) {
            group.style.animation = 'none';
            group.offsetHeight;
            group.style.animation = 'shake 0.4s ease';
          }
        } else {
          group.classList.remove('error');
        }

        if (field.type === 'email' && field.value.trim()) {
          if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value)) {
            group.classList.add('error');
            const err = group.querySelector('.form-group__error');
            if (err) err.textContent = 'Please enter a valid email';
            isValid = false;
          }
        }
      });

      if (isValid && submitBtn) {
        const btnText = submitBtn.textContent;
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<span class="spinner"></span>';

        setTimeout(() => {
          submitBtn.textContent = 'Message Sent!';
          form.reset();
          form.querySelectorAll('.has-value').forEach(el => el.classList.remove('has-value'));
          setTimeout(() => {
            submitBtn.textContent = btnText;
            submitBtn.disabled = false;
          }, 3000);
        }, 1500);
      }
    });
  }

  /* ---- Filter System ---- */

  function initFilters() {
    const filterBtns = document.querySelectorAll('[data-filter]');
    const items = document.querySelectorAll('[data-category]');
    if (!filterBtns.length || !items.length) return;

    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const filter = btn.getAttribute('data-filter');

        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        items.forEach(item => {
          const cats = item.getAttribute('data-category').split(' ');
          const show = filter === 'all' || cats.includes(filter);

          if (show) {
            item.style.display = '';
            item.style.opacity = '0';
            item.style.transform = 'scale(0.95)';
            requestAnimationFrame(() => {
              requestAnimationFrame(() => {
                item.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
                item.style.opacity = '1';
                item.style.transform = 'scale(1)';
              });
            });
          } else {
            item.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
            item.style.opacity = '0';
            item.style.transform = 'scale(0.95)';
            setTimeout(() => { item.style.display = 'none'; }, 300);
          }
        });
      });
    });
  }

  /* ---- Scroll Hint Auto-Hide ---- */

  function initScrollHint() {
    const hint = document.getElementById('scrollHint');
    if (!hint) return;
    let hidden = false;
    window.addEventListener('scroll', () => {
      if (!hidden && window.scrollY > 100) {
        hint.style.opacity = '0';
        hidden = true;
      }
    }, { passive: true });
  }

  /* ---- Init ---- */

  function init() {
    initMagneticButtons();
    initTiltCards();
    initFloatingLabels();
    initFormValidation();
    initFilters();
    initScrollHint();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  // Inject shake keyframe for form validation
  const s = document.createElement('style');
  s.textContent = '@keyframes shake{0%,100%{transform:translateX(0)}20%{transform:translateX(-6px)}40%{transform:translateX(6px)}60%{transform:translateX(-4px)}80%{transform:translateX(4px)}}';
  document.head.appendChild(s);
})();
