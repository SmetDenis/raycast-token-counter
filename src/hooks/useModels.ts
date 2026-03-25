import { getPreferenceValues } from "@raycast/api";
import { usePromise } from "@raycast/utils";
import { fetchModels } from "../api/litellm";
import { Preferences } from "../types";

export function useModels() {
  const { apiUrl, apiKey } = getPreferenceValues<Preferences>();
  const { data, isLoading, error } = usePromise(fetchModels, [apiUrl, apiKey]);
  return { models: data ?? [], isLoading, error };
}
