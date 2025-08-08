"use client";

import * as React from "react";
import { ThemeProvider as NextThemesProvider } from "next-themes";

// This component is no longer needed as we're using the ThemeProvider directly in providers.tsx
// Keeping it for backward compatibility but marking it as deprecated
export function ThemeProvider({ children, ...props }: { children: React.ReactNode }) {
  console.warn('ThemeProvider is deprecated. Use the Providers component from @/app/providers instead.');
  
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
      {...props}
    >
      {children}
    </NextThemesProvider>
  );
}
