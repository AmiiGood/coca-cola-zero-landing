"use client";

import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import { easeOutExpo } from "@/lib/motion";

interface NavLinkProps {
    href: string;
    children: React.ReactNode;
}

export function NavLink({ href, children }: NavLinkProps) {
    const [hovered, setHovered] = useState(false);

    return (
        <Link
            href={href}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            className="group relative px-1 py-2 text-sm font-medium tracking-wide text-foreground/75 transition-colors duration-300 hover:text-foreground"
        >
            <span className="relative inline-block">
                {children}
                <motion.span
                    aria-hidden
                    className="absolute -bottom-1 left-0 block h-px w-full bg-coke-red"
                    initial={false}
                    animate={{ scaleX: hovered ? 1 : 0 }}
                    style={{ transformOrigin: hovered ? "left" : "right" }}
                    transition={{ duration: 0.5, ease: easeOutExpo }}
                />
            </span>
        </Link>
    );
}