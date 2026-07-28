// app/layout.tsx
// Root app layout.
// Linked files: app/globals.css and all routes under app/*.
// This file must import globals.css once so Tailwind utilities exist across the app.

import "./globals.css";
import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "DUKS Parfums | عطور جزائرية بهوية استثنائية",
  description:
    "اكتشف تاغيت وبربجاني من DUKS Parfums — عطور جزائرية فاخرة بحضور يدوم.",
};

interface RootLayoutProps {
  children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        <link
          rel="preload"
          href="/barbajani.webp"
          as="image"
          type="image/webp"
        />
        <link rel="preload" href="/taghit.webp" as="image" type="image/webp" />
        <link
          rel="preload"
          href="/top-cutout.webp"
          as="image"
          type="image/webp"
        />
        <link
          rel="preload"
          href="/bottom-cutout.webp"
          as="image"
          type="image/webp"
        />
      </head>
      <body className="m-0 bg-[#062c3d]">{children}</body>
    </html>
  );
}
