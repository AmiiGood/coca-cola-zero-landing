import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface LogoProps {
    className?: string;
    priority?: boolean;
}

export function Logo({ className, priority = true }: LogoProps) {
    return (
        <Link
            href="/"
            aria-label="Coca-Cola Zero — Home"
            className={cn(
                "group relative inline-flex items-center transition-opacity duration-300 hover:opacity-85",
                className
            )}
        >
            <Image
                src="/assets/logo/coca-cola-zero.svg"
                alt="Coca-Cola Zero"
                width={120}
                height={80}
                priority={priority}
                className="h-10 w-auto select-none md:h-11 lg:h-12"
                draggable={false}
            />

            <span
                aria-hidden
                className="pointer-events-none absolute inset-0 -z-10 rounded-full bg-coke-red/0 blur-2xl transition-all duration-500 group-hover:bg-coke-red/25"
            />
        </Link>
    );
}