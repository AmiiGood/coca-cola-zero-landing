import type { Metadata } from "next";
import { inter, anton } from "@/styles/fonts";
import { LenisProvider } from "@/components/providers/LenisProvider";
import { siteMetadata } from "./metadata";
import "./globals.css";

export const metadata: Metadata = siteMetadata;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${anton.variable} dark`}>
      <body className="min-h-screen bg-background text-foreground">
        <LenisProvider>{children}</LenisProvider>
      </body>
    </html>
  );
}