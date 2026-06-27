/* ============================================================
   7X LIBRARY MANAGER — LANDING PAGE JS
   Copyright (c) 2026 SOULAYMAN-7X. All rights reserved.
   ============================================================ */

'use strict';

// ============================================================
// LANGUAGE SYSTEM
// ============================================================
const LangSystem = (function () {
  let currentLang = 'en'; // English is default

  const translations = {
    en: {
      loaderText:      'Loading...',
      pageTitle:       '7X Library Manager — Smart Library Management System',
      metaDesc:        '7X Library Manager — A complete smart library management system built with PHP Vanilla featuring a modern glassmorphism design. POS, invoices, inventory, reports, and more.',
      langLabel:       'العربية',
      waFloat:         'Contact via WhatsApp',
    },
    ar: {
      loaderText:      'جاري التحميل...',
      pageTitle:       '7X Library Manager — نظام إدارة المكتبات الذكي',
      metaDesc:        '7X Library Manager — نظام إدارة مكتبات متكامل وذكي مبني بـ PHP Vanilla مع تصميم زجاجي عصري. نقطة بيع، فواتير، مخزون، تقارير، وأكثر.',
      langLabel:       'English',
      waFloat:         'تواصل عبر واتساب',
    }
  };

  function applyLang(lang, animate = true) {
    currentLang = lang;
    const body    = document.body;
    const htmlEl  = document.getElementById('htmlRoot');
    const t       = translations[lang];
    const isAr    = lang === 'ar';

    if (animate) {
      // Fade out
      body.classList.add('lang-switching');
      setTimeout(() => {
        _swapContent(lang, isAr, htmlEl, t);
        body.classList.remove('lang-switching');
      }, 250);
    } else {
      _swapContent(lang, isAr, htmlEl, t);
    }

    // Persist
    localStorage.setItem('7x-lang', lang);
  }

  function _swapContent(lang, isAr, htmlEl, t) {
    const body = document.body;

    // HTML attributes
    htmlEl.setAttribute('lang', lang);
    htmlEl.setAttribute('dir', isAr ? 'rtl' : 'ltr');

    // Body class
    if (isAr) {
      body.classList.add('lang-ar');
    } else {
      body.classList.remove('lang-ar');
    }

    // Page meta
    document.title = t.pageTitle;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', t.metaDesc);

    // Swap all [data-en] / [data-ar] text nodes
    const allNodes = document.querySelectorAll('[data-en], [data-ar]');
    allNodes.forEach(el => {
      const val = el.getAttribute('data-' + lang);
      if (val !== null) {
        // Don't overwrite child elements — only set textContent if no children
        if (el.children.length === 0) {
          el.textContent = val;
        }
      }
    });

    // Swap href for WhatsApp links
    const waLinks = document.querySelectorAll('[data-en-href][data-ar-href]');
    waLinks.forEach(el => {
      const href = el.getAttribute('data-' + lang + '-href');
      if (href) el.setAttribute('href', href);
    });

    // Update lang toggle label
    const langLabel = document.getElementById('langLabel');
    if (langLabel) langLabel.textContent = t.langLabel;

    // Update waFloat title
    const waFloat = document.getElementById('waFloat');
    if (waFloat) waFloat.setAttribute('title', t.waFloat);

    // Animate toggle button spin
    const toggleBtn = document.getElementById('langToggle');
    if (toggleBtn) {
      toggleBtn.classList.add('switching');
      setTimeout(() => toggleBtn.classList.remove('switching'), 450);
    }
  }

  function toggle() {
    applyLang(currentLang === 'en' ? 'ar' : 'en', true);
  }

  function init() {
    // Load saved language or default to English
    const saved = localStorage.getItem('7x-lang') || 'en';
    applyLang(saved, false);

    // Desktop toggle button
    const btn = document.getElementById('langToggle');
    if (btn) btn.addEventListener('click', toggle);
  }

  return { init, toggle, getCurrent: () => currentLang };
})();

// ============================================================
// LOADER
// ============================================================
window.addEventListener('load', () => {
  setTimeout(() => {
    const loader = document.getElementById('loader');
    if (loader) {
      loader.classList.add('hidden');
      setTimeout(() => loader.remove(), 700);
    }
    // Trigger initial reveals
    revealOnScroll();
    animateCounters();
  }, 1800);
});

// Init language system immediately (before DOM interactive)
document.addEventListener('DOMContentLoaded', () => {
  LangSystem.init();
});

// ============================================================
// PARTICLES CANVAS
// ============================================================
(function initParticles() {
  const canvas  = document.getElementById('particlesCanvas');
  if (!canvas) return;
  const ctx     = canvas.getContext('2d');
  let W, H, particles = [];
  const PARTICLE_COUNT = 80;
  const COLORS = ['rgba(124,92,255,', 'rgba(67,97,238,', 'rgba(109,140,255,'];

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resize);
  resize();

  class Particle {
    constructor() { this.reset(); }
    reset() {
      this.x    = Math.random() * W;
      this.y    = Math.random() * H;
      this.vx   = (Math.random() - 0.5) * 0.4;
      this.vy   = (Math.random() - 0.5) * 0.4;
      this.r    = Math.random() * 2 + 0.5;
      this.alpha= Math.random() * 0.6 + 0.1;
      this.col  = COLORS[Math.floor(Math.random() * COLORS.length)];
    }
    update() {
      this.x += this.vx; this.y += this.vy;
      if (this.x < 0 || this.x > W) this.vx *= -1;
      if (this.y < 0 || this.y > H) this.vy *= -1;
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = this.col + this.alpha + ')';
      ctx.fill();
    }
  }

  for (let i = 0; i < PARTICLE_COUNT; i++) particles.push(new Particle());

  function drawConnections() {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx*dx + dy*dy);
        if (dist < 130) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(124,92,255,${0.06 * (1 - dist/130)})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }
    }
  }

  function loop() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => { p.update(); p.draw(); });
    drawConnections();
    requestAnimationFrame(loop);
  }
  loop();
})();

// ============================================================
// CUSTOM CURSOR
// ============================================================
(function initCursor() {
  const dot     = document.getElementById('cursorDot');
  const outline = document.getElementById('cursorOutline');
  if (!dot || !outline) return;
  if (window.matchMedia('(pointer: coarse)').matches) return;

  let mx = 0, my = 0;
  let ox = 0, oy = 0;

  document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });

  function animCursor() {
    dot.style.left = mx + 'px'; dot.style.top = my + 'px';
    ox += (mx - ox) * 0.12;
    oy += (my - oy) * 0.12;
    outline.style.left = ox + 'px'; outline.style.top = oy + 'px';
    requestAnimationFrame(animCursor);
  }
  animCursor();

  const hoverEls = document.querySelectorAll('a, button, .tab-btn, .feature-card, .tech-card');
  hoverEls.forEach(el => {
    el.addEventListener('mouseenter', () => outline.classList.add('hovered'));
    el.addEventListener('mouseleave', () => outline.classList.remove('hovered'));
  });
})();

// ============================================================
// NAVBAR — SCROLL + MOBILE TOGGLE
// ============================================================
(function initNavbar() {
  const navbar    = document.getElementById('navbar');
  const toggle    = document.getElementById('navToggle');
  const navLinks  = document.getElementById('navLinks');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  });

  toggle.addEventListener('click', () => {
    toggle.classList.toggle('open');
    navLinks.classList.toggle('open');
  });

  // Close on link click
  navLinks.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      toggle.classList.remove('open');
      navLinks.classList.remove('open');
    });
  });

  // Add WhatsApp button inside mobile menu
  const waLink = document.createElement('a');
  waLink.setAttribute('data-en-href', "https://wa.me/212607599716?text=Hello%2C%20I%20would%20like%20to%20get%20the%207X%20Library%20Manager%20system");
  waLink.setAttribute('data-ar-href', "https://wa.me/212607599716?text=السلام%20عليكم%2C%20أريد%20الحصول%20على%20نظام%207X%20Library%20Manager");
  waLink.href = "https://wa.me/212607599716?text=Hello%2C%20I%20would%20like%20to%20get%20the%207X%20Library%20Manager%20system";
  waLink.target = '_blank';
  waLink.className = 'btn-cta-nav-mobile';
  waLink.innerHTML = '<i class="fab fa-whatsapp"></i> <span data-en="Get It Now" data-ar="احصل عليه الآن">Get It Now</span>';
  navLinks.appendChild(waLink);

  // Add language toggle inside mobile menu
  const mobileLangBtn = document.createElement('button');
  mobileLangBtn.className = 'lang-toggle-mobile';
  mobileLangBtn.id = 'langToggleMobile';
  mobileLangBtn.innerHTML = '🌐 <span id="mobileLangLabel">العربية</span>';
  mobileLangBtn.addEventListener('click', () => {
    LangSystem.toggle();
    toggle.classList.remove('open');
    navLinks.classList.remove('open');
    // Update mobile label
    setTimeout(() => {
      const mobileLabel = document.getElementById('mobileLangLabel');
      if (mobileLabel) {
        mobileLabel.textContent = LangSystem.getCurrent() === 'en' ? 'العربية' : 'English';
      }
    }, 300);
  });
  navLinks.appendChild(mobileLangBtn);

  // Active link on scroll
  const sections = document.querySelectorAll('section[id], footer[id]');
  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(s => {
      if (window.scrollY >= s.offsetTop - 100) current = s.id;
    });
    document.querySelectorAll('.nav-link').forEach(l => {
      l.classList.toggle('active', l.getAttribute('href') === '#' + current);
    });
  });
})();

// ============================================================
// REVEAL ON SCROLL (Intersection Observer)
// ============================================================
function revealOnScroll() {
  const reveals = document.querySelectorAll('.reveal-up, .reveal-right, .reveal-left');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = entry.target.dataset.delay || 0;
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, parseInt(delay));
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

  reveals.forEach(el => observer.observe(el));
}
revealOnScroll();

// ============================================================
// COUNTER ANIMATION
// ============================================================
function animateCounters() {
  const counters = document.querySelectorAll('.stat-num[data-target]');
  counters.forEach(counter => {
    const target = parseInt(counter.dataset.target);
    const duration = 1800;
    const step = target / (duration / 16);
    let current = 0;
    const timer = setInterval(() => {
      current += step;
      if (current >= target) { current = target; clearInterval(timer); }
      counter.textContent = Math.floor(current) + (counter.dataset.target === '100' ? '%' : '');
    }, 16);
  });
}

// ============================================================
// SCREENSHOTS TABS
// ============================================================
(function initTabs() {
  const tabBtns  = document.querySelectorAll('.tab-btn');
  const tabPanels= document.querySelectorAll('.tab-panel');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.tab;

      tabBtns.forEach(b => b.classList.remove('active'));
      tabPanels.forEach(p => p.classList.remove('active'));

      btn.classList.add('active');
      const panel = document.getElementById('panel-' + target);
      if (panel) {
        panel.classList.add('active');
        // Re-trigger reveals in the new panel
        panel.querySelectorAll('.reveal-up, .reveal-right').forEach(el => {
          el.classList.remove('visible');
          setTimeout(() => el.classList.add('visible'), 50);
        });
      }
    });
  });
})();

// ============================================================
// SCROLL TO TOP
// ============================================================
(function initScrollTop() {
  const btn = document.getElementById('scrollTop');
  if (!btn) return;
  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 400);
  });
  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();

// ============================================================
// SMOOTH SCROLL for anchor links
// ============================================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ============================================================
// MAGNETIC BUTTONS (subtle)
// ============================================================
(function initMagnetic() {
  if (window.matchMedia('(pointer: coarse)').matches) return;
  const magnetics = document.querySelectorAll('.btn-primary, .btn-cta-big, .btn-cta-nav, .wa-float');
  magnetics.forEach(el => {
    el.addEventListener('mousemove', e => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      el.style.transform = `translate(${x * 0.15}px, ${y * 0.15}px)`;
    });
    el.addEventListener('mouseleave', () => {
      el.style.transform = '';
    });
  });
})();

// ============================================================
// FEATURE CARD — TILT EFFECT (desktop)
// ============================================================
(function initTilt() {
  if (window.matchMedia('(pointer: coarse)').matches) return;
  const cards = document.querySelectorAll('.feature-card, .tech-card, .pricing-card');
  cards.forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top)  / rect.height - 0.5;
      card.style.transform = `translateY(-8px) rotateX(${-y * 6}deg) rotateY(${x * 6}deg)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
})();

// ============================================================
// GLITCH EFFECT on hero title (subtle, rare)
// ============================================================
(function initGlitch() {
  const title = document.querySelector('.hero-title');
  if (!title) return;
  setInterval(() => {
    title.classList.add('glitch-active');
    setTimeout(() => title.classList.remove('glitch-active'), 150);
  }, 6000);
})();

// ============================================================
// NAVBAR ACTIVE LINK styling
// ============================================================
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('mouseenter', function() {
    this.style.color = '#f5f5f7';
  });
  link.addEventListener('mouseleave', function() {
    if (!this.classList.contains('active')) this.style.color = '';
  });
});

// ============================================================
// WHATSAPP FLOAT — Tooltip pulse on load
// ============================================================
setTimeout(() => {
  const waFloat = document.getElementById('waFloat');
  if (waFloat) {
    waFloat.style.animation = 'none';
    waFloat.style.transform = 'scale(1.15)';
    setTimeout(() => waFloat.style.transform = '', 400);
  }
}, 3000);

console.log('%c🚀 7X Library Manager', 'color:#7c5cff;font-size:20px;font-weight:900;');
console.log('%cBuilt by SOULAYMAN-7X | 2026', 'color:#a1a1aa;font-size:12px;');
console.log('%c🌐 Bilingual EN/AR — v2.0', 'color:#4361ee;font-size:11px;');
