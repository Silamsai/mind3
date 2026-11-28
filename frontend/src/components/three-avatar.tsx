import { useId } from "react";
import { cn } from "@/lib/utils";

/**
 * Avatar of "3", the Mind3.ai assistant: a friendly illustrated person (not a robot),
 * with a small "3" name badge. Pure SVG so it stays crisp at any size.
 */
export function ThreeAvatar({ className, blink = true }: { className?: string; blink?: boolean }) {
  const id = useId().replace(/:/g, "");
  const skin = "#D9A27A";
  const skinShade = "#C88F67";
  const hair = "#2A1B14";

  return (
    <svg viewBox="0 0 64 64" className={cn("shrink-0", className)} role="img" aria-label="3, the Mind3.ai assistant">
      <defs>
        <linearGradient id={`bg${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="oklch(0.86 0.08 250)" />
          <stop offset="100%" stopColor="oklch(0.9 0.14 135)" />
        </linearGradient>
        <clipPath id={`clip${id}`}>
          <circle cx="32" cy="32" r="32" />
        </clipPath>
      </defs>

      <g clipPath={`url(#clip${id})`}>
        {/* background */}
        <rect width="64" height="64" fill={`url(#bg${id})`} />

        {/* shirt + collar */}
        <path d="M8 66 C9 51 19 45 32 45 C45 45 55 51 56 66 Z" fill="oklch(0.16 0.045 265)" />
        <path d="M25.5 45.6 L32 53 L38.5 45.6 C36.5 45.1 34.3 44.9 32 44.9 C29.7 44.9 27.5 45.1 25.5 45.6 Z" fill="white" />
        <path d="M27.8 45.2 L32 50.2 L36.2 45.2 Z" fill={skin} />

        {/* neck */}
        <rect x="27.5" y="36" width="9" height="10" rx="4" fill={skinShade} />

        {/* ears */}
        <ellipse cx="20.6" cy="29.5" rx="2.4" ry="3.2" fill={skinShade} />
        <ellipse cx="43.4" cy="29.5" rx="2.4" ry="3.2" fill={skinShade} />

        {/* face */}
        <ellipse cx="32" cy="28.5" rx="11.6" ry="12.6" fill={skin} />

        {/* hair */}
        <path
          d="M20.2 27.5 C19.4 18.5 24.5 13.2 32.4 13.2 C40.6 13.2 45.2 18.8 43.8 27.4 C42.7 23.2 40.6 21 37.5 20.2 C33.6 22.6 27.4 23.4 22.6 22.4 C21.4 23.8 20.6 25.5 20.2 27.5 Z"
          fill={hair}
        />

        {/* eyebrows */}
        <path d="M25.6 25.2 Q27.6 24.1 29.5 25" stroke={hair} strokeWidth="1.1" fill="none" strokeLinecap="round" />
        <path d="M34.5 25 Q36.4 24.1 38.4 25.2" stroke={hair} strokeWidth="1.1" fill="none" strokeLinecap="round" />

        {/* eyes */}
        <g className={blink ? "avatar-blink" : undefined} style={{ transformOrigin: "32px 28.6px" }}>
          <ellipse cx="27.6" cy="28.6" rx="1.35" ry="1.6" fill={hair} />
          <ellipse cx="36.4" cy="28.6" rx="1.35" ry="1.6" fill={hair} />
        </g>

        {/* cheeks */}
        <circle cx="25" cy="33" r="2" fill="#E8836B" opacity="0.28" />
        <circle cx="39" cy="33" r="2" fill="#E8836B" opacity="0.28" />

        {/* nose + smile */}
        <path d="M32 29.8 Q31 32.4 32.3 32.8" stroke={skinShade} strokeWidth="1" fill="none" strokeLinecap="round" />
        <path d="M28.4 35 Q32 38 35.6 35" stroke="#8A3B2E" strokeWidth="1.4" fill="none" strokeLinecap="round" />
      </g>

      {/* "3" name badge */}
      <circle cx="51" cy="51" r="8.5" fill="oklch(0.55 0.22 262)" stroke="white" strokeWidth="2" />
      <text x="51" y="55" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="white" fontFamily="Bricolage Grotesque, system-ui, sans-serif">
        3
      </text>
    </svg>
  );
}
