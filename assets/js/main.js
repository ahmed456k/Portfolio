/**
* Template Name: Style
* Template URL: https://bootstrapmade.com/style-bootstrap-portfolio-template/
* Updated: Jul 02 2025 with Bootstrap v5.3.7
* Author: BootstrapMade.com
* License: https://bootstrapmade.com/license/
*/

(function() {
  "use strict";

  /**
   * Apply .scrolled class to the body as the page is scrolled down
   */
  function toggleScrolled() {
    const selectBody = document.querySelector('body');
    const selectHeader = document.querySelector('#header');
    if (!selectHeader.classList.contains('scroll-up-sticky') && !selectHeader.classList.contains('sticky-top') && !selectHeader.classList.contains('fixed-top')) return;
    window.scrollY > 100 ? selectBody.classList.add('scrolled') : selectBody.classList.remove('scrolled');
  }

  document.addEventListener('scroll', toggleScrolled);
  window.addEventListener('load', toggleScrolled);

  /**
   * Mobile nav toggle
   */
  const mobileNavToggleBtn = document.querySelector('.mobile-nav-toggle');

  function mobileNavToogle() {
    document.querySelector('body').classList.toggle('mobile-nav-active');
    mobileNavToggleBtn.classList.toggle('bi-list');
    mobileNavToggleBtn.classList.toggle('bi-x');
  }
  if (mobileNavToggleBtn) {
    mobileNavToggleBtn.addEventListener('click', mobileNavToogle);
  }

  /**
   * Hide mobile nav on same-page/hash links
   */
  document.querySelectorAll('#navmenu a').forEach(navmenu => {
    navmenu.addEventListener('click', () => {
      if (document.querySelector('.mobile-nav-active')) {
        mobileNavToogle();
      }
    });

  });

  // Collapse Bootstrap navbar on nav-link click (mobile/tablet)
  document.addEventListener('DOMContentLoaded', function(){
    try {
      const nav = document.getElementById('mainNav');
      if (!nav) return;
      nav.querySelectorAll('.nav-link').forEach(function(link){
        link.addEventListener('click', function(){
          // If collapsible menu is shown, hide it
          if (nav.classList.contains('show')) {
            const bsCollapse = bootstrap.Collapse.getInstance(nav) || new bootstrap.Collapse(nav, {toggle:false});
            bsCollapse.hide();
          }
        });
      });
    } catch (e) {}
  });

  /**
   * Toggle mobile nav dropdowns
   */
  document.querySelectorAll('.navmenu .toggle-dropdown').forEach(navmenu => {
    navmenu.addEventListener('click', function(e) {
      e.preventDefault();
      this.parentNode.classList.toggle('active');
      this.parentNode.nextElementSibling.classList.toggle('dropdown-active');
      e.stopImmediatePropagation();
    });
  });

  /**
   * Scroll top button
   */
  let scrollTop = document.querySelector('.scroll-top');

  function toggleScrollTop() {
    if (scrollTop) {
      window.scrollY > 100 ? scrollTop.classList.add('active') : scrollTop.classList.remove('active');
    }
  }
  scrollTop.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  window.addEventListener('load', toggleScrollTop);
  document.addEventListener('scroll', toggleScrollTop);

  /**
   * Animation on scroll function and init
   */
  function aosInit() {
    AOS.init({
      duration: 600,
      easing: 'ease-in-out',
      once: true,
      mirror: false
    });
  }
  window.addEventListener('load', aosInit);

  /**
   * Initiate Pure Counter
   */
  new PureCounter();

  /**
   * Init typed.js
   */
  const selectTyped = document.querySelector('.typed');
  if (selectTyped) {
    let typed_strings = selectTyped.getAttribute('data-typed-items');
    typed_strings = typed_strings.split(',');
    new Typed('.typed', {
      strings: typed_strings,
      loop: true,
      typeSpeed: 100,
      backSpeed: 50,
      backDelay: 2000
    });
  }

  /**
   * Animate the skills items on reveal
   */
  let skillsAnimation = document.querySelectorAll('.skills-animation');
  skillsAnimation.forEach((item) => {
    new Waypoint({
      element: item,
      offset: '80%',
      handler: function(direction) {
        let progress = item.querySelectorAll('.progress .progress-bar');
        progress.forEach(el => {
          el.style.width = el.getAttribute('aria-valuenow') + '%';
        });
      }
    });
  });

  /**
   * Initiate glightbox
   */
  const glightbox = GLightbox({
    selector: '.glightbox'
  });

  /**
   * Init isotope layout and filters
   */
  document.querySelectorAll('.isotope-layout').forEach(function(isotopeItem) {
    let layout = isotopeItem.getAttribute('data-layout') ?? 'masonry';
    let filter = isotopeItem.getAttribute('data-default-filter') ?? '*';
    let sort = isotopeItem.getAttribute('data-sort') ?? 'original-order';

    let initIsotope;
    imagesLoaded(isotopeItem.querySelector('.isotope-container'), function() {
      initIsotope = new Isotope(isotopeItem.querySelector('.isotope-container'), {
        itemSelector: '.isotope-item',
        layoutMode: layout,
        filter: filter,
        sortBy: sort
      });
    });

    isotopeItem.querySelectorAll('.isotope-filters li').forEach(function(filters) {
      filters.addEventListener('click', function() {
        isotopeItem.querySelector('.isotope-filters .filter-active').classList.remove('filter-active');
        this.classList.add('filter-active');
        initIsotope.arrange({
          filter: this.getAttribute('data-filter')
        });
        if (typeof aosInit === 'function') {
          aosInit();
        }
      }, false);
    });

  });

  /**
   * Init swiper sliders
   */
  function initSwiper() {
    document.querySelectorAll(".init-swiper").forEach(function(swiperElement) {
      let config = JSON.parse(
        swiperElement.querySelector(".swiper-config").innerHTML.trim()
      );

      if (swiperElement.classList.contains("swiper-tab")) {
        initSwiperWithCustomPagination(swiperElement, config);
      } else {
        new Swiper(swiperElement, config);
      }
    });
  }

  window.addEventListener("load", initSwiper);

  /**
   * Frequently Asked Questions Toggle
   */
  document.querySelectorAll('.faq-item h3, .faq-item .faq-toggle, .faq-item .faq-header').forEach((faqItem) => {
    faqItem.addEventListener('click', () => {
      faqItem.parentNode.classList.toggle('faq-active');
    });
  });

  /**
   * Correct scrolling position upon page load for URLs containing hash links.
   */
  window.addEventListener('load', function(e) {
    if (window.location.hash) {
      if (document.querySelector(window.location.hash)) {
        setTimeout(() => {
          let section = document.querySelector(window.location.hash);
          let scrollMarginTop = getComputedStyle(section).scrollMarginTop;
          window.scrollTo({
            top: section.offsetTop - parseInt(scrollMarginTop),
            behavior: 'smooth'
          });
        }, 100);
      }
    }
  });

  /**
   * Navmenu Scrollspy
   */
  let navmenulinks = document.querySelectorAll('.navmenu a');

  function navmenuScrollspy() {
    navmenulinks.forEach(navmenulink => {
      if (!navmenulink.hash) return;
      let section = document.querySelector(navmenulink.hash);
      if (!section) return;
      let position = window.scrollY + 200;
      if (position >= section.offsetTop && position <= (section.offsetTop + section.offsetHeight)) {
        document.querySelectorAll('.navmenu a.active').forEach(link => link.classList.remove('active'));
        navmenulink.classList.add('active');
      } else {
        navmenulink.classList.remove('active');
      }
    })
  }
  window.addEventListener('load', navmenuScrollspy);
  document.addEventListener('scroll', navmenuScrollspy);

})();
var testimonialSwiper = new Swiper('.testimonials-main-slider', {
  slidesPerView: 'auto',
  spaceBetween: 30,
  centeredSlides: false,
  loop: false,
  autoHeight: true,
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },
  allowTouchMove: true,
  grabCursor: true,
  breakpoints: {
    0: { slidesPerView: 1 },
    768: { slidesPerView: 2 },
    1200: { slidesPerView: 3 }
  }
});

// Star Rating Functionality
document.addEventListener('DOMContentLoaded', function() {
  const starRating = document.querySelector('.star-rating');

  if (starRating) {
    const stars = starRating.querySelectorAll('.star');
    const radioInputs = starRating.querySelectorAll('input[type="radio"]');

    // Handle star hover effects
    stars.forEach((star, index) => {
      star.addEventListener('mouseenter', function() {
        highlightStars(index);
      });

      star.addEventListener('click', function() {
        const radioInput = star.previousElementSibling;
        if (radioInput && radioInput.type === 'radio') {
          radioInput.checked = true;
          setSelectedStars(index);
        }
      });
    });

    // Reset stars on mouse leave
    starRating.addEventListener('mouseleave', function() {
      const checkedInput = starRating.querySelector('input[type="radio"]:checked');
      if (checkedInput) {
        const checkedIndex = Array.from(radioInputs).indexOf(checkedInput);
        setSelectedStars(checkedIndex);
      } else {
        resetStars();
      }
    });

    function highlightStars(index) {
      stars.forEach((star, i) => {
        if (i >= index) {
          star.style.color = '#ffd700';
        } else {
          star.style.color = '#ddd';
        }
      });
    }

    function setSelectedStars(index) {
      stars.forEach((star, i) => {
        if (i >= index) {
          star.style.color = '#ffd700';
        } else {
          star.style.color = '#ddd';
        }
      });
    }

    function resetStars() {
      stars.forEach(star => {
        star.style.color = '#ddd';
      });
    }
  }

  // Handle form submission
  const reviewForm = document.querySelector('.review-form-content');
  if (reviewForm) {
    reviewForm.addEventListener('submit', function(e) {
      e.preventDefault();

      const formData = new FormData(reviewForm);
      const rating = formData.get('rating');
      const fullName = formData.get('fullName');
      const position = formData.get('position');
      const review = formData.get('review');

      // Validate that a rating is selected
      if (!rating) {
        alert('Please select a star rating before submitting your review.');
        return;
      }

      // Add the new review to the testimonials section (persisted)
      addNewTestimonial(rating, fullName, position, review);

      // Show success message
      alert('Thank you for your review! Your feedback has been added to the testimonials.');

      // Reset the form
      reviewForm.reset();
      resetStars();
    });
  }

  // Function to add new testimonial to the swiper
  // --- Persistent Testimonials with localStorage ---
  function getSavedTestimonials() {
    try {
      return JSON.parse(localStorage.getItem('userTestimonials') || '[]');
    } catch (e) { return []; }
  }
  // Clear previously submitted testimonials once (to remove test data)
  (function clearTestTestimonialsOnce(){
    try {
      const clearedFlag = localStorage.getItem('clearedTestTestimonials');
      if (!clearedFlag) {
        localStorage.removeItem('userTestimonials');
        localStorage.setItem('clearedTestTestimonials', '1');
      }
    } catch (e) {}
  })();
  // Trim the last two user-submitted testimonials once
  (function trimLastTwoUserTestimonialsOnce(){
    try {
      const trimmedFlag = localStorage.getItem('trimmedLastTwoTestimonials');
      if (!trimmedFlag) {
        const testimonials = getSavedTestimonials();
        if (Array.isArray(testimonials) && testimonials.length > 0) {
          testimonials.pop();
          if (testimonials.length > 0) testimonials.pop();
          localStorage.setItem('userTestimonials', JSON.stringify(testimonials));
        }
        localStorage.setItem('trimmedLastTwoTestimonials', '1');
      }
    } catch (e) {}
  })();
  // Remove all testimonials by a specific full name (case-insensitive)
  function removeTestimonialsByName(fullName) {
    try {
      const nameToRemove = (fullName || '').trim().toLowerCase();
      const existing = getSavedTestimonials();
      const filtered = existing.filter(function(t){
        const n = (t && t.fullName ? String(t.fullName) : '').trim().toLowerCase();
        return n !== nameToRemove;
      });
      localStorage.setItem('userTestimonials', JSON.stringify(filtered));

      // Remove matching slides from DOM if already rendered
      const wrapper = document.querySelector('.testimonials-main-slider .swiper-wrapper');
      if (wrapper) {
        const slides = wrapper.querySelectorAll('.swiper-slide');
        slides.forEach(function(slide){
          const nameEl = slide.querySelector('h3');
          if (nameEl && nameEl.textContent.trim().toLowerCase() === nameToRemove) {
            slide.remove();
          }
        });
      }
      if (typeof testimonialSwiper !== 'undefined') {
        try { testimonialSwiper.update(); } catch (e) {}
      }
    } catch (e) {}
  }
  // Expose for manual use if needed
  window.removeTestimonialsByName = removeTestimonialsByName;

  // Remove ONLY the specific test card (name + text signature match)
  function removeSpecificTestCard_AhmedHazem(){
    try {
      const nameSig = 'ahmed hazem';
      const reviewKey = 'pleasure of working with ahmed on a challenging project';
      const list = getSavedTestimonials();
      const filtered = list.filter(function(t){
        const n = (t && t.fullName ? String(t.fullName) : '').trim().toLowerCase();
        const r = (t && t.review ? String(t.review) : '').trim().toLowerCase();
        const isMatch = (n === nameSig) && r.includes(reviewKey);
        return !isMatch;
      });
      if (filtered.length !== list.length) {
        localStorage.setItem('userTestimonials', JSON.stringify(filtered));
      }
      const wrapper = document.querySelector('.testimonials-main-slider .swiper-wrapper');
      if (wrapper) {
        const slides = wrapper.querySelectorAll('.swiper-slide');
        slides.forEach(function(slide){
          const nameEl = slide.querySelector('h3');
          const textEl = slide.querySelector('p');
          if (!nameEl || !textEl) return;
          const n = nameEl.textContent.trim().toLowerCase();
          const r = textEl.textContent.trim().toLowerCase();
          if (n === nameSig && r.includes(reviewKey)) {
            slide.remove();
          }
        });
      }
      if (typeof testimonialSwiper !== 'undefined') {
        try { testimonialSwiper.update(); } catch (e) {}
      }
    } catch (e) {}
  }
  (function(){ removeSpecificTestCard_AhmedHazem(); })();
  function saveTestimonialToStorage(testimonial) {
    const testimonials = getSavedTestimonials();
    testimonials.push(testimonial);
    localStorage.setItem('userTestimonials', JSON.stringify(testimonials));
  }
  function renderSavedTestimonials() {
    const swiperWrapper = document.querySelector('.testimonials-main-slider .swiper-wrapper');
    if (!swiperWrapper) return;
    const testimonials = getSavedTestimonials();
    testimonials.forEach(t => {
      const slide = document.createElement('div');
      slide.className = 'swiper-slide';
      let starsHTML = '';
      const ratingValue = Math.max(1, Math.min(5, parseInt(t.rating || '5', 10)));
      for (let i = 0; i < 5; i++) {
        starsHTML += `<i class='bi bi-star-fill' style='color:#ffd700;'></i>`;
      }
      slide.innerHTML = `
        <div class='testimonial-card'>
          <div class='stars mb-3'>${starsHTML}</div>
          <p class='fst-italic mb-4 testimonial-dynamic-text'>${t.review}</p>
          <div class='d-flex flex-column align-items-center'>
            <img src='assets/img/person/Egypt flag.webp' alt='${t.fullName}' class='img-fluid rounded-circle mb-2' style='width:70px; height:70px; object-fit:cover; border:3px solid #ffd700;'>
            <div>
              <h3 class='mb-0' style='font-weight:700;'>${t.fullName}</h3>
              <h4 class='mb-0' style='font-weight:400; font-size:1.1rem;'>${t.position}</h4>
            </div>
          </div>
        </div>
      `;
      swiperWrapper.appendChild(slide);
    });
    if (typeof testimonialSwiper !== 'undefined') testimonialSwiper.update();
    adjustAllTestimonialTextSizes();
  }
  // Render immediately on load (we are already inside DOMContentLoaded)
  renderSavedTestimonials();

  // Function to remove the last testimonial from localStorage and update display
  function removeLastTestimonial() {
    const testimonials = getSavedTestimonials();
    if (testimonials.length > 0) {
      testimonials.pop(); // Remove the last testimonial
      localStorage.setItem('userTestimonials', JSON.stringify(testimonials));
      
      // Re-render the testimonials
      const swiperWrapper = document.querySelector('.testimonials-main-slider .swiper-wrapper');
      if (swiperWrapper) {
        // Remove all user-submitted testimonials (keep only the original 3)
        const slides = swiperWrapper.querySelectorAll('.swiper-slide');
        for (let i = slides.length - 1; i >= 3; i--) { // Keep first 3 original slides
          slides[i].remove();
        }
        
        // Re-render saved testimonials
        renderSavedTestimonials();
        
        // Update swiper
        if (typeof testimonialSwiper !== 'undefined') {
          testimonialSwiper.update();
        }
      }
    }
  }

  // Make the function globally available
  window.removeLastTestimonial = removeLastTestimonial;

  function addNewTestimonial(rating, fullName, position, review) {
    const swiperWrapper = document.querySelector('.testimonials-main-slider .swiper-wrapper');
    if (!swiperWrapper) return;
    // Save to localStorage
    saveTestimonialToStorage({ rating, fullName, position, review });
    // Add to DOM
    let starsHTML = '';
    const ratingValue = Math.max(1, Math.min(5, parseInt(rating || '5', 10)));
    for (let i = 0; i < 5; i++) {
      starsHTML += `<i class='bi bi-star-fill' style='color:#ffd700;'></i>`;
    }
    const newSlide = document.createElement('div');
    newSlide.className = 'swiper-slide';
    newSlide.innerHTML = `
      <div class='testimonial-card'>
        <div class='stars mb-3'>${starsHTML}</div>
        <p class='fst-italic mb-4 testimonial-dynamic-text'>${review}</p>
        <div class='d-flex flex-column align-items-center'>
          <img src='assets/img/person/Egypt flag.webp' alt='${fullName}' class='img-fluid rounded-circle mb-2' style='width:70px; height:70px; object-fit:cover; border:3px solid #ffd700;'>
          <div>
            <h3 class='mb-0' style='font-weight:700;'>${fullName}</h3>
            <h4 class='mb-0' style='font-weight:400; font-size:1.1rem;'>${position}</h4>
          </div>
        </div>
      </div>
    `;
    swiperWrapper.appendChild(newSlide);
    if (typeof testimonialSwiper !== 'undefined') {
      testimonialSwiper.update();
      setTimeout(() => {
        testimonialSwiper.slideTo(swiperWrapper.children.length - 1, 1000);
      }, 100);
    }
    adjustAllTestimonialTextSizes();
    const testimonialsSection = document.querySelector('#testimonials');
    if (testimonialsSection) {
      setTimeout(() => {
        testimonialsSection.scrollIntoView({ behavior: 'smooth' });
      }, 500);
    }
  }

  // Image Modal/Lightbox functionality for Work section
  window.openImageModal = function(button) {
    const card = button.closest('.work-card') || button.closest('.certification-card');
    if (!card) return;

    const img = card.querySelector('img');
    if (!img) return;

    const title = card.querySelector('.card-title')?.textContent || 'Image';
    const description = card.querySelector('.card-description')?.textContent ||
                       card.querySelector('.card-subtitle')?.textContent || '';

    // Create modal HTML
    const modalHTML = `
      <div class="image-modal-overlay" onclick="closeImageModal()">
        <div class="image-modal-content" onclick="event.stopPropagation()">
          <button class="image-modal-close" onclick="closeImageModal()">&times;</button>
          <img src="${img.src}" alt="${title}" class="modal-image">
          <div class="modal-info">
            <h3>${title}</h3>
            ${description ? `<p>${description}</p>` : ''}
          </div>
        </div>
      </div>
    `;

    // Add modal to body
    document.body.insertAdjacentHTML('beforeend', modalHTML);
    document.body.style.overflow = 'hidden';
  };

  // Close image modal
  window.closeImageModal = function() {
    const modal = document.querySelector('.image-modal-overlay');
    if (modal) {
      modal.remove();
      document.body.style.overflow = '';
    }
  };

  // Close modal on Escape key
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
      closeImageModal();
    }
  });
});

// Equalize Experience Cards Heights
(function() {
  function debounce(fn, wait) {
    let t;
    return function() {
      clearTimeout(t);
      const args = arguments;
      const ctx = this;
      t = setTimeout(function(){ fn.apply(ctx, args); }, wait);
    };
  }

  function equalizeExperienceCards() {
    try {
      const cards = document.querySelectorAll('#experience .custom-timeline-card');
      if (!cards || cards.length === 0) return;
      cards.forEach(function(card){ card.style.minHeight = ''; });
      let maxHeight = 0;
      cards.forEach(function(card){
        const h = card.offsetHeight;
        if (h > maxHeight) maxHeight = h;
      });
      if (maxHeight > 0) {
        cards.forEach(function(card){ card.style.minHeight = maxHeight + 'px'; });
      }
    } catch (e) {}
  }

  const runEqualize = debounce(equalizeExperienceCards, 100);
  window.addEventListener('load', runEqualize);
  window.addEventListener('resize', runEqualize);
  document.addEventListener('DOMContentLoaded', runEqualize);
})();

// Equalize Review and Contact forms heights
(function() {
  function debounce(fn, wait) {
    let t;
    return function() {
      clearTimeout(t);
      const args = arguments;
      const ctx = this;
      t = setTimeout(function(){ fn.apply(ctx, args); }, wait);
    };
  }

  function equalizeFormCards() {
    try {
      const reviewCard = document.querySelector('#review-form .review-form-card');
      const contactCard = document.querySelector('#contact .contact-form');
      if (!reviewCard || !contactCard) return;
      // Only equalize on desktop/tablet where columns are side-by-side
      if (window.matchMedia('(max-width: 991px)').matches) {
        reviewCard.style.minHeight = '';
        contactCard.style.minHeight = '';
        return;
      }
      reviewCard.style.minHeight = '';
      contactCard.style.minHeight = '';
      const maxH = Math.max(reviewCard.offsetHeight, contactCard.offsetHeight);
      if (maxH > 0) {
        reviewCard.style.minHeight = maxH + 'px';
        contactCard.style.minHeight = maxH + 'px';
      }
    } catch (e) {}
  }

  function equalizeContactPanels() {
    try {
      const leftPanel = document.querySelector('#contact .contact-info-modern');
      const rightPanel = document.querySelector('#contact .contact-form');
      if (!leftPanel || !rightPanel) return;
      // Only equalize when two columns are side-by-side
      if (window.matchMedia('(max-width: 991px)').matches) {
        leftPanel.style.minHeight = '';
        rightPanel.style.minHeight = '';
        return;
      }
      leftPanel.style.minHeight = '';
      rightPanel.style.minHeight = '';
      const maxH = Math.max(leftPanel.offsetHeight, rightPanel.offsetHeight);
      if (maxH > 0) {
        leftPanel.style.minHeight = maxH + 'px';
        rightPanel.style.minHeight = maxH + 'px';
      }
    } catch (e) {}
  }

  const runEqualizeForms = debounce(equalizeFormCards, 100);
  const runEqualizeContact = debounce(equalizeContactPanels, 100);
  window.addEventListener('load', runEqualizeForms);
  window.addEventListener('resize', runEqualizeForms);
  document.addEventListener('DOMContentLoaded', runEqualizeForms);
  window.addEventListener('load', runEqualizeContact);
  window.addEventListener('resize', runEqualizeContact);
  document.addEventListener('DOMContentLoaded', runEqualizeContact);

  // Re-run after AOS animations complete to capture size changes
  window.addEventListener('load', function(){ setTimeout(function(){ runEqualizeForms(); runEqualizeContact(); }, 300); });
  document.addEventListener('aos:in', function(){ setTimeout(function(){ runEqualizeForms(); runEqualizeContact(); }, 200); });
  // Watch for dynamic content changes inside contact section
  try {
    const contactSection = document.getElementById('contact');
    if (contactSection && 'MutationObserver' in window) {
      const mo = new MutationObserver(function(){ runEqualizeContact(); });
      mo.observe(contactSection, { childList: true, subtree: true });
    }
  } catch (e) {}
})();

// Inspect/DevTools fully unlocked per request (no key or contextmenu blocking)
// DevTools deterrents (can be disabled by setting localStorage.devtoolsAllowed = '1')
(function(){
  try {
    if (localStorage.getItem('devtoolsAllowed') === '1') return;
    // Disable right-click context menu
    document.addEventListener('contextmenu', function(e){ e.preventDefault(); }, { passive: false });
    // Block common DevTools shortcuts
    document.addEventListener('keydown', function(e){
      const key = (e.key || '').toLowerCase();
      if (
        key === 'f12' ||
        (e.ctrlKey && e.shiftKey && (key === 'i' || key === 'j' || key === 'c')) ||
        (e.ctrlKey && !e.shiftKey && key === 'u')
      ) {
        e.preventDefault();
        e.stopPropagation();
        try { showDevtoolsBlocker(); } catch(_) {}
      }
    }, true);

    // Lightweight devtools detection: check large chrome window gaps
    function isDevtoolsLikelyOpen(){
      try {
        const gapW = Math.abs((window.outerWidth || 0) - (window.innerWidth || 0));
        const gapH = Math.abs((window.outerHeight || 0) - (window.innerHeight || 0));
        return gapW > 160 || gapH > 160;
      } catch (e) { return false; }
    }
    function showDevtoolsBlocker(){
      if (document.getElementById('devtools-blocker')) return;
      const overlay = document.createElement('div');
      overlay.id = 'devtools-blocker';
      overlay.setAttribute('style',
        'position:fixed;inset:0;z-index:2147483647;background:rgba(0,0,0,0.9);color:#fff;'+
        'display:flex;align-items:center;justify-content:center;text-align:center;padding:24px;font-family:system-ui,Segoe UI,Roboto,Arial,sans-serif;');
      overlay.innerHTML = '<div style="max-width:800px;"><div style="font-size:22px;font-weight:800;margin-bottom:12px;">Developer tools are disabled</div>'+
        '<div style="opacity:.85;font-size:16px;">For security reasons, inspecting this page is restricted. '+
        'If you need access locally, set localStorage.devtoolsAllowed = "1" and reload.</div></div>';
      document.body.appendChild(overlay);
      try { document.body.style.overflow = 'hidden'; } catch(_) {}
    }
    // Poll periodically
    var t = setInterval(function(){ if (isDevtoolsLikelyOpen()) { showDevtoolsBlocker(); } }, 1000);
    // Safety: stop polling on unload
    window.addEventListener('beforeunload', function(){ try { clearInterval(t); } catch(_) {} });
  } catch (e) {}
})();

// --- Dynamic font sizing for testimonial text (long submissions) ---
(function(){
  function debounce(fn, wait){
    var t; return function(){ clearTimeout(t); var a=arguments, c=this; t=setTimeout(function(){ fn.apply(c,a); }, wait); };
  }
  function targetFontSizePx(len){
    // Scale softly based on character length
    if (len > 700) return 14; // ~0.875rem
    if (len > 550) return 15; // ~0.94rem
    if (len > 420) return 16; // 1rem
    return null; // use CSS default
  }
  function adjustParagraph(p){
    try {
      var len = (p.textContent || '').trim().length;
      var px = targetFontSizePx(len);
      if (px){ p.style.fontSize = px + 'px'; }
      // Safety: if still overflowing its card viewport, shrink incrementally down to 14px
      var attempts = 0;
      while (p.scrollHeight > p.clientHeight && attempts < 6) {
        var cur = parseFloat(getComputedStyle(p).fontSize) || 16;
        if (cur <= 14) break;
        p.style.fontSize = (cur - 1) + 'px';
        attempts++;
      }
    } catch (e) {}
  }
  function adjustAll(){
    document.querySelectorAll('#testimonials .testimonial-card p').forEach(adjustParagraph);
  }
  window.adjustAllTestimonialTextSizes = adjustAll;
  window.addEventListener('load', adjustAll);
  window.addEventListener('resize', debounce(adjustAll, 150));
  document.addEventListener('DOMContentLoaded', adjustAll);
})();