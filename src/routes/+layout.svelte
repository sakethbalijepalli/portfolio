<script lang="ts">
  import '../app.css';
  import { onNavigate } from '$app/navigation';
  import { page } from '$app/stores';
  import { site } from '$lib/data/site';
  import { home, file } from '$lib/to';

  onNavigate((nav) => {
    const doc = document as Document & { startViewTransition?: (cb: () => Promise<void>) => void };
    if (!doc.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    return new Promise((resolve) => {
      doc.startViewTransition!(async () => {
        resolve();
        await nav.complete;
      });
    });
  });

  function lights() {
    const root = document.documentElement;
    const now = root.dataset.lights ?? (matchMedia('(prefers-color-scheme: dark)').matches ? 'down' : 'up');
    root.dataset.lights = now === 'up' ? 'down' : 'up';
    try { localStorage.setItem('lights', root.dataset.lights); } catch {}
  }
</script>

<a class="skip" href="#main">Skip to content</a>
<header class="house" style={$page.data.project ? `--house: var(--${$page.data.project.tone}); --house-text: var(--ink)` : undefined}>
  <nav class="wrap" aria-label="Main">
    <a class="name" href={home()}>{site.name}</a>
    <div>
      <a href={home('#projects')}>Projects</a>
      <a href={home('#experience')}>Experience</a>
      <a href={home('#contact')}>Contact</a>
      <button on:click={lights} >Theme</button>
    </div>
  </nav>
</header>

<main id="main"><slot /></main>

<footer>
  <div class="wrap">
    <p>{site.name}, Hyderabad</p>
    <ul>
      {#each site.links as l}<li><a href={l.href} rel="me noopener">{l.label}</a></li>{/each}
      <li><a href={file(site.resume)}>Résumé</a></li>
      <li><a href="https://github.com/sakethbalijepalli/portfolio">Source of this site</a></li>
    </ul>
  </div>
</footer>

<style>
  header { background: var(--house); color: var(--house-text); }
  nav { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 0 1.5rem; padding-block: 0.75rem; }
  .name { font: 800 1.625rem/1 var(--display); text-decoration: none; padding-block: 0.6rem; }
  nav div { display: flex; flex-wrap: wrap; gap: 0 1.25rem; }
  nav div a, nav button { display: inline-flex; align-items: center; min-height: 2.75rem; font: 600 1.0625rem/1 var(--body); color: inherit; background: none; border: 0; padding: 0; text-decoration: none; cursor: pointer; }
  nav a:hover, nav button:hover { text-decoration: underline; text-decoration-thickness: 2px; text-underline-offset: 0.25em; }
  @media (max-width: 480px) { nav div { gap: 0 1rem; } nav div a, nav button { font-size: 1rem; } }
  footer { border-top: 1px solid var(--line); padding-block: 2rem 3rem; }
  footer .wrap { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 0.5rem 2rem; }
  footer ul { display: flex; flex-wrap: wrap; gap: 0 1.25rem; }
  footer a { display: inline-block; padding-block: 0.5rem; font-size: 1rem; }
  footer p { padding-block: 0.4rem; }
</style>
