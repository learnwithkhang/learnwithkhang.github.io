// Pure logic of the demos in the ai-swe-what-is-an-llm post.

export interface Option { token: string; p: number }
export const END = '.';

/** Next-token probabilities counted from a tiny corpus: last two tokens first, then the last one. */
export function nextOptions(corpus: string[][], text: string[]): Option[] {
  if (text.at(-1) === END) return [];
  for (let size = Math.min(2, text.length); size >= 0; size--) {
    const tail = text.slice(text.length - size);
    const counts = new Map<string, number>();
    for (const line of corpus) {
      // With no text yet, only the first token of each sentence counts.
      const last = size === 0 ? 0 : line.length - size - 1;
      for (let i = 0; i <= last; i++) {
        if (tail.every((t, k) => line[i + k] === t)) counts.set(line[i + size], (counts.get(line[i + size]) ?? 0) + 1);
      }
    }
    const total = [...counts.values()].reduce((a, b) => a + b, 0);
    if (total) return [...counts].map(([token, n]) => ({ token, p: n / total })).sort((a, b) => b.p - a.p);
  }
  return [];
}

/** Draw one option; r is a number in [0, 1). */
export function draw(options: Option[], r: number): string {
  let sum = 0;
  for (const o of options) {
    sum += o.p;
    if (r < sum) return o.token;
  }
  return options[options.length - 1].token;
}

export function softmax(scores: number[]): number[] {
  const top = Math.max(...scores);
  const e = scores.map((s) => Math.exp(s - top));
  const sum = e.reduce((a, b) => a + b, 0);
  return e.map((x) => x / sum);
}

/** One training step: raise the score of the right token, lower the others in proportion to their error. */
export function trainStep(scores: number[], right: number, rate = 0.5): number[] {
  const p = softmax(scores);
  return scores.map((s, i) => s + rate * ((i === right ? 1 : 0) - p[i]));
}

/** Rescale probabilities by temperature; 0 keeps only the most likely one. */
export function withTemperature(ps: number[], t: number): number[] {
  if (t <= 0) {
    const best = ps.indexOf(Math.max(...ps));
    return ps.map((_, i) => (i === best ? 1 : 0));
  }
  return softmax(ps.map((p) => Math.log(p) / t));
}

/** Attention for one token: match its query with every key (dot product), then turn the scores into weights. */
export function attend(query: number[], keys: number[][]): { scores: number[]; weights: number[] } {
  const scores = keys.map((k) => k.reduce((sum, x, i) => sum + x * query[i], 0));
  return { scores, weights: softmax(scores) };
}
