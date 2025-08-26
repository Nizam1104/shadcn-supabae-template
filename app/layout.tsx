import type { Metadata } from "next";
import "./globals.css";
import { ReactNode, useEffect } from "react";
import ProvidersWrapper from "@/components/providers/Wrapper";

export const metadata: Metadata = {
  title: "supabase shadcn template",
  description: "coders community",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  
  return (
    <>
      <html lang="en" suppressHydrationWarning>
        <head />
        <body>
          <ProvidersWrapper>
            {children}
          </ProvidersWrapper>
        </body>
      </html>
    </>
  )
}
