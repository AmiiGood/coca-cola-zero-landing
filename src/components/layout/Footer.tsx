"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Globe } from "lucide-react";
import { InstagramIcon, TwitterIcon, YoutubeIcon } from "./SocialIcons";
import { Container } from "./Container";
import { Logo } from "./Logo";
import { Newsletter } from "./Newsletter";
import { FOOTER } from "@/lib/constants";
import { easeOutExpo } from "@/lib/motion";

const SOCIAL_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
    Instagram: InstagramIcon,
    Twitter: TwitterIcon,
    YouTube: YoutubeIcon,
};

export function Footer() {
    const year = new Date().getFullYear();

    return (
        <footer className="relative isolate overflow-hidden border-t border-white/[0.06] bg-background">
            {/* Ambient red glow */}
            <div
                aria-hidden
                className="pointer-events-none absolute -top-40 left-1/2 h-[400px] w-[600px] -translate-x-1/2 rounded-full bg-coke-red/[0.06] blur-[140px]"
            />

            {/* Newsletter section */}
            <div className="border-b border-white/[0.06] py-14 md:py-20">
                <Container>
                    <motion.div
                        initial={{ opacity: 0, y: 24 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 0.9, ease: easeOutExpo }}
                        className="grid grid-cols-1 items-center gap-10 md:grid-cols-12 md:gap-8"
                    >
                        <div className="flex flex-col gap-5 md:col-span-6 lg:col-span-7">
                            <div className="flex items-center gap-3">
                                <span className="h-px w-8 bg-coke-red" />
                                <span className="text-[11px] font-medium uppercase tracking-[0.32em] text-muted-foreground">
                                    {FOOTER.newsletter.eyebrow}
                                </span>
                            </div>
                            <h3 className="font-display uppercase leading-[0.95] tracking-tight text-balance text-2xl md:text-3xl lg:text-4xl">
                                {FOOTER.newsletter.title}
                            </h3>
                        </div>

                        <div className="md:col-span-6 lg:col-span-5">
                            <Newsletter />
                        </div>
                    </motion.div>
                </Container>
            </div>

            {/* Main content */}
            <div className="py-14 md:py-20">
                <Container>
                    <div className="grid grid-cols-2 gap-y-12 gap-x-8 md:grid-cols-12 md:gap-x-6 md:gap-y-0">
                        {/* Brand column */}
                        <div className="col-span-2 flex flex-col gap-6 md:col-span-4 lg:col-span-5">
                            <Logo />
                            <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
                                {FOOTER.brand.tagline}
                            </p>
                            <div className="mt-2 flex items-center gap-2.5">
                                {FOOTER.social.map((social) => {
                                    const Icon = SOCIAL_ICONS[social.platform];
                                    if (!Icon) return null;
                                    return (
                                        <Link
                                            key={social.platform}
                                            href={social.href}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            aria-label={social.platform}
                                            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-foreground/85 transition-colors duration-300 hover:border-coke-red/40 hover:bg-coke-red/10 hover:text-foreground"
                                        >
                                            <Icon className="h-4 w-4" />
                                        </Link>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Link columns */}
                        {FOOTER.columns.map((column) => (
                            <div
                                key={column.title}
                                className="flex flex-col gap-4 md:col-span-2 lg:col-span-2"
                            >
                                <h4 className="text-[11px] font-semibold uppercase tracking-[0.3em] text-coke-red">
                                    {column.title}
                                </h4>
                                <ul className="flex flex-col gap-3">
                                    {column.links.map((link) => (
                                        <li key={link.href}>
                                            <Link
                                                href={link.href}
                                                className="text-sm text-foreground/70 transition-colors duration-300 hover:text-foreground"
                                            >
                                                {link.label}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </Container>
            </div>

            {/* Bottom bar */}
            <div className="border-t border-white/[0.06] py-5">
                <Container>
                    <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
                        <p className="text-[11px] text-muted-foreground">
                            © {year} The Coca-Cola Company · All rights reserved
                        </p>

                        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
                            <button
                                type="button"
                                className="flex items-center gap-2 text-[11px] text-foreground/70 transition-colors hover:text-foreground"
                                aria-label="Change region"
                            >
                                <Globe className="h-3.5 w-3.5" />
                                {FOOTER.region.language} · {FOOTER.region.country}
                            </button>
                            {FOOTER.legal.map((link) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className="text-[11px] text-foreground/70 transition-colors hover:text-foreground"
                                >
                                    {link.label}
                                </Link>
                            ))}
                        </div>
                    </div>
                </Container>
            </div>

            {/* Massive wordmark signature */}
            <div className="relative select-none overflow-hidden pt-6 pb-8 md:pt-8 md:pb-12">
                <p
                    aria-hidden
                    className="whitespace-nowrap text-center font-display uppercase leading-[0.85] tracking-tighter text-white/[0.04] text-[clamp(4rem,20vw,18rem)]"
                >
                    Coca·Cola Zero
                </p>
            </div>
        </footer>
    );
}