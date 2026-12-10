// Lexi the Fox — WordQuest's 3D-shaded animated adventure guide with 5 mood states and speech bubble.
import { useId } from "react";
import type { LexiMood } from "@/lib/wordquest";
import { cn } from "@/lib/utils";

type LexiFoxProps = {
  mood?: LexiMood;
  size?: "sm" | "md" | "lg";
  speech?: string;
  className?: string;
  compactBubble?: boolean;
};

const MOOD_CLASS: Record<LexiMood, string> = {
  idle: "wq-lexi-idle",
  walking: "wq-lexi-walking",
  thinking: "wq-lexi-thinking",
  victory: "wq-lexi-victory",
  celebration: "wq-lexi-celebration",
};

const SIZE_CLASS: Record<"sm" | "md" | "lg", string> = {
  sm: "h-16 w-16",
  md: "h-24 w-24",
  lg: "h-32 w-32",
};

export function LexiFox({
  mood = "idle",
  size = "md",
  speech,
  className,
  compactBubble = false,
}: LexiFoxProps) {
  const uid = useId().replace(/:/g, "");
  const furGrad = `lexi-fur-${uid}`;
  const darkFurGrad = `lexi-dfur-${uid}`;
  const scarfGrad = `lexi-scarf-${uid}`;
  const medalGrad = `lexi-medal-${uid}`;

  const happyEyes = mood === "victory" || mood === "celebration";

  return (
    <div
      data-testid="lexi-fox"
      data-mood={mood}
      className={cn("inline-flex items-center gap-3", className)}
    >
      <div className={cn("relative shrink-0 select-none", SIZE_CLASS[size])}>
        {/* Ground shadow */}
        <div
          aria-hidden="true"
          className="absolute inset-x-3 bottom-0.5 h-3 rounded-full bg-black/35 blur-sm"
        />

        <svg
          viewBox="0 0 120 120"
          role="img"
          aria-label="Lexi the Fox"
          className={cn("relative h-full w-full drop-shadow-[0_10px_18px_rgba(0,0,0,0.45)]", MOOD_CLASS[mood])}
        >
          <defs>
            <linearGradient id={furGrad} x1="15%" y1="10%" x2="85%" y2="95%">
              <stop offset="0%" stopColor="#ffbe55" />
              <stop offset="55%" stopColor="#f97316" />
              <stop offset="100%" stopColor="#c2410c" />
            </linearGradient>
            <linearGradient id={darkFurGrad} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#9a3412" />
              <stop offset="100%" stopColor="#431407" />
            </linearGradient>
            <linearGradient id={scarfGrad} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#38bdf8" />
              <stop offset="100%" stopColor="#1d4ed8" />
            </linearGradient>
            <linearGradient id={medalGrad} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fef08a" />
              <stop offset="100%" stopColor="#eab308" />
            </linearGradient>
          </defs>

          {/* Animated bushy tail */}
          <g className="wq-tail-wag">
            <path
              d="M78 88 C102 82, 112 62, 98 52 C88 45, 76 62, 74 78 Z"
              fill={`url(#${furGrad})`}
            />
            <path
              d="M96 52 C106 58, 106 70, 96 74 C91 68, 90 58, 96 52 Z"
              fill="#fff7ed"
            />
          </g>

          {/* Body */}
          <ellipse cx="58" cy="86" rx="22" ry="20" fill={`url(#${furGrad})`} />
          <ellipse cx="58" cy="89" rx="13" ry="15" fill="#fff7ed" />

          {/* Paws */}
          <ellipse cx="46" cy="104" rx="7.5" ry="5" fill={`url(#${darkFurGrad})`} />
          <ellipse cx="70" cy="104" rx="7.5" ry="5" fill={`url(#${darkFurGrad})`} />

          {/* Raised paw during victory/celebration */}
          {happyEyes ? (
            <g>
              <path
                d="M74 78 C86 68, 92 56, 86 50 C81 47, 74 58, 70 72 Z"
                fill={`url(#${furGrad})`}
              />
              <circle cx="86" cy="50" r="4.5" fill={`url(#${darkFurGrad})`} />
            </g>
          ) : null}

          {/* Explorer Scarf + Star Medallion */}
          <path
            d="M39 70 Q58 80 77 70 L74 79 Q58 87 42 79 Z"
            fill={`url(#${scarfGrad})`}
          />
          <path d="M44 76 L37 92 L46 90 Z" fill={`url(#${scarfGrad})`} />
          <circle cx="58" cy="80" r="5.5" fill={`url(#${medalGrad})`} stroke="#78350f" strokeWidth="1" />
          <path d="M58 76.5 L59.1 79 L61.8 79.2 L59.7 80.9 L60.3 83.4 L58 82 L55.7 83.4 L56.3 80.9 L54.2 79.2 L56.9 79 Z" fill="#78350f" />

          {/* Left & Right Ears */}
          <path d="M32 42 L26 14 L49 28 Z" fill={`url(#${furGrad})`} />
          <path d="M34 38 L30 20 L44 29 Z" fill="#fed7aa" />
          <path d="M84 42 L90 14 L67 28 Z" fill={`url(#${furGrad})`} />
          <path d="M82 38 L86 20 L72 29 Z" fill="#fed7aa" />

          {/* Head */}
          <ellipse cx="58" cy="48" rx="27" ry="23" fill={`url(#${furGrad})`} />

          {/* Cream cheek fur */}
          <path
            d="M32 50 C34 65, 48 70, 58 69 C68 70, 82 65, 84 50 C76 54, 66 56, 58 51 C50 56, 40 54, 32 50 Z"
            fill="#fff7ed"
          />

          {/* Eyes */}
          {happyEyes ? (
            <>
              <path d="M42 45 Q47 39 52 45" fill="none" stroke="#1e293b" strokeWidth="3" strokeLinecap="round" />
              <path d="M64 45 Q69 39 74 45" fill="none" stroke="#1e293b" strokeWidth="3" strokeLinecap="round" />
            </>
          ) : (
            <>
              <circle cx="47" cy="45" r="4.8" fill="#0f172a" />
              <circle cx="48.5" cy="43.5" r="1.7" fill="#ffffff" />
              <circle cx="69" cy="45" r="4.8" fill="#0f172a" />
              <circle cx="70.5" cy="43.5" r="1.7" fill="#ffffff" />
            </>
          )}

          {/* Nose & Mouth */}
          <ellipse cx="58" cy="55" rx="4.2" ry="3.2" fill="#1e293b" />
          <path
            d={happyEyes ? "M52 60 Q58 66 64 60" : "M54 60 Q58 63 62 60"}
            fill="none"
            stroke="#1e293b"
            strokeWidth="2.2"
            strokeLinecap="round"
          />

          {/* Mood overlays: Crown on celebration, Sparkle on victory, Question mark on thinking */}
          {mood === "celebration" ? (
            <g transform="translate(42, 4)">
              <path
                d="M2 18 L5 4 L12 12 L16 2 L20 12 L27 4 L30 18 Z"
                fill={`url(#${medalGrad})`}
                stroke="#b45309"
                strokeWidth="1.2"
              />
            </g>
          ) : null}

          {mood === "thinking" ? (
            <g>
              <circle cx="96" cy="24" r="10" fill="#1e293b" stroke="#fbbf24" strokeWidth="1.8" />
              <text x="96" y="28" textAnchor="middle" fontSize="13" fontWeight="bold" fill="#fde047">
                ?
              </text>
            </g>
          ) : null}

          {mood === "victory" || mood === "celebration" ? (
            <g fill="#fde047">
              <path d="M18 22 L20 27 L25 29 L20 31 L18 36 L16 31 L11 29 L16 27 Z" />
              <path d="M100 18 L101.5 22 L105.5 23.5 L101.5 25 L100 29 L98.5 25 L94.5 23.5 L98.5 22 Z" />
            </g>
          ) : null}
        </svg>
      </div>

      {speech ? (
        <div
          className={cn(
            "relative rounded-2xl border border-amber-400/30 bg-card/90 text-foreground shadow-lg backdrop-blur-md",
            compactBubble ? "px-3 py-2 text-xs" : "px-4 py-2.5 text-sm leading-relaxed",
          )}
        >
          <span className="font-medium">{speech}</span>
        </div>
      ) : null}
    </div>
  );
}
