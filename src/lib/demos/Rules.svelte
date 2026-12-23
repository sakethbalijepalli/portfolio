<script lang="ts">
  import { decide, type Applicant } from '$lib/logic/rules';
  const people: Applicant[] = [
    { name: 'Applicant A', score: 742, debt: 22 },
    { name: 'Applicant B', score: 655, debt: 48 },
    { name: 'Applicant C', score: 648, debt: 31 },
    { name: 'Applicant D', score: 601, debt: 27 }
  ];
  let minScore = 640;
  let maxDebt = 43;
  $: rules = { minScore, maxDebt, reviewBand: 20 };
</script>

<figure>
  <div class="sliders">
    <label>Lowest credit score, {minScore}<input type="range" min="560" max="760" step="5" bind:value={minScore} /></label>
    <label>Most debt, {maxDebt}% of income<input type="range" min="15" max="60" step="1" bind:value={maxDebt} /></label>
  </div>
  <ul>
    {#each people as p}
      {@const d = decide(p, rules)}
      <li class={d.state.split(' ')[0].toLowerCase()}>
        <div><b>{p.name}</b>{#each d.reasons as r}<span>{r}</span>{/each}</div>
        <strong>{d.state}</strong>
      </li>
    {/each}
  </ul>
  <figcaption>Invented rules and applicants. Every decision follows from the two numbers above, and every refusal can say why.</figcaption>
</figure>

<style>
  figure { display: grid; gap: 1.25rem; }
  .sliders { display: grid; grid-template-columns: repeat(auto-fit, minmax(11rem, 1fr)); gap: 0.75rem 1.5rem; }
  label { font-size: 1rem; font-variant-numeric: tabular-nums; }
  input { display: block; width: 100%; height: 2.25rem; margin: 0; accent-color: light-dark(#221d69, #f7b9cf); }
  ul { display: grid; gap: 3px; }
  li { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 1rem; align-items: center; padding: 0.6rem 1rem; background: var(--pink); color: var(--ink); }
  li.approved { background: var(--mint); }
  li.manual { background: var(--yellow); }
  b { font-weight: 650; }
  span { display: block; font-size: 1rem; line-height: 1.3; }
  strong { font: 800 1.5rem/1 var(--display); }
  figcaption { font-size: 1.0625rem; max-width: 50ch; line-height: 1.4; }
</style>
