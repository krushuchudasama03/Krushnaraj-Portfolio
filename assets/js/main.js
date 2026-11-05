/**
 * Krushnarajsinh Chudasama Portfolio — Main Interactions
 * 
 * Manages responsive navigation, modal previewers, image lightboxes, 
 * 3D tactile card tilt physics, filter tabs, clipboard copy, smooth scrolling,
 * and viewport animations.
 */
(function () {
  'use strict';

  // Mobile Menu Toggle
  var menuToggle = document.getElementById('menu-toggle');
  var navLinks = document.getElementById('nav-links');

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', function () {
      var expanded = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', !expanded);
      navLinks.classList.toggle('open');
      menuToggle.classList.toggle('active');
    });

    // Close menu on link click
    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navLinks.classList.remove('open');
        menuToggle.classList.remove('active');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Active Link Spy
  var sections = document.querySelectorAll('section[id]');
  function updateNav() {
    var scrollY = window.pageYOffset;
    sections.forEach(function (current) {
      var sectionHeight = current.offsetHeight;
      var sectionTop = current.offsetTop - 140;
      var sectionId = current.getAttribute('id');
      var link = document.querySelector('.nav-link[href*="' + sectionId + '"]');

      if (link) {
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
          link.classList.add('active');
        } else {
          link.classList.remove('active');
        }
      }
    });
  }
  window.addEventListener('scroll', updateNav, { passive: true });

  // Project Category Filters
  var filterButtons = document.querySelectorAll('.filter-btn');
  var projectCards = document.querySelectorAll('.project-card');

  filterButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      filterButtons.forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');

      var filter = btn.getAttribute('data-filter');

      projectCards.forEach(function (card) {
        var cardCategory = card.getAttribute('data-category') || '';
        var categories = cardCategory.split(' ');
        if (filter === 'all' || categories.indexOf(filter) !== -1) {
          card.style.display = '';
          card.classList.add('fade-in');
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // Live Demo Modal Previewer
  var modal = document.getElementById('demo-modal');
  var modalIframe = document.getElementById('modal-iframe');
  var modalTitle = document.getElementById('modal-title');
  var modalExternal = document.getElementById('modal-external');
  var modalClose = document.getElementById('modal-close');
  var modalBackdrop = document.querySelector('.modal-backdrop');

  function openModal(url, title) {
    if (!modal || !modalIframe) return;
    modalTitle.textContent = title || 'Live Project Preview';
    modalExternal.href = url;
    modalIframe.src = url;
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    if (!modal || !modalIframe) return;
    modal.classList.remove('active');
    modalIframe.src = 'about:blank';
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.js-open-demo').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      var url = btn.getAttribute('data-url');
      var title = btn.getAttribute('data-title');
      if (url) {
        openModal(url, title);
      }
    });
  });

  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modalBackdrop) modalBackdrop.addEventListener('click', closeModal);

  // Lightbox Modal for Images (Portraits, Emblem, Moments)
  var lightbox = document.getElementById('image-lightbox');
  var lightboxImg = document.getElementById('lightbox-img');
  var lightboxTitle = document.getElementById('lightbox-title');
  var lightboxDesc = document.getElementById('lightbox-desc');
  var lightboxClose = document.getElementById('lightbox-close');
  var lightboxBackdrop = document.querySelector('.lightbox-backdrop');

  function openLightbox(src, title, desc) {
    if (!lightbox || !lightboxImg) return;
    lightboxImg.src = src;
    if (lightboxTitle) lightboxTitle.textContent = title || '';
    if (lightboxDesc) lightboxDesc.textContent = desc || '';
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.js-open-lightbox').forEach(function (el) {
    el.addEventListener('click', function (e) {
      e.preventDefault();
      var src = el.getAttribute('data-img') || (el.querySelector('img') ? el.querySelector('img').src : null);
      var title = el.getAttribute('data-title') || (el.querySelector('img') ? el.querySelector('img').alt : '');
      var desc = el.getAttribute('data-desc') || '';
      if (src) {
        openLightbox(src, title, desc);
      }
    });
  });

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxBackdrop) lightboxBackdrop.addEventListener('click', closeLightbox);

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      if (modal && modal.classList.contains('active')) {
        closeModal();
      }
      if (lightbox && lightbox.classList.contains('active')) {
        closeLightbox();
      }
    }
  });

  // Interactive 3D Card Tilt Physics (Subtle tactile depth)
  var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!prefersReducedMotion && window.innerWidth > 800) {
    var tiltTargets = document.querySelectorAll('.project-card, .moment-card, .heritage-emblem-card');
    tiltTargets.forEach(function (card) {
      card.addEventListener('mousemove', function (e) {
        var rect = card.getBoundingClientRect();
        var x = e.clientX - rect.left;
        var y = e.clientY - rect.top;
        var centerX = rect.width / 2;
        var centerY = rect.height / 2;

        var rotateX = ((y - centerY) / centerY) * -4;
        var rotateY = ((x - centerX) / centerX) * 4;

        card.style.transform = 'perspective(900px) rotateX(' + rotateX.toFixed(2) + 'deg) rotateY(' + rotateY.toFixed(2) + 'deg) translateY(-4px)';
      });

      card.addEventListener('mouseleave', function () {
        card.style.transform = '';
      });
    });
  }

  // Copy Email to Clipboard
  var copyBtns = document.querySelectorAll('.js-copy-email');
  copyBtns.forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      var email = btn.getAttribute('data-email') || 'krushuchudasama03@gmail.com';

      navigator.clipboard.writeText(email).then(function () {
        var originalText = btn.innerHTML;
        btn.classList.add('copied');
        btn.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg> <span>Copied!</span>';

        setTimeout(function () {
          btn.innerHTML = originalText;
          btn.classList.remove('copied');
        }, 2200);
      }).catch(function () {
        window.location.href = 'mailto:' + email;
      });
    });
  });

  // Animated Numbers / Counters on Scroll
  var counters = document.querySelectorAll('.stat-count');
  var hasAnimated = false;

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting && !hasAnimated) {
        hasAnimated = true;
        counters.forEach(function (counter) {
          var target = parseInt(counter.getAttribute('data-target'), 10);
          if (isNaN(target)) return;
          var current = 0;
          var increment = Math.max(1, Math.ceil(target / 40));
          var timer = setInterval(function () {
            current += increment;
            if (current >= target) {
              counter.textContent = target;
              clearInterval(timer);
            } else {
              counter.textContent = current;
            }
          }, 30);
        });
      }
    });
  }, { threshold: 0.3 });

  var statsSection = document.getElementById('stats-bar');
  if (statsSection) {
    observer.observe(statsSection);
  }

  // Contact Form Mailto Handler
  var contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = document.getElementById('form-name').value.trim();
      var email = document.getElementById('form-email').value.trim();
      var subject = document.getElementById('form-subject').value.trim();
      var message = document.getElementById('form-message').value.trim();

      var mailtoSubject = encodeURIComponent('[Portfolio Contact] ' + subject + ' — from ' + name);
      var mailtoBody = encodeURIComponent(
        'Name: ' + name + '\n' +
        'Email: ' + email + '\n\n' +
        'Message:\n' + message + '\n\n' +
        '— Sent via Krushnarajsinh Portfolio'
      );

      window.location.href = 'mailto:krushuchudasama03@gmail.com?subject=' + mailtoSubject + '&body=' + mailtoBody;
    });
  }
})();
