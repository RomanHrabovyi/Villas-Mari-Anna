document.addEventListener('DOMContentLoaded', () => {
  // Preloader
  const preloader = document.getElementById('preloader');
  window.addEventListener('load', () => {
    setTimeout(() => preloader.classList.add('hidden'), 300);
  });
  setTimeout(() => preloader && preloader.classList.add('hidden'), 1500);

  // Sticky header
  const header = document.getElementById('siteHeader');
  const onScroll = () => {
    if (window.scrollY > 60) header.classList.add('scrolled');
    else header.classList.remove('scrolled');

    const floatingCta = document.querySelector('.floating-cta');
    if (floatingCta) {
      if (window.scrollY > 700) floatingCta.classList.add('visible');
      else floatingCta.classList.remove('visible');
    }
  };
  window.addEventListener('scroll', onScroll);
  onScroll();

  // Mobile nav toggle
  const navToggle = document.getElementById('navToggle');
  const mainNav = document.getElementById('mainNav');
  navToggle.addEventListener('click', () => {
    mainNav.classList.toggle('open');
  });
  mainNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => mainNav.classList.remove('open'));
  });

  // Scroll reveal
  const revealTargets = document.querySelectorAll(
    '.about-grid, .room-card, .amenity, .gallery-item, .testimonial, .contact-card, .booking-grid'
  );
  revealTargets.forEach(el => el.classList.add('reveal'));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  revealTargets.forEach(el => observer.observe(el));

  // Booking form: min dates + checkout > checkin
  const checkin = document.getElementById('checkin');
  const checkout = document.getElementById('checkout');
  const today = new Date().toISOString().split('T')[0];
  if (checkin && checkout) {
    checkin.setAttribute('min', today);
    checkout.setAttribute('min', today);
    checkin.addEventListener('change', () => {
      checkout.setAttribute('min', checkin.value);
      if (checkout.value && checkout.value <= checkin.value) {
        checkout.value = '';
      }
    });
  }

  // Booking form submit (client-side demo handling)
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

  // Footer year
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
});
