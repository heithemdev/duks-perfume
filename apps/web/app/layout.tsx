// app/layout.tsx
// Root app layout.
// Linked files: app/globals.css and all routes under app/*.
// This file must import globals.css once so Tailwind utilities exist across the app.

import "./globals.css";
import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "web name",
  description: "web description",
};

interface RootLayoutProps {
  children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}