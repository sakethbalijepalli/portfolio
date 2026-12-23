import test from 'node:test';
import assert from 'node:assert/strict';
import { race, count } from '../src/lib/logic/race.ts';
import { shorten } from '../src/lib/logic/shortcode.ts';
import { deliver } from '../src/lib/logic/webhook.ts';
import { wait } from '../src/lib/logic/fanout.ts';
import { decide } from '../src/lib/logic/rules.ts';
import { walk } from '../src/lib/logic/fallback.ts';

const seeds = Array.from({ length: 500 }, (_, i) => i + 1);

test('either protection sells the seat exactly once', () => {
  for (const seed of seeds)
    for (const [lock, unique] of [[true, true], [true, false], [false, true]]) {
      const run = race({ buyers: 40, lock, unique, seed });
      assert.equal(count(run, 'sold'), 1);
      assert.equal(run.length, 40);
    }
});

test('with no protection the seat is oversold', () => {
  for (const seed of seeds)
    assert.ok(count(race({ buyers: 40, lock: false, unique: false, seed }), 'sold') > 1);
});

test('short codes match the expectations in the Go repo', async () => {
  const user = 'e0dba740-fc4b-4977-872c-d360239e6b1a';
  const cases = {
    'https://www.guru3d.com/news-story/spotted-ryzen-threadripper-pro-3995wx-processor-with-8-channel-ddr4,2.html': 'jTa4L57P',
    'https://spectrum.ieee.org/automaton/robotics/home-robots/hello-robots-stretch-mobile-manipulator': 'dhZTayYQ'
  };
  for (const [url, code] of Object.entries(cases)) assert.equal((await shorten(url, user)).code, code);
});

test('a payment confirms a booking once', () => {
  const pending = { status: 'PENDING', amount: 1200 } as const;
  assert.equal(deliver(pending, { signed: false, amount: 1200 }).booking.status, 'PENDING');
  assert.equal(deliver(pending, { signed: true, amount: 12 }).booking.status, 'PENDING');
  const once = deliver(pending, { signed: true, amount: 1200 });
  assert.equal(once.booking.status, 'CONFIRMED');
  assert.match(deliver(once.booking, { signed: true, amount: 1200 }).result, /Duplicate/);
});

test('fallback stops at the first provider that answers', () => {
  assert.deepEqual(walk(['failing', 'working', 'working']), ['failed', 'answered', 'idle']);
  assert.deepEqual(walk(['missing', 'failing', 'failing']), ['skipped', 'failed', 'failed']);
});

test('a silent partner costs one timeout, and only once in parallel', () => {
  const partners = [900, 1600, 700].map((ms, i) => ({ ms, dead: i === 2 }));
  const out = wait(partners, 2000);
  assert.deepEqual([out.sequential, out.parallel, out.answers], [4500, 2000, 2]);
});

test('a decision always comes with a reason', () => {
  const rules = { minScore: 640, maxDebt: 43, reviewBand: 20 };
  assert.equal(decide({ name: '', score: 742, debt: 22 }, rules).state, 'Approved');
  assert.equal(decide({ name: '', score: 648, debt: 31 }, rules).state, 'Manual review');
  const both = decide({ name: '', score: 600, debt: 50 }, rules);
  assert.equal(both.state, 'Declined');
  assert.equal(both.reasons.length, 2);
});
