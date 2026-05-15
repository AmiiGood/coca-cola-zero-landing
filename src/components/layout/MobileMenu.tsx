"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { useEffect } from "react";
import { ArrowUpRight } from "lucide-react";
import { NAV_ITEMS, SITE } from "@/lib/constants";
import { easeOutExpo } from "@/lib/motion";

interface MobileMenuProps {
    open: boolean;
    onClose: () => void;
}

export function MobileMenu({ open, onClose }: MobileMenuProps) {
    useEffect(() => {
        document.body.style.overflow = open ? "hidden" : "";
        return () => {
            document.body.style.overflow = "";
        };
    }, [open]);

    return (
        <AnimatePresence>
            {open && (
                <motion.div
                    key="mobile-menu"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.35, ease: easeOutExpo }}
                    className="fixed inset-0 z-40 bg-background/95 backdrop-blur-2xl md:hidden"
                >
                    {/* Subtle red glow accent */}
                    <div className="pointer-events-none absolute -left-32 top-1/3 h-96 w-96 rounded-full bg-coke-red/20 blur-[120px]" />

                    <motion.nav
                        initial="hidden"
                        animate="visible"
                        exit="hidden"
                        variants={{
                            hidden: {},
                            visible: { transition: { staggerChildren: 0.07, delayChildren: 0.15 } },
                        }}
                        className="relative flex h-full flex-col items-start justify-center gap-3 px-8"
                    >
                        {NAV_ITEMS.map((item, i) => (
                            <motion.div
                                key={item.href}
                                variants={{
                                    hidden: { opacity: 0, y: 28 },
                                    visible: {
                                        opacity: 1,
                                        y: 0,
                                        transition: { duration: 0.7, ease: easeOutExpo },
                                    },
                                }}
                                className="overflow-hidden"
                            >
                                <Link
                                    href={item.href}
                                    onClick={onClose}
                                    className="flex items-baseline gap-3 font-display text-6xl uppercase tracking-tight text-foreground transition-colors duration-300 hover:text-coke-red"
                                >
                                    <span className="text-xs font-sans tracking-widest text-muted-foreground">
                                        0{i + 1}
                                    </span>
                                    {item.label}
                                </Link>
                            </motion.div>
                        ))}

                        <motion.div
                            variants={{
                                hidden: { opacity: 0, y: 28 },
                                visible: {
                                    opacity: 1,
                                    y: 0,
                                    transition: { duration: 0.7, ease: easeOutExpo },
                                },
                            }}
                            className="mt-10"
                        >
                            <Link
                                href={SITE.cta.href}
                                onClick={onClose}
                                className="group inline-flex items-center gap-2 rounded-full bg-coke-red px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.22em] text-white shadow-[0_0_40px_-8px_var(--coke-red)]"
                            >
                                {SITE.cta.label}
                                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                            </Link>
                        </motion.div>
                    </motion.nav>
                </motion.div>
            )}
        </AnimatePresence>
    );
}