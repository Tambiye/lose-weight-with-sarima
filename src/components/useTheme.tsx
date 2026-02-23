import { useEffect, useState, useCallback } from "react";

export type Theme = "light" | "dark";

const KEY = "theme";

export function useTheme() {
  const getInitial = (): Theme => {
    const saved = localStorage.getItem(KEY);
    if (saved === "light" || saved === "dark") return saved;

    const prefersDark =
      window.matchMedia?.("(prefers-color-scheme: dark)")?.matches ?? false;

    return prefersDark ? "dark" : "light";
  };

  const [theme, setTheme] = useState<Theme>(getInitial);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem(KEY, theme);
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((t) => (t === "dark" ? "light" : "dark"));
  }, []);

  return { theme, toggleTheme, setTheme };
}