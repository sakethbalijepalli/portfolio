/** A made-up lending policy, to show decisions and decline reasons driven by configuration. */
export type Rules = { minScore: number; maxDebt: number; reviewBand: number };
export type Applicant = { name: string; score: number; debt: number };
export type Decision = { state: 'Approved' | 'Manual review' | 'Declined'; reasons: string[] };

export function decide(a: Applicant, r: Rules): Decision {
  const reasons: string[] = [];
  if (a.score < r.minScore) reasons.push(`Credit score ${a.score} is below ${r.minScore}`);
  if (a.debt > r.maxDebt) reasons.push(`Debt is ${a.debt}% of income, above ${r.maxDebt}%`);
  if (reasons.length) return { state: 'Declined', reasons };
  if (a.score < r.minScore + r.reviewBand)
    return { state: 'Manual review', reasons: [`Credit score ${a.score} is within ${r.reviewBand} of the limit`] };
  return { state: 'Approved', reasons: ['Passed every rule'] };
}
