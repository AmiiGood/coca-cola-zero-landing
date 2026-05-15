"use client";

import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { FOOTER } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function Newsletter() {
    const [email, setEmail] = useState("");
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        if (!email.trim()) return;
        // Mock: in production this POSTs to an API
        setSubmitted(true);
    };

    return (
        <div className="flex flex-col gap-3">
            <form
                onSubmit={handleSubmit}
                className={cn(
                    "relative flex items-center gap-2 rounded-full border bg-white/[0.04] p-1.5 backdrop-blur-md transition-colors duration-300",
                    submitted
                        ? "border-coke-red/40"
                        : "border-white/10 focus-within:border-coke-red/40"
                )}
            >
                <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={FOOTER.newsletter.placeholder}
                    required
                    disabled={submitted}
                    aria-label="Email address"
                    className="min-w-0 flex-1 bg-transparent px-4 py-2 text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none disabled:opacity-60"
                />

                <button
                    type="submit"
                    disabled={submitted}
                    className={cn(
                        "group/btn flex flex-shrink-0 items-center gap-2 rounded-full px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.22em] transition-all duration-300",
                        submitted
                            ? "bg-coke-red/15 text-coke-red"
                            : "bg-coke-red text-white shadow-[0_0_30px_-8px_var(--coke-red)] hover:shadow-[0_0_45px_-6px_var(--coke-red-glow)]"
                    )}
                >
                    <AnimatePresence mode="wait" initial={false}>
                        {submitted ? (
                            <motion.span
                                key="done"
                                initial={{ opacity: 0, y: 6 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -6 }}
                                transition={{ duration: 0.3 }}
                                className="flex items-center gap-2"
                            >
                                <Check className="h-3.5 w-3.5" />
                                <span className="hidden sm:inline">
                                    {FOOTER.newsletter.submittedLabel}
                                </span>
                            </motion.span>
                        ) : (
                            <motion.span
                                key="submit"
                                initial={{ opacity: 0, y: 6 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -6 }}
                                transition={{ duration: 0.3 }}
                                className="flex items-center gap-2"
                            >
                                <span className="hidden sm:inline">
                                    {FOOTER.newsletter.submit}
                                </span>
                                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover/btn:translate-x-0.5" />
                            </motion.span>
                        )}
                    </AnimatePresence>
                </button>
            </form>

            <p className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
                {FOOTER.newsletter.fineprint}
            </p>
        </div>
    );
}