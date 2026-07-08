document.addEventListener('DOMContentLoaded', () => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Preloader
  const preloader = document.getElementById('preloader');
  window.addEventListener('load', () => {
    setTimeout(() => preloader.classList.add('hidden'), 400);
  });
  setTimeout(() => preloader && preloader.classList.add('hidden'), 2000);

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
  window.addEventListener('scroll', onScroll, { passive: true });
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

  // Scroll reveal with stagger
  const revealConfigs = [
    { selector: '.about-media', cls: 'reveal-left' },
    { selector: '.about-text', cls: 'reveal-right' },
    { selector: '.room-card', cls: 'reveal', stagger: true },
    { selector: '.amenity', cls: 'reveal-scale', stagger: true },
    { selector: '.gallery-item', cls: 'reveal-scale', stagger: true },
    { selector: '.testimonial', cls: 'reveal', stagger: true },
    { selector: '.contact-card', cls: 'reveal', stagger: true },
    { selector: '.booking-info', cls: 'reveal-left' },
    { selector: '.booking-form', cls: 'reveal-right' },
    { selector: '.strip-item', cls: 'reveal', stagger: true },
  ];

  revealConfigs.forEach(config => {
    const els = document.querySelectorAll(config.selector);
    els.forEach((el, i) => {
      el.classList.add(config.cls);
      if (config.stagger) {
        el.style.transitionDelay = `${i * 0.1}s`;
      }
    });
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale').forEach(el => {
    observer.observe(el);
  });

  // Counter animation
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseFloat(el.dataset.count);
      const suffix = el.dataset.suffix || '';
      const isDecimal = el.dataset.decimal === 'true';
      const duration = 1800;
      const start = performance.now();

      const animate = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = eased * target;
        el.textContent = (isDecimal ? current.toFixed(1) : Math.round(current)) + suffix;
        if (progress < 1) requestAnimationFrame(animate);
      };
      requestAnimationFrame(animate);
      counterObserver.unobserve(el);
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('[data-count]').forEach(el => counterObserver.observe(el));

  // Hero particles
  if (!prefersReducedMotion) {
    const canvas = document.getElementById('heroParticles');
    if (canvas) {
      const ctx = canvas.getContext('2d');
      let particles = [];
      let w, h;

      const resize = () => {
        w = canvas.width = canvas.offsetWidth;
        h = canvas.height = canvas.offsetHeight;
      };
      resize();
      window.addEventListener('resize', resize);

      for (let i = 0; i < 40; i++) {
        particles.push({
          x: Math.random() * w,
          y: Math.random() * h,
          r: Math.random() * 2 + 0.5,
          dx: (Math.random() - 0.5) * 0.3,
          dy: (Math.random() - 0.5) * 0.3,
          o: Math.random() * 0.3 + 0.1,
        });
      }

      const draw = () => {
        ctx.clearRect(0, 0, w, h);
        particles.forEach(p => {
          p.x += p.dx;
          p.y += p.dy;
          if (p.x < 0) p.x = w;
          if (p.x > w) p.x = 0;
          if (p.y < 0) p.y = h;
          if (p.y > h) p.y = 0;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(211, 162, 86, ${p.o})`;
          ctx.fill();
        });

        particles.forEach((a, i) => {
          particles.slice(i + 1).forEach(b => {
            const dist = Math.hypot(a.x - b.x, a.y - b.y);
            if (dist < 120) {
              ctx.beginPath();
              ctx.moveTo(a.x, a.y);
              ctx.lineTo(b.x, b.y);
              ctx.strokeStyle = `rgba(211, 162, 86, ${0.06 * (1 - dist / 120)})`;
              ctx.lineWidth = 0.5;
              ctx.stroke();
            }
          });
        });
        requestAnimationFrame(draw);
      };
      draw();
    }
  }

  // 3D Ocean waves
  if (!prefersReducedMotion) {
    const waveCanvas = document.getElementById('heroWaves');
    if (waveCanvas) {
      const wCtx = waveCanvas.getContext('2d');
      let wW, wH;
      const waveResize = () => {
        wW = waveCanvas.width = waveCanvas.offsetWidth;
        wH = waveCanvas.height = waveCanvas.offsetHeight;
      };
      waveResize();
      window.addEventListener('resize', waveResize);

      const waves = [
        { a: 35, f: 0.008, s: 0.025, p: 0,   y: 0.35, color: 'rgba(31, 74, 72, 0.4)' },
        { a: 25, f: 0.012, s: 0.03,  p: 2,   y: 0.45, color: 'rgba(44, 100, 97, 0.3)' },
        { a: 18, f: 0.018, s: 0.04,  p: 4,   y: 0.55, color: 'rgba(211, 162, 86, 0.15)' },
        { a: 30, f: 0.006, s: 0.015, p: 1,   y: 0.25, color: 'rgba(13, 33, 31, 0.35)' },
        { a: 12, f: 0.025, s: 0.05,  p: 3,   y: 0.65, color: 'rgba(31, 74, 72, 0.2)' },
      ];

      let mouseX = 0.5;
      waveCanvas.parentElement.addEventListener('mousemove', (e) => {
        mouseX = e.clientX / wW;
      });

      const drawWaves = () => {
        wCtx.clearRect(0, 0, wW, wH);

        waves.forEach(wave => {
          wave.p += wave.s;
          wCtx.beginPath();
          wCtx.moveTo(0, wH);

          for (let x = 0; x <= wW; x += 3) {
            const distFromMouse = Math.abs(x / wW - mouseX);
            const mouseInfluence = 1 + (1 - distFromMouse) * 0.3;
            const y = wH * wave.y +
              Math.sin(x * wave.f + wave.p) * wave.a * mouseInfluence +
              Math.sin(x * wave.f * 0.5 + wave.p * 1.3) * wave.a * 0.4 +
              Math.cos(x * wave.f * 0.3 + wave.p * 0.7) * wave.a * 0.2;
            wCtx.lineTo(x, y);
          }

          wCtx.lineTo(wW, wH);
          wCtx.closePath();
          wCtx.fillStyle = wave.color;
          wCtx.fill();
        });

        requestAnimationFrame(drawWaves);
      };
      drawWaves();
    }
  }

  // Parallax hero on scroll
  if (!prefersReducedMotion) {
    const heroContent = document.querySelector('.hero-content');
    const heroMedia = document.querySelector('.hero-media');
    window.addEventListener('scroll', () => {
      const s = window.scrollY;
      if (s < window.innerHeight) {
        const factor = s / window.innerHeight;
        heroContent.style.transform = `translateY(${s * 0.25}px)`;
        heroContent.style.opacity = 1 - factor * 0.8;
        heroMedia.style.transform = `scale(${1 + factor * 0.05})`;
      }
    }, { passive: true });
  }

  // Magnetic buttons
  if (!prefersReducedMotion && window.innerWidth > 768) {
    document.querySelectorAll('.magnetic').forEach(btn => {
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        btn.style.transform = `translate(${x * 0.15}px, ${y * 0.15}px)`;
        btn.style.setProperty('--x', `${((e.clientX - rect.left) / rect.width) * 100}%`);
        btn.style.setProperty('--y', `${((e.clientY - rect.top) / rect.height) * 100}%`);
      });
      btn.addEventListener('mouseleave', () => {
        btn.style.transform = '';
      });
    });
  }

  // 3D Tilt cards (rooms, amenities, testimonials)
  if (!prefersReducedMotion && window.innerWidth > 768) {
    document.querySelectorAll('.tilt-card, .amenity, .testimonial, .contact-card').forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        const tiltX = -y * 12;
        const tiltY = x * 12;
        card.style.transform = `perspective(800px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) translateZ(10px) scale(1.02)`;
        const shine = `radial-gradient(circle at ${(x + 0.5) * 100}% ${(y + 0.5) * 100}%, rgba(255,255,255,0.12), transparent 60%)`;
        card.style.backgroundImage = shine;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
        card.style.backgroundImage = '';
      });
    });
  }

  // Smooth active nav highlight
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.main-nav a');
  const highlightNav = () => {
    const scrollPos = window.scrollY + 100;
    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');
      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach(link => {
          link.style.opacity = link.getAttribute('href') === `#${id}` ? '1' : '0.7';
        });
      }
    });
  };
  window.addEventListener('scroll', highlightNav, { passive: true });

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

  // Booking form submit → WhatsApp
  const bookingForm = document.getElementById('bookingForm');
  const formSuccess = document.getElementById('formSuccess');
  if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!bookingForm.checkValidity()) {
        bookingForm.reportValidity();
        return;
      }

      const name = document.getElementById('fullName').value;
      const email = document.getElementById('email').value;
      const checkinVal = document.getElementById('checkin').value;
      const checkoutVal = document.getElementById('checkout').value;
      const guestsVal = document.getElementById('guests').value;
      const roomVal = document.getElementById('room').value;
      const msg = document.getElementById('message').value;

      const text = [
        `*New Booking Request*`,
        ``,
        `*Name:* ${name}`,
        `*Email:* ${email}`,
        `*Check-in:* ${checkinVal}`,
        `*Check-out:* ${checkoutVal}`,
        `*Guests:* ${guestsVal}`,
        `*Room:* ${roomVal}`,
        msg ? `*Message:* ${msg}` : '',
      ].filter(Boolean).join('\n');

      const phone = '355684621747';
      const url = `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;

      formSuccess.hidden = false;
      formSuccess.scrollIntoView({ behavior: 'smooth', block: 'center' });

      setTimeout(() => {
        window.open(url, '_blank');
      }, 600);
    });
  }

  // Footer year
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
});
