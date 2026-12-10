// WordQuest — 3D Fantasy Adventure Language Learning Game (12 integrated screens, Single Player + Multiplayer).
import { useCallback, useEffect, useState } from "react";
import { ClientOnly, createFileRoute, Link } from "@tanstack/react-router";
import { fallback, zodValidator } from "@tanstack/zod-adapter";
import {
  ArrowLeft,
  Award,
  CheckCircle2,
  Coins,
  Compass,
  Crown,
  Flame,
  Gamepad2,
  Headphones,
  Lock,
  Map as MapIcon,
  Medal,
  Mic,
  Play,
  Puzzle,
  RotateCcw,
  Sparkles,
  Star,
  Swords,
  Trophy,
  User,
  Users,
  Volume2,
  VolumeX,
} from "lucide-react";
import { z } from "zod";
import { Dropdown } from "@/components/lv/Dropdown";
import { LexiFox } from "@/components/lv/wordquest/LexiFox";
import { MultiplayerArena } from "@/components/lv/wordquest/MultiplayerArena";
import { SinglePlayerMission } from "@/components/lv/wordquest/SinglePlayerMission";
import { WordQuest3DAdventure } from "@/components/lv/wordquest/WordQuest3DAdventure";
import { WorldMap } from "@/components/lv/wordquest/WorldMap";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { supabase } from "@/integrations/supabase/client";
import {
  COURSE_LANG_META,
  fallbackExplanationFor,
  getActiveCourse,
  useCourseState,
} from "@/lib/courses";
import { translate, useT } from "@/lib/i18n";
import { useActiveProfile } from "@/lib/profiles";
import { earn } from "@/lib/progress";
import { buildRouteSeoHead } from "@/lib/seo";
import { useSettings } from "@/lib/settings";
import type { Lang } from "@/lib/text";
import { cn } from "@/lib/utils";
import {
  ACHIEVEMENTS,
  computeWordQuestLevel,
  DAILY_MISSIONS,
  getIsland,
  isIslandUnlocked,
  resolveCourseLangPair,
  WORDQUEST_ISLANDS,
  xpForLevel,
  type GameModeId,
  type IslandDefinition,
  type IslandId,
  type MissionDefinition,
} from "@/lib/wordquest";
import {
  fetchWordQuestDashboard,
  saveWordQuestProfile,
  submitWordQuestMission,
  type MissionCompletionResponse,
  type SubmitMissionClientPayload,
  type WordQuestDashboardData,
} from "@/lib/wordquest-client";

export type WordQuestScreen =
  | "home"
  | "explore"
  | "map"
  | "island"
  | "mission_select"
  | "playing"
  | "results"
  | "profile"
  | "achievements"
  | "leaderboard"
  | "multiplayer";

const VALID_SCREENS = new Set<WordQuestScreen>([
  "home",
  "explore",
  "map",
  "island",
  "mission_select",
  "playing",
  "results",
  "profile",
  "achievements",
  "leaderboard",
  "multiplayer",
]);

export const Route = createFileRoute("/games/wordquest")({
  validateSearch: zodValidator(
    z.object({
      screen: fallback(z.string(), "home").default("home"),
      matchId: z.string().optional(),
      invite: z.string().optional(),
    }),
  ),
  head: ({ match }) =>
    buildRouteSeoHead({
      title: translate(match.context.uiLang, "WordQuest — 3D სათავგადასავლო ენის თამაში"),
      description:
        "Interactive 3D fantasy adventure language learning game with Lexi the Fox, 7 floating islands, 6 mini-games, and real-time multiplayer across Georgian, English, and Hebrew.",
      path: "/games/wordquest",
      siteOrigin: match.context.siteOrigin,
    }),
  component: WordQuestRoutePage,
});

const MODE_LABEL_KEY: Record<GameModeId, string> = {
  word_hunt: "სიტყვების ნადირობა",
  listening: "მოსმენის ქვესტი",
  sentence_builder: "წინადადების მშენებელი",
  memory: "3D მეხსიერების ბარათები",
  speaking: "საუბრის ქვესტი",
  boss: "ბოსთან ბრძოლა",
};

const AVATAR_OPTIONS = [
  { id: "fox_scout", emoji: "🦊", labelKey: "მკვლევარი მელა" },
  { id: "owl_sage", emoji: "🦉", labelKey: "ბრძენი ბუ" },
  { id: "dragon_rider", emoji: "🐉", labelKey: "დრაკონის რაინდი" },
  { id: "star_knight", emoji: "🛡️", labelKey: "ვარსკვლავის მცველი" },
] as const;

function modeIcon(mode: GameModeId) {
  switch (mode) {
    case "listening":
      return Headphones;
    case "sentence_builder":
      return Puzzle;
    case "memory":
      return Sparkles;
    case "speaking":
      return Mic;
    case "boss":
      return Swords;
    default:
      return Compass;
  }
}

function WordQuestRoutePage() {
  const { screen, matchId, invite } = Route.useSearch();
  const initialScreen: WordQuestScreen = VALID_SCREENS.has(screen as WordQuestScreen)
    ? (screen as WordQuestScreen)
    : "home";
  return (
    <ClientOnly fallback={<div aria-busy="true" className="mx-auto my-8 h-96 max-w-5xl rounded-3xl luxury-card" />}>
      <WordQuestWorkspace
        initialScreen={initialScreen}
        initialMatchId={matchId ?? null}
        initialInviteCode={invite ?? null}
      />
    </ClientOnly>
  );
}

const SOUND_STORAGE_KEY = "lv.wordquest.sound";

export function WordQuestWorkspace({
  initialScreen = "home",
  initialMatchId = null,
  initialInviteCode = null,
}: {
  initialScreen?: WordQuestScreen;
  initialMatchId?: string | null;
  initialInviteCode?: string | null;
}) {
  const t = useT();
  const activeProfile = useActiveProfile();
  const settings = useSettings();
  useCourseState();

  const activeCourse = getActiveCourse(activeProfile.id);
  const defaultLearningLang: Lang = activeCourse?.learningLang ?? "en";
  const defaultExplanationLang: Lang =
    activeCourse?.explanationLang ??
    fallbackExplanationFor(defaultLearningLang, settings.target);

  const [courseLang, setCourseLang] = useState<Lang>(defaultLearningLang);
  const [explanationLang, setExplanationLang] = useState<Lang>(defaultExplanationLang);

  // Sync if user changes active course from header
  useEffect(() => {
    const pair = resolveCourseLangPair(defaultLearningLang, defaultExplanationLang);
    setCourseLang(pair.learning);
    setExplanationLang(pair.explanation);
  }, [defaultLearningLang, defaultExplanationLang]);

  const [screen, setScreen] = useState<WordQuestScreen>(
    initialMatchId || initialInviteCode ? "multiplayer" : initialScreen,
  );
  const [selectedIslandId, setSelectedIslandId] = useState<IslandId>("welcome_island");
  const [selectedMissionId, setSelectedMissionId] = useState<string>("welcome_hunt");
  const [soundEnabled, setSoundEnabled] = useState<boolean>(() => {
    if (typeof window === "undefined") return true;
    try {
      return window.localStorage.getItem(SOUND_STORAGE_KEY) !== "0";
    } catch {
      return true;
    }
  });
  const toggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem(SOUND_STORAGE_KEY, next ? "1" : "0");
      } catch {
        // Ignore storage errors in restricted contexts
      }
      return next;
    });
  }, []);
  const [dashboard, setDashboard] = useState<WordQuestDashboardData | null>(null);
  const [loadingDash, setLoadingDash] = useState(true);
  const [lastCompletion, setLastCompletion] = useState<MissionCompletionResponse | null>(null);
  const [authUserId, setAuthUserId] = useState<string | null>(null);

  // Profile edit controls
  const [editName, setEditName] = useState("");
  const [editBadge, setEditBadge] = useState("fox_scout");
  const [savingProfile, setSavingProfile] = useState(false);
  const [profileSavedToast, setProfileSavedToast] = useState(false);

  const loadDashboard = useCallback(async () => {
    setLoadingDash(true);
    try {
      const [{ data: sessionData }, dash] = await Promise.all([
        supabase.auth.getSession().catch(() => ({ data: { session: null } })),
        fetchWordQuestDashboard(courseLang),
      ]);
      setAuthUserId(sessionData.session?.user?.id ?? null);
      setDashboard(dash);
      setEditName(dash.profile.displayName);
      setEditBadge(dash.profile.avatarBadge);
      if (dash.profile.selectedIsland) {
        setSelectedIslandId(dash.profile.selectedIsland);
      }
    } finally {
      setLoadingDash(false);
    }
  }, [courseLang]);

  useEffect(() => {
    void loadDashboard();
  }, [loadDashboard]);

  const player = dashboard?.profile;
  const progress = dashboard?.progress ?? [];
  const achievements = dashboard?.achievements ?? [];
  const leaderboard = dashboard?.leaderboard ?? [];
  const totalStars = player?.stars ?? 0;

  const selectedIsland = getIsland(selectedIslandId);
  const selectedMission =
    selectedIsland.missions.find((m) => m.id === selectedMissionId) ?? selectedIsland.missions[0]!;

  const handleSelectIsland = (island: IslandDefinition) => {
    setSelectedIslandId(island.id);
    setSelectedMissionId(island.missions[0]!.id);
    void saveWordQuestProfile({ selectedIsland: island.id });
    setScreen("island");
  };

  const handleOpenMissionPreview = (mission: MissionDefinition) => {
    setSelectedMissionId(mission.id);
    setScreen("mission_select");
  };

  const handleFinishMission = async (payload: SubmitMissionClientPayload) => {
    const res = await submitWordQuestMission(payload);
    // Sync XP cleanly with LinguaVision daily XP ring & intelligence tracker
    if (res.reward.totalXp > 0) {
      earn(activeProfile.id, "wordquest", res.reward.totalXp);
    }
    setLastCompletion(res);
    setDashboard((prev) =>
      prev
        ? {
            ...prev,
            profile: res.profile,
            progress: res.progress,
            achievements: res.achievements,
            persistenceMode: res.persistenceMode,
          }
        : prev,
    );
    setScreen("results");
    void loadDashboard();
  };

  const handleComplete3DMission = useCallback(
    async (payload: SubmitMissionClientPayload) => {
      const res = await submitWordQuestMission(payload);
      if (res.reward.totalXp > 0) {
        earn(activeProfile.id, "wordquest", res.reward.totalXp);
      }
      setLastCompletion(res);
      setDashboard((prev) =>
        prev
          ? {
              ...prev,
              profile: res.profile,
              progress: res.progress,
              achievements: res.achievements,
              persistenceMode: res.persistenceMode,
            }
          : prev,
      );
      void loadDashboard();
      return {
        stars: res.reward.stars,
        totalXp: res.reward.totalXp + res.reward.dailyBonusXp,
        coinsEarned: res.reward.coinsEarned + res.reward.dailyBonusCoins,
      };
    },
    [activeProfile.id, loadDashboard],
  );

  const handleSaveProfile = async () => {
    if (savingProfile || editName.trim().length < 2) return;
    setSavingProfile(true);
    const updated = await saveWordQuestProfile({
      displayName: editName.trim(),
      avatarBadge: editBadge,
    });
    setSavingProfile(false);
    if (updated) {
      setDashboard((prev) => (prev ? { ...prev, profile: updated } : prev));
      setProfileSavedToast(true);
      window.setTimeout(() => setProfileSavedToast(false), 2000);
    }
  };

  const level = player ? computeWordQuestLevel(player.xp) : 1;
  const curLvXp = xpForLevel(level);
  const nextLvXp = xpForLevel(level + 1);
  const levelProgressPct =
    nextLvXp > curLvXp
      ? Math.min(100, Math.round((((player?.xp ?? 0) - curLvXp) / (nextLvXp - curLvXp)) * 100))
      : 0;

  const accuracyPct =
    player && player.totalAnswered > 0
      ? Math.round((player.totalCorrect / player.totalAnswered) * 100)
      : 100;

  const isAuth = Boolean(authUserId);

  return (
    <main className="mx-auto max-w-6xl space-y-6 px-4 py-6 lg:px-8">
      {/* Top Adventure Header + Clear Back to LinguaVision Home */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-3xl border border-border bg-card/85 px-4 py-3.5 shadow-lg backdrop-blur-xl">
        <div className="flex flex-wrap items-center gap-3">
          <Button asChild variant="outline" size="sm" className="min-h-10 gap-1.5 rounded-xl">
            <Link to="/">
              <ArrowLeft className="h-4 w-4" />
              <span>{t("LinguaVision მთავარი")}</span>
            </Link>
          </Button>

          <button
            type="button"
            onClick={() => setScreen("home")}
            className="flex items-center gap-2 text-start"
          >
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-gold text-primary-foreground shadow-glow">
              <Gamepad2 className="h-5 w-5" />
            </span>
            <div>
              <span className="block font-display text-lg font-extrabold leading-none">
                WordQuest
              </span>
              <span className="text-[11px] text-muted-foreground">
                {t("3D სათავგადასავლო ენის სამყარო")}
              </span>
            </div>
          </button>
        </div>

        {/* Live Stats HUD */}
        <div className="flex flex-wrap items-center gap-2 text-xs font-bold tabular-nums">
          <span className="inline-flex items-center gap-1 rounded-xl border border-amber-400/30 bg-amber-500/15 px-2.5 py-1.5 text-amber-300">
            <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
            {player?.stars ?? 0}
          </span>
          <span className="inline-flex items-center gap-1 rounded-xl border border-yellow-500/30 bg-yellow-500/15 px-2.5 py-1.5 text-yellow-300">
            <Coins className="h-3.5 w-3.5" />
            {player?.coins ?? 0}
          </span>
          <span className="inline-flex items-center gap-1 rounded-xl border border-orange-500/30 bg-orange-500/15 px-2.5 py-1.5 text-orange-300">
            <Flame className="h-3.5 w-3.5" />
            {player?.streak ?? 0}
          </span>
          <span className="inline-flex items-center gap-1 rounded-xl border border-primary/35 bg-primary/15 px-2.5 py-1.5 text-primary">
            Lv.{level} · {player?.xp ?? 0} XP
          </span>
          <button
            type="button"
            data-testid="wordquest-sound-toggle"
            onClick={toggleSound}
            aria-label={t("ხმოვანი ეფექტები")}
            aria-pressed={soundEnabled}
            title={soundEnabled ? t("ხმის გამორთვა") : t("ხმის ჩართვა")}
            className={cn(
              "press inline-flex min-h-9 min-w-9 items-center justify-center rounded-xl border px-2 py-1.5 transition-colors",
              soundEnabled
                ? "border-emerald-400/35 bg-emerald-500/15 text-emerald-300 hover:bg-emerald-500/25"
                : "border-border bg-secondary/60 text-muted-foreground hover:text-foreground",
            )}
          >
            {soundEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Sub-navigation bar for primary hubs (hidden during active quiz play) */}
      {screen !== "playing" ? (
        <nav aria-label={t("თამაშის სექციები")} className="flex flex-wrap gap-2">
          {(
            [
              { id: "home", label: "მთავარი", icon: Gamepad2 },
              { id: "explore", label: "3D თავგადასავალი", icon: Compass },
              { id: "map", label: "სამყაროს რუკა", icon: MapIcon },
              { id: "multiplayer", label: "Multiplayer", icon: Users },
              { id: "profile", label: "პროფილი", icon: User },
              { id: "achievements", label: "მიღწევები", icon: Award },
              { id: "leaderboard", label: "ლიდერბორდი", icon: Trophy },
            ] as const
          ).map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => setScreen(id)}
              className={cn(
                "press inline-flex min-h-11 items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-bold transition-all sm:text-sm",
                screen === id
                  ? "border-transparent bg-gold text-primary-foreground shadow-glow"
                  : "border-border bg-card/75 text-muted-foreground hover:border-primary/40 hover:text-foreground",
              )}
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span>{t(label)}</span>
            </button>
          ))}
        </nav>
      ) : null}

      {/* SCREEN 1: GAME HOME */}
      {screen === "home" ? (
        <div data-testid="wordquest-screen-home" className="space-y-6">
          <section className="relative overflow-hidden rounded-3xl border border-amber-400/25 bg-[radial-gradient(ellipse_at_top_right,#1e293b_0%,#0f172a_65%,#090d16_100%)] p-6 text-slate-100 shadow-2xl md:p-8">
            <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-[1.2fr_0.8fr]">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/35 bg-amber-500/15 px-3 py-1 text-xs font-bold text-amber-300">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>WordQuest · 3D Fantasy Adventure</span>
                </div>

                <h1 className="font-display text-3xl font-extrabold tracking-tight md:text-5xl">
                  {t("ისწავლე ენები")} <span className="text-gold">{t("თავგადასავლით")}</span>
                </h1>

                <p className="max-w-xl text-sm leading-relaxed text-slate-300 md:text-base">
                  {t("იმოგზაურე 7 მცურავ კუნძულზე მელა ლექსისთან ერთად, გაიარე 6 სახის მინი-თამაში, დაამარცხე ბოსები და შეეჯიბრე მეგობრებს რეალურ დროში.")}
                </p>

                {/* Separate Learning Language & Explanation Language Pickers (Preserves Interface Lang) */}
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <div className="space-y-1">
                    <span className="block text-[11px] font-semibold text-slate-400">
                      {t("სასწავლო ენა")}
                    </span>
                    <Dropdown
                      value={courseLang}
                      onChange={(v) => {
                        const nextLearn = v as Lang;
                        const pair = resolveCourseLangPair(nextLearn, explanationLang);
                        setCourseLang(pair.learning);
                        setExplanationLang(pair.explanation);
                      }}
                      label={t("სასწავლო ენა")}
                      options={(["en", "he", "ka"] as const).map((l) => ({
                        value: l,
                        label: `${COURSE_LANG_META[l].flag} ${COURSE_LANG_META[l].nativeLabel}`,
                      }))}
                    />
                  </div>

                  <div className="space-y-1">
                    <span className="block text-[11px] font-semibold text-slate-400">
                      {t("განმარტების ენა")}
                    </span>
                    <Dropdown
                      value={explanationLang}
                      onChange={(v) => {
                        const nextExpl = v as Lang;
                        if (nextExpl !== courseLang) setExplanationLang(nextExpl);
                      }}
                      label={t("განმარტების ენა")}
                      options={(["ka", "en", "he"] as const)
                        .filter((l) => l !== courseLang)
                        .map((l) => ({
                          value: l,
                          label: `${COURSE_LANG_META[l].flag} ${COURSE_LANG_META[l].nativeLabel}`,
                        }))}
                    />
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 pt-2">
                  <Button
                    type="button"
                    size="lg"
                    onClick={() => setScreen("explore")}
                    className="min-h-12 gap-2 rounded-2xl bg-gold px-6 text-base font-bold text-primary-foreground shadow-glow"
                  >
                    <Compass className="h-5 w-5" />
                    <span>{t("თამაშის დაწყება 3D-ში")}</span>
                  </Button>

                  <Button
                    type="button"
                    size="lg"
                    variant="outline"
                    onClick={() => setScreen("map")}
                    className="min-h-12 gap-2 rounded-2xl border-amber-400/45 bg-slate-900/70 px-6 text-base font-bold text-amber-200 hover:bg-slate-800"
                  >
                    <MapIcon className="h-5 w-5" />
                    <span>{t("თავგადასავლის რუკა")}</span>
                  </Button>

                  <Button
                    type="button"
                    size="lg"
                    variant="outline"
                    onClick={() => setScreen("multiplayer")}
                    className="min-h-12 gap-2 rounded-2xl border-amber-400/45 bg-slate-900/70 px-6 text-base font-bold text-amber-200 hover:bg-slate-800"
                  >
                    <Users className="h-5 w-5" />
                    <span>{t("მეგობრებთან შეჯიბრი")}</span>
                  </Button>
                </div>
              </div>

              <div className="flex flex-col items-center justify-center rounded-3xl border border-white/10 bg-slate-950/50 p-5">
                <LexiFox
                  mood="victory"
                  size="lg"
                  speech={t("გამარჯობა! მე ლექსი ვარ — ავფრინდეთ პირველ მცურავ კუნძულზე!")}
                />
                <div className="mt-4 w-full space-y-1.5">
                  <div className="flex justify-between text-xs font-semibold text-slate-300 tabular-nums">
                    <span>
                      {t("დონე")} {level}
                    </span>
                    <span>{levelProgressPct}%</span>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-800">
                    <div style={{ width: `${levelProgressPct}%` }} className="h-full rounded-full bg-gold" />
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Daily Missions Strip */}
          <section className="rounded-3xl luxury-card space-y-4 p-5 md:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-display text-xl font-bold">{t("დღის მისიები")}</h2>
              {loadingDash ? (
                <span className="text-xs text-muted-foreground">{t("იტვირთება...")}</span>
              ) : (
                <span className="text-xs font-medium text-muted-foreground">
                  {dashboard?.persistenceMode === "supabase"
                    ? t("Cloud სინქრონიზაცია ჩართულია")
                    : t("სტუმრის რეჟიმი (Single Player შენახვა)")}
                </span>
              )}
            </div>

            <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
              {DAILY_MISSIONS.map((dm) => {
                const currentVal =
                  dm.metric === "missions"
                    ? player?.dailyState.missionsDone ?? 0
                    : dm.metric === "correct"
                      ? player?.dailyState.correctDone ?? 0
                      : player?.dailyState.perfectDone ?? 0;
                const done =
                  Boolean(player?.dailyState.claimedIds.includes(dm.id)) ||
                  currentVal >= dm.target;
                const progressRatio = Math.min(100, Math.round((currentVal / dm.target) * 100));

                return (
                  <div
                    key={dm.id}
                    className={cn(
                      "rounded-2xl border p-4",
                      done ? "border-emerald-500/40 bg-emerald-500/10" : "border-border bg-secondary/40",
                    )}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-sm font-bold">{t(dm.titleKey)}</span>
                      {done ? <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" /> : null}
                    </div>
                    <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-secondary">
                      <div style={{ width: `${progressRatio}%` }} className="h-full rounded-full bg-gold" />
                    </div>
                    <div className="mt-2 flex justify-between text-xs text-muted-foreground tabular-nums">
                      <span>
                        {Math.min(currentVal, dm.target)} / {dm.target}
                      </span>
                      <span className="font-semibold text-amber-400">
                        +{dm.rewardXp} XP · +{dm.rewardCoins} 🪙
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      ) : null}

      {/* SCREEN 1B: REAL-TIME 3D ADVENTURE WORLD */}
      {screen === "explore" ? (
        <WordQuest3DAdventure
          islandId={selectedIslandId}
          learningLang={courseLang}
          explanationLang={explanationLang}
          totalStars={totalStars}
          playerLevel={level}
          playerXp={player?.xp ?? 0}
          soundEnabled={soundEnabled}
          onToggleSound={toggleSound}
          onSelectIslandId={(nextId) => {
            setSelectedIslandId(nextId);
            const isl = getIsland(nextId);
            setSelectedMissionId(isl.missions[0]!.id);
            void saveWordQuestProfile({ selectedIsland: nextId });
          }}
          onCompleteMission={handleComplete3DMission}
          onOpenMissionHub={() => setScreen("island")}
        />
      ) : null}

      {/* SCREEN 2: WORLD MAP */}
      {screen === "map" ? (
        <WorldMap
          totalStars={totalStars}
          selectedIslandId={selectedIslandId}
          progress={progress}
          onSelectIsland={handleSelectIsland}
        />
      ) : null}

      {/* SCREEN 3: ISLAND DETAILS */}
      {screen === "island" ? (
        <div data-testid="wordquest-screen-island" className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Button type="button" variant="ghost" onClick={() => setScreen("map")} className="min-h-11 gap-1.5 rounded-xl">
              <ArrowLeft className="h-4 w-4" />
              <span>{t("სამყაროს რუკაზე დაბრუნება")}</span>
            </Button>
            {isIslandUnlocked(selectedIsland, totalStars) ? (
              <Button
                type="button"
                onClick={() => setScreen("explore")}
                className="min-h-11 gap-2 rounded-xl bg-gold px-4 text-primary-foreground shadow-glow"
              >
                <Compass className="h-4 w-4" />
                <span>{t("კუნძულის 3D შესწავლა")}</span>
              </Button>
            ) : null}
          </div>

          <div
            style={{
              backgroundImage: `linear-gradient(135deg, ${selectedIsland.accentFrom}25, ${selectedIsland.accentTo}18)`,
            }}
            className="rounded-3xl border border-amber-400/25 bg-card p-6 shadow-xl"
          >
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div
                  style={{
                    backgroundImage: `linear-gradient(135deg, ${selectedIsland.accentFrom}, ${selectedIsland.accentTo})`,
                  }}
                  className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl text-3xl shadow-lg"
                >
                  {selectedIsland.emblem}
                </div>
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-primary">
                    {t(selectedIsland.difficultyLabelKey)}
                  </span>
                  <h2 className="font-display text-2xl font-extrabold md:text-3xl">
                    {t(selectedIsland.nameKey)}
                  </h2>
                  <p className="mt-1 max-w-2xl text-sm text-muted-foreground">
                    {t(selectedIsland.loreKey)}
                  </p>
                </div>
              </div>

              <div className="rounded-2xl border border-amber-400/35 bg-amber-500/15 px-4 py-2.5 text-sm font-bold text-amber-300 tabular-nums">
                {isIslandUnlocked(selectedIsland, totalStars) ? (
                  <span>🎁 +{selectedIsland.rewardCoins} 🪙</span>
                ) : (
                  <span className="inline-flex items-center gap-1.5">
                    <Lock className="h-4 w-4" />
                    {t("გასახსნელად საჭიროა")} {selectedIsland.starsRequired} ⭐
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {selectedIsland.missions.map((m) => {
              const Icon = modeIcon(m.mode);
              const rec = progress.find((p) => p.islandId === selectedIsland.id && p.missionId === m.id);
              const stars = rec?.stars ?? 0;
              const unlocked = isIslandUnlocked(selectedIsland, totalStars);

              return (
                <div key={m.id} className="rounded-3xl luxury-card flex flex-col justify-between p-5">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="grid h-11 w-11 place-items-center rounded-2xl bg-primary/15 text-primary">
                        <Icon className="h-5 w-5" />
                      </span>
                      <div className="flex items-center gap-1">
                        {[1, 2, 3].map((s) => (
                          <Star
                            key={s}
                            className={cn(
                              "h-4 w-4",
                              s <= stars ? "fill-amber-400 text-amber-400" : "text-muted-foreground/35",
                            )}
                          />
                        ))}
                      </div>
                    </div>

                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-primary">
                        {t(MODE_LABEL_KEY[m.mode])}
                      </span>
                      <h3 className="mt-0.5 font-display text-lg font-bold">{t(m.titleKey)}</h3>
                      <p className="mt-1 text-xs text-muted-foreground">{t(m.subtitleKey)}</p>
                    </div>
                  </div>

                  <div className="mt-5 space-y-3">
                    <div className="flex justify-between text-xs font-semibold text-muted-foreground tabular-nums">
                      <span>+{m.xpBase} XP</span>
                      <span>+{m.coinsBase} 🪙</span>
                    </div>
                    <Button
                      type="button"
                      disabled={!unlocked}
                      onClick={() => handleOpenMissionPreview(m)}
                      className="min-h-11 w-full gap-2 rounded-xl bg-gold text-primary-foreground shadow-glow"
                    >
                      {unlocked ? (
                        <>
                          <Play className="h-4 w-4" />
                          <span>{t("მისიის არჩევა")}</span>
                        </>
                      ) : (
                        <>
                          <Lock className="h-4 w-4" />
                          <span>{t("კუნძული ჩაკეტილია")}</span>
                        </>
                      )}
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : null}

      {/* SCREEN 4: MISSION SELECTION */}
      {screen === "mission_select" ? (
        <div data-testid="wordquest-screen-mission-select" className="mx-auto max-w-2xl space-y-5">
          <Button type="button" variant="ghost" onClick={() => setScreen("island")} className="min-h-11 gap-1.5 rounded-xl">
            <ArrowLeft className="h-4 w-4" />
            <span>{t("კუნძულის მისიები")}</span>
          </Button>

          <div className="rounded-3xl luxury-card space-y-5 p-6 md:p-8">
            <LexiFox
              mood="walking"
              size="md"
              speech={`${t("მზად ვართ მისიისთვის:")} ${t(selectedMission.titleKey)}!`}
            />

            <div className="space-y-2">
              <span className="inline-block rounded-lg border border-primary/30 bg-primary/10 px-2.5 py-1 text-xs font-bold text-primary">
                {t(MODE_LABEL_KEY[selectedMission.mode])} · {selectedMission.questionCount} {t("ეტაპი")}
              </span>
              <h2 className="font-display text-3xl font-bold">{t(selectedMission.titleKey)}</h2>
              <p className="text-sm text-muted-foreground">{t(selectedMission.subtitleKey)}</p>
            </div>

            <div className="grid grid-cols-2 gap-3 text-sm font-bold tabular-nums">
              <div className="rounded-2xl border border-border bg-secondary/50 p-3.5">
                <span className="block text-xs text-muted-foreground">{t("საბაზისო ჯილდო")}</span>
                <span className="text-lg text-primary">+{selectedMission.xpBase} XP</span>
              </div>
              <div className="rounded-2xl border border-border bg-secondary/50 p-3.5">
                <span className="block text-xs text-muted-foreground">{t("ოქროს მონეტები")}</span>
                <span className="text-lg text-amber-400">+{selectedMission.coinsBase} 🪙</span>
              </div>
            </div>

            <Button
              type="button"
              size="lg"
              onClick={() => setScreen("playing")}
              className="min-h-12 w-full gap-2 rounded-2xl bg-gold text-base font-bold text-primary-foreground shadow-glow"
            >
              <Play className="h-5 w-5" />
              <span>{t("დაწყება")}</span>
            </Button>
          </div>
        </div>
      ) : null}

      {/* SCREEN 5: ACTIVE GAME */}
      {screen === "playing" ? (
        <SinglePlayerMission
          island={selectedIsland}
          mission={selectedMission}
          learningLang={courseLang}
          explanationLang={explanationLang}
          soundEnabled={soundEnabled}
          onToggleSound={toggleSound}
          onBack={() => setScreen("island")}
          onFinish={handleFinishMission}
        />
      ) : null}

      {/* SCREEN 6: MISSION RESULTS (Treasure Chest + Stars + Confetti) */}
      {screen === "results" && lastCompletion ? (
        <div data-testid="wordquest-screen-results" className="relative mx-auto max-w-2xl overflow-hidden rounded-3xl luxury-card p-6 text-center md:p-8">
          {/* Confetti overlay for 2+ stars */}
          {lastCompletion.reward.stars >= 2 ? (
            <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-44 overflow-hidden">
              {Array.from({ length: 18 }).map((_, i) => {
                const colors = ["bg-amber-400", "bg-sky-400", "bg-emerald-400", "bg-rose-400"];
                return (
                  <span
                    key={i}
                    style={{ left: `${(i * 6 + 3) % 96}%`, animationDelay: `${(i % 6) * 0.12}s` }}
                    className={cn(
                      "animate-confetti absolute top-0 h-2.5 w-2.5 rounded-xs",
                      colors[i % colors.length],
                    )}
                  />
                );
              })}
            </div>
          ) : null}

          <div className="flex justify-center">
            <LexiFox
              mood={lastCompletion.reward.stars >= 2 ? "celebration" : "victory"}
              size="lg"
              speech={
                lastCompletion.reward.stars === 3
                  ? t("სრულყოფილი შედეგი! 3 ვარსკვლავი და საგანძური შენია!")
                  : t("მისია დასრულდა! გააგრძელე ახალი კუნძულების გახსნა!")
              }
            />
          </div>

          {/* 3D Stars Row */}
          <div className="mt-4 flex justify-center gap-3">
            {[1, 2, 3].map((s) => (
              <Star
                key={s}
                className={cn(
                  "h-10 w-10 transition-transform",
                  s <= lastCompletion.reward.stars
                    ? "animate-pop fill-amber-400 text-amber-400 drop-shadow-[0_0_12px_rgba(251,191,36,0.6)]"
                    : "text-muted-foreground/30",
                )}
              />
            ))}
          </div>

          <h2 className="mt-3 font-display text-3xl font-extrabold">
            {lastCompletion.reward.accuracyPct}% {t("სიზუსტე")}
          </h2>

          {/* Animated 3D Fantasy Treasure Chest Reward Summary */}
          <div className="mt-5 rounded-2xl border border-amber-400/35 bg-gradient-to-b from-amber-500/15 via-amber-500/10 to-slate-900/60 p-4 shadow-[0_14px_34px_-18px_rgba(245,158,11,0.5)]">
            <div className="mb-3 flex flex-col items-center justify-center gap-2 text-base font-bold text-amber-300">
              <div className="animate-pop relative flex items-center justify-center" aria-hidden="true">
                <span className="absolute h-16 w-24 rounded-full bg-amber-400/25 blur-xl" />
                <svg viewBox="0 0 120 96" className="relative h-20 w-24 drop-shadow-[0_8px_16px_rgba(245,158,11,0.45)]">
                  <defs>
                    <linearGradient id="wqChestWood" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#991b1b" />
                      <stop offset="100%" stopColor="#450a0a" />
                    </linearGradient>
                    <linearGradient id="wqChestGold" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#fde68a" />
                      <stop offset="55%" stopColor="#f59e0b" />
                      <stop offset="100%" stopColor="#b45309" />
                    </linearGradient>
                    <linearGradient id="wqChestLid" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#1e3a8a" />
                      <stop offset="100%" stopColor="#0f172a" />
                    </linearGradient>
                  </defs>
                  {/* Gold coins & glowing crystal gems */}
                  <ellipse cx="60" cy="84" rx="44" ry="7" fill="rgba(15,23,42,0.55)" />
                  <circle cx="24" cy="79" r="5" fill="#fbbf24" stroke="#92400e" strokeWidth="1.2" />
                  <circle cx="96" cy="79" r="5" fill="#fbbf24" stroke="#92400e" strokeWidth="1.2" />
                  <polygon points="15,78 20,70 25,78 20,83" fill="#38bdf8" />
                  <polygon points="100,77 105,69 110,77 105,82" fill="#f43f5e" />
                  {/* Open lid behind glow */}
                  <path d="M24 38 C24 16, 96 16, 96 38 L92 46 L28 46 Z" fill="url(#wqChestLid)" stroke="url(#wqChestGold)" strokeWidth="3.5" />
                  <circle cx="60" cy="28" r="6" fill="#38bdf8" stroke="url(#wqChestGold)" strokeWidth="2.5" />
                  {/* Treasure glow spilling out */}
                  <ellipse cx="60" cy="46" rx="30" ry="7" fill="#fde047" opacity="0.85" />
                  <circle cx="46" cy="43" r="4.5" fill="#fbbf24" />
                  <circle cx="56" cy="41" r="5" fill="#fde047" />
                  <circle cx="66" cy="42" r="4.5" fill="#fbbf24" />
                  <polygon points="72,44 76,36 81,44 76,48" fill="#34d399" />
                  {/* Chest base */}
                  <rect x="26" y="45" width="68" height="34" rx="6" fill="url(#wqChestWood)" stroke="url(#wqChestGold)" strokeWidth="3.5" />
                  <rect x="26" y="54" width="68" height="4" fill="url(#wqChestGold)" opacity="0.7" />
                  {/* Glowing star emblem lock */}
                  <rect x="52" y="48" width="16" height="18" rx="4" fill="url(#wqChestGold)" />
                  <polygon points="60,51 62,56 67,56 63,59 64,64 60,61 56,64 57,59 53,56 58,56" fill="#fef08a" />
                </svg>
              </div>
              <span>{t("საგანძურის სკივრი გაიხსნა!")}</span>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs font-semibold tabular-nums sm:grid-cols-4">
              <div className="rounded-xl bg-card/70 p-2.5">
                <span className="block text-muted-foreground">{t("საბაზისო XP")}</span>
                <span className="text-sm font-bold text-primary">+{lastCompletion.reward.baseXp}</span>
              </div>
              <div className="rounded-xl bg-card/70 p-2.5">
                <span className="block text-muted-foreground">{t("სისწრაფე + კომბო")}</span>
                <span className="text-sm font-bold text-emerald-400">
                  +{lastCompletion.reward.speedBonusXp + lastCompletion.reward.comboBonusXp}
                </span>
              </div>
              <div className="rounded-xl bg-card/70 p-2.5">
                <span className="block text-muted-foreground">{t("ჯამური XP")}</span>
                <span className="text-sm font-bold text-foreground">
                  +{lastCompletion.reward.totalXp + lastCompletion.reward.dailyBonusXp}
                </span>
              </div>
              <div className="rounded-xl bg-card/70 p-2.5">
                <span className="block text-muted-foreground">{t("მონეტები")}</span>
                <span className="text-sm font-bold text-amber-400">
                  +{lastCompletion.reward.coinsEarned + lastCompletion.reward.dailyBonusCoins} 🪙
                </span>
              </div>
            </div>
          </div>

          {lastCompletion.reward.newlyUnlockedAchievements.length > 0 ? (
            <div className="mt-4 rounded-2xl border border-emerald-500/40 bg-emerald-500/10 p-3.5 text-sm">
              <p className="font-bold text-emerald-300">{t("ახალი მიღწევა გაიხსნა!")}</p>
              <div className="mt-1 flex flex-wrap justify-center gap-2">
                {lastCompletion.reward.newlyUnlockedAchievements.map((a) => {
                  const def = ACHIEVEMENTS.find((x) => x.id === a.achievementId);
                  return (
                    <span key={a.achievementId} className="rounded-lg bg-card/80 px-2.5 py-1 text-xs font-semibold">
                      🏅 {def ? t(def.titleKey) : a.achievementId} (+{a.rewardCoins} 🪙)
                    </span>
                  );
                })}
              </div>
            </div>
          ) : null}

          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button type="button" variant="outline" onClick={() => setScreen("playing")} className="min-h-11 gap-2 rounded-xl">
              <RotateCcw className="h-4 w-4" />
              <span>{t("ხელახლა თამაში")}</span>
            </Button>
            <Button type="button" onClick={() => setScreen("island")} className="min-h-11 gap-2 rounded-xl bg-gold px-5 text-primary-foreground shadow-glow">
              <Compass className="h-4 w-4" />
              <span>{t("კუნძულის მისიები")}</span>
            </Button>
            <Button type="button" variant="outline" onClick={() => setScreen("map")} className="min-h-11 rounded-xl">
              {t("სამყაროს რუკა")}
            </Button>
          </div>
        </div>
      ) : null}

      {/* SCREEN 7: PLAYER PROFILE */}
      {screen === "profile" ? (
        <div data-testid="wordquest-screen-profile" className="mx-auto max-w-3xl space-y-5">
          <div className="rounded-3xl luxury-card space-y-5 p-6">
            <div className="flex flex-wrap items-center gap-4">
              <span className="grid h-16 w-16 place-items-center rounded-2xl bg-gold text-3xl shadow-glow">
                {AVATAR_OPTIONS.find((a) => a.id === editBadge)?.emoji ?? "🦊"}
              </span>
              <div>
                <h2 className="font-display text-2xl font-bold">{player?.displayName ?? t("მოგზაური")}</h2>
                <p className="text-xs text-muted-foreground">
                  {t("დონე")} {level} · {player?.xp ?? 0} XP · {accuracyPct}% {t("სიზუსტე")}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 text-center sm:grid-cols-4">
              <div className="rounded-2xl border border-border bg-secondary/45 p-3.5">
                <span className="block text-xs text-muted-foreground">{t("ვარსკვლავები")}</span>
                <span className="font-display text-2xl font-extrabold text-amber-400 tabular-nums">
                  {player?.stars ?? 0}
                </span>
              </div>
              <div className="rounded-2xl border border-border bg-secondary/45 p-3.5">
                <span className="block text-xs text-muted-foreground">{t("მონეტები")}</span>
                <span className="font-display text-2xl font-extrabold text-yellow-400 tabular-nums">
                  {player?.coins ?? 0}
                </span>
              </div>
              <div className="rounded-2xl border border-border bg-secondary/45 p-3.5">
                <span className="block text-xs text-muted-foreground">{t("საუკეთესო კომბო")}</span>
                <span className="font-display text-2xl font-extrabold text-orange-400 tabular-nums">
                  {player?.bestCombo ?? 0}x
                </span>
              </div>
              <div className="rounded-2xl border border-border bg-secondary/45 p-3.5">
                <span className="block text-xs text-muted-foreground">{t("დამარცხებული ბოსი")}</span>
                <span className="font-display text-2xl font-extrabold text-rose-400 tabular-nums">
                  {player?.bossesDefeated ?? 0}
                </span>
              </div>
            </div>

            <div className="space-y-4 border-t border-border pt-4">
              <div className="space-y-1.5">
                <label htmlFor="wq-profile-name" className="text-xs font-semibold text-muted-foreground">
                  {t("მოთამაშის სახელი")}
                </label>
                <Input
                  id="wq-profile-name"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  maxLength={32}
                  className="h-11 rounded-xl"
                />
              </div>

              <div className="space-y-2">
                <span className="block text-xs font-semibold text-muted-foreground">
                  {t("აირჩიე გმირის ემბლემა")}
                </span>
                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                  {AVATAR_OPTIONS.map((av) => (
                    <button
                      key={av.id}
                      type="button"
                      onClick={() => setEditBadge(av.id)}
                      className={cn(
                        "press flex min-h-12 items-center gap-2 rounded-xl border px-3 py-2 text-xs font-bold",
                        editBadge === av.id
                          ? "border-primary bg-primary/15 text-foreground"
                          : "border-border bg-secondary/45 text-muted-foreground",
                      )}
                    >
                      <span className="text-lg">{av.emoji}</span>
                      <span className="truncate">{t(av.labelKey)}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Button
                  type="button"
                  disabled={savingProfile || editName.trim().length < 2}
                  onClick={() => void handleSaveProfile()}
                  className="min-h-11 rounded-xl bg-gold px-5 text-primary-foreground shadow-glow"
                >
                  {savingProfile ? t("ინახება...") : t("პროფილის შენახვა")}
                </Button>
                {profileSavedToast ? (
                  <span className="text-xs font-semibold text-emerald-400">{t("შენახულია!")}</span>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      ) : null}

      {/* SCREEN 8: ACHIEVEMENTS */}
      {screen === "achievements" ? (
        <div data-testid="wordquest-screen-achievements" className="space-y-4">
          <div className="rounded-3xl luxury-card p-5 md:p-6">
            <h2 className="font-display text-2xl font-bold">{t("მიღწევები და მედლები")}</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              {t("გახსენი ჯილდოები მისიების, სერიების და Multiplayer გამარჯვებების შედეგად.")}
            </p>

            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {ACHIEVEMENTS.map((ach) => {
                const unlockedRec = achievements.find((a) => a.achievementId === ach.id);
                return (
                  <div
                    key={ach.id}
                    className={cn(
                      "rounded-2xl border p-4 transition-colors",
                      unlockedRec
                        ? "border-amber-400/45 bg-amber-500/10"
                        : "border-border bg-secondary/40 opacity-75",
                    )}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <Medal
                        className={cn(
                          "h-6 w-6",
                          unlockedRec ? "text-amber-400" : "text-muted-foreground",
                        )}
                      />
                      <span className="text-xs font-bold text-amber-300 tabular-nums">
                        +{ach.rewardCoins} 🪙
                      </span>
                    </div>
                    <h3 className="mt-3 font-display text-lg font-bold">{t(ach.titleKey)}</h3>
                    <p className="mt-1 text-xs text-muted-foreground">{t(ach.descKey)}</p>
                    <div className="mt-3 text-[11px] font-semibold">
                      {unlockedRec ? (
                        <span className="text-emerald-400">{t("გახსნილია")} ✓</span>
                      ) : (
                        <span className="text-muted-foreground">{t("ჩაკეტილია")}</span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      ) : null}

      {/* SCREEN 9: LEADERBOARD */}
      {screen === "leaderboard" ? (
        <div data-testid="wordquest-screen-leaderboard" className="mx-auto max-w-3xl rounded-3xl luxury-card p-5 md:p-6">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="font-display text-2xl font-bold">{t("სამყაროს ლიდერბორდი")}</h2>
              <p className="text-xs text-muted-foreground">{t("საუკეთესო მკვლევარები დაგროვილი XP-ის მიხედვით")}</p>
            </div>
            <Crown className="h-7 w-7 text-amber-400" />
          </div>

          <div className="space-y-2.5">
            {leaderboard.map((row) => (
              <div
                key={`${row.rank}-${row.displayName}`}
                className={cn(
                  "flex items-center justify-between rounded-2xl border p-3.5",
                  row.isSelf
                    ? "border-primary/50 bg-primary/15"
                    : "border-border bg-secondary/45",
                )}
              >
                <div className="flex items-center gap-3">
                  <span className="grid h-8 w-8 place-items-center rounded-xl bg-card text-sm font-black tabular-nums">
                    #{row.rank}
                  </span>
                  <span className="text-xl">
                    {AVATAR_OPTIONS.find((a) => a.id === row.avatarBadge)?.emoji ?? "🦊"}
                  </span>
                  <div>
                    <div className="font-bold">
                      {row.displayName}{" "}
                      {row.isSelf ? (
                        <span className="ms-1 text-xs font-semibold text-primary">({t("შენ")})</span>
                      ) : null}
                    </div>
                    <div className="text-xs text-muted-foreground tabular-nums">
                      Lv.{row.level} · ⭐ {row.stars} · 🔥 {row.streak}
                    </div>
                  </div>
                </div>
                <div className="font-display text-lg font-extrabold text-amber-300 tabular-nums">
                  {row.xp} XP
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : null}

      {/* SCREENS 10, 11, 12: MULTIPLAYER LOBBY, MATCH, RESULTS */}
      {screen === "multiplayer" ? (
        <MultiplayerArena
          isAuthenticated={isAuth}
          currentUserId={authUserId}
          displayName={player?.displayName ?? t("მოგზაური")}
          defaultLearningLang={courseLang}
          defaultExplanationLang={explanationLang}
          soundEnabled={soundEnabled}
          recentMatches={dashboard?.recentMatches ?? []}
          initialMatchId={initialMatchId}
          initialInviteCode={initialInviteCode}
          onRefreshDashboard={loadDashboard}
          onBackHome={() => setScreen("home")}
        />
      ) : null}
    </main>
  );
}
