export interface Preferences {
  apiUrl: string;
  apiKey: string;
  model: string;
}

export interface TokenCountResponse {
  total_tokens: number;
}

export interface TextStats {
  words: number;
  characters: number;
  charactersNoSpaces: number;
  charactersClean: number;
  lines: number;
  sentences: number;
  paragraphs: number;
  uniqueWords: number;
  averageWordLength: number;
  averageSentenceLength: number;
  longestSentence: { text: string; words: number };
}
