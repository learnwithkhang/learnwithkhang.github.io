// Models behind the fe-typescript demos. The compiler cannot run in the page, so every type and error
// below was copied from tsc 7.0.2 (strict) on the same code; the tests pin them.

export type Check = 'null' | 'string' | 'number' | 'falsy';
type Member = 'string' | 'number' | 'null';
export const CHECK_CODE: Record<Check, string> = { null: 'v === null', string: "typeof v === 'string'", number: "typeof v === 'number'", falsy: '!v' };
const ALL: Member[] = ['string', 'number', 'null'];

export const typeText = (m: Member[]): string => (m.length ? m.join(' | ') : 'never');

const inside = (m: Member[], c: Check): Member[] => (c === 'falsy' ? m : m.filter((x) => x === c));
// `!v` is false only for a truthy value, so only null is certainly gone: '' and 0 are falsy too.
const after = (m: Member[], c: Check): Member[] => m.filter((x) => x !== (c === 'falsy' ? 'null' : c));

export function narrow(first: Check, second: Check) {
  const rest = after(ALL, first);
  return { inside1: inside(ALL, first), after1: rest, inside2: inside(rest, second), after2: after(rest, second) };
}

const passes = (v: string | number | null, c: Check): boolean =>
  c === 'null' ? v === null : c === 'falsy' ? !v : typeof v === c;

/** Which `return` a value reaches at run time: 1, 2, or 3 for the last line. */
export const reaches = (v: string | number | null, first: Check, second: Check): 1 | 2 | 3 =>
  passes(v, first) ? 1 : passes(v, second) ? 2 : 3;

export type Price = 'number' | 'string' | 'missing';
export type How = 'literal' | 'variable';
interface Verdict { code: string; message: string }

export function shapeSource(price: Price, extra: boolean): string {
  const fields = ["name: 'Mug'"];
  if (price !== 'missing') fields.push(price === 'number' ? 'price: 90' : "price: '90'");
  if (extra) fields.push('stock: 3');
  return `{ ${fields.join(', ')} }`;
}

/** The first error tsc reports when the object is used as `Product`, or null when it is accepted. */
export function checkShape(price: Price, extra: boolean, how: How): Verdict | null {
  const excess = { code: 'TS2353', message: "Object literal may only specify known properties, and 'stock' does not exist in type 'Product'." };
  const missing = { code: 'TS2741', message: `Property 'price' is missing in type '{ name: string;${extra ? ' stock: number;' : ''} }' but required in type 'Product'.` };
  if (price === 'string') {
    if (how === 'literal') return { code: 'TS2322', message: "Type 'string' is not assignable to type 'number'." };
    return { code: 'TS2322', message: `Type '{ name: string; price: string;${extra ? ' stock: number;' : ''} }' is not assignable to type 'Product'.` };
  }
  if (extra && how === 'literal') return excess;
  return price === 'missing' ? missing : null;
}

export type Flags = { loading: boolean; data: boolean; error: boolean };
type Status = 'idle' | 'loading' | 'success' | 'error';

/** The member of the Request union that holds exactly these facts, or null when none does. */
export function statusFor({ loading, data, error }: Flags): Status | null {
  const on = [loading, data, error].filter(Boolean).length;
  if (on > 1) return null;
  return loading ? 'loading' : data ? 'success' : error ? 'error' : 'idle';
}

export type Op = 'Pick' | 'Omit' | 'Partial' | 'Record';
const PRODUCT_FIELDS = [['id', 'number'], ['name', 'string'], ['price', 'number']] as const;
export const KEYS = ['id', 'name', 'price', 'titel'];

const shape = (fields: string[]): string => (fields.length ? `{ ${fields.join('; ')} }` : '{}');

export function utility(op: Op, chosen: string[]): { source: string; result: string | null; error: string | null } {
  const keys = KEYS.filter((k) => chosen.includes(k));
  const list = keys.length ? keys.map((k) => `'${k}'`).join(' | ') : 'never';
  const source = op === 'Partial' ? 'Partial<Product>' : op === 'Record' ? `Record<${list}, number>` : `${op}<Product, ${list}>`;
  if (op === 'Pick' && keys.includes('titel')) {
    const union = keys.map((k) => `"${k}"`).join(' | ');
    return { source, result: null, error: `TS2344: Type '${union}' does not satisfy the constraint 'keyof Product'.` };
  }
  const fields =
    op === 'Record' ? keys.map((k) => `${k}: number`)
    : PRODUCT_FIELDS.filter(([k]) => (op === 'Partial' ? true : op === 'Pick' ? keys.includes(k) : !keys.includes(k)))
      .map(([k, t]) => `${k}${op === 'Partial' ? '?' : ''}: ${t}`);
  return { source, result: shape(fields), error: null };
}

interface Product { name: string; price: number }

function isProduct(v: unknown): v is Product {
  return typeof v === 'object' && v !== null
    && 'name' in v && typeof v.name === 'string'
    && 'price' in v && typeof v.price === 'number';
}

const lines = (p: Product): string[] => [`label: ${p.name.toUpperCase()}`, `total: ${p.price + 15000}`];

/** What really happens when the parsed body is only declared to be a Product. */
export function runWithAs(json: string): { out: string[]; threw: boolean } {
  const p = JSON.parse(json) as Product;
  try {
    return { out: lines(p), threw: false };
  } catch (error) {
    return { out: [String(error)], threw: true };
  }
}

export function runWithGuard(json: string): { out: string[]; rejected: boolean } {
  const body: unknown = JSON.parse(json);
  return isProduct(body) ? { out: lines(body), rejected: false } : { out: ['Unexpected data from the server'], rejected: true };
}
