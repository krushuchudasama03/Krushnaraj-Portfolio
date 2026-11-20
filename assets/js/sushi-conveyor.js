/**
 * Sushi Conveyor Belt Project Showcase Engine (Kaiten Belt Loop)
 * Inspired by 21st.dev @dhxwhy/components/sushi-conveyor-menu
 * 
 * Features:
 * - 3D elliptical stadium track with glowing metallic conveyor rails
 * - Rotating conveyor plates carrying live project cards with screenshots
 * - Depth-scaled 3D perspective (foreground cards enlarge with specular sheen)
 * - Physics & Inertia: Hover to ease to stop, drag/swipe to scrub with inertia coasting
 * - One-click interactive inspector modal revealing the live project URL & launch triggers
 */
(function () {
  'use strict';

  var conveyorTrack = document.getElementById('sushi-conveyor');
  if (!conveyorTrack) return;

  var beltPlatesContainer = conveyorTrack.querySelector('.conveyor-plates');
  if (!beltPlatesContainer) return;

  // Project items on the Kaiten Conveyor Belt
  var PROJECTS = [
    {
      id: 'sentinel',
      title: 'Sentinel Shield AI',
      category: 'Cyber Defense & Local NLP',
      status: 'FLAGSHIP CYBER-SAFETY',
      tier: 'Zero-Knowledge Crypto',
      ringColor: '#10b981', // Emerald
      screenshot: 'assets/img/projects/sentinel-shield.png',
      url: 'demos/sentinel-shield.html',
      isLocalDemo: true,
      demoTitle: 'Sentinel Shield AI — Interactive Cyber Defense',
      tech: ['WebCrypto API', 'Heuristic Scanner', 'Local NLP', 'Zero Telemetry', 'Vanilla JS'],
      desc: 'An advanced client-side cyber-defense workspace. Features real-time heuristic phishing detection, zero-knowledge local password entropy calculation, and an offline-first conversational security advisor.'
    },
    {
      id: 'focusforge',
      title: 'FocusForge',
      category: 'Productivity & Deep Work',
      status: 'LIVE ON VERCEL',
      tier: 'Flow State Engine',
      ringColor: '#d9b77e', // Champagne Gold
      screenshot: 'assets/img/projects/focusforge.png',
      url: 'https://focusforge-lake.vercel.app/',
      isLocalDemo: false,
      tech: ['Next.js', 'TypeScript', 'TailwindCSS', 'Vercel Edge', 'Binaural Audio'],
      desc: 'A high-performance deep-work command center engineered for sustained focus, task prioritization, binaural focus audio routing, and distraction mitigation.'
    },
    {
      id: 'civilassist',
      title: 'CivilAssist AI',
      category: 'Infrastructure & Engineering',
      status: 'LIVE ENTERPRISE PLATFORM',
      tier: 'Structural AI Dashboard',
      ringColor: '#4167b8', // Moonstone Blue
      screenshot: 'assets/img/projects/civilassist.png',
      url: 'https://civilassist-ai.vercel.app/#/dashboard',
      isLocalDemo: false,
      tech: ['FastAPI', 'Structural ML', 'AI Workflows', 'Vercel Deployment'],
      desc: 'Enterprise-grade intelligence dashboard for civil engineers and infrastructure architects. Streamlines compliance verification, structural load formulas, and real-time site analytics.'
    },
    {
      id: 'younglancers',
      title: 'Younglancers Platform',
      category: 'Global Youth Creator Collective',
      status: 'CO-FOUNDER & TECH LEAD',
      tier: 'Production Youth Platform',
      ringColor: '#bba5ee', // Amethyst Violet
      screenshot: 'assets/img/projects/younglancers.png',
      url: 'https://krushuchudasama03.github.io/Younglancers/',
      isLocalDemo: false,
      tech: ['Client Architecture', 'GitHub Pages', 'Brand Strategy', 'Production Code'],
      desc: 'Curated collective of high-aptitude young developers, designers, and creators who deliver production-ready digital products with zero bureaucracy.'
    },
    {
      id: 'jarvis',
      title: 'JARVIS v7 / v8 AI Engine',
      category: '3D Vision & Voice Synthesis',
      status: 'OPENGL 3D GESTURE',
      tier: 'Autonomous Intelligence Core',
      ringColor: '#38bdf8', // Sky Blue
      screenshot: 'assets/img/projects/jarvis-viewer.png',
      url: 'demos/jarvis-viewer.html',
      isLocalDemo: true,
      demoTitle: 'JARVIS v7/v8 Architecture & Source Code Viewer',
      tech: ['Python 3', 'PyOpenGL', 'MediaPipe', 'Voice Synthesis', 'Gesture Tracking'],
      desc: 'Futuristic autonomous intelligence system featuring 3D OpenGL particle holographic visuals, low-latency computer vision gesture control, and offline voice command synthesis.'
    },
    {
      id: 'cyberdeck',
      title: 'Cyber Shield Executive Deck',
      category: 'Executive Architecture Presentation',
      status: '10-SLIDE INTERACTIVE DECK',
      tier: 'Executive Briefing',
      ringColor: '#f43f5e', // Rose Coral
      screenshot: 'assets/img/projects/cyber-shield-deck.png',
      url: 'demos/cyber-shield-deck.html',
      isLocalDemo: true,
      demoTitle: 'Cyber Shield Architecture Deck — 10 Interactive Slides',
      tech: ['Interactive SVG', 'Slide Controller', 'Zero-Trust Spec', 'Threat Modeling'],
      desc: 'A full-screen interactive slide deck showcasing the threat modeling, cryptography vectors, and zero-trust engineering principles behind Krushnaraj’s security systems.'
    }
  ];

  var numPlates = PROJECTS.length;
  var plates = [];
  var currentAngle = 0;
  var targetVelocity = 0.0035; // Cruising angular velocity
  var velocity = targetVelocity;
  var isHovered = false;
  var isDragging = false;
  var isPaused = false;
  var dragStartX = 0;
  var dragLastX = 0;
  var lastDragTime = 0;

  // DOM Elements creation for plates
  PROJECTS.forEach(function (proj, idx) {
    var plateEl = document.createElement('div');
    plateEl.className = 'conveyor-plate';
    plateEl.setAttribute('data-id', proj.id);
    plateEl.setAttribute('role', 'button');
    plateEl.setAttribute('tabindex', '0');
    plateEl.setAttribute('aria-label', 'Project plate: ' + proj.title + '. Click to inspect URL and launch.');

    plateEl.innerHTML =
      '<div class="plate-base" style="--plate-color:' + proj.ringColor + ';">' +
        '<div class="plate-rim-glow"></div>' +
        '<div class="plate-dish">' +
          '<div class="plate-card">' +
            '<div class="plate-img-wrap">' +
              '<img src="' + proj.screenshot + '" alt="' + proj.title + ' Screenshot" class="plate-img" loading="lazy"/>' +
              '<span class="plate-badge" style="background:' + proj.ringColor + '22; color:' + proj.ringColor + '; border: 1px solid ' + proj.ringColor + '55;">' + proj.status + '</span>' +
            '</div>' +
            '<div class="plate-info">' +
              '<h4 class="plate-title">' + proj.title + '</h4>' +
              '<p class="plate-tier">' + proj.tier + '</p>' +
              '<div class="plate-link-chip">' +
                '<span>Visit Project</span>' +
                '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M7 17L17 7M17 7H7M17 7V17"/></svg>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>';

    // Click handler to inspect project
    plateEl.addEventListener('click', function (e) {
      // If user clicked the direct link chip, open immediately
      if (e.target.closest('.plate-link-chip')) {
        e.stopPropagation();
        openProjectDirect(proj);
        return;
      }
      openProjectModal(proj);
    });

    plateEl.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openProjectModal(proj);
      }
    });

    beltPlatesContainer.appendChild(plateEl);
    plates.push({ el: plateEl, data: proj, index: idx });
  });

  // Track Dimensions
  function getDimensions() {
    var rect = conveyorTrack.getBoundingClientRect();
    var width = rect.width;
    var isMobile = width < 768;
    return {
      rx: isMobile ? width * 0.44 : Math.min(width * 0.44, 460),
      ry: isMobile ? 75 : 105,
      baseY: isMobile ? 120 : 160
    };
  }

  // Position updates
  function updatePlates() {
    var dims = getDimensions();
    var rx = dims.rx;
    var ry = dims.ry;
    var baseY = dims.baseY;
    var step = (2 * Math.PI) / numPlates;

    for (var i = 0; i < plates.length; i++) {
      var angle = currentAngle + i * step;
      var cosA = Math.cos(angle);
      var sinA = Math.sin(angle); // -1 (back) to +1 (front)

      var x = cosA * rx;
      var y = baseY + sinA * ry;

      // Depth normalization: 0 at rear, 1 at front
      var depth = (sinA + 1) / 2;
      var scale = 0.78 + depth * 0.36; // 0.78 back -> 1.14 front
      var opacity = 0.55 + depth * 0.45;
      var zIndex = Math.round(depth * 100);

      var el = plates[i].el;
      el.style.transform =
        'translate3d(calc(' + x.toFixed(2) + 'px - 50%), calc(' + y.toFixed(2) + 'px - 50%), 0) scale(' + scale.toFixed(3) + ')';
      el.style.opacity = opacity.toFixed(3);
      el.style.zIndex = zIndex;

      // Blur receding cards slightly for 3D camera depth-of-field
      if (depth < 0.25) {
        el.style.filter = 'blur(1.5px)';
      } else {
        el.style.filter = 'none';
      }

      // Mark front-most plate
      el.classList.toggle('is-front', depth > 0.85);
    }
  }

  // Physics animation loop
  function loop() {
    if (!isDragging) {
      if (isPaused) {
        velocity *= 0.85; // Quick brake
      } else if (isHovered) {
        velocity *= 0.90; // Ease gently to stop on hover
      } else {
        // Resume cruising speed smoothly
        velocity += (targetVelocity - velocity) * 0.05;
      }
      currentAngle += velocity;
      // Keep angle in range
      if (currentAngle > 2 * Math.PI) currentAngle -= 2 * Math.PI;
      if (currentAngle < 0) currentAngle += 2 * Math.PI;
    }

    updatePlates();
    requestAnimationFrame(loop);
  }

  requestAnimationFrame(loop);

  // Hover detection to pause belt gently
  conveyorTrack.addEventListener('mouseenter', function () {
    isHovered = true;
  });
  conveyorTrack.addEventListener('mouseleave', function () {
    isHovered = false;
  });

  // Drag & Swipe physics
  conveyorTrack.addEventListener('pointerdown', function (e) {
    if (e.target.closest('button, .conveyor-ctrl-btn')) return;
    isDragging = true;
    dragStartX = e.clientX;
    dragLastX = e.clientX;
    lastDragTime = performance.now();
    conveyorTrack.classList.add('is-grabbing');
  });

  window.addEventListener('pointermove', function (e) {
    if (!isDragging) return;
    var deltaX = e.clientX - dragLastX;
    dragLastX = e.clientX;
    var now = performance.now();
    var dt = Math.max(now - lastDragTime, 16);
    lastDragTime = now;

    // Convert pixel delta into radians
    var radDelta = (deltaX / 350);
    currentAngle += radDelta;
    velocity = radDelta / (dt / 16);
  });

  window.addEventListener('pointerup', function () {
    if (!isDragging) return;
    isDragging = false;
    conveyorTrack.classList.remove('is-grabbing');
    // Bound release velocity
    velocity = Math.max(-0.04, Math.min(0.04, velocity));
  });

  // Track buttons: Previous & Next plate, Play/Pause
  var prevBtn = conveyorTrack.querySelector('.js-conveyor-prev');
  var nextBtn = conveyorTrack.querySelector('.js-conveyor-next');
  var pauseBtn = conveyorTrack.querySelector('.js-conveyor-pause');

  if (prevBtn) {
    prevBtn.addEventListener('click', function () {
      currentAngle += (2 * Math.PI) / numPlates;
      velocity = 0;
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', function () {
      currentAngle -= (2 * Math.PI) / numPlates;
      velocity = 0;
    });
  }

  if (pauseBtn) {
    pauseBtn.addEventListener('click', function () {
      isPaused = !isPaused;
      pauseBtn.setAttribute('aria-pressed', isPaused ? 'true' : 'false');
      pauseBtn.classList.toggle('active', isPaused);
      var iconPlay = pauseBtn.querySelector('.icon-play');
      var iconPause = pauseBtn.querySelector('.icon-pause');
      if (iconPlay && iconPause) {
        iconPlay.style.display = isPaused ? 'inline-block' : 'none';
        iconPause.style.display = isPaused ? 'none' : 'inline-block';
      }
    });
  }

  // --- PROJECT INSPECTOR MODAL ---
  var modalEl = document.getElementById('project-inspector-modal');
  if (!modalEl) {
    modalEl = document.createElement('div');
    modalEl.id = 'project-inspector-modal';
    modalEl.className = 'project-modal-backdrop';
    modalEl.setAttribute('aria-hidden', 'true');
    modalEl.innerHTML =
      '<div class="project-modal-window" role="dialog" aria-modal="true" aria-labelledby="pm-title">' +
        '<div class="project-modal-bar">' +
          '<div style="display:flex; align-items:center; gap:10px;">' +
            '<span class="status-dot"></span>' +
            '<span id="pm-badge" class="code-chip">PROJECT URL INSPECTOR</span>' +
          '</div>' +
          '<button type="button" class="project-modal-close" aria-label="Close Inspector">&times;</button>' +
        '</div>' +
        '<div class="project-modal-body">' +
          '<div class="pm-media">' +
            '<img id="pm-image" src="" alt="Project Screenshot" class="pm-screenshot"/>' +
          '</div>' +
          '<div class="pm-content">' +
            '<div id="pm-status" class="feature-badge" style="margin-bottom:10px;">LIVE</div>' +
            '<h3 id="pm-title" class="pm-title">Project Title</h3>' +
            '<p id="pm-category" class="pm-category">Category</p>' +
            '<p id="pm-desc" class="pm-desc">Description</p>' +
            '<div id="pm-tags" class="tag-cloud" style="margin-bottom:20px;"></div>' +
            '<div class="pm-url-box">' +
              '<span class="pm-url-label">PROJECT DESTINATION URL:</span>' +
              '<div class="pm-url-display">' +
                '<code id="pm-url-text">https://...</code>' +
                '<button type="button" id="pm-copy-url" class="btn btn-ghost btn-sm" title="Copy URL">Copy</button>' +
              '</div>' +
            '</div>' +
            '<div class="pm-actions">' +
              '<a id="pm-launch-btn" href="#" target="_blank" rel="noopener noreferrer" class="btn btn-midnight">' +
                '<span>Launch Project URL ↗</span>' +
              '</a>' +
              '<button type="button" id="pm-demo-btn" class="btn btn-ghost" style="display:none;">' +
                '<span>Open In-Page Live Demo</span>' +
              '</button>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>';
    document.body.appendChild(modalEl);
  }

  var pmImage = document.getElementById('pm-image');
  var pmTitle = document.getElementById('pm-title');
  var pmStatus = document.getElementById('pm-status');
  var pmCategory = document.getElementById('pm-category');
  var pmDesc = document.getElementById('pm-desc');
  var pmTags = document.getElementById('pm-tags');
  var pmUrlText = document.getElementById('pm-url-text');
  var pmCopyUrl = document.getElementById('pm-copy-url');
  var pmLaunchBtn = document.getElementById('pm-launch-btn');
  var pmDemoBtn = document.getElementById('pm-demo-btn');
  var pmClose = modalEl.querySelector('.project-modal-close');

  function openProjectDirect(proj) {
    if (proj.isLocalDemo) {
      // Open in built-in demo viewer if available, or navigate
      window.open(proj.url, '_blank');
    } else {
      window.open(proj.url, '_blank');
    }
  }

  function openProjectModal(proj) {
    pmImage.src = proj.screenshot;
    pmTitle.textContent = proj.title;
    pmStatus.textContent = proj.status;
    pmStatus.style.borderColor = proj.ringColor;
    pmStatus.style.color = proj.ringColor;
    pmCategory.textContent = proj.category;
    pmDesc.textContent = proj.desc;

    // Render tags
    pmTags.innerHTML = '';
    proj.tech.forEach(function (t) {
      var tag = document.createElement('span');
      tag.className = 'tech-tag';
      tag.textContent = t;
      pmTags.appendChild(tag);
    });

    // Resolve absolute URL for display
    var fullUrl = proj.url;
    if (!fullUrl.startsWith('http')) {
      fullUrl = window.location.origin + window.location.pathname.replace(/\/[^/]*$/, '/') + proj.url;
    }
    pmUrlText.textContent = fullUrl;
    pmLaunchBtn.href = proj.url;

    if (proj.isLocalDemo) {
      pmDemoBtn.style.display = 'inline-flex';
      pmDemoBtn.onclick = function () {
        closeModal();
        var demoIframe = document.getElementById('demo-iframe');
        var demoModal = document.getElementById('demo-modal');
        var demoTitleEl = document.getElementById('demo-title');
        if (demoIframe && demoModal) {
          demoTitleEl.textContent = proj.demoTitle || proj.title;
          demoIframe.src = proj.url;
          demoModal.classList.add('is-open');
          demoModal.setAttribute('aria-hidden', 'false');
        }
      };
    } else {
      pmDemoBtn.style.display = 'none';
    }

    pmCopyUrl.onclick = function () {
      navigator.clipboard.writeText(fullUrl).then(function () {
        var orig = pmCopyUrl.textContent;
        pmCopyUrl.textContent = 'Copied!';
        setTimeout(function () {
          pmCopyUrl.textContent = orig;
        }, 1800);
      });
    };

    modalEl.classList.add('is-open');
    modalEl.setAttribute('aria-hidden', 'false');
  }

  function closeModal() {
    modalEl.classList.remove('is-open');
    modalEl.setAttribute('aria-hidden', 'true');
  }

  pmClose.addEventListener('click', closeModal);
  modalEl.addEventListener('click', function (e) {
    if (e.target === modalEl) closeModal();
  });
  window.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && modalEl.classList.contains('is-open')) {
      closeModal();
    }
  });

  // Re-measure on window resize
  window.addEventListener('resize', updatePlates, { passive: true });
})();
