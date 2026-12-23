<script lang="ts">
  import { deliver, type Booking, type Delivery } from '$lib/logic/webhook';
  const fresh: Booking = { status: 'PENDING', amount: 1200 };
  let booking = fresh;
  let log: { id: number; sent: string; result: string; ok: boolean }[] = [];
  let id = 0;
  function send(sent: string, d: Delivery) {
    const out = deliver(booking, d);
    booking = out.booking;
    log = [{ id: ++id, sent, result: out.result, ok: out.ok }, ...log].slice(0, 3);
  }
  const reset = () => { booking = fresh; log = []; };
</script>

<div class="demo">
  <p class="state">Booking for ₹1,200 is <b class:done={booking.status === 'CONFIRMED'}>{booking.status === 'CONFIRMED' ? 'confirmed' : 'waiting for payment'}</b></p>
  <div class="row">
    <button class="button solid" on:click={() => send('₹1,200, signed', { signed: true, amount: 1200 })}>Deliver the payment</button>
    <button class="button" on:click={() => send('₹12, signed', { signed: true, amount: 12 })}>Send ₹12</button>
    <button class="button" on:click={() => send('₹1,200, forged', { signed: false, amount: 1200 })}>Forge one</button>
  </div>
  <ol aria-live="polite">
    {#each log as l (l.id)}
      <li><span>{l.sent}</span><strong class:no={!l.ok}>{l.result}</strong></li>
    {:else}
      <li class="empty">Nothing delivered yet. Press “Deliver the payment” twice.</li>
    {/each}
  </ol>
  <button class="again" on:click={reset} disabled={!log.length}>Start over</button>
</div>

<style>
  .demo { display: grid; gap: 1rem; }
  .state { font: 800 2rem/1 var(--display); }
  .state b { display: inline-block; font-weight: inherit; }
  .state .done { background: var(--ink); color: #fff; padding: 0 0.3em 0.08em; }
  .row { display: flex; flex-wrap: wrap; gap: 0.6rem; }
  ol { border-top: 2px solid; }
  li { display: grid; grid-template-columns: 8.5rem 1fr; gap: 0.75rem; padding: 0.6rem 0; border-bottom: 1px solid; line-height: 1.3; font-size: 1.0625rem; }
  .empty { display: block; border: 0; }
  strong { font-weight: 650; }
  .no { color: #970d24; }
  .again { justify-self: start; min-height: 2.75rem; padding: 0; background: none; border: 0; color: inherit; font: inherit; text-decoration: underline; text-underline-offset: 0.2em; cursor: pointer; }
  .again:disabled { opacity: 0.55; cursor: default; }
  @media (max-width: 480px) { li { grid-template-columns: 1fr; gap: 0; } }
</style>
