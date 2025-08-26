"use client"
import { ThemeProvider } from "@/components/themes/theme-provider";

import AppInitialser from "./AppInitialser";

export default function ProvidersWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      <AppInitialser>
        { children }
      </AppInitialser>
    </ThemeProvider>
  );
}
