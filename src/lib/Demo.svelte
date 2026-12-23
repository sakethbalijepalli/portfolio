<script lang="ts">
  import SeatRace from './demos/SeatRace.svelte';
  import Webhook from './demos/Webhook.svelte';
  import Fallback from './demos/Fallback.svelte';
  import ShortCode from './demos/ShortCode.svelte';
  import Agents from './demos/Agents.svelte';
  export let slug: string;
  const demos: Record<string, any> = {
    'movie-reservation': SeatRace,
    spacebook: Webhook,
    'ai-fallback': Fallback,
    'url-shortener': ShortCode,
    'dance-agents': Agents
  };
</script>

<svelte:component this={demos[slug]} />
