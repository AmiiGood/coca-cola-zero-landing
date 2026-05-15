"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { easeOutExpo } from "@/lib/motion";

interface RevealProps {
    children: ReactNode;
    className?: string;
    delay?: number;
    /** Vertical distance to travel. Default 32px. */
    distance?: number;
    /** How much of the element must be visible to trigger (0-1). Default 0.3. */
    amount?: number;
    once?: boolean;
}

export function Reveal({
    children,
    className,
    delay = 0,
    distance = 32,
    amount = 0.3,
    once = true,
}: RevealProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: distance }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once, amount }}
            transition={{ duration: 0.9, ease: easeOutExpo, delay }}
            className={className}
        >
            {children}
        </motion.div>
    );
}