// ===== AMBIENT GLOW BACKGROUND =====
(function initGlow() {
  const canvas = document.getElementById('glow-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let w, h;
  const blobs = [];
  const BLOB_COUNT = 4;

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  }

  class Blob {
    constructor() {
      this.reset();
    }
    reset() {
      this.x = Math.random() * w;
      this.y = Math.random() * h;
      this.radius = 200 + Math.random() * 300;
      this.vx = (Math.random() - 0.5) * 0.3;
      this.vy = (Math.random() - 0.5) * 0.3;
      this.hue = 160 + Math.random() * 20; // cyan-green range
      this.alpha = 0.02 + Math.random() * 0.03;
    }
    update() {
      this.x += this.vx;
      this.y += this.vy;
      if (this.x < -this.radius || this.x > w + this.radius) this.vx *= -1;
      if (this.y < -this.radius || this.y > h + this.radius) this.vy *= -1;
    }
    draw() {
      const g = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.radius);
      g.addColorStop(0, `hsla(${this.hue}, 70%, 60%, ${this.alpha})`);
      g.addColorStop(1, `hsla(${this.hue}, 70%, 60%, 0)`);
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
    }
  }

  function init() {
    resize();
    for (let i = 0; i < BLOB_COUNT; i++) {
      blobs.push(new Blob());
    }
    loop();
  }

  function loop() {
    ctx.clearRect(0, 0, w, h);
    blobs.forEach(b => {
      b.update();
      b.draw();
    });
    requestAnimationFrame(loop);
  }

  window.addEventListener('resize', resize);
  init();
})();

// ===== NAVBAR SCROLL EFFECT =====
(function initNav() {
  const nav = document.getElementById('main-nav');
  let lastScroll = 0;

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    if (scrollY > 50) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
    lastScroll = scrollY;
  });
})();

// ===== MOBILE MENU =====
(function initMobileMenu() {
  const btn = document.getElementById('mobile-menu-btn');
  const overlay = document.getElementById('mobile-menu-overlay');
  if (!btn || !overlay) return;

  const links = overlay.querySelectorAll('a');

  btn.addEventListener('click', () => {
    btn.classList.toggle('active');
    overlay.classList.toggle('active');
    document.body.style.overflow = overlay.classList.contains('active') ? 'hidden' : '';
  });

  links.forEach(link => {
    link.addEventListener('click', () => {
      btn.classList.remove('active');
      overlay.classList.remove('active');
      document.body.style.overflow = '';
    });
  });
})();

// ===== SCROLL REVEAL =====
(function initReveal() {
  const elements = document.querySelectorAll('.reveal');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.1,
      rootMargin: '0px 0px -60px 0px',
    }
  );

  elements.forEach(el => observer.observe(el));
})();

// ===== SMOOTH ANCHOR SCROLL =====
(function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
})();

// ===== STAGGERED SKILL CARDS TILT =====
(function initTilt() {
  const cards = document.querySelectorAll('.skill-card, .project-card');
  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const cx = rect.width / 2;
      const cy = rect.height / 2;
      const rotateX = ((y - cy) / cy) * -4;
      const rotateY = ((x - cx) / cx) * 4;
      card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
})();

// ===== TYPING CURSOR ON HERO LABEL =====
(function initCursor() {
  const label = document.querySelector('.hero-label');
  if (!label) return;
  const text = label.textContent;
  label.textContent = '';
  label.classList.add('typing');
  let i = 0;

  function type() {
    if (i < text.length) {
      label.textContent += text.charAt(i);
      i++;
      setTimeout(type, 40);
    } else {
      // Remove cursor after typing is done
      setTimeout(() => label.classList.remove('typing'), 1500);
    }
  }

  // Trigger after a small delay so the page feels alive
  setTimeout(type, 800);
})();
