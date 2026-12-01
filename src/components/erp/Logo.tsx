import { useId } from "react";
import { cn } from "@/lib/utils";

/** The Magnertia mark: one cursive stroke with two trailing dots, in brand navy. */
export const LOGO_VIEWBOX = "452 230 370 370";
export const LOGO_PATH =
  "M 526 358 C 514 322 542 284 570 285 C 600 287 604 330 598 372 C 591 420 576 478 560 506 C 544 534 508 520 518 482 C 530 440 600 380 640 318 C 662 282 680 252 694 260 C 710 272 692 312 668 344 C 642 380 634 428 644 470 C 652 506 672 528 690 535";
export const LOGO_DOTS = [
  { cx: 719, cy: 553 },
  { cx: 754, cy: 571 },
] as const;

export function Logo({ className, showShadow = true }: { className?: string; showShadow?: boolean }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg
      viewBox={LOGO_VIEWBOX}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("h-10 w-10 shrink-0 select-none", className)}
      role="img"
      aria-label="Magnertia"
    >
      <defs>
        {/* Light from the top left, like the rounded tube in the brand artwork. */}
        <linearGradient id={`${id}-g`} x1="500" y1="250" x2="760" y2="590" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1B5596" />
          <stop offset="45%" stopColor="#0A3C75" />
          <stop offset="100%" stopColor="#06284F" />
        </linearGradient>
        {showShadow && (
          <filter id={`${id}-s`} x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="3" dy="6" stdDeviation="6" floodColor="#06284F" floodOpacity="0.28" />
          </filter>
        )}
      </defs>
      <g filter={showShadow ? `url(#${id}-s)` : undefined}>
        <path d={LOGO_PATH} stroke={`url(#${id}-g)`} strokeWidth="22" strokeLinecap="round" strokeLinejoin="round" />
        {LOGO_DOTS.map((d) => (
          <circle key={d.cx} cx={d.cx} cy={d.cy} r="13" fill={`url(#${id}-g)`} />
        ))}
      </g>
    </svg>
  );
}
