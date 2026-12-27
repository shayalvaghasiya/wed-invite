/* ═══════════════════════════════════════════════════════════════
   SAHIL ♥ BHUMI — "GARDEN OF GODS" WEDDING INVITATION
   Vanilla JS: preloader, generated mandalas & marigold toran,
   scroll reveals, countdown, ICS calendar, RSVP, petals,
   parallax, and the SectionFX engine (per-event backgrounds).
   ═══════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  /* JS is alive — switch off the no-JS fallback (hero visibility, etc.) */
  document.documentElement.classList.remove('no-js');

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ── tiny helpers ─────────────────────────────────────────── */
  const rand = (a, b) => a + Math.random() * (b - a);
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const pad2 = (n) => String(n).padStart(2, '0');

  /* ══════════════════════════════════════════════════════════════
     MANDALA GENERATOR — builds an SVG mandala inside a host element
     ══════════════════════════════════════════════════════════════ */
  function buildMandala(host, opts) {
    if (!host) return;
    opts = opts || {};
    const petals = opts.petals || 24;
    const NS = 'http://www.w3.org/2000/svg';
    host.innerHTML = '';

    const svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', '0 0 400 400');
    svg.setAttribute('class', 'mandala');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    svg.style.width = '100%';
    svg.style.height = '100%';
    svg.style.display = 'block';
    svg.style.overflow = 'visible';
    svg.style.transformOrigin = '50% 50%';
    svg.style.animation = 'spin ' + (opts.spin || 140) + 's linear infinite';

    const g = document.createElementNS(NS, 'g');
    g.setAttribute('fill', 'none');
    g.setAttribute('stroke', 'currentColor');
    g.setAttribute('stroke-width', '1');
    svg.appendChild(g);

    function add(tag, attrs, parent) {
      const el = document.createElementNS(NS, tag);
      for (const k in attrs) el.setAttribute(k, attrs[k]);
      (parent || g).appendChild(el);
      return el;
    }
    function petalGroup(angle) {
      const pg = document.createElementNS(NS, 'g');
      pg.setAttribute('transform', 'rotate(' + angle + ' 200 200)');
      g.appendChild(pg);
      return pg;
    }

    // rings
    add('circle', { cx: 200, cy: 200, r: 190, 'stroke-width': 1.1, opacity: .5 });
    add('circle', { cx: 200, cy: 200, r: 182, 'stroke-width': .7, 'stroke-dasharray': '2 7', opacity: .55 });
    add('circle', { cx: 200, cy: 200, r: 151, 'stroke-width': .8, opacity: .45 });
    add('circle', { cx: 200, cy: 200, r: 143, 'stroke-width': .6, 'stroke-dasharray': '1 5', opacity: .5 });

    // outer petal ring
    for (let i = 0; i < petals; i++) {
      const pg = petalGroup((i * 360) / petals);
      add('path', { d: 'M200 22 C215 52 215 82 200 112 C185 82 185 52 200 22 Z', 'stroke-width': .9, opacity: .55 }, pg);
      add('path', { d: 'M200 38 C209 56 209 78 200 94 C191 78 191 56 200 38 Z', fill: 'currentColor', stroke: 'none', opacity: .09 }, pg);
      add('circle', { cx: 200, cy: 15, r: 2.2, fill: 'currentColor', stroke: 'none', opacity: .55 }, pg);
      add('circle', { cx: 200, cy: 126, r: 1.4, fill: 'currentColor', stroke: 'none', opacity: .45 }, pg);
    }

    // 12 inner petals
    for (let i = 0; i < 12; i++) {
      const pg = petalGroup((i * 360) / 12 + 15);
      add('path', { d: 'M200 76 C226 106 226 148 200 188 C174 148 174 106 200 76 Z', 'stroke-width': 1, opacity: .42 }, pg);
      add('path', { d: 'M200 102 C211 120 211 146 200 170 C189 146 189 120 200 102 Z', fill: 'currentColor', stroke: 'none', opacity: .07 }, pg);
      add('path', { d: 'M200 76 C200 112 200 150 200 188', 'stroke-width': .5, opacity: .35 }, pg);
    }

    add('circle', { cx: 200, cy: 200, r: 70, 'stroke-width': 1, opacity: .5 });
    add('circle', { cx: 200, cy: 200, r: 62, 'stroke-width': .6, 'stroke-dasharray': '1 4', opacity: .5 });

    // 8 lotus petals inside
    for (let i = 0; i < 8; i++) {
      const pg = petalGroup((i * 360) / 8);
      add('path', { d: 'M200 146 C215 164 215 188 200 208 C185 188 185 164 200 146 Z', 'stroke-width': .9, opacity: .5 }, pg);
      add('circle', { cx: 200, cy: 142, r: 1.6, fill: 'currentColor', stroke: 'none', opacity: .5 }, pg);
    }

    add('circle', { cx: 200, cy: 200, r: 26, 'stroke-width': 1, opacity: .6 });
    add('circle', { cx: 200, cy: 200, r: 10, fill: 'currentColor', stroke: 'none', opacity: .1 });
    add('circle', { cx: 200, cy: 200, r: 3.4, fill: 'currentColor', stroke: 'none', opacity: .55 });

    host.appendChild(svg);
  }

  function initMandalas() {
    document.querySelectorAll('[data-mandala], #preloaderMandala').forEach(function (host) {
      const variant = host.dataset.mandala;
      buildMandala(host, {
        petals: variant === 'menu' ? 16 : variant === 'event1' || variant === 'event7' ? 28 : 24,
        spin: variant === 'menu' ? 200 : 140
      });
    });
  }

  /* ══════════════════════════════════════════════════════════════
     TORAN — marigold & emerald swag hanging across the hero
     ══════════════════════════════════════════════════════════════ */
  function buildToran() {
    const host = document.getElementById('toran');
    if (!host) return;
    host.innerHTML = '';

    const rod = document.createElement('div');
    rod.className = 'toran__rod';
    host.appendChild(rod);

    const strands = document.createElement('div');
    strands.className = 'toran__strands';

    const N = window.innerWidth < 640 ? 9 : 15;
    for (let i = 0; i < N; i++) {
      const left = 4 + (i * 92) / (N - 1);
      const len = 3 + Math.round(Math.abs(Math.sin(i * 1.7)) * 4) + (i % 3 === 0 ? 2 : 0);
      const fs = 13 + Math.round(Math.abs(Math.cos(i * 2.1)) * 7);

      const strand = document.createElement('div');
      strand.className = 'toran__strand';
      strand.style.left = left + '%';
      strand.style.setProperty('--fs', fs + 'px');
      strand.style.setProperty('--sway', (4 + (i % 4) * 0.7) + 's');
      strand.style.setProperty('--delay', (-(i * 0.37)) + 's');

      const string = document.createElement('span');
      string.className = 'toran__string';
      string.style.left = '50%';
      strand.appendChild(string);

      for (let j = 0; j < len; j++) {
        const f = document.createElement('span');
        const r = (i + j) % 5;
        f.className = 'toran__flower' +
          (r === 2 ? ' toran__flower--alt' : r === 4 ? ' toran__flower--leaf' : '');
        strand.appendChild(f);
      }
      strands.appendChild(strand);
    }
    host.appendChild(strands);
  }

  /* ══════════════════════════════════════════════════════════════
     HERO STARS
     ══════════════════════════════════════════════════════════════ */
  function buildStars() {
    const host = document.getElementById('heroStars');
    if (!host) return;
    host.innerHTML = '';
    const n = window.innerWidth < 700 ? 18 : 36;
    for (let i = 0; i < n; i++) {
      const s = document.createElement('span');
      s.className = 'star';
      const size = 1 + Math.random() * 2.4;
      s.style.width = size + 'px';
      s.style.height = size + 'px';
      s.style.left = (Math.random() * 100) + '%';
      s.style.top = (Math.random() * 70) + '%';
      s.style.setProperty('--dur', (2.6 + Math.random() * 3.4) + 's');
      s.style.setProperty('--delay', (-Math.random() * 5) + 's');
      s.style.opacity = (0.25 + Math.random() * 0.5).toFixed(2);
      host.appendChild(s);
    }
  }

  /* ══════════════════════════════════════════════════════════════
     WORD SPLITTING + SCROLL REVEALS
     ══════════════════════════════════════════════════════════════ */
  function splitIntoWords(el) {
    if (!el || el.dataset.split === 'done') return;
    let idx = 0;

    function splitNode(node) {
      if (node.nodeType === 3) {
        const frag = document.createDocumentFragment();
        node.textContent.split(/(\s+)/).forEach(function (part) {
          if (!part) return;
          if (!part.trim()) {
            frag.appendChild(document.createTextNode(' '));
            return;
          }
          const w = document.createElement('span');
          w.className = 'word';
          const inner = document.createElement('span');
          inner.className = 'word__inner';
          inner.style.setProperty('--i', idx++);
          inner.textContent = part;
          w.appendChild(inner);
          frag.appendChild(w);
        });
        return frag;
      }
      if (node.nodeType === 1) {
        if (node.tagName === 'BR') return node.cloneNode();
        const clone = node.cloneNode(false);
        Array.prototype.forEach.call(node.childNodes, function (child) {
          clone.appendChild(splitNode(child));
        });
        return clone;
      }
      return document.createDocumentFragment();
    }

    const frag = document.createDocumentFragment();
    Array.prototype.forEach.call(el.childNodes, function (child) {
      frag.appendChild(splitNode(child));
    });
    el.innerHTML = '';
    el.appendChild(frag);
    el.dataset.split = 'done';
  }

  function initReveals() {
    const els = Array.prototype.slice.call(document.querySelectorAll('[data-reveal]'));
    els.forEach(function (el) {
      if (el.dataset.reveal === 'title') splitIntoWords(el);
    });
    if (!('IntersectionObserver' in window)) {
      els.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    els.forEach(function (el) { io.observe(el); });
  }

  /* ══════════════════════════════════════════════════════════════
     PRELOADER — opening curtains, progress, skip, replay
     ══════════════════════════════════════════════════════════════ */
  function initPreloader() {
    const pre = document.getElementById('preloader');
    if (!pre) {
      document.body.classList.remove('is-loading');
      document.body.classList.add('is-loaded');
      document.dispatchEvent(new CustomEvent('intro:done'));
      return;
    }
    const bar = document.getElementById('preloaderBar');
    const pct = document.getElementById('preloaderPct');
    const skip = document.getElementById('skipIntro');
    const replay = document.getElementById('replayIntro');
    const MIN = 2600;

    let start = 0;
    let finished = false;
    let raf = 0;

    function setProgress(v) {
      const p = clamp(v, 0, 100);
      if (bar) bar.style.width = p + '%';
      if (pct) pct.textContent = Math.round(p) + '%';
    }

    function finish(immediate) {
      if (finished) return;
      finished = true;
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
      setProgress(100);
      pre.classList.add('is-leaving');
      setTimeout(function () {
        pre.classList.add('is-hidden');
        document.body.classList.remove('is-loading');
        document.body.classList.add('is-loaded');
        document.dispatchEvent(new CustomEvent('intro:done'));
      }, immediate ? 360 : 980);
    }

    function tick(now) {
      if (!start) start = now;
      const elapsed = now - start;
      const raw = Math.min(1, elapsed / MIN);
      const eased = 1 - Math.pow(1 - raw, 2.4);
      setProgress(eased * 100);
      if (elapsed >= MIN) { finish(false); return; }
      raf = requestAnimationFrame(tick);
    }

    function begin() {
      finished = false;
      start = 0;
      if (raf) cancelAnimationFrame(raf);
      raf = requestAnimationFrame(tick);
    }

    begin();

    if (skip) {
      skip.addEventListener('click', function () { finish(true); });
    }

    if (replay) {
      replay.addEventListener('click', function () {
        window.scrollTo(0, 0);
        document.body.classList.remove('is-loaded');
        document.body.classList.add('is-loading');
        pre.classList.remove('is-hidden', 'is-leaving');
        setProgress(0);
        void pre.offsetWidth;
        begin();
      });
    }
  }

  /* ══════════════════════════════════════════════════════════════
     MOBILE MENU
     ══════════════════════════════════════════════════════════════ */
  function initMobileMenu() {
    const toggle = document.getElementById('navToggle');
    const menu = document.getElementById('mobileMenu');
    if (!toggle || !menu) return;

    function close() {
      menu.classList.remove('is-open');
      toggle.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Open menu');
      menu.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('menu-open');
    }
    function open() {
      menu.classList.add('is-open');
      toggle.classList.add('is-open');
      toggle.setAttribute('aria-expanded', 'true');
      toggle.setAttribute('aria-label', 'Close menu');
      menu.setAttribute('aria-hidden', 'false');
      document.body.classList.add('menu-open');
    }
    toggle.addEventListener('click', function () {
      if (menu.classList.contains('is-open')) close(); else open();
    });
    menu.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', close);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') close();
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 860) close();
    });
  }

  /* ══════════════════════════════════════════════════════════════
     COUNTDOWN — nav pill + main timer
     ══════════════════════════════════════════════════════════════ */
  function initCountdown() {
    const target = new Date(document.body.dataset.weddingDate || '2027-01-29T00:00:00+05:30').getTime();
    const nav = {
      days: document.querySelector('[data-cd="days"]'),
      hours: document.querySelector('[data-cd="hours"]'),
      minutes: document.querySelector('[data-cd="minutes"]'),
      seconds: document.querySelector('[data-cd="seconds"]')
    };
    const main = {
      days: document.getElementById('cdDays'),
      hours: document.getElementById('cdHours'),
      minutes: document.getElementById('cdMinutes'),
      seconds: document.getElementById('cdSeconds')
    };

    function update() {
      let diff = target - Date.now();
      if (diff < 0) diff = 0;
      const days = Math.floor(diff / 86400000);
      const hours = Math.floor(diff / 3600000) % 24;
      const minutes = Math.floor(diff / 60000) % 60;
      const seconds = Math.floor(diff / 1000) % 60;

      if (nav.days) nav.days.textContent = pad2(days);
      if (nav.hours) nav.hours.textContent = pad2(hours);
      if (nav.minutes) nav.minutes.textContent = pad2(minutes);
      if (nav.seconds) nav.seconds.textContent = pad2(seconds);
      if (main.days) main.days.textContent = pad2(days);
      if (main.hours) main.hours.textContent = pad2(hours);
      if (main.minutes) main.minutes.textContent = pad2(minutes);
      if (main.seconds) main.seconds.textContent = pad2(seconds);
    }
    update();
    setInterval(update, 1000);
  }

  /* ══════════════════════════════════════════════════════════════
     CALENDAR — .ics with all eight celebrations
     ══════════════════════════════════════════════════════════════ */
  function buildICS() {
    const venue = 'Paliba Farm, Opposite Sudarshan Sanket, Near Ganesh Parisar, Jagatpur-Chenpur Road, Chenpur, Ahmedabad 382470';
    const events = [
      { title: 'Ganesh Sthapana & Mandap Muhurat', start: '20270127T023000Z', end: '20270127T033000Z', desc: 'With incense and marigolds, Lord Ganesha is welcomed to bless the mandap.' },
      { title: 'Grah Shanti', start: '20270127T043000Z', end: '20270127T063000Z', desc: 'The nine grahas are honoured in sacred ritual.' },
      { title: 'Patle Besvanu Muhurat', start: '20270127T113000Z', end: '20270127T130000Z', desc: 'An auspicious ceremony of offerings and warmth.' },
      { title: 'Raas Garba', start: '20270127T153000Z', end: '20270127T190000Z', desc: 'An evening of rhythm, colour and devotion.' },
      { title: 'Haldi Ceremony', start: '20270128T050000Z', end: '20270128T070000Z', desc: 'A shower of golden turmeric, laughter and blessings.' },
      { title: 'Jaan Prasthan (Wedding Procession)', start: '20270128T173000Z', end: '20270128T193000Z', loc: 'Departing from our residence for Dudhwa (Tharad)', desc: 'The wedding procession departs from our residence for Dudhwa (Tharad).' },
      { title: 'Hasta Melap — Shubh Vivah', start: '20270129T043000Z', end: '20270129T090000Z', loc: 'Dudhwa (Tharad)', desc: 'Sahil and Bhumi take the sacred seven vows around the holy fire. Vikram Samvat 2083, Posh Vad 8.' },
      { title: 'Reception Dinner (Satkar Bhoj)', start: '20270130T133000Z', end: '20270130T190000Z', loc: venue, desc: 'Reception dinner at Paliba Farm from 7:00 PM onwards, until the arrival of all guests.' }
    ];
    function esc(s) {
      return String(s).replace(/\\/g, '\\\\').replace(/,/g, '\\,').replace(/;/g, '\\;').replace(/\n/g, '\\n');
    }
    const lines = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Sahil Weds Bhumi//Wedding Invitation//EN',
      'CALSCALE:GREGORIAN',
      'METHOD:PUBLISH',
      'X-WR-CALNAME:Sahil & Bhumi — Wedding Celebrations'
    ];
    events.forEach(function (ev, i) {
      lines.push('BEGIN:VEVENT');
      lines.push('UID:sahil-bhumi-' + (i + 1) + '@wedding-invite');
      lines.push('DTSTAMP:20270101T000000Z');
      lines.push('DTSTART:' + ev.start);
      lines.push('DTEND:' + ev.end);
      lines.push('SUMMARY:' + esc(ev.title + ' — Sahil & Bhumi'));
      if (ev.loc) lines.push('LOCATION:' + esc(ev.loc));
      if (ev.desc) lines.push('DESCRIPTION:' + esc(ev.desc));
      lines.push('END:VEVENT');
    });
    lines.push('END:VCALENDAR');
    return lines.join('\r\n');
  }

  function downloadICS() {
    const blob = new Blob([buildICS()], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'sahil-bhumi-wedding.ics';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
  }

  function initCalendar() {
    const btn = document.getElementById('addToCalendar');
    const btn2 = document.getElementById('addToCalendarSuccess');
    if (btn) btn.addEventListener('click', downloadICS);
    if (btn2) btn2.addEventListener('click', downloadICS);
  }

  /* ══════════════════════════════════════════════════════════════
     PETALS — gentle falling marigold & garden petals + burst
     ══════════════════════════════════════════════════════════════ */
  function initPetals() {
    const canvas = document.getElementById('petalCanvas');
    const noop = { burst: function () {} };
    if (!canvas || prefersReduced) return noop;
    const ctx = canvas.getContext('2d');
    if (!ctx) return noop;

    const COLORS = ['#f4a63a', '#e8892a', '#f0d38a', '#e3ba64', '#1b9a94', '#0e6b69', '#e98d96', '#fff1d6'];
    let w = 0, h = 0, dpr = 1, target = 20;
    let petals = [];
    let raf = 0, running = false, last = 0;

    function makePetal(initial) {
      return {
        x: Math.random() * w,
        y: initial ? Math.random() * h : -20 - Math.random() * 60,
        size: 5 + Math.random() * 7,
        vy: 0.5 + Math.random() * 1.1,
        vx: -0.4 + Math.random() * 0.8,
        rot: Math.random() * Math.PI * 2,
        vr: -0.03 + Math.random() * 0.06,
        sway: Math.random() * Math.PI * 2,
        swaySpeed: 0.6 + Math.random() * 1.2,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        alpha: 0.55 + Math.random() * 0.35
      };
    }

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 1.6);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      target = w < 700 ? 12 : 22;
      const steady = petals.filter(function (p) { return !p.burst; });
      petals = steady;
      while (petals.length < target) petals.push(makePetal(true));
      if (petals.length > target) petals.length = target;
    }

    function drawPetal(p) {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.globalAlpha = p.alpha;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.moveTo(0, -p.size);
      ctx.bezierCurveTo(p.size * 0.95, -p.size * 0.5, p.size * 0.72, p.size * 0.72, 0, p.size);
      ctx.bezierCurveTo(-p.size * 0.72, p.size * 0.72, -p.size * 0.95, -p.size * 0.5, 0, -p.size);
      ctx.fill();
      ctx.restore();
    }

    function frame(now) {
      if (!running) { raf = 0; return; }
      const dt = Math.min(2.5, (now - last) / 16.667) || 1;
      last = now;
      ctx.clearRect(0, 0, w, h);

      for (let i = petals.length - 1; i >= 0; i--) {
        const p = petals[i];
        if (p.burst) {
          p.vy += 0.07 * dt;
          p.vx *= Math.pow(0.985, dt);
          p.life -= 0.011 * dt;
          p.alpha = Math.max(0, p.life * 0.9);
          if (p.life <= 0) { petals.splice(i, 1); continue; }
        } else if (p.y > h + 30) {
          p.y = -25;
          p.x = Math.random() * w;
        }
        p.sway += 0.02 * p.swaySpeed * dt;
        p.x += (p.vx + Math.sin(p.sway) * 0.7) * dt;
        p.y += p.vy * dt;
        p.rot += p.vr * dt;
        if (p.x < -30) p.x = w + 20; else if (p.x > w + 30) p.x = -20;
        drawPetal(p);
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(frame);
    }

    function start() {
      if (raf) return;
      running = true;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    }
    function stop() {
      running = false;
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
    }

    function burst() {
      if (!running) start();
      for (let i = 0; i < 26; i++) {
        petals.push({
          x: w * (0.3 + Math.random() * 0.4),
          y: h * (0.3 + Math.random() * 0.3),
          size: 6 + Math.random() * 7,
          vy: -2 - Math.random() * 2.6,
          vx: -3 + Math.random() * 6,
          rot: Math.random() * Math.PI * 2,
          vr: -0.1 + Math.random() * 0.2,
          sway: Math.random() * Math.PI * 2,
          swaySpeed: 1 + Math.random(),
          color: COLORS[Math.floor(Math.random() * COLORS.length)],
          alpha: 0.85,
          burst: true,
          life: 1
        });
      }
    }

    resize();
    window.addEventListener('resize', resize);

    if (document.body.classList.contains('is-loaded')) start();
    else document.addEventListener('intro:done', start, { once: true });

    document.addEventListener('visibilitychange', function () {
      if (document.hidden) stop();
      else if (document.body.classList.contains('is-loaded')) start();
    });

    return { burst: burst };
  }

  /* ══════════════════════════════════════════════════════════════
     RSVP — validation + graceful success state
     ══════════════════════════════════════════════════════════════ */
  function initRSVP(petals) {
    const form = document.getElementById('rsvpForm');
    if (!form) return;
    const success = document.getElementById('rsvpSuccess');
    const title = document.getElementById('rsvpSuccessTitle');
    const msg = document.getElementById('rsvpSuccessMessage');
    const again = document.getElementById('rsvpAgain');
    const nameInput = document.getElementById('rsvpName');
    const contactInput = document.getElementById('rsvpContact');
    const guestsSel = document.getElementById('rsvpGuests');
    const eventsSel = document.getElementById('rsvpEvents');

    function wrapOf(input) { return input.closest('.field'); }

    function validate() {
      let ok = true;
      [nameInput, contactInput].forEach(function (inp) {
        if (!inp) return;
        const valid = inp.value.trim().length > (inp === nameInput ? 1 : 2);
        const wrap = wrapOf(inp);
        if (wrap) wrap.classList.toggle('is-invalid', !valid);
        if (!valid) ok = false;
      });
      return ok;
    }

    [nameInput, contactInput].forEach(function (inp) {
      if (!inp) return;
      inp.addEventListener('input', function () {
        if (inp.value.trim()) {
          const wrap = wrapOf(inp);
          if (wrap) wrap.classList.remove('is-invalid');
        }
      });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!validate()) {
        const bad = form.querySelector('.field.is-invalid input');
        if (bad) bad.focus();
        return;
      }
      const name = nameInput.value.trim();
      const attendingEl = form.querySelector('input[name="attending"]:checked');
      const attending = attendingEl ? attendingEl.value : 'yes';
      const guests = guestsSel ? guestsSel.value : '1';
      const evKey = eventsSel ? eventsSel.value : 'all';
      const evLabel = {
        all: 'all the celebrations',
        garba: 'the Raas Garba night',
        wedding: 'the wedding ceremony',
        reception: 'the reception (Satkar Bhoj)'
      }[evKey] || 'the celebrations';

      if (attending === 'yes') {
        title.textContent = 'Dhanyavaad, ' + name + '!';
        const guestText = guests === '1' ? 'you' : guests + ' guests';
        msg.textContent = 'We are delighted that you will be joining us. Your RSVP for ' + guestText +
          ' for ' + evLabel + ' has been noted with love — we look forward to celebrating with you in Ahmedabad.';
      } else {
        title.textContent = 'Thank you, ' + name;
        msg.textContent = 'We will miss you, but your blessings mean the world to us. Thank you for letting us know — we will carry your love with us on every step of this journey.';
      }

      form.hidden = true;
      success.hidden = false;
      if (title) title.focus({ preventScroll: true });
      if (petals && petals.burst) petals.burst();
    });

    if (again) {
      again.addEventListener('click', function () {
        success.hidden = true;
        form.hidden = false;
        if (nameInput) nameInput.focus();
      });
    }
  }

  /* ══════════════════════════════════════════════════════════════
     HERO MOUSE PARALLAX
     ══════════════════════════════════════════════════════════════ */
  function initHeroParallax() {
    if (prefersReduced) return;
    const hero = document.getElementById('home');
    const art = hero && hero.querySelector('.couple-svg');
    if (!hero || !art) return;
    let tx = 0, ty = 0, cx = 0, cy = 0, raf = 0;

    function loop() {
      cx += (tx - cx) * 0.08;
      cy += (ty - cy) * 0.08;
      art.style.translate = cx.toFixed(2) + 'px ' + cy.toFixed(2) + 'px';
      if (Math.abs(tx - cx) > 0.1 || Math.abs(ty - cy) > 0.1) {
        raf = requestAnimationFrame(loop);
      } else {
        raf = 0;
      }
    }
    hero.addEventListener('pointermove', function (e) {
      if (e.pointerType === 'touch') return;
      const r = hero.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width - 0.5) * -18;
      ty = ((e.clientY - r.top) / r.height - 0.5) * -12;
      if (!raf) raf = requestAnimationFrame(loop);
    });
    hero.addEventListener('pointerleave', function () {
      tx = 0; ty = 0;
      if (!raf) raf = requestAnimationFrame(loop);
    });
  }

  /* ══════════════════════════════════════════════════════════════
     SCROLL EFFECTS — header state, progress bar, nav active, parallax
     ══════════════════════════════════════════════════════════════ */
  function initScrollEffects() {
    const header = document.getElementById('siteHeader');
    const progress = document.querySelector('#scrollProgress span');
    const parallaxEls = Array.prototype.slice.call(document.querySelectorAll('[data-parallax]'));
    const navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav__link[href^="#"]'));
    const sections = navLinks.map(function (a) {
      return document.querySelector(a.getAttribute('href'));
    }).filter(Boolean);
    let ticking = false;

    function update() {
      ticking = false;
      const y = window.scrollY || window.pageYOffset || 0;
      if (header) header.classList.toggle('is-scrolled', y > 40);

      if (progress) {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        const p = max > 0 ? clamp(y / max, 0, 1) : 0;
        progress.style.transform = 'scaleX(' + p + ')';
      }

      if (!prefersReduced) {
        const vh = window.innerHeight;
        parallaxEls.forEach(function (el) {
          const speed = parseFloat(el.dataset.parallax) || 0.1;
          const r = el.getBoundingClientRect();
          const center = r.top + r.height / 2;
          const off = clamp((center - vh / 2) * speed * -0.6, -70, 70);
          el.style.translate = '0 ' + off.toFixed(1) + 'px';
        });
      }
    }
    function onScroll() {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    update();

    if ('IntersectionObserver' in window && sections.length) {
      const map = new Map();
      sections.forEach(function (sec, i) {
        if (navLinks[i]) map.set(sec, navLinks[i]);
      });
      const io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          const link = map.get(entry.target);
          if (!link) return;
          if (entry.isIntersecting) {
            navLinks.forEach(function (l) { l.classList.remove('is-active'); });
            link.classList.add('is-active');
          }
        });
      }, { rootMargin: '-45% 0px -50% 0px' });
      sections.forEach(function (sec) { io.observe(sec); });
    }
  }

  /* ══════════════════════════════════════════════════════════════
     SECTION FX ENGINE — one canvas background per event
     ══════════════════════════════════════════════════════════════ */
  function initSectionFX() {
    if (prefersReduced) return;
    const hosts = Array.prototype.slice.call(document.querySelectorAll('[data-fx]'));
    if (!hosts.length) return;

    /* soft glow sprites (baked once, drawn with drawImage — fast) */
    function makeSprite(size, stops) {
      const c = document.createElement('canvas');
      c.width = c.height = size;
      const g = c.getContext('2d');
      const grd = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
      stops.forEach(function (s) { grd.addColorStop(s[0], s[1]); });
      g.fillStyle = grd;
      g.fillRect(0, 0, size, size);
      return c;
    }
    const sprites = {
      smoke: makeSprite(96, [[0, 'rgba(255,248,232,.55)'], [.4, 'rgba(247,232,205,.28)'], [1, 'rgba(247,232,205,0)']]),
      warm: makeSprite(64, [[0, 'rgba(255,240,190,.95)'], [.35, 'rgba(255,214,120,.5)'], [1, 'rgba(255,214,120,0)']]),
      bokeh: makeSprite(96, [[0, 'rgba(255,228,160,.5)'], [.55, 'rgba(255,214,140,.22)'], [1, 'rgba(255,214,140,0)']]),
      ember: makeSprite(48, [[0, 'rgba(255,248,220,1)'], [.25, 'rgba(255,214,110,.85)'], [.55, 'rgba(246,160,60,.5)'], [1, 'rgba(246,160,60,0)']]),
      firefly: makeSprite(48, [[0, 'rgba(255,252,210,1)'], [.3, 'rgba(230,235,140,.6)'], [1, 'rgba(230,235,140,0)']])
    };

    const KINDS = {
      /* 01 — incense smoke rising in the sunrise garden */
      smoke: {
        count: function (w) { return clamp(Math.round(w / 55), 14, 30); },
        spawn: function (w, h, prefill) {
          return {
            x: rand(w * 0.18, w * 0.82),
            y: prefill ? rand(0, h) : h + rand(10, 60),
            size: rand(26, 64),
            vy: rand(-0.55, -0.2),
            vx: rand(-0.12, 0.12),
            life: prefill ? rand(0.3, 1) : 1,
            alpha: rand(0.18, 0.34),
            seed: rand(0, 6.28),
            grow: rand(0.06, 0.14)
          };
        },
        step: function (p, dt) {
          p.x += p.vx * dt + Math.sin(p.y * 0.012 + p.seed) * 0.5 * dt;
          p.y += p.vy * dt;
          p.size += p.grow * dt;
          p.life -= 0.0032 * dt;
          return p.life > 0 && p.y > -p.size;
        },
        draw: function (ctx, p) {
          ctx.globalAlpha = Math.max(0, p.alpha * p.life);
          ctx.drawImage(sprites.smoke, p.x - p.size, p.y - p.size, p.size * 2, p.size * 2);
        }
      },

      /* 03 — warm steam & spice motes drifting up */
      steam: {
        count: function (w) { return clamp(Math.round(w / 60), 12, 26); },
        spawn: function (w, h, prefill) {
          return {
            x: rand(w * 0.2, w * 0.8),
            y: prefill ? rand(h * 0.35, h) : h + rand(6, 40),
            size: rand(6, 16),
            vy: rand(-1.1, -0.5),
            vx: rand(-0.2, 0.2),
            life: prefill ? rand(0.3, 1) : 1,
            alpha: rand(0.25, 0.5),
            seed: rand(0, 6.28),
            grow: rand(0.05, 0.1)
          };
        },
        step: function (p, dt) {
          p.x += p.vx * dt + Math.sin(p.y * 0.02 + p.seed) * 0.7 * dt;
          p.y += p.vy * dt;
          p.size += p.grow * dt;
          p.life -= 0.006 * dt;
          return p.life > 0 && p.y > -40;
        },
        draw: function (ctx, p) {
          ctx.globalAlpha = Math.max(0, p.alpha * p.life);
          ctx.drawImage(sprites.warm, p.x - p.size, p.y - p.size, p.size * 2, p.size * 2);
        }
      },

      /* 05 — golden turmeric dust + drifting marigold petals */
      dust: {
        count: function (w) { return clamp(Math.round(w / 16), 40, 90); },
        spawn: function (w, h, prefill) {
          const petal = Math.random() < 0.16;
          return {
            petal: petal,
            x: rand(0, w),
            y: prefill ? rand(0, h) : (petal ? -20 : h + rand(0, 30)),
            size: petal ? rand(4, 8) : rand(1.5, 4.2),
            vx: petal ? rand(-0.5, 0.5) : rand(-0.25, 0.25),
            vy: petal ? rand(0.5, 1.1) : rand(-0.55, -0.15),
            alpha: rand(0.35, 0.9),
            seed: rand(0, 6.28),
            spin: rand(-0.06, 0.06),
            rot: rand(0, 6.28),
            col: Math.random() < 0.5 ? '#f4a63a' : '#e8892a'
          };
        },
        step: function (p, dt, w, h, t) {
          if (p.petal) {
            p.x += (p.vx + Math.sin(t * 1.4 + p.seed) * 0.8) * dt;
            p.y += p.vy * dt;
            p.rot += p.spin * dt;
            if (p.y > h + 30) { p.y = -20; p.x = rand(0, w); }
            return true;
          }
          p.x += p.vx * dt + Math.sin(t * 0.8 + p.seed) * 0.3 * dt;
          p.y += p.vy * dt;
          if (p.y < -20) { p.y = h + 10; p.x = rand(0, w); }
          p.alpha = 0.35 + 0.45 * (0.5 + 0.5 * Math.sin(t * 2 + p.seed));
          return true;
        },
        draw: function (ctx, p) {
          if (p.petal) {
            ctx.globalAlpha = 0.85;
            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate(p.rot);
            ctx.fillStyle = p.col;
            ctx.beginPath();
            ctx.ellipse(0, 0, p.size, p.size * 0.5, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          } else {
            ctx.globalCompositeOperation = 'lighter';
            ctx.globalAlpha = clamp(p.alpha, 0, 1);
            ctx.drawImage(sprites.warm, p.x - p.size * 2, p.y - p.size * 2, p.size * 4, p.size * 4);
            ctx.globalCompositeOperation = 'source-over';
          }
        }
      },

      /* 06 — fireflies drifting through the midnight garden */
      firefly: {
        count: function (w) { return clamp(Math.round(w / 38), 18, 36); },
        spawn: function (w, h) {
          return {
            x: rand(0, w),
            y: rand(h * 0.15, h * 0.95),
            vx: rand(-0.28, 0.28),
            vy: rand(-0.22, 0.22),
            size: rand(2.5, 6),
            seed: rand(0, 6.28),
            speed: rand(0.9, 2.2)
          };
        },
        step: function (p, dt, w, h) {
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          if (p.x < -30) p.x = w + 30; else if (p.x > w + 30) p.x = -30;
          if (p.y < -30) p.y = h + 30; else if (p.y > h + 30) p.y = -30;
          return true;
        },
        draw: function (ctx, p, t) {
          const a = 0.18 + 0.72 * Math.pow(0.5 + 0.5 * Math.sin(t * p.speed + p.seed), 2);
          ctx.globalCompositeOperation = 'lighter';
          ctx.globalAlpha = a;
          ctx.drawImage(sprites.firefly, p.x - p.size * 2.5, p.y - p.size * 2.5, p.size * 5, p.size * 5);
          ctx.globalAlpha = Math.min(1, a + 0.2);
          ctx.fillStyle = '#fff6c8';
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 0.4, 0, 6.283);
          ctx.fill();
          ctx.globalCompositeOperation = 'source-over';
        }
      },

      /* 04 & 08 — soft bokeh orbs (garba night + reception gala) */
      bokeh: {
        count: function (w) { return clamp(Math.round(w / 70), 12, 24); },
        spawn: function (w, h, prefill) {
          return {
            x: rand(0, w),
            y: prefill ? rand(0, h) : h + rand(20, 120),
            size: rand(26, 92),
            vy: rand(-0.5, -0.12),
            vx: rand(-0.15, 0.15),
            alpha: rand(0.1, 0.3),
            seed: rand(0, 6.28)
          };
        },
        step: function (p, dt, w, h) {
          p.x += p.vx * dt + Math.sin(p.y * 0.01 + p.seed) * 0.3 * dt;
          p.y += p.vy * dt;
          if (p.y < -p.size * 2) { p.y = h + p.size; p.x = rand(0, w); }
          return true;
        },
        draw: function (ctx, p, t) {
          const a = p.alpha * (0.7 + 0.3 * Math.sin(t * 0.8 + p.seed));
          ctx.globalAlpha = Math.max(0, a);
          ctx.drawImage(sprites.bokeh, p.x - p.size, p.y - p.size, p.size * 2, p.size * 2);
        }
      },

      /* 07 — sacred fire embers rising */
      ember: {
        count: function (w) { return clamp(Math.round(w / 14), 46, 90); },
        spawn: function (w, h, prefill) {
          return {
            x: w * 0.5 + rand(-w * 0.3, w * 0.3),
            y: h - rand(0, h * (prefill ? 0.5 : 0.1)),
            size: rand(1.8, 5),
            vx: rand(-0.6, 0.6),
            vy: rand(-3.4, -1.2),
            life: prefill ? rand(0.2, 1) : 1,
            seed: rand(0, 6.28)
          };
        },
        step: function (p, dt, w, h, t) {
          p.vy += 0.014 * dt;
          p.x += (p.vx + Math.sin(t * 1.6 + p.seed) * 0.4) * dt;
          p.y += p.vy * dt;
          p.life -= 0.0065 * dt;
          return p.life > 0 && p.y > -20;
        },
        draw: function (ctx, p, t) {
          const flick = 0.65 + 0.35 * Math.sin(t * 9 + p.seed);
          ctx.globalCompositeOperation = 'lighter';
          ctx.globalAlpha = Math.max(0, p.life * flick);
          const s = p.size * (1 + (1 - p.life) * 1.2);
          ctx.drawImage(sprites.ember, p.x - s * 2, p.y - s * 2, s * 4, s * 4);
          ctx.globalCompositeOperation = 'source-over';
        }
      },

      /* 02 — Grah Shanti: sun, orbits and nine grahas */
      orbit: {
        frame: function (ctx, w, h, t) {
          if (!this._stars || this._w !== w || this._h !== h) {
            this._w = w;
            this._h = h;
            this._stars = [];
            for (let i = 0; i < 80; i++) {
              this._stars.push({
                x: Math.random(),
                y: Math.random() * 0.85,
                r: 0.4 + Math.random() * 1.5,
                p: Math.random() * 6.28,
                sp: 0.5 + Math.random() * 1.6
              });
            }
          }
          // twinkling stars
          for (let i = 0; i < this._stars.length; i++) {
            const st = this._stars[i];
            ctx.globalAlpha = 0.18 + 0.6 * (0.5 + 0.5 * Math.sin(t * st.sp + st.p));
            ctx.fillStyle = '#fff0cc';
            ctx.beginPath();
            ctx.arc(st.x * w, st.y * h, st.r, 0, 6.283);
            ctx.fill();
          }

          const cx = w * 0.5;
          const cy = h * 0.5;
          const base = Math.min(w, h) * 0.7;
          const planets = [
            { r: .2, sp: .42, size: 4, col: '#f4c97a' },
            { r: .32, sp: -.28, size: 6, col: '#f0a44a' },
            { r: .46, sp: .19, size: 5, col: '#9ad9d2' },
            { r: .6, sp: -.14, size: 7, col: '#e98d96' },
            { r: .76, sp: .1, size: 5, col: '#f3dda0' }
          ];

          ctx.save();
          ctx.translate(cx, cy);
          ctx.rotate(-0.3);

          // central glow (sun)
          ctx.globalCompositeOperation = 'lighter';
          ctx.globalAlpha = 0.5;
          const gs = base * 0.42;
          ctx.drawImage(sprites.warm, -gs, -gs, gs * 2, gs * 2);
          ctx.globalCompositeOperation = 'source-over';

          for (let i = 0; i < planets.length; i++) {
            const p = planets[i];
            const rx = base * p.r * 1.35;
            const ry = rx * 0.38;

            // orbit line
            ctx.globalAlpha = 0.16;
            ctx.strokeStyle = '#f6cd7e';
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.ellipse(0, 0, rx, ry, 0, 0, 6.283);
            ctx.stroke();

            const ang = t * p.sp + i * 1.25;
            const px = Math.cos(ang) * rx;
            const py = Math.sin(ang) * ry;

            // glow + planet body
            ctx.globalCompositeOperation = 'lighter';
            ctx.globalAlpha = 0.55;
            ctx.drawImage(sprites.warm, px - p.size * 3, py - p.size * 3, p.size * 6, p.size * 6);
            ctx.globalCompositeOperation = 'source-over';

            ctx.globalAlpha = 1;
            ctx.fillStyle = p.col;
            ctx.beginPath();
            ctx.arc(px, py, p.size, 0, 6.283);
            ctx.fill();

            ctx.globalAlpha = 0.9;
            ctx.fillStyle = 'rgba(255,255,255,.75)';
            ctx.beginPath();
            ctx.arc(px - p.size * 0.3, py - p.size * 0.3, p.size * 0.32, 0, 6.283);
            ctx.fill();
          }
          ctx.restore();
        }
      }
    };

    const registry = [];

    hosts.forEach(function (host) {
      const canvas = host.querySelector('.fx-canvas');
      const kind = KINDS[host.dataset.fx];
      if (!canvas || !kind) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      let w = 0, h = 0, dpr = 1;
      let particles = [];
      let t = 0, last = 0, raf = 0;
      let running = false, inited = false, visible = false;

      function resize() {
        const r = host.getBoundingClientRect();
        w = Math.max(1, Math.round(r.width));
        h = Math.max(1, Math.round(r.height));
        dpr = Math.min(window.devicePixelRatio || 1, 1.75);
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        if (kind.spawn) {
          const n = kind.count ? kind.count(w, h) : 20;
          particles = [];
          for (let i = 0; i < n; i++) particles.push(kind.spawn(w, h, true));
        }
      }

      function frame(now) {
        if (!running) { raf = 0; return; }
        const dt = Math.min(2.5, (now - last) / 16.667) || 1;
        last = now;
        t += dt / 60;

        ctx.clearRect(0, 0, w, h);
        ctx.globalAlpha = 1;
        ctx.globalCompositeOperation = 'source-over';

        if (kind.frame) {
          kind.frame(ctx, w, h, t, dt);
        } else {
          for (let i = 0; i < particles.length; i++) {
            let p = particles[i];
            if (!kind.step(p, dt, w, h, t)) {
              p = particles[i] = kind.spawn(w, h, false);
            }
            kind.draw(ctx, p, t);
          }
          ctx.globalAlpha = 1;
          ctx.globalCompositeOperation = 'source-over';
        }
        raf = requestAnimationFrame(frame);
      }

      function start() {
        if (!inited) { resize(); inited = true; }
        if (raf) return;
        running = true;
        last = performance.now();
        raf = requestAnimationFrame(frame);
      }
      function stop() {
        running = false;
        if (raf) cancelAnimationFrame(raf);
        raf = 0;
      }

      const state = {
        start: start,
        stop: stop,
        resize: function () { if (inited) resize(); },
        isVisible: function () { return visible; }
      };
      registry.push(state);

      if ('IntersectionObserver' in window) {
        const io = new IntersectionObserver(function (entries) {
          entries.forEach(function (entry) {
            visible = entry.isIntersecting;
            if (visible) start(); else stop();
          });
        }, { threshold: 0.02, rootMargin: '80px 0px' });
        io.observe(host);
      } else {
        visible = true;
        start();
      }
    });

    // resize handling (debounced)
    let resizeTimer = 0;
    window.addEventListener('resize', function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(function () {
        registry.forEach(function (s) { s.resize(); });
      }, 180);
    });

    // pause everything when the tab is hidden
    document.addEventListener('visibilitychange', function () {
      registry.forEach(function (s) {
        if (document.hidden) s.stop();
        else if (s.isVisible()) s.start();
      });
    });
  }

  /* ══════════════════════════════════════════════════════════════
     BOOT
     ══════════════════════════════════════════════════════════════ */
  function boot() {
    // safety net: never leave the page locked behind the preloader
    setTimeout(function () {
      if (document.body.classList.contains('is-loading')) {
        document.body.classList.remove('is-loading');
        document.body.classList.add('is-loaded');
        const pre = document.getElementById('preloader');
        if (pre) pre.classList.add('is-hidden');
        document.dispatchEvent(new CustomEvent('intro:done'));
      }
    }, 6000);

    initMandalas();
    buildToran();
    buildStars();
    initReveals();
    initPreloader();
    initMobileMenu();
    initCountdown();
    initCalendar();
    const petals = initPetals();
    initRSVP(petals);
    initHeroParallax();
    initScrollEffects();
    initSectionFX();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
