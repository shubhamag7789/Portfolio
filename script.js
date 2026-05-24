/* ===== PORTFOLIO SCRIPT — Shubham Agarwal ===== */
'use strict';

/* ===== CUSTOM CURSOR ===== */
(function initCursor() {
  const dot  = document.getElementById('cursorDot');
  const ring = document.getElementById('cursorRing');
  if (!dot || !ring) return;

  let mouseX = 0, mouseY = 0, ringX = 0, ringY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.transform = `translate(${mouseX - 4}px, ${mouseY - 4}px)`;
  });

  (function animateRing() {
    ringX += (mouseX - ringX) * 0.1;
    ringY += (mouseY - ringY) * 0.1;
    ring.style.transform = `translate(${ringX - 18}px, ${ringY - 18}px)`;
    requestAnimationFrame(animateRing);
  })();

  document.addEventListener('mouseleave', () => { dot.style.opacity = '0'; ring.style.opacity = '0'; });
  document.addEventListener('mouseenter', () => { dot.style.opacity = '1'; ring.style.opacity = '0.7'; });
})();

/* ===== PARTICLE CANVAS ===== */
(function initParticles() {
  const canvas = document.getElementById('particleCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H, particles;
  const COUNT = 90, MAX_DIST = 130;

  function resize() { W = canvas.width = window.innerWidth; H = canvas.height = window.innerHeight; }

  function makeParticle() {
    return {
      x: Math.random() * W, y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.45, vy: (Math.random() - 0.5) * 0.45,
      r: Math.random() * 1.8 + 0.8,
      color: Math.random() > 0.6 ? '57,255,20' : '0,245,255',
      alpha: Math.random() * 0.5 + 0.25,
    };
  }

  function init() { particles = Array.from({ length: COUNT }, makeParticle); }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0) p.x = W; if (p.x > W) p.x = 0;
      if (p.y < 0) p.y = H; if (p.y > H) p.y = 0;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${p.color},${p.alpha})`;
      ctx.fill();
      for (let j = i + 1; j < particles.length; j++) {
        const q = particles[j];
        const dx = p.x - q.x, dy = p.y - q.y;
        const d = Math.sqrt(dx * dx + dy * dy);
        if (d < MAX_DIST) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y);
          ctx.strokeStyle = `rgba(0,245,255,${(1 - d / MAX_DIST) * 0.22})`;
          ctx.lineWidth = 0.7; ctx.stroke();
        }
      }
    }
    requestAnimationFrame(draw);
  }

  resize(); init(); draw();
  let t; window.addEventListener('resize', () => { clearTimeout(t); t = setTimeout(() => { resize(); init(); }, 200); });
})();

/* ===== MATRIX RAIN ===== */
(function initMatrix() {
  const canvas = document.getElementById('matrixCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const CHARS = 'アイウエオカキクケコサシスセソタチツテトナニヌネノ0123456789ABCDEF<>{}[]//';
  let W, H, cols, drops;
  const FS = 13;

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
    cols = Math.floor(W / FS);
    drops = Array(cols).fill(1);
  }

  function draw() {
    ctx.fillStyle = 'rgba(2,8,24,0.06)';
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#00F5FF';
    ctx.font = `${FS}px Share Tech Mono, monospace`;
    for (let i = 0; i < drops.length; i++) {
      ctx.fillStyle = drops[i] * FS < H * 0.3 ? '#39FF14' : '#00F5FF';
      ctx.globalAlpha = 0.6;
      ctx.fillText(CHARS[Math.floor(Math.random() * CHARS.length)], i * FS, drops[i] * FS);
      ctx.globalAlpha = 1;
      if (drops[i] * FS > H && Math.random() > 0.975) drops[i] = 0;
      drops[i]++;
    }
    requestAnimationFrame(draw);
  }

  resize(); draw();
  let t; window.addEventListener('resize', () => { clearTimeout(t); t = setTimeout(resize, 200); });
})();

/* ===== TYPEWRITER ===== */
(function initTypewriter() {
  const el = document.getElementById('typewriter');
  if (!el) return;
  const phrases = ['Full-Stack Developer', 'AI Builder', 'Systems Programmer', 'Backend Engineer', 'B.Tech CSE 2027'];
  let pIdx = 0, cIdx = 0, deleting = false;

  function type() {
    const cur = phrases[pIdx];
    if (!deleting) {
      el.textContent = cur.slice(0, ++cIdx);
      if (cIdx === cur.length) { deleting = true; setTimeout(type, 2000); return; }
    } else {
      el.textContent = cur.slice(0, --cIdx);
      if (cIdx === 0) { deleting = false; pIdx = (pIdx + 1) % phrases.length; setTimeout(type, 400); return; }
    }
    setTimeout(type, deleting ? 38 : 78);
  }
  setTimeout(type, 900);
})();

/* ===== UPTIME COUNTER ===== */
(function initUptime() {
  const el = document.getElementById('uptime');
  if (!el) return;
  const start = new Date('2023-08-01T00:00:00');
  function update() {
    const diff = Date.now() - start;
    const d = Math.floor(diff / 86400000);
    const h = Math.floor((diff % 86400000) / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    el.textContent = `${d}d ${h}h ${m}m`;
  }
  update(); setInterval(update, 60000);
})();

/* ===== NAVBAR SCROLL ===== */
(function initNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => { navbar.classList.toggle('scrolled', window.scrollY > 50); ticking = false; });
      ticking = true;
    }
  }, { passive: true });
})();

/* ===== HAMBURGER ===== */
(function initHamburger() {
  const btn   = document.getElementById('hamburger');
  const links = document.getElementById('navLinks');
  if (!btn || !links) return;
  btn.addEventListener('click', () => {
    const open = btn.classList.toggle('open');
    links.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', String(open));
  });
  links.querySelectorAll('.nav-link').forEach(l => l.addEventListener('click', () => {
    btn.classList.remove('open'); links.classList.remove('open'); btn.setAttribute('aria-expanded', 'false');
  }));
  document.addEventListener('click', (e) => {
    if (!document.querySelector('.navbar').contains(e.target)) {
      btn.classList.remove('open'); links.classList.remove('open'); btn.setAttribute('aria-expanded', 'false');
    }
  });
})();

/* ===== SMOOTH SCROLL ===== */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', (e) => {
    const target = document.querySelector(a.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = (document.getElementById('navbar')?.offsetHeight || 60) + 28;
    window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - offset, behavior: 'smooth' });
  });
});

/* ===== SCROLL REVEAL (Intersection Observer) ===== */
(function initReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!els.length) return;
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const siblings = Array.from(entry.target.parentElement.querySelectorAll('.reveal:not(.visible)'));
      const delay = Math.min(siblings.indexOf(entry.target) * 90, 450);
      setTimeout(() => entry.target.classList.add('visible'), delay);
      obs.unobserve(entry.target);
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
  els.forEach(el => obs.observe(el));
})();

/* ===== SKILL BARS — animate on scroll ===== */
(function initSkillBars() {
  const items = document.querySelectorAll('.skill-bar-item');
  if (!items.length) return;
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const fill = entry.target.querySelector('.sb-fill');
      const pct  = entry.target.dataset.pct || '0';
      // short delay per sibling for stagger
      const siblings = Array.from(entry.target.parentElement.querySelectorAll('.skill-bar-item'));
      const delay = siblings.indexOf(entry.target) * 120;
      setTimeout(() => { if (fill) fill.style.width = pct + '%'; }, delay);
      obs.unobserve(entry.target);
    });
  }, { threshold: 0.3 });
  items.forEach(el => obs.observe(el));
})();

/* ===== ACTIVE NAV LINK ===== */
(function initActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        const scrollY = window.scrollY + 120;
        let cur = '';
        sections.forEach(s => { if (s.offsetTop <= scrollY) cur = s.id; });
        navLinks.forEach(l => l.classList.toggle('active', l.getAttribute('href').replace('#','') === cur));
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });
})();

/* ===== CGPA COUNTER ===== */
(function initCgpaCounter() {
  const el = document.querySelector('.cgpa-counter');
  if (!el) return;
  let done = false;
  const obs = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting || done) return;
    done = true;
    let cur = 0; const target = 7.29; const step = target / 60;
    const t = setInterval(() => {
      cur = Math.min(cur + step, target);
      el.textContent = cur.toFixed(2) + ' / 10.0';
      if (cur >= target) clearInterval(t);
    }, 25);
    obs.disconnect();
  }, { threshold: 0.5 });
  obs.observe(el);
})();

/* ===== 3D TILT ON PROJECT CARDS ===== */
(function initTilt() {
  document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const r = card.getBoundingClientRect();
      const dx = (e.clientX - r.left - r.width  / 2) / (r.width  / 2);
      const dy = (e.clientY - r.top  - r.height / 2) / (r.height / 2);
      card.style.transform = `translateY(-6px) perspective(900px) rotateX(${-dy * 5}deg) rotateY(${dx * 5}deg)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transition = 'transform 0.5s ease, box-shadow 0.3s, border-color 0.3s';
      card.style.transform = '';
    });
    card.addEventListener('mouseenter', () => { card.style.transition = 'box-shadow 0.3s, border-color 0.3s'; });
  });
})();

/* ===== RESUME BUTTON ===== */
(function initResume() {
  const btn = document.getElementById('resumeBtn');
  if (!btn) return;
  btn.addEventListener('click', (e) => {
    if (btn.getAttribute('href') === '#') {
      e.preventDefault();
      const orig = btn.querySelector('.btn-text')?.textContent || btn.textContent;
      if (btn.querySelector('.btn-text')) btn.querySelector('.btn-text').textContent = 'Coming Soon...';
      else btn.textContent = 'Coming Soon...';
      setTimeout(() => {
        if (btn.querySelector('.btn-text')) btn.querySelector('.btn-text').textContent = orig;
        else btn.textContent = orig;
      }, 1600);
    }
  });
})();

/* ===== CONTACT FORM ===== */
(function initForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name    = form.querySelector('#name').value.trim();
    const email   = form.querySelector('#email').value.trim();
    const message = form.querySelector('#message').value.trim();
    if (!name || !email || !message) return;
    const body = `Name: ${name}%0AEmail: ${email}%0A%0A${message}`;
    const subj = `Portfolio%20Contact%20from%20${encodeURIComponent(name)}`;
    window.location.href = `mailto:shubhamagarwal47910@gmail.com?subject=${subj}&body=${body}`;
    const btn = form.querySelector('button[type="submit"]');
    const orig = btn.textContent;
    btn.textContent = 'Opening mail client...'; btn.disabled = true;
    setTimeout(() => { btn.textContent = orig; btn.disabled = false; }, 2500);
  });
})();

/* ===== GLITCH RANDOM TRIGGER ===== */
(function initGlitch() {
  const el = document.querySelector('.glitch-text');
  if (!el) return;
  function trigger() {
    el.style.animation = 'none';
    requestAnimationFrame(() => { el.style.animation = ''; });
    setTimeout(trigger, 5000 + Math.random() * 7000);
  }
  setTimeout(trigger, 5000 + Math.random() * 3000);
})();

/* ===== MINDSET CARDS — subtle scan line on hover ===== */
(function initMindsetCards() {
  document.querySelectorAll('.mindset-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const r = card.getBoundingClientRect();
      const x = ((e.clientX - r.left) / r.width)  * 100;
      const y = ((e.clientY - r.top)  / r.height) * 100;
      card.style.background = `radial-gradient(circle at ${x}% ${y}%, rgba(0,245,255,0.07) 0%, rgba(8,15,32,1) 60%)`;
    });
    card.addEventListener('mouseleave', () => { card.style.background = ''; });
  });
})();

/* ===== PERFORMANCE CLEANUP ===== */
window.addEventListener('load', () => {
  setTimeout(() => {
    document.querySelectorAll('.reveal.visible').forEach(el => { el.style.willChange = 'auto'; });
  }, 1000);
});
