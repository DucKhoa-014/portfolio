"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

type ThemeMode = "dark" | "light";

interface ThemeContextValue {
  theme: ThemeMode;
  systemTheme: ThemeMode;
  setTheme: (next: ThemeMode) => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: "dark",
  systemTheme: "dark",
  setTheme: () => {},
});

export function useAppTheme() {
  return useContext(ThemeContext);
}

export function Providers({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<ThemeMode>("dark");

  useEffect(() => {
    // Guard history.pushState / replaceState against sandboxed iframe SecurityErrors
    try {
      const origPush = window.history.pushState.bind(window.history);
      const origReplace = window.history.replaceState.bind(window.history);
      window.history.pushState = function (data, unused, url) {
        try {
          return origPush(data, unused, url);
        } catch {
          return undefined;
        }
      };
      window.history.replaceState = function (data, unused, url) {
        try {
          return origReplace(data, unused, url);
        } catch {
          return undefined;
        }
      };
    } catch {
      // ignore if history is locked
    }

    let initial: ThemeMode = "dark";
    try {
      const saved = window.localStorage.getItem("portfolio-theme");
      if (saved === "light" || saved === "dark") {
        initial = saved;
      }
    } catch {
      // localStorage blocked in sandboxed iframe
    }
    setThemeState(initial);
    document.documentElement.classList.toggle("dark", initial === "dark");
    document.documentElement.style.colorScheme = initial;
  }, []);

  const setTheme = (next: ThemeMode) => {
    setThemeState(next);
    if (typeof document !== "undefined") {
      document.documentElement.classList.toggle("dark", next === "dark");
      document.documentElement.style.colorScheme = next;
    }
    try {
      window.localStorage.setItem("portfolio-theme", next);
    } catch {
      // ignore in sandboxed iframe
    }
  };

  return (
    <ThemeContext.Provider value={{ theme, systemTheme: theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
