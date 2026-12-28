// Pure text helpers for the post list. No imports, so `node --test` can load it.

export function shortTitle(title: string): string {
  const i = title.indexOf(':');
  if (i === -1) return title;
  const head = title.slice(0, i).trim();
  const tail = title.slice(i + 1).trim();
  // Every interview post starts with the same label, so the part before the colon says nothing
  if (tail && /^(interview round|mock interview|phỏng vấn thử)/i.test(head)) return tail[0].toUpperCase() + tail.slice(1);
  return head;
}

export function normalizeSearch(s: string): string {
  return s
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .replace(/[đĐ]/g, 'd')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();
}

export function formatHours(totalMinutes: number): string {
  const h = Math.round((totalMinutes / 60) * 10) / 10;
  return `${h}h`;
}
