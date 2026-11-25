<script lang="ts">
  import { onMount } from 'svelte';
  const COLS = 3, ROWS = 3, W = 400 / 3, H = 100, N = COLS * ROWS, SNAP = 30;
  const SIDES = [{ c: '#abacb9', k: 4 }, { c: '#b7b8c4', k: 3 }, { c: '#c3c4cf', k: 2 }, { c: '#cfd0d9', k: 1 }];

  // tab direction on shared edges (+1 = tab sticks out of the first piece)
  const hs = (r: number, c: number) => ((r + c) % 2 === 0 ? 1 : -1);
  const vs = (r: number, c: number) => ((r + c) % 2 === 0 ? -1 : 1);
  const f = (v: number) => v.toFixed(1);

  function edge(x0: number, y0: number, x1: number, y1: number, s: number) {
    if (s === 0) return ` L${f(x1)} ${f(y1)}`;
    const dx = x1 - x0, dy = y1 - y0;
    const p = (u: number, b: number) => `${f(x0 + u * dx + b * s * dy)} ${f(y0 + u * dy - b * s * dx)}`;
    return ` L${p(0.4, 0)} C${p(0.4, 0.05)} ${p(0.35, 0.1)} ${p(0.35, 0.16)} C${p(0.35, 0.26)} ${p(0.65, 0.26)} ${p(0.65, 0.16)} C${p(0.65, 0.1)} ${p(0.6, 0.05)} ${p(0.6, 0)} L${f(x1)} ${f(y1)}`;
  }
  function piecePath(r: number, c: number) {
    const x = c * W, y = r * H;
    const top = r === 0 ? 0 : -vs(r - 1, c);
    const right = c === COLS - 1 ? 0 : hs(r, c);
    const bottom = r === ROWS - 1 ? 0 : vs(r, c);
    const left = c === 0 ? 0 : -hs(r, c - 1);
    return `M${x} ${y}` + edge(x, y, x + W, y, top) + edge(x + W, y, x + W, y + H, right)
      + edge(x + W, y + H, x, y + H, bottom) + edge(x, y + H, x, y, left) + 'Z';
  }
  const pieces = Array.from({ length: N }, (_, i) => {
    const r = Math.floor(i / COLS), c = i % COLS;
    return { d: piecePath(r, c), cx: c * W + W / 2, cy: r * H + H / 2 };
  });

  const adj = (a: number, b: number) => Math.abs((a % COLS) - (b % COLS)) + Math.abs(Math.floor(a / COLS) - Math.floor(b / COLS)) === 1;
  function growOrder() {
    const order = [Math.floor(Math.random() * N)];
    while (order.length < N) {
      const cand = [...Array(N).keys()].filter((k) => !order.includes(k) && order.some((o) => adj(o, k)));
      order.push(cand[Math.floor(Math.random() * cand.length)]);
    }
    return order;
  }
  function randOffs() {
    let perm: number[];
    do { perm = [...Array(N).keys()].sort(() => Math.random() - 0.5); } while (perm.some((p, i) => p === i));
    return perm.map((p, i) => ({
      x: pieces[p].cx + (Math.random() - 0.5) * 50 - pieces[i].cx,
      y: pieces[p].cy + (Math.random() - 0.5) * 50 - pieces[i].cy,
      r: (Math.random() - 0.5) * 70
    }));
  }
  const seedOffs = () => Array.from({ length: N }, (_, i) => {
    const p = (i + 7) % N;
    return { x: pieces[p].cx - pieces[i].cx + ((i * 13) % 30) - 15, y: pieces[p].cy - pieces[i].cy + ((i * 7) % 30) - 15, r: ((i * 23) % 70) - 35 };
  });

  let placed = $state<boolean[]>(Array(N).fill(false));
  let flash = $state<boolean[]>(Array(N).fill(false));
  let z = $state<number[]>(Array(N).fill(2));
  let offs = $state(seedOffs());
  let mode = $state<'auto' | 'manual'>('auto');
  let paused = $state(false);
  let label = $state('Ready');
  let drag = $state(-1);
  let runId = 0, zTop = 100, grabDX = 0, grabDY = 0;
  let boardEl: HTMLDivElement, sceneEl: HTMLDivElement;
  let rx = $state(18), ry = $state(-14);
  const count = $derived(placed.filter(Boolean).length);
  const tf = (i: number) => placed[i] ? 'none' : `translate(${offs[i].x / 4}%, ${offs[i].y / 3}%) rotate(${offs[i].r}deg)`;

  const sleep = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));
  async function tick(ms: number, id: number) {
    await sleep(ms);
    while (paused && id === runId) await sleep(120);
    return id === runId;
  }
  function landed(i: number, delay: number) {
    setTimeout(() => {
      flash[i] = true; z[i] = 1;
      setTimeout(() => (flash[i] = false), 350);
    }, delay);
  }
  async function cycle(id: number) {
    while (id === runId) {
      label = 'Ready';
      if (!(await tick(1300, id))) return;
      label = 'Matching';
      for (const i of growOrder()) {
        z[i] = ++zTop;
        placed[i] = true;
        landed(i, 850);
        if (!(await tick(340, id))) return;
      }
      if (!(await tick(900, id))) return;
      label = 'Complete';
      if (!(await tick(3200, id))) return;
      label = 'Scattering';
      offs = randOffs();
      z = Array(N).fill(2);
      placed = Array(N).fill(false);
      if (!(await tick(1600, id))) return;
    }
  }
  function start() {
    runId++; mode = 'auto'; paused = false; drag = -1;
    offs = randOffs(); z = Array(N).fill(2); placed = Array(N).fill(false);
    cycle(runId);
  }

  function toUnits(e: PointerEvent) {
    // maps a screen point onto the tilted board plane (inverse of the CSS perspective transform)
    const wr = sceneEl.getBoundingClientRect(), w = wr.width, h = wr.height;
    const cs = getComputedStyle(boardEl).transform;
    const m = new DOMMatrix(cs === 'none' ? undefined : cs);
    const T = new DOMMatrix().translate(w / 2, h / 2).multiply(m).translate(-w / 2, -h / 2);
    const X = e.clientX - wr.left, Y = e.clientY - wr.top;
    const a1 = T.m11 - X * T.m14, b1 = T.m21 - X * T.m24, c1 = X * T.m44 - T.m41;
    const a2 = T.m12 - Y * T.m14, b2 = T.m22 - Y * T.m24, c2 = Y * T.m44 - T.m42;
    const det = a1 * b2 - a2 * b1;
    return { x: (((c1 * b2 - c2 * b1) / det) * 400) / w, y: (((a1 * c2 - a2 * c1) / det) * 300) / h };
  }
  function hover(e: PointerEvent) {
    if (drag >= 0) return;
    const r = sceneEl.getBoundingClientRect();
    const px = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)), py = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height));
    rx = 18 - (py - 0.5) * 8; ry = -14 + (px - 0.5) * 10;
  }
  function unhover() { if (drag < 0) { rx = 18; ry = -14; } }
  function grab(e: PointerEvent, i: number) {
    if (placed[i]) return;
    e.preventDefault();
    if (mode === 'auto') { mode = 'manual'; runId++; label = 'Your turn'; }
    const u = toUnits(e);
    grabDX = u.x - (pieces[i].cx + offs[i].x);
    grabDY = u.y - (pieces[i].cy + offs[i].y);
    offs[i].r = 0; z[i] = ++zTop; drag = i;
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', drop);
    window.addEventListener('pointercancel', drop);
  }
  function move(e: PointerEvent) {
    if (drag < 0) return;
    const u = toUnits(e);
    offs[drag].x = u.x - grabDX - pieces[drag].cx;
    offs[drag].y = u.y - grabDY - pieces[drag].cy;
  }
  function drop() {
    window.removeEventListener('pointermove', move);
    window.removeEventListener('pointerup', drop);
    window.removeEventListener('pointercancel', drop);
    const i = drag; drag = -1;
    if (i < 0) return;
    if (Math.hypot(offs[i].x, offs[i].y) < SNAP) {
      offs[i] = { x: 0, y: 0, r: 0 };
      placed[i] = true;
      landed(i, 250);
      if (placed.every(Boolean)) {
        label = 'Complete';
        setTimeout(() => { if (mode === 'manual' && placed.every(Boolean)) start(); }, 4500);
      }
    }
  }

  onMount(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      placed = Array(N).fill(true); z = Array(N).fill(1); label = 'Complete'; return;
    }
    start();
    return () => { runId++; window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', drop); };
  });
</script>

<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
      <g id="jg-art">
        <rect width="400" height="300" fill="#F6F6F8" />
        <rect width="70" height="300" fill="#fff" /><rect x="69" width="1" height="300" fill="#E5E5EA" />
        <rect x="18" y="14" width="34" height="34" rx="9" fill="#FF751F" />
        <g fill="#111" opacity=".2"><circle cx="20" cy="78" r="5" /><circle cx="20" cy="106" r="5" /><circle cx="20" cy="134" r="5" /><circle cx="20" cy="162" r="5" />
          <rect x="32" y="75" width="26" height="6" rx="3" /><rect x="32" y="103" width="22" height="6" rx="3" /><rect x="32" y="131" width="26" height="6" rx="3" /><rect x="32" y="159" width="18" height="6" rx="3" /></g>
        <rect x="70" width="330" height="40" fill="#fff" /><rect x="70" y="39" width="330" height="1" fill="#E5E5EA" />
        <rect x="86" y="12" width="120" height="16" rx="8" fill="#F0F0F3" />
        <circle cx="350" cy="20" r="6" fill="none" stroke="#111" opacity=".3" /><circle cx="376" cy="20" r="10" fill="#9A86C9" />
        <rect x="86" y="58" width="104" height="12" rx="3" fill="#111" /><rect x="86" y="76" width="150" height="6" rx="3" fill="#111" opacity=".25" />
        <rect x="318" y="56" width="70" height="22" rx="4" fill="#111" /><rect x="332" y="64" width="42" height="6" rx="3" fill="#fff" />
        <g stroke="#E5E5EA" fill="#fff">
          <rect x="86" y="96" width="94" height="50" rx="8" /><rect x="190" y="96" width="94" height="50" rx="8" /><rect x="294" y="96" width="94" height="50" rx="8" />
          <rect x="86" y="158" width="150" height="128" rx="8" /><rect x="248" y="158" width="140" height="128" rx="8" />
        </g>
        <g fill="#111"><rect x="96" y="108" width="36" height="5" rx="2.5" opacity=".3" /><rect x="96" y="120" width="50" height="12" rx="3" />
          <rect x="200" y="108" width="36" height="5" rx="2.5" opacity=".3" /><rect x="200" y="120" width="40" height="12" rx="3" />
          <rect x="304" y="108" width="36" height="5" rx="2.5" opacity=".3" /><rect x="304" y="120" width="56" height="12" rx="3" /></g>
        <g fill="#E5E5EA"><rect x="96" y="138" width="74" height="3" rx="1.5" /><rect x="200" y="138" width="74" height="3" rx="1.5" /><rect x="304" y="138" width="74" height="3" rx="1.5" /></g>
        <g fill="#FF751F"><rect x="96" y="138" width="50" height="3" rx="1.5" /><rect x="200" y="138" width="30" height="3" rx="1.5" /><rect x="304" y="138" width="62" height="3" rx="1.5" /></g>
        <rect x="98" y="170" width="60" height="6" rx="3" fill="#111" opacity=".3" />
        <g stroke="#EEE"><path d="M98 196H224M98 216H224M98 236H224M98 256H224" /></g>
        <polygon points="100,262 100,246 124,236 148,242 172,218 196,224 220,200 224,262" fill="#FF751F" opacity=".15" />
        <polyline points="100,246 124,236 148,242 172,218 196,224 220,200" fill="none" stroke="#FF751F" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />
        <g fill="#fff" stroke="#FF751F" stroke-width="2"><circle cx="172" cy="218" r="3.5" /><circle cx="220" cy="200" r="3.5" /></g>
        <circle cx="266" cy="182" r="9" fill="#FF751F" /><circle cx="286" cy="182" r="9" fill="#111" /><circle cx="306" cy="182" r="9" fill="#9A86C9" /><circle cx="326" cy="182" r="9" fill="#E5E5EA" /><circle cx="346" cy="182" r="9" fill="#FFD9BF" />
        <text x="262" y="228" font-family="Montserrat, Arial, sans-serif" font-weight="800" font-size="32" fill="#111">Aa</text>
        <rect x="316" y="208" width="56" height="6" rx="3" fill="#111" opacity=".6" /><rect x="316" y="220" width="40" height="5" rx="2.5" fill="#111" opacity=".25" />
        <rect x="262" y="248" width="56" height="22" rx="4" fill="#FF751F" /><rect x="274" y="256" width="32" height="6" rx="3" fill="#fff" />
        <rect x="332" y="252" width="34" height="14" rx="7" fill="#111" /><circle cx="359" cy="259" r="5" fill="#fff" />
      </g>
</defs></svg>

<div class="puzzle">
  <div class="scene" bind:this={sceneEl} onpointermove={hover} onpointerleave={unhover} role="group" aria-label="3D jigsaw puzzle that assembles into a UI design. Drag the pieces to fit them together.">
    <div class="board" class:still={drag >= 0} bind:this={boardEl} style="transform: perspective(1100px) rotateX({rx}deg) rotateY({ry}deg)">
      <svg class="layer tray" viewBox="0 0 400 300" aria-hidden="true">
        {#each [['#b5b5c1', 11], ['#bfbfca', 9], ['#c9c9d3', 7], ['#d3d3dc', 5], ['#dddde4', 3]] as [c, d]}
          <rect x="0" y={d} width="400" height="300" rx="6" fill={c} />
        {/each}
        <rect class="bg" width="400" height="300" rx="6" />
        <use href="#jg-art" opacity="0.12" />
      </svg>
      {#each pieces as p, i}
        <div class="piece" class:drag={drag === i} class:loose={!placed[i]}
             style="transform-origin: {p.cx / 4}% {p.cy / 3}%; transform: {tf(i)}; z-index: {z[i]}">
          <svg class="layer" viewBox="0 0 400 300">
            <defs>
              <clipPath id="jg-pc{i}"><path d={p.d} /></clipPath>
              <linearGradient id="jg-sh{i}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0.3" /><stop offset="0.55" stop-color="#fff" stop-opacity="0" /><stop offset="1" stop-color="#000" stop-opacity="0.16" /></linearGradient>
              <linearGradient id="jg-sk{i}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0.9" /><stop offset="1" stop-color="#000" stop-opacity="0.45" /></linearGradient>
            </defs>
            {#each SIDES as sd}
              <path class="side" d={p.d} fill={sd.c} style="transform: translate(0px, {sd.k * (placed[i] ? 0.4 : 1.4)}px)" />
            {/each}
            <g class="hit" class:loose={!placed[i]} class:locked={placed[i]} clip-path="url(#jg-pc{i})" role="presentation" onpointerdown={(e) => grab(e, i)}>
              <use href="#jg-art" />
              <path d={p.d} fill="url(#jg-sh{i})" />
            </g>
            <path d={p.d} class="seam" stroke="url(#jg-sk{i})" class:flash={flash[i]} />
          </svg>
        </div>
      {/each}
    </div>
  </div>
  <div class="bar">
    <span class="chip">{label}</span>
    <span>{count}/{N}</span>
    <span class="sp"></span>
    <button type="button" disabled={mode === 'manual'} onclick={() => (paused = !paused)} aria-label={paused ? 'Play' : 'Pause'}>
      {#if paused}
        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M7 4l13 8-13 8z" /></svg>
      {:else}
        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><rect x="5" y="4" width="5" height="16" rx="1" /><rect x="14" y="4" width="5" height="16" rx="1" /></svg>
      {/if}
    </button>
    <button type="button" onclick={start} aria-label="Restart">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7L3 8" /><path d="M3 3v5h5" /></svg>
    </button>
  </div>
  <p class="cap">{mode === 'auto' ? 'Design, piece by piece. Drag a piece to try it yourself.' : 'Drop a piece near its spot to snap it in.'}</p>
</div>

<style>
  .puzzle { width: 100%; max-width: 320px; justify-self: center; user-select: none; -webkit-user-select: none; }
  .scene { position: relative; aspect-ratio: 4 / 3; width: 100%; }
  .board { position: absolute; inset: 0; transform-origin: 50% 50%; transition: transform 0.35s ease-out; will-change: transform; }
  .board.still { transition: none; }
  .tray { filter: drop-shadow(0 26px 24px rgba(17, 17, 17, 0.16)); }
  .side { pointer-events: none; transition: transform 0.5s; }
  .layer { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; display: block; }
  .bg { fill: #fff; stroke: var(--line); stroke-dasharray: 4 4; }
  .piece { position: absolute; inset: 0; pointer-events: none; touch-action: none;
           transition: transform 0.85s cubic-bezier(0.2, 0.9, 0.3, 1.15); }
  .piece.loose { filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.2)); }
  .piece.drag { transition: none; filter: drop-shadow(0 10px 16px rgba(0, 0, 0, 0.28)); }
  .hit { pointer-events: auto; }
  .hit.locked { pointer-events: none; }
  .hit.loose { cursor: grab; }
  .piece.drag .hit { cursor: grabbing; }
  .seam { fill: none; stroke-width: 1.4; transition: stroke 0.3s, stroke-width 0.3s; pointer-events: none; }
  .seam.flash { stroke: var(--orange); stroke-width: 2.5; }
  .bar { display: flex; align-items: center; gap: 12px; border-top: 1px solid var(--line);
         margin-top: 32px; padding-top: 10px; font-size: 12px; color: var(--muted); }
  .chip { font-weight: 600; color: var(--ink); }
  .sp { flex: 1; }
  button { all: unset; cursor: pointer; width: 32px; height: 32px; display: grid; place-items: center; border-radius: 6px; color: var(--ink); }
  button:hover { background: #e9e9ee; }
  button:disabled { opacity: 0.3; cursor: default; background: none; }
  button:focus-visible { outline: 2px solid var(--orange); }
  .cap { text-align: center; font-size: 12px; color: var(--muted); margin: 8px 0 0; }
</style>
