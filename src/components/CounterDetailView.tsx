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
    tokenCount !== undefined ? formatNumber(tokenCount) : "...";

  const lang = detectLanguage(text);
  const langLabel = lang.toUpperCase();
  const reading = readingTimeMinutes(stats.words, lang);
  const speaking = speakingTimeMinutes(stats.words, lang);

  const rows: [string, string, string, string][] = [
    [
      "Слова",
      formatNumber(stats.words),
      "Предложения",
      formatNumber(stats.sentences),
    ],
    [
      "Символы",
      formatNumber(stats.characters),
      "Без разметки",
      formatNumber(stats.charactersClean),
    ],
    [
      "Без пробелов",
      formatNumber(stats.charactersNoSpaces),
      "Строки",
      formatNumber(stats.lines),
    ],
    [
      "Уникальные слова",
      formatNumber(stats.uniqueWords),
      "Абзацы",
      formatNumber(stats.paragraphs),
    ],
    [
      "Средняя длина слова",
      `${stats.averageWordLength}`,
      "Средняя длина предложения",
      `${stats.averageSentenceLength}`,
    ],
    ["Чтение", `~${reading} мин`, "Речь", `~${speaking} мин`],
  ];

  const lw1 = Math.max(...rows.map((r) => r[0].length));
  const vw1 = Math.max(...rows.map((r) => r[1].length));
  const lw2 = Math.max(...rows.map((r) => r[2].length));
  const vw2 = Math.max(...rows.map((r) => r[3].length));
  const c1 = lw1 + vw1 + 3;
  const c2 = lw2 + vw2 + 3;
  const top = `┌${"─".repeat(c1 + 1)}┬${"─".repeat(c2 + 1)}┐`;
  const bot = `└${"─".repeat(c1 + 1)}┴${"─".repeat(c2 + 1)}┘`;

  const body = rows
    .map(
      (r) =>
        `│ ${r[0].padEnd(lw1)}  ${r[1].padStart(vw1)} │ ${r[2].padEnd(lw2)}  ${r[3].padStart(vw2)} │`,
    )
    .join("\n");

  const table = `\`\`\`\n${top}\n${body}\n${bot}\n\`\`\``;

  const longestSentence = stats.longestSentence.text.replace(/\n/g, " ").trim();
  const longestLabel = `Самое длинное предложение (${stats.longestSentence.words} слов):`;

  return [
    `# ${tokensValue} tokens (${langLabel})`,
    table,
    longestLabel,
    `\`\`\`\n${longestSentence}\n\`\`\``,
  ].join("\n\n");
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
