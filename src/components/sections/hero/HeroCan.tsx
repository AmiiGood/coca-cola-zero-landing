"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { easeOutExpo } from "@/lib/motion";

export function HeroCan() {
    const ref = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start start", "end start"],
    });

    const y = useTransform(scrollYProgress, [0, 1], ["0%", "-15%"]);
    const scale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
    const rotate = useTransform(scrollYProgress, [0, 1], [0, -4]);

    return (
        <div ref={ref} className="relative flex items-center justify-center">
            {/* Red glow — tighter, more focused */}
            <motion.div
                aria-hidden
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{
                    opacity: [0.35, 0.55, 0.35],
                    scale: [0.95, 1.05, 0.95],
                }}
                transition={{
                    duration: 4.5,
                    ease: "easeInOut",
                    repeat: Infinity,
                    delay: 1.2,
                }}
                className="absolute h-[70%] w-[70%] rounded-full bg-coke-red blur-[100px]"
            />

            <motion.div
                initial={{ opacity: 0, y: 80, scale: 0.92 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 1.6, ease: easeOutExpo, delay: 0.6 }}
                style={{ y, scale, rotate }}
                className="relative z-10"
            >
                <motion.div
                    animate={{ y: [0, -14, 0] }}
                    transition={{
                        duration: 5,
                        ease: "easeInOut",
                        repeat: Infinity,
                        delay: 2,
                    }}
                    className="relative"
                >
                    <Image
                        src="/assets/images/hero/can-front.webp"
                        alt="Coca-Cola Zero can"
                        width={640}
                        height={960}
                        priority
                        sizes="(max-width: 768px) 60vw, (max-width: 1280px) 40vw, 600px"
                        className="h-auto w-[240px] select-none drop-shadow-[0_50px_70px_rgba(244,0,9,0.3)] sm:w-[300px] md:w-[380px] lg:w-[460px] xl:w-[540px] 2xl:w-[600px]"
                        draggable={false}
                    />
                </motion.div>
            </motion.div>

            <div
                aria-hidden
                className="absolute -bottom-4 left-1/2 h-8 w-[60%] -translate-x-1/2 rounded-[50%] bg-black/60 blur-2xl"
            />
        </div>
    );
}