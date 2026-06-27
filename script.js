// =========================================
// DEVI ARTS — Main JavaScript
// =========================================

document.addEventListener('DOMContentLoaded', () => {

  // =========================================
  // PAGE LOADER
  // =========================================
  const loader = document.getElementById('page-loader');
  window.addEventListener('load', () => {
    setTimeout(() => {
      loader.classList.add('hidden');
      document.body.style.overflow = '';
    }, 1800);
  });
  document.body.style.overflow = 'hidden';


  // =========================================
  // THEME TOGGLE (Dark / Light)
  // =========================================
  const root = document.documentElement;
  const themeToggle = document.getElementById('theme-toggle');
  const themeIcon = document.getElementById('theme-icon');
  let currentTheme = localStorage.getItem('devi-theme') || 'light';

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    localStorage.setItem('devi-theme', theme);
    currentTheme = theme;
    themeIcon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
  }
  applyTheme(currentTheme);

  themeToggle.addEventListener('click', () => {
    applyTheme(currentTheme === 'dark' ? 'light' : 'dark');
  });


  // =========================================
  // STICKY NAVBAR
  // =========================================
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  }, { passive: true });


  // =========================================
  // MOBILE MENU
  // =========================================
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileOverlay = document.getElementById('mobile-overlay');
  const mobileLinks = document.querySelectorAll('.mobile-nav-links a');

  function openMenu() {
    hamburger.classList.add('open');
    mobileMenu.classList.add('open');
    mobileOverlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closeMenu() {
    hamburger.classList.remove('open');
    mobileMenu.classList.remove('open');
    mobileOverlay.classList.remove('open');
    document.body.style.overflow = '';
  }

  hamburger.addEventListener('click', () => {
    mobileMenu.classList.contains('open') ? closeMenu() : openMenu();
  });
  mobileOverlay.addEventListener('click', closeMenu);
  mobileLinks.forEach(link => link.addEventListener('click', closeMenu));


  // =========================================
  // HERO BG SCALE-IN
  // =========================================
  const heroBg = document.querySelector('.hero-bg');
  if (heroBg) {
    setTimeout(() => { heroBg.style.transform = 'scale(1)'; }, 100);
  }


  // =========================================
  // SCROLL REVEAL (Intersection Observer)
  // =========================================
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, (entry.target.dataset.delay || 0));
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

  revealElements.forEach(el => revealObserver.observe(el));


  // =========================================
  // ANIMATED COUNTERS
  // =========================================
  const counters = document.querySelectorAll('[data-count]');
  let countersStarted = false;

  function animateCounter(el) {
    const target = parseInt(el.dataset.count);
    const suffix = el.dataset.suffix || '';
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;
    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      el.textContent = Math.floor(current) + suffix;
    }, 16);
  }

  const counterSection = document.getElementById('why-us');
  if (counterSection) {
    const counterObserver = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && !countersStarted) {
        countersStarted = true;
        counters.forEach(c => animateCounter(c));
      }
    }, { threshold: 0.3 });
    counterObserver.observe(counterSection);
  }


  // =========================================
  // PORTFOLIO FILTERS + MASONRY
  // =========================================
  const filterBtns = document.querySelectorAll('.filter-btn');
  const portfolioItems = document.querySelectorAll('.portfolio-item');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      portfolioItems.forEach(item => {
        const match = filter === 'all' || item.dataset.category === filter;
        item.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
        if (match) {
          item.style.opacity = '1';
          item.style.transform = 'scale(1)';
          item.style.display = 'block';
        } else {
          item.style.opacity = '0';
          item.style.transform = 'scale(0.95)';
          setTimeout(() => {
            if (item.style.opacity === '0') item.style.display = 'none';
          }, 400);
        }
      });
    });
  });


  // =========================================
  // LIGHTBOX
  // =========================================
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxPrev = document.getElementById('lightbox-prev');
  const lightboxNext = document.getElementById('lightbox-next');
  let currentLightboxIndex = 0;
  let visibleItems = [];

  function openLightbox(index) {
    visibleItems = [...document.querySelectorAll('.portfolio-item:not([style*="display: none"]) img')];
    if (!visibleItems.length) return;
    currentLightboxIndex = index;
    lightboxImg.src = visibleItems[index].src;
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  document.querySelectorAll('.portfolio-item').forEach((item, i) => {
    item.addEventListener('click', () => openLightbox(i));
  });

  function closeLightbox() {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
  }

  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });

  lightboxPrev.addEventListener('click', (e) => {
    e.stopPropagation();
    currentLightboxIndex = (currentLightboxIndex - 1 + visibleItems.length) % visibleItems.length;
    lightboxImg.src = visibleItems[currentLightboxIndex].src;
  });
  lightboxNext.addEventListener('click', (e) => {
    e.stopPropagation();
    currentLightboxIndex = (currentLightboxIndex + 1) % visibleItems.length;
    lightboxImg.src = visibleItems[currentLightboxIndex].src;
  });

  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') lightboxPrev.click();
    if (e.key === 'ArrowRight') lightboxNext.click();
  });


  // =========================================
  // TESTIMONIALS SLIDER
  // =========================================
  const track = document.querySelector('.testimonials-track');
  const dots = document.querySelectorAll('.slider-dot');
  const cards = document.querySelectorAll('.testimonial-card');
  let slideIndex = 0;
  let autoSlideTimer;

  function getSlideWidth() {
    if (window.innerWidth <= 900) return 100;
    if (window.innerWidth <= 1100) return 50;
    return 33.333;
  }

  function goToSlide(index) {
    const maxSlide = Math.max(0, cards.length - Math.round(100 / getSlideWidth()));
    slideIndex = Math.max(0, Math.min(index, maxSlide));
    track.style.transform = `translateX(-${slideIndex * getSlideWidth()}%)`;
    dots.forEach((d, i) => d.classList.toggle('active', i === slideIndex));
  }

  dots.forEach((dot, i) => dot.addEventListener('click', () => {
    goToSlide(i);
    resetAutoSlide();
  }));

  function resetAutoSlide() {
    clearInterval(autoSlideTimer);
    autoSlideTimer = setInterval(() => {
      const maxSlide = Math.max(0, cards.length - Math.round(100 / getSlideWidth()));
      goToSlide(slideIndex >= maxSlide ? 0 : slideIndex + 1);
    }, 5000);
  }
  goToSlide(0);
  resetAutoSlide();

  window.addEventListener('resize', () => goToSlide(slideIndex));


  // =========================================
  // FAQ ACCORDION
  // =========================================
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    question.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      faqItems.forEach(i => i.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
  });


  // =========================================
  // CONTACT FORM
  // =========================================
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = contactForm.querySelector('[type="submit"]');
      const originalText = btn.innerHTML;
      btn.innerHTML = '<i class="fas fa-check"></i> <span>Message Sent!</span>';
      btn.style.background = 'linear-gradient(135deg, #4CAF50, #388E3C)';
      setTimeout(() => {
        btn.innerHTML = originalText;
        btn.style.background = '';
        contactForm.reset();
      }, 3500);
    });
  }

  // WhatsApp quick quote button
  const waBtn = document.getElementById('wa-float');
  if (waBtn) {
    waBtn.addEventListener('click', () => {
      const msg = encodeURIComponent("Hello Devi Arts! I'd like to get a quote for my project. Could you please help?");
      window.open(`https://wa.me/919999999999?text=${msg}`, '_blank');
    });
  }

  // =========================================
  // ACTIVE NAV LINK ON SCROLL
  // =========================================
  const sections = document.querySelectorAll('section[id]');
  const navLinksList = document.querySelectorAll('.nav-links a, .mobile-nav-links a');

  function updateActiveNav() {
    const scrollPos = window.scrollY + 120;
    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');
      if (scrollPos >= top && scrollPos < top + height) {
        navLinksList.forEach(link => {
          link.classList.remove('nav-active');
          if (link.getAttribute('href') === `#${id}`) link.classList.add('nav-active');
        });
      }
    });
  }
  window.addEventListener('scroll', updateActiveNav, { passive: true });

});
