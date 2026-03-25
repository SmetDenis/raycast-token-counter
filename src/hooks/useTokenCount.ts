import { getPreferenceValues } from "@raycast/api";
import { usePromise } from "@raycast/utils";
import { fetchTokenCount } from "../api/litellm";
import { Preferences } from "../types";

export function useTokenCount(text: string | undefined) {
  const { apiUrl, apiKey, model } = getPreferenceValues<Preferences>();

  const { data, isLoading, error } = usePromise(
    fetchTokenCount,
    [apiUrl, apiKey, model, text ?? ""],
    { execute: !!text },
  );

  return { tokenCount: data, isLoading, error };
}
