import {
  getPreferenceValues,
  getSelectedText,
  LocalStorage,
  showHUD,
} from "@raycast/api";
import { fetchTokenCount } from "./api/litellm";
import { Preferences } from "./types";
import { getTextStats } from "./utils/text-stats";
import { formatHudMessage } from "./utils/format";

export default async function CounterHud() {
  try {
    const { apiUrl, apiKey } = getPreferenceValues<Preferences>();

    let text: string;
    try {
      text = await getSelectedText();
    } catch {
      await showHUD("No text selected");
      return;
    }

    if (!text.trim()) {
      await showHUD("Selected text is empty");
      return;
    }

    const model = await LocalStorage.getItem<string>("selectedModel");
    if (!model) {
      await showHUD("No model selected. Use Count Tokens command first.");
      return;
    }

    const stats = getTextStats(text);
    const tokenCount = await fetchTokenCount(apiUrl, apiKey, model, text);
    await showHUD(formatHudMessage(stats.words, stats.characters, stats.lines, stats.sentences, tokenCount));
  } catch (error) {
    await showHUD(
      `Error: ${error instanceof Error ? error.message : "Unknown error"}`,
    );
  }
}
