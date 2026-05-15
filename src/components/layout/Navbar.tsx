"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Container } from "./Container";
import { Logo } from "./Logo";
import { NavLink } from "./NavLink";
import { MobileMenu } from "./MobileMenu";
import { Magnetic } from "@/components/shared/Magnetic";
import { NAV_ITEMS, SITE } from "@/lib/constants";
import { useScrolled } from "@/hooks/useScrolled";
import { easeOutExpo } from "@/lib/motion";
import { cn } from "@/lib/utils";

export function Navbar() {
    const scrolled = useScrolled(24);
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <>
            <motion.header
                initial={{ y: -32, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.9, ease: easeOutExpo, delay: 0.2 }}
                className={cn(
                    "fixed inset-x-0 top-0 z-50 transition-[padding,background-color,backdrop-filter,border-color] duration-500",
                    scrolled
                        ? "border-b border-white/[0.06] bg-background/70 py-3 backdrop-blur-xl"
                        : "border-b border-transparent bg-transparent py-6"
                )}
            >
                <Container className="flex items-center justify-between">
                    <Logo />

                    {/* Desktop nav */}
                    <nav
                        aria-label="Primary"
                        className="hidden items-center gap-10 md:flex"
                    >
                        {NAV_ITEMS.map((item) => (
                            <NavLink key={item.href} href={item.href}>
                                {item.label}
                            </NavLink>
                        ))}
                    </nav>

                    <div className="flex items-center gap-3">
                        {/* Desktop CTA */}
                        <Magnetic className="hidden md:inline-block">
                            <Link
                                href={SITE.cta.href}
                                className="inline-flex items-center rounded-full bg-coke-red px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-white shadow-[0_0_30px_-8px_var(--coke-red)] transition-shadow duration-300 hover:shadow-[0_0_45px_-6px_var(--coke-red-glow)]"
                            >
                                {SITE.cta.label}
                            </Link>
                        </Magnetic>

                        {/* Mobile trigger */}
                        <button
                            type="button"
                            aria-label={menuOpen ? "Close menu" : "Open menu"}
                            aria-expanded={menuOpen}
                            onClick={() => setMenuOpen((v) => !v)}
                            className="relative z-50 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-foreground transition-colors duration-300 hover:bg-white/[0.08] md:hidden"
                        >
                            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
                        </button>
                    </div>
                </Container>
            </motion.header>

            <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
        </>
    );
}