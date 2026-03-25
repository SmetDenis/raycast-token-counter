export interface Preferences {
  apiUrl: string;
  apiKey: string;
}

export interface Model {
  id: string;
}

export interface ModelsResponse {
  data: Model[];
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
