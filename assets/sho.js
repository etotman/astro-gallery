/* "How the three colours are made": animated explainer for SHO pages (gallery.json "explainer": "sho").
   build.py puts <section class="shox"></section> on the page; this file draws everything into it.
   One map (where each glow comes from) + three looping atom animations (how each glow is made).
   "explainer": "ha-shock" (data-kind) = only the hydrogen part, for a supernova remnant: there the blast wave, not
   starlight, strips the electrons. Pauses off screen; starts paused, on a representative frame, with prefers-reduced-motion. */
(function () {
  const root = document.querySelector('.shox');
  if (!root) return;
  const SHOCK = root.dataset.kind === 'ha-shock';

  // true colours of the light, and the colour each channel gets in the SHO palette
  const C = {
    ha: { light: '#ff3b2f', shown: '#4fbf6a', name: 'green' },
    s2: { light: '#d8162c', shown: '#e0533a', name: 'red' },
    o3: { light: '#22e3c4', shown: '#3f86e0', name: 'blue' },
    uv: '#a88bff', e: '#f4f1ea', nuc: '#f1d39a', ring: 'rgba(231,228,220,.16)', text: '#bdb9b0', dim: '#77746e'
  };
  const PAN = [
    { key: 'ha', title: 'Hα · 656 nm', what: 'Hydrogen',
      cap: 'Ultraviolet light from the hot stars knocks hydrogen’s only electron away. When a free electron is caught again, it drops down the atom’s energy levels one step at a time. The step from level 3 to level 2 gives off red light at 656 nm, in about a hundred-millionth of a second on average. Hydrogen is most of the gas, so this glow traces the whole nebula.' },
    { key: 'o3', title: 'OIII · 501 nm', what: 'Oxygen missing two electrons',
      cap: 'Only the hottest stars give light strong enough to strip oxygen twice, so this ion lives close to them. A passing electron knocks it into an excited state: its outer electrons rearrange without leaving their shell. The way back breaks the usual rules for how atoms give off light, so it is called “forbidden” and takes about 40 seconds on average. In any denser gas another collision would take the energy first; in the near-vacuum of a nebula the ion waits, then gives off blue-green light at 501 nm.' },
    { key: 's2', title: 'SII · 672 nm', what: 'Sulfur missing one electron',
      cap: 'Near the stars sulfur would lose more electrons, so this ion survives only where the light is weakest: the outer rims and the edges of dense clouds. It glows the same way, excited by a passing electron and then a forbidden step back, but the wait averages up to an hour before it gives off deep red light at 672 nm.' }
  ];

  if (SHOCK) root.innerHTML = `
  <div class="shox-top"><h2>How hydrogen makes this light</h2>
    <button type="button" class="shox-play" aria-pressed="false">Pause</button></div>
  <p class="shox-intro">This picture shows one colour of light only: Hα, the deep red glow of hydrogen at 656 nm, drawn here in grey.
  In most nebulae ultraviolet light from hot young stars makes hydrogen glow. In the Veil a blast wave does it.</p>
  <div class="shox-cards">
    <figure class="shox-card"><figcaption class="shox-h"><span><b>Hα · 656 nm</b> Hydrogen</span>
      <span class="shox-chip"><i style="background:${C.ha.light}"></i>real colour <i style="background:#d8d8d8"></i>shown in grey</span></figcaption>
      <svg viewBox="0 0 320 190" role="img" aria-label="Animation: how hydrogen gives off light at 656 nm"></svg>
      <p>The blast wave slams into the thin gas between the stars and heats it so much that collisions knock hydrogen’s only electron
      away. Behind the wave the gas cools, and free electrons are caught again. Each one drops down the atom’s energy levels one step
      at a time. The step from level 3 to level 2 gives off red light at 656 nm, in about a hundred-millionth of a second on average.</p></figure></div>
  <p class="shox-aside"><b>Why it looks like threads.</b> The glowing layer behind the blast wave is thin, like a crumpled sheet. Where we
  look along a fold we see through a lot of glowing gas, and it shows as a bright thread. Where we look straight through the sheet
  it is faint.</p>
  <p class="shox-aside"><b>Lucky photons.</b> Each photon leaves its atom in a random direction, so the glow spreads out over a sphere
  thousands of light years across. The telescope's 36 cm mirror catches roughly 1 photon in 10<sup>41</sup>, about the odds of winning
  the Powerball jackpot almost five times in a row. The picture still fills in because the nebula sends out so many photons that even
  that tiny share adds up.</p>
  <p class="shox-foot">The atom is drawn the classic way, with the electron as a dot on rings. Really an electron is a spread-out
  wave of probability around the nucleus, not a dot going round; the light comes out when that cloud briefly sloshes between two states.</p>`;
  else root.innerHTML = `
  <div class="shox-top"><h2>How the three colours are made</h2>
    <button type="button" class="shox-play" aria-pressed="false">Pause</button></div>
  <p class="shox-intro">The young cluster’s hottest stars flood the gas with ultraviolet light, strong enough to strip electrons
  from atoms. Each filter catches the glow of one kind of atom, and which glow appears where depends on how strong that light still is.</p>
  <div class="shox-map"><svg viewBox="0 0 240 240" role="img" aria-label="Diagram: a star cluster in the centre of a glowing cloud; blue oxygen glow close to the stars, green hydrogen glow throughout, red sulfur glow at the outer rim and around dark clouds."></svg>
    <ul class="shox-legend">
      <li><i style="background:${C.o3.shown}"></i><b>OIII, close to the hottest stars.</b> Only there is the ultraviolet strong enough to strip oxygen twice.</li>
      <li><i style="background:${C.ha.shown}"></i><b>Hα, throughout.</b> Hydrogen is ionised wherever the starlight reaches.</li>
      <li><i style="background:${C.s2.shown}"></i><b>SII, at the edges.</b> Where the light is weakest and meets dense, dark clouds.</li>
    </ul></div>
  <div class="shox-cards">${PAN.map(p => `
    <figure class="shox-card"><figcaption class="shox-h"><span><b>${p.title}</b> ${p.what}</span>
      <span class="shox-chip"><i style="background:${C[p.key].light}"></i>real colour <i style="background:${C[p.key].shown}"></i>shown ${C[p.key].name}</span></figcaption>
      <svg viewBox="0 0 320 190" role="img" aria-label="Animation: how ${p.what.toLowerCase()} gives off light at ${p.title.split('· ')[1]}"></svg>
      <p>${p.cap}</p></figure>`).join('')}</div>
  <p class="shox-foot">The atoms are drawn the classic way, with electrons as dots on rings. Really each electron is a spread-out
  wave of probability around the nucleus, not a dot going round; the light comes out when that cloud briefly sloshes between two states.</p>
  <p class="shox-aside"><b>Lucky photons.</b> Each photon leaves its atom in a random direction, so the glow spreads out over a sphere
  thousands of light years across. The telescope's 36 cm mirror catches roughly 1 photon in 10<sup>42</sup>, about the odds of winning
  the Powerball jackpot five times in a row. The picture still fills in because the nebula sends out so many photons that even
  that tiny share adds up.</p>
  <p class="shox-aside"><b>The same trick, closer to home.</b> The green and red of an aurora are forbidden lines of oxygen too.
  The red one (630 nm) waits about 110 seconds, so it glows mostly above about 200 km, where the air is thin enough for the atom
  to finish waiting. That is why red auroras sit on top of the green.</p>
  <p class="shox-foot">Colours in the SHO image: SII as red, Hα as green, OIII as blue. The finished picture blends them, with the green pulled towards gold.</p>`;

  // ------------------------------------------------------------------ helpers
  const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
  const ease = x => { x = clamp(x); return x * x * (3 - 2 * x); };
  const seg = (t, a, b) => clamp((t - a) / (b - a));
  const f = n => n.toFixed(1);
  const wave = (x0, y, len, lam, amp, ph) => {                 // a light wave travelling to the right
    let d = '';
    for (let x = 0; x <= len; x += 2) d += `${x ? 'L' : 'M'}${f(x0 + x)},${f(y + amp * Math.sin((x - ph) / lam * 2 * Math.PI))}`;
    return d;
  };
  const photon = (x, y, col, lam, label, a = 1) => a <= 0 ? '' :
    `<g opacity="${f(a)}"><path d="${wave(x - 46, y, 46, lam, 5, x)}" fill="none" stroke="${col}" stroke-width="2.4" stroke-linecap="round"/>
     <path d="M${f(x + 2)},${f(y - 5)} L${f(x + 9)},${f(y)} L${f(x + 2)},${f(y + 5)}" fill="${col}"/>
     ${label ? `<text x="${f(x - 23)}" y="${f(y + 20)}" text-anchor="middle" class="lab" fill="${col}">${label}</text>` : ''}</g>`;
  const dot = (x, y, r = 4, a = 1) => `<circle cx="${f(x)}" cy="${f(y)}" r="${r}" fill="${C.e}" opacity="${f(a)}"/><circle cx="${f(x)}" cy="${f(y)}" r="${r * 2.4}" fill="${C.e}" opacity="${f(.12 * a)}"/>`;
  const step = (n, txt) => `<text x="12" y="20" class="step"><tspan class="num">${n}</tspan> ${txt}</text>`;
  const polar = (cx, cy, r, a) => [cx + r * Math.cos(a), cy + r * Math.sin(a)];

  // ------------------------------------------------------------------ hydrogen: recombination cascade
  const HC = [100, 112], HR = [0, 15, 29, 45, 62];
  function drawH(t) {                                         // loop 8 s
    const [cx, cy] = HC; let s = '';
    for (let n = 1; n <= 4; n++) s += `<circle cx="${cx}" cy="${cy}" r="${HR[n]}" fill="none" stroke="${C.ring}" stroke-dasharray="2 4"/>
      <text x="${f(cx + HR[n] * .74 + 3)}" y="${f(cy - HR[n] * .74 + 2)}" class="tiny">${n}</text>`;
    s += `<circle cx="${cx}" cy="${cy}" r="7" fill="${C.nuc}"/><text x="${cx}" y="${cy + 3.5}" class="nuc">${t < 1.4 || t > 7 ? 'H⁺' : 'H'}</text>`;
    // which ring and where: caught on 4, then 4->3->2->1
    const plan = [[1.4, 2.4, 4], [2.4, 2.7, 3.5], [2.7, 3.4, 3], [3.4, 3.7, 2.5], [3.7, 4.4, 2], [4.4, 4.7, 1.5], [4.7, 7.0, 1]];
    let r = null;
    for (const [a, b, n] of plan) if (t >= a && t < b) {
      if (Number.isInteger(n)) r = HR[n];
      else { const lo = Math.floor(n), k = ease(seg(t, a, b)); r = HR[lo + 1] + (HR[lo] - HR[lo + 1]) * k; }
    }
    const ang = -(t - 3.55) * 2.2;
    if (t < 1.4) {                                            // free electron comes in and is caught
      const k = ease(seg(t, 0, 1.4)), [ex, ey] = polar(cx, cy, HR[4], -(1.4 - 3.55) * 2.2);
      s += dot(-10 + (ex + 10) * k, 30 + (ey - 30) * k);
      s += step(1, 'A free electron is caught');
    } else if (r !== null) {
      const [x, y] = polar(cx, cy, r, ang); s += dot(x, y);
      s += t < 3.4 ? step(1, 'A free electron is caught') : t < 4.7 ? step(2, 'It drops level by level') : step(2, 'Back on the lowest level');
    } else {                                                  // knocked away again
      const k = seg(t, 7.0, 8.0), [x0, y0] = polar(cx, cy, HR[1], -(7 - 3.55) * 2.2);
      s += dot(x0 + k * 120, y0 - k * 90, 4, 1 - k);
      s += step(3, SHOCK ? 'A fast electron knocks it off again' : 'Ultraviolet strips it off again');
    }
    if (t >= 3.55) { const k = seg(t, 3.55, 6.2); s += photon(cx + HR[2] + 10 + k * 190, cy - k * 8, C.ha.light, 13, '656 nm', 1 - seg(t, 5.9, 6.4)); }
    if (SHOCK) {                                              // shock-heated gas: a fast free electron hits the atom and flies on
      const k = (t - 6.2) / .8;
      if (k >= 0 && k < 2.6) { const x = -10 + k * 105, y = 44 + k * 54, a = 1 - seg(k, 1.7, 2.6);
        s += `<path d="M${f(x - 34)},${f(y - 17.5)} L${f(x)},${f(y)}" stroke="${C.e}" stroke-opacity="${f(.3 * a)}" stroke-width="3" stroke-linecap="round"/>` + dot(x, y, 3.4, a); }
    } else if (t >= 6.2 && t < 7.05) { const k = seg(t, 6.2, 7.0); s += photon(-20 + k * 125, 40 + k * 60, C.uv, 6, 'ultraviolet', 1); }
    if (t >= 3.45 && t < 3.75) s += `<circle cx="${cx}" cy="${cy}" r="${HR[2]}" fill="none" stroke="${C.ha.light}" stroke-width="2" opacity="${f(1 - seg(t, 3.45, 3.75))}"/>`;
    return s;
  }

  // ------------------------------------------------------------------ OIII / SII: collision, wait, forbidden decay
  function forbidden(key, ion, lam, waitTxt, speed, nOut) {
    // the excited state is a rearrangement of the outer electrons WITHIN their shell (different spin/orbit
    // alignment), not a jump to a bigger orbit: the electrons stay on their ring and the shell lights up instead
    const IC = [100, 112], G = 32;
    return function (t) {                                     // loop 8 s
      const [cx, cy] = IC; let s = '';
      const hit = 1.2, on = seg(t, hit, hit + .35) * (1 - seg(t, 5.0, 5.3));   // how excited the shell is (0..1)
      if (on > 0) {
        const pulse = .75 + .25 * Math.sin(t * 5);
        s += `<circle cx="${cx}" cy="${cy}" r="${G}" fill="none" stroke="${C[key].light}" stroke-width="9" opacity="${f(.28 * on * pulse)}"/>`;
      }
      s += `<circle cx="${cx}" cy="${cy}" r="${G}" fill="none" stroke="${on > 0 ? C[key].light : C.ring}" stroke-opacity="${f(on > 0 ? .35 + .4 * on : 1)}"/>
            <circle cx="${cx}" cy="${cy}" r="15" fill="none" stroke="${C.ring}"/>`;
      for (let i = 0; i < 3; i++) { const [x, y] = polar(cx, cy, 15, t * 4 + i * 2.09); s += `<circle cx="${f(x)}" cy="${f(y)}" r="2.6" fill="${C.e}" opacity=".55"/>`; }
      s += `<circle cx="${cx}" cy="${cy}" r="8.5" fill="${C.nuc}"/><text x="${cx}" y="${cy + 3.5}" class="nuc">${ion}</text>`;
      // the visitor: a fast free electron passing close by
      const k0 = (t - hit) * speed;
      if (t < 1.7) {                                          // comes in from the left, curves away up and out
        const x = cx + k0 * 80, y = cy - 66 - Math.max(0, t - hit) * 30;
        s += `<path d="M${f(x - 40)},${f(y - 2)} L${f(x)},${f(y)}" stroke="${C.e}" stroke-opacity=".25" stroke-width="3" stroke-linecap="round"/>` + dot(x, y, 3.4);
      }
      // the outer electrons stay on their shell; when excited they turn the line's colour
      for (let i = 0; i < nOut; i++) {
        const [x, y] = polar(cx, cy, G, -(t - 5.15) * 1.6 + i * 2 * Math.PI / nOut);
        s += dot(x, y);
        if (on > 0) s += `<circle cx="${f(x)}" cy="${f(y)}" r="7" fill="${C[key].light}" opacity="${f(.45 * on)}"/>`;
      }
      if (t >= hit && t < hit + .6) s += `<circle cx="${cx}" cy="${cy}" r="${f(G + 16 * seg(t, hit, hit + .6))}" fill="none" stroke="${C.e}" opacity="${f(.5 * (1 - seg(t, hit, hit + .6)))}"/>`;
      // the wait: a clock filling up
      if (t >= 1.9 && t < 5.4) {
        const k = seg(t, 1.9, 5.0), a = -Math.PI / 2 + k * 2 * Math.PI, [px, py] = polar(230, 66, 15, a);
        s += `<circle cx="230" cy="66" r="15" fill="none" stroke="${C.ring}" stroke-width="3"/>
              <path d="M230,51 A15,15 0 ${k > .5 ? 1 : 0} 1 ${f(px)},${f(py)}" fill="none" stroke="${C[key].light}" stroke-width="3" stroke-linecap="round"/>
              <text x="230" y="98" text-anchor="middle" class="lab" fill="${C.text}">${waitTxt}</text>`;
      }
      if (t >= 5.15) { const k = seg(t, 5.15, 7.6); s += photon(cx + G + 10 + k * 190, cy + k * 8, C[key].light, lam, key === 'o3' ? '501 nm' : '672 nm', 1 - seg(t, 7.3, 7.8)); }
      s += t < hit + .4 ? step(1, 'A passing electron excites it')
         : t < 5.0 ? step(2, 'It waits: a “forbidden” step')
         : step(3, 'Then it gives off its light');
      return s;
    };
  }

  // ------------------------------------------------------------------ the map: where each glow comes from
  const mapSvg = root.querySelector('.shox-map svg') || document.createElementNS('http://www.w3.org/2000/svg', 'svg');   // no map on "ha-shock"
  const R = 104, M = 120;
  const pillars = [[-0.5, 1], [2.2, .8], [3.6, 1.1]];          // dark clouds poking in from the rim (angle, size)
  const bumps = Array.from({ length: 48 }, (_, i) => 1 + .05 * Math.sin(i * 1.7) + .04 * Math.sin(i * 3.1));
  const stars = [[0, 0, 3], [9, -6, 2.3], [-8, 7, 2], [5, 10, 1.8], [-10, -9, 1.6], [13, 6, 1.4]];
  mapSvg.innerHTML = `<defs>
      <radialGradient id="shoxO"><stop offset="0" stop-color="${C.o3.shown}" stop-opacity=".95"/><stop offset=".45" stop-color="${C.o3.shown}" stop-opacity=".55"/><stop offset="1" stop-color="${C.o3.shown}" stop-opacity="0"/></radialGradient>
      <radialGradient id="shoxH"><stop offset=".2" stop-color="${C.ha.shown}" stop-opacity=".35"/><stop offset=".85" stop-color="${C.ha.shown}" stop-opacity=".45"/><stop offset="1" stop-color="${C.ha.shown}" stop-opacity=".1"/></radialGradient>
    </defs>
    <path d="${bumps.map((b, i) => { const [x, y] = polar(M, M, R * b, i / 48 * 2 * Math.PI); return `${i ? 'L' : 'M'}${f(x)},${f(y)}`; }).join('')}Z"
      fill="none" stroke="${C.s2.shown}" stroke-width="16" stroke-opacity=".55" stroke-linejoin="round"/>
    <circle cx="${M}" cy="${M}" r="${R}" fill="url(#shoxH)"/>
    <circle cx="${M}" cy="${M}" r="58" fill="url(#shoxO)"/>
    ${pillars.map(([a, sz]) => {                             // a dark finger of dense cloud reaching in from the rim
      const ux = -Math.cos(a), uy = -Math.sin(a), vx = -uy, vy = ux, w = 9 * sz, d = 38 * sz;
      const [bx, by] = polar(M, M, R + 16, a), P = (s, t) => `${f(bx + ux * s + vx * t)},${f(by + uy * s + vy * t)}`;
      return `<path d="M${P(0, -w * 1.6)} C${P(d * .45, -w * 1.3)} ${P(d * .7, -w * .9)} ${P(d, -w * .8)} C${P(d + w * 1.1, -w * .4)} ${P(d + w * .9, w * .9)} ${P(d * .85, w * .8)} C${P(d * .55, w * 1.1)} ${P(d * .3, w * 1.4)} ${P(0, w * 1.7)}Z"
        fill="#07080b" stroke="${C.s2.shown}" stroke-width="2.5" stroke-opacity=".9" stroke-linejoin="round"/>`; }).join('')}
    <g class="uv"></g>
    ${stars.map(([x, y, r]) => `<circle cx="${M + x}" cy="${M + y}" r="${r * 2.6}" fill="#fff" opacity=".12"/><circle cx="${M + x}" cy="${M + y}" r="${r}" fill="#fff"/>`).join('')}
    <text x="${M}" y="${M + 34}" text-anchor="middle" class="lab" fill="#fff" opacity=".8">hot young stars</text>`;
  const uvG = mapSvg.querySelector('.uv');
  function drawMap(t) {                                       // ultraviolet light streaming outwards, fading with distance
    let s = '';
    for (let i = 0; i < 16; i++) {
      const a = i / 16 * 2 * Math.PI + .1, ph = ((t * .35 + i * .37) % 1);
      const r0 = 14 + ph * (R - 10), [x0, y0] = polar(M, M, r0, a), [x1, y1] = polar(M, M, r0 + 12, a);
      s += `<line x1="${f(x0)}" y1="${f(y0)}" x2="${f(x1)}" y2="${f(y1)}" stroke="${C.uv}" stroke-width="2" stroke-linecap="round" opacity="${f(.85 * (1 - ph))}"/>`;
    }
    uvG.innerHTML = s;
  }

  // ------------------------------------------------------------------ run
  const cards = [...root.querySelectorAll('.shox-card svg')];
  const draws = [drawH, forbidden('o3', 'O²⁺', 10, '~40 s on average', 1.7, 2), forbidden('s2', 'S⁺', 13.5, 'up to an hour on average', 1.25, 3)];
  const LOOP = 8, STILL = [3.9, 3.0, 3.0];                    // representative frames when not animating
  let playing = !matchMedia('(prefers-reduced-motion: reduce)').matches, visible = false, t0 = performance.now(), held = 0, last = 0;
  const btn = root.querySelector('.shox-play');
  const paint = t => { cards.forEach((svg, i) => svg.innerHTML = draws[i](playing ? t % LOOP : STILL[i])); drawMap(playing ? t : 0.4); };
  const setBtn = () => { btn.textContent = playing ? 'Pause' : 'Play'; btn.setAttribute('aria-pressed', String(!playing)); };
  btn.onclick = () => { playing = !playing; if (playing) t0 = performance.now() - held * 1000; setBtn(); paint(held); };
  function frame(now) {
    if (playing && visible && now - last > 30) { held = (now - t0) / 1000; paint(held); last = now; }
    requestAnimationFrame(frame);
  }
  new IntersectionObserver(es => { visible = es[0].isIntersecting; if (visible) t0 = performance.now() - held * 1000; }).observe(root);
  setBtn(); paint(0); requestAnimationFrame(frame);
})();
