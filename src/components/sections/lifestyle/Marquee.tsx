"use client";

import { Fragment } from "react";
import { motion } from "framer-motion";
import { MARQUEE_WORDS } from "@/lib/constants";

export function Marquee() {
    // Duplicate the sequence for a seamless loop
    const sequence = [...MARQUEE_WORDS, ...MARQUEE_WORDS];

    return (
        <div
            aria-hidden
            className="relative overflow-hidden border-y border-white/[0.06] bg-background/30 py-8 md:py-12"
        >
            <motion.div
                animate={{ x: ["0%", "-50%"] }}
                transition={{ duration: 40, ease: "linear", repeat: Infinity }}
                className="flex w-max items-center gap-10 whitespace-nowrap md:gap-16"
            >
                {sequence.map((word, i) => (
                    <Fragment key={i}>
                        <span className="font-display text-5xl uppercase tracking-tight text-foreground/90 md:text-6xl lg:text-7xl">
                            {word}
                        </span>
                        <span className="font-display text-4xl text-coke-red md:text-5xl lg:text-6xl">
                            ·
                        </span>
                    </Fragment>
                ))}
            </motion.div>

            {/* Side fades to soften the edges */}
            <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-background to-transparent md:w-40" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-background to-transparent md:w-40" />
        </div>
    );
}