/** The walk in SpringAI's ChatService.executeWithFallback. */
export type State = 'working' | 'failing' | 'missing';
export type Step = 'answered' | 'failed' | 'skipped' | 'idle';

export function walk(states: State[]): Step[] {
  let answered = false;
  return states.map((s) => {
    if (answered) return 'idle';
    if (s === 'missing') return 'skipped';
    if (s === 'failing') return 'failed';
    answered = true;
    return 'answered';
  });
}
