/* ==========================================================================
   Hero background: a neural signal field.
   Nodes drift, nearby nodes link, and pulses travel along links the way a
   forward pass or a reward signal propagates through a network.

   Constraints respected:
   - no libraries, no external assets
   - node count scales to viewport area, capped
   - pauses when the tab is hidden or the hero scrolls out of view
   - prefers-reduced-motion draws a single static frame and stops
   - colours read from the CSS custom properties, so it follows the theme
   ========================================================================== */
(function () {
  'use strict';

  var canvas = document.getElementById('heroCanvas');
  if (!canvas || !canvas.getContext) { return; }

  var ctx = canvas.getContext('2d');
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var nodes = [];
  var pulses = [];
  var w = 0, h = 0, dpr = 1;
  var raf = null;
  var running = false;
  var pointer = { x: -9999, y: -9999, active: false };

  var LINK_DIST = 132;
  var POINTER_DIST = 170;

  var palette = { node: '94,234,212', link: '94,234,212', pulse: '129,140,248' };

  /* ---------------- Theme colours ---------------- */
  function parseColor(str) {
    str = (str || '').trim();
    var m = str.match(/^#([0-9a-f]{6})$/i);
    if (m) {
      var n = parseInt(m[1], 16);
      return [(n >> 16) & 255, (n >> 8) & 255, n & 255].join(',');
    }
    m = str.match(/rgba?\(([^)]+)\)/);
    if (m) {
      var parts = m[1].split(',').slice(0, 3).map(function (p) { return Math.round(parseFloat(p)); });
      if (parts.length === 3 && parts.every(function (p) { return !isNaN(p); })) { return parts.join(','); }
    }
    return null;
  }

  function readPalette() {
    var cs = getComputedStyle(document.documentElement);
    // prefer the dedicated viz tokens, fall back to the UI accents
    var node = parseColor(cs.getPropertyValue('--viz-node')) ||
               parseColor(cs.getPropertyValue('--accent'));
    var pulse = parseColor(cs.getPropertyValue('--viz-pulse')) ||
                parseColor(cs.getPropertyValue('--accent-2'));
    if (node) { palette.node = node; palette.link = node; }
    if (pulse) { palette.pulse = pulse; }
  }

  function isLight() { return document.documentElement.getAttribute('data-theme') === 'light'; }

  /* ---------------- Sizing ---------------- */
  function resize() {
    var rect = canvas.getBoundingClientRect();
    dpr = Math.min(2, window.devicePixelRatio || 1);
    w = Math.max(1, Math.round(rect.width));
    h = Math.max(1, Math.round(rect.height));
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    seed();
  }

  function seed() {
    var target = Math.min(64, Math.max(16, Math.round((w * h) / 19000)));
    nodes = [];
    for (var i = 0; i < target; i++) {
      nodes.push({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.22,
        vy: (Math.random() - 0.5) * 0.22,
        r: 1.1 + Math.random() * 1.7,
        // a slow individual breathing offset so nodes do not pulse in lockstep
        phase: Math.random() * Math.PI * 2
      });
    }
    pulses = [];
  }

  /* ---------------- Pulses along links ---------------- */
  function spawnPulse() {
    if (nodes.length < 2 || pulses.length > 5) { return; }
    var a = Math.floor(Math.random() * nodes.length);
    var candidates = [];
    for (var b = 0; b < nodes.length; b++) {
      if (b === a) { continue; }
      var dx = nodes[a].x - nodes[b].x;
      var dy = nodes[a].y - nodes[b].y;
      if (dx * dx + dy * dy < LINK_DIST * LINK_DIST) { candidates.push(b); }
    }
    if (!candidates.length) { return; }
    pulses.push({
      from: a,
      to: candidates[Math.floor(Math.random() * candidates.length)],
      t: 0,
      speed: 0.011 + Math.random() * 0.014
    });
  }

  /* ---------------- Frame ---------------- */
  var tick = 0;

  function draw() {
    ctx.clearRect(0, 0, w, h);
    var light = isLight();
    var linkBase = light ? 0.2 : 0.26;
    var nodeBase = light ? 0.5 : 0.62;

    tick++;

    // move
    for (var i = 0; i < nodes.length; i++) {
      var n = nodes[i];
      n.x += n.vx;
      n.y += n.vy;
      if (n.x < -20) { n.x = w + 20; } else if (n.x > w + 20) { n.x = -20; }
      if (n.y < -20) { n.y = h + 20; } else if (n.y > h + 20) { n.y = -20; }
    }

    // links
    for (var a = 0; a < nodes.length; a++) {
      for (var b = a + 1; b < nodes.length; b++) {
        var dx = nodes[a].x - nodes[b].x;
        var dy = nodes[a].y - nodes[b].y;
        var d2 = dx * dx + dy * dy;
        if (d2 > LINK_DIST * LINK_DIST) { continue; }
        var d = Math.sqrt(d2);
        var alpha = (1 - d / LINK_DIST) * linkBase;
        ctx.strokeStyle = 'rgba(' + palette.link + ',' + alpha.toFixed(3) + ')';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(nodes[a].x, nodes[a].y);
        ctx.lineTo(nodes[b].x, nodes[b].y);
        ctx.stroke();
      }
    }

    // pointer halo links
    if (pointer.active) {
      for (var p = 0; p < nodes.length; p++) {
        var pdx = nodes[p].x - pointer.x;
        var pdy = nodes[p].y - pointer.y;
        var pd = Math.sqrt(pdx * pdx + pdy * pdy);
        if (pd > POINTER_DIST) { continue; }
        var pa = (1 - pd / POINTER_DIST) * (light ? 0.3 : 0.42);
        ctx.strokeStyle = 'rgba(' + palette.pulse + ',' + pa.toFixed(3) + ')';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(nodes[p].x, nodes[p].y);
        ctx.lineTo(pointer.x, pointer.y);
        ctx.stroke();
        // ease the node toward the pointer very slightly
        nodes[p].x -= pdx * 0.0016;
        nodes[p].y -= pdy * 0.0016;
      }
    }

    // nodes
    for (var k = 0; k < nodes.length; k++) {
      var nd = nodes[k];
      var breathe = 0.72 + 0.28 * Math.sin(tick * 0.018 + nd.phase);
      ctx.fillStyle = 'rgba(' + palette.node + ',' + (nodeBase * breathe).toFixed(3) + ')';
      ctx.beginPath();
      ctx.arc(nd.x, nd.y, nd.r * breathe, 0, Math.PI * 2);
      ctx.fill();
    }

    // pulses
    for (var q = pulses.length - 1; q >= 0; q--) {
      var pu = pulses[q];
      var from = nodes[pu.from];
      var to = nodes[pu.to];
      if (!from || !to) { pulses.splice(q, 1); continue; }
      pu.t += pu.speed;
      if (pu.t >= 1) { pulses.splice(q, 1); continue; }
      var px = from.x + (to.x - from.x) * pu.t;
      var py = from.y + (to.y - from.y) * pu.t;
      var fade = Math.sin(pu.t * Math.PI);

      var grad = ctx.createRadialGradient(px, py, 0, px, py, 9);
      grad.addColorStop(0, 'rgba(' + palette.pulse + ',' + (0.85 * fade).toFixed(3) + ')');
      grad.addColorStop(1, 'rgba(' + palette.pulse + ',0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(px, py, 9, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = 'rgba(255,255,255,' + (0.7 * fade).toFixed(3) + ')';
      ctx.beginPath();
      ctx.arc(px, py, 1.5, 0, Math.PI * 2);
      ctx.fill();
    }

    if (tick % 46 === 0) { spawnPulse(); }
  }

  function loop() {
    draw();
    raf = window.requestAnimationFrame(loop);
  }

  function start() {
    if (running || reduceMotion) { return; }
    running = true;
    loop();
  }

  function stop() {
    running = false;
    if (raf) { window.cancelAnimationFrame(raf); raf = null; }
  }

  /* ---------------- Wiring ---------------- */
  readPalette();
  resize();

  if (reduceMotion) {
    draw();  // one static frame, no animation
  } else {
    start();
  }

  var resizeTimer = null;
  window.addEventListener('resize', function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () {
      resize();
      if (reduceMotion) { draw(); }
    }, 180);
  });

  document.addEventListener('visibilitychange', function () {
    if (document.hidden) { stop(); } else { start(); }
  });

  // pause once the hero has scrolled away
  var hero = canvas.closest('.hero');
  if (hero && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { e.isIntersecting ? start() : stop(); });
    }, { threshold: 0 }).observe(hero);
  }

  // follow theme changes
  if (window.MutationObserver) {
    new MutationObserver(function () {
      readPalette();
      if (reduceMotion) { draw(); }
    }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  }

  if (hero && window.matchMedia('(hover: hover)').matches) {
    hero.addEventListener('mousemove', function (e) {
      var rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
    });
    hero.addEventListener('mouseleave', function () { pointer.active = false; });
  }

  /* ---------------- Rotating focus line ---------------- */
  var rotator = document.getElementById('rotator');
  if (rotator) {
    var phrases = [
      'Terminal-Bench 3.0 task authoring',
      'long horizon agent evaluation',
      'benchmark harness validation',
      'rubric design and calibration',
      'RLHF preference data quality'
    ];
    var ri = 0;

    if (!reduceMotion) {
      setInterval(function () {
        ri = (ri + 1) % phrases.length;
        rotator.classList.add('is-swapping');
        setTimeout(function () {
          rotator.textContent = phrases[ri];
          rotator.classList.remove('is-swapping');
        }, 260);
      }, 3200);
    }
  }
})();
