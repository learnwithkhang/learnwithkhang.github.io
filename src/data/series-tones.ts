// Series whose cover photo is already used by another series are shown on a solid colour instead,
// so the same photo never appears twice on a page.
export type SeriesTone = 'red' | 'ink' | 'gold';
const TONES: Record<string, SeriesTone> = { net: 'red', dsa: 'ink', 'system-design': 'gold' };
export const toneOf = (id: string): SeriesTone | null => TONES[id] ?? null;
