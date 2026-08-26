"use client";

import { ThemeProvider as NextThemeProvider } from "next-themes";

/**
 * Light and dark are first-class here: the landing page is designed for both,
 * so the theme is a real user choice rather than a follow-the-OS afterthought.
 * `defaultTheme="system"` still means an unopinionated visitor gets whatever
 * their machine already prefers.
 */
export function ThemeProvider({ children }: { children: React.ReactNode }) {
  return (
    <NextThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      {children}
    </NextThemeProvider>
  );
}
