"use client";

import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { HOTSPOTS, INTERACTIVE_HEADER } from "@/lib/constants";
import { Hotspot } from "./Hotspot";

export function Interactive() {
    const stageRef = useRef<HTMLDivElement>(null);
    const [activeId, setActiveId] = useState<string | null>(null);

    // Mouse parallax — subtle depth
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);
    const x = useSpring(useTransform(mouseX, [-1, 1], [-14, 14]), {
        stiffness: 80,
        damping: 18,
    });
    const y = useSpring(useTransform(mouseY, [-1, 1], [-10, 10]), {
        stiffness: 80,
        damping: 18,
    });

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        const rect = stageRef.current?.getBoundingClientRect();
        if (!rect) return;
        const nx = (e.clientX - rect.left) / rect.width;
        const ny = (e.clientY - rect.top) / rect.height;
        mouseX.set(nx * 2 - 1);
        mouseY.set(ny * 2 - 1);
    };

    const handleMouseLeave = () => {
        mouseX.set(0);
        mouseY.set(0);
        setActiveId(null);
    };

    return (
        // Section
        <section
            id="story"
            className="relative isolate overflow-hidden py-16 md:py-20 lg:py-24"
        >

            {/* Ambient glow */}
            <div
                aria-hidden
                className="pointer-events-none absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-coke-red/[0.08] blur-[160px]"
            />

            <Container className="relative">
                <div className="flex flex-col items-center text-center">
                    <SectionHeader
                        eyebrow={INTERACTIVE_HEADER.eyebrow}
                        title={INTERACTIVE_HEADER.title}
                        subtitle={INTERACTIVE_HEADER.subtitle}
                        accentLastLine
                        align="center"
                    />
                </div>

                {/* Stage spacing */}
                <div
                    ref={stageRef}
                    onMouseMove={handleMouseMove}
                    onMouseLeave={handleMouseLeave}
                    className="relative mx-auto mt-10 aspect-[3/4] w-full max-w-[420px] md:mt-12 md:aspect-[4/5] md:max-w-[600px] lg:max-w-[680px]"
                >
                    {/* Can + hotspots in same parallax layer */}
                    <motion.div style={{ x, y }} className="relative h-full w-full">
                        <Image
                            src="/assets/images/hero/can-front.webp"
                            alt="Coca-Cola Zero — interactive product view"
                            fill
                            sizes="(max-width: 768px) 90vw, (max-width: 1280px) 55vw, 680px"
                            className="select-none object-contain drop-shadow-[0_60px_80px_rgba(244,0,9,0.35)]"
                            draggable={false}
                        />

                        {HOTSPOTS.map((h) => (
                            <Hotspot
                                key={h.id}
                                hotspot={h}
                                active={activeId === h.id}
                                onActivate={() => setActiveId(h.id)}
                                onDeactivate={() =>
                                    setActiveId((curr) => (curr === h.id ? null : curr))
                                }
                            />
                        ))}
                    </motion.div>
                </div>

                {/* Instruction hint */}
                <p className="mt-10 text-center text-[10px] font-semibold uppercase tracking-[0.35em] text-muted-foreground">
                    Move <span className="mx-2 text-coke-red">·</span> Hover{" "}
                    <span className="mx-2 text-coke-red">·</span> Explore
                </p>
            </Container>
        </section>
    );
}