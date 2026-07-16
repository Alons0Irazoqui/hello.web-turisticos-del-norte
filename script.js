(() => {
  'use strict';

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Loader ---------- */
  const loader = document.getElementById('loader');
  const hideLoader = () => {
    if (!loader) return;
    loader.classList.add('hide');
    document.body.style.overflow = '';
  };
  document.body.style.overflow = 'hidden';
  window.addEventListener('load', () => {
    setTimeout(hideLoader, reduceMotion ? 200 : 1400);
  });
  // Safety net in case 'load' never fires cleanly
  setTimeout(hideLoader, 4500);

  /* ---------- Nav scroll state ---------- */
  const nav = document.getElementById('nav');
  const onScroll = () => {
    if (window.scrollY > 40) nav.classList.add('scrolled');
    else nav.classList.remove('scrolled');
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- Mobile menu ---------- */
  const ham = document.getElementById('ham');
  const mob = document.getElementById('mob');
  ham.addEventListener('click', () => {
    const open = mob.classList.toggle('open');
    ham.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  });
  mob.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    mob.classList.remove('open');
    ham.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }));

  /* ---------- Heading word-cascade reveal ---------- */
  // Runs before the generic .rev observer below so split headings are
  // removed from the plain fade-up pool and don't get double-observed.
  if (!reduceMotion) {
    // .statement-quote is excluded: its gradient-fill text (background-clip:text)
    // would go invisible if split into child spans, since color:transparent inherits
    // down but the background-clip paint doesn't follow onto nested elements.
    const headings = document.querySelectorAll('.heading');
    headings.forEach(el => {
      if (el.children.length > 0) return; // skip headings with nested markup (e.g. route arrow icon)
      const words = el.textContent.trim().split(/\s+/);
      el.textContent = '';
      el.classList.remove('rev');
      el.classList.add('split-title');
      words.forEach((word, i) => {
        const mask = document.createElement('span');
        mask.className = 'word-mask';
        const inner = document.createElement('span');
        inner.className = 'word-inner';
        inner.textContent = word;
        inner.style.transitionDelay = `${i * 50}ms`;
        mask.appendChild(inner);
        el.appendChild(mask);
        if (i < words.length - 1) el.appendChild(document.createTextNode(' '));
      });
    });

    if ('IntersectionObserver' in window) {
      const tio = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            tio.unobserve(entry.target);
          }
        });
      }, { threshold: 0.2, rootMargin: '0px 0px -60px 0px' });
      document.querySelectorAll('.split-title').forEach(el => tio.observe(el));
    }
  }

  /* ---------- Scroll reveal ---------- */
  const revEls = document.querySelectorAll('.rev');
  if ('IntersectionObserver' in window && !reduceMotion) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });
    revEls.forEach(el => io.observe(el));
  } else {
    revEls.forEach(el => el.classList.add('is-visible'));
  }

  /* ---------- Hero typewriter ---------- */
  const typeEl = document.getElementById('heroType');
  if (typeEl) {
    const text = typeEl.getAttribute('data-text') || '';
    if (reduceMotion) {
      typeEl.textContent = text;
    } else {
      let i = 0;
      const speed = 42;
      const startDelay = 900;
      const type = () => {
        if (i <= text.length) {
          typeEl.textContent = text.slice(0, i);
          i++;
          setTimeout(type, speed);
        }
      };
      setTimeout(type, startDelay);
    }
  }

  /* ---------- Counters ---------- */
  const animateCount = (el, target, prefix, suffix, duration = 1600) => {
    const start = performance.now();
    const step = (now) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      const val = Math.round(target * eased);
      el.textContent = `${prefix}${val}${suffix}`;
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  const counterTargets = [
    ...document.querySelectorAll('[data-hero-count]'),
    ...document.querySelectorAll('[data-count]')
  ];

  if ('IntersectionObserver' in window) {
    const cio = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const raw = el.getAttribute('data-hero-count') ?? el.getAttribute('data-count');
        const target = parseInt(raw, 10);
        const prefix = el.getAttribute('data-prefix') || '';
        const suffix = el.getAttribute('data-suffix') || '';
        if (!isNaN(target)) {
          if (reduceMotion) el.textContent = `${prefix}${target}${suffix}`;
          else animateCount(el, target, prefix, suffix);
        }
        cio.unobserve(el);
      });
    }, { threshold: 0.4 });
    counterTargets.forEach(el => cio.observe(el));
  }

  /* ---------- Hero particle canvas ---------- */
  const canvas = document.getElementById('pcanvas');
  if (canvas && !reduceMotion) {
    const ctx = canvas.getContext('2d');
    let w, h, particles;
    const DENSITY = 14000;

    const resize = () => {
      const hero = document.getElementById('hero');
      w = canvas.width = hero.offsetWidth;
      h = canvas.height = hero.offsetHeight;
      const count = Math.min(70, Math.floor((w * h) / DENSITY));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        r: Math.random() * 1.6 + 0.6
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = 'rgba(227,197,103,0.55)';
      particles.forEach(p => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      });
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const a = particles[i], b = particles[j];
          const dx = a.x - b.x, dy = a.y - b.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 130) {
            ctx.strokeStyle = `rgba(201,162,39,${0.14 * (1 - dist / 130)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }
      requestAnimationFrame(draw);
    };

    resize();
    draw();
    window.addEventListener('resize', resize);
  }

  /* ---------- Reservation form -> WhatsApp ---------- */
  const PRINCIPAL_WA = '529222030583';
  const form = document.getElementById('cForm');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = new FormData(form);
      const nombre = (data.get('nombre') || '').toString().trim();
      const telefono = (data.get('telefono') || '').toString().trim();
      const ruta = (data.get('ruta') || '').toString().trim();
      const fecha = (data.get('fecha') || '').toString().trim();
      const pasajeros = (data.get('pasajeros') || '').toString().trim();
      const mensaje = (data.get('mensaje') || '').toString().trim();

      if (!nombre || !telefono || !ruta || !fecha || !pasajeros) {
        form.reportValidity();
        return;
      }

      const lines = [
        'Hola, quiero reservar un viaje con Turísticos del Norte.',
        `Nombre: ${nombre}`,
        `Teléfono: ${telefono}`,
        `Ruta/destino: ${ruta}`,
        `Fecha de viaje: ${fecha}`,
        `Pasajeros: ${pasajeros}`
      ];
      if (mensaje) lines.push(`Comentarios: ${mensaje}`);

      const url = `https://wa.me/${PRINCIPAL_WA}?text=${encodeURIComponent(lines.join('\n'))}`;
      window.open(url, '_blank', 'noopener,noreferrer');
    });
  }
})();
