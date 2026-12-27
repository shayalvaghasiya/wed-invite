# 🌿 Garden of Gods — Sahil ♥ Bhumi Wedding Invitation Redesign

## Theme (user-confirmed)
**Garden of Gods** — a light, airy royal garden at golden hour:
- Ivory base `#fbf3e3`, cream `#f4e6cc`
- Peacock emerald `#0e6b69` / deep emerald `#0f4a3d` (primary dark)
- Marigold saffron `#e8892a` / marigold `#f4a63a` (accent)
- Antique gold `#b9832f`, champagne gold `#e3ba64`
- Lotus rose `#e98d96` (tiny accent)
- Divinity: Ganesha murti, sacred geometry mandalas, mantras in Gujarati/Sanskrit

**Layout (user-confirmed):** immersive per-event sections — each of the 8 events is a full-width, viewport-height cinematic panel with its own unique animated background + a small "Day" header chip.

## Approach
Full vanilla rebuild (no build step, matches existing stack). Rewrite all three files:
- `index.html` — new structure + all pasted content, accurate names/places/dates
- `styles.css` — new Garden-of-Gods design system, per-event animation CSS
- `script.js` — reuse proven logic (mandala/toran generators, preloader, reveals, countdown, ICS, RSVP, mobile menu, petals) + new per-event particle/canvas engine

Keep assets: `assets/couple.jpg`, `assets/ganesha.jpg`. Keep Google Fonts (Cinzel Decorative, Cormorant Garamond, Great Vibes, Noto Serif Gujarati, Tiro Devanagari Hindi).

## Page structure (top → bottom)
1. **Preloader** — garden re-skin: marigold swags + Ganesha emblem + lotus bloom progress, curtain open.
2. **Header/nav** — brand crest (S& B), live countdown pill, links (Invocation · Couple · Celebrations · Venue · RSVP), mobile menu.
3. **Hero** — golden-hour garden: ivory→saffron sky, large couple photo in a golden arch + Ganesha medallion, peacocks, marigold toran swags, falling petals canvas, 3 invocations (Chamunda Mataji, Ganesha, Dadima), names, date.
4. **Invocation** — Ganesha murti framed in gold + halo, the three mantras, Ganesha shloka + translation, "A Joyous Celebration of Love".
5. **Couple** — Sahil (groom card, parents) · seal (S & B, date) · Bhumi (bride card, parents); story/family timeline (Padhiar family, Darji family, two become one).
6. **Countdown** — Save the Date, timer to 29 Jan 2027, add-to-calendar (ICS).
7. **Celebrations — 8 immersive event panels** (see below).
8. **Venue** — Paliba Farm (arch illustration + full address, map/directions buttons, notes).
9. **RSVP** — form + validation + petal-burst success.
10. **Footer** — "With Love and Regards" (Family of Late Shri Ukaji Aslaji Padhiar; Shri Mehulbhai Babulal Padhiar and Family), Invitation-by address (8 Krishna Gopal Society, Gayatri Mandir Road, Ranip), phones, Sahil ♥ Bhumi · 29 January 2027.

## The 8 event panels (each = own section + own animated background)
Each panel: day chip + event number (01–08), event name, time, short evocative line, relevant icon.

| # | Event (day) | Time | Animated background |
|---|---|---|---|
| 01 | Ganesh Sthapana & Mandap Muhurat (Wed 27 Jan) | 8:00 AM | Sunrise saffron→ivory gradient, rotating mandala, incense smoke wisps rising (canvas) |
| 02 | Grah Shanti (Wed 27 Jan) | 10:00 AM | Soft dusk sky, 8–9 planets orbiting a radiant sun + twinkling stars (canvas orbit engine) |
| 03 | Patle Besvanu Muhurat (Wed 27 Jan) | 5:00 PM | Golden-hour gradient, rising steam + floating spice/leaf particles (canvas) |
| 04 | Raas Garba (Wed 27 Jan) | 9:00 PM | Deep indigo night, rotating dandiya sticks + pulsing concentric light rings to a beat (CSS + canvas glow) |
| 05 | Haldi Ceremony (Thu 28 Jan) | 10:30 AM | Radiant turmeric sunburst, rising turmeric dust + marigold petal rain (canvas) |
| 06 | Jaan Prasthan — procession departure (Thu 28 Jan) | 11:00 PM | Midnight garden, flickering torches/lanterns (CSS) + drifting fireflies + moving procession lights along a path (canvas) |
| 07 | Hasta Melap — Shubh Vivah / seven vows (Fri 29 Jan) | 10:00 AM | Ceremonial: sacred-fire glow at base, rising embers/sparks (canvas), rotating sacred mandala; the hero event — full wedding text, Vikram Samvat 2083 · Posh Vad 8, procession note (departs residence → Dudhwa, Tharad) |
| 08 | Reception Dinner (Sat 30 Jan) | 7:00 PM onwards | Elegant night garden: champagne bokeh orbs + twinkling string lights + sparkles (canvas + CSS) |

Day header chips: "Day 1 · Wednesday, 27 January 2027", "Day 2 · Thursday, 28 January 2027", "Day 3 · Friday, 29 January 2027", "Day 4 · Saturday, 30 January 2027".

## New JS engine (key piece)
- A shared `SectionFX` system: each event section gets its own `<canvas>` + config object (particle type, colors, velocity, count).
- Particle types: `smoke`, `orbit`, `spark/ember`, `dust`, `firefly`, `bokeh`, `petal`.
- `IntersectionObserver` starts/stops each section's rAF loop when it enters/leaves viewport (performance).
- `prefers-reduced-motion` → skip all canvases, show static styled backgrounds only.
- Keep existing petal canvas globally, keep `intro:done` gating.

## Content corrections vs current site (use the user's pasted info)
- Groom surname: **Padhiar** (not "Padhiyar"), per paste. Bride: **Darji**.
- "seven sacred vows" (current site wrongly says "four pheras").
- Full event list must include ALL 8 events above (current site only shows 2).
- Add Vikram Samvat 2083 · Posh Vad 8, Dudhwa (Tharad) procession note, all three invocations, reception "until arrival of all our guests".

## Accessibility & performance
- Skip link, aria labels, focus-visible, reduced-motion support, canvas paused off-screen, `prefers-reduced-motion` static fallback, semantic sections.
- All animations GPU-friendly (transform/opacity), lazy rAF.

## Acceptance
- Site renders the full pasted content accurately.
- 8 event panels each visibly animate with its own distinct background.
- Works at mobile + desktop; reduced-motion safe; no console errors.