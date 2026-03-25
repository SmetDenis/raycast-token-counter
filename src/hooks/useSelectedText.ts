import { getSelectedText } from "@raycast/api";
import { usePromise } from "@raycast/utils";

export function useSelectedText() {
  const { data, isLoading, error } = usePromise(getSelectedText);
  return { text: data, isLoading, error };
}
