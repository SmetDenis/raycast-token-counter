import { Detail, showToast, Toast } from "@raycast/api";
import { useEffect } from "react";
import { CounterDetailView } from "./components/CounterDetailView";
import { useModels } from "./hooks/useModels";
import { usePersistedModel } from "./hooks/usePersistedModel";
import { useSelectedText } from "./hooks/useSelectedText";
import { useCount } from "./hooks/useCount";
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
    models,
    isLoading: isLoadingModels,
    error: modelsError,
  } = useModels();
  const {
    selectedModel,
    setSelectedModel,
    isLoading: isLoadingModel,
  } = usePersistedModel();
  const {
    tokenCount,
    isLoading: isLoadingTokens,
    error: tokenError,
  } = useCount(text, selectedModel);

  useEffect(() => {
    if (
      !isLoadingModels &&
      !isLoadingModel &&
      models.length > 0 &&
      !selectedModel
    ) {
      setSelectedModel(models[0].id);
    }
  }, [
    isLoadingModels,
    isLoadingModel,
    models,
    selectedModel,
    setSelectedModel,
  ]);

  useEffect(() => {
    if (modelsError) {
      showToast({
        style: Toast.Style.Failure,
        title: "Failed to load models",
        message: modelsError.message,
      });
    }
  }, [modelsError]);

  useEffect(() => {
    if (tokenError) {
      showToast({
        style: Toast.Style.Failure,
        title: "Failed to count tokens",
        message: tokenError.message,
      });
    }
  }, [tokenError]);

  if (isLoadingText || isLoadingModel) {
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
      isLoadingTokens={isLoadingTokens}
      selectedModel={selectedModel}
      models={models}
      onModelChange={setSelectedModel}
      tokenError={tokenError}
    />
  );
}
