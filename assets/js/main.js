/* Bäckerei Wolf – main.js */

// ── Navbar scroll shrink ──
const navbar = document.querySelector('.navbar');
if (navbar) {
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
  });
}

// ── Hamburger menu ──
const hamburger = document.querySelector('.hamburger');
const drawer = document.querySelector('.nav-drawer');
if (hamburger && drawer) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    drawer.classList.toggle('open');
  });
}

// ── Mark active nav link ──
(function markActive() {
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .nav-drawer a').forEach(a => {
    if (a.getAttribute('href') === path) a.classList.add('active');
  });
})();

// ── Hero Slider ──
class HeroSlider {
  constructor(el) {
    this.slides = [...el.querySelectorAll('.slide')];
    this.dots = [...el.querySelectorAll('.dot')];
    this.current = 0;
    this.timer = null;
    this.interval = 5000;

    el.querySelector('.slider-arrow.prev')?.addEventListener('click', () => this.prev());
    el.querySelector('.slider-arrow.next')?.addEventListener('click', () => this.next());
    this.dots.forEach((d, i) => d.addEventListener('click', () => this.goTo(i)));

    el.addEventListener('mouseenter', () => clearInterval(this.timer));
    el.addEventListener('mouseleave', () => this.start());

    this.goTo(0);
    this.start();
  }
  goTo(i) {
    this.slides[this.current].classList.remove('active');
    this.dots[this.current]?.classList.remove('active');
    this.current = (i + this.slides.length) % this.slides.length;
    this.slides[this.current].classList.add('active');
    this.dots[this.current]?.classList.add('active');
  }
  next() { this.goTo(this.current + 1); }
  prev() { this.goTo(this.current - 1); }
  start() { this.timer = setInterval(() => this.next(), this.interval); }
}

const heroEl = document.querySelector('.hero');
if (heroEl) new HeroSlider(heroEl);

// ── Product Slider ──
class ProductSlider {
  constructor(wrap) {
    this.track = wrap.querySelector('.product-slider-track');
    this.slides = [...wrap.querySelectorAll('.product-slide')];
    this.current = 0;
    this.startX = 0;
    this.dragging = false;

    wrap.querySelector('.ps-prev')?.addEventListener('click', () => this.prev());
    wrap.querySelector('.ps-next')?.addEventListener('click', () => this.next());

    this.track.addEventListener('pointerdown', e => { this.startX = e.clientX; this.dragging = true; });
    this.track.addEventListener('pointerup', e => {
      if (!this.dragging) return;
      this.dragging = false;
      const dx = e.clientX - this.startX;
      if (dx < -50) this.next();
      if (dx > 50) this.prev();
    });

    this.goTo(0);
  }
  goTo(i) {
    this.current = (i + this.slides.length) % this.slides.length;
    this.track.style.transform = `translateX(-${this.current * 100}%)`;
  }
  next() { this.goTo(this.current + 1); }
  prev() { this.goTo(this.current - 1); }
}

document.querySelectorAll('.product-slider-wrap').forEach(w => new ProductSlider(w));

// ── Product category tabs ──
const tabBtns = document.querySelectorAll('.tab-btn');
const productCards = document.querySelectorAll('.product-card');
if (tabBtns.length) {
  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.dataset.cat;
      productCards.forEach(card => {
        card.style.display = (cat === 'all' || card.dataset.cat === cat) ? '' : 'none';
      });
    });
  });
}

// ── Scroll Reveal ──
const revealEls = document.querySelectorAll('.reveal');
if (revealEls.length) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.15 });
  revealEls.forEach(el => io.observe(el));
}

// ── Highlight today in hours table ──
(function highlightToday() {
  const rows = document.querySelectorAll('.hours-table tr[data-day]');
  if (!rows.length) return;
  const day = new Date().getDay(); // 0=Sun,1=Mon,...
  rows.forEach(row => {
    const days = row.dataset.day.split(',').map(Number);
    if (days.includes(day)) row.classList.add('today');
  });
})();

// ── Contact form ──
const form = document.querySelector('.contact-form');
if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();
    const name = form.querySelector('[name=name]').value.trim();
    const email = form.querySelector('[name=email]').value.trim();
    const msg = form.querySelector('[name=message]').value.trim();
    if (!name || !email || !msg) return;
    window.location.href = `mailto:wolf.max.homberg@gmail.com?subject=Anfrage von ${encodeURIComponent(name)}&body=${encodeURIComponent(msg)}%0A%0AAntwort an: ${encodeURIComponent(email)}`;
  });
}

// ── Page fade in ──
document.body.classList.add('page-enter');
