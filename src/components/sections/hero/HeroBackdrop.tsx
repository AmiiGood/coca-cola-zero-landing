"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export function HeroBackdrop() {
    const ref = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start start", "end start"],
    });

    const splashY = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
    const splashOpacity = useTransform(scrollYProgress, [0, 0.8], [0.35, 0]);

    return (
        <div
            ref={ref}
            aria-hidden
            className="pointer-events-none absolute inset-0 overflow-hidden"
        >
            {/* Subtler red ambiance — pushed to the right where the can lives */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_70%_at_75%_55%,rgba(244,0,9,0.12),transparent_65%)]" />

            {/* Splash — much lower opacity, positioned to not compete with text */}
            <motion.div
                style={{ y: splashY, opacity: splashOpacity }}
                className="absolute inset-0 mix-blend-screen"
            >
                <Image
                    src="/assets/images/hero/splash-bg.webp"
                    alt=""
                    fill
                    priority
                    sizes="100vw"
                    className="object-cover opacity-30"
                />
            </motion.div>

            {/* Strong vignette — focuses attention on the center */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_100%_80%_at_50%_50%,transparent_30%,rgba(5,5,5,0.6)_75%,var(--background)_100%)]" />

            {/* Edge fades */}
            <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-background via-background/80 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-background to-transparent" />

            {/* Grain */}
            <div className="absolute inset-0 opacity-[0.04] [background-image:url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%22200%22 height=%22200%22><filter id=%22n%22><feTurbulence type=%22fractalNoise%22 baseFrequency=%220.9%22/></filter><rect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23n)%22/></svg>')]" />
        </div>
    );
}