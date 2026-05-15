"use client";

import { AnimatePresence, motion } from "framer-motion";
import type { Hotspot as HotspotType } from "@/lib/constants";
import { easeOutExpo } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface HotspotProps {
    hotspot: HotspotType;
    active: boolean;
    onActivate: () => void;
    onDeactivate: () => void;
}

export function Hotspot({
    hotspot,
    active,
    onActivate,
    onDeactivate,
}: HotspotProps) {
    return (
        <div
            className="pointer-events-none absolute"
            style={{ left: `${hotspot.x}%`, top: `${hotspot.y}%` }}
        >
            {/* 40x40 stable hit container, centered on hotspot point */}
            <div className="relative h-10 w-10 -translate-x-1/2 -translate-y-1/2">
                {/* Dot button */}
                <button
                    type="button"
                    onMouseEnter={onActivate}
                    onMouseLeave={onDeactivate}
                    onFocus={onActivate}
                    onBlur={onDeactivate}
                    onClick={() => (active ? onDeactivate() : onActivate())}
                    aria-label={`Show details: ${hotspot.label}`}
                    aria-expanded={active}
                    className="pointer-events-auto absolute inset-0 flex items-center justify-center outline-none"
                >
                    {/* Outer pulse — only when not active */}
                    {!active && (
                        <span
                            aria-hidden
                            className="pointer-events-none absolute h-4 w-4 animate-ping rounded-full bg-coke-red/50"
                        />
                    )}
                    {/* Core dot */}
                    <span
                        aria-hidden
                        className={cn(
                            "relative block h-3 w-3 rounded-full border border-white/30 transition-all duration-300",
                            active
                                ? "scale-125 bg-coke-red shadow-[0_0_20px_var(--coke-red)]"
                                : "bg-coke-red/90"
                        )}
                    />
                </button>

                {/* Annotation card */}
                <AnimatePresence>
                    {active && (
                        <motion.div
                            initial={{
                                opacity: 0,
                                x: hotspot.align === "right" ? -12 : 12,
                            }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{
                                opacity: 0,
                                x: hotspot.align === "right" ? -12 : 12,
                            }}
                            transition={{ duration: 0.4, ease: easeOutExpo }}
                            className={cn(
                                "pointer-events-none absolute top-1/2 flex -translate-y-1/2 items-center gap-3",
                                hotspot.align === "right"
                                    ? "left-full ml-2"
                                    : "right-full mr-2 flex-row-reverse"
                            )}
                        >
                            {/* Connector line */}
                            <span
                                aria-hidden
                                className="h-px w-10 bg-coke-red shadow-[0_0_8px_var(--coke-red)] md:w-14"
                            />

                            {/* Label card */}
                            <div className="pointer-events-auto w-[200px] rounded-xl border border-white/10 bg-background/85 px-4 py-3 backdrop-blur-xl md:w-[240px]">
                                <div className="flex items-center gap-2">
                                    <span className="font-display text-[10px] tracking-[0.3em] text-muted-foreground">
                                        {hotspot.number}
                                    </span>
                                    <span className="h-px flex-1 bg-white/10" />
                                </div>
                                <h4 className="mt-2 text-xs font-semibold uppercase tracking-[0.22em] text-coke-red">
                                    {hotspot.label}
                                </h4>
                                <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                                    {hotspot.description}
                                </p>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
}