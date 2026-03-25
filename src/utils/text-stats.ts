import { TextStats } from "../types";

export function countWords(text: string): number {
  return text.split(/\s+/).filter(Boolean).length;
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
  return text.split(/[.!?]+/).filter((s) => s.trim().length > 0).length;
}

export function countParagraphs(text: string): number {
  if (text.trim().length === 0) return 0;
  return text.split(/\n\s*\n/).filter((p) => p.trim().length > 0).length || 1;
}

export type Language = "ru" | "en";

export function detectLanguage(text: string): Language {
  const cyrillic = text.match(/[\u0400-\u04FF]/g)?.length ?? 0;
  const latin = text.match(/[A-Za-z]/g)?.length ?? 0;
  return cyrillic > latin ? "ru" : "en";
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
  const words = text.split(/\s+/).filter(Boolean);
  return new Set(words.map((w) => w.toLowerCase())).size;
}

export function getAverageWordLength(text: string): number {
  const words = text.split(/\s+/).filter(Boolean);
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
  const sentences = text.split(/[.!?]+/).filter((s) => s.trim().length > 0);
  if (sentences.length === 0) return { text: "", words: 0 };

  let longest = sentences[0];
  let maxWords = 0;

  for (const s of sentences) {
    const wc = s.trim().split(/\s+/).filter(Boolean).length;
    if (wc > maxWords) {
      maxWords = wc;
      longest = s.trim();
    }
  }

  return { text: longest, words: maxWords };
}

export function getTextStats(text: string): TextStats {
  return {
    words: countWords(text),
    characters: countCharacters(text),
    charactersNoSpaces: countCharactersNoSpaces(text),
    lines: countLines(text),
    sentences: countSentences(text),
    paragraphs: countParagraphs(text),
    uniqueWords: countUniqueWords(text),
    averageWordLength: getAverageWordLength(text),
    averageSentenceLength: getAverageSentenceLength(text),
    longestSentence: getLongestSentence(text),
  };
}
