import type { ReactNode } from "react";

// Same dark hero used on the About and Projects pages
export default function PageHero({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  children: ReactNode;
}) {
  return (
    <header className="relative bg-[#0c1227] text-white pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden border-b border-slate-800">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[450px] bg-[#0054a0]/25 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <svg className="absolute inset-0 h-full w-full text-sky-400/35" aria-hidden="true">
          <pattern
            id="product-hero-pattern"
            patternUnits="userSpaceOnUse"
            width="52"
            height="90"
            patternTransform="scale(0.85)"
          >
            <path
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              d="m0,15 26-15 26,15v30l-26,15-26-15zM26,60v30"
            />
          </pattern>
          <rect width="100%" height="100%" fill="url(#product-hero-pattern)" />
        </svg>
        <div className="absolute inset-0 bg-gradient-to-b from-[#0c1227]/30 via-transparent to-[#0c1227]" />
      </div>
      <div className="container mx-auto px-4 md:px-8 relative z-10 text-center max-w-4xl space-y-5">
        <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#0054a0]/20 text-sky-200 border border-[#0054a0]/40 text-xs font-semibold uppercase tracking-wider">
          {eyebrow}
        </span>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight tracking-tight">
          {title}
        </h1>
        <div className="text-slate-300 text-base sm:text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
          {children}
        </div>
      </div>
    </header>
  );
}
