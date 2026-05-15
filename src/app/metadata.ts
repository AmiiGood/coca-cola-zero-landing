import type { Metadata } from "next";

export const siteMetadata: Metadata = {
    metadataBase: new URL("https://coca-zero.example.com"),
    title: {
        default: "Coca-Cola Zero Sugar — Taste the Feeling",
        template: "%s · Coca-Cola Zero",
    },
    description:
        "Real Coca-Cola taste. Zero sugar. Experience the bold new era of Coca-Cola Zero Sugar.",
    openGraph: {
        type: "website",
        siteName: "Coca-Cola Zero",
        images: ["/assets/images/og/cover.jpg"],
    },
    twitter: { card: "summary_large_image" },
    robots: { index: true, follow: true },
};