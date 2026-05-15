"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, MapPin } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Magnetic } from "@/components/shared/Magnetic";
import { FINAL_CTA } from "@/lib/constants";
import { easeOutExpo, heroStagger, heroWordReveal } from "@/lib/motion";
import { cn } from "@/lib/utils";

export function FinalCTA() {
    const fullTitle = FINAL_CTA.title.flat().join(" ");

    return (
        <section
            id="cta"
            className="relative isolate flex min-h-screen items-center overflow-hidden py-20 md:py-24"
        >
            {/* Top fade — continuity with Testimonials */}
            <div
                aria-hidden
                className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-background to-transparent"
            />

            {/* Intense red ambient */}
            <div
                aria-hidden
                className="pointer-events-none absolute left-1/2 top-1/2 h-[800px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-coke-red/[0.14] blur-[180px]"
            />

            <Container className="relative z-10">
                <div className="flex flex-col items-center text-center">
                    {/* Eyebrow — wrapped in lines for "closing" feel */}
                    <motion.div
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.5 }}
                        transition={{ duration: 0.7, ease: easeOutExpo }}
                        className="flex items-center gap-3"
                    >
                        <span className="h-px w-10 bg-coke-red md:w-14" />
                        <span className="text-[11px] font-medium uppercase tracking-[0.32em] text-muted-foreground">
                            {FINAL_CTA.eyebrow}
                        </span>
                        <span className="h-px w-10 bg-coke-red md:w-14" />
                    </motion.div>

                    {/* Headline — word reveal */}
                    <motion.h2
                        variants={heroStagger}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.3 }}
                        aria-label={fullTitle}
                        className="mt-8 font-display uppercase leading-[0.9] tracking-[-0.02em] text-[clamp(3rem,min(10vw,15vh),8rem)]"
                    >
                        {FINAL_CTA.title.map((line, li) => (
                            <span
                                key={li}
                                className="block overflow-hidden pb-[0.08em]"
                                aria-hidden
                            >
                                {line.map((word, wi) => (
                                    <motion.span
                                        key={`${li}-${wi}`}
                                        variants={heroWordReveal}
                                        className={cn(
                                            "inline-block",
                                            li === FINAL_CTA.title.length - 1 && "text-coke-red",
                                            wi < line.length - 1 && "mr-[0.25em]"
                                        )}
                                    >
                                        {word}
                                    </motion.span>
                                ))}
                            </span>
                        ))}
                    </motion.h2>

                    {/* Hero can with strong glow + float idle */}
                    <motion.div
                        initial={{ opacity: 0, y: 60, scale: 0.92 }}
                        whileInView={{ opacity: 1, y: 0, scale: 1 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 1.4, ease: easeOutExpo, delay: 0.6 }}
                        className="relative mt-10 md:mt-14"
                    >
                        {/* Concentrated red glow behind */}
                        <div
                            aria-hidden
                            className="pointer-events-none absolute left-1/2 top-1/2 h-[140%] w-[140%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-coke-red/45 blur-[100px]"
                        />

                        {/* Floating wrapper */}
                        <motion.div
                            animate={{ y: [0, -14, 0] }}
                            transition={{
                                duration: 5,
                                ease: "easeInOut",
                                repeat: Infinity,
                                delay: 2,
                            }}
                            className="relative"
                        >
                            <Image
                                src="/assets/images/hero/can-front.webp"
                                alt="Coca-Cola Zero"
                                width={420}
                                height={630}
                                sizes="(max-width: 768px) 50vw, (max-width: 1280px) 30vw, 360px"
                                className="h-auto w-[200px] select-none drop-shadow-[0_60px_80px_rgba(244,0,9,0.55)] sm:w-[240px] md:w-[280px] lg:w-[320px]"
                                draggable={false}
                            />
                        </motion.div>
                    </motion.div>

                    {/* CTAs */}
                    <motion.div
                        initial={{ opacity: 0, y: 24 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 0.9, ease: easeOutExpo, delay: 1 }}
                        className="mt-10 flex flex-wrap items-center justify-center gap-4 md:mt-12"
                    >
                        <Magnetic>
                            <Link
                                href={FINAL_CTA.primaryCta.href}
                                className="group inline-flex items-center gap-2.5 rounded-full bg-coke-red px-8 py-4 text-xs font-semibold uppercase tracking-[0.22em] text-white shadow-[0_0_60px_-10px_var(--coke-red)] transition-shadow duration-300 hover:shadow-[0_0_80px_-6px_var(--coke-red-glow)] md:text-sm"
                            >
                                {FINAL_CTA.primaryCta.label}
                                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                            </Link>
                        </Magnetic>

                        <Link
                            href={FINAL_CTA.secondaryCta.href}
                            className="group inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.04] px-8 py-4 text-xs font-semibold uppercase tracking-[0.22em] text-foreground/85 backdrop-blur-md transition-colors duration-300 hover:border-coke-red/40 hover:bg-coke-red/10 hover:text-foreground md:text-sm"
                        >
                            <MapPin className="h-3.5 w-3.5" />
                            {FINAL_CTA.secondaryCta.label}
                        </Link>
                    </motion.div>

                    {/* Subtitle / fine print */}
                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true, amount: 0.5 }}
                        transition={{ duration: 1, ease: easeOutExpo, delay: 1.3 }}
                        className="mt-10 text-[10px] font-medium uppercase tracking-[0.35em] text-muted-foreground"
                    >
                        {FINAL_CTA.subtitle}
                    </motion.p>
                </div>
            </Container>
        </section>
    );
}