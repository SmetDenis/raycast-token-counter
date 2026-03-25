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
  lines: number;
  sentences: number;
  paragraphs: number;
}
