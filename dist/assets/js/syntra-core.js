/**
 * Syntra 3D Isometric Systems Hub Engine
 * Inspired by 21st.dev @clevision/components/syntra-hero
 * 
 * Features:
 * - 3D Isometric Core with fanning workflow stage cards
 * - Real-time animated telemetry metrics & status LEDs
 * - Interactive stage selector expanding cards on hover/click
 * - Dynamic 3D mouse tilt and specular refraction
 */
(function () {
  'use strict';

  var syntraContainer = document.getElementById('syntra-hero-core');
  if (!syntraContainer) return;

  var cards = syntraContainer.querySelectorAll('.syntra-stage-card');
  var stageTabs = syntraContainer.querySelectorAll('.syntra-tab-btn');
  var coreHud = syntraContainer.querySelector('.syntra-core-hud');

  // Activate specific stage
  function setActiveStage(index) {
    cards.forEach(function (card, i) {
      card.classList.toggle('active', i === index);
      card.setAttribute('aria-expanded', i === index ? 'true' : 'false');
    });

    stageTabs.forEach(function (tab, i) {
      tab.classList.toggle('active', i === index);
      tab.setAttribute('aria-selected', i === index ? 'true' : 'false');
    });
  }

  // Bind tab buttons
  stageTabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      var idx = parseInt(tab.getAttribute('data-stage'), 10);
      setActiveStage(idx);
    });
  });

  // Bind stage cards click & hover
  cards.forEach(function (card) {
    card.addEventListener('mouseenter', function () {
      var idx = parseInt(card.getAttribute('data-stage'), 10);
      setActiveStage(idx);
    });
    card.addEventListener('click', function () {
      var idx = parseInt(card.getAttribute('data-stage'), 10);
      setActiveStage(idx);
    });
  });

  // 3D Isometric Tilt effect for the Syntra Core
  if (coreHud && !window.matchMedia('(pointer: coarse)').matches) {
    var maxTilt = 8;
    coreHud.addEventListener('mousemove', function (e) {
      var rect = coreHud.getBoundingClientRect();
      var px = (e.clientX - rect.left) / rect.width - 0.5;
      var py = (e.clientY - rect.top) / rect.height - 0.5;
      var rotX = -py * maxTilt;
      var rotY = px * maxTilt;
      coreHud.style.transform = 'perspective(1200px) rotateX(' + rotX.toFixed(2) + 'deg) rotateY(' + rotY.toFixed(2) + 'deg)';
    });

    coreHud.addEventListener('mouseleave', function () {
      coreHud.style.transform = 'perspective(1200px) rotateX(0deg) rotateY(0deg)';
    });
  }
})();
