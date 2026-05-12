import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ArcMatrix | The Academic Architect",
  description: "Orchestrating Academic Intelligence through governed multi-agent academic workflows."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
