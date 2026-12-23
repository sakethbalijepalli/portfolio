<script lang="ts">
  import { page } from '$app/stores';
  import { home } from '$lib/to';
</script>

<svelte:head><title>{$page.status === 404 ? 'Page not found' : 'Something broke'}, Saketh Balijepalli</title><meta name="robots" content="noindex" /></svelte:head>
<section class="house">
  <div class="wrap">
    <h1>{$page.status === 404 ? 'That seat does not exist' : 'This one broke by itself'}</h1>
    <p>{$page.status === 404 ? 'The page may have moved in the redesign.' : 'Reload the page, or start again from the front.'}</p>
    <a class="button solid" href={home()}>Back to the front page</a>
  </div>
</section>

<style>
  section { background: var(--house); color: var(--house-text); padding-block: 6rem 9rem; }
  p { margin: 1.25rem 0 1.75rem; font-size: 1.25rem; }
</style>
