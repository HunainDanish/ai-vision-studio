import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ClearCut AI — AI Background Remover & Image Enhancement",
  description:
    "Remove backgrounds, enhance images, and transform visuals with AI-powered tools. No signup required.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
