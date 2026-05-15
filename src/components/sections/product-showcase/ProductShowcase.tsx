"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { Magnetic } from "@/components/shared/Magnetic";
import { LINEUP, PRODUCTS, type Product } from "@/lib/constants";
import { easeOutExpo } from "@/lib/motion";
import { cn } from "@/lib/utils";

export function ProductShowcase() {
    const [activeId, setActiveId] = useState<string>(PRODUCTS[0].id);
    const active: Product = PRODUCTS.find((p) => p.id === activeId) ?? PRODUCTS[0];

    return (
        <section
            id="product"
            className="relative isolate overflow-hidden py-16 md:py-20 lg:py-24"
        >
            {/* Ambient glow — centered, soft */}
            <div
                aria-hidden
                className="pointer-events-none absolute left-1/2 top-1/2 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-coke-red/[0.10] blur-[160px]"
            />

            <Container className="relative">
                <div className="flex flex-col items-start gap-8 md:flex-row md:items-end md:justify-between md:gap-10">
                    <div className="md:max-w-xl">
                        <SectionHeader
                            eyebrow={LINEUP.eyebrow}
                            title={LINEUP.title}
                            subtitle={LINEUP.subtitle}
                            accentLastLine
                            align="left"
                        />
                    </div>

                    {/* Pill — aligned to bottom of the header column on desktop */}
                    <div
                        role="tablist"
                        aria-label="Product format"
                        className="relative flex shrink-0 items-center gap-1 self-start rounded-full border border-white/10 bg-white/[0.04] p-1.5 backdrop-blur-xl md:self-end"
                    >
                        {PRODUCTS.map((p) => {
                            const isActive = p.id === activeId;
                            return (
                                <button
                                    key={p.id}
                                    type="button"
                                    role="tab"
                                    aria-selected={isActive}
                                    onClick={() => setActiveId(p.id)}
                                    className={cn(
                                        "relative z-10 rounded-full px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.22em] transition-colors duration-300 sm:px-6",
                                        isActive
                                            ? "text-white"
                                            : "text-muted-foreground hover:text-foreground"
                                    )}
                                >
                                    {isActive && (
                                        <motion.span
                                            layoutId="pill-active"
                                            className="absolute inset-0 -z-10 rounded-full bg-coke-red shadow-[0_0_30px_-8px_var(--coke-red)]"
                                            transition={{ type: "spring", stiffness: 380, damping: 32 }}
                                        />
                                    )}
                                    {p.shortLabel}
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* Display: specs · product · narrative */}
                <div className="mt-12 grid grid-cols-1 items-center gap-10 md:mt-14 md:grid-cols-12 md:gap-6 lg:gap-10">
                    {/* Specs column */}
                    <div className="order-2 md:order-1 md:col-span-3">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={active.id}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -10 }}
                                transition={{ duration: 0.5, ease: easeOutExpo }}
                                className="flex flex-col gap-6"
                            >
                                <div className="flex items-baseline gap-3">
                                    <span className="font-display text-xs tracking-[0.3em] text-muted-foreground">
                                        {active.number}
                                    </span>
                                    <span className="h-px flex-1 bg-white/10" />
                                </div>

                                <ul className="grid grid-cols-2 gap-x-4 gap-y-5 md:grid-cols-1">
                                    {active.specs.map((spec) => (
                                        <li key={spec.label} className="flex flex-col gap-1">
                                            <span className="text-[10px] font-medium uppercase tracking-[0.25em] text-muted-foreground">
                                                {spec.label}
                                            </span>
                                            <span className="font-display text-xl uppercase tracking-tight text-foreground sm:text-2xl">
                                                {spec.value}
                                            </span>
                                        </li>
                                    ))}
                                </ul>
                            </motion.div>
                        </AnimatePresence>
                    </div>

                    {/* Hero product */}
                    <div className="relative order-1 flex h-[340px] items-center justify-center md:order-2 md:col-span-6 md:h-[440px] lg:h-[400px]">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={active.id}
                                initial={{ opacity: 0, y: 50, scale: 0.92 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, y: -50, scale: 0.92 }}
                                transition={{ duration: 0.75, ease: easeOutExpo }}
                                className="relative h-full w-full"
                            >
                                {/* Idle floating wrapper */}
                                <motion.div
                                    animate={{ y: [0, -10, 0] }}
                                    transition={{
                                        duration: 5,
                                        ease: "easeInOut",
                                        repeat: Infinity,
                                    }}
                                    className="relative h-full w-full"
                                >
                                    <Image
                                        src={active.image}
                                        alt={`Coca-Cola Zero ${active.name}`}
                                        fill
                                        sizes="(max-width: 768px) 80vw, 600px"
                                        className="select-none object-contain drop-shadow-[0_50px_70px_rgba(244,0,9,0.35)]"
                                        priority
                                        draggable={false}
                                    />
                                </motion.div>
                            </motion.div>
                        </AnimatePresence>

                        {/* Floating tagline pill */}
                        <AnimatePresence mode="wait">
                            <motion.span
                                key={`${active.id}-tag`}
                                initial={{ opacity: 0, y: 12 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -8 }}
                                transition={{ duration: 0.5, ease: easeOutExpo, delay: 0.25 }}
                                className="absolute bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-white/10 bg-background/60 px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.25em] text-foreground/85 backdrop-blur-xl"
                            >
                                {active.tagline}
                            </motion.span>
                        </AnimatePresence>
                    </div>

                    {/* Narrative column */}
                    <div className="order-3 md:col-span-3">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={active.id}
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: 10 }}
                                transition={{ duration: 0.5, ease: easeOutExpo }}
                                className="flex flex-col gap-5"
                            >
                                <h3 className="font-display text-4xl uppercase leading-[0.95] tracking-tight md:text-5xl">
                                    {active.name}
                                </h3>
                                <p className="text-sm leading-relaxed text-muted-foreground">
                                    {active.description}
                                </p>
                                <Magnetic className="mt-1">
                                    <Link
                                        href={active.href}
                                        className="group inline-flex items-center gap-2 rounded-full bg-coke-red px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-white shadow-[0_0_40px_-10px_var(--coke-red)] transition-shadow duration-300 hover:shadow-[0_0_60px_-6px_var(--coke-red-glow)]"
                                    >
                                        Shop {active.name}
                                        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                                    </Link>
                                </Magnetic>
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </div>
            </Container>
        </section>
    );
}