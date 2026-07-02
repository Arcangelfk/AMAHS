/**
 * AMAHS – TECHOS BIEN HECHOS | app.js
 * Interactividad: Navbar, Hero Slider, Filtros, Animaciones, Contador, Formulario
 */

(function () {
  'use strict';

  /* ──────────────────────────────────────────
     1. NAVBAR – scroll effect + mobile overlay
  ────────────────────────────────────────── */
  const header      = document.getElementById('header');
  const navToggle   = document.getElementById('nav-toggle');
  const overlay     = document.getElementById('mobile-overlay');
  const overlayClose = document.getElementById('mobile-close');
  // All nav links: both desktop header links and mobile overlay links
  const navLinks    = document.querySelectorAll('.nav__link');

  // ── Scroll sticky ──
  const onScroll = () => {
    header.classList.toggle('scrolled', window.scrollY > 60);
    updateActiveNavLink();
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // ── Open / Close overlay ──
  function openMenu() {
    overlay.classList.add('open');
    overlay.setAttribute('aria-hidden', 'false');
    navToggle.classList.add('open');
    navToggle.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    // Focus first link for keyboard accessibility
    const firstLink = overlay.querySelector('.mobile-overlay__link');
    if (firstLink) setTimeout(() => firstLink.focus(), 420);
  }

  function closeMenu() {
    overlay.classList.remove('open');
    overlay.setAttribute('aria-hidden', 'true');
    navToggle.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    navToggle.focus();
  }

  // Hamburger click
  navToggle.addEventListener('click', () => {
    overlay.classList.contains('open') ? closeMenu() : openMenu();
  });

  // Close button
  overlayClose.addEventListener('click', closeMenu);

  // Click on backdrop (outside panel)
  overlay.addEventListener('click', e => {
    if (e.target === overlay || e.target === overlay.querySelector('.mobile-overlay__bg')) {
      closeMenu();
    }
  });

  // Escape key
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && overlay.classList.contains('open')) closeMenu();
  });

  // Close when any link is clicked
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (overlay.classList.contains('open')) closeMenu();
    });
  });

  // Active link based on scroll position
  function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    let current = '';
    sections.forEach(section => {
      const sectionTop    = section.offsetTop - 100;
      const sectionHeight = section.offsetHeight;
      if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
        current = section.getAttribute('id');
      }
    });
    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  }

  /* ──────────────────────────────────────────
     2. HERO SLIDER
  ────────────────────────────────────────── */
  const slides = document.querySelectorAll('.hero__img');
  const dots   = document.querySelectorAll('.dot');
  let currentSlide = 0;
  let sliderInterval;

  function goToSlide(index) {
    slides[currentSlide].classList.remove('active');
    dots[currentSlide].classList.remove('active');
    currentSlide = (index + slides.length) % slides.length;
    slides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');
  }

  function startSlider() {
    sliderInterval = setInterval(() => goToSlide(currentSlide + 1), 5000);
  }

  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => {
      clearInterval(sliderInterval);
      goToSlide(i);
      startSlider();
    });
  });

  startSlider();

  /* ──────────────────────────────────────────
     3. PRODUCT FILTER
  ────────────────────────────────────────── */
  const filterBtns   = document.querySelectorAll('.filter-btn');
  const productCards = document.querySelectorAll('.producto-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Update active button
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;

      productCards.forEach(card => {
        const category = card.dataset.category;
        const shouldShow = filter === 'all' || category === filter;

        if (shouldShow) {
          card.style.display = '';
          // Small animation
          card.style.animation = 'none';
          requestAnimationFrame(() => {
            card.style.animation = '';
          });
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  /* ──────────────────────────────────────────
     4. COUNTER ANIMATION (Hero stats)
  ────────────────────────────────────────── */
  const counterEls = document.querySelectorAll('[data-count]');
  let countersStarted = false;

  function animateCounter(el) {
    const target   = parseInt(el.dataset.count, 10);
    const duration = 1800;
    const step     = target / (duration / 16);
    let current    = 0;

    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      el.textContent = Math.floor(current);
    }, 16);
  }

  function checkCounters() {
    if (countersStarted) return;
    const heroSection = document.getElementById('hero-stats');
    if (!heroSection) return;

    const rect = heroSection.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.9) {
      countersStarted = true;
      counterEls.forEach(el => animateCounter(el));
    }
  }

  window.addEventListener('scroll', checkCounters, { passive: true });
  // Start counters if hero is immediately visible
  setTimeout(checkCounters, 1000);

  /* ──────────────────────────────────────────
     5. SCROLL REVEAL ANIMATION
  ────────────────────────────────────────── */
  // Add reveal classes to elements
  const revealTargets = [
    { selector: '.producto-card',  cls: 'reveal' },
    { selector: '.ventaja-card',   cls: 'reveal' },
    { selector: '.galeria__item',  cls: 'reveal' },
    { selector: '.contacto__card', cls: 'reveal-left' },
    { selector: '.contacto__form', cls: 'reveal-right' },
    { selector: '.section__header', cls: 'reveal' },
    { selector: '.cta-banner__content', cls: 'reveal' },
  ];

  revealTargets.forEach(({ selector, cls }) => {
    document.querySelectorAll(selector).forEach((el, i) => {
      el.classList.add(cls);
      el.style.transitionDelay = `${i * 0.08}s`;
    });
  });

  function checkReveal() {
    const allReveal = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
    allReveal.forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.88) {
        el.classList.add('visible');
      }
    });
  }

  window.addEventListener('scroll', checkReveal, { passive: true });
  checkReveal(); // Initial check

  /* ──────────────────────────────────────────
     6. GALLERY – Lightbox simple
  ────────────────────────────────────────── */
  const galleryItems = document.querySelectorAll('.galeria__item');

  // Create lightbox overlay
  const lightbox = document.createElement('div');
  lightbox.id = 'lightbox';
  lightbox.style.cssText = `
    position: fixed; inset: 0; z-index: 9999;
    background: rgba(0,0,0,.92);
    display: none; align-items: center; justify-content: center;
    cursor: pointer; padding: 2rem;
    animation: none;
  `;
  lightbox.innerHTML = `
    <button id="lb-close" aria-label="Cerrar galería" style="
      position:absolute; top:1.5rem; right:1.5rem;
      background:rgba(255,255,255,.15); border:none;
      color:#fff; width:44px; height:44px; border-radius:50%;
      font-size:1.5rem; cursor:pointer; display:flex;
      align-items:center; justify-content:center;
      transition:.2s;
    ">×</button>
    <img id="lb-img" src="" alt="" style="
      max-width:90vw; max-height:88vh;
      border-radius:12px; object-fit:contain;
      box-shadow: 0 20px 60px rgba(0,0,0,.5);
    " />
    <p id="lb-caption" style="
      position:absolute; bottom:1.5rem; left:50%;
      transform:translateX(-50%);
      background:rgba(0,0,0,.6); color:#fff;
      padding:.5rem 1.5rem; border-radius:999px;
      font-family:'Montserrat',sans-serif; font-size:.9rem; font-weight:600;
      white-space:nowrap;
    "></p>
  `;
  document.body.appendChild(lightbox);

  const lbImg     = document.getElementById('lb-img');
  const lbCaption = document.getElementById('lb-caption');
  const lbClose   = document.getElementById('lb-close');

  function openLightbox(src, caption) {
    lbImg.src = src;
    lbCaption.textContent = caption;
    lightbox.style.display = 'flex';
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.style.display = 'none';
    document.body.style.overflow = '';
    lbImg.src = '';
  }

  galleryItems.forEach(item => {
    item.addEventListener('click', () => {
      const img     = item.querySelector('img');
      const caption = item.querySelector('.galeria__item-overlay span')?.textContent || '';
      if (img) openLightbox(img.src, caption);
    });
  });

  lightbox.addEventListener('click', e => {
    if (e.target === lightbox || e.target === lbClose) closeLightbox();
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeLightbox();
  });

  /* ──────────────────────────────────────────
     7. CONTACT FORM – WhatsApp redirect
  ────────────────────────────────────────── */
  const contactForm = document.getElementById('contact-form');

  contactForm.addEventListener('submit', e => {
    e.preventDefault();

    const nombre   = document.getElementById('nombre').value.trim();
    const telefono = document.getElementById('telefono').value.trim();
    const producto = document.getElementById('producto').value;
    const mensaje  = document.getElementById('mensaje').value.trim();

    if (!nombre || !telefono) {
      showFormFeedback('Por favor completa los campos obligatorios.', 'error');
      return;
    }

    const productoTexto = producto
      ? `Producto de interés: ${document.getElementById('producto').options[document.getElementById('producto').selectedIndex].text}`
      : '';

    const msgLines = [
      `¡Hola AMAHS! 👋`,
      ``,
      `*Nombre:* ${nombre}`,
      `*Teléfono:* ${telefono}`,
      productoTexto ? `*${productoTexto}*` : '',
      mensaje ? `*Mensaje:* ${mensaje}` : '',
    ].filter(Boolean);

    const whatsappMsg = encodeURIComponent(msgLines.join('\n'));
    const waUrl = `https://wa.me/573023189790?text=${whatsappMsg}`;

    showFormFeedback('✅ ¡Redirigiendo a WhatsApp!', 'success');
    setTimeout(() => window.open(waUrl, '_blank'), 900);
    contactForm.reset();
  });

  function showFormFeedback(message, type) {
    let feedback = document.getElementById('form-feedback');
    if (!feedback) {
      feedback = document.createElement('p');
      feedback.id = 'form-feedback';
      contactForm.insertBefore(feedback, contactForm.querySelector('button[type="submit"]'));
    }
    feedback.textContent = message;
    feedback.style.cssText = `
      padding: .75rem 1rem;
      border-radius: 8px;
      margin-bottom: 1rem;
      font-weight: 600;
      font-size: .9rem;
      background: ${type === 'success' ? 'rgba(37,211,102,.12)' : 'rgba(192,57,43,.12)'};
      color: ${type === 'success' ? '#1a9a4a' : '#c0392b'};
      border: 1.5px solid ${type === 'success' ? 'rgba(37,211,102,.3)' : 'rgba(192,57,43,.3)'};
    `;
    setTimeout(() => { if (feedback) feedback.remove(); }, 4000);
  }

  /* ──────────────────────────────────────────
     8. YEAR – Footer copyright
  ────────────────────────────────────────── */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ──────────────────────────────────────────
     9. SMOOTH SCROLL for hash links
  ────────────────────────────────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const href   = anchor.getAttribute('href');
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        const headerH = header.offsetHeight;
        const top     = target.getBoundingClientRect().top + window.scrollY - headerH;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  /* ──────────────────────────────────────────
     10. SCROLL INDICATOR – hide on scroll
  ────────────────────────────────────────── */
  const scrollIndicator = document.getElementById('scroll-indicator');
  if (scrollIndicator) {
    window.addEventListener('scroll', () => {
      scrollIndicator.style.opacity = window.scrollY > 80 ? '0' : '1';
    }, { passive: true });
  }

  /* ──────────────────────────────────────────
     11. PARALLAX – subtle hero background
  ────────────────────────────────────────── */
  const heroBg = document.querySelector('.hero__bg-slider');
  if (heroBg && window.innerWidth > 768) {
    window.addEventListener('scroll', () => {
      const offset = window.scrollY * 0.3;
      heroBg.style.transform = `translateY(${offset}px)`;
    }, { passive: true });
  }

})();
