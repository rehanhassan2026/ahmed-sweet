/* ============================================
   Ahmed Sweets — Vanilla JavaScript
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  initPreloader();
  initCursorGlow();
  initNavigation();
  initScrollReveal();
  initCounterAnimation();
  initHeroParticles();
  initProductFilters();
  initProductCart();
  initTestimonialSlider();
  initContactForm();
  initNewsletterForm();
  initSmoothScroll();
});

/* ---- Preloader ---- */
function initPreloader() {
  const preloader = document.getElementById('preloader');
  document.body.classList.add('loading');

  window.addEventListener('load', () => {
    setTimeout(() => {
      preloader.classList.add('hidden');
      document.body.classList.remove('loading');
      document.body.classList.add('loaded');
      triggerHeroAnimations();
    }, 2000);
  });
}

function triggerHeroAnimations() {
  document.querySelectorAll('.hero .reveal-up').forEach((el) => {
    el.classList.add('revealed');
  });
}

/* ---- Cursor Glow ---- */
function initCursorGlow() {
  const glow = document.getElementById('cursorGlow');
  if (!glow || window.matchMedia('(pointer: coarse)').matches) return;

  let mouseX = 0;
  let mouseY = 0;
  let glowX = 0;
  let glowY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  function animateGlow() {
    glowX += (mouseX - glowX) * 0.08;
    glowY += (mouseY - glowY) * 0.08;
    glow.style.left = glowX + 'px';
    glow.style.top = glowY + 'px';
    requestAnimationFrame(animateGlow);
  }

  animateGlow();
}

/* ---- Navigation ---- */
function initNavigation() {
  const header = document.getElementById('header');
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  const links = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 50);
  });

  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navLinks.classList.toggle('open');
  });

  links.forEach((link) => {
    link.addEventListener('click', () => {
      navToggle.classList.remove('active');
      navLinks.classList.remove('open');
    });
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          links.forEach((link) => {
            link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
          });
        }
      });
    },
    { rootMargin: '-40% 0px -40% 0px' }
  );

  sections.forEach((section) => observer.observe(section));
}

/* ---- Scroll Reveal ---- */
function initScrollReveal() {
  const revealElements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -50px 0px' }
  );

  revealElements.forEach((el) => {
    if (!el.closest('.hero')) {
      observer.observe(el);
    }
  });
}

/* ---- Counter Animation ---- */
function initCounterAnimation() {
  const counters = document.querySelectorAll('.stat-number');
  let animated = false;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !animated) {
          animated = true;
          counters.forEach((counter) => animateCounter(counter));
        }
      });
    },
    { threshold: 0.5 }
  );

  const statsSection = document.querySelector('.hero-stats');
  if (statsSection) observer.observe(statsSection);
}

function animateCounter(element) {
  const target = parseInt(element.dataset.target, 10);
  const duration = 2000;
  const start = performance.now();

  function update(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.floor(eased * target);

    element.textContent = formatNumber(current);

    if (progress < 1) {
      requestAnimationFrame(update);
    } else {
      element.textContent = formatNumber(target);
    }
  }

  requestAnimationFrame(update);
}

function formatNumber(num) {
  if (num >= 1000) {
    return (num / 1000).toFixed(num >= 10000 ? 0 : 1) + 'K';
  }
  return num.toString();
}

/* ---- Hero Particles ---- */
function initHeroParticles() {
  const container = document.getElementById('heroParticles');
  if (!container) return;

  const particleCount = 30;

  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement('div');
    particle.classList.add('particle');
    particle.style.left = Math.random() * 100 + '%';
    particle.style.animationDelay = Math.random() * 8 + 's';
    particle.style.animationDuration = 6 + Math.random() * 6 + 's';
    particle.style.width = particle.style.height = 2 + Math.random() * 4 + 'px';
    container.appendChild(particle);
  }
}

/* ---- Product Filters ---- */
function initProductFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.product-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;

      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      cards.forEach((card, index) => {
        const category = card.dataset.category;
        const show = filter === 'all' || category === filter;

        if (show) {
          card.classList.remove('hidden-card');
          card.classList.remove('filter-animate');
          void card.offsetWidth;
          card.classList.add('filter-animate');
          card.style.animationDelay = index * 0.05 + 's';
        } else {
          card.classList.add('hidden-card');
          card.classList.remove('filter-animate');
        }
      });
    });
  });
}

/* ---- Product Cart (Toast) ---- */
function initProductCart() {
  const productBtns = document.querySelectorAll('.product-btn');
  const toast = document.getElementById('toast');
  const toastMessage = document.getElementById('toastMessage');
  let toastTimeout;

  productBtns.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      const card = e.target.closest('.product-card');
      const name = card.querySelector('h3').textContent;

      showToast(`${name} added to cart!`);

      btn.textContent = 'Added ✓';
      btn.style.background = 'var(--color-gold)';
      btn.style.color = 'var(--color-bg)';

      setTimeout(() => {
        btn.textContent = 'Add to Cart';
        btn.style.background = '';
        btn.style.color = '';
      }, 2000);
    });
  });

  function showToast(message) {
    clearTimeout(toastTimeout);
    toastMessage.textContent = message;
    toast.classList.add('show');

    toastTimeout = setTimeout(() => {
      toast.classList.remove('show');
    }, 3000);
  }
}

/* ---- Testimonial Slider ---- */
function initTestimonialSlider() {
  const track = document.getElementById('testimonialTrack');
  const cards = track.querySelectorAll('.testimonial-card');
  const prevBtn = document.getElementById('prevTestimonial');
  const nextBtn = document.getElementById('nextTestimonial');
  const dotsContainer = document.getElementById('testimonialDots');

  let current = 0;
  let autoplayInterval;

  cards.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.classList.add('testimonial-dot');
    dot.setAttribute('aria-label', `Go to testimonial ${i + 1}`);
    if (i === 0) dot.classList.add('active');
    dot.addEventListener('click', () => goTo(i));
    dotsContainer.appendChild(dot);
  });

  const dots = dotsContainer.querySelectorAll('.testimonial-dot');

  function goTo(index) {
    cards[current].classList.remove('active');
    dots[current].classList.remove('active');

    current = (index + cards.length) % cards.length;

    cards[current].classList.add('active');
    dots[current].classList.add('active');
  }

  prevBtn.addEventListener('click', () => goTo(current - 1));
  nextBtn.addEventListener('click', () => goTo(current + 1));

  function startAutoplay() {
    autoplayInterval = setInterval(() => goTo(current + 1), 5000);
  }

  function resetAutoplay() {
    clearInterval(autoplayInterval);
    startAutoplay();
  }

  prevBtn.addEventListener('click', resetAutoplay);
  nextBtn.addEventListener('click', resetAutoplay);
  dots.forEach((dot) => dot.addEventListener('click', resetAutoplay));

  startAutoplay();

  track.addEventListener('mouseenter', () => clearInterval(autoplayInterval));
  track.addEventListener('mouseleave', startAutoplay);
}

/* ---- Contact Form ---- */
function initContactForm() {
  const form = document.getElementById('contactForm');
  const success = document.getElementById('formSuccess');
  const submitBtn = form.querySelector('button[type="submit"]');

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    submitBtn.classList.add('loading');
    submitBtn.disabled = true;

    setTimeout(() => {
      submitBtn.classList.remove('loading');
      submitBtn.disabled = false;
      success.classList.add('show');
      form.reset();

      setTimeout(() => success.classList.remove('show'), 5000);
    }, 1500);
  });

  form.querySelectorAll('input, textarea').forEach((field) => {
    field.addEventListener('focus', () => {
      field.parentElement.style.transform = 'scale(1.01)';
      field.parentElement.style.transition = 'transform 0.3s';
    });
    field.addEventListener('blur', () => {
      field.parentElement.style.transform = 'scale(1)';
    });
  });
}

/* ---- Newsletter Form ---- */
function initNewsletterForm() {
  const form = document.getElementById('newsletterForm');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = form.querySelector('input');
    const btn = form.querySelector('button');

    btn.textContent = '✓';
    btn.style.background = '#4caf50';

    setTimeout(() => {
      btn.textContent = '→';
      btn.style.background = '';
      input.value = '';
    }, 2000);
  });
}

/* ---- Smooth Scroll ---- */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (href === '#') return;

      const target = document.querySelector(href);
      if (!target) return;

      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    });
  });
}

/* ---- Parallax on scroll ---- */
window.addEventListener('scroll', () => {
  const scrolled = window.scrollY;

  document.querySelectorAll('.hero-orb').forEach((orb, i) => {
    const speed = 0.05 + i * 0.02;
    orb.style.transform = `translateY(${scrolled * speed}px)`;
  });

  document.querySelectorAll('.showcase-card').forEach((card, i) => {
    const speed = 0.03 + i * 0.01;
    card.style.transform = `translateY(${scrolled * speed * -1}px)`;
  });
});

/* ---- Gallery click effect ---- */
document.querySelectorAll('.gallery-item').forEach((item) => {
  item.addEventListener('click', () => {
    item.style.animation = 'card-pop 0.4s ease';
    setTimeout(() => {
      item.style.animation = '';
    }, 400);
  });
});

/* ---- Tilt effect on product cards ---- */
document.querySelectorAll('.product-card').forEach((card) => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = (y - centerY) / 20;
    const rotateY = (centerX - x) / 20;

    card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});
