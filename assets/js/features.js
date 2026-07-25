/* ==========================================================================
   Advanced features: data bound counters, SVG charts, case filtering,
   command palette, and the animated trajectory replay.
   Everything degrades to a readable static state if data is missing.
   ========================================================================== */
(function () {
  'use strict';

  var DATA = window.PORTFOLIO_DATA || {};
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  function hasValue(v) { return v !== null && v !== undefined && v !== '' && !isNaN(v); }

  function fmt(n) {
    if (!hasValue(n)) { return null; }
    n = Number(n);
    if (n >= 1000) { return (n / 1000).toFixed(n % 1000 === 0 ? 0 : 1) + 'k'; }
    return String(n);
  }

  /* ---------------- Resolve dotted paths like "volume.patchesEvaluated" ---------------- */
  function resolve(path) {
    return path.split('.').reduce(function (acc, key) {
      return (acc && acc[key] !== undefined) ? acc[key] : null;
    }, DATA);
  }

  /* ---------------- Data bound numbers ---------------- */
  /* <span data-metric="volume.patchesEvaluated" data-suffix="+"></span> */
  function bindMetrics() {
    $$('[data-metric]').forEach(function (el) {
      var raw = resolve(el.getAttribute('data-metric'));
      var isPercent = el.hasAttribute('data-percent');
      var suffix = el.getAttribute('data-suffix') || '';

      if (!hasValue(raw)) {
        el.classList.add('tbd');
        el.textContent = 'add';
        el.setAttribute('title', 'Set ' + el.getAttribute('data-metric') + ' in assets/js/data.js');
        return;
      }

      var display = isPercent ? Math.round(Number(raw) * 100) : Number(raw);
      var renderSuffix = (isPercent ? '%' : '') + suffix;
      el.classList.add('counter');
      el.setAttribute('data-target', String(display));
      el.setAttribute('data-render-suffix', renderSuffix);
      // Render the real value straight away. The count up animation restarts from
      // zero when the element scrolls into view, so a viewer who never reaches the
      // section, or whose observer never fires, still sees the correct number.
      el.textContent = (display >= 1000 ? fmt(display) : display) + renderSuffix;
    });
  }

  /* ---------------- Count up on reveal ---------------- */
  function animateCounter(el) {
    var target = Number(el.getAttribute('data-target'));
    var suffix = el.getAttribute('data-render-suffix') || '';
    var large = target >= 1000;

    if (reduceMotion) {
      el.textContent = (large ? fmt(target) : target) + suffix;
      return;
    }

    var duration = 1100;
    var start = null;

    function tick(ts) {
      if (start === null) { start = ts; }
      var p = Math.min(1, (ts - start) / duration);
      var eased = 1 - Math.pow(1 - p, 3);
      var current = target * eased;
      el.textContent = (large ? fmt(Math.round(current)) : Math.round(current)) + suffix;
      if (p < 1) { window.requestAnimationFrame(tick); }
    }
    window.requestAnimationFrame(tick);
  }

  function initCounters() {
    var counters = $$('.counter[data-target]');
    if (!counters.length) { return; }

    if (!('IntersectionObserver' in window)) {
      counters.forEach(animateCounter);
      return;
    }
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });
    counters.forEach(function (c) { obs.observe(c); });
  }

  /* ---------------- Empty state helper ---------------- */
  function emptyState(msg, hint) {
    return '<div class="chart-empty">' +
             '<p class="chart-empty__msg">' + msg + '</p>' +
             '<p class="chart-empty__hint">' + hint + '</p>' +
           '</div>';
  }

  /* ---------------- Horizontal bar chart ---------------- */
  function renderBars(mountSel, series, opts) {
    var mount = $(mountSel);
    if (!mount) { return; }
    opts = opts || {};

    var withData = (series || []).filter(function (d) { return hasValue(d.value); });
    if (!withData.length) {
      mount.innerHTML = emptyState(
        opts.emptyMsg || 'No counts entered yet',
        'Add values in <code>assets/js/data.js</code> and this chart renders itself.'
      );
      return;
    }

    var max = Math.max.apply(null, withData.map(function (d) { return Number(d.value); }));
    var total = withData.reduce(function (a, d) { return a + Number(d.value); }, 0);

    var rows = (series || []).map(function (d, i) {
      var has = hasValue(d.value);
      var pct = has ? (Number(d.value) / max) * 100 : 0;
      var share = (has && total) ? Math.round((Number(d.value) / total) * 100) : null;
      return '' +
        '<div class="bar' + (has ? '' : ' bar--empty') + '" style="--i:' + i + '">' +
          '<span class="bar__label">' + d.label + '</span>' +
          '<span class="bar__track">' +
            '<span class="bar__fill" style="--w:' + pct.toFixed(1) + '%"></span>' +
          '</span>' +
          '<span class="bar__value">' +
            (has ? (fmt(d.value) + (opts.showShare && share !== null ? ' <i>' + share + '%</i>' : '')) : '<span class="tbd">add</span>') +
          '</span>' +
        '</div>';
    }).join('');

    mount.innerHTML = '<div class="bars">' + rows + '</div>';
  }

  /* ---------------- Language coverage ---------------- */
  function renderLanguages(mountSel) {
    var mount = $(mountSel);
    if (!mount || !DATA.languages) { return; }

    var covered = DATA.languages.filter(function (l) { return l.covered; }).length;
    var total = DATA.languages.length;

    var chips = DATA.languages.map(function (l, i) {
      return '<li class="lang' + (l.covered ? ' is-covered' : '') + '" style="--i:' + i + '">' +
               '<span class="lang__dot" aria-hidden="true"></span>' + l.label +
             '</li>';
    }).join('');

    mount.innerHTML =
      '<p class="cov__head"><b>' + covered + '</b> of ' + total + ' benchmark languages reviewed first hand</p>' +
      '<ul class="langs">' + chips + '</ul>';
  }

  /* ---------------- Pipeline involvement ---------------- */
  function renderPipeline(mountSel) {
    var mount = $(mountSel);
    if (!mount || !DATA.pipeline) { return; }

    var roleLabel = { lead: 'I lead this', contribute: 'I contribute', adjacent: 'Adjacent' };

    mount.innerHTML = DATA.pipeline.map(function (s, i) {
      return '' +
        '<article class="stage stage--' + s.role + '" style="--i:' + i + '" tabindex="0">' +
          '<header class="stage__head">' +
            '<span class="stage__id">' + s.id + '</span>' +
            '<span class="stage__role">' + (roleLabel[s.role] || s.role) + '</span>' +
          '</header>' +
          '<h4>' + s.name + '</h4>' +
          '<p class="stage__what">' + s.what + '</p>' +
          '<p class="stage__mine"><span>My part</span>' + s.mine + '</p>' +
        '</article>' +
        (i < DATA.pipeline.length - 1 ? '<span class="stage__arrow" aria-hidden="true"></span>' : '');
    }).join('');
  }

  /* ---------------- Animated trajectory replay ---------------- */
  function initReplay() {
    var mount = $('#replay');
    if (!mount || !DATA.replay) { return; }

    var steps = DATA.replay;
    var body = document.createElement('div');
    body.className = 'term__body';
    mount.appendChild(body);

    var verdictText = { pass: 'pass', flag: 'flag', fail: 'fail' };

    function lineHTML(step, revealed) {
      var v = step.verdict
        ? '<span class="term__verdict term__verdict--' + step.verdict + '">' + verdictText[step.verdict] + '</span>'
        : '';
      return '' +
        '<div class="term__line' + (revealed ? ' is-in' : '') + '">' +
          '<p class="term__cmd"><span class="term__prompt">eval$</span> ' + step.cmd + '</p>' +
          '<p class="term__out">' + step.out + ' ' + v + '</p>' +
        '</div>';
    }

    // Render every line up front so the terminal reserves its full height
    // immediately, then reveal them one at a time. Appending as the animation
    // ran made the block grow and pushed all following sections down the page.
    function paint(revealed) {
      body.innerHTML =
        steps.map(function (s) { return lineHTML(s, revealed); }).join('') +
        '<div class="term__done' + (revealed ? ' is-in' : '') + '">3 failure classes filed, feedback emitted</div>';
    }

    if (reduceMotion) { paint(true); return; }

    paint(false);

    var lines = null;
    var idx = 0;
    var timer = null;
    var started = false;

    function revealNext() {
      if (!lines) { return; }
      if (idx >= lines.length) { return; }
      lines[idx].classList.add('is-in');
      idx++;
      timer = setTimeout(revealNext, 760);
    }

    function start() {
      if (started) { return; }
      started = true;
      lines = body.querySelectorAll('.term__line, .term__done');
      revealNext();
    }

    if ('IntersectionObserver' in window) {
      var obs = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) { if (e.isIntersecting) { start(); obs.disconnect(); } });
      }, { threshold: 0.25 });
      obs.observe(mount);
    } else {
      start();
    }

    var replayBtn = $('#replayAgain');
    if (replayBtn) {
      replayBtn.addEventListener('click', function () {
        clearTimeout(timer);
        paint(false);           // height stays reserved, only visibility resets
        lines = body.querySelectorAll('.term__line, .term__done');
        idx = 0;
        started = true;
        revealNext();
      });
    }
  }

  /* ---------------- Case study filter ---------------- */
  function initFilter() {
    var bar = $('#caseFilter');
    if (!bar) { return; }

    var buttons = $$('button', bar);
    var items = $$('[data-caps]');
    var countEl = $('#caseCount');

    function apply(tag) {
      var shown = 0;
      items.forEach(function (item) {
        var caps = (item.getAttribute('data-caps') || '').split(/\s+/);
        var match = tag === 'all' || caps.indexOf(tag) !== -1;
        item.classList.toggle('is-filtered-out', !match);
        if (match) { shown++; }
      });
      if (countEl) {
        countEl.textContent = shown === items.length
          ? items.length + ' programs'
          : shown + ' of ' + items.length + ' programs';
      }
    }

    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        buttons.forEach(function (b) {
          b.classList.toggle('is-active', b === btn);
          b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
        });
        apply(btn.getAttribute('data-filter'));
      });
    });

    apply('all');
  }

  /* ---------------- Command palette ---------------- */
  function initPalette() {
    var palette = $('#palette');
    if (!palette) { return; }

    var input = $('#paletteInput');
    var list = $('#paletteList');
    var opener = $('#paletteOpen');

    var targets = $$('main section[id]').map(function (s) {
      var h = s.querySelector('.section__title, .contact__title');
      var k = s.querySelector('.section__kicker');
      return {
        id: s.id,
        title: h ? h.textContent.trim() : s.id,
        kicker: k ? k.textContent.trim().replace(/^\d+\s*\/\s*/, '') : ''
      };
    });

    targets.push({ id: '__resume', title: 'Download the one page resume', kicker: 'File' });
    targets.push({ id: '__email', title: 'Copy email address', kicker: 'Contact' });
    targets.push({ id: '__theme', title: 'Toggle light and dark theme', kicker: 'View' });

    var active = 0;
    var filtered = targets.slice();

    function render() {
      list.innerHTML = filtered.map(function (t, i) {
        return '<li role="option" aria-selected="' + (i === active) + '" class="' + (i === active ? 'is-active' : '') + '" data-id="' + t.id + '">' +
                 '<span class="pal__title">' + t.title + '</span>' +
                 (t.kicker ? '<span class="pal__kicker">' + t.kicker + '</span>' : '') +
               '</li>';
      }).join('') || '<li class="pal__none">No matches</li>';
    }

    function open() {
      palette.classList.add('is-open');
      palette.setAttribute('aria-hidden', 'false');
      input.value = '';
      filtered = targets.slice();
      active = 0;
      render();
      setTimeout(function () { input.focus(); }, 30);
    }

    function close() {
      palette.classList.remove('is-open');
      palette.setAttribute('aria-hidden', 'true');
    }

    function go(id) {
      close();
      if (id === '__resume') { window.open('Nikhil_Bansal_Resume.pdf', '_blank', 'noopener'); return; }
      if (id === '__email') { var c = $('#copyEmail'); if (c) { c.click(); } return; }
      if (id === '__theme') { var t = $('#themeToggle'); if (t) { t.click(); } return; }
      var el = document.getElementById(id);
      if (el) { el.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' }); }
    }

    document.addEventListener('keydown', function (e) {
      var isK = e.key === 'k' || e.key === 'K';
      if ((e.metaKey || e.ctrlKey) && isK) {
        e.preventDefault();
        palette.classList.contains('is-open') ? close() : open();
        return;
      }
      if (!palette.classList.contains('is-open')) { return; }

      if (e.key === 'Escape') { close(); }
      else if (e.key === 'ArrowDown') { e.preventDefault(); active = Math.min(filtered.length - 1, active + 1); render(); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); active = Math.max(0, active - 1); render(); }
      else if (e.key === 'Enter' && filtered[active]) { e.preventDefault(); go(filtered[active].id); }
    });

    if (opener) { opener.addEventListener('click', open); }

    input.addEventListener('input', function () {
      var q = input.value.toLowerCase().trim();
      filtered = !q ? targets.slice() : targets.filter(function (t) {
        return (t.title + ' ' + t.kicker + ' ' + t.id).toLowerCase().indexOf(q) !== -1;
      });
      active = 0;
      render();
    });

    list.addEventListener('click', function (e) {
      var li = e.target.closest('li[data-id]');
      if (li) { go(li.getAttribute('data-id')); }
    });

    palette.addEventListener('click', function (e) {
      if (e.target === palette) { close(); }
    });
  }

  /* ---------------- Boot ---------------- */
  function boot() {
    bindMetrics();
    initCounters();
    renderBars('#chartByProgram', DATA.byProgram, { emptyMsg: 'No per program volume entered yet' });
    renderBars('#chartFailureMix', DATA.failureMix, { showShare: true, emptyMsg: 'No failure distribution entered yet' });
    renderLanguages('#coverageLanguages');
    renderPipeline('#pipelineStages');
    initReplay();
    initFilter();
    initPalette();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
