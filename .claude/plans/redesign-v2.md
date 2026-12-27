# Redesign v2 — Sahil ♥ Bhumi Wedding Invitation

Follow-up to the v1 "Garden of Gods" design (already live). The user wants the site to feel
**richer, not simple**, with custom art and per-event cinematic backgrounds.

## Confirmed decisions (user answers)
1. **Replace Ganesha & couple images with custom SVG art** (no web fetch, no photos).
2. **Full-screen rotating circle**: a giant mandala fills the hero behind the arch, PLUS a faint
   slow-spinning ring follows the whole page in the background.
3. **Events**: remove the 4-card "Celebrations" overview grid — each event stays as its own
   full-screen immersive panel, shown once. Nav jumps straight to the first event panel.

## 1. Custom SVG art (the core of the redesign)

### A. `icon-ganesha` symbol — drawn vector Ganesha
New `<symbol id="icon-ganesha">` in the SVG sprite (`index.html`, viewBox ~0 0 200 200),
stylised with the site palette (gold `#e3ba64`/`#f0d38a` strokes, emerald accents, marigold
flourishes). Design: seated Ganesha — crown, tusked elephant head, curved trunk to one side,
large fan ears, 4 arms (axe + modak + varada mudra), paunch, lotus base, halo ring.
Works as a small medallion (36px) and large murti (350px).

**Replace all uses of `assets/ganesha.jpg`:**
- Preloader emblem → `<use href="#icon-ganesha">` inside the existing gold ring.
- Hero arch medallion (`<image ... ganesha.jpg clip-path=ganeshaClip>`) → inline `use` scaled
  into the circle; the `ganeshaClip` circle becomes the frame (unchanged geometry ~cx320 cy64 r38).
- Invocation murti → `<svg class="invocation__murti-art">` with `<use>` inside the existing
  gold-ring frame; keep halo + ring + lotuses.
- Footer ganesha → `<use>` version of the emblem.

### B. Animated couple (replaces `assets/couple.jpg` in the hero arch)
Remove `<image href="assets/couple.jpg">` + `photoFade` overlay; draw an inline SVG couple
**inside the existing archClip** (viewBox 0 0 640 780, arch interior from y≈96 to 700):
- Groom (left): cream-gold sherwani (reuse `sherwaniGrad`), maroon/gold turban
  (`turbanGrad`), warm face tone, folded-hands namaste, gold-necklace.
- Bride (right): emerald lehenga (`lehengaGrad`) with gold embroidery bands, dupatta over head,
  bindi, bangles, folded hands.
- Joint **jaimala garland** (+ floating marigold tips) between them.
- Base scene: glow behind the pair, diya + marigold petals on the floor, faint lotus.
- **CSS/SMIL animation** (class hooks on groups, driven by a new `.couple-anim` block in CSS):
  - gentle body sway (groom/bride groups bob up-down ~1.2s),
  - garland swing,
  - diya flame flicker,
  - twinkling sparkles,
  - few petals drifting.
- Existing `initHeroParallax()` still works (targets `.couple-svg`).
- Remove the photographer credit line in the footer (photo no longer used).

## 2. Remove preloader progress bar
- Delete `.preloader__progress` markup in `index.html`.
- In `script.js#initPreloader`: drop `preloaderBar`/`preloaderPct` lookups + `setProgress()`;
  keep timed gating (shorter MIN ≈ 2000ms), curtain open, skip/replay buttons (replay no longer
  resets a bar). `finish(immediate)` keeps `intro:done` event — petals etc. unaffected.
- Delete `.preloader__progress/__bar/__bar-fill/__pct` CSS; keep hint dots.

## 3. Full-screen rotating circle
- **Hero**: enlarge `.hero__mandala` to `width: min(200vmin, 1700px)` (covers whole viewport),
  keep slow `spin` (built-in on `.mandala` svg). Add a second decorative ring
  `.hero__cosmic-ring` (CSS border circle + dashed ring, `animation: spin` reverse, slower).
- **Whole page**: new fixed `.bg-mandala` element (first child of `<body>`, `z-index:-1` or
  behind content, `pointer-events:none`) — a huge centered circle built purely with CSS
  (conic ray petals + dashed ring) rotating ~240s, very low opacity so it ghosts through
  light and dark sections. Sections currently have opaque backgrounds; add a guard so it still
  reads (keep contact all along edges via hero + countdown/venue transparency where possible —
  low visual risk because opacities are ~0.04–0.08).

## 4. Events: remove overview cards, keep panels
- Delete `<section class="section celebrations" id="events">` (the 4 `.day-card` grid + header).
- Repoint nav + mobile-menu "Celebrations" links: `#events` → `#ganesh-sthapana` (first panel).
- Leave the 8 `.event-panel` full-screen sections as-is (they are the "separate, once" events).
- Remove now-dead `.celebrations`, `.celebrations__days`, `.day-card*` CSS (section 10).

## 5. Per-event backgrounds — richer, "not too simple"
Keep the SectionFX canvases (smoke/orbit/steam/bokeh/dust/firefly/ember) — they animate.
Add a **layered standout** to each panel (new CSS/inline decor inside each `.event-panel`):

| Event | New decor (layers behind/around text) |
|---|---|
| 01 Ganesh Sthapana (sunrise) | Big rising sun disc + rotating conic rays; marigold garland arcs top; diya row at base |
| 02 Grah Shanti (dusk) | Larger moon disc + soft glow; extra twinkling CSS stars; thin zodiac-style pointer ring |
| 03 Patle Besvanu (golden hour) | Low glowing sun + haze band; drifting dhoop-steam columns; hanging baskets top corners |
| 04 Raas Garba | Giant **Garba ring**: rotating dotted ring (dancers) + existing bokeh/rings/dandiya; diya row at base |
| 05 Haldi | Keep rays + dust canvas; add big turmeric heap glow + petal garland arcs; streaked sunwash |
| 06 Jaan Prasthan (midnight) | Crescent moon + stars; **procession silhouette strip** (SVG of figures with lanterns) sweeping across base; torches kept |
| 07 Hasta Melap (wedding/fire) | **Havan kund with layered CSS flames + smoke** at bottom center; ember canvas kept; sacred mandala brightened |
| 08 Reception (gala) | String lights kept; palm silhouettes in corners; big coupe-glass watermark; champagne sparkle layer |

Each "decor" is a `.event-panel__decor` element with a couple of CSS layers / small inline SVG —
GPU-friendly transforms, `prefers-reduced-motion` stops rotation/drift (respect existing
`.motion-off` patterns in section 17 of CSS).

## Files touched
- `index.html` — sprite additions (ganesha symbol, maybe `icon-diwa`, `icon-procession`),
  preloader block, hero arch art + medallion, invocation murti, footer, remove overview section,
  nav/menu link repoints, add `.bg-mandala`, per-event decor markup.
- `styles.css` — new ganesha/couple styles + keyframes, preloader progress removal,
  hero full-screen mandala + cosmic ring, `.bg-mandala`, event decor layers, remove
  celebrations-overview CSS, footer ganesha.
- `script.js` — preloader progress-strip, (optional) hook to pause whole-page ring on reduced
  motion; mandala builder untouched.

## Out of scope
- No new images, no network fetch, no build step. `assets/ganesha.jpg` & `assets/couple.jpg`
  remain on disk but unreferenced (kept for history).

## Acceptance
- Ganesha & couple are custom SVG; couple visibly animates (sway/garland/diya/sparkles/petals).
- Preloader opens with no progress bar/percentage.
- A rotating circle fills the hero; faint ring persists down the page.
- No multi-card overview — events are 8 separate full-screen panels, each richer/per-event themed.
- Reduced-motion + mobile sane; no console errors.
