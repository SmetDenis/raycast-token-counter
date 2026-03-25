import { useLocalStorage } from "@raycast/utils";

export function usePersistedModel() {
  const { value, setValue, isLoading } =
    useLocalStorage<string>("selectedModel");
  return { selectedModel: value, setSelectedModel: setValue, isLoading };
}
