(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* ── Mouse-driven background glow ── */
  const setMouseGlow = () => {
    if (reduceMotion) return;
    let ticking = false;
    window.addEventListener('pointermove', (e) => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const x = (e.clientX / window.innerWidth) * 100;
        const y = (e.clientY / window.innerHeight) * 100;
        document.documentElement.style.setProperty('--mouse-x', `${x.toFixed(1)}%`);
        document.documentElement.style.setProperty('--mouse-y', `${y.toFixed(1)}%`);
        ticking = false;
      });
    }, { passive: true });
  };

  /* ── Staggered reveal on scroll ── */
  const setupReveal = () => {
    const targets = document.querySelectorAll(
      '.topbar, .hero-copy, .hero-aside, .card, .market-card, .listing-card, .scheme-card, .mini, .gallery-card, .auth-lite-card, .auth-lite-visual'
    );
    targets.forEach((el, i) => {
      if (el.classList.contains('reveal-target') || el.classList.contains('ui-reveal')) return;
      el.classList.add('ui-reveal');
      el.style.setProperty('--stagger', `${Math.min(i, 12) * 40}ms`);
    });

    const nodes = document.querySelectorAll('.ui-reveal');
    if (!nodes.length) return;
    if (reduceMotion) { nodes.forEach(el => el.classList.add('is-visible')); return; }

    const obs = new IntersectionObserver((entries, o) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        o.unobserve(entry.target);
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -6% 0px' });
    nodes.forEach(el => obs.observe(el));
  };

  /* ── Shimmer on hover ── */
  const setupShimmer = () => {
    document.querySelectorAll('.btn, .wa, .about-contact-btn').forEach(el =>
      el.classList.add('fx-shimmer')
    );
  };

  /* ── 3D Tilt on cards ── */
  const setupTilt = () => {
    if (reduceMotion || !canHover) return;
    const els = document.querySelectorAll(
      '.card, .market-card, .listing-card, .gallery-card, .hero-aside, .auth-lite-card'
    );
    els.forEach(el => {
      el.classList.add('interactive-tilt');
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        el.style.setProperty('--tilt-x', `${((0.5 - py) * 5).toFixed(2)}deg`);
        el.style.setProperty('--tilt-y', `${((px - 0.5) * 7).toFixed(2)}deg`);
      });
      el.addEventListener('pointerleave', () => {
        el.style.setProperty('--tilt-x', '0deg');
        el.style.setProperty('--tilt-y', '0deg');
      });
    });
  };

  /* ── Ripple click effect ── */
  const setupRipple = () => {
    if (reduceMotion) return;
    document.addEventListener('click', (e) => {
      const btn = e.target.closest('.btn, .action-btn, .wa, .auth-lite-primary, .auth-lite-tab');
      if (!btn) return;
      const rect = btn.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const ripple = document.createElement('span');
      ripple.className = 'ripple-effect';
      ripple.style.cssText = `width:${size}px;height:${size}px;left:${e.clientX - rect.left - size / 2}px;top:${e.clientY - rect.top - size / 2}px;`;
      btn.style.position = 'relative';
      btn.style.overflow = 'hidden';
      btn.appendChild(ripple);
      ripple.addEventListener('animationend', () => ripple.remove());
    });
  };

  /* ── Magnetic button hover ── */
  const setupMagnetic = () => {
    if (reduceMotion || !canHover) return;
    document.querySelectorAll('.hero-cta .btn, .auth-lite-primary').forEach(btn => {
      btn.addEventListener('pointermove', (e) => {
        const r = btn.getBoundingClientRect();
        const x = ((e.clientX - r.left) / r.width - 0.5) * 6;
        const y = ((e.clientY - r.top) / r.height - 0.5) * 4;
        btn.style.transform = `translate(${x}px, ${y}px)`;
      });
      btn.addEventListener('pointerleave', () => {
        btn.style.transform = '';
      });
    });
  };

  /* ── Smooth number counter animation ── */
  const setupCounters = () => {
    if (reduceMotion) return;
    const counters = document.querySelectorAll('.mini strong, [data-count]');
    if (!counters.length) return;

    const animateCount = (el) => {
      const text = el.textContent.trim();
      const match = text.match(/^([\d,]+)/);
      if (!match) return;
      const target = parseInt(match[1].replace(/,/g, ''), 10);
      if (isNaN(target) || target === 0) return;
      const suffix = text.replace(match[1], '');
      const duration = 1200;
      const start = performance.now();
      el.dataset.counted = '1';

      const step = (now) => {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.round(target * eased);
        el.textContent = current.toLocaleString() + suffix;
        if (progress < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };

    const obs = new IntersectionObserver((entries, o) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        if (!entry.target.dataset.counted) animateCount(entry.target);
        o.unobserve(entry.target);
      });
    }, { threshold: 0.3 });
    counters.forEach(el => obs.observe(el));
  };

  /* ── Hero gradient flow ── */
  const setupGradientFlow = () => {
    if (reduceMotion) return;
    const hero = document.querySelector('.hero');
    if (!hero) return;
    const flow = document.createElement('div');
    flow.className = 'hero-gradient-flow';
    hero.insertBefore(flow, hero.firstChild);
  };

  /* ── Floating particles in hero ── */
  const setupParticles = () => {
    if (reduceMotion) return;
    const hero = document.querySelector('.hero');
    if (!hero) return;
    for (let i = 0; i < 8; i++) {
      const p = document.createElement('div');
      p.className = 'particle';
      const size = 4 + Math.random() * 8;
      p.style.cssText = `
        width:${size}px; height:${size}px;
        left:${5 + Math.random() * 90}%;
        top:${10 + Math.random() * 75}%;
        background: rgba(255,255,255,${0.08 + Math.random() * 0.12});
        --float-duration: ${5 + Math.random() * 6}s;
        --float-delay: ${Math.random() * 4}s;
        z-index: 1;
      `;
      hero.appendChild(p);
    }
  };

  /* ── Parallax scroll on hero ── */
  const setupParallax = () => {
    if (reduceMotion) return;
    const hero = document.querySelector('.hero');
    if (!hero) return;
    let ticking = false;
    window.addEventListener('scroll', () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        if (y < window.innerHeight) {
          hero.style.backgroundPositionY = `${y * 0.25}px`;
        }
        ticking = false;
      });
    }, { passive: true });
  };

  /* ── Scroll-to-top button ── */
  const setupScrollTop = () => {
    const existing = document.querySelector('.scroll-top-btn');
    if (existing) return;
    const btn = document.createElement('button');
    btn.className = 'scroll-top-btn';
    btn.innerHTML = '↑';
    btn.setAttribute('aria-label', 'Scroll to top');
    document.body.appendChild(btn);

    let ticking = false;
    window.addEventListener('scroll', () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        btn.classList.toggle('is-visible', window.scrollY > 400);
        ticking = false;
      });
    }, { passive: true });

    btn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  };

  /* ── Init ── */
  const init = () => {
    setMouseGlow();
    setupReveal();
    setupShimmer();
    setupTilt();
    setupRipple();
    setupMagnetic();
    setupCounters();
    setupGradientFlow();
    setupParticles();
    setupParallax();
    setupScrollTop();
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();
