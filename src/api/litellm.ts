import { Model, ModelsResponse, TokenCountResponse } from "../types";

function getHeaders(apiKey: string): Record<string, string> {
  return {
    Authorization: `Bearer ${apiKey}`,
    "Content-Type": "application/json",
  };
}

export async function fetchTokenCount(
  baseUrl: string,
  apiKey: string,
  model: string,
  text: string,
): Promise<number> {
  const url = `${baseUrl.replace(/\/+$/, "")}/utils/token_counter`;
  const response = await fetch(url, {
    method: "POST",
    headers: getHeaders(apiKey),
    body: JSON.stringify({ model, prompt: text }),
  });

  if (!response.ok) {
    throw new Error(
      `Token count failed: ${response.status} ${response.statusText}`,
    );
  }

  const data = (await response.json()) as TokenCountResponse;
  return data.total_tokens;
}

export async function fetchModels(
  baseUrl: string,
  apiKey: string,
): Promise<Model[]> {
  const url = `${baseUrl.replace(/\/+$/, "")}/v1/models`;
  const response = await fetch(url, {
    method: "GET",
    headers: getHeaders(apiKey),
  });

  if (!response.ok) {
    throw new Error(
      `Failed to fetch models: ${response.status} ${response.statusText}`,
    );
  }

  const data = (await response.json()) as ModelsResponse;
  return data.data.sort((a, b) => a.id.localeCompare(b.id));
}
