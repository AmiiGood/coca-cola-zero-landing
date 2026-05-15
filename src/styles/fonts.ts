import { Inter, Anton } from "next/font/google";

export const inter = Inter({
    subsets: ["latin"],
    display: "swap",
    variable: "--font-sans",
    weight: ["300", "400", "500", "600", "700"],
});

export const anton = Anton({
    subsets: ["latin"],
    display: "swap",
    variable: "--font-display",
    weight: ["400"],
});