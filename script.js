document.addEventListener('DOMContentLoaded', () => {
  const body = document.body;
  const themeToggle = document.getElementById('themeToggle');
  const loadingScreen = document.getElementById('loadingScreen');
  const navbar = document.getElementById('navbar');
  const navLinks = document.getElementById('navLinks');
  const menuToggle = document.getElementById('menuToggle');
  const scrollProgress = document.getElementById('scrollProgress');
  const cursorDot = document.getElementById('cursorDot');
  const cursorRing = document.getElementById('cursorRing');
  const typingText = document.getElementById('typingText');
  const testimonialTrack = document.getElementById('testimonialTrack');
  const galleryFilters = document.getElementById('galleryFilters');
  const galleryItems = document.querySelectorAll('.gallery-item');
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');

  const themeKey = 'novaforge-theme';
  const savedTheme = localStorage.getItem(themeKey);
  if (savedTheme === 'light') {
    body.classList.add('light-mode');
  }

  themeToggle.addEventListener('click', () => {
    body.classList.toggle('light-mode');
    localStorage.setItem(themeKey, body.classList.contains('light-mode') ? 'light' : 'dark');
  });

  window.addEventListener('load', () => {
    setTimeout(() => {
      loadingScreen.classList.add('hidden');
    }, 1200);
  });

  menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('mobile-open');
    menuToggle.classList.toggle('open');
  });

  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('mobile-open');
    });
  });

  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY / (document.documentElement.scrollHeight - window.innerHeight);
    scrollProgress.style.width = `${Math.min(scrolled * 100, 100)}%`;

    if (window.scrollY > 24) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  document.addEventListener('mousemove', (event) => {
    cursorDot.style.left = `${event.clientX}px`;
    cursorDot.style.top = `${event.clientY}px`;
    cursorRing.style.left = `${event.clientX}px`;
    cursorRing.style.top = `${event.clientY}px`;
  });

  document.querySelectorAll('a, button, .gallery-item, .service-card, .contact-form input, .contact-form textarea').forEach(el => {
    el.addEventListener('mouseenter', () => body.classList.add('cursor-glow'));
    el.addEventListener('mouseleave', () => body.classList.remove('cursor-glow'));
  });

  const phrases = [
    'immersive web launches',
    'brand strategy systems',
    'interactive product stories',
    'conversion-focused experiences'
  ];

  let phraseIndex = 0;
  let charIndex = 0;
  let deleting = false;

  function typeText() {
    const currentPhrase = phrases[phraseIndex];
    if (!deleting) {
      typingText.textContent = currentPhrase.slice(0, charIndex + 1);
      charIndex += 1;
      if (charIndex === currentPhrase.length) {
        deleting = true;
        setTimeout(typeText, 1400);
        return;
      }
    } else {
      typingText.textContent = currentPhrase.slice(0, charIndex - 1);
      charIndex -= 1;
      if (charIndex === 0) {
        deleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
      }
    }

    setTimeout(typeText, deleting ? 55 : 95);
  }

  typeText();

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

  const counters = document.querySelectorAll('.count-up');
  const counterObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const element = entry.target;
        const target = Number(element.dataset.target);
        let start = 0;
        const duration = 1200;
        const startTime = performance.now();

        const step = (currentTime) => {
          const progress = Math.min((currentTime - startTime) / duration, 1);
          const value = Math.floor(progress * target);
          element.textContent = value;
          if (progress < 1) {
            requestAnimationFrame(step);
          } else {
            element.textContent = target;
          }
        };

        requestAnimationFrame(step);
        observer.unobserve(element);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(counter => counterObserver.observe(counter));

  let currentSlide = 0;
  const testimonialCards = Array.from(document.querySelectorAll('.testimonial-card'));
  const sliderDots = document.getElementById('sliderDots');

  testimonialCards.forEach((_, index) => {
    const dot = document.createElement('button');
    dot.className = 'slider-dot' + (index === 0 ? ' active' : '');
    dot.type = 'button';
    dot.addEventListener('click', () => showSlide(index));
    sliderDots.appendChild(dot);
  });

  const dots = Array.from(sliderDots.children);

  function showSlide(index) {
    testimonialCards.forEach((card, cardIndex) => {
      card.classList.toggle('active', cardIndex === index);
    });
    dots.forEach((dot, dotIndex) => {
      dot.classList.toggle('active', dotIndex === index);
    });
    currentSlide = index;
  }

  document.getElementById('nextSlide').addEventListener('click', () => {
    showSlide((currentSlide + 1) % testimonialCards.length);
  });

  document.getElementById('prevSlide').addEventListener('click', () => {
    showSlide((currentSlide - 1 + testimonialCards.length) % testimonialCards.length);
  });

  let slideTimer = setInterval(() => {
    showSlide((currentSlide + 1) % testimonialCards.length);
  }, 4500);

  document.querySelectorAll('.testimonial-slider').forEach(slider => {
    slider.addEventListener('mouseenter', () => clearInterval(slideTimer));
    slider.addEventListener('mouseleave', () => {
      slideTimer = setInterval(() => {
        showSlide((currentSlide + 1) % testimonialCards.length);
      }, 4500);
    });
  });

  galleryFilters.addEventListener('click', (event) => {
    if (!event.target.matches('.filter-btn')) return;
    galleryFilters.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');

    const filter = event.target.dataset.filter;
    galleryItems.forEach(item => {
      const match = filter === 'all' || item.dataset.category === filter;
      item.style.display = match ? 'block' : 'none';
      item.animate([
        { opacity: 0, transform: 'translateY(12px) scale(0.98)' },
        { opacity: 1, transform: 'translateY(0) scale(1)' }
      ], { duration: 420, easing: 'ease-out' });
    });
  });

  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const submitButton = contactForm.querySelector('.submit-btn');
    submitButton.textContent = 'Sending...';
    submitButton.disabled = true;

    setTimeout(() => {
      formStatus.textContent = 'Thanks! Your inquiry is ready to be reviewed.';
      contactForm.reset();
      submitButton.textContent = 'Send inquiry';
      submitButton.disabled = false;
    }, 1400);
  });
});
