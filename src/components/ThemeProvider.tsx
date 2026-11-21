"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export type ThemeMode = "emerald" | "coral-blue";

interface ThemeCtx {
  theme: ThemeMode;
  toggleTheme: () => void;
  setTheme: (mode: ThemeMode) => void;
}

const ThemeContext = createContext<ThemeCtx>({
  theme: "emerald",
  toggleTheme: () => {},
  setTheme: () => {},
});

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<ThemeMode>("coral-blue");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("kroybd_theme") as ThemeMode | null;
      if (saved === "emerald" || saved === "coral-blue") {
        setThemeState(saved);
        document.documentElement.setAttribute("data-theme", saved);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const setTheme = (mode: ThemeMode) => {
    setThemeState(mode);
    document.documentElement.setAttribute("data-theme", mode);
    try {
      localStorage.setItem("kroybd_theme", mode);
    } catch {
      // ignore
    }
  };

  const toggleTheme = () => setTheme(theme === "emerald" ? "coral-blue" : "emerald");

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);
