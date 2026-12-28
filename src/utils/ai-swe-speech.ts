/** Seconds needed to say a text at a calm pace. Vietnamese words are single syllables, so more of them fit in a minute. */
export function speakingSeconds(text: string, wordsPerMinute: number): number {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.round((words / wordsPerMinute) * 60);
}
