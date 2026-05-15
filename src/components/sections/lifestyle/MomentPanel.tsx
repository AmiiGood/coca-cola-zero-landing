"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { Container } from "@/components/layout/Container";
import type { Moment } from "@/lib/constants";
import { easeOutExpo } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface MomentPanelProps {
    moment: Moment;
    reverse?: boolean;
}

export function MomentPanel({ moment, reverse = false }: MomentPanelProps) {
    const ref = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "end start"],
    });

    // Parallax + Ken Burns
    const imageY = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);
    const imageScale = useTransform(
        scrollYProgress,
        [0, 0.5, 1],
        [1.05, 1, 1.05]
    );

    return (
        <Container>
            <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-12 md:gap-10 lg:gap-16">
                {/* Image */}
                <div
                    className={cn(
                        "relative overflow-hidden rounded-2xl md:col-span-7",
                        "aspect-4/5 md:aspect-3/4 lg:aspect-4/5",
                        reverse ? "md:order-2" : "md:order-1"
                    )}
                >
                    <div ref={ref} className="absolute inset-0">
                        <motion.div
                            style={{ y: imageY, scale: imageScale }}
                            className="absolute inset-[-12%]"
                        >
                            <Image
                                src={moment.image}
                                alt={moment.title}
                                fill
                                sizes="(max-width: 700px) 100vw, 60vw"
                                className="select-none object-cover object-[center_15%]"
                                draggable={false}
                            />
                        </motion.div>

                        {/* Geo caption */}
                        <div className="absolute left-4 top-4 z-10 inline-flex items-center gap-2 rounded-full border border-white/15 bg-background/55 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.25em] text-foreground/90 backdrop-blur-md md:left-5 md:top-5">
                            <span className="h-1.5 w-1.5 rounded-full bg-coke-red" />
                            {moment.caption}
                        </div>

                        {/* Subtle bottom gradient */}
                        <div
                            aria-hidden
                            className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/50 to-transparent"
                        />
                    </div>
                </div>

                {/* Text */}
                <motion.div
                    initial={{ opacity: 0, y: 36 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.9, ease: easeOutExpo }}
                    className={cn(
                        "flex flex-col gap-5 md:col-span-5",
                        reverse ? "md:order-1" : "md:order-2"
                    )}
                >
                    {/* Header row */}
                    <div className="flex items-center gap-3">
                        <span className="font-display text-xs tracking-[0.3em] text-coke-red">
                            MOMENT {moment.number}
                        </span>
                        <span className="h-px flex-1 bg-white/10" />
                        <span className="text-[10px] font-medium uppercase tracking-[0.25em] text-muted-foreground">
                            {moment.category}
                        </span>
                    </div>

                    <h3 className="font-display text-3xl uppercase leading-[0.95] tracking-tight md:text-4xl lg:text-5xl">
                        {moment.title}
                    </h3>

                    <p className="max-w-md text-balance text-base leading-relaxed text-muted-foreground">
                        {moment.description}
                    </p>
                </motion.div>
            </div>
        </Container>
    );
}