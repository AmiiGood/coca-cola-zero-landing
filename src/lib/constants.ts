export const NAV_ITEMS = [
    { label: "Product", href: "#product" },
    { label: "Experience", href: "#experience" },
    { label: "Lifestyle", href: "#lifestyle" },
    { label: "Story", href: "#story" },
] as const;

export const SITE = {
    name: "Coca-Cola Zero",
    cta: { label: "Shop Now", href: "#shop" },
    social: {
        instagram: "https://instagram.com/cocacola",
        twitter: "https://x.com/cocacola",
        youtube: "https://youtube.com/cocacola",
    },
} as const;

export const HERO = {
    eyebrow: "New · 2026 Edition",
    headline: [["Taste", "the"], ["Feeling."]],
    subline: "Real Coca-Cola taste. Zero sugar. Maximum impact.",
    primaryCta: { label: "Shop Now", href: "#shop" },
    secondaryCta: { label: "Watch Film", href: "#film" },
} as const;

export const LINEUP = {
    eyebrow: "The Lineup",
    title: [["Choose"], ["Your", "Format."]],
    subtitle: "Every can. Every bottle. Crafted for the moment.",
} as const;

export interface ProductSpec {
    label: string;
    value: string;
}

export interface Product {
    id: string;
    number: string;
    shortLabel: string; // For the pill selector
    name: string;
    tagline: string;
    description: string;
    image: string;
    href: string;
    specs: readonly ProductSpec[];
}

export const PRODUCTS: readonly Product[] = [
    {
        id: "can-350",
        number: "01",
        shortLabel: "350 ml",
        name: "The Can",
        tagline: "On the go",
        description: "Bold. Portable. The classic icon — ready wherever the moment finds you.",
        image: "/assets/images/hero/can-front.webp",
        href: "#shop-can",
        specs: [
            { label: "Volume", value: "350 ml" },
            { label: "Sugar", value: "0 g" },
            { label: "Caffeine", value: "32 mg" },
            { label: "Servings", value: "1" },
        ],
    },
    {
        id: "bottle-1250",
        number: "02",
        shortLabel: "1.25 L",
        name: "The Bottle",
        tagline: "Share & savor",
        description: "Generous. Refillable. Built to share — for tables, gatherings, and long evenings.",
        image: "/assets/images/product/bottle-1250.webp",
        href: "#shop-bottle",
        specs: [
            { label: "Volume", value: "1.25 L" },
            { label: "Sugar", value: "0 g" },
            { label: "Caffeine", value: "113 mg" },
            { label: "Servings", value: "5" },
        ],
    },
] as const;

export const FEATURES_HEADER = {
    eyebrow: "Why Zero",
    title: [["Engineered"], ["For", "The", "Feeling."]],
    subtitle: "Four uncompromised principles. One unmistakable taste.",
} as const;

export interface Feature {
    id: string;
    number: string;
    title: string;
    headline: string;
    description: string;
    metric: string;
    metricLabel: string;
}

export const FEATURES: readonly Feature[] = [
    {
        id: "zero-sugar",
        number: "01",
        title: "Zero Sugar",
        headline: "No compromise. No sugar.",
        description:
            "Real Coca-Cola taste with absolutely zero sugar. Every sip, pure flavor — no calories, no compromises.",
        metric: "0g",
        metricLabel: "Sugar per serving",
    },
    {
        id: "real-taste",
        number: "02",
        title: "Real Taste",
        headline: "The original, reborn.",
        description:
            "Crafted to match the iconic Coca-Cola flavor. Same boldness, same depth — engineered for the modern palate.",
        metric: "100%",
        metricLabel: "Coca-Cola flavor",
    },
    {
        id: "bold-energy",
        number: "03",
        title: "Bold Energy",
        headline: "Caffeine, calibrated.",
        description:
            "A precise hit of caffeine to power your moments. Sharp focus, bold flavor, every single time.",
        metric: "32mg",
        metricLabel: "Caffeine per serving",
    },
    {
        id: "always-cold",
        number: "04",
        title: "Always Cold",
        headline: "Best served sub-zero.",
        description:
            "Engineered to taste even better at near-freezing temperatures. Pop a can. Feel the chill.",
        metric: "4°C",
        metricLabel: "Optimal serving",
    },
] as const;

export const LIFESTYLE_HEADER = {
    eyebrow: "Life in Zero",
    title: [["Made", "for"], ["the", "Moment."]],
    subtitle: "From neon nights to quiet escapes — Zero lives where you live.",
} as const;

export interface Moment {
    id: string;
    number: string;
    category: string;
    title: string;
    description: string;
    image: string;
    caption: string;
}

export const MOMENTS: readonly Moment[] = [
    {
        id: "after-dark",
        number: "01",
        category: "After Dark",
        title: "When the city wakes up.",
        description:
            "Neon signs hum. Strangers become friends. The night belongs to those who refuse to slow down.",
        image: "/assets/images/lifestyle/moment-01.webp",
        caption: "Brooklyn · 2:14 AM",
    },
    {
        id: "in-between",
        number: "02",
        category: "In Between",
        title: "Pause. Then chase.",
        description:
            "The moments that count aren't always the loud ones. Quiet sips, deep breaths — then back into the rush.",
        image: "/assets/images/lifestyle/moment-02.webp",
        caption: "Sunday · 4:47 PM",
    },
] as const;

export const MARQUEE_WORDS = [
    "Energy",
    "Freedom",
    "Bold",
    "Zero Sugar",
    "Real Taste",
    "Original",
    "Refresh",
    "Now",
] as const;

export const INTERACTIVE_HEADER = {
    eyebrow: "Inside Zero",
    title: [["The"], ["Anatomy."]],
    subtitle:
        "Every detail, engineered for the moment. Hover any point on the can to explore.",
} as const;

export interface Hotspot {
    id: string;
    number: string;
    label: string;
    description: string;
    /** % of stage width (0–100) */
    x: number;
    /** % of stage height (0–100) */
    y: number;
    align: "left" | "right";
}

export const HOTSPOTS: readonly Hotspot[] = [
    {
        id: "taste",
        number: "01",
        label: "Real Coca-Cola",
        description: "Identical flavor profile. Crafted from the original recipe.",
        x: 32,
        y: 32,
        align: "left",
    },
    {
        id: "sugar",
        number: "02",
        label: "0g Sugar",
        description: "Absolutely none. Sweetened to perfection without compromise.",
        x: 55,
        y: 50,
        align: "right",
    },
    {
        id: "caffeine",
        number: "03",
        label: "32mg Caffeine",
        description: "A precise hit of bold energy — calibrated for every moment.",
        x: 35,
        y: 65,
        align: "left",
    },
    {
        id: "recyclable",
        number: "04",
        label: "100% Recyclable",
        description: "Aluminum can. Crafted to be reborn — sip after sip.",
        x: 55,
        y: 85,
        align: "right",
    },
] as const;

export const TESTIMONIALS_HEADER = {
    eyebrow: "Press & People",
    title: [["The", "World"], ["Can't", "Stop", "Talking."]],
    subtitle:
        "Editorials, creators, critics, night owls — the new icon, on the record.",
} as const;

export interface SocialProof {
    id: string;
    type: "press" | "person";
    source: string;
    quote: string;
    meta: string;
    location?: string;
}

export const TESTIMONIALS: readonly SocialProof[] = [
    {
        id: "forbes",
        type: "press",
        source: "Forbes",
        quote: "A masterclass in product evolution. Zero compromises, total taste.",
        meta: "Annual Brand Report",
    },
    {
        id: "marcus",
        type: "person",
        source: "Marcus Chen",
        quote: "The only thing in my studio fridge. Same taste — sharper edge.",
        meta: "Creative Director · Studio Off-Hours",
        location: "Brooklyn",
    },
    {
        id: "wired",
        type: "press",
        source: "Wired",
        quote: "Real Coca-Cola, calibrated for the way we live now.",
        meta: "The Future of Food",
    },
    {
        id: "sofia",
        type: "person",
        source: "Sofia Reyes",
        quote: "Bold. Cold. Uncompromising. The drink for the modern night.",
        meta: "DJ · La Discoteca",
        location: "Mexico City",
    },
    {
        id: "gq",
        type: "press",
        source: "GQ",
        quote:
            "The same taste that defined generations — minus the compromise.",
        meta: "Style Desk",
    },
    {
        id: "james",
        type: "person",
        source: "James Ortega",
        quote: "Pop one open at 3pm and the whole day shifts.",
        meta: "Chef · Restaurante Cosmos",
        location: "Barcelona",
    },
    {
        id: "highsnob",
        type: "press",
        source: "Highsnobiety",
        quote: "An icon, properly updated. Reads like 2026.",
        meta: "Culture Beat",
    },
    {
        id: "aiko",
        type: "person",
        source: "Aiko Nakamura",
        quote: "Sharp. Cold. Familiar. Best post-training reset I've found.",
        meta: "Athlete · Tokyo Crew",
        location: "Tokyo",
    },
    {
        id: "esquire",
        type: "press",
        source: "Esquire",
        quote: "Boldness, bottled. Or canned, in this case.",
        meta: "Best of 2026",
    },
    {
        id: "lena",
        type: "person",
        source: "Lena Volkov",
        quote: "After-set ritual: ice, glass, zero. Resets the room.",
        meta: "DJ · Berghain Resident",
        location: "Berlin",
    },
    {
        id: "monocle",
        type: "press",
        source: "Monocle",
        quote: "The brand that refuses to age. And the taste that proves it.",
        meta: "The Affairs Edition",
    },
    {
        id: "diego",
        type: "person",
        source: "Diego Martinez",
        quote: "Real Coca-Cola, zero compromise. My pre-show cue.",
        meta: "Producer · The Mix Lab",
        location: "New York",
    },
];

export const FINAL_CTA = {
    eyebrow: "The Moment Is Now",
    title: [["Ready", "to"], ["Taste", "it?"]],
    subtitle: "Limited Edition · 2026 · Available wherever you live",
    primaryCta: { label: "Shop Now", href: "#shop" },
    secondaryCta: { label: "Find a Store", href: "#stores" },
} as const;

export const FOOTER = {
    newsletter: {
        eyebrow: "Stay in the feeling",
        title: "Get the latest drops, exclusive moments, and bold stories — direct.",
        placeholder: "your@email.com",
        submit: "Subscribe",
        submittedLabel: "Subscribed",
        fineprint: "We respect your inbox. Unsubscribe anytime.",
    },
    brand: {
        tagline: "Real Coca-Cola taste. Zero sugar. Made for the moment.",
    },
    columns: [
        {
            title: "Shop",
            links: [
                { label: "All Products", href: "#shop" },
                { label: "Cans 350ml", href: "#shop-can" },
                { label: "Bottles 1.25L", href: "#shop-bottle" },
                { label: "Limited Edition", href: "#shop-limited" },
                { label: "Find a Store", href: "#stores" },
            ],
        },
        {
            title: "Company",
            links: [
                { label: "About Us", href: "#about" },
                { label: "Our Story", href: "#story" },
                { label: "Press", href: "#press" },
                { label: "Careers", href: "#careers" },
                { label: "Sustainability", href: "#sustainability" },
            ],
        },
        {
            title: "Help",
            links: [
                { label: "FAQ", href: "#faq" },
                { label: "Contact", href: "#contact" },
                { label: "Recycle Guide", href: "#recycle" },
                { label: "Shipping", href: "#shipping" },
                { label: "Returns", href: "#returns" },
            ],
        },
    ],
    social: [
        { platform: "Instagram", href: "https://instagram.com/cocacola" },
        { platform: "Twitter", href: "https://x.com/cocacola" },
        { platform: "YouTube", href: "https://youtube.com/cocacola" },
    ],
    legal: [
        { label: "Terms", href: "/terms" },
        { label: "Privacy", href: "/privacy" },
        { label: "Cookies", href: "/cookies" },
        { label: "Accessibility", href: "/accessibility" },
    ],
    region: { language: "EN", country: "Global" },
} as const;