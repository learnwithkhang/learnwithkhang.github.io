// SVG text does not wrap by itself. No imports, so `node --test` can load it.

/** Split `text` into lines of at most `max` characters, breaking at spaces. A longer single word keeps its own line. */
export function wrapWords(text: string, max: number): string[] {
  const lines: string[] = [];
  for (const word of text.split(' ')) {
    const last = lines.at(-1);
    if (last !== undefined && last.length + 1 + word.length <= max) lines[lines.length - 1] = `${last} ${word}`;
    else lines.push(word);
  }
  return lines;
}
