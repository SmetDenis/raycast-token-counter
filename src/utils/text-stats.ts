import { TextStats } from "../types";

export function stripMarkdown(text: string): string {
  let result = text;
  // Fenced code blocks
  result = result.replace(/```[\s\S]*?```/g, "");
  // Inline code
  result = result.replace(/`[^`]+`/g, "");
  // Images
  result = result.replace(/!\[([^\]]*)\]\([^)]*\)/g, "$1");
  // Links
  result = result.replace(/\[([^\]]*)\]\([^)]*\)/g, "$1");
  // Headings
  result = result.replace(/^#{1,6}\s+/gm, "");
  // Bold/italic with *
  result = result.replace(/\*{1,3}([^*]+)\*{1,3}/g, "$1");
  // Bold/italic with _
  result = result.replace(/_{1,3}([^_]+)_{1,3}/g, "$1");
  // Strikethrough
  result = result.replace(/~~([^~]+)~~/g, "$1");
  // Horizontal rules
  result = result.replace(/^[-*_]{3,}\s*$/gm, "");
  // List markers
  result = result.replace(/^[\s]*[-*+]\s+/gm, "");
  // Numbered lists
  result = result.replace(/^[\s]*\d+\.\s+/gm, "");
  // Blockquotes
  result = result.replace(/^>\s*/gm, "");
  // HTML tags
  result = result.replace(/<[^>]+>/g, "");
  // Collapse multiple blank lines
  result = result.replace(/\n{3,}/g, "\n\n");
  return result.trim();
}

const PLACEHOLDER = "\x00";

const ABBREVIATIONS_RU = [
  "т",
  "д",
  "п",
  "е",
  "г",
  "гг",
  "н",
  "э",
  "пр",
  "др",
  "руб",
  "коп",
  "тыс",
  "млн",
  "млрд",
  "см",
  "им",
  "проф",
  "доц",
  "акад",
];

const ABBREVIATIONS_EN = [
  "mr",
  "mrs",
  "ms",
  "dr",
  "prof",
  "sr",
  "jr",
  "vs",
  "etc",
  "inc",
  "ltd",
  "corp",
  "dept",
  "avg",
  "approx",
  "fig",
  "vol",
  "no",
  "st",
];

const ABBREVIATIONS_MULTI = ["e.g", "i.e", "a.m", "p.m"];

const ABBR_PATTERN = new RegExp(
  `(?:^|\\s)(${[...ABBREVIATIONS_RU, ...ABBREVIATIONS_EN].join("|")})\\.(?=\\s|$|[,;:)])`,
  "gim",
);

const MULTI_ABBR_PATTERN = new RegExp(
  `(${ABBREVIATIONS_MULTI.map((a) => a.replace(/\./g, "\\.")).join("|")})\\.`,
  "gi",
);

function extractWords(text: string): string[] {
  return text
    .split(/\s+/)
    .map((w) => w.replace(/^[\p{P}]+|[\p{P}]+$/gu, ""))
    .filter(Boolean);
}

function protectAbbreviations(line: string): string {
  let processed = line;
  processed = processed.replace(MULTI_ABBR_PATTERN, (m) =>
    m.replace(/\./g, PLACEHOLDER),
  );
  processed = processed.replace(ABBR_PATTERN, (m) =>
    m.replace(/\.$/, PLACEHOLDER),
  );
  processed = processed.replace(
    /\b([A-ZА-ЯЁ])\.(?=\s*[A-ZА-ЯЁa-zа-яё])/g,
    `$1${PLACEHOLDER}`,
  );
  processed = processed.replace(/(\d)\.(\d)/g, `$1${PLACEHOLDER}$2`);
  processed = processed.replace(/\.{3,}/g, "\u2026");
  return processed;
}

function restorePlaceholders(s: string): string {
  return s.replace(new RegExp(PLACEHOLDER, "g"), ".").trim();
}

function splitSentences(text: string): string[] {
  const lines = text.split("\n");
  const sentences: string[] = [];

  for (const line of lines) {
    const trimmed = line.trim();
    if (trimmed.length === 0) continue;

    const processed = protectAbbreviations(trimmed);
    const hasSentenceEnding = /[.!?;\u2026]/.test(processed);

    if (hasSentenceEnding) {
      const parts = processed
        .split(/[.!?;\u2026]+/)
        .map(restorePlaceholders)
        .filter((s) => s.length > 0);
      sentences.push(...parts);
    } else {
      sentences.push(restorePlaceholders(processed));
    }
  }

  return sentences;
}

export function countWords(text: string): number {
  return extractWords(text).length;
}

export function countCharacters(text: string): number {
  return text.length;
}

export function countCharactersNoSpaces(text: string): number {
  return text.replace(/\s/g, "").length;
}

export function countLines(text: string): number {
  if (text.length === 0) return 0;
  return text.split("\n").length;
}

export function countSentences(text: string): number {
  return splitSentences(text).length;
}

export function countParagraphs(text: string): number {
  if (text.trim().length === 0) return 0;
  return text.split(/\n\s*\n/).filter((p) => p.trim().length > 0).length || 1;
}

export type Language = "ru" | "en";

export function detectLanguage(text: string): Language {
  const cyrillic = text.match(/[\u0400-\u04FF]/g)?.length ?? 0;
  const latin = text.match(/[A-Za-z]/g)?.length ?? 0;
  const total = cyrillic + latin;
  if (total < 10) return "en";
  return cyrillic / total > 0.1 ? "ru" : "en";
}

const READING_WPM: Record<Language, number> = { en: 230, ru: 150 };
const SPEAKING_WPM: Record<Language, number> = { en: 150, ru: 120 };

export function readingTimeMinutes(words: number, lang: Language): number {
  return Math.ceil((words / READING_WPM[lang]) * 10) / 10;
}

export function speakingTimeMinutes(words: number, lang: Language): number {
  return Math.ceil((words / SPEAKING_WPM[lang]) * 10) / 10;
}

export function countUniqueWords(text: string): number {
  return new Set(extractWords(text).map((w) => w.toLowerCase())).size;
}

export function getAverageWordLength(text: string): number {
  const words = extractWords(text);
  if (words.length === 0) return 0;
  const totalChars = words.reduce((sum, w) => sum + w.length, 0);
  return Math.round((totalChars / words.length) * 10) / 10;
}

export function getAverageSentenceLength(text: string): number {
  const words = countWords(text);
  const sentences = countSentences(text);
  if (sentences === 0) return 0;
  return Math.round((words / sentences) * 10) / 10;
}

export function getLongestSentence(text: string): {
  text: string;
  words: number;
} {
  const sentences = splitSentences(text);
  if (sentences.length === 0) return { text: "", words: 0 };

  let longest = sentences[0];
  let maxWords = 0;

  for (const s of sentences) {
    const wc = extractWords(s).length;
    if (wc > maxWords) {
      maxWords = wc;
      longest = s;
    }
  }

  return { text: longest, words: maxWords };
}

export function getTextStats(text: string): TextStats {
  const stripped = stripMarkdown(text);
  return {
    words: countWords(stripped),
    characters: countCharacters(text),
    charactersNoSpaces: countCharactersNoSpaces(text),
    charactersClean: countCharacters(stripped),
    lines: countLines(text),
    sentences: countSentences(stripped),
    paragraphs: countParagraphs(text),
    uniqueWords: countUniqueWords(stripped),
    averageWordLength: getAverageWordLength(stripped),
    averageSentenceLength: getAverageSentenceLength(stripped),
    longestSentence: getLongestSentence(stripped),
  };
}
