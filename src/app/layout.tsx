import type { Metadata } from "next";

import "./globals.css";

export const metadata: Metadata = {
  title: "MediFlow | Smart Queue Operations",
  description:
    "A real-time operations view for hospital queues, triage, and clinical capacity.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
