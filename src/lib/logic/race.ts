/**
 * Models what happens when many buyers ask for the same seat at once.
 * The rules follow ReservationService.createReservation in the
 * moviereservationsystem repo: lock the seat row, re-check, then insert,
 * with UNIQUE (showtime_id, seat_id) behind it. Timings are invented.
 */
export type Outcome = 'sold' | 'taken' | 'rejected';
export type Buyer = { id: number; arrive: number; check: number; done: number; outcome: Outcome };
export type RaceOptions = { buyers: number; lock: boolean; unique: boolean; seed: number };

export function rng(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function race({ buyers, lock, unique, seed }: RaceOptions): Buyer[] {
  const rand = rng(seed);
  const queue = Array.from({ length: buyers }, () => rand() * 600).sort((a, b) => a - b);

  if (lock) {
    // Row lock held: one transaction at a time, and each re-checks before writing.
    let free = 0;
    let sold = false;
    return queue.map((arrive, id) => {
      const check = Math.max(arrive, free);
      const outcome: Outcome = sold ? 'taken' : 'sold';
      const done = check + (sold ? 18 : 90);
      sold = true;
      free = done;
      return { id, arrive, check, done, outcome };
    });
  }

  // No lock: everyone reads at once and only sees tickets already committed.
  const all: Buyer[] = queue.map((arrive, id) => {
    const check = arrive + 10 + rand() * 30;
    return { id, arrive, check, done: check + 60 + rand() * 120, outcome: 'sold' };
  });
  const commits: number[] = [];
  for (const b of [...all].sort((a, z) => a.check - z.check)) {
    if (commits.some((c) => c <= b.check)) {
      b.outcome = 'taken';
      b.done = b.check + 12;
    } else {
      commits.push(b.done);
    }
  }
  if (unique) {
    // The constraint lets the first insert commit and refuses the rest.
    const first = Math.min(...commits);
    for (const b of all) if (b.outcome === 'sold' && b.done !== first) b.outcome = 'rejected';
  }
  return all;
}

export const count = (run: Buyer[], outcome: Outcome) => run.filter((b) => b.outcome === outcome).length;
