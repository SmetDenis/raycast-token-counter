export async function fetchTokenCount(
  baseUrl: string,
  apiKey: string,
  model: string,
  text: string,
): Promise<number> {
  const base = baseUrl.replace(/\/+$/, "");
  const url = `${base}/models/${model}:countTokens`;
  const response = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      contents: [{ parts: [{ text }] }],
    }),
  });

  if (!response.ok) {
    throw new Error(
      `Token count failed: ${response.status} ${response.statusText}`,
    );
  }

  const data = (await response.json()) as { totalTokens: number };
  return data.totalTokens;
}
