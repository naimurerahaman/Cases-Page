import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CPL Construction Cases",
  description: "A CPL heavy equipment cases page inspired by industrial construction project references.",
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
