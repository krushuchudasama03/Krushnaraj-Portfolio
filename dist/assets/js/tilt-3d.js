/**
 * 3D Pointer Tilt — gives cards and the project hero real depth.
 *
 * Every `[data-tilt]` element leans toward the pointer on both axes, then
 * eases back to flat when the pointer leaves. The transform runs on the
 * compositor and is disabled for touch input and reduced-motion users.
 */
(function () {
  'use strict';

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var targets = document.querySelectorAll('[data-tilt], .project-card');
  if (!targets.length) return;

  Array.prototype.forEach.call(targets, function (el) {
    var max = parseFloat(el.getAttribute('data-tilt'));
    if (!max) max = el.classList.contains('project-card') ? 3 : 5;

    var targetX = 0;
    var targetY = 0;
    var currentX = 0;
    var currentY = 0;
    var frame = null;

    // The cards already transition transform on hover; the tilt writes it
    // every frame, so hand transform back to the compositor smoothly.
    el.style.transitionProperty = 'box-shadow, border-color';

    function apply() {
      currentX += (targetX - currentX) * 0.14;
      currentY += (targetY - currentY) * 0.14;

      el.style.transform =
        'perspective(1100px) rotateX(' +
        currentX.toFixed(2) +
        'deg) rotateY(' +
        currentY.toFixed(2) +
        'deg)';

      if (
        Math.abs(targetX - currentX) > 0.01 ||
        Math.abs(targetY - currentY) > 0.01
      ) {
        frame = requestAnimationFrame(apply);
      } else {
        el.style.transform =
          'perspective(1100px) rotateX(' +
          targetX.toFixed(2) +
          'deg) rotateY(' +
          targetY.toFixed(2) +
          'deg)';
        frame = null;
      }
    }

    function request() {
      if (!frame) frame = requestAnimationFrame(apply);
    }

    el.addEventListener('pointermove', function (e) {
      if (e.pointerType === 'touch') return;
      var rect = el.getBoundingClientRect();
      var px = (e.clientX - rect.left) / rect.width - 0.5;
      var py = (e.clientY - rect.top) / rect.height - 0.5;
      targetX = -py * max;
      targetY = px * max;
      request();
    });

    el.addEventListener('pointerleave', function () {
      targetX = 0;
      targetY = 0;
      request();
    });
  });
})();
