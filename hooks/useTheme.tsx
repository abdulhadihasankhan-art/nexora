// hooks/useTheme.tsx
"use client";

import { createContext, useContext, ReactNode } from "react";

// Syvorix uses a single fixed brand theme (cream surfaces, charcoal sections,
// orange accents). Colours live in CSS variables in app/globals.css, so no
// runtime theme switching or <html> attribute is needed. The provider and hook
// are kept so existing imports keep working.

interface ThemeContextValue {
  resolvedTheme: "brand";
}

const ThemeContext = createContext<ThemeContextValue>({ resolvedTheme: "brand" });

export function ThemeProvider({ children }: { children: ReactNode }) {
  return (
    <ThemeContext.Provider value={{ resolvedTheme: "brand" }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
