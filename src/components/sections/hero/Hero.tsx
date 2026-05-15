"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight, Play } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Magnetic } from "@/components/shared/Magnetic";
import { HeroBackdrop } from "./HeroBackdrop";
import { HeroCan } from "./HeroCan";
import { HeroHeadline } from "./HeroHeadline";
import { HeroScrollIndicator } from "./HeroScrollIndicator";
import { HERO } from "@/lib/constants";
import { easeOutExpo } from "@/lib/motion";

export function Hero() {
    return (
        <section
            id="hero"
            className="relative isolate flex min-h-screen w-full items-center overflow-hidden"
        >
            <HeroBackdrop />

            <Container className="relative z-10 grid grid-cols-1 items-center gap-10 py-28 md:grid-cols-12 md:gap-8 md:py-20 lg:py-24">
                {/* Text */}
                <div className="order-2 flex flex-col gap-7 md:order-1 md:col-span-6 lg:col-span-7">
                    <motion.div
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: easeOutExpo, delay: 0.2 }}
                        className="flex items-center gap-3"
                    >
                        <span className="h-px w-8 bg-coke-red" />
                        <span className="text-[11px] font-medium uppercase tracking-[0.32em] text-muted-foreground">
                            {HERO.eyebrow}
                        </span>
                    </motion.div>

                    <HeroHeadline />

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, ease: easeOutExpo, delay: 1.4 }}
                        className="max-w-md text-balance text-base leading-relaxed text-muted-foreground sm:text-lg"
                    >
                        {HERO.subline}
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, ease: easeOutExpo, delay: 1.6 }}
                        className="flex flex-wrap items-center gap-4"
                    >
                        <Magnetic>
                            <Link
                                href={HERO.primaryCta.href}
                                className="group inline-flex items-center gap-2 rounded-full bg-coke-red px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-white shadow-[0_0_40px_-10px_var(--coke-red)] transition-shadow duration-300 hover:shadow-[0_0_60px_-6px_var(--coke-red-glow)]"
                            >
                                {HERO.primaryCta.label}
                                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                            </Link>
                        </Magnetic>

                        <Link
                            href={HERO.secondaryCta.href}
                            className="group inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-foreground/85 transition-colors hover:text-foreground"
                        >
                            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 transition-colors duration-300 group-hover:border-coke-red group-hover:bg-coke-red/10">
                                <Play className="h-3 w-3 fill-current" />
                            </span>
                            {HERO.secondaryCta.label}
                        </Link>
                    </motion.div>
                </div>

                {/* Can */}
                <div className="order-1 md:order-2 md:col-span-6 lg:col-span-5">
                    <HeroCan />
                </div>
            </Container>

            <HeroScrollIndicator />
        </section>
    );
}