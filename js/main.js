/* ==========================================
   MAIN JS — Interactivity
   ========================================== */

// ---- Mobile Menu ----
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

hamburger.addEventListener('click', () => {
  const isOpen = navMenu.classList.toggle('open');
  hamburger.classList.toggle('active');
  hamburger.setAttribute('aria-expanded', isOpen);
});

// Close menu when clicking a link
navMenu.querySelectorAll('.navbar__link').forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('open');
    hamburger.classList.remove('active');
    hamburger.setAttribute('aria-expanded', 'false');
  });
});

// ---- Navbar Scroll Effect ----
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
}, { passive: true });

// ---- Scroll Animations (Intersection Observer) ----
const animatedElements = document.querySelectorAll('.animate-on-scroll');

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -40px 0px'
  });

  animatedElements.forEach(el => observer.observe(el));
} else {
  // Fallback: show everything
  animatedElements.forEach(el => el.classList.add('is-visible'));
}

// ---- Smooth Scroll for CTA ----
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  if (anchor.getAttribute('href') === '#crypto-pay') return; // handled separately
  anchor.addEventListener('click', (e) => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// ---- Crypto Payment Modal ----
const cryptoModal = document.getElementById('cryptoModal');
const closeCryptoModal = document.getElementById('closeCryptoModal');
const cryptoProductName = document.getElementById('cryptoProductName');
const copyWalletBtn = document.getElementById('copyWallet');
const walletAddress = document.getElementById('walletAddress');

const productNames = {
  'ea-gestion': 'EA GESTIÓN',
  'ea-neutralizacion': 'EA NEUTRALIZACIÓN'
};

document.querySelectorAll('.btn--crypto').forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    const product = btn.dataset.product;
    cryptoProductName.textContent = productNames[product] || product;
    cryptoModal.classList.add('active');
  });
});

closeCryptoModal.addEventListener('click', () => {
  cryptoModal.classList.remove('active');
});

cryptoModal.addEventListener('click', (e) => {
  if (e.target === cryptoModal) cryptoModal.classList.remove('active');
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    cryptoModal.classList.remove('active');
    document.querySelectorAll('.modal-overlay.active').forEach(m => m.classList.remove('active'));
  }
});

// ---- Product Detail Modals ----
document.querySelectorAll('[data-open-modal]').forEach(btn => {
  btn.addEventListener('click', () => {
    const modal = document.getElementById(btn.dataset.openModal);
    if (modal) modal.classList.add('active');
  });
});

document.querySelectorAll('[data-close-modal]').forEach(btn => {
  btn.addEventListener('click', () => {
    const modal = document.getElementById(btn.dataset.closeModal);
    if (modal) modal.classList.remove('active');
  });
});

document.querySelectorAll('#productModal1, #productModal2').forEach(overlay => {
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) overlay.classList.remove('active');
  });
});

copyWalletBtn.addEventListener('click', () => {
  const address = walletAddress.textContent;
  navigator.clipboard.writeText(address).then(() => {
    const lang = document.documentElement.lang;
    copyWalletBtn.textContent = lang === 'es' ? 'Copiado!' : 'Copied!';
    setTimeout(() => {
      copyWalletBtn.textContent = lang === 'es' ? 'Copiar' : 'Copy';
    }, 2000);
  });
});
