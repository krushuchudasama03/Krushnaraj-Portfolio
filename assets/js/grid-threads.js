/**
 * Krushnarajsinh Chudasama Portfolio — Midnight v2 Celestial & Elastic Thread Engine
 * 
 * Combines Midnight v2's starry nocturnal celestial backdrop with Krushnaraj's
 * signature tactile elastic rebound thread grid. Nodes deform under cursor proximity
 * and return smoothly to their home lattice positions via damped harmonic spring physics.
 */
(function () {
  'use strict';

  var canvas = document.getElementById('grid-canvas');
  if (!canvas) return;

  var ctx = canvas.getContext('2d', { alpha: true });
  if (!ctx) return;

  var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var width = 0;
  var height = 0;
  var dpr = Math.min(window.devicePixelRatio || 1, 2);
  var animationId = null;

  // Grid lattice nodes
  var nodes = [];
  var cols = 0;
  var rows = 0;
  var spacing = 52; // Grid cell spacing in px

  // Celestial Stars
  var stars = [];
  var starCount = 65;

  // Mouse interaction state
  var mouse = {
    x: -2000,
    y: -2000,
    radius: 170,
    maxForce: 26,
    active: false
  };

  // Node Object Constructor
  function Node(x, y, col, row) {
    this.baseX = x;
    this.baseY = y;
    this.x = x;
    this.y = y;
    this.vx = 0;
    this.vy = 0;
    this.col = col;
    this.row = row;
    this.damping = 0.88;
    this.tension = 0.045;
  }

  Node.prototype.update = function (time) {
    if (prefersReducedMotion) return;

    // Organic micro-breathing motion
    var ambientX = Math.cos(time * 0.001 + this.row * 0.15) * 0.35;
    var ambientY = Math.sin(time * 0.0012 + this.col * 0.15) * 0.35;

    // Interactive cursor displacement
    if (mouse.active) {
      var dx = mouse.x - this.x;
      var dy = mouse.y - this.y;
      var dist = Math.hypot(dx, dy);

      if (dist < mouse.radius && dist > 0) {
        var force = (1 - dist / mouse.radius);
        var angle = Math.atan2(dy, dx);
        var push = force * mouse.maxForce;

        this.vx += Math.cos(angle) * push * 0.18;
        this.vy += Math.sin(angle) * push * 0.18;
      }
    }

    // Damped harmonic oscillator return
    var springX = (this.baseX + ambientX - this.x) * this.tension;
    var springY = (this.baseY + ambientY - this.y) * this.tension;

    this.vx = (this.vx + springX) * this.damping;
    this.vy = (this.vy + springY) * this.damping;

    this.x += this.vx;
    this.y += this.vy;
  };

  // Celestial Star Constructor
  function Star(w, h) {
    this.x = Math.random() * w;
    this.y = Math.random() * h;
    this.size = Math.random() * 1.5 + 0.5;
    this.baseAlpha = Math.random() * 0.5 + 0.2;
    this.twinkleSpeed = Math.random() * 0.003 + 0.001;
    this.twinkleOffset = Math.random() * Math.PI * 2;
  }

  function getBrandColor() {
    var computed = getComputedStyle(document.documentElement);
    var brand = computed.getPropertyValue('--brand').trim() || '#d9b77e';
    return brand;
  }

  function getIsLight() {
    return document.documentElement.getAttribute('data-theme') === 'light';
  }

  function initGrid() {
    nodes = [];
    cols = Math.ceil(width / spacing) + 1;
    rows = Math.ceil(height / spacing) + 1;

    for (var r = 0; r < rows; r++) {
      for (var c = 0; c < cols; c++) {
        var x = c * spacing;
        var y = r * spacing;
        nodes.push(new Node(x, y, c, r));
      }
    }

    stars = [];
    for (var s = 0; s < starCount; s++) {
      stars.push(new Star(width, height));
    }
  }

  function resize() {
    var rect = canvas.getBoundingClientRect();
    width = rect.width || window.innerWidth;
    height = rect.height || window.innerHeight;

    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    initGrid();
  }

  window.addEventListener('resize', debounce(resize, 150));

  function debounce(func, wait) {
    var timeout;
    return function () {
      clearTimeout(timeout);
      timeout = setTimeout(func, wait);
    };
  }

  function render(time) {
    ctx.clearRect(0, 0, width, height);

    var isLight = getIsLight();
    var brandColor = getBrandColor();

    // 1. Draw Celestial Twinkling Stars (Midnight nocturnal style)
    if (!isLight) {
      for (var s = 0; s < stars.length; s++) {
        var star = stars[s];
        var alpha = star.baseAlpha + Math.sin(time * star.twinkleSpeed + star.twinkleOffset) * 0.25;
        alpha = Math.max(0.05, Math.min(0.8, alpha));

        ctx.fillStyle = 'rgba(255, 255, 255, ' + alpha.toFixed(3) + ')';
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        ctx.fill();

        // 4-point sparkle for few brighter stars
        if (s % 9 === 0) {
          ctx.strokeStyle = brandColor;
          ctx.globalAlpha = alpha * 0.4;
          ctx.lineWidth = 0.5;
          ctx.beginPath();
          ctx.moveTo(star.x - 3, star.y);
          ctx.lineTo(star.x + 3, star.y);
          ctx.moveTo(star.x, star.y - 3);
          ctx.lineTo(star.x, star.y + 3);
          ctx.stroke();
          ctx.globalAlpha = 1.0;
        }
      }
    }

    // 2. Update Grid Lattice Nodes
    for (var i = 0; i < nodes.length; i++) {
      nodes[i].update(time);
    }

    // 3. Draw Grid Lines with Elastic Curvature
    var threadAlpha = isLight ? 0.05 : 0.04;
    ctx.lineWidth = 1;
    ctx.strokeStyle = isLight ? 'rgba(0, 0, 0, ' + threadAlpha + ')' : 'rgba(255, 255, 255, ' + threadAlpha + ')';

    // Horizontal threads
    for (var r = 0; r < rows; r++) {
      ctx.beginPath();
      var firstNode = nodes[r * cols];
      if (!firstNode) continue;
      ctx.moveTo(firstNode.x, firstNode.y);

      for (var c = 1; c < cols; c++) {
        var curr = nodes[r * cols + c];
        var prev = nodes[r * cols + c - 1];
        var midX = (prev.x + curr.x) / 2;
        var midY = (prev.y + curr.y) / 2;
        ctx.quadraticCurveTo(prev.x, prev.y, midX, midY);
      }
      ctx.stroke();
    }

    // Vertical threads
    for (var c = 0; c < cols; c++) {
      ctx.beginPath();
      var firstVNode = nodes[c];
      if (!firstVNode) continue;
      ctx.moveTo(firstVNode.x, firstVNode.y);

      for (var r = 1; r < rows; r++) {
        var currV = nodes[r * cols + c];
        var prevV = nodes[(r - 1) * cols + c];
        var midVX = (prevV.x + currV.x) / 2;
        var midVY = (prevV.y + currV.y) / 2;
        ctx.quadraticCurveTo(prevV.x, prevV.y, midVX, midVY);
      }
      ctx.stroke();
    }

    // 4. Highlight Nodes Near Mouse
    if (mouse.active) {
      for (var n = 0; n < nodes.length; n++) {
        var node = nodes[n];
        var d = Math.hypot(mouse.x - node.x, mouse.y - node.y);
        if (d < mouse.radius) {
          var dotAlpha = (1 - d / mouse.radius) * (isLight ? 0.4 : 0.6);
          ctx.fillStyle = brandColor;
          ctx.globalAlpha = dotAlpha;
          ctx.beginPath();
          ctx.arc(node.x, node.y, 2, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1.0;
    }

    animationId = requestAnimationFrame(render);
  }

  // Pointer event listeners
  window.addEventListener('mousemove', function (e) {
    var rect = canvas.getBoundingClientRect();
    mouse.x = e.clientX - rect.left;
    mouse.y = e.clientY - rect.top;
    mouse.active = true;
  });

  window.addEventListener('mouseleave', function () {
    mouse.active = false;
  });

  // Touch support for mobile devices
  window.addEventListener('touchmove', function (e) {
    if (e.touches.length > 0) {
      var rect = canvas.getBoundingClientRect();
      mouse.x = e.touches[0].clientX - rect.left;
      mouse.y = e.touches[0].clientY - rect.top;
      mouse.active = true;
    }
  }, { passive: true });

  window.addEventListener('touchend', function () {
    mouse.active = false;
  });

  // Initial trigger
  resize();
  animationId = requestAnimationFrame(render);
})();
