"use client";

import type { CSSProperties } from "react";
import type { SocialProof } from "@/lib/constants";
import { TestimonialCard } from "./TestimonialCard";
import { cn } from "@/lib/utils";

interface TestimonialColumnProps {
    cards: SocialProof[];
    direction: "up" | "down";
    duration: number; // seconds
    className?: string;
}

export function TestimonialColumn({
    cards,
    direction,
    duration,
    className,
}: TestimonialColumnProps) {
    // Duplicate the sequence for a seamless infinite loop
    const sequence = [...cards, ...cards];

    return (
        <div className={cn("group relative h-[560px] overflow-hidden lg:h-[640px]", className)}>
            <div
                className="flex flex-col gap-4 will-change-transform group-hover:[animation-play-state:paused]"
                style={
                    {
                        animation: `vertical-scroll ${duration}s linear infinite`,
                        animationDirection: direction === "down" ? "reverse" : "normal",
                    } as CSSProperties
                }
            >
                {sequence.map((card, i) => (
                    <TestimonialCard key={`${card.id}-${i}`} card={card} />
                ))}
            </div>
        </div>
    );
}