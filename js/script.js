document.addEventListener('DOMContentLoaded', () => {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---------- Preloader ----------
  const preloader = document.getElementById('preloader');
  window.addEventListener('load', () => {
    setTimeout(() => preloader && preloader.classList.add('hidden'), 300);
  });
  setTimeout(() => preloader && preloader.classList.add('hidden'), 1500);

  // ---------- Sticky header + scroll progress + floating CTA ----------
  const header = document.getElementById('siteHeader');
  const progress = document.getElementById('scrollProgress');
  const floatingCta = document.querySelector('.floating-cta');

  const onScroll = () => {
    const y = window.scrollY;
    if (header) header.classList.toggle('scrolled', y > 60);
    if (floatingCta) floatingCta.classList.toggle('visible', y > 700);

    if (progress) {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? (y / docHeight) * 100 : 0;
      progress.style.width = pct + '%';
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // ---------- Hero parallax ----------
  const parallaxEls = document.querySelectorAll('[data-parallax]');
  if (!prefersReduced && parallaxEls.length) {
    let ticking = false;
    window.addEventListener('scroll', () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const y = window.scrollY;
          parallaxEls.forEach(el => {
            const speed = parseFloat(el.getAttribute('data-parallax')) || 0.3;
            el.style.transform = `translate3d(0, ${y * speed}px, 0)`;
          });
          ticking = false;
        });
        ticking = true;
      }
    }, { passive: true });
  }

  // ---------- Mobile nav toggle ----------
  const navToggle = document.getElementById('navToggle');
  const mainNav = document.getElementById('mainNav');
  if (navToggle && mainNav) {
    navToggle.addEventListener('click', () => mainNav.classList.toggle('open'));
    mainNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => mainNav.classList.remove('open'));
    });
  }

  // ---------- Scroll reveal (with stagger) ----------
  const revealTargets = document.querySelectorAll(
    '.about-grid, .room-card, .amenity, .gallery-item, .testimonial, .contact-card, .booking-grid, .section-title, .strip-item'
  );
  revealTargets.forEach(el => el.classList.add('reveal'));

  // Stagger siblings that share a grid so they cascade in
  const stagger = (selector) => {
    document.querySelectorAll(selector).forEach((el, i) => {
      el.style.setProperty('--reveal-delay', (i * 0.09) + 's');
    });
  };
  stagger('.room-grid .room-card');
  stagger('.amenities-grid .amenity');
  stagger('.gallery-grid .gallery-item');
  stagger('.testimonial-grid .testimonial');
  stagger('.contact-grid .contact-card');
  stagger('.strip-grid .strip-item');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  revealTargets.forEach(el => observer.observe(el));

  // ---------- Animated stat counters ----------
  const counters = document.querySelectorAll('[data-count]');
  const animateCount = (el) => {
    const target = parseFloat(el.getAttribute('data-count'));
    const decimals = parseInt(el.getAttribute('data-decimals') || '0', 10);
    const suffix = el.getAttribute('data-suffix') || '';
    const duration = 1600;
    const start = performance.now();
    const step = (now) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3); // easeOutCubic
      const val = (target * eased).toFixed(decimals);
      el.textContent = val + suffix;
      if (t < 1) requestAnimationFrame(step);
      else el.textContent = target.toFixed(decimals) + suffix;
    };
    requestAnimationFrame(step);
  };
  const countObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCount(entry.target);
        countObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.6 });
  counters.forEach(el => countObserver.observe(el));

  // ---------- Gallery lightbox ----------
  const lightbox = document.getElementById('lightbox');
  const lightboxPanel = document.getElementById('lightboxPanel');
  const lightboxClose = document.getElementById('lightboxClose');
  const galleryItems = document.querySelectorAll('.gallery-item');

  const openLightbox = (bg) => {
    if (!lightbox || !lightboxPanel) return;
    lightboxPanel.style.background = bg;
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };
  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };
  galleryItems.forEach(item => {
    item.addEventListener('click', () => {
      const bg = getComputedStyle(item).backgroundImage;
      openLightbox(bg && bg !== 'none' ? bg : getComputedStyle(item).background);
    });
  });
  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightbox) lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeLightbox(); });

  // ---------- Booking form: min dates + checkout > checkin ----------
  const checkin = document.getElementById('checkin');
  const checkout = document.getElementById('checkout');
  const today = new Date().toISOString().split('T')[0];
  if (checkin && checkout) {
    checkin.setAttribute('min', today);
    checkout.setAttribute('min', today);
    checkin.addEventListener('change', () => {
      checkout.setAttribute('min', checkin.value);
      if (checkout.value && checkout.value <= checkin.value) checkout.value = '';
    });
  }

  // ---------- Booking form submit (client-side demo) ----------
  const bookingForm = document.getElementById('bookingForm');
  const formSuccess = document.getElementById('formSuccess');
  if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!bookingForm.checkValidity()) {
        bookingForm.reportValidity();
        return;
      }
      formSuccess.hidden = false;
      formSuccess.scrollIntoView({ behavior: 'smooth', block: 'center' });
      bookingForm.reset();
    });
  }

  // ---------- Footer year ----------
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
});
