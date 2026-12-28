/** Prices in USD per million tokens, read from the Claude pricing page on 28 December 2026. */
export const PRICES = {
  opus: { name: 'Opus 5.6', input: 4, output: 20, cacheRead: 0.2, cacheWrite: 5 },
  sonnet: { name: 'Sonnet 5.6', input: 2, output: 10, cacheRead: 0.1, cacheWrite: 2.5 },
  haiku: { name: 'Haiku 5.5', input: 0.1, output: 0.5, cacheRead: 0.01, cacheWrite: 0.125 },
} as const;
export type ModelId = keyof typeof PRICES;

export interface Shape { system: number; question: number; answer: number }

/** Input tokens of request number `turn` (from 1): instructions, all earlier turns and the new question. */
export const inputOfTurn = (s: Shape, turn: number) => s.system + (turn - 1) * (s.question + s.answer) + s.question;

/** Input and output tokens of a whole conversation when the history is sent again with each request. */
export function conversationTokens(s: Shape, turns: number) {
  let input = 0;
  for (let t = 1; t <= turns; t++) input += inputOfTurn(s, t);
  return { input, output: turns * s.answer };
}

export const costUsd = (model: ModelId, input: number, output: number) =>
  (input * PRICES[model].input + output * PRICES[model].output) / 1e6;

/** Cost of the same prefix in `requests` requests that all arrive while the cache is alive. */
export function prefixCostUsd(model: ModelId, prefix: number, requests: number, cached: boolean) {
  const p = PRICES[model];
  return (cached ? prefix * p.cacheWrite + (requests - 1) * prefix * p.cacheRead : requests * prefix * p.input) / 1e6;
}
