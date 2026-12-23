<script lang="ts">
  import { onMount } from 'svelte';
  import { shorten, type Steps } from '$lib/logic/shortcode';
  let url = 'https://github.com/sakethbalijepalli/go-url-shortener';
  let out: Steps = {
    hash: '4bb47ebfaf2ade6ef69b654359066c533489f96a8d713557693ae30f517582b2',
    number: '7582622577562321586',
    encoded: 'Jbs4QFV2a65',
    code: 'Jbs4QFV2'
  };
  let latest = 0;
  async function update() {
    const mine = ++latest;
    if (!url) return;
    const next = await shorten(url, 'visitor');
    if (mine === latest) out = next;
  }
  onMount(update);
</script>

<div class="demo">
  <label for="long-url">Your link</label>
  <input id="long-url" type="text" inputmode="url" autocomplete="off" spellcheck="false" bind:value={url} on:input={update} />
  {#if url}
  <output for="long-url">{out.code}</output>
  <dl>
    <div><dt>SHA-256 hash, last eight bytes kept</dt><dd class="hash">{out.hash.slice(0, 48)}<mark>{out.hash.slice(48)}</mark></dd></div>
    <div><dt>Read as a number</dt><dd>{out.number}</dd></div>
    <div><dt>In base 58, first eight kept</dt><dd><mark>{out.code}</mark>{out.encoded.slice(8)}</dd></div>
  </dl>
  {:else}
  <p class="none">The service refuses an empty link.</p>
  {/if}
</div>

<style>
  .demo { display: grid; }
  label { font-weight: 650; }
  input { width: 100%; min-height: 3rem; margin-top: 0.35rem; padding: 0 0.8rem; border: 2px solid var(--ink); border-radius: 0; background: #fff; color: var(--ink); font: 1.0625rem var(--body); }
  output { display: block; font: 850 clamp(4rem, 9vw, 6.5rem) / 1 var(--display); margin: 1rem 0 0.75rem; font-variant-numeric: tabular-nums; }
  .none { margin-top: 1rem; font-weight: 650; }
  dl > div { padding: 0.6rem 0; border-top: 1px solid; }
  dt { font-size: 1rem; }
  dd { font-weight: 650; font-variant-numeric: tabular-nums; overflow-wrap: anywhere; line-height: 1.35; }
  mark { background: var(--ink); color: #fff; padding: 0 0.15em; }
</style>
