document.addEventListener('DOMContentLoaded', () => {

  // ==========================================
  // 1. Mobile Menu Toggling
  // ==========================================
  const hamburgerBtn = document.getElementById('hamburger-btn');
  const mobileNav = document.getElementById('mobile-nav');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');
  const header = document.querySelector('header');

  function toggleMobileMenu() {
    hamburgerBtn.classList.toggle('active');
    mobileNav.classList.toggle('active');
    if (header) {
      header.classList.toggle('mobile-menu-active');
    }
    
    if (hamburgerBtn.classList.contains('active')) {
      document.body.style.overflow = 'hidden'; // Prevents background scroll
    } else {
      document.body.style.overflow = '';
    }
  }

  if (hamburgerBtn) {
    hamburgerBtn.addEventListener('click', toggleMobileMenu);
  }

  // Close mobile menu when clicking a link
  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (mobileNav.classList.contains('active')) {
        toggleMobileMenu();
      }
    });
  });

  // ==========================================
  // 2. Active Link on Scroll & Header Styles
  // ==========================================
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    // Glassy header background after scroll
    if (header) {
      if (window.scrollY > 50) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    }

    // Active Section Link Highlight
    let currentSectionId = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 180;
      const sectionHeight = section.clientHeight;
      if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
        currentSectionId = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSectionId}`) {
        link.classList.add('active');
      }
    });
  });

  // ==========================================
  // 3. Tools Filter System
  // ==========================================
  const filterBtns = document.querySelectorAll('.filter-btn');
  const toolCards = document.querySelectorAll('.tool-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Remove active from buttons
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      toolCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filterValue === 'all' || category === filterValue) {
          card.style.display = 'flex';
          // Fade in micro-animation
          card.style.opacity = '0';
          card.style.transform = 'translateY(10px)';
          setTimeout(() => {
            card.style.transition = 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, 50);
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // ==========================================
  // 4. Testimonials Responsive Slider
  // ==========================================
  const slider = document.getElementById('testimonials-slider');
  const slides = document.querySelectorAll('.testimonial-slide');
  const prevBtn = document.getElementById('slide-prev');
  const nextBtn = document.getElementById('slide-next');
  const dotsContainer = document.getElementById('slider-dots');

  let currentIndex = 0;

  function getSlidesPerView() {
    if (window.innerWidth <= 768) return 1;
    if (window.innerWidth <= 1200) return 2;
    return 3;
  }

  function setupDots() {
    dotsContainer.innerHTML = '';
    const spv = getSlidesPerView();
    const dotsCount = Math.max(1, slides.length - spv + 1);

    for (let i = 0; i < dotsCount; i++) {
      const dot = document.createElement('button');
      dot.classList.add('slider-dot');
      if (i === currentIndex) dot.classList.add('active');
      dot.setAttribute('aria-label', `Go to testimonial slide ${i + 1}`);
      dot.addEventListener('click', () => {
        currentIndex = i;
        updateSlider();
      });
      dotsContainer.appendChild(dot);
    }
  }

  function updateDots() {
    const dots = dotsContainer.querySelectorAll('.slider-dot');
    dots.forEach((dot, index) => {
      dot.classList.remove('active');
      if (index === currentIndex) {
        dot.classList.add('active');
      }
    });
  }

  function updateSlider() {
    const spv = getSlidesPerView();
    const maxIndex = slides.length - spv;
    if (currentIndex > maxIndex) currentIndex = maxIndex;
    if (currentIndex < 0) currentIndex = 0;

    const offset = -currentIndex * (100 / spv);
    slider.style.transform = `translateX(${offset}%)`;
    updateDots();
  }

  if (prevBtn && nextBtn && slider) {
    prevBtn.addEventListener('click', () => {
      if (currentIndex > 0) {
        currentIndex--;
        updateSlider();
      } else {
        // Wrap around to the end
        currentIndex = slides.length - getSlidesPerView();
        updateSlider();
      }
    });

    nextBtn.addEventListener('click', () => {
      const maxIndex = slides.length - getSlidesPerView();
      if (currentIndex < maxIndex) {
        currentIndex++;
        updateSlider();
      } else {
        // Wrap around to start
        currentIndex = 0;
        updateSlider();
      }
    });

    // Touch Swipe Support
    let startX = 0;
    let endX = 0;

    slider.addEventListener('touchstart', (e) => {
      startX = e.touches[0].clientX;
    }, { passive: true });

    slider.addEventListener('touchmove', (e) => {
      endX = e.touches[0].clientX;
    }, { passive: true });

    slider.addEventListener('touchend', () => {
      const threshold = 50; // swipe minimum distance
      const swipeDistance = startX - endX;

      if (Math.abs(swipeDistance) > threshold) {
        if (swipeDistance > 0) {
          // Swiped Left -> Next Slide
          const maxIndex = slides.length - getSlidesPerView();
          if (currentIndex < maxIndex) {
            currentIndex++;
            updateSlider();
          }
        } else {
          // Swiped Right -> Prev Slide
          if (currentIndex > 0) {
            currentIndex--;
            updateSlider();
          }
        }
      }
    });

    // Initialize Slider
    setupDots();
    updateSlider();

    // Recalculate slider parameters on window resize
    let resizeTimer;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        setupDots();
        updateSlider();
      }, 100);
    });
  }

  // ==========================================
  // 5. Contact Form Validation & Submission
  // ==========================================
  const contactForm = document.getElementById('contact-form');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const nameInput = document.getElementById('name');
      const emailInput = document.getElementById('email');
      const subjectInput = document.getElementById('subject');
      const messageInput = document.getElementById('message');

      let isValid = true;

      // Clean old error message styling
      const inputs = [nameInput, emailInput, subjectInput, messageInput];
      inputs.forEach(input => {
        input.style.borderColor = '';
        input.style.boxShadow = '';
      });

      // Name check
      if (!nameInput.value.trim()) {
        nameInput.style.borderColor = '#EF4444';
        nameInput.style.boxShadow = '0 0 0 4px rgba(239, 68, 68, 0.1)';
        isValid = false;
      }

      // Email check
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailInput.value.trim() || !emailRegex.test(emailInput.value.trim())) {
        emailInput.style.borderColor = '#EF4444';
        emailInput.style.boxShadow = '0 0 0 4px rgba(239, 68, 68, 0.1)';
        isValid = false;
      }

      // Subject check
      if (!subjectInput.value.trim()) {
        subjectInput.style.borderColor = '#EF4444';
        subjectInput.style.boxShadow = '0 0 0 4px rgba(239, 68, 68, 0.1)';
        isValid = false;
      }

      // Message check
      if (!messageInput.value.trim()) {
        messageInput.style.borderColor = '#EF4444';
        messageInput.style.boxShadow = '0 0 0 4px rgba(239, 68, 68, 0.1)';
        isValid = false;
      }

      if (isValid) {
        // Success feedback animation
        const formCard = document.querySelector('.contact-form-card');
        const submitBtn = document.querySelector('.form-submit-btn');
        submitBtn.innerHTML = 'Sending...';
        submitBtn.disabled = true;

        setTimeout(() => {
          formCard.innerHTML = `
            <div style="text-align: center; padding: 2rem 0; display: flex; flex-direction: column; align-items: center; gap: 1.5rem;">
              <div style="width: 80px; height: 80px; background-color: rgba(16, 185, 129, 0.1); color: #10B981; border-radius: 50%; display: flex; justify-content: center; align-items: center;">
                <svg viewBox="0 0 24 24" style="width: 40px; height: 40px; fill: currentColor;">
                  <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
                </svg>
              </div>
              <h3 style="font-family: var(--font-heading); font-size: 1.6rem; font-weight: 800; color: var(--text-dark);">Thank you, ${nameInput.value.trim()}!</h3>
              <p style="color: var(--text-gray); max-width: 320px; font-size: 0.95rem; line-height: 1.5;">Your message has been received successfully. Amin will get back to you within 24 hours.</p>
              <button onclick="window.location.reload()" class="btn btn-secondary" style="margin-top: 1rem; padding: 0.8rem 1.8rem; font-size: 0.85rem;">Send another message</button>
            </div>
          `;
        }, 1200);
      }
    });
  }

  // Three-dot Extra Menu placeholder action (adds premium detail)
  const menuBtn = document.getElementById('menu-btn');
  if (menuBtn) {
    menuBtn.addEventListener('click', () => {
      alert("Welcome to Amin Nabulsi's Personal Business Development Portfolio! Toggle the navigation or scroll below to explore certifications, software tools, and 16 business testimonials.");
    });
  }

  // ==========================================
  // 6. Case Studies Collapsible Methodology
  // ==========================================
  const toggleCaseButtons = document.querySelectorAll('.btn-toggle-case');
  toggleCaseButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-target');
      const drawer = document.getElementById(targetId);
      const card = btn.closest('.case-card');
      
      if (drawer) {
        const isOpen = drawer.classList.contains('open');
        
        if (isOpen) {
          drawer.classList.remove('open');
          card.classList.remove('expanded');
          btn.querySelector('span').textContent = 'View Actions & Methodology';
        } else {
          drawer.classList.add('open');
          card.classList.add('expanded');
          btn.querySelector('span').textContent = 'Hide Actions & Methodology';
        }
      }
    });
  });
});
