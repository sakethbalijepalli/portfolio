<script lang="ts">
  import { walk, type State, type Step } from '$lib/logic/fallback';
  const names = [
    { name: 'Google Gemini', note: 'Hosted' },
    { name: 'OpenRouter', note: 'Six free models, tried in turn' },
    { name: 'Ollama', note: 'Local model' }
  ];
  let states: State[] = ['failing', 'working', 'working'];
  $: steps = walk(states);
  $: who = steps.indexOf('answered');
  const say: Record<Step, string> = { answered: 'Answered', failed: 'Failed, moved on', skipped: 'Not set up, skipped', idle: 'Not needed' };
  const options: [State, string][] = [['working', 'Working'], ['failing', 'Down'], ['missing', 'Not set up']];
</script>

<div class="demo">
  <p class="state" aria-live="polite">{who < 0 ? 'All chat providers failed' : `${names[who].name} answers`}</p>
  <ol>
    {#each names as p, i}
      <li class={steps[i]}>
        <div class="who"><b>{p.name}</b><span>{p.note}</span></div>
        <fieldset>
          <legend class="sr">{p.name}</legend>
          {#each options as [value, label]}
            <label><input type="radio" bind:group={states[i]} {value} name="provider-{i}" /><span>{label}</span></label>
          {/each}
        </fieldset>
        <em>{say[steps[i]]}</em>
      </li>
    {/each}
  </ol>
</div>

<style>
  .demo { display: grid; gap: 1.1rem; }
  .state { font: 800 2rem/1 var(--display); }
  ol { display: grid; gap: 0.6rem; }
  li { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 0.5rem 0.75rem; align-items: center; padding: 0.85rem 1rem; border: 2px solid var(--ink); }
  li.answered { background: var(--ink); color: #fff; }
  li.failed { border-style: dashed; }
  li.skipped, li.idle { border-color: #221d6966; }
  .who b { display: block; font: 800 1.5rem/1.1 var(--display); }
  .who span { font-size: 1rem; line-height: 1.3; display: block; }
  em { grid-row: 1; grid-column: 2; font-style: normal; font-weight: 650; text-align: right; line-height: 1.2; }
  fieldset { grid-column: 1 / -1; display: flex; flex-wrap: wrap; gap: 0.4rem; border: 0; margin: 0; padding: 0; }
  label { cursor: pointer; position: relative; }
  input { position: absolute; opacity: 0; inset: 0; margin: 0; cursor: pointer; }
  label span { display: inline-flex; align-items: center; min-height: 2.75rem; padding: 0 0.85rem; border: 1.5px solid; font-size: 1rem; font-weight: 600; }
  input:checked + span { background: var(--ink); color: #fff; }
  .answered input:checked + span { background: #fff; color: var(--ink); }
  input:focus-visible + span { outline: 3px solid; outline-offset: 2px; }
</style>
