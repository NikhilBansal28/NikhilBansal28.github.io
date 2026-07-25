/* ==========================================================================
   Data visualisations. Hand rolled SVG and CSS, no chart library.

   Four views, each answering a question a client actually has:
     1. Checkpoint outcomes  ..  where do agents actually break?
     2. Rubric profile radar ..  what does structured feedback change?
     3. Harness funnel       ..  why is a raw pass count not a resolve rate?
     4. Long horizon curve   ..  what degrades over a 100 PR sequence?

   All four read from window.PORTFOLIO_DATA and render an empty state when the
   data is missing, so nothing ever shows a fabricated shape by accident.
   ========================================================================== */
(function () {
  'use strict';

  var DATA = window.PORTFOLIO_DATA || {};

  function $(s) { return document.querySelector(s); }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }

  function empty(mount, msg) {
    mount.innerHTML =
      '<div class="chart-empty">' +
        '<p class="chart-empty__msg">' + msg + '</p>' +
        '<p class="chart-empty__hint">Add the data in <code>assets/js/data.js</code> and this renders itself.</p>' +
      '</div>';
  }

  /* ======================================================================
     1. Checkpoint outcomes, stacked proportion bars
     ====================================================================== */
  function renderCheckpointOutcomes(sel) {
    var mount = $(sel);
    if (!mount) { return; }
    var rows = DATA.checkpointOutcomes;
    if (!rows || !rows.length) { return empty(mount, 'No checkpoint outcome data entered yet'); }

    // sort by failure rate so the worst checkpoint reads first
    var sorted = rows.slice().sort(function (a, b) {
      return (b.fail + b.flag * 0.5) - (a.fail + a.flag * 0.5);
    });

    var html = sorted.map(function (r, i) {
      var total = (r.pass || 0) + (r.flag || 0) + (r.fail || 0) || 1;
      var p = (r.pass / total) * 100;
      var f = (r.flag / total) * 100;
      var x = (r.fail / total) * 100;
      return '' +
        '<div class="ck" style="--i:' + i + '">' +
          '<span class="ck__label">' + esc(r.label) + '</span>' +
          '<span class="ck__track" role="img" aria-label="' + esc(r.label) + ': ' +
              Math.round(p) + ' percent pass, ' + Math.round(f) + ' percent flagged, ' +
              Math.round(x) + ' percent fail">' +
            '<span class="ck__seg ck__seg--pass" style="--w:' + p.toFixed(1) + '%"></span>' +
            '<span class="ck__seg ck__seg--flag" style="--w:' + f.toFixed(1) + '%"></span>' +
            '<span class="ck__seg ck__seg--fail" style="--w:' + x.toFixed(1) + '%"></span>' +
          '</span>' +
          '<span class="ck__num">' + Math.round(x + f) + '<i>% flagged</i></span>' +
        '</div>';
    }).join('');

    mount.innerHTML =
      '<div class="ck-legend">' +
        '<span class="ck-key ck-key--pass">Clean</span>' +
        '<span class="ck-key ck-key--flag">Flagged</span>' +
        '<span class="ck-key ck-key--fail">Failed</span>' +
      '</div>' +
      '<div class="cks">' + html + '</div>';
  }

  /* ======================================================================
     2. Rubric profile, radar
     ====================================================================== */
  function renderRadar(sel) {
    var mount = $(sel);
    if (!mount) { return; }
    var cfg = DATA.rubricProfile;
    if (!cfg || !cfg.dimensions || !cfg.series || !cfg.series.length) {
      return empty(mount, 'No rubric profile data entered yet');
    }

    var dims = cfg.dimensions;
    var n = dims.length;
    var max = cfg.max || 5;
    var size = 340;
    var c = size / 2;
    var r = 104;
    var levels = 4;

    function pt(i, value) {
      var ang = -Math.PI / 2 + (i * 2 * Math.PI) / n;
      var rad = (value / max) * r;
      return [c + Math.cos(ang) * rad, c + Math.sin(ang) * rad];
    }

    var svg = ['<svg viewBox="0 0 ' + size + ' ' + size + '" class="radar" role="img" aria-label="Rubric score profile across ' + n + ' dimensions, comparing first submission with scores after structured feedback">'];

    // rings
    for (var L = 1; L <= levels; L++) {
      var rr = (L / levels) * r;
      var ring = [];
      for (var i = 0; i < n; i++) {
        var ang = -Math.PI / 2 + (i * 2 * Math.PI) / n;
        ring.push((c + Math.cos(ang) * rr).toFixed(1) + ',' + (c + Math.sin(ang) * rr).toFixed(1));
      }
      svg.push('<polygon class="radar__ring" points="' + ring.join(' ') + '"/>');
    }

    // spokes + labels
    for (var k = 0; k < n; k++) {
      var a = -Math.PI / 2 + (k * 2 * Math.PI) / n;
      var ex = c + Math.cos(a) * r;
      var ey = c + Math.sin(a) * r;
      svg.push('<line class="radar__spoke" x1="' + c + '" y1="' + c + '" x2="' + ex.toFixed(1) + '" y2="' + ey.toFixed(1) + '"/>');

      var lx = c + Math.cos(a) * (r + 22);
      var ly = c + Math.sin(a) * (r + 22);
      var anchor = Math.cos(a) > 0.25 ? 'start' : (Math.cos(a) < -0.25 ? 'end' : 'middle');
      var words = String(dims[k]).split(' ');
      var line1 = words[0];
      var line2 = words.slice(1).join(' ');
      svg.push('<text class="radar__label" x="' + lx.toFixed(1) + '" y="' + ly.toFixed(1) + '" text-anchor="' + anchor + '">' +
                 '<tspan x="' + lx.toFixed(1) + '" dy="0">' + esc(line1) + '</tspan>' +
                 (line2 ? '<tspan x="' + lx.toFixed(1) + '" dy="10">' + esc(line2) + '</tspan>' : '') +
               '</text>');
    }

    // series
    cfg.series.forEach(function (s, si) {
      var pts = s.values.map(function (v, i) {
        var p = pt(i, v);
        return p[0].toFixed(1) + ',' + p[1].toFixed(1);
      });
      svg.push('<polygon class="radar__area radar__area--' + si + '" points="' + pts.join(' ') + '"/>');
      s.values.forEach(function (v, i) {
        var p = pt(i, v);
        svg.push('<circle class="radar__dot radar__dot--' + si + '" cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="2.6"/>');
      });
    });

    svg.push('</svg>');

    var legend = cfg.series.map(function (s, si) {
      var avg = s.values.reduce(function (a, b) { return a + b; }, 0) / s.values.length;
      return '<span class="radar-key radar-key--' + si + '">' + esc(s.label) +
             ' <i>avg ' + avg.toFixed(1) + ' / ' + max + '</i></span>';
    }).join('');

    mount.innerHTML = '<div class="radar-wrap">' + svg.join('') + '</div><div class="radar-legend">' + legend + '</div>';
  }

  /* ======================================================================
     3. Harness funnel
     ====================================================================== */
  function renderFunnel(sel) {
    var mount = $(sel);
    if (!mount) { return; }
    var steps = DATA.harnessFunnel;
    if (!steps || !steps.length) { return empty(mount, 'No harness funnel data entered yet'); }

    var top = Number(steps[0].value) || 1;

    var html = steps.map(function (s, i) {
      var pct = (Number(s.value) / top) * 100;
      var prev = i > 0 ? Number(steps[i - 1].value) : null;
      var lost = prev !== null ? prev - Number(s.value) : null;
      var lostPct = (prev && lost) ? ((lost / prev) * 100) : 0;
      return '' +
        '<div class="fn" style="--i:' + i + '">' +
          '<div class="fn__head">' +
            '<span class="fn__label">' + esc(s.label) + '</span>' +
            '<span class="fn__val">' + s.value +
              '<i>' + Math.round(pct) + '% of submitted</i></span>' +
          '</div>' +
          '<div class="fn__track"><span class="fn__fill" style="--w:' + pct.toFixed(1) + '%"></span></div>' +
          (lost !== null && lost > 0
            ? '<p class="fn__drop">&minus;' + lost + ' dropped here, ' + lostPct.toFixed(0) + '% of the previous stage</p>'
            : '') +
        '</div>';
    }).join('');

    var kept = ((Number(steps[steps.length - 1].value) / top) * 100).toFixed(0);
    mount.innerHTML =
      '<div class="fns">' + html + '</div>' +
      '<p class="fn__summary">A raw pass count would report the third stage. The defensible resolve rate is the last one, <b>' + kept + '%</b>.</p>';
  }

  /* ======================================================================
     4. Long horizon degradation curve
     ====================================================================== */
  function renderLongHorizon(sel) {
    var mount = $(sel);
    if (!mount) { return; }
    var cfg = DATA.longHorizon;
    if (!cfg || !cfg.points || cfg.points.length < 2) { return; }

    var pts = cfg.points;
    // padR leaves room for the final x tick, which is centred on the last point
    // and would otherwise be clipped by the viewBox edge.
    var W = 520, H = 196, padL = 34, padR = 30, padT = 20, padB = 28;
    var iw = W - padL - padR, ih = H - padT - padB;
    var maxPr = pts[pts.length - 1].pr;

    function x(pr) { return padL + (pr / maxPr) * iw; }
    function y(score) { return padT + (1 - score / 100) * ih; }

    var line = pts.map(function (p, i) {
      return (i ? 'L' : 'M') + x(p.pr).toFixed(1) + ' ' + y(p.score).toFixed(1);
    }).join(' ');

    var area = line + ' L' + x(maxPr).toFixed(1) + ' ' + (padT + ih).toFixed(1) +
                      ' L' + x(pts[0].pr).toFixed(1) + ' ' + (padT + ih).toFixed(1) + ' Z';

    var svg = ['<svg viewBox="0 0 ' + W + ' ' + H + '" class="lh" role="img" aria-label="Code quality score declining from ' +
               pts[0].score + ' at pull request 1 to ' + pts[pts.length - 1].score + ' at pull request ' + maxPr + '">'];

    // horizontal gridlines
    [0, 25, 50, 75, 100].forEach(function (v) {
      svg.push('<line class="lh__grid" x1="' + padL + '" y1="' + y(v).toFixed(1) + '" x2="' + (W - padR) + '" y2="' + y(v).toFixed(1) + '"/>');
      svg.push('<text class="lh__ytick" x="' + (padL - 7) + '" y="' + (y(v) + 3).toFixed(1) + '" text-anchor="end">' + v + '</text>');
    });

    // acceptance threshold
    if (cfg.threshold) {
      svg.push('<line class="lh__threshold" x1="' + padL + '" y1="' + y(cfg.threshold).toFixed(1) + '" x2="' + (W - padR) + '" y2="' + y(cfg.threshold).toFixed(1) + '"/>');
      svg.push('<text class="lh__tlabel" x="' + (padL + 4) + '" y="' + (y(cfg.threshold) - 6).toFixed(1) + '" text-anchor="start">acceptance bar ' + cfg.threshold + '</text>');
    }

    svg.push('<path class="lh__area" d="' + area + '"/>');
    svg.push('<path class="lh__line" d="' + line + '"/>');

    pts.forEach(function (p) {
      svg.push('<circle class="lh__dot" cx="' + x(p.pr).toFixed(1) + '" cy="' + y(p.score).toFixed(1) + '" r="2.4"/>');
    });

    // x ticks
    [pts[0].pr, Math.round(maxPr / 2), maxPr].forEach(function (pr) {
      svg.push('<text class="lh__xtick" x="' + x(pr).toFixed(1) + '" y="' + (H - 8) + '" text-anchor="middle">PR ' + pr + '</text>');
    });

    // where it crosses the threshold
    if (cfg.threshold) {
      for (var i = 1; i < pts.length; i++) {
        if (pts[i - 1].score >= cfg.threshold && pts[i].score < cfg.threshold) {
          var cx = x(pts[i].pr);
          svg.push('<line class="lh__cross" x1="' + cx.toFixed(1) + '" y1="' + padT + '" x2="' + cx.toFixed(1) + '" y2="' + (padT + ih).toFixed(1) + '"/>');
          break;
        }
      }
    }

    svg.push('</svg>');
    mount.innerHTML = svg.join('');
  }

  /* ---------------- Boot ---------------- */
  function boot() {
    renderCheckpointOutcomes('#chartCheckpoints');
    renderRadar('#chartRadar');
    renderFunnel('#chartFunnel');
    renderLongHorizon('#chartLongHorizon');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
