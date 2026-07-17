import { useState } from "react";

const useLocalStorage = (key, initialValue) => {
  const [value, setValue] = useState(() => {
    try {
      const stored = localStorage.getItem(key);
      return stored ? JSON.parse(stored) : initialValue;
    } catch (err) {
      console.error("LocalStorage read error:", err);
      return initialValue;
    }
  });

  const setStoredValue = (newValue) => {
    try {
      setValue((prev) => {
        const valueToStore =
          typeof newValue === "function" ? newValue(prev) : newValue;
        localStorage.setItem(key, JSON.stringify(valueToStore));
        return valueToStore;
      });
    } catch (err) {
      console.error("LocalStorage write error:", err);
    }
  };

  return [value, setStoredValue];
};

export default useLocalStorage;
