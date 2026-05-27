import { useCallback, useEffect, useState } from "react";
import { readStorage, writeStorage } from "../utils/storage";

export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => readStorage(key, initialValue));

  useEffect(() => {
    writeStorage(key, value);
  }, [key, value]);

  const updateValue = useCallback((nextValue) => {
    setValue((current) =>
      typeof nextValue === "function" ? nextValue(current) : nextValue,
    );
  }, []);

  return [value, updateValue];
}
