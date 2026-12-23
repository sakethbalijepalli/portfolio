<script lang="ts">
  import { onDestroy } from 'svelte';
  const agents = [
    { name: 'Discovery', job: 'Finds festivals and venues', file: 'opportunities_found.txt' },
    { name: 'Dancer finder', job: 'Finds people to work with', file: 'dancers_found.txt' },
    { name: 'Application', job: 'Drafts the applications', file: 'applications_drafted.txt' }
  ];
  let saved = [false, false, false];
  let skipped = [false, false, false];
  let at = -1;
  let progress = 0;
  let crashed = false;
  let timer: ReturnType<typeof setInterval>;

  $: running = at >= 0;
  $: done = saved.every(Boolean);
  $: message = running
    ? `${agents[at].name} agent is working`
    : crashed
      ? `Crashed with ${saved.filter(Boolean).length} of 3 files saved`
      : done
        ? skipped.every(Boolean) ? 'Nothing to do, every file exists' : skipped.some(Boolean) ? 'Finished without repeating work' : 'Finished'
        : 'Ready to run';

  function run() {
    skipped = [...saved];
    crashed = false;
    next(0);
  }
  function clear() {
    saved = [false, false, false];
    skipped = [false, false, false];
    crashed = false;
  }
  function next(from: number) {
    at = saved.findIndex((s, i) => i >= from && !s);
    progress = 0;
    clearInterval(timer);
    if (at < 0) return;
    timer = setInterval(() => {
      progress = Math.min(100, progress + 5);
      if (progress === 100) {
        saved[at] = true;
        next(at + 1);
      }
    }, 90);
  }
  function crash() {
    clearInterval(timer);
    at = -1;
    progress = 0;
    crashed = true;
  }
  onDestroy(() => clearInterval(timer));
</script>

<div class="demo">
  <p class="state" aria-live="polite">{message}</p>
  <ol>
    {#each agents as a, i}
      <li class:active={at === i}>
        <b>{a.name}</b><span>{a.job}</span>
        <div class="bar"><i style="transform:scaleX({saved[i] ? 1 : at === i ? progress / 100 : 0})"></i></div>
        <small>{saved[i] ? (skipped[i] ? `Skipped, found ${a.file}` : `Saved ${a.file}`) : at === i ? 'Working' : crashed ? 'Nothing saved' : 'Waiting'}</small>
      </li>
    {/each}
  </ol>
  <div class="row">
    <button class="button solid" on:click={run} disabled={running}>{crashed || done ? 'Run it again' : 'Start a run'}</button>
    <button class="button" on:click={crash} disabled={!running}>Crash it</button>
    <button class="button" on:click={clear} disabled={running || !saved.some(Boolean)}>Delete the files</button>
  </div>
  <p class="note">A simulated run. The real one takes minutes and stops for your feedback between agents.</p>
</div>

<style>
  .demo { display: grid; gap: 1.1rem; }
  .state { font: 800 2rem/1 var(--display); }
  li { display: grid; grid-template-columns: 1fr auto; column-gap: 1rem; align-items: baseline; padding: 0.8rem 0; border-top: 1.5px solid; }
  li b { font: 800 1.5rem/1.1 var(--display); }
  li span { font-size: 1.0625rem; text-align: right; line-height: 1.3; }
  .bar { grid-column: 1 / -1; height: 0.7rem; margin: 0.5rem 0 0.3rem; border: 2px solid var(--ink); }
  .bar i { display: block; height: 100%; background: var(--ink); transform-origin: left; }
  small { grid-column: 1 / -1; font-size: 1rem; }
  .row { display: flex; flex-wrap: wrap; gap: 0.6rem; }
  .note { font-size: 1rem; line-height: 1.4; }
</style>
