<script lang="ts">
  import { onMount } from 'svelte';
  import { race, count, rng, type Buyer } from '$lib/logic/race';

  const ROWS = 'ABCDEFGH'.split('');
  const COLS = 14;
  const BUYERS = 40;

  let lock = false;
  let unique = false;
  let seat = 5 * COLS + 6;
  let seed = 9;
  let run: Buyer[] = race({ buyers: BUYERS, lock, unique, seed });
  let playing = false;
  let plan: HTMLDivElement;
  let canvas: HTMLCanvasElement;
  let frame = 0;
  let still = false;

  const nameOf = (i: number) => ROWS[Math.floor(i / COLS)] + ((i % COLS) + 1);
  // A few seats are gone before the rush, so it looks like a real house.
  const pick = rng(4);
  const gone = new Set(Array.from({ length: 26 }, () => Math.floor(pick() * ROWS.length * COLS)));
  gone.delete(seat);

  $: name = nameOf(seat);
  $: sold = count(run, 'sold');
  $: taken = count(run, 'taken');
  $: rejected = count(run, 'rejected');
  $: headline = playing
    ? `${BUYERS} people want ${name}`
    : sold === 1
      ? `${name} sold once`
      : `${name} sold ${sold} times`;
  $: detail = playing
    ? 'All of them pressed Buy within the same second.'
    : lock
      ? `The lock made everyone queue. The first buyer got the seat, and the other ${taken} were told it had gone.`
      : unique
        ? `${rejected + 1} buyers passed the check together. The database accepted one row and refused ${rejected}.`
        : `${sold} buyers saw a free seat before anyone’s booking was saved. They all have tickets.`;

  function start(newSeed = true) {
    if (newSeed) seed = (seed * 31 + 7) % 9973;
    run = race({ buyers: BUYERS, lock, unique, seed });
    cancelAnimationFrame(frame);
    if (still || !canvas) return;
    playing = true;
    animate();
  }

  function choose(i: number) {
    if (gone.has(i)) return;
    seat = i;
    start();
  }

  function keys(e: KeyboardEvent, i: number) {
    const step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -COLS, ArrowDown: COLS }[e.key];
    if (!step) return;
    e.preventDefault();
    const next = i + step;
    if (next >= 0 && next < ROWS.length * COLS) (plan.querySelector(`[data-i="${next}"]`) as HTMLElement)?.focus();
  }

  function animate() {
    const box = plan.getBoundingClientRect();
    const target = (plan.querySelector(`[data-i="${seat}"]`) as HTMLElement).getBoundingClientRect();
    const dpr = Math.min(devicePixelRatio || 1, 2);
    const W = canvas.clientWidth;
    const H = canvas.clientHeight;
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    const ctx = canvas.getContext('2d')!;
    const css = getComputedStyle(canvas);
    const dark = css.getPropertyValue('color');
    const stamp = css.getPropertyValue('border-top-color');
    const off = canvas.getBoundingClientRect();
    const sx = target.left + target.width / 2 - off.left;
    const sy = target.top + target.height / 2 - off.top;
    const floor = box.bottom - off.top + 16;
    const r = Math.max(3.5, Math.min(6, target.width * 0.24));
    const gap = r * 2.5;
    const rand = rng(seed + 1);
    const dots = run.map(() => ({ x: rand() * W, y: H + 12 + rand() * 60, a: rand() * 6.283, d: rand(), exit: rand() < 0.5 ? -40 : W + 40 }));

    // The queue runs straight down from the seat, then along the foyer.
    const side = sx > W / 2 ? -1 : 1;
    const spot = (n: number) => {
      const down = (n + 1) * gap;
      const room = floor - sy;
      return down < room ? [sx, sy + down] : [sx + side * (down - room), floor];
    };

    const end = Math.max(...run.map((b) => b.done));
    const scale = 2600 / end;
    const t0 = performance.now();
    let last = t0;

    const tick = (now: number) => {
      const t = (now - t0 - 350) / scale;
      const ease = 1 - Math.pow(0.0009, (now - last) / 1000);
      last = now;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      let ahead = 0;
      run.forEach((b, i) => {
        const p = dots[i];
        const over = t >= b.done;
        let to: number[];
        if (over && b.outcome !== 'sold') to = [p.exit, floor + 6 + p.d * 10];
        else if (lock) {
          if (over) to = [sx, sy];
          else if (t >= b.arrive - 200) to = spot(ahead);
          else to = [p.x, H + 20];
          if (!over && t >= b.arrive - 200) ahead++;
        } else {
          const ring = (0.4 + p.d) * r * 3.4;
          to = t >= b.arrive - 160 ? [sx + Math.cos(p.a) * ring, sy + Math.sin(p.a) * ring] : [p.x, H + 20];
        }
        p.x += (to[0] - p.x) * ease;
        p.y += (to[1] - p.y) * ease;
        const lost = over && b.outcome !== 'sold';
        ctx.globalAlpha = (lost ? 0.6 : 1) * Math.max(0, Math.min(1, (H - r - p.y) / 10));
        ctx.fillStyle = lost ? stamp : dark;
        ctx.beginPath();
        ctx.arc(p.x, p.y, r, 0, 6.283);
        ctx.fill();
      });
      ctx.globalAlpha = 1;
      if (t < end + 260 / scale) frame = requestAnimationFrame(tick);
      else {
        ctx.clearRect(0, 0, W, H);
        playing = false;
      }
    };
    frame = requestAnimationFrame(tick);
  }

  onMount(() => {
    still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    // Plays once when it first comes into view, then only when asked.
    const io = new IntersectionObserver((seen) => {
      if (!seen[0].isIntersecting) return;
      io.disconnect();
      start(false);
    }, { threshold: 0.35 });
    io.observe(plan);
    return () => { io.disconnect(); cancelAnimationFrame(frame); };
  });
</script>

<div class="race">
  <div class="hall">
    <svg class="screen" viewBox="0 0 400 22" preserveAspectRatio="none" aria-hidden="true"><path d="M6 20 Q200 -10 394 20" fill="none" stroke="currentColor" stroke-width="4" vector-effect="non-scaling-stroke" /></svg>
    <div class="plan" bind:this={plan} role="group" aria-label="Seat plan. Choose the seat everyone wants." style="--cols:{COLS}">
      {#each ROWS as row, r}
        {#each Array(COLS) as _, c}
          {@const i = r * COLS + c}
          <button
            class="seat"
            class:gone={gone.has(i)}
            class:wanted={i === seat}
            class:bad={i === seat && !playing && sold > 1}
            class:good={i === seat && !playing && sold === 1}
            data-i={i}
            tabindex={i === seat ? 0 : -1}
            aria-label="{row}{c + 1}{gone.has(i) ? ', sold earlier' : ''}"
            aria-pressed={i === seat}
            on:click={() => choose(i)}
            on:keydown={(e) => keys(e, i)}
          ></button>
        {/each}
      {/each}
    </div>
    <canvas bind:this={canvas} aria-hidden="true"></canvas>
  </div>

  <div class="desk">
    <div class="result" aria-live="polite">
      <p class="headline" class:alarm={!playing && sold > 1}>{headline}</p>
      <p class="detail">{detail}</p>
    </div>
    <div class="fan" aria-hidden="true" style="--n:{playing ? 0 : sold}">
      {#if !playing}
        {#each Array(sold) as _, i}
          <span class="stub" style="--i:{i}"><b>{name}</b><small>Admit one</small></span>
        {/each}
      {/if}
    </div>
  </div>

  <div class="controls">
    <label><input type="checkbox" bind:checked={lock} on:change={() => start()} /><span>Lock the row, then check again</span></label>
    <label><input type="checkbox" bind:checked={unique} on:change={() => start()} /><span>Unique constraint in the database</span></label>
    <button class="button solid" on:click={() => start()} disabled={playing}>Send {BUYERS} buyers</button>
  </div>
</div>

<style>
  .race { display: grid; gap: 1.1rem; position: relative; }
  .hall { position: relative; padding-bottom: 1.9rem; }
  .screen { width: 100%; height: 1.4rem; margin-bottom: 0.7rem; }
  .plan { display: grid; grid-template-columns: repeat(var(--cols), minmax(0, 1fr)); gap: clamp(3px, 0.6vw, 7px); }
  .seat { appearance: none; border: 0; padding: 0; aspect-ratio: 1 / 0.86; background: var(--seat); border-radius: 32% 32% 12% 12%; cursor: pointer; position: relative; }
  .seat:hover:not(.gone) { box-shadow: inset 0 0 0 2px currentColor; }
  .seat { color: inherit; }
  .seat.gone { opacity: 0.4; background: currentColor; cursor: default; }
  .seat.wanted { background: var(--yellow); box-shadow: 0 0 0 3px currentColor; z-index: 1; }
  .seat.bad { background: var(--stamp); }
  .seat.good { background: var(--ink); box-shadow: 0 0 0 3px var(--yellow); }
  canvas { position: absolute; inset: 0; width: 100%; height: calc(100% + 1rem); pointer-events: none; color: inherit; border: 0 solid var(--alarm); }

  .desk { display: grid; grid-template-columns: minmax(0, 1fr) clamp(8rem, 36%, 14rem); gap: 1rem; align-items: center; min-height: 8.25rem; }
  .headline { font: 800 clamp(2rem, 3.6vw, 2.9rem) / 0.95 var(--display); }
  .headline.alarm { color: var(--alarm); }
  .detail { margin-top: 0.4rem; font-size: 1.0625rem; line-height: 1.4; min-height: 4.2em; }
  .fan { position: relative; height: 7.5rem; }
  .stub {
    --turn: calc((var(--i) - (var(--n) - 1) / 2) * min(15deg, 84deg / var(--n)));
    position: absolute; left: 50%; bottom: 0; width: 3.7rem; height: 5.6rem; margin-left: -1.85rem;
    display: grid; align-content: space-between; padding: 0.45rem 0.4rem 0.6rem;
    background: radial-gradient(circle at 0 70%, transparent 5px, #fff 5.5px) left / 51% 100% no-repeat, radial-gradient(circle at 100% 70%, transparent 5px, #fff 5.5px) right / 51% 100% no-repeat;
    color: var(--ink); transform-origin: 50% 125%; transform: rotate(var(--turn));
    filter: drop-shadow(0 0 1px #221d69);
    animation: deal 0.35s calc(var(--i) * 45ms) cubic-bezier(0.2, 0.9, 0.3, 1.2) backwards;
  }
  .stub b { font: 850 1.5rem/0.9 var(--display); }
  .stub small { font: 650 0.875rem/1 var(--display); }
  @keyframes deal { from { transform: translateY(2.5rem) rotate(0); opacity: 0; } }

  .controls { display: flex; flex-wrap: wrap; gap: 0.5rem 1.5rem; align-items: center; }
  label { display: inline-flex; align-items: center; gap: 0.6rem; min-height: 2.75rem; cursor: pointer; font-weight: 600; font-size: 1.0625rem; line-height: 1.2; }
  input { appearance: none; color: inherit; flex: none; width: 2.75rem; height: 1.5rem; margin: 0; border: 2px solid currentColor; border-radius: 1rem; cursor: pointer; background: radial-gradient(circle, currentColor 0.42rem, transparent 0.46rem) -0.62rem 50% / 100% 100% no-repeat; transition: background-position 0.15s; }
  input:checked { background-position: 0.62rem 50%; background-color: var(--yellow); color: var(--ink); }
  @media (max-width: 520px) {
    .desk { grid-template-columns: minmax(0, 1fr) 7rem; gap: 0.5rem; }
    .stub { width: 2.7rem; height: 4.4rem; margin-left: -1.35rem; } .stub b { font-size: 1.2rem; }
    .controls .button { width: 100%; }
  }
</style>
