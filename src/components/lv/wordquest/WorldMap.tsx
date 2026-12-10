// 3D Fantasy Adventure World Map with 7 floating islands, glowing portal trails, lock/unlock badges, and Lexi.
import { Lock, Sparkles, Star, Trophy } from "lucide-react";
import { useT } from "@/lib/i18n";
import {
  isIslandUnlocked,
  WORDQUEST_ISLANDS,
  type IslandDefinition,
  type IslandId,
  type MissionProgressRecord,
} from "@/lib/wordquest";
import { cn } from "@/lib/utils";
import { LexiFox } from "./LexiFox";

type WorldMapProps = {
  totalStars: number;
  selectedIslandId: IslandId;
  progress: MissionProgressRecord[];
  onSelectIsland: (island: IslandDefinition) => void;
};

export function WorldMap({
  totalStars,
  selectedIslandId,
  progress,
  onSelectIsland,
}: WorldMapProps) {
  const t = useT();

  const starsForIsland = (island: IslandDefinition) => {
    const earned = island.missions.reduce((sum, m) => {
      const rec = progress.find((p) => p.islandId === island.id && p.missionId === m.id);
      return sum + (rec?.stars ?? 0);
    }, 0);
    return { earned, max: island.missions.length * 3 };
  };

  const selectedIsland =
    WORDQUEST_ISLANDS.find((isl) => isl.id === selectedIslandId) ?? WORDQUEST_ISLANDS[0]!;

  return (
    <div className="space-y-6">
      {/* 3D Floating Archipelago Canvas */}
      <div
        data-testid="wordquest-world-map"
        className="wq-perspective relative overflow-hidden rounded-3xl border border-amber-400/25 bg-[radial-gradient(ellipse_at_top,#1e293b_0%,#0f172a_55%,#090d16_100%)] p-4 shadow-2xl md:p-6"
      >
        {/* Parallax starfield & atmospheric glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_25%,rgba(245,158,11,0.16),transparent_42%),radial-gradient(circle_at_80%_20%,rgba(56,189,248,0.16),transparent_42%),radial-gradient(circle_at_55%_80%,rgba(168,85,247,0.14),transparent_46%)]"
        />

        {/* Top Adventure Compass Banner */}
        <div className="relative z-10 mb-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 backdrop-blur-md">
          <div className="flex items-center gap-2.5 text-slate-100">
            <Sparkles className="h-5 w-5 text-amber-400" />
            <div>
              <p className="text-xs uppercase tracking-wider text-amber-300/90">
                {t("მცურავი კუნძულების არქიპელაგი")}
              </p>
              <p className="text-sm font-semibold">{t(selectedIsland.nameKey)}</p>
            </div>
          </div>
          <div className="flex items-center gap-3 text-sm font-semibold text-amber-300 tabular-nums">
            <span className="inline-flex items-center gap-1.5 rounded-xl border border-amber-400/30 bg-amber-500/15 px-3 py-1.5">
              <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
              {totalStars} / 27
            </span>
          </div>
        </div>

        {/* Interactive Spatial Sky Map (Desktop & Landscape Tablet) */}
        <div className="relative hidden h-[470px] w-full overflow-hidden rounded-2xl border border-white/10 bg-slate-950/45 md:block">
          {/* Glowing SVG Portal Paths connecting the 7 floating islands */}
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full"
          >
            <defs>
              <linearGradient id="wq-portal-line" x1="0%" y1="100%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.85" />
                <stop offset="50%" stopColor="#38bdf8" stopOpacity="0.85" />
                <stop offset="100%" stopColor="#eab308" stopOpacity="0.95" />
              </linearGradient>
            </defs>
            {WORDQUEST_ISLANDS.slice(0, -1).map((from, i) => {
              const to = WORDQUEST_ISLANDS[i + 1]!;
              const unlocked = isIslandUnlocked(to, totalStars);
              const mx = (from.mapPos.x + to.mapPos.x) / 2;
              const my = Math.min(from.mapPos.y, to.mapPos.y) - 6;
              return (
                <path
                  key={`${from.id}-${to.id}`}
                  d={`M ${from.mapPos.x} ${from.mapPos.y} Q ${mx} ${my} ${to.mapPos.x} ${to.mapPos.y}`}
                  fill="none"
                  stroke={unlocked ? "url(#wq-portal-line)" : "rgba(148,163,184,0.28)"}
                  strokeWidth={unlocked ? "0.7" : "0.45"}
                  strokeDasharray={unlocked ? "2.2 1.2" : "1.5 1.8"}
                  className={unlocked ? "lv-light-stream" : undefined}
                />
              );
            })}
          </svg>

          {/* Floating Clouds */}
          <div aria-hidden="true" className="pointer-events-none absolute left-10 top-12 h-14 w-36 rounded-full bg-white/5 blur-md" />
          <div aria-hidden="true" className="pointer-events-none absolute right-14 bottom-16 h-16 w-44 rounded-full bg-sky-300/10 blur-lg" />

          {WORDQUEST_ISLANDS.map((island, idx) => {
            const unlocked = isIslandUnlocked(island, totalStars);
            const isSelected = island.id === selectedIslandId;
            const { earned, max } = starsForIsland(island);
            const floatClass = idx % 2 === 0 ? "wq-island-float-a" : "wq-island-float-b";

            return (
              <div
                key={island.id}
                style={{
                  left: `${island.mapPos.x}%`,
                  top: `${island.mapPos.y}%`,
                }}
                className="absolute -translate-x-1/2 -translate-y-1/2"
              >
                <button
                  type="button"
                  onClick={() => onSelectIsland(island)}
                  aria-label={`${t(island.nameKey)} (${earned}/${max})`}
                  className={cn(
                    "group relative flex min-h-12 flex-col items-center focus:outline-none",
                    floatClass,
                  )}
                >
                  {/* Lexi marker beside selected island */}
                  {isSelected ? (
                    <div className="pointer-events-none absolute -top-14 -right-11 z-20">
                      <LexiFox mood={unlocked ? "walking" : "thinking"} size="sm" />
                    </div>
                  ) : null}

                  {/* Glowing portal halo */}
                  <span
                    aria-hidden="true"
                    style={{ background: island.glowColor }}
                    className={cn(
                      "wq-portal-pulse absolute -inset-2 rounded-full blur-md transition-opacity",
                      isSelected ? "opacity-100" : "opacity-45 group-hover:opacity-90",
                    )}
                  />

                  {/* 3D Floating Rock Platform */}
                  <div
                    style={{
                      backgroundImage: `linear-gradient(145deg, ${island.accentFrom}, ${island.accentTo})`,
                    }}
                    className={cn(
                      "relative grid h-20 w-24 place-items-center rounded-[28px] border-2 text-white shadow-[0_16px_0_rgba(15,23,42,0.85),0_22px_28px_rgba(0,0,0,0.6)] transition-transform group-hover:-translate-y-1",
                      isSelected ? "border-amber-300 scale-105" : "border-white/30",
                      !unlocked && "grayscale-[0.65] opacity-80",
                    )}
                  >
                    <span className="text-3xl drop-shadow">{island.emblem}</span>
                    {!unlocked ? (
                      <span className="absolute -top-2 -right-2 grid h-7 w-7 place-items-center rounded-full border border-white/25 bg-slate-900 text-amber-300 shadow">
                        <Lock className="h-3.5 w-3.5" />
                      </span>
                    ) : earned === max ? (
                      <span className="absolute -top-2 -right-2 grid h-7 w-7 place-items-center rounded-full border border-amber-200 bg-amber-500 text-slate-950 shadow">
                        <Trophy className="h-3.5 w-3.5" />
                      </span>
                    ) : null}
                  </div>

                  {/* Island Label Plate */}
                  <div
                    className={cn(
                      "mt-5 rounded-xl border px-2.5 py-1 text-center backdrop-blur-md",
                      isSelected
                        ? "border-amber-300/70 bg-slate-900/95 text-amber-200"
                        : "border-white/15 bg-slate-950/85 text-slate-100",
                    )}
                  >
                    <div className="whitespace-nowrap text-xs font-bold">{t(island.nameKey)}</div>
                    <div className="mt-0.5 flex items-center justify-center gap-1 text-[11px] text-amber-300 tabular-nums">
                      <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                      {unlocked
                        ? `${earned}/${max}`
                        : `${island.starsRequired} ${t("ვარსკვლავი")}`}
                    </div>
                  </div>
                </button>
              </div>
            );
          })}
        </div>

        {/* Mobile-First Touch-Friendly 3D Island Cards (shown on mobile & as quick selector below map) */}
        <div className="relative z-10 mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {WORDQUEST_ISLANDS.map((island) => {
            const unlocked = isIslandUnlocked(island, totalStars);
            const isSelected = island.id === selectedIslandId;
            const { earned, max } = starsForIsland(island);

            return (
              <button
                key={island.id}
                type="button"
                onClick={() => onSelectIsland(island)}
                className={cn(
                  "press group relative flex min-h-[96px] items-center gap-3.5 overflow-hidden rounded-2xl border p-3.5 text-start transition-all",
                  isSelected
                    ? "border-amber-400 bg-slate-900/90 shadow-[0_0_24px_rgba(245,158,11,0.22)]"
                    : "border-white/15 bg-slate-900/65 hover:border-amber-400/50",
                )}
              >
                <div
                  style={{
                    backgroundImage: `linear-gradient(135deg, ${island.accentFrom}, ${island.accentTo})`,
                  }}
                  className={cn(
                    "grid h-14 w-14 shrink-0 place-items-center rounded-2xl border border-white/25 text-2xl shadow-[0_6px_0_rgba(15,23,42,0.8)]",
                    !unlocked && "grayscale opacity-75",
                  )}
                >
                  {island.emblem}
                </div>

                <div className="min-w-0 flex-1 text-slate-100">
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate text-sm font-bold">{t(island.nameKey)}</span>
                    {!unlocked ? (
                      <Lock className="h-4 w-4 shrink-0 text-amber-300" />
                    ) : null}
                  </div>
                  <p className="mt-0.5 truncate text-xs text-slate-300">
                    {t(island.difficultyLabelKey)}
                  </p>
                  <div className="mt-1.5 flex items-center justify-between gap-2 text-xs font-semibold text-amber-300 tabular-nums">
                    <span className="inline-flex items-center gap-1">
                      <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                      {unlocked
                        ? `${earned}/${max}`
                        : `${t("საჭიროა")} ${island.starsRequired}`}
                    </span>
                    <span className="text-[11px] text-amber-200/80">
                      +{island.rewardCoins} 🪙
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
