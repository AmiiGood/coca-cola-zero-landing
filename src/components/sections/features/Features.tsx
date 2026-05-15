"use client";

import { useRef, useState } from "react";
import {
    AnimatePresence,
    motion,
    useMotionValueEvent,
    useScroll,
} from "framer-motion";
import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { FEATURES } from "@/lib/constants";
import { easeOutExpo } from "@/lib/motion";
import { cn } from "@/lib/utils";

export function Features() {
    const wrapperRef = useRef<HTMLDivElement>(null);
    const [active, setActive] = useState(0);

    const { scrollYProgress } = useScroll({
        target: wrapperRef,
        offset: ["start start", "end end"],
    });

    useMotionValueEvent(scrollYProgress, "change", (latest) => {
        const newIndex = Math.min(
            FEATURES.length - 1,
            Math.max(0, Math.floor(latest * FEATURES.length))
        );
        if (newIndex !== active) setActive(newIndex);
    });

    const feature = FEATURES[active];

    return (
        <section id="experience" className="relative">
            <div
                ref={wrapperRef}
                className="relative"
                style={{ height: `${FEATURES.length * 100}vh` }}
            >
                <div className="sticky top-0 flex h-screen flex-col overflow-hidden">
                    {/* Ambient glow */}
                    <div
                        aria-hidden
                        className="pointer-events-none absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-coke-red/[0.10] blur-[160px]"
                    />

                    {/* Persistent header */}
                    <div className="relative pt-24 md:pt-28 lg:pt-24">
                        <Container>
                            <motion.div
                                initial={{ opacity: 0, y: 16 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.5 }}
                                transition={{ duration: 0.7, ease: easeOutExpo }}
                                className="flex flex-col gap-3"
                            >
                                <div className="flex items-center gap-3">
                                    <span className="h-px w-8 bg-coke-red" />
                                    <span className="text-[11px] font-medium uppercase tracking-[0.32em] text-muted-foreground">
                                        Why Zero
                                    </span>
                                </div>

                                <h2 className="font-display uppercase leading-[0.95] tracking-[-0.02em] text-[clamp(1.75rem,min(4.5vw,6vh),3.5rem)]">
                                    Engineered{" "}
                                    <span className="text-coke-red">for the feeling.</span>
                                </h2>
                            </motion.div>
                        </Container>
                    </div>

                    {/* Experience: can + feature content */}
                    <div className="relative flex flex-1 items-center pb-12 md:pb-16">
                        <Container className="grid w-full grid-cols-1 items-center gap-8 md:grid-cols-12 md:gap-12">
                            {/* Floating can */}
                            <div className="order-2 hidden justify-center md:order-none md:col-span-5 md:flex">
                                <motion.div
                                    animate={{ y: [0, -12, 0] }}
                                    transition={{
                                        duration: 5,
                                        ease: "easeInOut",
                                        repeat: Infinity,
                                    }}
                                    className="relative h-[380px] w-full max-w-[340px] lg:h-[460px] lg:max-w-[400px]"
                                >
                                    <Image
                                        src="/assets/images/hero/can-front.webp"
                                        alt="Coca-Cola Zero can"
                                        fill
                                        sizes="(max-width: 1280px) 35vw, 400px"
                                        className="select-none object-contain drop-shadow-[0_50px_70px_rgba(244,0,9,0.35)]"
                                        draggable={false}
                                    />
                                </motion.div>
                            </div>

                            {/* Mobile mini-can */}
                            <div className="order-1 flex justify-center md:hidden">
                                <motion.div
                                    animate={{ y: [0, -8, 0] }}
                                    transition={{
                                        duration: 5,
                                        ease: "easeInOut",
                                        repeat: Infinity,
                                    }}
                                    className="relative h-[180px] w-[140px]"
                                >
                                    <Image
                                        src="/assets/images/hero/can-front.webp"
                                        alt=""
                                        fill
                                        sizes="40vw"
                                        className="object-contain drop-shadow-[0_30px_40px_rgba(244,0,9,0.3)]"
                                        draggable={false}
                                    />
                                </motion.div>
                            </div>

                            {/* Feature content */}
                            <div className="order-3 md:order-none md:col-span-7">
                                {/* Progress */}
                                <div className="mb-5 flex items-center gap-3 md:mb-7">
                                    <span className="font-display text-xs tracking-[0.3em] text-foreground">
                                        {String(active + 1).padStart(2, "0")}
                                    </span>
                                    <span className="text-xs tracking-[0.3em] text-muted-foreground">
                                        /
                                    </span>
                                    <span className="font-display text-xs tracking-[0.3em] text-muted-foreground">
                                        {String(FEATURES.length).padStart(2, "0")}
                                    </span>
                                    <div className="ml-4 flex flex-1 items-center gap-1.5">
                                        {FEATURES.map((_, i) => (
                                            <span
                                                key={i}
                                                className={cn(
                                                    "h-px flex-1 transition-colors duration-700",
                                                    i <= active ? "bg-coke-red" : "bg-white/10"
                                                )}
                                            />
                                        ))}
                                    </div>
                                </div>

                                <AnimatePresence mode="wait">
                                    <motion.div
                                        key={feature.id}
                                        initial={{ opacity: 0, y: 24 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -24 }}
                                        transition={{ duration: 0.55, ease: easeOutExpo }}
                                        className="flex flex-col gap-4 md:gap-5"
                                    >
                                        <span className="inline-flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.25em] text-foreground/85 backdrop-blur-md">
                                            <span className="h-1.5 w-1.5 rounded-full bg-coke-red" />
                                            {feature.title}
                                        </span>

                                        <div className="flex items-baseline gap-4">
                                            <span className="font-display text-[clamp(3rem,8vw,6rem)] uppercase leading-none tracking-tighter text-coke-red drop-shadow-[0_0_30px_rgba(244,0,9,0.4)]">
                                                {feature.metric}
                                            </span>
                                            <span className="max-w-[110px] text-[10px] font-semibold uppercase leading-snug tracking-[0.25em] text-muted-foreground">
                                                {feature.metricLabel}
                                            </span>
                                        </div>

                                        <h3 className="font-display text-2xl uppercase leading-[0.95] tracking-tight md:text-3xl lg:text-4xl">
                                            {feature.headline}
                                        </h3>

                                        <p className="max-w-md text-balance text-sm leading-relaxed text-muted-foreground md:text-base">
                                            {feature.description}
                                        </p>
                                    </motion.div>
                                </AnimatePresence>
                            </div>
                        </Container>
                    </div>
                </div>
            </div>
        </section>
    );
}