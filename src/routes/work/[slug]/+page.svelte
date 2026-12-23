<script lang="ts">
  import Head from '$lib/Head.svelte';
  import Demo from '$lib/Demo.svelte';
  import { work } from '$lib/to';
  export let data;
  $: p = data.project;
</script>

<Head title="{p.name}, by Saketh Balijepalli" description="{p.line}. {p.summary}" path="/work/{p.slug}" image="/og/{p.slug}.png" />

<article>
  <section class="top" style="--stock:var(--{p.tone})">
    <div class="wrap">
      <div>
        <h1><span>{p.name}</span> {p.line}</h1>
        <p class="summary">{p.summary}</p>
        <dl>
          <div><dt>Built with</dt><dd>{p.stack}</dd></div>
          <div><dt>Status</dt><dd>{p.status}</dd></div>
        </dl>
        <a class="button solid" href={p.repo}>Read the code</a>
      </div>
      <div class="live">
        {#key p.slug}<Demo slug={p.slug} />{/key}
      </div>
    </div>
  </section>

  <div class="wrap body">
    {#each p.sections as s}
      <section>
        <h2>{s.title}</h2>
        <div>
          {#each s.text as t}<p>{t}</p>{/each}
          {#if s.code}
            <figure>
              <figcaption>{s.code.file}</figcaption>
              <!-- svelte-ignore a11y-no-noninteractive-tabindex -->
              <pre tabindex="0" role="region" aria-label={s.code.file}><code>{s.code.body}</code></pre>
            </figure>
          {/if}
        </div>
      </section>
    {/each}
  </div>
</article>

<a class="next" style="--stock:var(--{data.next.tone})" href={work(data.next.slug)}>
  <span class="wrap"><small>Next project</small><b>{data.next.line}</b></span>
</a>

<style>
  .top { background: var(--stock); color: var(--ink); --seat: #fbdce7; --alarm: #a80f28; padding-block: clamp(2rem, 5vw, 4.5rem); }
  .top .wrap { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.05fr); gap: 2.5rem clamp(2rem, 5vw, 5rem); align-items: center; }
  h1 { font-size: clamp(3.25rem, 7vw, 6.25rem); font-weight: 850; }
  h1 span { display: block; margin-bottom: 0.45em; font-size: 0.38em; line-height: 1; }
  .summary { margin-top: 1.25rem; font-size: 1.25rem; line-height: 1.45; }
  dl { margin: 1.5rem 0 1.75rem; }
  dl div { padding: 0.6rem 0; border-top: 1px solid; }
  dt { font-weight: 650; }
  .body { padding-block: clamp(1.5rem, 4vw, 3rem) clamp(4rem, 8vw, 7rem); }
  .body section { display: grid; grid-template-columns: minmax(0, 0.75fr) minmax(0, 1.25fr); gap: 1rem clamp(2rem, 5vw, 5rem); padding-block: clamp(2rem, 4vw, 3.25rem); border-bottom: 1px solid var(--line); }
  .body section:last-child { border: 0; }
  h2 { font-size: clamp(2.25rem, 3.6vw, 3.25rem); }
  .body p { font-size: 1.25rem; line-height: 1.5; }
  figure { margin-top: 1.5rem; }
  figcaption { font-size: 1rem; color: var(--soft); margin-bottom: 0.4rem; }
  pre { background: #1d1a52; color: #ebe8ff; padding: 1.1rem 1.25rem; overflow-x: auto; font: 0.9375rem/1.55 ui-monospace, 'SF Mono', Menlo, Consolas, monospace; tab-size: 4; }
  .next { display: block; background: var(--stock); color: var(--ink); text-decoration: none; padding-block: clamp(2.5rem, 6vw, 5rem); }
  .next span { display: grid; gap: 0.5rem; }
  .next small { font-size: 1.125rem; font-weight: 650; }
  .next b { font: 850 clamp(2.75rem, 7vw, 6rem) / 0.92 var(--display); text-wrap: balance; }
  .next:hover b { text-decoration: underline; text-decoration-thickness: 0.06em; text-underline-offset: 0.12em; }
  @media (max-width: 900px) { .top .wrap, .body section { grid-template-columns: minmax(0, 1fr); } }
</style>
