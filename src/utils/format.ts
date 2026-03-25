export function formatNumber(n: number): string {
  return n.toLocaleString("en-US");
}

export function formatHudMessage(
  words: number,
  characters: number,
  lines: number,
  sentences: number,
  tokens: number,
): string {
  return `${formatNumber(words)} words | ${formatNumber(characters)} chars | ${formatNumber(lines)} lines | ${formatNumber(sentences)} sent | ${formatNumber(tokens)} tokens`;
}
