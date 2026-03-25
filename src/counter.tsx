import { Detail, showToast, Toast } from "@raycast/api";
import { useEffect } from "react";
import { CounterDetailView } from "./components/CounterDetailView";
import { useSelectedText } from "./hooks/useSelectedText";
import { useTokenCount } from "./hooks/useTokenCount";
import { getTextStats } from "./utils/text-stats";

const NO_TEXT_MD = [
  "## No text selected",
  "",
  "Please select text in any application and try again.",
].join("\n");

export default function Counter() {
  const {
    text,
    isLoading: isLoadingText,
    error: textError,
  } = useSelectedText();
  const {
    tokenCount,
    isLoading: isLoadingTokens,
    error: tokenError,
  } = useTokenCount(text);

  useEffect(() => {
    if (tokenError) {
      showToast({
        style: Toast.Style.Failure,
        title: "Failed to count tokens",
        message: tokenError.message,
      });
    }
  }, [tokenError]);

  if (isLoadingText) {
    return <Detail isLoading />;
  }

  if (textError || !text) {
    return <Detail markdown={NO_TEXT_MD} />;
  }

  const stats = getTextStats(text);

  return (
    <CounterDetailView
      text={text}
      stats={stats}
      tokenCount={tokenCount}
      isLoading={isLoadingTokens}
    />
  );
}
