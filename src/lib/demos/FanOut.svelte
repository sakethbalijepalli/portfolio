<script lang="ts">
  import { wait } from '$lib/logic/fanout';
  let ms = [900, 1600, 700, 1200];
  let down = false;
  let timeout = 2500;
  $: out = wait(ms.map((m, i) => ({ ms: m, dead: down && i === 2 })), timeout);
  const secs = (n: number) => (n / 1000).toFixed(1) + ' s';
  const before = (i: number, calls: { took: number }[]) => calls.slice(0, i).reduce((a, c) => a + c.took, 0);
</script>

<figure>
  <div class="lane">
    <p><b>One after another</b><span>{secs(out.sequential)}</span></p>
    <div class="track seq">
      {#each out.calls as c, i}<i class:lost={!c.answered} style="left:{(before(i, out.calls) / out.sequential) * 100}%;width:{(c.took / out.sequential) * 100}%">{i + 1}</i>{/each}
    </div>
  </div>
  <div class="lane">
    <p><b>All at once</b><span>{secs(out.parallel)}</span></p>
    <div class="track par">
      {#each out.calls as c, i}<i class:lost={!c.answered} style="width:{(c.took / out.sequential) * 100}%">{i + 1}</i>{/each}
    </div>
  </div>
  <div class="sliders">
    {#each ms as _, i}
      <label>Partner {i + 1}, {down && i === 2 ? 'silent' : secs(ms[i])}<input type="range" min="200" max="3000" step="100" bind:value={ms[i]} disabled={down && i === 2} /></label>
    {/each}
    <label>Give up after {secs(timeout)}<input type="range" min="500" max="4000" step="100" bind:value={timeout} /></label>
    <label class="check"><input type="checkbox" bind:checked={down} />Partner 3 never answers</label>
  </div>
  <figcaption aria-live="polite">
    {#if out.answers < 4}
      {out.answers} of 4 partners answered in time. The timeout is now the longest anyone waits, but one after another it is paid again for every silent partner.
    {:else}
      All 4 partners answered. In parallel, only the slowest one matters. These response times are made up.
    {/if}
  </figcaption>
</figure>

<style>
  figure { display: grid; gap: 1.25rem; }
  .lane p { display: flex; justify-content: space-between; align-items: baseline; max-width: none; }
  .lane b { font-weight: 650; }
  .lane span { font: 800 2rem/1 var(--display); font-variant-numeric: tabular-nums; }
  .track { position: relative; margin-top: 0.4rem; }
  .seq { height: 2.25rem; }
  i { display: flex; align-items: center; justify-content: center; height: 2.25rem; background: var(--yellow); color: var(--ink); font: 800 1.25rem/1 var(--display); }
  .seq i { position: absolute; top: 0; border-right: 2px solid var(--ground); }
  .par { display: grid; gap: 3px; }
  .par i { height: 1.6rem; }
  i.lost { background: repeating-linear-gradient(135deg, var(--pink) 0 8px, #e58fae 8px 16px); }
  .check { display: flex; align-items: center; gap: 0.6rem; cursor: pointer; }
  .check input { width: 1.35rem; height: 1.35rem; }
  .sliders { display: grid; grid-template-columns: repeat(auto-fit, minmax(9rem, 1fr)); gap: 0.75rem 1.5rem; }
  label { font-size: 1rem; font-variant-numeric: tabular-nums; }
  input { display: block; width: 100%; height: 2.25rem; margin: 0; accent-color: light-dark(#221d69, #f7b9cf); }
  figcaption { font-size: 1.0625rem; max-width: 50ch; line-height: 1.4; }
</style>
