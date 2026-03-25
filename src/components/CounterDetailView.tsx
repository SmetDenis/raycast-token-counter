import {
  Action,
  ActionPanel,
  Detail,
  openExtensionPreferences,
} from "@raycast/api";
import { TextStats } from "../types";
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
  isLoading: boolean;
}

function buildMarkdown(
  text: string,
  stats: TextStats,
  tokenCount: number | undefined,
): string {
  const tokensValue =
    tokenCount !== undefined ? formatNumber(tokenCount) : "Loading...";

  const lang = detectLanguage(text);
  const langLabel = lang.toUpperCase();
  const reading = readingTimeMinutes(stats.words, lang);
  const speaking = speakingTimeMinutes(stats.words, lang);

  const sections = [
    [`Tokens: ${tokensValue}`],
    [
      `Words: ${formatNumber(stats.words)}`,
      `Sentences: ${formatNumber(stats.sentences)}`,
      `Paragraphs: ${formatNumber(stats.paragraphs)}`,
      `Lines: ${formatNumber(stats.lines)}`,
    ],
    [
      `Characters: ${formatNumber(stats.characters)}`,
      `Characters (no spaces): ${formatNumber(stats.charactersNoSpaces)}`,
    ],
    [
      `Reading time: ~${reading} min (${langLabel})`,
      `Speaking time: ~${speaking} min (${langLabel})`,
    ],
  ];

  return sections.map((group) => group.join("\n\n")).join("\n\n---\n\n");
}

export function CounterDetailView({
  text,
  stats,
  tokenCount,
  isLoading,
}: CounterDetailViewProps) {
  return (
    <Detail
      isLoading={isLoading}
      markdown={buildMarkdown(text, stats, tokenCount)}
      actions={
        <ActionPanel>
          <Action
            title="Open Extension Preferences"
            onAction={openExtensionPreferences}
          />
        </ActionPanel>
      }
    />
  );
}
