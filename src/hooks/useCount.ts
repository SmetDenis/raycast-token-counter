import { getPreferenceValues } from "@raycast/api";
import { usePromise } from "@raycast/utils";
import { fetchTokenCount } from "../api/litellm";
import { Preferences } from "../types";

export function useCount(text: string | undefined, model: string | undefined) {
  const { apiUrl, apiKey } = getPreferenceValues<Preferences>();
  const { data, isLoading, error, revalidate } = usePromise(
    fetchTokenCount,
    [apiUrl, apiKey, model ?? "", text ?? ""],
    {
      execute: !!text && !!model,
    },
  );
  return { tokenCount: data, isLoading, error, revalidate };
}
