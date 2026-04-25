/* ========================================
   QAF COFFEE & EATERY — SCRIPT.JS
   ======================================== */

// ===== NAVBAR SCROLL =====
const navbar = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
  updateActiveNav();
  revealOnScroll();
});

// ===== ACTIVE NAV LINK =====
function updateActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  let current = '';

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === '#' + current) {
      link.classList.add('active');
    }
  });
}

// ===== SMOOTH SCROLL =====
function scrollToSection(id) {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth' });
  }
  closeMenu();
}

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href && href.length > 1) {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        closeMenu();
      }
    }
  });
});

// ===== HAMBURGER MENU =====
const hamburgerBtn = document.getElementById('hamburger');
const navLinksEl = document.getElementById('nav-links');
let menuOpen = false;

function toggleMenu() {
  menuOpen = !menuOpen;
  navLinksEl.classList.toggle('open', menuOpen);
  if (menuOpen) {
    hamburgerBtn.style.setProperty('--r1', '45deg');
    hamburgerBtn.style.setProperty('--r2', '-45deg');
    document.body.style.overflow = 'hidden';
  } else {
    document.body.style.overflow = '';
  }
  hamburgerBtn.querySelectorAll('span').forEach((span, i) => {
    if (i === 0) span.style.transform = menuOpen ? 'translateY(7px) rotate(45deg)' : '';
    if (i === 1) span.style.opacity = menuOpen ? '0' : '1';
    if (i === 2) span.style.transform = menuOpen ? 'translateY(-7px) rotate(-45deg)' : '';
  });
}

function closeMenu() {
  if (menuOpen) {
    menuOpen = false;
    navLinksEl.classList.remove('open');
    document.body.style.overflow = '';
    hamburgerBtn.querySelectorAll('span').forEach(span => {
      span.style.transform = '';
      span.style.opacity = '1';
    });
  }
}

// ===== MENU FILTER =====
const menuCards = document.querySelectorAll('.menu-card');
const tabs = document.querySelectorAll('.menu-tab');

function filterMenu(category) {
  // Update tabs
  tabs.forEach(tab => tab.classList.remove('active'));
  document.getElementById('tab-' + category)?.classList.add('active');

  // Filter cards with animation
  menuCards.forEach((card, index) => {
    const cardCategory = card.getAttribute('data-category');
    const show = category === 'all' || cardCategory === category;

    if (show) {
      card.classList.remove('hidden');
      card.style.animationDelay = (index % 8 * 0.05) + 's';
      card.style.animation = 'menuReveal 0.4s ease forwards';
    } else {
      card.classList.add('hidden');
    }
  });
}

// Add animation keyframe dynamically
const menuStyle = document.createElement('style');
menuStyle.textContent = `
  @keyframes menuReveal {
    from { opacity: 0; transform: scale(0.95) translateY(10px); }
    to { opacity: 1; transform: scale(1) translateY(0); }
  }
`;
document.head.appendChild(menuStyle);

// ===== ORDER MODAL =====
const modalOverlay = document.getElementById('modal-overlay');

function openOrder(itemName, itemPrice) {
  document.getElementById('modal-item').textContent = itemName;
  document.getElementById('modal-price').textContent = itemPrice;
  document.getElementById('modal-wa-btn').href =
    `https://wa.me/6281234567890?text=Halo%20QAF%20Coffee!%20Saya%20ingin%20memesan%20${encodeURIComponent(itemName)}%20(${encodeURIComponent(itemPrice)})`;
  modalOverlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  modalOverlay.classList.remove('active');
  document.body.style.overflow = '';
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeModal();
    closeMenu();
  }
});

// ===== CONTACT FORM =====
function submitForm(e) {
  e.preventDefault();
  const btn = document.getElementById('form-submit-btn');
  btn.textContent = 'Mengirim...';
  btn.disabled = true;

  // Simulate async submission
  setTimeout(() => {
    btn.textContent = '✅ Reservasi Terkirim!';
    showToast();
    e.target.reset();

    setTimeout(() => {
      btn.textContent = 'Kirim Reservasi ✦';
      btn.disabled = false;
    }, 3000);
  }, 1500);
}

// ===== TOAST NOTIFICATION =====
function showToast() {
  const toast = document.getElementById('success-toast');
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 4000);
}

// ===== REVEAL ON SCROLL =====
function revealOnScroll() {
  const reveals = document.querySelectorAll('.reveal');
  reveals.forEach(el => {
    const top = el.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;
    if (top < windowHeight - 80) {
      el.classList.add('visible');
    }
  });
}

// Add reveal class to sections dynamically
document.addEventListener('DOMContentLoaded', () => {
  const revealTargets = [
    '.about-grid',
    '.menu-card',
    '.gallery-item',
    '.testimonial-card',
    '.contact-item',
    '.contact-form-wrap'
  ];

  revealTargets.forEach(selector => {
    document.querySelectorAll(selector).forEach((el, i) => {
      el.classList.add('reveal');
      if (i % 3 === 1) el.classList.add('reveal-delay-1');
      if (i % 3 === 2) el.classList.add('reveal-delay-2');
    });
  });

  // Initial check
  revealOnScroll();
  updateActiveNav();

  // Set min date for reservasi form
  const dateInput = document.getElementById('form-date');
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);
  }
});

// ===== PARALLAX HERO =====
window.addEventListener('scroll', () => {
  const scrolled = window.scrollY;
  const heroBg = document.querySelector('.hero-bg');
  if (heroBg && scrolled < window.innerHeight) {
    heroBg.style.transform = `translateY(${scrolled * 0.4}px)`;
  }
});

// ===== GALLERY LIGHTBOX PLACEHOLDER =====
document.querySelectorAll('.gallery-item').forEach(item => {
  item.addEventListener('click', () => {
    // Could be extended with a real lightbox library
    const label = item.querySelector('.gallery-placeholder p')?.textContent || 'Galeri QAF';
    console.log('Gallery item clicked:', label);
  });
});
