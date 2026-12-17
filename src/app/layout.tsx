import type { Metadata, Viewport } from "next";
import "@fontsource-variable/source-sans-3";
import { AppShell } from "@/components/app-shell";
import { PREFS_BOOT_SCRIPT, PrefsProvider } from "@/components/prefs-provider";
import "./globals.css";


export const metadata: Metadata = {
  title: "Connected Montgomery — concept prototype",
  description:
    "Concept prototype of a countywide resident app for Montgomery County, MD. Not an official County product. Sample content.",
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#003c71",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: PREFS_BOOT_SCRIPT }} />
      </head>
      <body className="antialiased">
        <PrefsProvider>
          <AppShell>{children}</AppShell>
        </PrefsProvider>
      </body>
    </html>
  );
}
