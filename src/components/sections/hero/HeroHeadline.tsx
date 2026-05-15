"use client";

import { motion } from "framer-motion";
import { heroStagger, heroWordReveal } from "@/lib/motion";
import { HERO } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function HeroHeadline({ className }: { className?: string }) {
    const fullText = HERO.headline.map((line) => line.join(" ")).join(" ");

    return (
        <motion.h1
            variants={heroStagger}
            initial="hidden"
            animate="visible"
            aria-label={fullText}
            className={cn(
                "font-display uppercase leading-[0.88] tracking-[-0.02em]",
                // Caps growth on both wide AND short viewports
                "text-[clamp(3rem,min(9vw,14vh),8.5rem)]",
                className
            )}
        >
            {HERO.headline.map((line, lineIndex) => {
                const isLastLine = lineIndex === HERO.headline.length - 1;

                return (
                    <span
                        key={lineIndex}
                        className="block overflow-hidden pb-[0.08em]"
                        aria-hidden
                    >
                        {line.map((word, wordIndex) => (
                            <motion.span
                                key={`${lineIndex}-${wordIndex}`}
                                variants={heroWordReveal}
                                className={cn(
                                    "inline-block",
                                    isLastLine && "text-coke-red",
                                    // Add space between words on the same line
                                    wordIndex < line.length - 1 && "mr-[0.25em]"
                                )}
                            >
                                {word}
                            </motion.span>
                        ))}
                    </span>
                );
            })}
        </motion.h1>
    );
}