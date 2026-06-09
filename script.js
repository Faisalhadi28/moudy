/* ============================================================
   ARIA DEWI – HOSPITALITY PORTFOLIO
   script.js | Interactions & Animations
   ============================================================ */

'use strict';

/* ── 1. LOADER ─────────────────────────────────────────────── */
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loader').classList.add('hidden');
    initReveal();
    initCounters();
    initSkillBars();
    initRings();
  }, 1200);
});

/* ── 2. SCROLL PROGRESS ────────────────────────────────────── */
window.addEventListener('scroll', () => {
  const scrolled = window.scrollY;
  const maxScroll = document.body.scrollHeight - window.innerHeight;
  const pct = (scrolled / maxScroll) * 100;
  document.getElementById('scrollProgress').style.width = pct + '%';

  // Navbar scroll state
  const nav = document.getElementById('navbar');
  nav.classList.toggle('scrolled', scrolled > 60);

  // Back to top
  document.getElementById('backTop').classList.toggle('visible', scrolled > 500);
});

/* ── 3. NAVBAR – hamburger ─────────────────────────────────── */
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  navLinks.classList.toggle('open');
});

// Close menu on link click
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navLinks.classList.remove('open');
  });
});

/* ── 4. DARK / LIGHT MODE ──────────────────────────────────── */
const themeToggle = document.getElementById('themeToggle');
const body = document.body;

// Restore preference
if (localStorage.getItem('theme') === 'dark') {
  body.classList.replace('light-mode', 'dark-mode');
}

themeToggle.addEventListener('click', () => {
  if (body.classList.contains('light-mode')) {
    body.classList.replace('light-mode', 'dark-mode');
    localStorage.setItem('theme', 'dark');
  } else {
    body.classList.replace('dark-mode', 'light-mode');
    localStorage.setItem('theme', 'light');
  }
});

/* ── 5. SCROLL REVEAL ──────────────────────────────────────── */
function initReveal() {
  const els = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('in');
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -50px 0px' });

  els.forEach(el => observer.observe(el));
}

/* ── 6. TYPING TEXT EFFECT ─────────────────────────────────── */
(function initTyping() {
  const phrases = [
    'Future Hospitality Professional',
    'Front Office Specialist',
    'Guest Experience Expert',
    'Hospitality Champion'
  ];
  let phraseIdx = 0, charIdx = 0, deleting = false;

  // Find hero title (first span or the whole h1)
  const heroTitle = document.querySelector('.hero-title');
  if (!heroTitle) return;

  // Wrap static text — only animate on wider screens
  if (window.innerWidth < 768) return;

  // Already has the text; just animate the em tag content
  const em = heroTitle.querySelector('em');
  if (!em) return;

  const roleWords = ['Professional', 'Specialist', 'Expert', 'Champion'];
  let ri = 0, ci = 0, del = false;

  function typeRole() {
    const word = roleWords[ri];
    if (!del) {
      em.textContent = word.slice(0, ci + 1);
      ci++;
      if (ci === word.length) { del = true; setTimeout(typeRole, 2200); return; }
    } else {
      em.textContent = word.slice(0, ci - 1);
      ci--;
      if (ci === 0) { del = false; ri = (ri + 1) % roleWords.length; }
    }
    setTimeout(typeRole, del ? 60 : 100);
  }

  // Add cursor style
  em.style.borderRight = '2px solid var(--gold)';
  em.style.paddingRight = '2px';
  setTimeout(typeRole, 2000);
})();

/* ── 7. ANIMATED COUNTERS ──────────────────────────────────── */
function initCounters() {
  const counters = document.querySelectorAll('.stat-num');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        animateCounter(e.target);
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach(c => observer.observe(c));
}

function animateCounter(el) {
  const target = parseInt(el.getAttribute('data-target'));
  const duration = 1800;
  const step = target / (duration / 16);
  let current = 0;

  const update = () => {
    current = Math.min(current + step, target);
    el.textContent = Math.floor(current);
    if (current < target) requestAnimationFrame(update);
    else el.textContent = target;
  };
  requestAnimationFrame(update);
}

/* ── 8. SKILL BARS ─────────────────────────────────────────── */
function initSkillBars() {
  const bars = document.querySelectorAll('.skill-fill');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const w = e.target.getAttribute('data-w');
        setTimeout(() => { e.target.style.width = w + '%'; }, 200);
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.3 });
  bars.forEach(b => observer.observe(b));
}

/* ── 9. SVG RING ANIMATIONS ────────────────────────────────── */
function initRings() {
  const rings = document.querySelectorAll('.ring-fill');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const pct = parseFloat(e.target.getAttribute('data-pct'));
        const circumference = 2 * Math.PI * 26; // r=26
        const offset = circumference * (1 - pct / 100);
        setTimeout(() => {
          e.target.style.strokeDashoffset = offset;
        }, 200);
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.4 });
  rings.forEach(r => observer.observe(r));
}

/* ── 10. GALLERY FILTER ────────────────────────────────────── */
const filterBtns = document.querySelectorAll('.filter-btn');
const galleryItems = document.querySelectorAll('.gallery-item');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.getAttribute('data-filter');

    galleryItems.forEach(item => {
      const cat = item.getAttribute('data-cat');
      if (filter === 'all' || cat === filter) {
        item.classList.remove('hidden');
        item.style.animation = 'none';
        item.offsetHeight; // reflow
        item.style.animation = 'fadeIn 0.4s ease forwards';
      } else {
        item.classList.add('hidden');
      }
    });
  });
});

// Simple fade keyframe via JS
const style = document.createElement('style');
style.textContent = `
  @keyframes fadeIn {
    from { opacity:0; transform:scale(0.95); }
    to   { opacity:1; transform:scale(1); }
  }
`;
document.head.appendChild(style);

/* ── 11. LIGHTBOX ──────────────────────────────────────────── */
const lightboxData = [
  { icon:'🏨', title:'Guest Check-In Process', desc:'Managed full check-in and check-out procedures for international guests, operating PMS software with precision and warm hospitality etiquette. Handled group bookings and VIP arrivals under supervision of the Front Office Manager.' },
  { icon:'🛏️', title:'Room Preparation', desc:'Prepared and inspected guest rooms to strict 5-star standards including bed making, amenity placement, deep cleaning, and turndown service. Achieved consistent SOP compliance scores of 95% or above.' },
  { icon:'🍽️', title:'Formal Table Setting', desc:'Demonstrated mastery of formal and semi-formal table settings including European and American cover setups. Trained peers in mise en place and cutlery sequencing for multi-course menus.' },
  { icon:'🎉', title:'Banquet Hall Setup', desc:'Coordinated the setup and service of banquet events for 200+ guests including classroom, theatre, and U-shape configurations. Managed buffet stations and live carving presentations.' },
  { icon:'🥂', title:'Event Hospitality Service', desc:'Provided premium beverage and canapé service for gala dinners and corporate events. Maintained elegance and efficiency under high-volume service conditions with consistently positive guest feedback.' },
  { icon:'🍰', title:'Food Presentation – 3rd Place', desc:'Competed in the Regional Hospitality Skills Competition and achieved 3rd place in the Food Plating category. Created classical French presentation with modern Indonesian culinary influences.' },
  { icon:'📋', title:'Concierge Service', desc:'Assisted international guests with local area knowledge, transportation arrangements, restaurant reservations, and cultural recommendations. Maintained a multilingual information resource in English and Indonesian.' },
  { icon:'✨', title:'Turndown Service', desc:'Performed evening turndown service including fresh linen preparation, amenity refresh, ambient lighting adjustment, and personalized welcome notes for repeat guests.' },
];

let currentLb = 0;
const lightbox = document.getElementById('lightbox');

function openLightbox(idx) {
  currentLb = idx;
  renderLightbox();
  lightbox.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  lightbox.classList.remove('open');
  document.body.style.overflow = '';
}

function lbNav(dir) {
  currentLb = (currentLb + dir + lightboxData.length) % lightboxData.length;
  renderLightbox();
}

function renderLightbox() {
  const d = lightboxData[currentLb];
  document.getElementById('lbContent').innerHTML = `
    <div class="lb-icon">${d.icon}</div>
    <h3>${d.title}</h3>
    <p>${d.desc}</p>
  `;
}

lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) closeLightbox();
});

document.addEventListener('keydown', (e) => {
  if (!lightbox.classList.contains('open')) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowRight') lbNav(1);
  if (e.key === 'ArrowLeft') lbNav(-1);
});

/* ── 12. TESTIMONIALS SLIDER ───────────────────────────────── */
const slider = document.getElementById('testimonialSlider');
const dotsContainer = document.getElementById('tstDots');
const cards = slider ? slider.querySelectorAll('.tst-card') : [];
let currentSlide = 0;
let autoSlide;

// Build dots
if (dotsContainer && cards.length) {
  cards.forEach((_, i) => {
    const dot = document.createElement('div');
    dot.className = 'tst-dot' + (i === 0 ? ' active' : '');
    dot.addEventListener('click', () => goToSlide(i));
    dotsContainer.appendChild(dot);
  });
}

function goToSlide(idx) {
  currentSlide = (idx + cards.length) % cards.length;
  if (slider) slider.style.transform = `translateX(-${currentSlide * 100}%)`;
  document.querySelectorAll('.tst-dot').forEach((d, i) => {
    d.classList.toggle('active', i === currentSlide);
  });
}

function tstNav(dir) {
  clearInterval(autoSlide);
  goToSlide(currentSlide + dir);
  startAutoSlide();
}

function startAutoSlide() {
  autoSlide = setInterval(() => goToSlide(currentSlide + 1), 5000);
}

if (cards.length) startAutoSlide();

/* ── 13. CONTACT FORM ──────────────────────────────────────── */
function handleFormSubmit(e) {
  e.preventDefault();
  const btn = e.target.querySelector('button[type="submit"]');
  const success = document.getElementById('formSuccess');
  btn.textContent = 'Sending...';
  btn.disabled = true;

  setTimeout(() => {
    e.target.reset();
    btn.textContent = 'Send Message ✦';
    btn.disabled = false;
    success.classList.add('show');
    setTimeout(() => success.classList.remove('show'), 5000);
  }, 1500);
}

/* ── 14. SMOOTH ANCHOR SCROLL ──────────────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const target = document.querySelector(link.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior:'smooth', block:'start' });
  });
});

/* ── 15. PARALLAX HERO ─────────────────────────────────────── */
window.addEventListener('scroll', () => {
  const hero = document.querySelector('.hero-content');
  if (!hero) return;
  const scrollY = window.scrollY;
  if (scrollY < window.innerHeight) {
    hero.style.transform = `translateY(${scrollY * 0.25}px)`;
    hero.style.opacity = 1 - scrollY / (window.innerHeight * 0.7);
  }
}, { passive: true });

/* ── 16. ACTIVE NAV LINK ON SCROLL ────────────────────────── */
const sections = document.querySelectorAll('section[id]');
const navLinkEls = document.querySelectorAll('.nav-link');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      navLinkEls.forEach(l => {
        l.classList.toggle(
          'active-link',
          l.getAttribute('href') === '#' + e.target.id
        );
      });
    }
  });
}, { threshold: 0.4 });

sections.forEach(s => sectionObserver.observe(s));

// Inject active-link style
const activeStyle = document.createElement('style');
activeStyle.textContent = `.nav-link.active-link { color: var(--gold) !important; }
.nav-link.active-link::after { width:100% !important; }`;
document.head.appendChild(activeStyle);