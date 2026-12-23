/** Waiting for several partners, one at a time or all together, with a limit on each call. */
export type Partner = { ms: number; dead: boolean };

export function wait(partners: Partner[], timeout: number) {
  const calls = partners.map((p) => {
    const answered = !p.dead && p.ms <= timeout;
    return { took: answered ? p.ms : timeout, answered };
  });
  return {
    calls,
    sequential: calls.reduce((sum, c) => sum + c.took, 0),
    parallel: Math.max(...calls.map((c) => c.took)),
    answers: calls.filter((c) => c.answered).length
  };
}
