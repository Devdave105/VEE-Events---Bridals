/* ============================================================
   VEE Events & Bridals — Main JavaScript
   ============================================================ */

(function () {
  'use strict';

  /* ===== PRELOADER ===== */
  const preloader = document.getElementById('preloader');
  const preText   = preloader ? preloader.querySelector('.pre-script') : null;
  const msgs      = ['VEE Events & Bridals', 'Luxury or Nothing', 'Your Dream Day Awaits'];
  let mi = 0;

  if (preText) {
    const cycle = setInterval(() => {
      mi = (mi + 1) % msgs.length;
      preText.style.opacity = '0';
      setTimeout(() => { preText.textContent = msgs[mi]; preText.style.opacity = '1'; }, 220);
    }, 950);

    window.addEventListener('load', () => {
      clearInterval(cycle);
      setTimeout(() => {
        preloader.classList.add('fade-out');
        setTimeout(() => { preloader.style.display = 'none'; initReveal(); }, 700);
      }, 1100);
    });
  }

  /* ===== NAVBAR ===== */
  const navbar    = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('nav-links');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  }, { passive: true });

  hamburger.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    hamburger.classList.toggle('open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  });

  document.querySelectorAll('.nav-link').forEach(l => {
    l.addEventListener('click', () => {
      navLinks.classList.remove('open');
      hamburger.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  document.addEventListener('click', e => {
    if (!navbar.contains(e.target) && navLinks.classList.contains('open')) {
      navLinks.classList.remove('open');
      hamburger.classList.remove('open');
      document.body.style.overflow = '';
    }
  });

  /* ===== BACK TO TOP ===== */
  const btt = document.getElementById('back-to-top');
  window.addEventListener('scroll', () => {
    btt.classList.toggle('visible', window.scrollY > 400);
  }, { passive: true });
  btt.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  /* ===== SMOOTH SCROLL ===== */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const t = document.querySelector(a.getAttribute('href'));
      if (t) { e.preventDefault(); window.scrollTo({ top: t.offsetTop - 80, behavior: 'smooth' }); }
    });
  });

  /* ===== ACTIVE NAV ===== */
  const sections = document.querySelectorAll('section[id]');
  window.addEventListener('scroll', () => {
    let cur = '';
    sections.forEach(s => { if (window.scrollY >= s.offsetTop - 120) cur = s.id; });
    document.querySelectorAll('.nav-link:not(.nav-cta)').forEach(l => {
      l.classList.toggle('active', l.getAttribute('href') === `#${cur}`);
    });
  }, { passive: true });

  /* ===== COUNTERS ===== */
  let counted = false;
  function animateCount(el, target, dur) {
    let start = 0, step = target / (dur / 16);
    const go = () => {
      start = Math.min(start + step, target);
      el.textContent = Math.floor(start).toLocaleString();
      if (start < target) requestAnimationFrame(go);
    };
    requestAnimationFrame(go);
  }
  function checkCounters() {
    if (counted) return;
    const block = document.querySelector('.about-stats');
    if (!block) return;
    if (block.getBoundingClientRect().top < window.innerHeight - 80) {
      counted = true;
      document.querySelectorAll('.astat-n[data-target]').forEach(el => {
        animateCount(el, parseInt(el.dataset.target, 10), 2000);
      });
    }
  }
  window.addEventListener('scroll', checkCounters, { passive: true });
  setTimeout(checkCounters, 1600);

  /* ===== SCROLL REVEAL ===== */
  function initReveal() {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } });
    }, { threshold: 0.1 });
    document.querySelectorAll('.reveal').forEach(el => obs.observe(el));

    /* auto-tag cards */
    const auto = document.querySelectorAll('.svc-card, .rev-card, .why-card, .blog-card, .gal-item, .s-card');
    auto.forEach(el => { el.classList.add('reveal'); obs.observe(el); });
  }

  /* ===== GALLERY FILTER ===== */
  document.querySelectorAll('.gf-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.gf-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const f = btn.dataset.filter;
      document.querySelectorAll('.gal-item').forEach(item => {
        const show = f === 'all' || item.dataset.cat === f;
        item.classList.toggle('hide', !show);
        if (show) item.style.animation = 'fadeUp 0.4s ease both';
      });
    });
  });

  /* ===== TICKER PAUSE ===== */
  const ticker = document.querySelector('.ticker-inner');
  if (ticker) {
    ticker.addEventListener('mouseenter', () => ticker.style.animationPlayState = 'paused');
    ticker.addEventListener('mouseleave', () => ticker.style.animationPlayState = 'running');
  }

  /* ===== BOOKING FORM ===== */
  const bookBtn   = document.getElementById('book-btn');
  const formWrap  = document.getElementById('form-wrap');
  const formSucc  = document.getElementById('form-success');
  const btnText   = document.getElementById('btn-text');
  const btnSpin   = document.getElementById('btn-spin');

  if (bookBtn) {
    bookBtn.addEventListener('click', () => {
      const name    = document.getElementById('b-name').value.trim();
      const phone   = document.getElementById('b-phone').value.trim();
      const email   = document.getElementById('b-email').value.trim();
      const service = document.getElementById('b-service').value;
      const date    = document.getElementById('b-date').value;

      const fields = [
        { id: 'b-name',    ok: !!name },
        { id: 'b-phone',   ok: !!phone },
        { id: 'b-email',   ok: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) },
        { id: 'b-service', ok: !!service },
        { id: 'b-date',    ok: !!date },
      ];

      let valid = true;
      fields.forEach(f => {
        const el = document.getElementById(f.id);
        if (!f.ok) {
          el.style.borderColor = '#c0526f';
          el.addEventListener('input', () => el.style.borderColor = '', { once: true });
          valid = false;
        }
      });
      if (!valid) return;

      btnText.classList.add('hidden');
      btnSpin.classList.remove('hidden');
      bookBtn.disabled = true;

      setTimeout(() => {
        formWrap.classList.add('hidden');
        formSucc.classList.remove('hidden');
        document.querySelector('.booking-card h3').textContent = 'Request Received!';
      }, 2000);
    });
  }

  /* ===== HERO PARALLAX ===== */
  const heroImg = document.querySelector('.hero-img');
  if (heroImg && window.innerWidth > 900) {
    window.addEventListener('scroll', () => {
      heroImg.style.transform = `translateY(${window.scrollY * 0.3}px)`;
    }, { passive: true });
  }

})();