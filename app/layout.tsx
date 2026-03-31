import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sha Analytica",
  description: "Sha Analytica — intelligence applied to real-world systems.",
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
