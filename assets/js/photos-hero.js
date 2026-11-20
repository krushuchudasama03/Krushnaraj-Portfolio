/**
 * Photos 3D Hero — curved screenshot & portrait cylinder reel.
 *
 * One row of Krushnaraj's portraits and legacy photographs streams right-to-left
 * around the inside of a 3D cylinder. Each tile is segmented into 16 vertical slices
 * so the images physically bend through 3D space with perspective.
 */
(function () {
  'use strict';

  var host = document.querySelector('[data-photos-hero]');
  if (!host) return;

  var band = host.querySelector('[data-photos-band]');
  if (!band) return;

  var images = [];
  try {
    images = JSON.parse(band.getAttribute('data-images') || '[]');
  } catch (e) {
    images = [];
  }
  if (!images.length) return;

  var SLICES = 16;
  var CAMERA = 1.6;
  var MAX_WIDTH = 48;

  var TILE_HEIGHT = 28;
  var ASPECT = 4 / 3; // portrait/photo aspect ratio
  var GAP = 8;
  var AXIS = 68;
  var AXIS_MOBILE = 78;
  var CURVE = 78;
  var FADE = 12;
  var SPEED = 6; // seconds per tile

  var bend = (Math.min(85, Math.max(5, CURVE)) * Math.PI) / 180;

  function arc(b) {
    return (CAMERA - 1 + Math.cos(b)) / (2 * CAMERA * Math.sin(b));
  }

  var RADIUS = +((100 * arc(bend)).toFixed(3)) + 'cqw';

  function measure(width, height) {
    var h = Math.min(
      (TILE_HEIGHT / 100) * height,
      ((MAX_WIDTH / 100) * width) / ASPECT
    );
    var radius = width * arc(bend);
    if (!(h > 0) || !(radius > 0)) {
      return { columns: 2, sweep: 0, unit: 0, limit: 0 };
    }
    var deg = function (rad) {
      return (rad * 180) / Math.PI;
    };
    var unit = deg(h / radius);
    var pitch = (ASPECT + GAP / 100) * unit;

    var halfWidth = (ASPECT * h) / 2;
    var maxDepth = 0.85 * CAMERA * radius;
    var edge = deg(bend) + (ASPECT * unit) / 2;
    var limit = edge;
    for (var th = 0; th <= edge; th += 0.5) {
      var rad = (th * Math.PI) / 180;
      var depth = radius * (1 - Math.cos(rad)) + halfWidth * Math.sin(rad);
      if (depth > maxDepth) {
        limit = th;
        break;
      }
    }

    var columns = Math.min(40, Math.max(2, Math.ceil((2 * limit) / pitch)));
    var round = function (n) {
      return +n.toFixed(4);
    };
    var sweep = round((columns * pitch) / 2);
    return {
      columns: columns,
      sweep: sweep,
      unit: round(unit),
      limit: round(Math.min(sweep, limit))
    };
  }

  var layout = null;
  var shown = {};

  var styleEl = document.createElement('style');
  styleEl.setAttribute('data-photo-style', '');
  host.appendChild(styleEl);

  function u(n) {
    return (
      'calc(' +
      +n.toFixed(4) +
      ' * min(' +
      TILE_HEIGHT +
      'cqh, ' +
      +(MAX_WIDTH / ASPECT).toFixed(4) +
      'cqw))'
    );
  }

  function turn(deg) {
    return (
      'translateZ(' +
      RADIUS +
      ') rotateY(' +
      +deg.toFixed(4) +
      'deg) translateZ(-' +
      RADIUS +
      ')'
    );
  }

  function render(axis) {
    var columns = layout.columns;
    var sweep = layout.sweep;
    var unit = layout.unit;
    var limit = layout.limit;
    var duration = columns * SPEED;

    var hide = +(((sweep - limit) / (2 * sweep || 1)) * 100).toFixed(4);
    var css =
      '@keyframes photo-orbit{' +
      'from{transform:' + turn(-sweep) + '}' +
      'to{transform:' + turn(sweep) + '}' +
      '0%,' + hide + '%,' + (100 - hide) + '%,100%{visibility:hidden}' +
      (hide + 0.001) + '%,' + (100 - hide - 0.001) + '%{visibility:visible}}';
    styleEl.textContent = css;

    band.textContent = '';
    shown = {};

    var share = ASPECT / SLICES;

    for (var t = 0; t < columns; t++) {
      var first = columns - 1 - t;
      var startIndex = (shown[t] !== undefined ? shown[t] : first) % images.length;

      var tile = document.createElement('div');
      tile.className = 'ph-tile photo-tile';
      tile.style.left = 'calc(50% - ' + u(ASPECT / 2) + ')';
      tile.style.top = 'calc(' + axis + '% - ' + u(0.5) + ')';
      tile.style.width = u(ASPECT);
      tile.style.height = u(1);
      tile.style.animation =
        'photo-orbit ' + duration + 's linear ' + -t * SPEED + 's infinite';

      var imgs = [];
      for (var k = 0; k < SLICES; k++) {
        var slice = document.createElement('div');
        slice.className =
          'ph-slice' +
          (k === 0 ? ' ph-slice-first' : '') +
          (k === SLICES - 1 ? ' ph-slice-last' : '');
        slice.style.left = u((ASPECT - share) / 2);
        slice.style.width =
          k === SLICES - 1 ? u(share) : 'calc(' + u(share) + ' + 1px)';
        slice.style.height = u(1);
        slice.style.transform = turn((ASPECT / 2 - (k + 0.5) * share) * unit);

        var img = document.createElement('img');
        img.src = images[startIndex].src || images[startIndex];
        img.alt = images[startIndex].alt || '';
        img.decoding = 'sync';
        img.draggable = false;
        img.className = 'ph-slice-img';
        img.style.left = u(-k * share);
        img.style.width = u(ASPECT);
        img.style.height = u(1);

        slice.appendChild(img);
        tile.appendChild(slice);
        imgs.push(img);
      }

      bindCycle(tile, t, first, columns, duration, imgs);
      band.appendChild(tile);
      shown[t] = startIndex;
    }
  }

  function bindCycle(tile, t, first, columns, duration, imgs) {
    tile.addEventListener('animationiteration', function (e) {
      var lap = Math.round((e.elapsedTime || 0) / duration);
      var next = (lap * columns + first) % images.length;
      if (shown[t] === next) return;
      shown[t] = next;
      var newSrc = images[next].src || images[next];
      for (var i = 0; i < imgs.length; i++) imgs[i].src = newSrc;
    });
  }

  function update() {
    var rect = host.getBoundingClientRect();
    var axis = rect.width < 768 ? AXIS_MOBILE : AXIS;
    band.style.perspectiveOrigin = '50% ' + axis + '%';
    var next = measure(rect.width, rect.height);
    if (
      layout &&
      layout.columns === next.columns &&
      layout.sweep === next.sweep &&
      layout.unit === next.unit
    ) {
      return;
    }
    layout = next;
    render(axis);
    band.classList.add('is-ready');
  }

  band.style.perspective = +(100 * arc(bend) * CAMERA).toFixed(3) + 'cqw';
  var mask =
    'linear-gradient(90deg, transparent, #000 ' +
    FADE +
    '%, #000 ' +
    (100 - FADE) +
    '%, transparent)';
  band.style.maskImage = mask;
  band.style.WebkitMaskImage = mask;

  images.forEach(function (item) {
    var src = item.src || item;
    new Image().src = src;
  });

  if (window.ResizeObserver) {
    var scheduled = false;
    new ResizeObserver(function () {
      if (scheduled) return;
      scheduled = true;
      requestAnimationFrame(function () {
        scheduled = false;
        update();
      });
    }).observe(host);
  } else {
    window.addEventListener('resize', update);
  }

  if (window.IntersectionObserver) {
    new IntersectionObserver(function (entries) {
      band.classList.toggle('is-paused', !entries[0].isIntersecting);
    }, { rootMargin: '120px' }).observe(host);
  }

  update();
})();
