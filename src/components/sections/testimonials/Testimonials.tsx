"use client";

import { Container } from "@/components/layout/Container";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { TESTIMONIALS, TESTIMONIALS_HEADER } from "@/lib/constants";
import { TestimonialColumn } from "./TestimonialColumn";
import { TestimonialCard } from "./TestimonialCard";

// Split into 3 columns by index mod 3
const COLUMNS = [0, 1, 2].map((i) =>
    TESTIMONIALS.filter((_, idx) => idx % 3 === i)
);

const COLUMN_CONFIG = [
    { direction: "down" as const, duration: 60 },
    { direction: "up" as const, duration: 75 },
    { direction: "down" as const, duration: 55 },
];

export function Testimonials() {
    return (
        <section
            id="testimonials"
            className="relative isolate overflow-hidden py-16 md:py-20 lg:py-24"
        >
            {/* Ambient glow */}
            <div
                aria-hidden
                className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-coke-red/[0.06] blur-[140px]"
            />

            <Container className="relative">
                <div className="flex flex-col items-center text-center">
                    <SectionHeader
                        eyebrow={TESTIMONIALS_HEADER.eyebrow}
                        title={TESTIMONIALS_HEADER.title}
                        subtitle={TESTIMONIALS_HEADER.subtitle}
                        accentLastLine
                        align="center"
                    />
                </div>

                {/* Mobile: static stack of cards */}
                <div className="mt-10 grid grid-cols-1 gap-4 md:hidden">
                    {TESTIMONIALS.slice(0, 6).map((card) => (
                        <TestimonialCard key={card.id} card={card} />
                    ))}
                </div>

                {/* Desktop: living wall */}
                <div className="relative mt-12 hidden md:block lg:mt-16">
                    <div className="grid grid-cols-2 gap-5 lg:grid-cols-3 lg:gap-6">
                        <TestimonialColumn
                            cards={COLUMNS[0]}
                            direction={COLUMN_CONFIG[0].direction}
                            duration={COLUMN_CONFIG[0].duration}
                        />
                        <TestimonialColumn
                            cards={COLUMNS[1]}
                            direction={COLUMN_CONFIG[1].direction}
                            duration={COLUMN_CONFIG[1].duration}
                        />
                        <TestimonialColumn
                            cards={COLUMNS[2]}
                            direction={COLUMN_CONFIG[2].direction}
                            duration={COLUMN_CONFIG[2].duration}
                            className="hidden lg:block"
                        />
                    </div>

                    {/* Top & bottom fades for "infinite" feel */}
                    <div
                        aria-hidden
                        className="pointer-events-none absolute inset-x-0 top-0 z-10 h-24 bg-gradient-to-b from-background via-background/80 to-transparent lg:h-32"
                    />
                    <div
                        aria-hidden
                        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-24 bg-gradient-to-t from-background via-background/80 to-transparent lg:h-32"
                    />
                </div>
            </Container>
        </section>
    );
}