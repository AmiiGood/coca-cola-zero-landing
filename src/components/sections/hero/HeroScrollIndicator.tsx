"use client";

import { motion } from "framer-motion";

export function HeroScrollIndicator() {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 2.4, ease: [0.16, 1, 0.3, 1] }}
            className="absolute bottom-8 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-3"
        >
            <span className="text-[10px] font-medium uppercase tracking-[0.4em] text-muted-foreground">
                Scroll
            </span>

            <div className="relative h-12 w-px overflow-hidden bg-white/10">
                <motion.div
                    animate={{ y: ["-100%", "100%"] }}
                    transition={{
                        duration: 2,
                        ease: "easeInOut",
                        repeat: Infinity,
                    }}
                    className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-transparent via-coke-red to-transparent"
                />
            </div>
        </motion.div>
    );
}