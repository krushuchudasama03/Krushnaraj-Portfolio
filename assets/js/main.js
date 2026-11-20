/**
 * Krushnarajsinh Chudasama Portfolio — Main Controller (Midnight v2 Engine)
 * 
 * Features:
 * - Theme Switcher (Dark Nocturnal / Light Daylight) with LocalStorage
 * - 4-Color Accent Switcher (Champagne, Moonstone, Amethyst, Aurora)
 * - Tactile Spotlight Physics (Cursor tracking on .spot cards)
 * - Nav-Lit Sliding Indicator & Scroll Spy
 * - Command Palette (Cmd+K / Ctrl+K) Omnisearch
 * - Project Category Filter Engine
 * - In-Page Live Demo Viewer Iframe Modal
 * - Portrait Moments Lightbox Modal
 * - Interactive Accordion FAQs
 * - Hero Terminal Cockpit Tabs
 * - Toast Notification System & Clipboard Copy
 */
(function () {
  'use strict';

  // --- 1. ACCENT & THEME SYSTEM ---
  var root = document.documentElement;

  // Restore stored accent & theme (Defaults strictly to Light Mode on Entry)
  var savedAccent = localStorage.getItem('krushnaraj-accent') || 'champagne';
  var sessionVisited = sessionStorage.getItem('krushnaraj-visited');
  var savedTheme;
  if (!sessionVisited) {
    savedTheme = 'light';
    sessionStorage.setItem('krushnaraj-visited', 'true');
    localStorage.setItem('krushnaraj-theme', 'light');
  } else {
    savedTheme = localStorage.getItem('krushnaraj-theme') || 'light';
  }

  root.setAttribute('data-accent', savedAccent);
  root.setAttribute('data-theme', savedTheme);

  // Update active accent button in UI
  function updateAccentUI(accent) {
    document.querySelectorAll('.accent-btn').forEach(function (btn) {
      var isCurrent = btn.getAttribute('data-color') === accent;
      btn.classList.toggle('active', isCurrent);
      btn.setAttribute('aria-checked', isCurrent ? 'true' : 'false');
    });
  }
  updateAccentUI(savedAccent);

  // Accent Switcher click listener
  document.querySelectorAll('.accent-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var color = btn.getAttribute('data-color');
      if (!color) return;
      root.setAttribute('data-accent', color);
      localStorage.setItem('krushnaraj-accent', color);
      updateAccentUI(color);
      showToast('Accent color: ' + color.charAt(0).toUpperCase() + color.slice(1));
    });
  });

  // Theme Switcher (Day/Night)
  var themeSwitches = document.querySelectorAll('.theme-switch');
  function updateThemeUI(theme) {
    themeSwitches.forEach(function (btn) {
      btn.setAttribute('aria-label', theme === 'dark' ? 'Switch to daylight theme' : 'Switch to nocturnal theme');
      var sun = btn.querySelector('.lucide-sun');
      var moon = btn.querySelector('.lucide-moon');
      if (sun && moon) {
        if (theme === 'dark') {
          sun.style.display = 'block';
          moon.style.display = 'none';
        } else {
          sun.style.display = 'none';
          moon.style.display = 'block';
        }
      }
    });
  }
  updateThemeUI(savedTheme);

  themeSwitches.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var current = root.getAttribute('data-theme') || 'dark';
      var next = current === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      localStorage.setItem('krushnaraj-theme', next);
      var themeColor = document.querySelector('meta[name="theme-color"]');
      if (themeColor) themeColor.setAttribute('content', next === 'light' ? '#f8f6f0' : '#080d1a');
      updateThemeUI(next);
      showToast(next === 'dark' ? 'Nocturnal Midnight Theme' : 'Daylight Theme Active');
    });
  });

  // --- 2. TACTILE SPOTLIGHT PHYSICS (.spot) ---
  var spotElements = document.querySelectorAll('.spot');
  spotElements.forEach(function (el) {
    el.addEventListener('mousemove', function (e) {
      var rect = el.getBoundingClientRect();
      var x = e.clientX - rect.left;
      var y = e.clientY - rect.top;
      el.style.setProperty('--mx', x + 'px');
      el.style.setProperty('--my', y + 'px');
    });
  });

  // --- 3. FLOATING NAVBAR & NAV-LIT SLIDING INDICATOR ---
  var headerWrapper = document.querySelector('.header-wrapper');
  var navMenu = document.querySelector('.nav-menu');
  var navLit = document.querySelector('.nav-lit');
  var navLinks = document.querySelectorAll('.nav-link');

  // Handle header contraction on scroll
  function handleScrollHeader() {
    var scrollY = window.pageYOffset || document.documentElement.scrollTop;
    if (headerWrapper) {
      if (scrollY > 40) {
        headerWrapper.classList.add('scrolled');
      } else {
        headerWrapper.classList.remove('scrolled');
      }
    }
  }
  window.addEventListener('scroll', handleScrollHeader, { passive: true });

  // Move nav-lit indicator smoothly
  function moveNavLit(targetLink) {
    if (!navLit || !navMenu || !targetLink) return;
    var menuRect = navMenu.getBoundingClientRect();
    var linkRect = targetLink.getBoundingClientRect();

    var left = linkRect.left - menuRect.left;
    var width = linkRect.width;

    navLit.style.transform = 'translateX(' + left + 'px)';
    navLit.style.width = width + 'px';
    navLit.style.opacity = '1';
  }

  function hideNavLit() {
    var activeLink = document.querySelector('.nav-link.active');
    if (activeLink) {
      moveNavLit(activeLink);
    } else if (navLit) {
      navLit.style.opacity = '0';
    }
  }

  navLinks.forEach(function (link) {
    link.addEventListener('mouseenter', function () {
      moveNavLit(link);
    });
  });

  if (navMenu) {
    navMenu.addEventListener('mouseleave', hideNavLit);
  }

  // Scroll Spy to update active link
  var sections = document.querySelectorAll('section[id]');
  function updateScrollSpy() {
    var scrollPos = (window.pageYOffset || document.documentElement.scrollTop) + 160;
    sections.forEach(function (sec) {
      var top = sec.offsetTop;
      var height = sec.offsetHeight;
      var id = sec.getAttribute('id');
      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach(function (l) {
          if (l.getAttribute('href') === '#' + id) {
            l.classList.add('active');
            moveNavLit(l);
          } else {
            l.classList.remove('active');
          }
        });
      }
    });
  }
  window.addEventListener('scroll', updateScrollSpy, { passive: true });
  setTimeout(updateScrollSpy, 200);

  // --- 4. MOBILE MENU DRAWER ---
  var mobileMenuBtn = document.querySelector('.mobile-menu-btn');
  var mobileNav = document.getElementById('mobile-nav');

  if (mobileMenuBtn && mobileNav) {
    mobileMenuBtn.addEventListener('click', function () {
      var isOpen = mobileNav.classList.contains('open');
      mobileNav.classList.toggle('open', !isOpen);
      mobileMenuBtn.setAttribute('aria-expanded', !isOpen);
    });

    mobileNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        mobileNav.classList.remove('open');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // --- 5. HERO TERMINAL COCKPIT TABS ---
  var terminalTabs = document.querySelectorAll('.terminal-tab');
  var terminalPanels = document.querySelectorAll('.terminal-panel');

  terminalTabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      var targetId = tab.getAttribute('data-target');
      terminalTabs.forEach(function (t) { t.classList.remove('active'); });
      tab.classList.add('active');

      terminalPanels.forEach(function (p) {
        p.style.display = p.id === targetId ? 'block' : 'none';
      });
    });
  });

  // --- 6. PROJECT CATEGORY FILTER ---
  var filterButtons = document.querySelectorAll('.filter-btn');
  var projectCards = document.querySelectorAll('.project-item');

  filterButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      filterButtons.forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');

      var filter = btn.getAttribute('data-filter');
      projectCards.forEach(function (card) {
        var cat = card.getAttribute('data-category') || '';
        if (filter === 'all' || cat.indexOf(filter) !== -1) {
          card.style.display = '';
          card.style.opacity = '1';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // --- 7. COMMAND PALETTE (CMD+K / CTRL+K) ---
  var cmdModal = document.getElementById('cmd-modal');
  var cmdInput = document.getElementById('cmd-input');
  var cmdResults = document.getElementById('cmd-results');
  var searchTriggers = document.querySelectorAll('.search-trigger');

  var searchItems = [
    { title: '3D Project Conveyor Belt (Kaiten)', category: 'Showcase · 3D Conveyor', href: '#conveyor-section', meta: 'Interactive Kaiten Loop' },
    { title: 'Syntra 3D Autonomous Core', category: 'Architecture · 3D Hub', href: '#syntra-hub', meta: '5-Stage Isometric Pipeline' },
    { title: 'Personal Moments 3D Photo Reel', category: 'Moments · 3D Cylinder', href: '#moments', meta: 'Curved Portrait Reel' },
    { title: 'Sentinel Shield AI', category: 'Project · Cyber Defense', href: '#projects', meta: 'WebCrypto / Zero-Knowledge' },
    { title: 'FocusForge Live Platform', category: 'Project · Live Web App', href: 'https://focusforge-lake.vercel.app/', external: true, meta: 'Productivity Suite' },
    { title: 'CivilAssist AI Live Dashboard', category: 'Project · Enterprise AI', href: 'https://civilassist-ai.vercel.app/#/dashboard', external: true, meta: 'Civil Engineering Intelligence' },
    { title: 'Younglancers Platform', category: 'Leadership · Co-Founder', href: 'https://krushuchudasama03.github.io/Younglancers/', external: true, meta: 'Youth Creator Collective' },
    { title: 'JARVIS v7 / v8 3D Engine', category: 'Project · OpenGL Architecture', href: '#projects', meta: 'Gesture & Voice System' },
    { title: 'The Chudasama Legacy (Raa)', category: 'Heritage · Sorath Kingdom', href: '#heritage', meta: '875–1472 CE Royalty' },
    { title: 'Father Indravijaysinh Tribute', category: 'Heritage · Public Leadership', href: '#father', meta: 'Rajput Samaj President & BJP Leader' },
    { title: 'WSRO Judges\' Choice Award', category: 'Honor · STEM & Robotics', href: '#speaking', meta: 'World STEM & Robotics Olympiad' },
    { title: 'Inter-School Debate Championship', category: 'Distinction · Oratory', href: '#speaking', meta: 'Sahodaya Inter-School Gold' },
    { title: 'Listen to Anthem Track', category: 'Audio · Royal Anthem', action: 'play-anthem', meta: 'Custom Symphonic Anthem' },
    { title: 'Copy Direct Email Address', category: 'Contact · krushuchudasama03@gmail.com', action: 'copy-email', meta: 'Quick Copy' },
    { title: 'GitHub Profile (@krushuchudasama03)', category: 'External · Source Repos', href: 'https://github.com/krushuchudasama03', external: true, meta: 'Open Source Code' }
  ];

  function openCmdModal() {
    if (!cmdModal) return;
    cmdModal.classList.add('active');
    if (cmdInput) {
      cmdInput.value = '';
      cmdInput.focus();
      renderSearchResults('');
    }
  }

  function closeCmdModal() {
    if (!cmdModal) return;
    cmdModal.classList.remove('active');
  }

  function renderSearchResults(query) {
    if (!cmdResults) return;
    cmdResults.innerHTML = '';

    var q = query.toLowerCase().trim();
    var filtered = searchItems.filter(function (item) {
      return !q || item.title.toLowerCase().indexOf(q) !== -1 ||
             item.category.toLowerCase().indexOf(q) !== -1 ||
             item.meta.toLowerCase().indexOf(q) !== -1;
    });

    if (filtered.length === 0) {
      cmdResults.innerHTML = '<li style="padding: 16px; color: var(--ink-3); text-align: center;">No matches found for "' + query + '"</li>';
      return;
    }

    filtered.forEach(function (item, idx) {
      var li = document.createElement('li');
      li.className = 'cmd-item' + (idx === 0 ? ' selected' : '');
      li.innerHTML = '<div><strong style="color:var(--ink); font-weight:600;">' + item.title + '</strong>' +
                     '<div style="font-size:12px; color:var(--ink-2);">' + item.category + '</div></div>' +
                     '<span class="cmd-item-meta">' + item.meta + '</span>';

      li.addEventListener('click', function () {
        executeCmdItem(item);
      });
      cmdResults.appendChild(li);
    });
  }

  function executeCmdItem(item) {
    closeCmdModal();
    if (item.action === 'play-anthem') {
      var audio = document.getElementById('main-audio');
      if (audio) { audio.play(); }
      showToast('Streaming Royal Anthem');
    } else if (item.action === 'copy-email') {
      navigator.clipboard.writeText('krushuchudasama03@gmail.com');
      showToast('Email address copied to clipboard!');
    } else if (item.external) {
      window.open(item.href, '_blank', 'noopener,noreferrer');
    } else if (item.href) {
      var target = document.querySelector(item.href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }

  searchTriggers.forEach(function (btn) {
    btn.addEventListener('click', openCmdModal);
  });

  window.addEventListener('keydown', function (e) {
    if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
      e.preventDefault();
      if (cmdModal && cmdModal.classList.contains('active')) {
        closeCmdModal();
      } else {
        openCmdModal();
      }
    } else if (e.key === 'Escape') {
      closeCmdModal();
      closeLightbox();
      closeDemoModal();
    }
  });

  if (cmdInput) {
    cmdInput.addEventListener('input', function () {
      renderSearchResults(cmdInput.value);
    });

    cmdInput.addEventListener('keydown', function (e) {
      var items = cmdResults.querySelectorAll('.cmd-item');
      var selected = cmdResults.querySelector('.cmd-item.selected');
      var currentIndex = Array.prototype.indexOf.call(items, selected);

      if (e.key === 'ArrowDown') {
        e.preventDefault();
        var nextIndex = (currentIndex + 1) % items.length;
        if (selected) selected.classList.remove('selected');
        if (items[nextIndex]) items[nextIndex].classList.add('selected');
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        var prevIndex = (currentIndex - 1 + items.length) % items.length;
        if (selected) selected.classList.remove('selected');
        if (items[prevIndex]) items[prevIndex].classList.add('selected');
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (selected) selected.click();
      }
    });
  }

  if (cmdModal) {
    cmdModal.addEventListener('click', function (e) {
      if (e.target === cmdModal) closeCmdModal();
    });
  }

  // --- 8. LIVE DEMO MODAL ---
  var demoModal = document.getElementById('demo-modal');
  var demoIframe = document.getElementById('demo-iframe');
  var demoTitle = document.getElementById('demo-title');
  var demoClose = document.getElementById('demo-close');

  function openDemoModal(url, title) {
    if (!demoModal || !demoIframe) return;
    demoIframe.src = url;
    if (demoTitle) demoTitle.textContent = title || 'Interactive System Demo';
    demoModal.classList.add('active');
  }

  function closeDemoModal() {
    if (!demoModal || !demoIframe) return;
    demoModal.classList.remove('active');
    demoIframe.src = 'about:blank';
  }

  document.querySelectorAll('.js-open-demo').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      var url = btn.getAttribute('data-demo-url') || btn.getAttribute('href');
      var title = btn.getAttribute('data-demo-title') || 'Interactive Demo';
      openDemoModal(url, title);
    });
  });

  if (demoClose) demoClose.addEventListener('click', closeDemoModal);
  if (demoModal) {
    demoModal.addEventListener('click', function (e) {
      if (e.target === demoModal) closeDemoModal();
    });
  }

  // --- 9. PORTRAIT LIGHTBOX MODAL ---
  var lightbox = document.getElementById('portrait-lightbox');
  var lightboxImg = document.getElementById('lightbox-img');
  var lightboxCaption = document.getElementById('lightbox-caption');
  var lightboxClose = document.getElementById('lightbox-close');

  function openLightbox(src, caption) {
    if (!lightbox || !lightboxImg) return;
    lightboxImg.src = src;
    if (lightboxCaption) lightboxCaption.textContent = caption || '';
    lightbox.classList.add('active');
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('active');
  }

  document.querySelectorAll('.portrait-card').forEach(function (card) {
    card.addEventListener('click', function () {
      var img = card.querySelector('img');
      var title = card.querySelector('.portrait-title');
      if (img) {
        openLightbox(img.src, title ? title.textContent : '');
      }
    });
  });

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightbox) {
    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) closeLightbox();
    });
  }

  // --- 10. ACCORDION FAQS ---
  document.querySelectorAll('.faq-question').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var item = btn.closest('.faq-item');
      if (!item) return;
      var isOpen = item.classList.contains('open');

      // Close other accordions
      document.querySelectorAll('.faq-item').forEach(function (i) {
        i.classList.remove('open');
      });

      if (!isOpen) {
        item.classList.add('open');
      }
    });
  });

  // --- 11. TOAST NOTIFICATION & EMAIL COPY ---
  var toast = document.getElementById('toast');
  var toastTimer = null;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.remove('show');
    }, 2800);
  }

  document.querySelectorAll('.js-copy-email').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      navigator.clipboard.writeText('krushuchudasama03@gmail.com')
        .then(function () {
          showToast('krushuchudasama03@gmail.com copied to clipboard!');
        })
        .catch(function () {
          showToast('Contact: krushuchudasama03@gmail.com');
        });
    });
  });

  // Export helper globally if needed
  window.showToast = showToast;
})();
