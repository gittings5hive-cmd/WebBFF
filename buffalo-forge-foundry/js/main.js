// ============================================================
// BUFFALO FORGE & FOUNDRY — shared site behavior
// ============================================================
(function () {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---- Mobile nav toggle ----
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      navToggle.textContent = isOpen ? '✕' : '☰';
    });
    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        navToggle.textContent = '☰';
      });
    });
  }

  // ---- Active nav link ----
  const currentPage = (location.pathname.split('/').pop() || 'index.html');
  document.querySelectorAll('.nav-links a').forEach((link) => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  // ---- Scroll reveal ----
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  // ---- Ember particle animation (hero only) ----
  const canvas = document.getElementById('embers');
  if (canvas && !prefersReducedMotion) {
    const ctx = canvas.getContext('2d');
    let particles = [];
    let w, h, rafId;

    function resize() {
      const rect = canvas.parentElement.getBoundingClientRect();
      w = canvas.width = rect.width;
      h = canvas.height = rect.height;
    }

    function makeParticle() {
      return {
        x: Math.random() * w,
        y: h + Math.random() * 40,
        r: 1 + Math.random() * 2.4,
        speed: 0.4 + Math.random() * 1.1,
        drift: (Math.random() - 0.5) * 0.6,
        life: 0,
        maxLife: 240 + Math.random() * 200,
        hue: Math.random() > 0.5 ? '232,89,12' : '242,169,59',
      };
    }

    function init() {
      resize();
      const count = Math.min(48, Math.floor(w / 22));
      particles = Array.from({ length: count }, () => {
        const p = makeParticle();
        p.y = Math.random() * h; // stagger initial positions
        p.life = Math.random() * p.maxLife;
        return p;
      });
    }

    function step() {
      ctx.clearRect(0, 0, w, h);
      particles.forEach((p) => {
        p.y -= p.speed;
        p.x += p.drift;
        p.life += 1;
        const fadeIn = Math.min(1, p.life / 30);
        const fadeOut = Math.min(1, (p.maxLife - p.life) / 60);
        const alpha = Math.max(0, Math.min(fadeIn, fadeOut)) * 0.85;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.hue},${alpha})`;
        ctx.shadowColor = `rgba(${p.hue},${alpha})`;
        ctx.shadowBlur = 6;
        ctx.fill();

        if (p.life >= p.maxLife || p.y < -20) {
          Object.assign(p, makeParticle());
        }
      });
      rafId = requestAnimationFrame(step);
    }

    init();
    step();
    window.addEventListener('resize', () => {
      cancelAnimationFrame(rafId);
      init();
      step();
    });
  }

  // ---- Contact form (UI-only; wire to a real endpoint later) ----
  const form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const submitBtn = form.querySelector('button[type="submit"]');
      const originalText = submitBtn.textContent;
      submitBtn.textContent = 'Sending…';
      submitBtn.disabled = true;

      // Placeholder for real submission logic (e.g. fetch to an email/Stripe endpoint).
      setTimeout(() => {
        form.reset();
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
        const success = document.getElementById('form-success');
        if (success) {
          success.classList.add('show');
          success.setAttribute('tabindex', '-1');
          success.focus();
        }
      }, 700);
    });
  }
})();
