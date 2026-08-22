/* ═══════════════════════════════════════
   HORNET — Script
═══════════════════════════════════════ */

// ─── NAVBAR SCROLL ───
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 20);
});

// ─── SMOOTH SCROLL FOR NAV LINKS ───
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ─── HAMBURGER MENU ───
const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelector('.nav-links');
const navActions = document.querySelector('.nav-actions');
hamburger.addEventListener('click', () => {
  navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
  navLinks.style.flexDirection = 'column';
  navLinks.style.position = 'fixed';
  navLinks.style.top = '72px';
  navLinks.style.left = '0';
  navLinks.style.right = '0';
  navLinks.style.background = 'white';
  navLinks.style.padding = '16px';
  navLinks.style.boxShadow = '0 8px 32px rgba(0,0,0,.12)';
  navLinks.style.zIndex = '99';
});

// ─── DESTINATION FILTERS ───
const filterBtns = document.querySelectorAll('.filter-btn');
const destCards = document.querySelectorAll('.dest-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;
    destCards.forEach(card => {
      const category = card.dataset.category;
      if (filter === 'all' || category === filter) {
        card.classList.remove('hidden');
        card.style.animation = 'fadeUp 0.4s ease both';
      } else {
        card.classList.add('hidden');
      }
    });
  });
});

// ─── SCROLL REVEAL ───
const reveals = document.querySelectorAll(
  '.dest-card, .feat-card, .step-card, .testi-card, .section-header, .stat-item, .trusted-logos, .cta-banner, .newsletter-inner, .footer-inner'
);

const observer = new IntersectionObserver(entries => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      const delay = entry.target.dataset.delay || 0;
      setTimeout(() => entry.target.classList.add('visible'), Number(delay));
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

reveals.forEach(el => {
  el.classList.add('reveal');
  observer.observe(el);
});

// ─── STATS COUNTER ───
const statNums = document.querySelectorAll('.stat-num');
let statsAnimated = false;

const statsObserver = new IntersectionObserver(entries => {
  if (entries[0].isIntersecting && !statsAnimated) {
    statsAnimated = true;
    statNums.forEach(el => animateCount(el));
  }
}, { threshold: 0.5 });

const statsBand = document.querySelector('.stats-band');
if (statsBand) statsObserver.observe(statsBand);

function animateCount(el) {
  const target = parseInt(el.dataset.target);
  const duration = 2000;
  const start = performance.now();
  const isLarge = target >= 1000;

  const step = (now) => {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 4);
    const current = Math.floor(eased * target);

    if (target >= 1000000) {
      el.textContent = (current / 1000000).toFixed(1) + 'M+';
    } else if (target >= 1000) {
      el.textContent = (current / 1000).toFixed(0) + 'k+';
    } else if (target === 98) {
      el.textContent = current + '%';
    } else {
      el.textContent = current + '+';
    }

    if (progress < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

// ─── RIPPLE EFFECT on buttons ───
function createRipple(e) {
  const btn = e.currentTarget;
  const circle = document.createElement('span');
  const diameter = Math.max(btn.clientWidth, btn.clientHeight);
  const radius = diameter / 2;
  const rect = btn.getBoundingClientRect();

  circle.style.width = circle.style.height = diameter + 'px';
  circle.style.left = (e.clientX - rect.left - radius) + 'px';
  circle.style.top  = (e.clientY - rect.top  - radius) + 'px';
  circle.classList.add('ripple');

  const existing = btn.querySelector('.ripple');
  if (existing) existing.remove();
  btn.appendChild(circle);
}

document.querySelectorAll('.btn-primary, .search-btn, .dest-btn, .nl-form button').forEach(btn => {
  btn.addEventListener('click', createRipple);
});

// ─── SCROLL TO TOP BUTTON ───
const scrollTopBtn = document.getElementById('scrollTop');
window.addEventListener('scroll', () => {
  scrollTopBtn.classList.toggle('show', window.scrollY > 500);
});
scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
  createRipple({ currentTarget: scrollTopBtn, clientX: scrollTopBtn.getBoundingClientRect().left + 24, clientY: scrollTopBtn.getBoundingClientRect().top + 24 });
});

// ─── NEWSLETTER FORM ───
const nlForm = document.getElementById('nlForm');
const nlSuccess = document.getElementById('nlSuccess');

nlForm.addEventListener('submit', e => {
  e.preventDefault();
  nlForm.style.display = 'none';
  nlSuccess.classList.add('show');
  setTimeout(() => {
    nlForm.style.display = '';
    nlSuccess.classList.remove('show');
    nlForm.reset();
  }, 4000);
});

// ─── SEARCH BTN CLICK FEEDBACK ───
const searchBtn = document.querySelector('.search-btn');
searchBtn.addEventListener('click', () => {
  searchBtn.textContent = '🔍 Loading planner...';
  setTimeout(() => {
    window.location.href = 'globe-trotter/index.html';
  }, 650);
});

// ─── DESTINATION BTN REDIRECT ───
document.querySelectorAll('.dest-btn').forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    window.location.href = 'globe-trotter/index.html';
  });
});

// ─── TAG CLICK FEEDBACK ───
document.querySelectorAll('.tag').forEach(tag => {
  tag.addEventListener('click', () => {
    const input = document.querySelector('.search-field input');
    input.value = tag.textContent.replace(/^[^\s]+\s/, '');
    input.focus();
    tag.style.transform = 'scale(0.92)';
    setTimeout(() => tag.style.transform = '', 200);
  });
});

// ─── HERO CARD TILT (mouse parallax) ───
const heroVisual = document.querySelector('.hero-visual');
if (heroVisual) {
  heroVisual.addEventListener('mousemove', e => {
    const rect = heroVisual.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width  - 0.5;
    const y = (e.clientY - rect.top)  / rect.height - 0.5;
    heroVisual.querySelectorAll('.hero-card').forEach((card, i) => {
      const depth = i === 0 ? 12 : 8;
      card.style.transform = `translate(${x * depth}px, ${y * depth}px)`;
    });
  });
  heroVisual.addEventListener('mouseleave', () => {
    heroVisual.querySelectorAll('.hero-card').forEach(card => {
      card.style.transform = '';
    });
  });
}

// ─── DEST CARD MICRO-INTERACTION ───
destCards.forEach(card => {
  card.addEventListener('mouseenter', () => {
    card.style.willChange = 'transform';
  });
  card.addEventListener('mouseleave', () => {
    card.style.willChange = 'auto';
  });
});
