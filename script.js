/* ═══════════════════════════════════════════════════════════════
   SAHIL & BHUMI — WEDDING INVITATION
   Vanilla JS: preloader, generated mandalas & toran, reveals,
   parallax, countdown, timeline, mobile menu, RSVP, petals, ICS.
   ═══════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let fontsSettled = false;

  /* ───────────── GENERATED SVG: MANDALA ───────────── */
  function petalPath(rIn, rOut, halfW) {
    const h = rOut - rIn;
    const cx = 300;
    return (
      `M ${cx} ${300 - rIn} ` +
      `C ${cx + halfW} ${300 - rIn - h * 0.38}, ${cx + halfW * 0.84} ${300 - rOut + h * 0.2}, ${cx} ${300 - rOut} ` +
      `C ${cx - halfW * 0.84} ${300 - rOut + h * 0.2}, ${cx - halfW} ${300 - rIn - h * 0.38}, ${cx} ${300 - rIn} Z`
    );
  }

  function buildMandala(host, opts) {
    if (!host) return;
    opts = opts || {};
    const petals = opts.petals || 24;
    const midPetals = opts.mid || 16;
    const innerPetals = opts.inner || 12;
    const parts = [];

    parts.push('<svg viewBox="0 0 600 600" aria-hidden="true" focusable="false">');

    /* outer rings */
    parts.push('<circle cx="300" cy="300" r="288" fill="none" stroke="currentColor" stroke-width="1.6" class="m-draw" pathLength="1" style="--delay:0s"/>');
    parts.push('<circle cx="300" cy="300" r="278" fill="none" stroke="currentColor" stroke-width=".9" class="m-draw" pathLength="1" style="--delay:.12s" opacity=".7"/>');

    /* outer petals */
    for (let i = 0; i < petals; i++) {
      const a = (i * 360) / petals;
      const d = (0.1 + i * (1.0 / petals)).toFixed(3);
      parts.push(
        `<path d="${petalPath(234, 274, 17)}" transform="rotate(${a.toFixed(2)} 300 300)" ` +
        `fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round" class="m-draw" pathLength="1" style="--delay:${d}s"/>`
      );
      const aDot = a + 180 / petals;
      parts.push(
        `<circle cx="300" cy="226" r="3.2" transform="rotate(${aDot.toFixed(2)} 300 300)" ` +
        `fill="currentColor" class="m-fill" style="--delay:${(0.9 + i * 0.012).toFixed(3)}s" opacity=".5"/>`
      );
    }

    parts.push('<circle cx="300" cy="300" r="222" fill="none" stroke="currentColor" stroke-width="1.2" class="m-draw" pathLength="1" style="--delay:.3s"/>');
    parts.push('<circle cx="300" cy="300" r="214" fill="none" stroke="currentColor" stroke-width=".8" stroke-dasharray="2 8" class="m-fill" style="--delay:1.1s" opacity=".55"/>');

    /* middle petals */
    for (let i = 0; i < midPetals; i++) {
      const a = (i * 360) / midPetals + 360 / (midPetals * 2);
      const d = (0.4 + i * (0.9 / midPetals)).toFixed(3);
      const dPath = petalPath(168, 212, 19);
      parts.push(
        `<path d="${dPath}" transform="rotate(${a.toFixed(2)} 300 300)" fill="currentColor" fill-opacity=".07" ` +
        `stroke="currentColor" stroke-width="1.3" stroke-linejoin="round" class="m-draw" pathLength="1" style="--delay:${d}s"/>`
      );
      parts.push(
        `<path d="${dPath}" transform="rotate(${a.toFixed(2)} 300 300)" fill="currentColor" ` +
        `class="m-fill" style="--delay:${(1.2 + i * 0.02).toFixed(3)}s" opacity=".13"/>`
      );
    }

    parts.push('<circle cx="300" cy="300" r="160" fill="none" stroke="currentColor" stroke-width="1.1" class="m-draw" pathLength="1" style="--delay:.6s"/>');

    /* inner petals */
    for (let i = 0; i < innerPetals; i++) {
      const a = (i * 360) / innerPetals;
      const d = (0.65 + i * 0.02).toFixed(3);
      const dPath = petalPath(98, 156, 18);
      parts.push(
        `<path d="${dPath}" transform="rotate(${a.toFixed(2)} 300 300)" fill="currentColor" fill-opacity=".05" ` +
        `stroke="currentColor" stroke-width="1.2" stroke-linejoin="round" class="m-draw" pathLength="1" style="--delay:${d}s"/>`
      );
      parts.push(
        `<path d="${dPath}" transform="rotate(${a.toFixed(2)} 300 300)" fill="currentColor" ` +
        `class="m-fill" style="--delay:${(1.35 + i * 0.025).toFixed(3)}s" opacity=".1"/>`
      );
    }

    parts.push('<circle cx="300" cy="300" r="90" fill="none" stroke="currentColor" stroke-width="1" class="m-draw" pathLength="1" style="--delay:.8s"/>');

    /* centre lotus */
    for (let i = 0; i < 8; i++) {
      const a = i * 45;
      parts.push(
        `<path d="${petalPath(24, 78, 14)}" transform="rotate(${a} 300 300)" fill="currentColor" fill-opacity=".06" ` +
        `stroke="currentColor" stroke-width="1" stroke-linejoin="round" class="m-draw" pathLength="1" style="--delay:${(0.82 + i * 0.025).toFixed(3)}s"/>`
      );
    }
    parts.push('<circle cx="300" cy="300" r="62" fill="none" stroke="currentColor" stroke-width=".8" stroke-dasharray="3 7" class="m-fill" style="--delay:1.5s" opacity=".5"/>');
    parts.push('<circle cx="300" cy="300" r="16" fill="currentColor" class="m-fill" style="--delay:1.5s" opacity=".3"/>');

    parts.push('</svg>');
    host.innerHTML = parts.join('');
  }

  /* ───────────── GENERATED SVG: TORAN (MARIGOLD SWAGS) ───────────── */
  function quadPoint(x0, y0, cx, cy, x1, y1, t) {
    const mt = 1 - t;
    return [
      mt * mt * x0 + 2 * mt * t * cx + t * t * x1,
      mt * mt * y0 + 2 * mt * t * cy + t * t * y1
    ];
  }
  function quadAngle(x0, y0, cx, cy, x1, y1, t) {
    const dx = 2 * (1 - t) * (cx - x0) + 2 * t * (x1 - cx);
    const dy = 2 * (1 - t) * (cy - y0) + 2 * t * (y1 - cy);
    return (Math.atan2(dy, dx) * 180) / Math.PI;
  }

  function buildToran() {
    const host = document.getElementById('toran');
    if (!host) return;
    const W = 1440;
    const swags = 6;
    const sw = W / swags;
    const flowerColors = ['#e8892a', '#f4a63a', '#d9741c', '#f6b24a'];
    const out = [];

    out.push('<svg viewBox="0 0 1440 190" preserveAspectRatio="xMidYMin slice" aria-hidden="true" focusable="false">');
    out.push('<defs><linearGradient id="toranRod" x1="0" y1="0" x2="1" y2="0">');
    out.push('<stop offset="0" stop-color="#7d4f19"/><stop offset=".5" stop-color="#f7e3a6"/><stop offset="1" stop-color="#7d4f19"/>');
    out.push('</linearGradient></defs>');
    out.push('<rect x="0" y="0" width="1440" height="11" fill="url(#toranRod)"/>');
    out.push('<rect x="0" y="11" width="1440" height="3" fill="#651125" opacity=".7"/>');

    for (let sIdx = 0; sIdx < swags; sIdx++) {
      const x0 = sIdx * sw;
      const x1 = x0 + sw;
      const cx = x0 + sw / 2;
      const bottomY = 122 + (sIdx % 2 ? 7 : 0);
      const ctrlY = 2 * bottomY - 12;
      const dur = (5.4 + (sIdx % 3) * 0.7).toFixed(2);
      const delay = (sIdx * 0.28).toFixed(2);

      out.push(`<g class="toran__swag" style="--dur:${dur}s;--delay:${delay}s">`);
      out.push(`<path d="M ${x0} 12 Q ${cx} ${ctrlY} ${x1} 12" fill="none" stroke="#d2a04a" stroke-width="2.6" stroke-linecap="round"/>`);
      out.push(`<path d="M ${x0} 14 Q ${cx} ${ctrlY + 5} ${x1} 14" fill="none" stroke="#8e5f1f" stroke-width="1" opacity=".6"/>`);

      /* mango leaves tucked along the string */
      [0.175, 0.395, 0.615, 0.835].forEach(function (t, li) {
        const p = quadPoint(x0, 12, cx, ctrlY, x1, 12, t);
        const ang = quadAngle(x0, 12, cx, ctrlY, x1, 12, t);
        out.push(
          `<ellipse cx="${p[0].toFixed(1)}" cy="${(p[1] + 7).toFixed(1)}" rx="11" ry="4.6" ` +
          `transform="rotate(${ang.toFixed(1)} ${p[0].toFixed(1)} ${(p[1] + 7).toFixed(1)})" ` +
          `fill="${li % 2 ? '#2f6b3a' : '#3d8048'}" stroke="#1f4a29" stroke-width=".8" opacity=".92"/>`
        );
      });

      /* marigold flowers */
      [0.1, 0.21, 0.32, 0.43, 0.57, 0.68, 0.79, 0.9].forEach(function (t, fi) {
        const p = quadPoint(x0, 12, cx, ctrlY, x1, 12, t);
        const col = flowerColors[(sIdx * 2 + fi) % flowerColors.length];
        const r = 9.4 + ((sIdx + fi) % 3) * 1.2;
        const rot = (sIdx * 23 + fi * 41) % 360;
        out.push(`<g transform="translate(${p[0].toFixed(1)} ${p[1].toFixed(1)}) rotate(${rot})">`);
        /* little leaf behind */
        out.push('<ellipse cx="0" cy="-2" rx="14" ry="6" fill="#2f6b3a" opacity=".75"/>');
        out.push(`<circle r="${r.toFixed(1)}" fill="${col}" stroke="#b85f14" stroke-width="1"/>`);
        out.push(`<circle r="${(r * 0.62).toFixed(1)}" fill="#f7b64d" opacity=".6"/>`);
        out.push(`<circle r="${(r * 0.3).toFixed(1)}" fill="#a34a10" opacity=".9"/>`);
        out.push('</g>');
      });

      /* centre tassel */
      const cyB = bottomY + 4;
      out.push(`<line x1="${cx}" y1="${cyB}" x2="${cx}" y2="${cyB + 26}" stroke="#d2a04a" stroke-width="2"/>`);
      out.push(`<circle cx="${cx}" cy="${cyB + 32}" r="5.5" fill="#e3ba64" stroke="#8e5f1f" stroke-width="1"/>`);
      out.push(`<path d="M ${cx - 8} ${cyB + 40} Q ${cx} ${cyB + 56} ${cx + 8} ${cyB + 40} Z" fill="#b9832f" stroke="#7d4f19" stroke-width="1"/>`);
      out.push(`<circle cx="${cx}" cy="${cyB + 61}" r="3" fill="#f0d38a"/>`);
      out.push(`<path d="M ${cx - 4} ${cyB + 66} L ${cx} ${cyB + 78} L ${cx + 4} ${cyB + 66} Z" fill="#e8892a"/>`);

      /* gold medallion at each swag joint */
      out.push(`<circle cx="${x0}" cy="12" r="8" fill="#e3ba64" stroke="#8e5f1f" stroke-width="1.2"/>`);
      out.push(`<circle cx="${x0}" cy="12" r="3" fill="#651125"/>`);
      if (sIdx === swags - 1) {
        out.push(`<circle cx="${x1}" cy="12" r="8" fill="#e3ba64" stroke="#8e5f1f" stroke-width="1.2"/>`);
        out.push(`<circle cx="${x1}" cy="12" r="3" fill="#651125"/>`);
      }
      out.push('</g>');
    }

    out.push('</svg>');
    host.innerHTML = out.join('');
  }

  /* ───────────── HERO STARS ───────────── */
  function buildStars() {
    const host = document.getElementById('heroStars');
    if (!host) return;
    const frag = document.createDocumentFragment();
    for (let i = 0; i < 32; i++) {
      const s = document.createElement('span');
      s.className = 'star';
      const size = (2 + Math.random() * 2.2).toFixed(1);
      s.style.left = (Math.random() * 100).toFixed(2) + '%';
      s.style.top = (Math.random() * 82).toFixed(2) + '%';
      s.style.width = size + 'px';
      s.style.height = size + 'px';
      s.style.setProperty('--dur', (2.4 + Math.random() * 3.4).toFixed(2) + 's');
      s.style.setProperty('--delay', (Math.random() * 4.5).toFixed(2) + 's');
      frag.appendChild(s);
    }
    host.appendChild(frag);
  }

  /* ───────────── SCROLL REVEALS + TITLE WORD SPLIT ───────────── */
  function splitIntoWords(node, target) {
    if (node.nodeType === Node.TEXT_NODE) {
      const parts = node.textContent.split(/\s+/).filter(Boolean);
      parts.forEach(function (part, idx) {
        if (idx > 0) target.appendChild(document.createTextNode(' '));
        const word = document.createElement('span');
        word.className = 'word';
        const inner = document.createElement('span');
        inner.className = 'word__inner';
        inner.textContent = part;
        word.appendChild(inner);
        target.appendChild(word);
      });
      if (/\s$/.test(node.textContent) && parts.length) {
        target.appendChild(document.createTextNode(' '));
      }
    } else if (node.nodeType === Node.ELEMENT_NODE) {
      if (node.tagName === 'BR') {
        target.appendChild(document.createElement('br'));
        return;
      }
      const clone = node.cloneNode(false);
      target.appendChild(clone);
      Array.from(node.childNodes).forEach(function (child) {
        splitIntoWords(child, clone);
      });
    }
  }

  function initReveals() {
    const titles = Array.from(document.querySelectorAll('.section-title[data-reveal="title"]'));
    titles.forEach(function (title) {
      const frag = document.createDocumentFragment();
      Array.from(title.childNodes).forEach(function (node) {
        splitIntoWords(node, frag);
      });
      title.replaceChildren(frag);
      title.classList.add('is-split');
      title.querySelectorAll('.word__inner').forEach(function (inner, i) {
        inner.style.setProperty('--word-delay', (0.08 + i * 0.065).toFixed(3) + 's');
      });
    });

    const items = Array.from(document.querySelectorAll('[data-reveal]'));
    if (prefersReduced || !('IntersectionObserver' in window)) {
      items.forEach(function (el) { el.classList.add('is-in'); });
      return { start: function () {} };
    }

    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -7% 0px' });

    let started = false;
    return {
      start: function () {
        if (started) return;
        started = true;
        requestAnimationFrame(function () {
          items.forEach(function (el) {
            if (!el.classList.contains('is-in')) observer.observe(el);
          });
        });
      }
    };
  }

  /* ───────────── PRELOADER ───────────── */
  function initPreloader(reveals) {
    const preloader = document.getElementById('preloader');
    if (!preloader) return;

    const bar = document.getElementById('preloaderBar');
    const pct = document.getElementById('preloaderPct');
    const skip = document.getElementById('skipIntro');
    const replay = document.getElementById('replayIntro');
    const mandalaHost = document.getElementById('preloaderMandala');
    const MIN = 2900;

    buildMandala(mandalaHost, { petals: 24, mid: 16, inner: 12 });

    let runId = 0;
    let revealsStarted = false;

    function setProgress(value) {
      const v = Math.max(0, Math.min(100, value));
      if (bar) bar.style.width = v.toFixed(1) + '%';
      if (pct) pct.textContent = Math.round(v) + '%';
    }

    function startReveals() {
      if (revealsStarted) return;
      revealsStarted = true;
      if (prefersReduced) return;
      setTimeout(function () { reveals.start(); }, 240);
    }

    function finish(run) {
      if (run !== runId) return;
      setProgress(100);
      preloader.classList.add('is-opening');
      preloader.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('is-loading');
      document.body.classList.add('is-ready');
      startReveals();
      document.dispatchEvent(new CustomEvent('intro:done'));
      setTimeout(function () {
        if (run === runId) preloader.classList.add('is-hidden');
      }, 1500);
    }

    function runIntro() {
      const run = ++runId;
      preloader.classList.remove('is-hidden', 'is-opening', 'is-drawing');
      preloader.removeAttribute('aria-hidden');
      setProgress(0);
      document.body.classList.add('is-loading');
      document.body.classList.remove('is-ready');

      if (prefersReduced) {
        preloader.classList.add('is-hidden');
        preloader.setAttribute('aria-hidden', 'true');
        setProgress(100);
        document.body.classList.remove('is-loading');
        document.body.classList.add('is-ready');
        startReveals();
        document.dispatchEvent(new CustomEvent('intro:done'));
        return;
      }

      /* force reflow so the drawing transitions restart cleanly on replay */
      void preloader.offsetWidth;
      preloader.classList.add('is-drawing');

      const start = performance.now();
      let lastP = -1;

      function tick(now) {
        if (run !== runId) return;
        const elapsed = now - start;
        let p;
        if (elapsed < MIN) {
          const t = elapsed / MIN;
          p = 90 * (1 - Math.pow(1 - t, 2.2));
        } else {
          const extra = elapsed - MIN;
          if (fontsSettled) {
            p = 90 + Math.min(10, extra / 55);
          } else {
            p = 90 + Math.min(4, extra / 180);
          }
          if (extra > 1700) p = 100;
        }
        if (p >= 99.6) p = 100;
        if (p > lastP) {
          lastP = p;
          setProgress(p);
        }
        if (p >= 100) {
          finish(run);
          return;
        }
        requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    }

    function skipIntro() {
      if (preloader.classList.contains('is-hidden') || preloader.classList.contains('is-opening')) return;
      runId++;
      setProgress(100);
      finish(runId);
    }

    if (skip) skip.addEventListener('click', skipIntro);

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !preloader.classList.contains('is-hidden') && !preloader.classList.contains('is-opening')) {
        skipIntro();
      }
    });

    if (replay) {
      replay.addEventListener('click', function () {
        if (!preloader.classList.contains('is-hidden')) return;
        const html = document.documentElement;
        const prevBehavior = html.style.scrollBehavior;
        html.style.scrollBehavior = 'auto';
        window.scrollTo(0, 0);
        html.style.scrollBehavior = prevBehavior;
        runIntro();
      });
    }

    runIntro();
  }

  /* ───────────── MOBILE MENU ───────────── */
  function initMobileMenu() {
    const toggle = document.getElementById('navToggle');
    const menu = document.getElementById('mobileMenu');
    if (!toggle || !menu) return;
    const links = Array.from(menu.querySelectorAll('a'));
    let isOpen = false;

    function setOpen(open, returnFocus) {
      isOpen = open;
      menu.classList.toggle('is-open', open);
      toggle.classList.toggle('is-open', open);
      menu.setAttribute('aria-hidden', open ? 'false' : 'true');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      document.body.classList.toggle('menu-open', open);
      if (open) {
        setTimeout(function () {
          const first = menu.querySelector('a');
          if (first && isOpen) first.focus({ preventScroll: true });
        }, 380);
      } else if (returnFocus !== false) {
        toggle.focus({ preventScroll: true });
      }
    }

    toggle.addEventListener('click', function () { setOpen(!isOpen); });

    links.forEach(function (link) {
      link.addEventListener('click', function (e) {
        e.preventDefault();
        const targetSel = link.dataset.target || link.getAttribute('href');
        const target = targetSel ? document.querySelector(targetSel) : null;
        setOpen(false, false);
        if (target) {
          setTimeout(function () {
            target.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
            if (history.replaceState) history.replaceState(null, '', targetSel);
          }, 90);
        }
      });
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && isOpen) setOpen(false);
    });

    menu.addEventListener('keydown', function (e) {
      if (e.key !== 'Tab' || !isOpen) return;
      const focusables = [toggle].concat(links);
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    });

    const desktop = window.matchMedia('(min-width: 981px)');
    const onChange = function (e) { if (e.matches && isOpen) setOpen(false, false); };
    if (desktop.addEventListener) desktop.addEventListener('change', onChange);
    else if (desktop.addListener) desktop.addListener(onChange);
  }

  /* ───────────── COUNTDOWN ───────────── */
  function initCountdown() {
    const root = document.getElementById('countdownTimer');
    if (!root) return;
    const target = new Date(document.body.dataset.weddingDate || '2027-01-29T00:00:00+05:30').getTime();
    const els = {
      days: document.getElementById('cdDays'),
      hours: document.getElementById('cdHours'),
      minutes: document.getElementById('cdMinutes'),
      seconds: document.getElementById('cdSeconds')
    };
    /* navbar countdown mirrors the section timer */
    const navEls = {
      days: document.querySelector('.nav-countdown [data-cd="days"]'),
      hours: document.querySelector('.nav-countdown [data-cd="hours"]'),
      minutes: document.querySelector('.nav-countdown [data-cd="minutes"]'),
      seconds: document.querySelector('.nav-countdown [data-cd="seconds"]')
    };
    const muhurat = document.getElementById('countdownMuhurat');
    root.setAttribute('aria-live', 'off');
    const prev = {};
    let done = false;

    function tick() {
      const diff = target - Date.now();
      let vals;
      if (diff <= 0) {
        vals = { days: 0, hours: 0, minutes: 0, seconds: 0 };
        done = true;
        if (muhurat) muhurat.textContent = 'The celebrations have begun — thank you for being part of our joy.';
      } else {
        const total = Math.floor(diff / 1000);
        vals = {
          days: Math.floor(total / 86400),
          hours: Math.floor((total % 86400) / 3600),
          minutes: Math.floor((total % 3600) / 60),
          seconds: total % 60
        };
      }
      Object.keys(els).forEach(function (key) {
        const el = els[key];
        if (!el) return;
        const text = String(vals[key]).padStart(2, '0');
        if (el.textContent !== text) {
          el.textContent = text;
          if (prev[key] !== undefined && !prefersReduced && key !== 'days') {
            el.classList.remove('is-ticking');
            void el.offsetWidth;
            el.classList.add('is-ticking');
          }
          prev[key] = text;
        }
        const navEl = navEls[key];
        if (navEl && navEl.textContent !== text) navEl.textContent = text;
      });
    }

    tick();
    if (!done) setInterval(tick, 1000);
  }

  /* ───────────── CALENDAR (ICS) ───────────── */
  function foldLine(line) {
    if (line.length <= 75) return line;
    let out = '';
    let rest = line;
    let first = true;
    while (rest.length > 0) {
      const limit = first ? 75 : 74;
      out += (first ? '' : '\r\n ') + rest.slice(0, limit);
      rest = rest.slice(limit);
      first = false;
    }
    return out;
  }

  function buildICS() {
    const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');
    const lines = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Sahil and Bhumi//Wedding Invitation//EN',
      'CALSCALE:GREGORIAN',
      'METHOD:PUBLISH',
      'BEGIN:VEVENT',
      'UID:sahil-bhumi-shubh-vivah-2027@shubh-vivah',
      'DTSTAMP:' + stamp,
      'DTSTART;VALUE=DATE:20270129',
      'SUMMARY:Shubh Vivah — Sahil & Bhumi',
      'LOCATION:Paliba Farm\\, Opposite Sudarshan Sanket\\, Jagatpur–Chenpur Road\\, Chenpur\\, Ahmedabad\\, Gujarat 382470\\, India',
      'DESCRIPTION:With the blessings of Shri Chamunda Mataji and Shri Ganesha\\, Sahil Padhiyar and Bhumi Darji invite you to celebrate their Shubh Vivah.\\nDress code: Traditional Gujarati festive attire.\\n#SahilWedsBhumi',
      'BEGIN:VALARM',
      'TRIGGER:-P1D',
      'ACTION:DISPLAY',
      'DESCRIPTION:Shubh Vivah of Sahil and Bhumi tomorrow',
      'END:VALARM',
      'END:VEVENT',
      'BEGIN:VEVENT',
      'UID:sahil-bhumi-satkar-bhoj-2027@shubh-vivah',
      'DTSTAMP:' + stamp,
      'DTSTART:20270130T133000Z',
      'DTEND:20270130T183000Z',
      'SUMMARY:Satkar Bhoj — Sahil & Bhumi',
      'LOCATION:Paliba Farm\\, Opposite Sudarshan Sanket\\, Jagatpur–Chenpur Road\\, Chenpur\\, Ahmedabad\\, Gujarat 382470\\, India',
      'DESCRIPTION:Satkar Bhoj (Reception dinner) to celebrate the newlyweds.\\n7:00 PM onwards.\\nDress code: Festive finery.\\n#SahilWedsBhumi',
      'BEGIN:VALARM',
      'TRIGGER:-P1D',
      'ACTION:DISPLAY',
      'DESCRIPTION:Satkar Bhoj of Sahil and Bhumi tomorrow',
      'END:VALARM',
      'END:VEVENT',
      'END:VCALENDAR'
    ];
    return lines.map(foldLine).join('\r\n') + '\r\n';
  }

  function downloadICS() {
    const blob = new Blob([buildICS()], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Sahil-Bhumi-Wedding.ics';
    a.rel = 'noopener';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
  }

  function initCalendar() {
    ['addToCalendar', 'addToCalendarSuccess'].forEach(function (id) {
      const btn = document.getElementById(id);
      if (btn) btn.addEventListener('click', downloadICS);
    });
  }

  /* ───────────── PETAL CANVAS ───────────── */
  function initPetals() {
    const canvas = document.getElementById('petalCanvas');
    if (!canvas || prefersReduced) return { burst: function () {}, enable: function () {} };
    const ctx = canvas.getContext('2d');
    if (!ctx) return { burst: function () {}, enable: function () {} };

    const COLORS = ['#e8892a', '#f2a23a', '#d9741c', '#e98d96', '#d46a7a', '#e3ba64', '#f0d38a', '#fff1d6'];
    let w = 0, h = 0, dpr = 1;
    let running = false, enabled = false, rafId = null, last = 0;
    const ambient = [];
    const bursts = [];

    function makeAmbient(initial) {
      return {
        x: Math.random() * w,
        y: initial ? Math.random() * h : -24 - Math.random() * 70,
        size: 5 + Math.random() * 6,
        color: COLORS[(Math.random() * COLORS.length) | 0],
        vy: 18 + Math.random() * 28,
        drift: (Math.random() - 0.5) * 16,
        rot: Math.random() * Math.PI * 2,
        vr: (Math.random() - 0.5) * 0.9,
        sway: 10 + Math.random() * 24,
        phase: Math.random() * Math.PI * 2,
        swaySpeed: 0.4 + Math.random() * 0.6,
        alpha: 0.42 + Math.random() * 0.34
      };
    }

    function ensureAmbient() {
      const target = w < 600 ? 13 : w < 1000 ? 19 : 27;
      while (ambient.length < target) ambient.push(makeAmbient(true));
      if (ambient.length > target) ambient.length = target;
    }

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ensureAmbient();
    }

    function drawPetal(p) {
      const s = p.size;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.globalAlpha = p.alpha;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.moveTo(0, -s);
      ctx.bezierCurveTo(s * 0.95, -s * 0.55, s * 0.72, s * 0.75, 0, s);
      ctx.bezierCurveTo(-s * 0.72, s * 0.75, -s * 0.95, -s * 0.55, 0, -s);
      ctx.fill();
      ctx.globalAlpha = p.alpha * 0.35;
      ctx.fillStyle = '#fff7e0';
      ctx.beginPath();
      ctx.ellipse(-s * 0.22, -s * 0.15, s * 0.22, s * 0.5, -0.25, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    function frame(now) {
      if (!running) return;
      const dt = Math.min(0.05, (now - last) / 1000 || 0);
      last = now;
      ctx.clearRect(0, 0, w, h);

      for (let i = 0; i < ambient.length; i++) {
        const p = ambient[i];
        p.y += p.vy * dt;
        p.phase += p.swaySpeed * dt;
        p.x += (p.drift + Math.sin(p.phase) * p.sway) * dt;
        p.rot += p.vr * dt;
        if (p.y > h + 26) {
          Object.assign(p, makeAmbient(false));
          p.x = Math.random() * w;
        }
        if (p.x < -30) p.x = w + 20;
        else if (p.x > w + 30) p.x = -20;
        drawPetal(p);
      }

      for (let i = bursts.length - 1; i >= 0; i--) {
        const b = bursts[i];
        b.life += dt;
        if (b.life > b.maxLife) {
          bursts.splice(i, 1);
          continue;
        }
        b.x += b.vx * dt;
        b.y += b.vy * dt;
        b.vy += 230 * dt;
        b.vx *= 1 - Math.min(1, 1.1 * dt);
        b.rot += b.vr * dt;
        b.alpha = Math.max(0, 1 - b.life / b.maxLife);
        drawPetal(b);
      }

      rafId = requestAnimationFrame(frame);
    }

    function start() {
      if (running || !enabled) return;
      running = true;
      last = performance.now();
      rafId = requestAnimationFrame(frame);
    }

    function stop() {
      running = false;
      if (rafId) cancelAnimationFrame(rafId);
      rafId = null;
    }

    function enable() {
      if (enabled) return;
      enabled = true;
      resize();
      start();
    }

    function burst(x, y, count) {
      if (!enabled) return;
      const total = count || 42;
      for (let i = 0; i < total; i++) {
        const ang = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 1.35;
        const speed = 180 + Math.random() * 380;
        bursts.push({
          x: x + (Math.random() - 0.5) * 50,
          y: y + (Math.random() - 0.5) * 24,
          vx: Math.cos(ang) * speed,
          vy: Math.sin(ang) * speed,
          size: 5 + Math.random() * 7,
          color: COLORS[(Math.random() * COLORS.length) | 0],
          rot: Math.random() * Math.PI * 2,
          vr: (Math.random() - 0.5) * 7,
          life: 0,
          maxLife: 1.3 + Math.random() * 0.9,
          alpha: 1
        });
      }
      start();
    }

    window.addEventListener('resize', resize, { passive: true });
    document.addEventListener('intro:done', enable);
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) stop();
      else if (enabled) start();
    });

    return { burst: burst, enable: enable };
  }

  /* ───────────── RSVP ───────────── */
  function initRSVP(petals) {
    const form = document.getElementById('rsvpForm');
    if (!form) return;
    const success = document.getElementById('rsvpSuccess');
    const successTitle = document.getElementById('rsvpSuccessTitle');
    const successMessage = document.getElementById('rsvpSuccessMessage');
    const again = document.getElementById('rsvpAgain');
    const card = form.closest('.rsvp__card') || form;
    const nameField = document.getElementById('rsvpName');
    const contactField = document.getElementById('rsvpContact');

    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    const phoneRe = /^[+\d][\d\s\-().]{6,}$/;

    function setError(field, on, message) {
      if (!field) return;
      const wrap = field.closest('.field');
      if (!wrap) return;
      wrap.classList.toggle('has-error', on);
      field.setAttribute('aria-invalid', on ? 'true' : 'false');
      if (message) {
        const err = wrap.querySelector('.field__error');
        if (err) err.textContent = message;
      }
    }

    function validateName() {
      const value = nameField ? nameField.value.trim() : '';
      const ok = value.length >= 2;
      setError(nameField, !ok, 'Please tell us your name.');
      return ok;
    }

    function validateContact() {
      const value = contactField ? contactField.value.trim() : '';
      let ok = false;
      let message = 'Please share a phone number or email.';
      if (value) {
        ok = emailRe.test(value) || phoneRe.test(value);
        if (!ok) message = 'That doesn’t look like a phone number or email.';
      }
      setError(contactField, !ok, message);
      return ok;
    }

    if (nameField) {
      nameField.addEventListener('input', function () {
        if (nameField.closest('.field').classList.contains('has-error')) validateName();
      });
    }
    if (contactField) {
      contactField.addEventListener('input', function () {
        if (contactField.closest('.field').classList.contains('has-error')) validateContact();
      });
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const nameOk = validateName();
      const contactOk = validateContact();
      if (!nameOk) {
        if (nameField) nameField.focus();
        return;
      }
      if (!contactOk) {
        if (contactField) contactField.focus();
        return;
      }

      const data = new FormData(form);
      const name = String(data.get('name') || '').trim();
      const firstName = name.split(/\s+/)[0] || 'friend';
      const attending = data.get('attending') === 'yes';
      const guests = String(data.get('guests') || '1');
      const eventsVal = String(data.get('events') || 'all');

      const eventsMap = {
        all: 'all celebrations',
        wedding: 'the wedding ceremony',
        reception: 'the Satkar Bhoj (reception)'
      };
      const eventsText = eventsMap[eventsVal] || 'the celebrations';
      const guestText = guests === '1' ? 'just yourself' : guests === '5+' ? 'a party of 5 or more' : guests + ' guests';

      if (attending) {
        successTitle.textContent = 'Dhanyavaad, ' + firstName + '!';
        successMessage.textContent =
          'Your blessings mean the world to us. We have joyfully noted your RSVP for ' +
          guestText + ', joining us for ' + eventsText +
          '. We can’t wait to celebrate with you in Ahmedabad!';
      } else {
        successTitle.textContent = 'With love & gratitude';
        successMessage.textContent =
          'Thank you for letting us know, ' + firstName +
          '. You will be dearly missed, but your love and blessings will be with us every step of the way.';
      }

      form.hidden = true;
      success.hidden = false;
      if (successTitle) successTitle.focus({ preventScroll: false });

      if (attending && petals) {
        const rect = card.getBoundingClientRect();
        petals.burst(rect.left + rect.width / 2, Math.max(140, rect.top + Math.min(rect.height * 0.35, window.innerHeight * 0.45)), 46);
      }
    });

    if (again) {
      again.addEventListener('click', function () {
        success.hidden = true;
        form.hidden = false;
        if (nameField) nameField.focus({ preventScroll: false });
      });
    }
  }

  /* ───────────── HERO MOUSE PARALLAX ───────────── */
  function initHeroParallax() {
    if (prefersReduced) return;
    const hero = document.getElementById('home');
    if (!hero) return;
    const art = hero.querySelector('.couple-svg');
    if (!art) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    let tx = 0, ty = 0, cx = 0, cy = 0, raf = null;

    function render() {
      cx += (tx - cx) * 0.08;
      cy += (ty - cy) * 0.08;
      art.style.setProperty('--mx', cx.toFixed(3));
      art.style.setProperty('--my', cy.toFixed(3));
      if (Math.abs(tx - cx) > 0.001 || Math.abs(ty - cy) > 0.001) {
        raf = requestAnimationFrame(render);
      } else {
        raf = null;
      }
    }

    hero.addEventListener('pointermove', function (e) {
      const r = hero.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
      if (!raf) raf = requestAnimationFrame(render);
    });

    hero.addEventListener('pointerleave', function () {
      tx = 0;
      ty = 0;
      if (!raf) raf = requestAnimationFrame(render);
    });
  }

  /* ───────────── SCROLL: HEADER, PROGRESS, PARALLAX, TIMELINE, NAV ───────────── */
  function initScrollEffects() {
    const header = document.getElementById('siteHeader');
    const progressEl = document.querySelector('#scrollProgress span');
    const timeline = document.getElementById('timeline');
    const fill = document.getElementById('timelineFill');
    const cards = Array.from(document.querySelectorAll('.event-card'));
    const navLinks = Array.from(document.querySelectorAll('.nav__link[href^="#"]')).filter(function (a) {
      return !a.classList.contains('nav__link--cta');
    });
    const sections = navLinks.map(function (a) {
      return document.querySelector(a.getAttribute('href'));
    }).filter(Boolean);
    const parallaxEls = Array.from(document.querySelectorAll('[data-parallax]'));
    const bases = new Map();
    let ticking = false;

    function clamp(v, min, max) { return Math.min(max, Math.max(min, v)); }

    function measure() {
      parallaxEls.forEach(function (el) {
        el.style.setProperty('--py', '0px');
        const host = el.closest('section, footer') || el;
        const rect = host.getBoundingClientRect();
        bases.set(el, rect.top + (window.scrollY || window.pageYOffset || 0));
      });
    }

    function update() {
      ticking = false;
      const y = window.scrollY || window.pageYOffset || 0;
      const vh = window.innerHeight;
      const doc = document.documentElement;
      const max = Math.max(1, doc.scrollHeight - vh);

      if (progressEl) progressEl.style.transform = 'scaleX(' + clamp(y / max, 0, 1).toFixed(4) + ')';
      if (header) header.classList.toggle('is-scrolled', y > 24);

      if (!prefersReduced) {
        parallaxEls.forEach(function (el) {
          const base = bases.get(el) || 0;
          const speed = parseFloat(el.dataset.parallax) || 0;
          const offset = (y - base) * speed;
          el.style.setProperty('--py', offset.toFixed(1) + 'px');
        });
      }

      if (timeline && fill) {
        const rect = timeline.getBoundingClientRect();
        const startY = vh * 0.8;
        const endY = vh * 0.55;
        const total = startY - endY + rect.height;
        const p = clamp((startY - rect.top) / total, 0, 1);
        fill.style.height = (p * 100).toFixed(1) + '%';
      }

      if (cards.length) {
        let best = null;
        let bestDist = Infinity;
        const mid = vh * 0.5;
        cards.forEach(function (card) {
          const r = card.getBoundingClientRect();
          if (r.bottom < vh * 0.12 || r.top > vh * 0.88) {
            card.classList.remove('is-active');
            return;
          }
          const center = r.top + r.height / 2;
          const dist = Math.abs(center - mid);
          if (dist < bestDist) {
            bestDist = dist;
            best = card;
          }
        });
        cards.forEach(function (card) {
          card.classList.toggle('is-active', card === best);
        });
      }

      let currentId = '';
      sections.forEach(function (sec) {
        if (sec.getBoundingClientRect().top <= vh * 0.38) currentId = sec.id;
      });
      navLinks.forEach(function (a) {
        a.classList.toggle('is-active', a.getAttribute('href') === '#' + currentId);
      });
    }

    function requestUpdate() {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    }

    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', function () {
      measure();
      requestUpdate();
    }, { passive: true });

    document.addEventListener('intro:done', function () {
      measure();
      requestUpdate();
    });

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () {
        measure();
        requestUpdate();
      });
    }
    window.addEventListener('load', function () {
      measure();
      requestUpdate();
    });

    measure();
    update();
  }

  /* ───────────── BOOT ───────────── */
  function boot() {
    /* decorative generated artwork */
    document.querySelectorAll('[data-mandala]').forEach(function (host) {
      const variant = host.dataset.mandala;
      if (variant === 'menu') buildMandala(host, { petals: 20, mid: 14, inner: 10 });
      else buildMandala(host, { petals: 24, mid: 16, inner: 12 });
    });
    buildToran();
    buildStars();

    const reveals = initReveals();
    const petals = initPetals();

    initMobileMenu();
    initCountdown();
    initCalendar();
    initRSVP(petals);
    initHeroParallax();
    initScrollEffects();
    initPreloader(reveals);
  }

  /* fail-safe: never leave the visitor trapped behind the preloader */
  window.addEventListener('error', function () {
    const pre = document.getElementById('preloader');
    if (pre && !pre.classList.contains('is-opening') && !pre.classList.contains('is-hidden')) {
      pre.classList.add('is-hidden');
      document.body.classList.remove('is-loading');
      document.body.classList.add('is-ready');
      document.querySelectorAll('[data-reveal]').forEach(function (el) { el.classList.add('is-in'); });
    }
  });

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(function () { fontsSettled = true; }).catch(function () { fontsSettled = true; });
    setTimeout(function () { fontsSettled = true; }, 3200);
  } else {
    fontsSettled = true;
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
