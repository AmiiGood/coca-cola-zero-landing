import type { SocialProof } from "@/lib/constants";

interface TestimonialCardProps {
    card: SocialProof;
}

export function TestimonialCard({ card }: TestimonialCardProps) {
    return (
        <article className="group/card flex-shrink-0 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5 backdrop-blur-sm transition-colors duration-500 hover:border-coke-red/30 hover:bg-white/[0.04] md:p-6">
            {/* Header */}
            <header className="flex items-center gap-3">
                {card.type === "press" ? (
                    <>
                        <span className="h-1.5 w-1.5 rounded-full bg-coke-red" />
                        <span className="font-display text-base uppercase tracking-tight text-coke-red md:text-lg">
                            {card.source}
                        </span>
                        <span className="text-muted-foreground/40">·</span>
                        <span className="truncate text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
                            {card.meta}
                        </span>
                    </>
                ) : (
                    <>
                        <span
                            aria-hidden
                            className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full border border-coke-red/30 bg-coke-red/10 font-display text-xs text-coke-red"
                        >
                            {card.source.charAt(0)}
                        </span>
                        <div className="min-w-0 flex-1">
                            <p className="truncate text-sm font-medium text-foreground">
                                {card.source}
                            </p>
                            <p className="truncate text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                                {card.meta}
                            </p>
                        </div>
                    </>
                )}
            </header>

            {/* Quote */}
            <p className="mt-4 text-[14px] leading-relaxed text-foreground/90 md:text-[15px]">
                “{card.quote}”
            </p>

            {/* Footer (only for people with location) */}
            {card.location && (
                <footer className="mt-4 flex items-center gap-2 text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
                    <span className="h-px w-4 bg-white/15" />
                    {card.location}
                </footer>
            )}
        </article>
    );
}