// AAA Fantasy Archipelago World Map showcasing all 7 distinct floating biomes,
// celestial starlight sky trails, sculpted island pedestals, lock/unlock badges, and Lexi.
import { Compass, Lock, Sparkles, Star, Trophy } from "lucide-react";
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

const BIOME_SKY_BACKDROP: Record<IslandId, string> = {
  welcome_island: "linear-gradient(180deg, #38bdf8 0%, #0284c7 48%, #15803d 100%)",
  forest_of_words: "linear-gradient(180deg, #065f46 0%, #047857 52%, #115e59 100%)",
  crystal_mountain: "linear-gradient(180deg, #1e1b4b 0%, #4338ca 52%, #0284c7 100%)",
  ocean_of_listening: "linear-gradient(180deg, #0ea5e9 0%, #0369a1 52%, #0f766e 100%)",
  sentence_castle: "linear-gradient(180deg, #3b0764 0%, #6d28d9 52%, #312e81 100%)",
  dragons_challenge: "linear-gradient(180deg, #450a0a 0%, #991b1b 52%, #ea580c 100%)",
  legendary_island: "linear-gradient(180deg, #1e1b4b 0%, #b45309 55%, #f59e0b 100%)",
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
      <div
        data-testid="wordquest-world-map"
        className="wq-perspective relative overflow-hidden rounded-3xl border border-amber-400/35 bg-[radial-gradient(ellipse_at_top,#1e3a8a_0%,#0f172a_55%,#090d16_100%)] p-4 shadow-2xl md:p-6"
      >
        {/* Atmospheric celestial horizon glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_22%,rgba(245,158,11,0.18),transparent_42%),radial-gradient(circle_at_82%_18%,rgba(56,189,248,0.22),transparent_44%),radial-gradient(circle_at_55%_82%,rgba(168,85,247,0.16),transparent_46%)]"
        />

        {/* Top Adventure Compass Header */}
        <div className="relative z-10 mb-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-amber-400/25 bg-slate-950/75 px-4 py-3 backdrop-blur-md">
          <div className="flex items-center gap-3 text-slate-100">
            <span className="grid h-10 w-10 place-items-center rounded-xl border border-amber-400/40 bg-amber-500/15 text-amber-300">
              <Compass className="h-5 w-5" />
            </span>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-amber-300/90">
                {t("მცურავი კუნძულების არქიპელაგი")}
              </p>
              <p className="font-display text-base font-extrabold">{t(selectedIsland.nameKey)}</p>
            </div>
          </div>
          <div className="flex items-center gap-3 text-sm font-bold text-amber-300 tabular-nums">
            <span className="inline-flex items-center gap-1.5 rounded-xl border border-amber-400/35 bg-amber-500/15 px-3 py-1.5 shadow">
              <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
              {totalStars} / 27
            </span>
          </div>
        </div>

        {/* Interactive Spatial Sky Map (Desktop & Landscape Tablet) */}
        <div className="relative hidden h-[490px] w-full overflow-hidden rounded-2xl border border-white/15 bg-slate-950/50 md:block">
          {/* Glowing Golden-Cyan Portal Skyways */}
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full"
          >
            <defs>
              <linearGradient id="wq-portal-line" x1="0%" y1="100%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.9" />
                <stop offset="50%" stopColor="#38bdf8" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#fde047" stopOpacity="0.95" />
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
                  strokeWidth={unlocked ? "0.75" : "0.45"}
                  strokeDasharray={unlocked ? "2.4 1.1" : "1.5 1.8"}
                  className={unlocked ? "lv-light-stream" : undefined}
                />
              );
            })}
          </svg>

          {/* Parallax Sky Clouds */}
          <div aria-hidden="true" className="pointer-events-none absolute left-10 top-12 h-14 w-40 rounded-full bg-white/10 blur-md" />
          <div aria-hidden="true" className="pointer-events-none absolute right-14 bottom-16 h-16 w-48 rounded-full bg-sky-300/10 blur-lg" />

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
                      "wq-portal-pulse absolute -inset-2.5 rounded-full blur-md transition-opacity",
                      isSelected ? "opacity-100" : "opacity-45 group-hover:opacity-90",
                    )}
                  />

                  {/* Sculpted Floating Rock Island Pedestal */}
                  <div className="relative flex flex-col items-center transition-transform group-hover:-translate-y-1">
                    <div
                      style={{
                        backgroundImage: BIOME_SKY_BACKDROP[island.id],
                      }}
                      className={cn(
                        "relative grid h-20 w-28 place-items-center rounded-[26px] border-2 text-white shadow-[0_14px_0_rgba(15,23,42,0.88),0_22px_28px_rgba(0,0,0,0.6)]",
                        isSelected ? "border-amber-300 scale-105" : "border-white/35",
                        !unlocked && "grayscale-[0.65] opacity-80",
                      )}
                    >
                      <span className="text-3xl drop-shadow-[0_4px_8px_rgba(0,0,0,0.6)]">
                        {island.emblem}
                      </span>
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
                    {/* Hanging rocky island keel triangle */}
                    <span
                      aria-hidden="true"
                      className="-mt-1 h-4 w-14 [clip-path:polygon(0_0,100%_0,50%_100%)] bg-slate-700/90"
                    />
                  </div>

                  {/* Ornate Nameplate */}
                  <div
                    className={cn(
                      "mt-2 rounded-xl border px-3 py-1 text-center backdrop-blur-md",
                      isSelected
                        ? "border-amber-300/75 bg-slate-900/95 text-amber-200"
                        : "border-white/20 bg-slate-950/90 text-slate-100",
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

        {/* 7 Biome Showcase Cards (Mobile + Desktop Quick Selector) */}
        <div className="relative z-10 mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {WORDQUEST_ISLANDS.map((island) => {
            const unlocked = isIslandUnlocked(island, totalStars);
            const isSelected = island.id === selectedIslandId;
            const { earned, max } = starsForIsland(island);
            const pct = max > 0 ? Math.round((earned / max) * 100) : 0;

            return (
              <button
                key={island.id}
                type="button"
                onClick={() => onSelectIsland(island)}
                className={cn(
                  "press group relative flex min-h-[106px] flex-col justify-between overflow-hidden rounded-2xl border p-3.5 text-start transition-all",
                  isSelected
                    ? "border-amber-400 bg-slate-900/95 shadow-[0_0_24px_rgba(245,158,11,0.28)]"
                    : "border-white/15 bg-slate-900/75 hover:border-amber-400/55",
                )}
              >
                <div className="flex items-center gap-3">
                  <div
                    style={{
                      backgroundImage: BIOME_SKY_BACKDROP[island.id],
                    }}
                    className={cn(
                      "grid h-14 w-14 shrink-0 place-items-center rounded-2xl border border-white/30 text-2xl shadow-[0_6px_0_rgba(15,23,42,0.85)]",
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
                      ) : isSelected ? (
                        <Sparkles className="h-4 w-4 shrink-0 text-amber-300" />
                      ) : null}
                    </div>
                    <p className="mt-0.5 truncate text-xs text-slate-300">
                      {t(island.difficultyLabelKey)}
                    </p>
                  </div>
                </div>

                <div className="mt-3 space-y-1.5">
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                    <div
                      style={{ width: `${pct}%` }}
                      className="h-full rounded-full bg-gradient-to-r from-amber-400 to-yellow-300"
                    />
                  </div>
                  <div className="flex items-center justify-between gap-2 text-xs font-semibold text-amber-300 tabular-nums">
                    <span className="inline-flex items-center gap-1">
                      <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                      {unlocked
                        ? `${earned}/${max}`
                        : `${t("საჭიროა")} ${island.starsRequired}`}
                    </span>
                    <span className="text-[11px] text-amber-200/85">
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
