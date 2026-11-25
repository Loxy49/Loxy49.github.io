<script lang="ts">
  import { onMount } from 'svelte';
  const BLANK = 8;
  const solved = () => Array.from({ length: 9 }, (_, i) => i);
  let pos = $state(solved()); // pos[tile] = cell
  let paused = $state(false);
  let done = $state(false);
  let label = $state('Ready');
  let step = $state(0);
  let total = $state(0);
  let runId = 0;

  const sleep = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));
  async function tick(ms: number, id: number) {
    await sleep(ms);
    while (paused && id === runId) await sleep(120);
    return id === runId;
  }
  function neighbors(cell: number) {
    const r = Math.floor(cell / 3), c = cell % 3, out: number[] = [];
    if (r > 0) out.push(cell - 3);
    if (r < 2) out.push(cell + 3);
    if (c > 0) out.push(cell - 1);
    if (c < 2) out.push(cell + 1);
    return out;
  }
  function slide(cell: number) {
    const tile = pos.indexOf(cell);
    const p = [...pos];
    p[tile] = pos[BLANK];
    p[BLANK] = cell;
    pos = p;
  }
  async function cycle(id: number) {
    while (id === runId) {
      pos = solved(); done = false; step = 0; total = 0; label = 'Ready';
      if (!(await tick(1400, id))) return;
      const trail: number[] = [];
      let prev = -1;
      const n = 16;
      total = n; label = 'Shuffling';
      for (let i = 0; i < n; i++) {
        const blank = pos[BLANK];
        const opts = neighbors(blank).filter((c) => c !== prev);
        const pick = opts[Math.floor(Math.random() * opts.length)];
        trail.push(blank);
        prev = blank;
        slide(pick);
        step = i + 1;
        if (!(await tick(150, id))) return;
      }
      if (!(await tick(500, id))) return;
      label = 'Solving'; step = 0;
      for (let i = trail.length - 1; i >= 0; i--) {
        slide(trail[i]);
        step = trail.length - i;
        if (!(await tick(380, id))) return;
      }
      done = true; label = 'Solved';
      if (!(await tick(2800, id))) return;
    }
  }
  function start() { runId++; paused = false; cycle(runId); }

  onMount(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { done = true; label = 'Solved'; return; }
    start();
    return () => { runId++; };
  });
</script>

<div class="puzzle">
  <div class="board" role="img" aria-label="A sliding puzzle that shuffles and solves itself, revealing the Loxy fox">
    {#each pos as cell, tile}
      <div class="tile" class:blank={tile === BLANK && !done}
           style="transform: translate({(cell % 3) * 100}%, {Math.floor(cell / 3) * 100}%)">
        <div class="face" style="background-position: {(tile % 3) * 50}% {Math.floor(tile / 3) * 50}%"></div>
      </div>
    {/each}
  </div>
  <div class="bar">
    <span class="chip">{label}</span>
    <span>{step}/{total}</span>
    <span class="sp"></span>
    <button type="button" onclick={() => (paused = !paused)} aria-label={paused ? 'Play' : 'Pause'}>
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
  <p class="cap">Every piece finds its place.</p>
</div>

<style>
  .puzzle { width: 100%; max-width: 380px; justify-self: center; }
  .board { position: relative; aspect-ratio: 1; width: 100%; }
  .tile { position: absolute; left: 0; top: 0; width: 33.3333%; height: 33.3333%; padding: 3px;
          transition: transform 0.36s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.6s; }
  .tile.blank { opacity: 0; }
  .face { width: 100%; height: 100%; border-radius: 8px; background: url('/puzzle-fox.svg') no-repeat;
          background-size: 300% 300%; box-shadow: inset 0 0 0 1px var(--line); }
  .bar { display: flex; align-items: center; gap: 12px; border-top: 1px solid var(--line);
         margin-top: 20px; padding-top: 10px; font-size: 12px; color: var(--muted); }
  .chip { font-weight: 600; color: var(--ink); }
  .sp { flex: 1; }
  button { all: unset; cursor: pointer; width: 32px; height: 32px; display: grid; place-items: center; border-radius: 6px; color: var(--ink); }
  button:hover { background: #e9e9ee; }
  button:focus-visible { outline: 2px solid var(--orange); }
  .cap { text-align: center; font-size: 12px; color: var(--muted); margin: 8px 0 0; }
</style>
