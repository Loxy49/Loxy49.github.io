<script lang="ts">
  interface Shot { src: string; alt: string; caption?: string; bare?: boolean }
  let { shots, tint = '#F0F0F4' }: { shots: Shot[]; tint?: string } = $props();
  let track: HTMLDivElement;
  let index = $state(0);
  const many = $derived(shots.length > 1);

  function go(i: number) {
    const n = Math.max(0, Math.min(shots.length - 1, i));
    track.scrollTo({ left: n * track.clientWidth, behavior: 'smooth' });
    index = n;
  }
  function onScroll() { index = Math.round(track.scrollLeft / track.clientWidth); }
  function onKey(e: KeyboardEvent) {
    if (e.key === 'ArrowRight') { e.preventDefault(); go(index + 1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(index - 1); }
  }
</script>

<div class="slider" role="region" aria-roledescription="carousel" aria-label="Project screenshots" onkeydown={onKey}>
  <div class="track" style="--tint: {tint}" bind:this={track} onscroll={onScroll} tabindex="0" aria-label="Screenshots, use arrow keys to browse">
    {#each shots as s, i}
      <figure class="slide" class:bare={s.bare} aria-label="{i + 1} of {shots.length}">
        {#if s.bare && s.src}
          <img class="full" src={s.src} alt={s.alt} loading={i === 0 ? 'eager' : 'lazy'} draggable="false" />
        {:else}
        <div class="frame">
          <div class="bar"><i></i><i></i><i></i></div>
          {#if s.src}
            <img src={s.src} alt={s.alt} loading={i === 0 ? 'eager' : 'lazy'} draggable="false" />
          {:else}
            <div class="ph">{s.alt}</div>
          {/if}
        </div>
        {/if}
      </figure>
    {/each}
  </div>

  <div class="foot">
    <p class="cap" aria-live="polite">{shots[index]?.caption ?? ''}</p>
    {#if many}
      <div class="ctrl">
        <span class="count">Image {index + 1} of {shots.length}</span>
        <button type="button" onclick={() => go(index - 1)} disabled={index === 0} aria-label="Previous screenshot">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
        </button>
        <button type="button" onclick={() => go(index + 1)} disabled={index === shots.length - 1} aria-label="Next screenshot">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
        </button>
      </div>
    {/if}
  </div>

  {#if many}
    <div class="thumbs">
      {#each shots as s, i}
        <button type="button" class:on={i === index} onclick={() => go(i)} aria-label="Go to screenshot {i + 1}" aria-current={i === index}>
          {#if s.src}<img src={s.src} alt="" loading="lazy" draggable="false" />{:else}<span></span>{/if}
        </button>
      {/each}
    </div>
  {/if}
</div>

<style>
  .slider { margin-top: 40px; }
  .track { display: flex; overflow-x: auto; scroll-snap-type: x mandatory; scrollbar-width: none; background: var(--tint); border-radius: 14px; }
  .track::-webkit-scrollbar { display: none; }
  .track:focus-visible { outline: 3px solid var(--orange); outline-offset: 2px; }
  .slide { flex: 0 0 100%; margin: 0; scroll-snap-align: start; aspect-ratio: 16 / 9; padding: clamp(14px, 4.5%, 48px); display: flex; }
  .slide.bare { padding: 0; }
  .full { width: 100%; height: 100%; object-fit: cover; display: block; user-select: none; }
  .frame { flex: 1; min-width: 0; display: flex; flex-direction: column; background: #fff; border-radius: 10px; overflow: hidden;
           box-shadow: 0 20px 44px rgba(17, 17, 17, 0.14), 0 2px 6px rgba(17, 17, 17, 0.06); }
  .bar { flex: none; height: 22px; display: flex; align-items: center; gap: 5px; padding: 0 10px; background: #f3f3f6; border-bottom: 1px solid var(--line); }
  .bar i { width: 6px; height: 6px; border-radius: 50%; background: #d4d4dc; }
  .frame img { flex: 1; min-height: 0; width: 100%; object-fit: cover; object-position: top left; display: block; user-select: none; }
  .ph { flex: 1; display: grid; place-items: center; color: var(--muted); font-size: 13px; }
  .foot { display: flex; justify-content: space-between; align-items: center; gap: 16px; margin-top: 14px; flex-wrap: wrap; }
  .cap { margin: 0; font-size: 12px; color: var(--muted); flex: 1; min-width: 200px; }
  .ctrl { display: flex; align-items: center; gap: 8px; }
  .count { font-size: 12px; color: var(--muted); margin-right: 6px; }
  .ctrl button { width: 34px; height: 34px; border: 1px solid var(--line); background: #fff; color: var(--ink); border-radius: 6px; cursor: pointer; display: grid; place-items: center; }
  .ctrl button:hover:not(:disabled) { border-color: var(--ink); }
  .ctrl button:disabled { opacity: 0.35; cursor: default; }
  .ctrl button:focus-visible, .thumbs button:focus-visible { outline: 3px solid var(--orange); outline-offset: 2px; }
  .thumbs { display: flex; gap: 10px; margin-top: 14px; flex-wrap: wrap; }
  .thumbs button { width: 84px; aspect-ratio: 16 / 10; padding: 0; border: 2px solid transparent; border-radius: 8px; overflow: hidden; cursor: pointer; background: var(--soft); opacity: 0.6; transition: opacity 0.15s, border-color 0.15s; }
  .thumbs button.on { border-color: var(--orange); opacity: 1; }
  .thumbs button:hover { opacity: 1; }
  .thumbs img { width: 100%; height: 100%; object-fit: cover; object-position: top left; display: block; }
  .thumbs span { display: block; width: 100%; height: 100%; }
  @media (prefers-reduced-motion: reduce) { .track { scroll-behavior: auto; } }
</style>
