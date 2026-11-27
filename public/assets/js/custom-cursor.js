/**
 * Custom Cursor Engine — Fluid Physics & Touch/Laptop Adaptive
 * 
 * Features:
 * - Two-tier cursor: instant focal dot + fluid lerp trailing ring
 * - Dynamic magnetic aura over buttons, links, conveyor plates, cards
 * - Morphing cursor badges (e.g., 'DRAG', 'VIEW', 'LAUNCH', '3D')
 * - Complete touch detection: gracefully disabled on mobile phones and tablets
 *   so natural touch interactions remain 100% fluid and unaffected.
 * - Activates seamlessly on laptops, trackpads, and desktop mice.
 */
(function () {
  'use strict';

  // Check if touch-only device
  var isTouchOnly =
    window.matchMedia('(pointer: coarse)').matches &&
    !window.matchMedia('(hover: hover)').matches;

  if (isTouchOnly) return; // Do not mount on mobile touchscreens

  // Create cursor DOM elements
  var cursorDot = document.createElement('div');
  cursorDot.className = 'custom-cursor-dot';
  cursorDot.setAttribute('aria-hidden', 'true');

  var cursorRing = document.createElement('div');
  cursorRing.className = 'custom-cursor-ring';
  cursorRing.setAttribute('aria-hidden', 'true');

  var cursorBadge = document.createElement('span');
  cursorBadge.className = 'custom-cursor-badge';
  cursorRing.appendChild(cursorBadge);

  document.body.appendChild(cursorDot);
  document.body.appendChild(cursorRing);

  var mouseX = -100;
  var mouseY = -100;
  var ringX = -100;
  var ringY = -100;
  var isVisible = false;
  var isHovered = false;
  var isMouseDown = false;
  var activeBadgeText = '';

  // Mouse move listener
  window.addEventListener('pointermove', function (e) {
    if (e.pointerType === 'touch') {
      if (isVisible) {
        cursorDot.style.opacity = '0';
        cursorRing.style.opacity = '0';
        isVisible = false;
      }
      return;
    }

    mouseX = e.clientX;
    mouseY = e.clientY;

    if (!isVisible) {
      isVisible = true;
      cursorDot.style.opacity = '1';
      cursorRing.style.opacity = '1';
    }
  }, { passive: true });

  window.addEventListener('pointerdown', function (e) {
    if (e.pointerType === 'touch') return;
    isMouseDown = true;
    cursorRing.classList.add('is-down');
  });

  window.addEventListener('pointerup', function (e) {
    if (e.pointerType === 'touch') return;
    isMouseDown = false;
    cursorRing.classList.remove('is-down');
  });

  window.addEventListener('pointerleave', function () {
    isVisible = false;
    cursorDot.style.opacity = '0';
    cursorRing.style.opacity = '0';
  });

  // Dynamic hover target delegation
  document.addEventListener('mouseover', function (e) {
    if (!isVisible) return;
    var target = e.target;
    var interactive = target.closest('a, button, .btn, .btn-liquid, .btn-midnight, .btn-ghost, .btn-metal, .conveyor-plate, .tile, .project-card, .quick-launch-pill, .accent-btn, .theme-switch, .search-trigger, [data-cursor]');
    
    if (interactive) {
      isHovered = true;
      cursorRing.classList.add('is-hover');
      
      // Check for specific badge instructions
      var customText = interactive.getAttribute('data-cursor');
      if (customText) {
        activeBadgeText = customText;
        cursorBadge.textContent = customText;
        cursorRing.classList.add('has-badge');
      } else if (interactive.closest('.sushi-conveyor-track') || interactive.classList.contains('conveyor-plate')) {
        activeBadgeText = 'VIEW';
        cursorBadge.textContent = 'VIEW';
        cursorRing.classList.add('has-badge');
      } else if (interactive.classList.contains('project-hero') || interactive.classList.contains('photos-hero')) {
        activeBadgeText = '3D';
        cursorBadge.textContent = '3D';
        cursorRing.classList.add('has-badge');
      } else {
        activeBadgeText = '';
        cursorBadge.textContent = '';
        cursorRing.classList.remove('has-badge');
      }
    } else {
      isHovered = false;
      cursorRing.classList.remove('is-hover', 'has-badge');
      cursorBadge.textContent = '';
    }
  });

  // Render loop using lerp physics
  function render() {
    // Lerp factor for ring
    ringX += (mouseX - ringX) * 0.18;
    ringY += (mouseY - ringY) * 0.18;

    cursorDot.style.transform = 'translate3d(' + mouseX + 'px, ' + mouseY + 'px, 0)';
    cursorRing.style.transform = 'translate3d(' + ringX + 'px, ' + ringY + 'px, 0)';

    requestAnimationFrame(render);
  }

  requestAnimationFrame(render);
})();
