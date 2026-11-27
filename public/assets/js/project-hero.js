/**
 * Project Hero — curved 3D screenshot band.
 *
 * Vanilla port of the "tilted grid hero" component. One row of project
 * screenshots streams right-to-left around the inside of a cylinder: the
 * centre faces you flat, the ends bend toward you, and the ends fade into
 * the page. A CSS box cannot bend, so each tile is cut into vertical
 * slices (flat facets of the cylinder). The strips stay put inside their
 * tile and the tile itself rotates about the cylinder axis, carrying them
 * with it. Only the compositor moves; the fade is a static mask.
 */
(function () {
  'use strict';

  var host = document.querySelector('[data-project-hero]');
  if (!host) return;

  var band = host.querySelector('[data-project-band]');
  if (!band) return;

  var images = [];
  try {
    images = JSON.parse(band.getAttribute('data-images') || '[]');
  } catch (e) {
    images = [];
  }
  if (!images.length) return;

  // Strips per tile. Each is a few degrees of arc, too little to read as a
  // facet; fewer starts to show corners along the top and bottom edges.
  var SLICES = 16;
  // Camera distance from the screen, as a multiple of the cylinder radius.
  var CAMERA = 1.6;
  // A tile is never wider than this share of the hero, so a phone still
  // shows its neighbours instead of one tile edge to edge.
  var MAX_WIDTH = 45;

  var TILE_HEIGHT = 24; // tile height, % of hero height
  var ASPECT = 16 / 9;
  var GAP = 6;
  var AXIS = 72;
  var AXIS_MOBILE = 82;
  var CURVE = 80;
  var FADE = 12;
  var SPEED = 5.5; // seconds per tile

  var bend = (Math.min(85, Math.max(5, CURVE)) * Math.PI) / 180;

  /**
   * Cylinder radius, as a share of the hero's width, that puts the frame's
   * edge `bend` radians round the arc as seen through the camera:
   * r·sinθ · CAMERA / (CAMERA − 1 + cosθ) = width / 2, solved for r.
   */
  function arc(b) {
    return (CAMERA - 1 + Math.cos(b)) / (2 * CAMERA * Math.sin(b));
  }

  var RADIUS = +((100 * arc(bend)).toFixed(3)) + 'cqw';

  /**
   * Lays the loop on the cylinder. Angles come back in degrees: `unit` is
   * the arc one tile-height spans, `limit` how far round a tile's centre
   * can go before the whole tile is off-screen, and `sweep` how far round
   * the loop's ends sit.
   */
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

    // Never let a visible tile reach the camera plane: past it the projection
    // explodes into enormous layers. Walk out from the centre and stop before
    // a tile's leading edge would get too deep.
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

    // Capped so a hero squeezed to a sliver can't mount thousands of tiles.
    var columns = Math.min(60, Math.max(2, Math.ceil((2 * limit) / pitch)));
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
  styleEl.setAttribute('data-ph-style', '');
  host.appendChild(styleEl);

  // Every length is a multiple of the tile's height, which follows the
  // hero's height until MAX_WIDTH caps it on narrow screens.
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

  // Out to the axis, round it, back in: a box sits on the cylinder at the
  // angle rotateY gives it.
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

    // Beyond `limit` a tile is wholly off-screen, so it is hidden there.
    var hide = +(((sweep - limit) / (2 * sweep || 1)) * 100).toFixed(4);
    var css =
      '@keyframes ph-orbit{' +
      'from{transform:' + turn(-sweep) + '}' +
      'to{transform:' + turn(sweep) + '}' +
      '0%,' + hide + '%,' + (100 - hide) + '%,100%{visibility:hidden}' +
      (hide + 0.001) + '%,' + (100 - hide - 0.001) + '%{visibility:visible}}';
    styleEl.textContent = css;

    band.textContent = '';
    shown = {};

    var share = ASPECT / SLICES;

    for (var t = 0; t < columns; t++) {
      // Tile `columns - 1` starts nearest the exit and tile 0 furthest
      // back, so this numbers tiles in the order they come on.
      var first = columns - 1 - t;
      var startIndex = (shown[t] !== undefined ? shown[t] : first) % images.length;

      var tile = document.createElement('div');
      tile.className = 'ph-tile';
      tile.style.left = 'calc(50% - ' + u(ASPECT / 2) + ')';
      tile.style.top = 'calc(' + axis + '% - ' + u(0.5) + ')';
      tile.style.width = u(ASPECT);
      tile.style.height = u(1);
      tile.style.animation =
        'ph-orbit ' + duration + 's linear ' + -t * SPEED + 's infinite';

      var imgs = [];
      for (var k = 0; k < SLICES; k++) {
        var slice = document.createElement('div');
        slice.className =
          'ph-slice' +
          (k === 0 ? ' ph-slice-first' : '') +
          (k === SLICES - 1 ? ' ph-slice-last' : '');
        // Every strip starts at the tile's centre and is turned round the
        // axis to its own place on the arc.
        slice.style.left = u((ASPECT - share) / 2);
        // A pixel wider than its share, so neighbouring facets overlap and
        // no hairline opens between them. The last has no neighbour to cover.
        slice.style.width =
          k === SLICES - 1 ? u(share) : 'calc(' + u(share) + ' + 1px)';
        slice.style.height = u(1);
        slice.style.transform = turn((ASPECT / 2 - (k + 0.5) * share) * unit);

        var img = document.createElement('img');
        img.src = images[startIndex];
        img.alt = '';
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

  // A tile takes its next image each time it wraps, out of sight.
  function bindCycle(tile, t, first, columns, duration, imgs) {
    tile.addEventListener('animationiteration', function (e) {
      var lap = Math.round((e.elapsedTime || 0) / duration);
      var next = (lap * columns + first) % images.length;
      if (shown[t] === next) return;
      shown[t] = next;
      for (var i = 0; i < imgs.length; i++) imgs[i].src = images[next];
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

  // Perspective, mask and vanishing point come from the geometry above.
  band.style.perspective = +(100 * arc(bend) * CAMERA).toFixed(3) + 'cqw';
  var mask =
    'linear-gradient(90deg, transparent, #000 ' +
    FADE +
    '%, #000 ' +
    (100 - FADE) +
    '%, transparent)';
  band.style.maskImage = mask;
  band.style.WebkitMaskImage = mask;

  // Fetch every image up front. A tile picks up its next one just before
  // it comes back into view, too late to start loading it then.
  images.forEach(function (src) {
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

  // Pause the loop while the hero is off-screen.
  if (window.IntersectionObserver) {
    new IntersectionObserver(function (entries) {
      band.classList.toggle('is-paused', !entries[0].isIntersecting);
    }, { rootMargin: '120px' }).observe(host);
  }

  update();
})();
