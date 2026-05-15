"use client";

import { Container } from "@/components/layout/Container";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { LIFESTYLE_HEADER, MOMENTS } from "@/lib/constants";
import { MomentPanel } from "./MomentPanel";
import { Marquee } from "./Marquee";

export function Lifestyle() {
    return (
        <section id="lifestyle" className="relative isolate overflow-hidden">
            {/* Ambient glows */}
            <div
                aria-hidden
                className="pointer-events-none absolute -left-32 top-1/4 h-[500px] w-[500px] rounded-full bg-coke-red/[0.06] blur-[140px]"
            />
            <div
                aria-hidden
                className="pointer-events-none absolute -right-32 bottom-1/4 h-[400px] w-[400px] rounded-full bg-coke-red/[0.04] blur-[120px]"
            />

            {/* Header */}
            <div className="py-16 md:py-20 lg:py-24">
                <Container>
                    <SectionHeader
                        eyebrow={LIFESTYLE_HEADER.eyebrow}
                        title={LIFESTYLE_HEADER.title}
                        subtitle={LIFESTYLE_HEADER.subtitle}
                        accentLastLine
                        align="left"
                    />
                </Container>
            </div>

            {/* Moments */}
            <div className="flex flex-col gap-14 pb-16 md:gap-20 md:pb-20 lg:gap-24 lg:pb-24">
                {MOMENTS.map((moment, i) => (
                    <MomentPanel
                        key={moment.id}
                        moment={moment}
                        reverse={i % 2 === 1}
                    />
                ))}
            </div>

            {/* Marquee outro */}
            <Marquee />
        </section>
    );
}