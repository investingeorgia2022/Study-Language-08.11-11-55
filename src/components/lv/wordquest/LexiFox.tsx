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

          {/* Upright explorer body: clear shoulders, waist, arms and two separate legs */}
          <path d="M45 67 Q58 61 71 67 L75 91 Q72 99 58 100 Q44 99 41 91 Z" fill={`url(#${furGrad})`} />
          <path d="M50 73 Q58 70 66 73 L67 94 Q58 99 49 94 Z" fill="#fff7ed" />

          {/* Two upright legs and boots — separated so Lexi reads as bipedal */}
          <path d="M48 91 Q45 99 47 108 L54 108 L56 94 Z" fill={`url(#${furGrad})`} />
          <path d="M61 94 L63 108 L70 108 Q72 99 68 91 Z" fill={`url(#${furGrad})`} />
          <path d="M45 105 Q50 103 55 106 L56 112 Q51 116 43 113 Z" fill={`url(#${darkFurGrad})`} />
          <path d="M62 106 Q68 103 72 106 L75 113 Q67 116 62 112 Z" fill={`url(#${darkFurGrad})`} />

          {/* Short arms held at the sides */}
          <path d="M43 70 Q35 76 38 87 L43 89 Q47 82 49 75 Z" fill={`url(#${furGrad})`} />
          <path d="M73 70 Q81 76 78 87 L73 89 Q69 82 67 75 Z" fill={`url(#${furGrad})`} />
          <ellipse cx="40" cy="88" rx="4" ry="5" fill={`url(#${darkFurGrad})`} />
          <ellipse cx="76" cy="88" rx="4" ry="5" fill={`url(#${darkFurGrad})`} />

          {/* Raised hand during victory/celebration */}
          {happyEyes ? (
            <g>
              <path d="M74 77 Q84 67 86 55 Q87 50 82 49 Q78 49 76 58 L69 73 Z" fill={`url(#${furGrad})`} />
              <circle cx="83" cy="49" r="4.5" fill={`url(#${darkFurGrad})`} />
            </g>
          ) : null}

          {/* Explorer Scarf + Star Medallion */}
          <path d="M43 67 Q58 75 73 67 L71 75 Q58 82 45 75 Z" fill={`url(#${scarfGrad})`} />
          <path d="M46 73 L42 88 L49 84 Z" fill={`url(#${scarfGrad})`} />
          <circle cx="58" cy="73" r="5.2" fill={`url(#${medalGrad})`} stroke="#78350f" strokeWidth="1" />
          <path d="M58 69.5 L59.1 72 L61.8 72.2 L59.7 73.9 L60.3 76.4 L58 75 L55.7 76.4 L56.3 73.9 L54.2 72.2 L56.9 72 Z" fill="#78350f" />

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
