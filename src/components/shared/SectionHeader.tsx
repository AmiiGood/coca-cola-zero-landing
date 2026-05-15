"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { easeOutExpo } from "@/lib/motion";

interface SectionHeaderProps {
    eyebrow?: string;
    /** 2D array: outer = lines, inner = words. e.g. [["Choose"], ["Your", "Format."]] */
    title: ReadonlyArray<ReadonlyArray<string>>;
    subtitle?: string;
    align?: "left" | "center";
    accentLastLine?: boolean;
    className?: string;
}

export function SectionHeader({
    eyebrow,
    title,
    subtitle,
    align = "left",
    accentLastLine = false,
    className,
}: SectionHeaderProps) {
    const fullText = title.map((line) => line.join(" ")).join(" ");

    return (
        <div
            className={cn(
                "flex flex-col gap-6",
                align === "center" && "items-center text-center",
                className
            )}
        >
            {eyebrow && (
                <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.6 }}
                    transition={{ duration: 0.7, ease: easeOutExpo }}
                    className="flex items-center gap-3"
                >
                    <span className="h-px w-8 bg-coke-red" />
                    <span className="text-[11px] font-medium uppercase tracking-[0.32em] text-muted-foreground">
                        {eyebrow}
                    </span>
                </motion.div>
            )}

            <motion.h2
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                variants={{
                    hidden: {},
                    visible: {
                        transition: { staggerChildren: 0.1, delayChildren: 0.15 },
                    },
                }}
                aria-label={fullText}
                className="font-display uppercase leading-[0.92] tracking-[-0.02em] text-[clamp(1.75rem,min(5vw,7.5vh),4.25rem)]"
            >
                {title.map((line, li) => {
                    const isLastLine = li === title.length - 1;
                    return (
                        <span
                            key={li}
                            className="block overflow-hidden pb-[0.08em]"
                            aria-hidden
                        >
                            {line.map((word, wi) => (
                                <motion.span
                                    key={`${li}-${wi}`}
                                    variants={{
                                        hidden: { y: "110%" },
                                        visible: {
                                            y: "0%",
                                            transition: { duration: 0.9, ease: easeOutExpo },
                                        },
                                    }}
                                    className={cn(
                                        "inline-block",
                                        accentLastLine && isLastLine && "text-coke-red",
                                        wi < line.length - 1 && "mr-[0.25em]"
                                    )}
                                >
                                    {word}
                                </motion.span>
                            ))}
                        </span>
                    );
                })}
            </motion.h2>

            {subtitle && (
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.8, ease: easeOutExpo, delay: 0.3 }}
                    className={cn(
                        "max-w-xl text-balance text-base leading-relaxed text-muted-foreground sm:text-lg",
                        align === "center" && "max-w-2xl"
                    )}
                >
                    {subtitle}
                </motion.p>
            )}
        </div>
    );
}