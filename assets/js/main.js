/* ==========================================
   ŌPALA KULEANA - MAIN JS
   opalakuleana.com | Oahu Junk Removal
   ========================================== */

(function () {
  'use strict';

  /* Mark document as JS-active so CSS can gate closed states */
  document.documentElement.classList.add('js-ready');

  /* ------------------------------------------
     SCROLL PROGRESS BAR
  ------------------------------------------ */
  var progressBar = document.getElementById('scroll-progress');

  if (progressBar) {
    window.addEventListener('scroll', function () {
      var scrolled  = window.scrollY;
      var maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      var pct = maxScroll > 0 ? (scrolled / maxScroll) * 100 : 0;
      progressBar.style.width = pct + '%';
    }, { passive: true });
  }

  /* ------------------------------------------
     NAV: scroll behavior
  ------------------------------------------ */
  var nav = document.getElementById('site-nav');

  function updateNav() {
    if (!nav) return;
    if (window.scrollY > 40) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', updateNav, { passive: true });
  updateNav();

  /* ------------------------------------------
     MOBILE MENU
  ------------------------------------------ */
  var hamburger   = document.querySelector('.nav-hamburger');
  var mobileNav   = document.getElementById('nav-mobile');
  var mobileClose = document.querySelector('.nav-mobile-close');

  function openMenu() {
    if (!mobileNav) return;
    mobileNav.classList.add('open');
    document.body.style.overflow = 'hidden';
    if (hamburger) hamburger.setAttribute('aria-expanded', 'true');
    if (mobileClose) mobileClose.focus();
  }

  function closeMenu() {
    if (!mobileNav) return;
    mobileNav.classList.remove('open');
    document.body.style.overflow = '';
    if (hamburger) {
      hamburger.setAttribute('aria-expanded', 'false');
    }
  }

  if (hamburger) hamburger.addEventListener('click', openMenu);
  if (mobileClose) mobileClose.addEventListener('click', closeMenu);

  document.querySelectorAll('.nav-mobile a').forEach(function (link) {
    link.addEventListener('click', closeMenu);
  });

  if (mobileNav) mobileNav.addEventListener('click', function (e) {
    if (e.target === mobileNav) closeMenu();
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && mobileNav && mobileNav.classList.contains('open')) {
      closeMenu();
      if (hamburger) hamburger.focus();
    }
  });

  /* ------------------------------------------
     FAQ ACCORDION
  ------------------------------------------ */
  document.querySelectorAll('.faq-question').forEach(function (question) {
    question.addEventListener('click', function () {
      var item   = question.closest('.faq-item');
      var isOpen = item.classList.contains('open');

      /* Close all open items and reset their aria-expanded */
      document.querySelectorAll('.faq-item.open').forEach(function (openItem) {
        if (openItem !== item) {
          openItem.classList.remove('open');
          var q = openItem.querySelector('.faq-question');
          if (q) q.setAttribute('aria-expanded', 'false');
        }
      });

      /* Toggle current and sync aria-expanded */
      item.classList.toggle('open', !isOpen);
      question.setAttribute('aria-expanded', isOpen ? 'false' : 'true');
    });
  });

  /* ------------------------------------------
     COUNTERS: show final value immediately
  ------------------------------------------ */
  document.querySelectorAll('[data-count]').forEach(function (el) {
    var target   = parseFloat(el.dataset.count);
    var suffix   = el.dataset.suffix   || '';
    var prefix   = el.dataset.prefix   || '';
    var decimals = el.dataset.decimals ? parseInt(el.dataset.decimals) : 0;
    el.textContent = prefix + target.toFixed(decimals) + suffix;
  });

  /* ------------------------------------------
     SMOOTH SCROLL (anchor links)
  ------------------------------------------ */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var href   = anchor.getAttribute('href');
      if (!href || href === '#') return;
      var target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      var navHeight = parseInt(
        getComputedStyle(document.documentElement).getPropertyValue('--nav-h')
      ) || 72;
      var top = target.getBoundingClientRect().top + window.scrollY - navHeight - 8;
      window.scrollTo({ top: top, behavior: 'smooth' });
    });
  });

  /* ------------------------------------------
     PHONE CLICK TRACKING
     Sends a GA4 phone_click event with page path
     and the location of the link (header, hero,
     body, footer). Fires on every tel: link tap.
     Key events to mark in GA4: phone_click
  ------------------------------------------ */
  document.querySelectorAll('a[href^="tel:"]').forEach(function (link) {
    link.addEventListener('click', function () {
      if (typeof gtag !== 'function') return;
      var location = 'body';
      if (link.closest('.site-nav, .nav-mobile')) {
        location = 'header';
      } else if (link.closest('.hero')) {
        location = 'hero';
      } else if (link.closest('.site-footer')) {
        location = 'footer';
      }
      gtag('event', 'phone_click', {
        'page_path': window.location.pathname,
        'link_location': location
      });
    });
  });

  /* ------------------------------------------
     CONTACT FORM: AJAX submission
     - Intercepts submit, posts to Formspree via fetch
     - On success: shows success message, fires
       GA4 generate_lead + AW conversion
     - On failure: shows error message, restores
       button and keeps user data
     Key events to mark in GA4: generate_lead
  ------------------------------------------ */
  document.querySelectorAll('.contact-form-el').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();

      var btn         = form.querySelector('[type="submit"]');

      /* Guard against double-submit (e.g. rapid double-click) */
      if (btn && btn.disabled) return;

      var successMsg  = form.parentElement.querySelector('.form-success');
      var errorMsg    = form.parentElement.querySelector('.form-error');
      var originalHTML = btn ? btn.innerHTML : '';

      /* Sending state */
      if (btn) {
        btn.innerHTML = 'Sending...';
        btn.disabled  = true;
      }
      if (successMsg) successMsg.style.display = 'none';
      if (errorMsg)   errorMsg.style.display   = 'none';

      fetch(form.action, {
        method:  'POST',
        body:    new FormData(form),
        headers: { 'Accept': 'application/json' }
      })
      .then(function (response) {
        if (response.ok) {
          /* Success: show message, reset form */
          if (successMsg) successMsg.style.display = 'block';
          form.reset();

          /* Restore button with confirmation label */
          if (btn) {
            btn.innerHTML = 'Sent - we\'ll be in touch!';
            btn.disabled  = true;
          }

          /* Fire GA4 generate_lead - only fires after Formspree confirms delivery */
          if (typeof gtag === 'function') {
            gtag('event', 'generate_lead', {
              'page_path': window.location.pathname
            });
            /* Fire Google Ads form conversion */
            gtag('event', 'conversion', {
              'send_to': 'AW-18489145302/SIFcCOycuMgdENbvp_BE',
              'transport_type': 'beacon'
            });
          }
        } else {
          /* Formspree returned an error status */
          if (errorMsg) errorMsg.style.display = 'block';
          if (btn) {
            btn.innerHTML = originalHTML;
            btn.disabled  = false;
          }
        }
      })
      .catch(function () {
        /* Network error - keep user data, show error */
        if (errorMsg) errorMsg.style.display = 'block';
        if (btn) {
          btn.innerHTML = originalHTML;
          btn.disabled  = false;
        }
      });
    });
  });

})();
