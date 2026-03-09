/* ============================================
   ROYAL BLADE BARBER LOUNGE — Script
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ---------- Preloader ----------
  const preloader = document.getElementById('preloader');
  window.addEventListener('load', () => {
    setTimeout(() => {
      preloader.classList.add('hidden');
    }, 1500);
  });
  // Fallback in case load already fired
  setTimeout(() => {
    preloader.classList.add('hidden');
  }, 3000);

  // ---------- Navbar Scroll ----------
  const navbar = document.getElementById('navbar');
  const backToTop = document.getElementById('backToTop');

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    
    if (scrollY > 80) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    if (scrollY > 500) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }

    // Active nav link based on scroll position
    updateActiveNavLink();
  });

  // ---------- Mobile Navigation ----------
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
  });

  // Close mobile nav on link click
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navLinks.classList.remove('active');
    });
  });

  // ---------- Active Nav Link ----------
  function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const scrollPos = window.scrollY + 150;

    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');
      const link = document.querySelector(`.nav-link[href="#${id}"]`);

      if (link) {
        if (scrollPos >= top && scrollPos < top + height) {
          document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
          link.classList.add('active');
        }
      }
    });
  }

  // ---------- Smooth Scroll ----------
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        const offset = 80;
        const top = target.offsetTop - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  // ---------- Back to Top ----------
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // ---------- AOS (Animate on Scroll) ----------
  const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = entry.target.getAttribute('data-aos-delay') || 0;
        setTimeout(() => {
          entry.target.classList.add('aos-animate');
        }, parseInt(delay));
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  document.querySelectorAll('[data-aos]').forEach(el => {
    observer.observe(el);
  });

  // ---------- Counter Animation ----------
  function animateCounters() {
    const counters = document.querySelectorAll('.stat-number');
    counters.forEach(counter => {
      const target = parseInt(counter.getAttribute('data-count'));
      const duration = 2000;
      const step = target / (duration / 16);
      let current = 0;

      const updateCounter = () => {
        current += step;
        if (current < target) {
          counter.textContent = Math.floor(current).toLocaleString();
          requestAnimationFrame(updateCounter);
        } else {
          counter.textContent = target.toLocaleString();
        }
      };

      updateCounter();
    });
  }

  // Observe hero stats section
  const heroStats = document.querySelector('.hero-stats');
  if (heroStats) {
    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounters();
          counterObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    counterObserver.observe(heroStats);
  }

  // ---------- Gallery Filter ----------
  const filterBtns = document.querySelectorAll('.filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      galleryItems.forEach(item => {
        if (filter === 'all' || item.getAttribute('data-category') === filter) {
          item.classList.remove('hidden');
          item.style.animation = 'fadeIn 0.5s ease forwards';
        } else {
          item.classList.add('hidden');
        }
      });
    });
  });

  // ---------- Gallery Lightbox ----------
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxClose = document.getElementById('lightboxClose');

  galleryItems.forEach(item => {
    item.addEventListener('click', () => {
      const img = item.querySelector('img');
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      lightbox.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  });

  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
  }

  // Close lightbox with Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
  });

  // ---------- Reviews Slider ----------
  const reviewsTrack = document.getElementById('reviewsTrack');
  const reviewCards = document.querySelectorAll('.review-card');
  const prevBtn = document.getElementById('prevReview');
  const nextBtn = document.getElementById('nextReview');
  const dotsContainer = document.getElementById('reviewDots');
  let currentReview = 0;
  let autoSlideInterval;

  // Create dots
  reviewCards.forEach((_, index) => {
    const dot = document.createElement('div');
    dot.classList.add('review-dot');
    if (index === 0) dot.classList.add('active');
    dot.addEventListener('click', () => goToReview(index));
    dotsContainer.appendChild(dot);
  });

  function goToReview(index) {
    currentReview = index;
    reviewsTrack.style.transform = `translateX(-${currentReview * 100}%)`;
    updateDots();
    resetAutoSlide();
  }

  function updateDots() {
    document.querySelectorAll('.review-dot').forEach((dot, i) => {
      dot.classList.toggle('active', i === currentReview);
    });
  }

  prevBtn.addEventListener('click', () => {
    currentReview = currentReview > 0 ? currentReview - 1 : reviewCards.length - 1;
    goToReview(currentReview);
  });

  nextBtn.addEventListener('click', () => {
    currentReview = currentReview < reviewCards.length - 1 ? currentReview + 1 : 0;
    goToReview(currentReview);
  });

  // Auto-slide
  function startAutoSlide() {
    autoSlideInterval = setInterval(() => {
      currentReview = currentReview < reviewCards.length - 1 ? currentReview + 1 : 0;
      goToReview(currentReview);
    }, 5000);
  }

  function resetAutoSlide() {
    clearInterval(autoSlideInterval);
    startAutoSlide();
  }

  startAutoSlide();

  // ---------- Booking Form ----------
  const bookingForm = document.getElementById('bookingForm');
  const successModal = document.getElementById('successModal');
  const closeModal = document.getElementById('closeModal');

  // Set min date to today
  const dateInput = document.getElementById('date');
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);
  }

  bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Show success modal
    successModal.classList.add('active');
    document.body.style.overflow = 'hidden';
    
    // Reset form
    bookingForm.reset();
  });

  closeModal.addEventListener('click', () => {
    successModal.classList.remove('active');
    document.body.style.overflow = '';
  });

  successModal.addEventListener('click', (e) => {
    if (e.target === successModal) {
      successModal.classList.remove('active');
      document.body.style.overflow = '';
    }
  });

  // ---------- Hero Particles (Gold Dust) ----------
  const particlesContainer = document.getElementById('heroParticles');
  
  function createParticle() {
    const particle = document.createElement('div');
    particle.style.cssText = `
      position: absolute;
      width: ${Math.random() * 4 + 1}px;
      height: ${Math.random() * 4 + 1}px;
      background: rgba(200, 164, 94, ${Math.random() * 0.5 + 0.2});
      border-radius: 50%;
      left: ${Math.random() * 100}%;
      top: ${Math.random() * 100}%;
      animation: particleFloat ${Math.random() * 8 + 4}s ease-in-out infinite;
      animation-delay: ${Math.random() * 5}s;
    `;
    particlesContainer.appendChild(particle);
  }

  // Create particles
  for (let i = 0; i < 30; i++) {
    createParticle();
  }

  // Add particle animation
  const styleSheet = document.createElement('style');
  styleSheet.textContent = `
    @keyframes particleFloat {
      0%, 100% { 
        transform: translateY(0) translateX(0); 
        opacity: 0; 
      }
      25% { 
        opacity: 1; 
      }
      50% { 
        transform: translateY(-100px) translateX(50px); 
        opacity: 0.8; 
      }
      75% { 
        opacity: 0.3; 
      }
    }
    @keyframes fadeIn {
      from { opacity: 0; transform: scale(0.9); }
      to { opacity: 1; transform: scale(1); }
    }
  `;
  document.head.appendChild(styleSheet);

  // ---------- Credit Strip Sparkles ----------
  const creditSparkles = document.getElementById('creditSparkles');
  if (creditSparkles) {
    function createSparkle() {
      const sparkle = document.createElement('div');
      const size = Math.random() * 4 + 2;
      const left = Math.random() * 100;
      const animDuration = Math.random() * 2 + 1.5;
      sparkle.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        background: var(--gold);
        border-radius: 50%;
        left: ${left}%;
        bottom: -10px;
        opacity: 0;
        box-shadow: 0 0 ${size * 3}px rgba(200, 164, 94, 0.6);
        animation: sparkleRise ${animDuration}s ease-out forwards;
      `;
      creditSparkles.appendChild(sparkle);
      setTimeout(() => sparkle.remove(), animDuration * 1000);
    }

    // Observe credit strip and spawn sparkles when visible
    const creditStrip = document.querySelector('.credit-strip');
    if (creditStrip) {
      const sparkleObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const sparkleInterval = setInterval(() => createSparkle(), 300);
            setTimeout(() => clearInterval(sparkleInterval), 10000);
            // Restart sparkles on re-entry
          }
        });
      }, { threshold: 0.3 });
      sparkleObserver.observe(creditStrip);
    }

    // Add sparkle animation keyframe
    const sparkleStyle = document.createElement('style');
    sparkleStyle.textContent = `
      @keyframes sparkleRise {
        0% { transform: translateY(0) scale(0); opacity: 0; }
        20% { opacity: 1; transform: translateY(-20px) scale(1); }
        100% { transform: translateY(-120px) scale(0); opacity: 0; }
      }
    `;
    document.head.appendChild(sparkleStyle);
  }

  // ---------- Tilt Effect on Service Cards ----------
  const serviceCards = document.querySelectorAll('.service-card, .pricing-card');
  
  serviceCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = (y - centerY) / 20;
      const rotateY = (centerX - x) / 20;
      
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

});
