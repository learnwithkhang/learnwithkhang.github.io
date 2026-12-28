/** Six versions of the buying-power check, calculated like Go's int64 (values wrap around on overflow). */
const wrap = (n: bigint) => BigInt.asIntN(64, n);
const mul = (a: bigint, b: bigint) => wrap(a * b);
const add = (a: bigint, b: bigint) => wrap(a + b);
const RATE = 15n;
/** The fee in VND at 0.15%, rounded up; same formula as demo/ai-swe/orders/fee.go. */
export const fee = (value: bigint) => add(mul(value, RATE), 9999n) / 10000n;

export type Version = 'noFee' | 'strict' | 'float' | 'floor' | 'plain' | 'good';
type Check = (cash: bigint, qty: bigint, price: bigint) => boolean;
export const VERSIONS: Record<Version, Check> = {
  noFee: (cash, qty, price) => cash >= mul(qty, price),
  strict: (cash, qty, price) => { const v = mul(qty, price); return cash > add(v, fee(v)); },
  float: (cash, qty, price) => Number(cash) >= Number(mul(qty, price)) * 1.0015,
  floor: (cash, qty, price) => { const v = mul(qty, price); return cash >= add(v, mul(v, RATE) / 10000n); },
  plain: (cash, qty, price) => { const v = mul(qty, price); return cash >= add(v, fee(v)); },
  good: (cash, qty, price) => { if (price > cash / qty) return false; const v = mul(qty, price); return cash >= add(v, fee(v)); },
};

export type CaseId = 'plenty' | 'little' | 'exact' | 'noFee' | 'rounds' | 'huge';
export const CASES: { id: CaseId; cash: bigint; qty: bigint; price: bigint; want: boolean }[] = [
  { id: 'plenty', cash: 20_000_000n, qty: 100n, price: 120_000n, want: true },
  { id: 'little', cash: 1_000_000n, qty: 100n, price: 120_000n, want: false },
  { id: 'exact', cash: 12_018_000n, qty: 100n, price: 120_000n, want: true },
  { id: 'noFee', cash: 12_000_000n, qty: 100n, price: 120_000n, want: false },
  { id: 'rounds', cash: 100_250n, qty: 100n, price: 1_001n, want: false },
  { id: 'huge', cash: 20_000_000n, qty: 100n, price: 100_000_000_000_000_000n, want: false },
];

/** The ids of the cases that fail for a version. */
export const failing = (v: Version): CaseId[] => CASES.filter((c) => VERSIONS[v](c.cash, c.qty, c.price) !== c.want).map((c) => c.id);
