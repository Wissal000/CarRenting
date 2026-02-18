import { useState, useEffect } from "react";

export default function DebouncedInput({ value, onChange, delay = 300, ...props }) {
  const [inputValue, setInputValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      onChange(inputValue);
    }, delay);

    return () => clearTimeout(handler);
  }, [inputValue, delay, onChange]);

  useEffect(() => {
    setInputValue(value); // sync if value changes from outside
  }, [value]);

  return (
    <input
      {...props}
      value={inputValue}
      onChange={(e) => setInputValue(e.target.value)}
    />
  );
}
