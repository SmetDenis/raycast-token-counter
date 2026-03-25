import {
  Action,
  ActionPanel,
  Detail,
  openExtensionPreferences,
} from "@raycast/api";
import { Model, TextStats } from "../types";
import { formatNumber } from "../utils/format";
import {
  detectLanguage,
  readingTimeMinutes,
  speakingTimeMinutes,
} from "../utils/text-stats";

interface CounterDetailViewProps {
  text: string;
  stats: TextStats;
  tokenCount: number | undefined;
  isLoadingTokens: boolean;
  selectedModel: string | undefined;
  models: Model[];
  onModelChange: (modelId: string) => void;
  tokenError: Error | undefined;
}

function buildMarkdown(
  text: string,
  stats: TextStats,
  tokenCount: number | undefined,
  selectedModel: string | undefined,
  tokenError: Error | undefined,
): string {
  const tokenValue = tokenError
    ? "Error"
    : tokenCount !== undefined
      ? formatNumber(tokenCount)
      : "Loading...";

  const modelStr = selectedModel ?? "not selected";
  const lang = detectLanguage(text);
  const langLabel = lang.toUpperCase();
  const reading = readingTimeMinutes(stats.words, lang);
  const speaking = speakingTimeMinutes(stats.words, lang);

  const lines: [string, string][] = [
    ["Words", formatNumber(stats.words)],
    ["Characters", formatNumber(stats.characters)],
    ["Characters (no spaces)", formatNumber(stats.charactersNoSpaces)],
    ["Sentences", formatNumber(stats.sentences)],
    ["Paragraphs", formatNumber(stats.paragraphs)],
    ["Lines", formatNumber(stats.lines)],
    [`Tokens (${modelStr})`, tokenValue],
    ["Reading time", `~${reading} min (${langLabel})`],
    ["Speaking time", `~${speaking} min (${langLabel})`],
  ];

  const maxLabel = Math.max(...lines.map(([l]) => l.length));
  const maxValue = Math.max(...lines.map(([, v]) => v.length));
  const lCol = maxLabel + 2;
  const rCol = maxValue + 2;
  const top = "┌" + "─".repeat(lCol) + "┬" + "─".repeat(rCol) + "┐";
  const bottom = "└" + "─".repeat(lCol) + "┴" + "─".repeat(rCol) + "┘";
  const formatted = lines
    .map(([label, value]) => {
      const lPad = " " + label + " ".repeat(maxLabel - label.length) + " ";
      const rPad = " " + " ".repeat(maxValue - value.length) + value + " ";
      return "│" + lPad + "│" + rPad + "│";
    })
    .join("\n");

  return "```\n" + top + "\n" + formatted + "\n" + bottom + "\n```";
}

export function CounterDetailView({
  text,
  stats,
  tokenCount,
  isLoadingTokens,
  selectedModel,
  models,
  onModelChange,
  tokenError,
}: CounterDetailViewProps) {
  return (
    <Detail
      isLoading={isLoadingTokens}
      markdown={buildMarkdown(
        text,
        stats,
        tokenCount,
        selectedModel,
        tokenError,
      )}
      actions={
        <ActionPanel>
          {models.length > 0 && (
            <ActionPanel.Submenu title="Select Model">
              {models.map((model) => (
                <Action
                  key={model.id}
                  title={model.id}
                  onAction={() => onModelChange(model.id)}
                />
              ))}
            </ActionPanel.Submenu>
          )}
          <Action
            title="Open Extension Preferences"
            onAction={openExtensionPreferences}
          />
        </ActionPanel>
      }
    />
  );
}
