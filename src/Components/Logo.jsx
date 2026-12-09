import { cn } from "@/lib/utils";

export const LogoMark = ({ className }) => (
  <svg viewBox="0 0 64 64" className={cn("shrink-0", className)} aria-hidden="true">
    <rect width="64" height="64" rx="15" className="fill-mark-tile" />
    <path
      d="M12 22 19 42 26.5 29 34 42 41 22"
      fill="none"
      stroke="#f3f5f2"
      strokeWidth="6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="50.5" cy="40.5" r="4.5" className="fill-mark" />
  </svg>
);

export const Wordmark = ({ className }) => (
  <span className={cn("font-mono text-[0.95rem] font-medium tracking-tight", className)}>
    wilson<span className="text-accent">.</span>
    <span className="text-ink-3">cxx</span>
  </span>
);
