// Real-Time AAA 3D Adventure Viewport for WordQuest (Three.js WebGL + Detailed Lexi 3D Hero +
// 7 Signature Biomes + Adaptive GPU Quality + Fantasy Portrait HUD + Embedded Language Quests).
import { useCallback, useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { KTX2Loader } from "three/examples/jsm/loaders/KTX2Loader.js";
import { MeshoptDecoder } from "three/examples/jsm/libs/meshopt_decoder.module.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import {
  ArrowUp,
  Backpack,
  Compass,
  Coins,
  Flame,
  Gem,
  Heart,
  KeyRound,
  Lock,
  MapPin,
  RotateCcw,
  SlidersHorizontal,
  Sparkles,
  Star,
  Swords,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useT, useUiLang } from "@/lib/i18n";
import type { Lang } from "@/lib/text";
import { cn } from "@/lib/utils";
import { sayWord } from "@/lib/voice";
import {
  getIsland,
  getMission,
  isIslandUnlocked,
  playWordQuestTone,
  WORDQUEST_ISLANDS,
  type IslandDefinition,
  type IslandId,
  type MissionDefinition,
} from "@/lib/wordquest";
import type { SubmitMissionClientPayload } from "@/lib/wordquest-client";
import {
  resolveQualityProfile,
  type QualityTier,
} from "@/lib/wordquest3d/materials";
import {
  animateLexiFox3D,
  buildIslandWorld3D,
  createDisposableRegistry,
  createLexiFox3D,
} from "@/lib/wordquest3d/meshes";
import {
  loadPersistedWorldState,
  savePersistedWorldState,
  WordQuestSimulation,
  type NearbyInteractable,
} from "@/lib/wordquest3d/physics";
import type { ChestSpec, GateSpec, NpcSpec } from "@/lib/wordquest3d/worldData";
import { SinglePlayerMission } from "./SinglePlayerMission";

type ActiveOverlay =
  | { kind: "npc_dialogue"; npc: NpcSpec; mission: MissionDefinition }
  | { kind: "mission"; mission: MissionDefinition; sourceChestId?: string; sourceGateId?: string; isBossBattle?: boolean }
  | {
      kind: "victory_reward";
      stars: number;
      xpEarned: number;
      coinsEarned: number;
      crystalsEarned: number;
      headlineKey: string;
    }
  | null;

interface HudSnapshot {
  hearts: number;
  maxHearts: number;
  coins: number;
  crystals: number;
  keys: number;
  animState: string;
  bossNameKey: string | null;
  bossHp: number;
  bossMaxHp: number;
  bossDefeated: boolean;
  nearby: NearbyInteractable | null;
}

interface WordQuest3DAdventureProps {
  islandId: IslandId;
  learningLang: Lang;
  explanationLang: Lang;
  totalStars: number;
  playerLevel: number;
  playerXp: number;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onSelectIslandId: (islandId: IslandId) => void;
  onCompleteMission: (
    payload: SubmitMissionClientPayload,
  ) => Promise<{ stars: number; totalXp?: number; coinsEarned?: number } | void>;
  onOpenMissionHub?: () => void;
}

const QUALITY_STORAGE_KEY = "lv.wordquest.3dquality";

function loadQualityPref(): QualityTier {
  if (typeof window === "undefined") return "auto";
  try {
    const raw = window.localStorage.getItem(QUALITY_STORAGE_KEY);
    if (raw === "high" || raw === "eco" || raw === "auto") return raw;
  } catch {
    // Ignore storage issues
  }
  return "auto";
}

function detectSoftwareWebGL(gl: WebGLRenderingContext | WebGL2RenderingContext): boolean {
  try {
    const ext = gl.getExtension("WEBGL_debug_renderer_info");
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const rendererName = String(gl.getParameter(param) ?? "");
    return /SwiftShader|llvmpipe|softpipe|Software|WARP|Basic Render/i.test(rendererName);
  } catch {
    return false;
  }
}

function detectReducedMotion(): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function localeForLang(lang: Lang): string {
  if (lang === "he") return "he-IL";
  if (lang === "en") return "en-US";
  return "ka-GE";
}

function LexiPortraitMedallion() {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className="h-full w-full">
      <defs>
        <radialGradient id="wqHeroBg" cx="50%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="100%" stopColor="#1e3a8a" />
        </radialGradient>
      </defs>
      <circle cx="32" cy="32" r="30" fill="url(#wqHeroBg)" />
      {/* Scarf & shoulders */}
      <path d="M12 58 C16 44, 48 44, 52 58 Z" fill="#dc2626" />
      <circle cx="32" cy="54" r="4" fill="#38bdf8" stroke="#fbbf24" strokeWidth="1.5" />
      {/* Fox ears */}
      <polygon points="14,26 17,9 28,19" fill="#ea580c" stroke="#431407" strokeWidth="1.5" />
      <polygon points="17,22 19,13 25,19" fill="#fed7aa" />
      <polygon points="50,26 47,9 36,19" fill="#ea580c" stroke="#431407" strokeWidth="1.5" />
      <polygon points="47,22 45,13 39,19" fill="#fed7aa" />
      {/* Head & cream cheeks */}
      <ellipse cx="32" cy="31" rx="16" ry="14" fill="#f97316" />
      <path d="M16 32 C20 43, 44 43, 48 32 C42 36, 22 36, 16 32 Z" fill="#fff7ed" />
      {/* Large expressive eyes */}
      <ellipse cx="25" cy="29" rx="3.8" ry="4.4" fill="#0f172a" />
      <circle cx="24" cy="27.5" r="1.4" fill="#ffffff" />
      <ellipse cx="39" cy="29" rx="3.8" ry="4.4" fill="#0f172a" />
      <circle cx="38" cy="27.5" r="1.4" fill="#ffffff" />
      {/* Cute nose & smile */}
      <ellipse cx="32" cy="35" rx="2.8" ry="2" fill="#0f172a" />
      <path d="M28 38 Q32 42 36 38" fill="none" stroke="#431407" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function FantasyTreasureChestSvg() {
  return (
    <svg viewBox="0 0 140 108" aria-hidden="true" className="h-24 w-32 drop-shadow-[0_10px_24px_rgba(245,158,11,0.5)]">
      <defs>
        <linearGradient id="wq3dChestWood" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#6b21a8" />
          <stop offset="100%" stopColor="#3b0764" />
        </linearGradient>
        <linearGradient id="wq3dChestGold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fef08a" />
          <stop offset="55%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#b45309" />
        </linearGradient>
      </defs>
      <ellipse cx="70" cy="96" rx="52" ry="8" fill="rgba(15,23,42,0.6)" />
      {/* Floating surrounding coins & crystals */}
      <circle cx="24" cy="86" r="6" fill="#fbbf24" stroke="#92400e" strokeWidth="1.5" />
      <circle cx="116" cy="85" r="6" fill="#fbbf24" stroke="#92400e" strokeWidth="1.5" />
      <polygon points="14,68 20,56 26,68 20,76" fill="#a855f7" stroke="#f3e8ff" strokeWidth="1" />
      <polygon points="116,64 122,52 128,64 122,72" fill="#38bdf8" stroke="#e0f2fe" strokeWidth="1" />
      {/* Open domed lid */}
      <path d="M28 42 C28 14, 112 14, 112 42 L106 50 L34 50 Z" fill="url(#wq3dChestWood)" stroke="url(#wq3dChestGold)" strokeWidth="4" />
      <circle cx="70" cy="28" r="7" fill="#38bdf8" stroke="url(#wq3dChestGold)" strokeWidth="2.5" />
      {/* Radiant coin mound spilling out */}
      <ellipse cx="70" cy="50" rx="35" ry="9" fill="#fde047" />
      <circle cx="52" cy="46" r="5" fill="#fbbf24" />
      <circle cx="64" cy="43" r="5.5" fill="#fef08a" />
      <circle cx="77" cy="44" r="5" fill="#fbbf24" />
      <polygon points="84,48 90,37 96,48 90,54" fill="#c084fc" />
      {/* Chest lower body */}
      <rect x="30" y="49" width="80" height="40" rx="7" fill="url(#wq3dChestWood)" stroke="url(#wq3dChestGold)" strokeWidth="4" />
      <rect x="30" y="60" width="80" height="5" fill="url(#wq3dChestGold)" opacity="0.75" />
      <rect x="61" y="53" width="18" height="20" rx="4" fill="url(#wq3dChestGold)" />
      <polygon points="70,56 72,61 77,61 73,64 74,69 70,66 66,69 67,64 63,61 68,61" fill="#fef08a" />
    </svg>
  );
}

export function WordQuest3DAdventure({
  islandId,
  learningLang,
  explanationLang,
  totalStars,
  playerLevel,
  playerXp,
  soundEnabled,
  onToggleSound,
  onSelectIslandId,
  onCompleteMission,
  onOpenMissionHub,
}: WordQuest3DAdventureProps) {
  const t = useT();
  const { lang: uiLang } = useUiLang();
  const islandDef = getIsland(islandId);

  const mountRef = useRef<HTMLDivElement>(null);
  const simRef = useRef<WordQuestSimulation | null>(null);
  const worldRefsRef = useRef<ReturnType<typeof buildIslandWorld3D> | null>(null);
  const soundRef = useRef(soundEnabled);
  soundRef.current = soundEnabled;

  const [qualityTier, setQualityTier] = useState<QualityTier>(loadQualityPref);
  const [webglFailed, setWebglFailed] = useState(false);
  const [sceneReady, setSceneReady] = useState(false);
  const [islandDrawerOpen, setIslandDrawerOpen] = useState(false);
  const [overlay, setOverlay] = useState<ActiveOverlay>(null);
  const [worldBanner, setWorldBanner] = useState<string | null>(null);
  const pausedRef = useRef(false);
  pausedRef.current = overlay !== null || islandDrawerOpen;

  const [hud, setHud] = useState<HudSnapshot>(() => ({
    hearts: 3,
    maxHearts: 3,
    coins: 0,
    crystals: 0,
    keys: 0,
    animState: "idle",
    bossNameKey: null,
    bossHp: 0,
    bossMaxHp: 0,
    bossDefeated: false,
    nearby: null,
  }));

  const keysRef = useRef<Record<string, boolean>>({});
  const joystickVecRef = useRef<{ x: number; z: number }>({ x: 0, z: 0 });
  const jumpQueuedRef = useRef(false);
  const strikeQueuedRef = useRef(false);
  const camYawRef = useRef(0);
  const camPitchRef = useRef(0.42);
  const camDistRef = useRef(9.5);

  const [joyKnob, setJoyKnob] = useState<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });
  const joyPointerIdRef = useRef<number | null>(null);
  const joyOriginRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

  const cycleQualityTier = () => {
    setQualityTier((prev) => {
      const next: QualityTier = prev === "auto" ? "high" : prev === "high" ? "eco" : "auto";
      try {
        window.localStorage.setItem(QUALITY_STORAGE_KEY, next);
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  const showBanner = useCallback((msg: string) => {
    setWorldBanner(msg);
    window.setTimeout(() => {
      setWorldBanner((curr) => (curr === msg ? null : curr));
    }, 3200);
  }, []);

  const persistCurrentWorld = useCallback(() => {
    if (!simRef.current) return;
    savePersistedWorldState(islandId, simRef.current.toPersistedState());
  }, [islandId]);

  const triggerInteract = useCallback(() => {
    const sim = simRef.current;
    if (!sim || pausedRef.current) return;
    const nearby = sim.getNearbyInteractable();
    if (!nearby) {
      sim.triggerInteraction();
      return;
    }

    sim.triggerInteraction();
    playWordQuestTone("flip", soundRef.current);

    if (nearby.kind === "npc") {
      const { mission } = getMission(nearby.npc.missionId);
      setOverlay({ kind: "npc_dialogue", npc: nearby.npc, mission });
      return;
    }

    if (nearby.kind === "chest") {
      const chest: ChestSpec = nearby.chest;
      if (chest.requiresChallenge && chest.missionId) {
        const { mission } = getMission(chest.missionId);
        setOverlay({ kind: "mission", mission, sourceChestId: chest.id });
        return;
      }
      if (sim.openChest(chest.id)) {
        sim.coinsCollected += chest.rewardCoins;
        sim.triggerVictory();
        worldRefsRef.current?.particles.spawnBurst(chest.x, sim.player.y + 1.2, chest.z, 24);
        playWordQuestTone("win", soundRef.current);
        persistCurrentWorld();
        setOverlay({
          kind: "victory_reward",
          stars: 3,
          xpEarned: 35,
          coinsEarned: chest.rewardCoins,
          crystalsEarned: 1,
          headlineKey: "საგანძურის სკივრი გაიხსნა!",
        });
      }
      return;
    }

    if (nearby.kind === "gate") {
      const gate: GateSpec = nearby.gate;
      if (gate.unlockType === "key") {
        if (sim.keysOwned > 0) {
          sim.keysOwned -= 1;
          sim.unlockGate(gate.id);
          sim.triggerVictory();
          worldRefsRef.current?.particles.spawnBurst(gate.x, sim.player.y + 1.6, gate.z, 24);
          playWordQuestTone("win", soundRef.current);
          persistCurrentWorld();
          showBanner(t("კარიბჭე გასაღებით გაიხსნა!"));
        } else {
          showBanner(t("საჭიროა ოქროს გასაღები — მოძებნე გამოქვაბულში ან ბილიკზე!"));
        }
        return;
      }
      if (gate.missionId) {
        const { mission } = getMission(gate.missionId);
        setOverlay({ kind: "mission", mission, sourceGateId: gate.id });
      }
      return;
    }

    if (nearby.kind === "boss") {
      const { mission } = getMission(nearby.boss.missionId);
      setOverlay({ kind: "mission", mission, isBossBattle: true });
      return;
    }

    if (nearby.kind === "portal") {
      const targetDef: IslandDefinition = getIsland(nearby.targetIslandId);
      if (isIslandUnlocked(targetDef, totalStars) || targetDef.id === "welcome_island") {
        playWordQuestTone("win", soundRef.current);
        onSelectIslandId(targetDef.id);
      } else {
        showBanner(`${t("გასახსნელად საჭიროა")} ${targetDef.starsRequired} ⭐ (${t(targetDef.nameKey)})`);
      }
    }
  }, [onSelectIslandId, persistCurrentWorld, showBanner, t, totalStars]);

  // Keyboard Listeners (Desktop: WASD + Arrows + Space + E + F + Q/R + Shift)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      keysRef.current[e.code] = true;

      if (pausedRef.current) {
        if (e.code === "Escape") setOverlay(null);
        return;
      }

      if (e.code === "Space") {
        e.preventDefault();
        jumpQueuedRef.current = true;
      } else if (e.code === "KeyE") {
        e.preventDefault();
        triggerInteract();
      } else if (e.code === "KeyF") {
        e.preventDefault();
        strikeQueuedRef.current = true;
      }
    };

    const onKeyUp = (e: KeyboardEvent) => {
      keysRef.current[e.code] = false;
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
    };
  }, [triggerInteract]);

  // Main Three.js WebGL Mount & 60fps Loop
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    setSceneReady(false);
    setOverlay(null);
    setIslandDrawerOpen(false);
    keysRef.current = {};

    const persisted = loadPersistedWorldState(islandId);
    const sim = new WordQuestSimulation(islandId, persisted);
    simRef.current = sim;

    setHud({
      hearts: sim.player.hearts,
      maxHearts: sim.player.maxHearts,
      coins: sim.coinsCollected,
      crystals: sim.crystalsCollected,
      keys: sim.keysOwned,
      animState: sim.player.animState,
      bossNameKey: sim.boss ? sim.boss.spec.nameKey : null,
      bossHp: sim.boss ? sim.boss.hp : 0,
      bossMaxHp: sim.boss ? sim.boss.maxHp : 0,
      bossDefeated: sim.boss ? sim.boss.defeated : false,
      nearby: sim.getNearbyInteractable(),
    });

    let renderer: THREE.WebGLRenderer;
    try {
      const probeCanvas = document.createElement("canvas");
      const probeCtx = probeCanvas.getContext("webgl2") ?? probeCanvas.getContext("webgl");
      if (!probeCtx) {
        setWebglFailed(true);
        return;
      }
      const isSoftwareGl = detectSoftwareWebGL(probeCtx);
      probeCtx.getExtension("WEBGL_lose_context")?.loseContext();

      const compact = typeof window !== "undefined" && window.innerWidth < 640;

      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: compact ? "default" : "high-performance",
      });
      const quality = resolveQualityProfile(
        qualityTier,
        isSoftwareGl,
        compact,
        renderer.capabilities.getMaxAnisotropy(),
      );

      renderer.setPixelRatio(quality.dpr);
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.16;
      renderer.shadowMap.enabled = quality.shadowsEnabled;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;

      const width = Math.max(1, container.clientWidth);
      const height = Math.max(1, container.clientHeight);
      renderer.setSize(width, height, false);
      renderer.domElement.style.width = "100%";
      renderer.domElement.style.height = "100%";
      renderer.domElement.style.display = "block";
      renderer.domElement.style.touchAction = "none";
      container.innerHTML = "";
      container.appendChild(renderer.domElement);

      const reg = createDisposableRegistry();
      const scene = new THREE.Scene();
      // Cinematic atmosphere: a real gradient sky dome, solar halo and distance haze.
      // This replaces the flat/empty background without touching gameplay geometry.
      scene.background = new THREE.Color("#0b1726");
      scene.fog = new THREE.FogExp2("#9bb4bf", 0.0042);
      const skyUniforms = {
        uTop: { value: new THREE.Color("#102b49") },
        uHorizon: { value: new THREE.Color("#e8a879") },
        uSun: { value: new THREE.Vector3(-0.42, 0.38, -0.82).normalize() },
        uTime: { value: 0 },
      };
      const sky = new THREE.Mesh(
        new THREE.SphereGeometry(190, 32, 20),
        new THREE.ShaderMaterial({
          uniforms: skyUniforms,
          side: THREE.BackSide,
          depthWrite: false,
          vertexShader: `varying vec3 vWorldDirection;
            void main() {
              vec4 worldPosition = modelMatrix * vec4(position, 1.0);
              vWorldDirection = normalize(worldPosition.xyz - cameraPosition);
              gl_Position = projectionMatrix * viewMatrix * worldPosition;
            }`,
          fragmentShader: `uniform vec3 uTop;
            uniform vec3 uHorizon;
            uniform vec3 uSun;
            uniform float uTime;
            varying vec3 vWorldDirection;
            void main() {
              vec3 dir = normalize(vWorldDirection);
              float h = smoothstep(-0.18, 0.72, dir.y);
              vec3 skyColor = mix(uHorizon, uTop, h);
              float sunDisc = pow(max(dot(dir, normalize(uSun)), 0.0), 420.0);
              float halo = pow(max(dot(dir, normalize(uSun)), 0.0), 12.0);
              skyColor += vec3(1.0, 0.62, 0.34) * sunDisc * 2.2;
              skyColor += vec3(1.0, 0.48, 0.25) * halo * 0.34;
              float dusk = smoothstep(0.0, -0.35, dir.y);
              skyColor += vec3(0.16, 0.20, 0.28) * dusk * 0.18;
              gl_FragColor = vec4(skyColor, 1.0);
              #include <tonemapping_fragment>
              #include <colorspace_fragment>
            }`,
        }),
      );
      sky.name = "WordQuestCinematicSky";
      scene.add(sky);
      const camera = new THREE.PerspectiveCamera(48, width / height, 0.15, 240);

      // PMREM studio environment reflections
      const pmrem = new THREE.PMREMGenerator(renderer);
      const roomEnv = new RoomEnvironment();
      const envRT = pmrem.fromScene(roomEnv, 0.04);
      scene.environment = envRT.texture;
      scene.environmentIntensity = 0.38;
      roomEnv.dispose();
      pmrem.dispose();

      // Lighting Rig: Hemisphere + Warm Shadow-Casting Sun + Cool Rim Light
      const bp = sim.blueprint;
      const hemi = new THREE.HemisphereLight(bp.palette.hemiSky, bp.palette.hemiGround, 0.92);
      scene.add(hemi);

      const sun = new THREE.DirectionalLight(bp.palette.sunColor, 1.72);
      sun.position.set(22, 34, 16);
      if (quality.shadowsEnabled) {
        sun.castShadow = true;
        sun.shadow.mapSize.set(quality.shadowMapSize, quality.shadowMapSize);
        sun.shadow.camera.near = 2;
        sun.shadow.camera.far = 88;
        sun.shadow.camera.left = -22;
        sun.shadow.camera.right = 22;
        sun.shadow.camera.top = 22;
        sun.shadow.camera.bottom = -22;
        sun.shadow.bias = -0.0004;
        sun.shadow.normalBias = 0.025;
        sun.shadow.radius = 2.4;
      }
      scene.add(sun);
      scene.add(sun.target);

      const rim = new THREE.DirectionalLight("#93c5fd", 0.58);
      rim.position.set(-22, 14, -24);
      scene.add(rim);

      // Build AAA 3D Floating Island World + Articulated Lexi the Fox
      const worldRefs = buildIslandWorld3D(scene, bp, reg, quality);
      worldRefsRef.current = worldRefs;
      const lexiRig = createLexiFox3D(reg, quality);
      scene.add(lexiRig.root);

      // Smooth Mouse/Touch Camera Orbit directly on WebGL canvas
      let camDragPointerId: number | null = null;
      let camLastX = 0;
      let camLastY = 0;

      const onCanvasPointerDown = (e: PointerEvent) => {
        if (camDragPointerId !== null) return;
        camDragPointerId = e.pointerId;
        camLastX = e.clientX;
        camLastY = e.clientY;
        try {
          renderer.domElement.setPointerCapture(e.pointerId);
        } catch {
          // Ignore synthetic events in tests
        }
      };

      const onCanvasPointerMove = (e: PointerEvent) => {
        if (camDragPointerId !== e.pointerId) return;
        const dx = e.clientX - camLastX;
        const dy = e.clientY - camLastY;
        camLastX = e.clientX;
        camLastY = e.clientY;
        camYawRef.current -= dx * 0.0068;
        camPitchRef.current = THREE.MathUtils.clamp(camPitchRef.current + dy * 0.005, 0.14, 1.05);
      };

      const onCanvasPointerUp = (e: PointerEvent) => {
        if (camDragPointerId === e.pointerId) {
          camDragPointerId = null;
        }
      };

      const onWheel = (e: WheelEvent) => {
        e.preventDefault();
        camDistRef.current = THREE.MathUtils.clamp(camDistRef.current + e.deltaY * 0.008, 6.2, 16.5);
      };

      renderer.domElement.addEventListener("pointerdown", onCanvasPointerDown);
      renderer.domElement.addEventListener("pointermove", onCanvasPointerMove);
      renderer.domElement.addEventListener("pointerup", onCanvasPointerUp);
      renderer.domElement.addEventListener("pointercancel", onCanvasPointerUp);
      renderer.domElement.addEventListener("wheel", onWheel, { passive: false });

      const onContextLost = (e: Event) => {
        e.preventDefault();
        setWebglFailed(true);
      };
      renderer.domElement.addEventListener("webglcontextlost", onContextLost);

      const resizeObserver =
        typeof ResizeObserver !== "undefined"
          ? new ResizeObserver((entries) => {
              const entry = entries[0];
              if (!entry) return;
              const nw = Math.max(1, Math.round(entry.contentRect.width));
              const nh = Math.max(1, Math.round(entry.contentRect.height));
              camera.aspect = nw / nh;
              camera.updateProjectionMatrix();
              renderer.setSize(nw, nh, false);
            })
          : null;
      resizeObserver?.observe(container);

      const camPos = new THREE.Vector3(sim.player.x, sim.player.y + 5.5, sim.player.z + 11);
      const camTarget = new THREE.Vector3(sim.player.x, sim.player.y + 1.2, sim.player.z);
      const desiredCamPos = new THREE.Vector3();
      const desiredLookAt = new THREE.Vector3();

      let hudSyncAccum = 0;
      let disposed = false;
      let frameId = 0;
      const clock = new THREE.Clock();
      const isReduced = detectReducedMotion();

      // Load Lexi as a textured, skinned red fox with real quadruped animation clips.
      // The procedural hero remains as a fallback if the external GLB cannot load.
      let foxMixer: THREE.AnimationMixer | null = null;
      let foxVisualRoot: THREE.Group | null = null;
      let activeFoxClipName = "";
      const foxActions = new Map<string, THREE.AnimationAction>();
      // Tevy GLBs use meshopt-compressed geometry and KTX2 textures.
      // Configure both decoders before loading so the real fox does not silently fall back.
      const foxKtx2Loader = new KTX2Loader()
        .setTranscoderPath("https://cdn.jsdelivr.net/npm/three@0.187.0/examples/jsm/libs/basis/")
        .detectSupport(renderer);
      const foxLoader = new GLTFLoader()
        .setKTX2Loader(foxKtx2Loader)
        .setMeshoptDecoder(MeshoptDecoder);
      foxLoader.load(
        "https://tevy.dev/models/red-fox/v1/lod0.glb",
        (gltf) => {
          if (disposed) return;
          const foxVisual = new THREE.Group();
          foxVisual.name = "LexiRealisticRedFox";
          const foxBounds = new THREE.Box3().setFromObject(gltf.scene);
          const foxSize = new THREE.Vector3();
          const foxCenter = new THREE.Vector3();
          foxBounds.getSize(foxSize);
          foxBounds.getCenter(foxCenter);
          // Normalize the imported animal to a grounded, centered local origin.
          gltf.scene.position.set(-foxCenter.x, -foxBounds.min.y, -foxCenter.z);
          foxVisual.scale.setScalar(1.55);
          foxVisual.add(gltf.scene);

          // Lexi keeps her signature red neckerchief, now fitted to the real fox silhouette.
          const scarfMaterial = new THREE.MeshStandardMaterial({
            color: "#dc2626",
            roughness: 0.82,
            metalness: 0,
          });
          const scarfBand = new THREE.Mesh(
            new THREE.TorusGeometry(Math.max(0.085, foxSize.x * 0.56), 0.022, 12, 40),
            scarfMaterial,
          );
          scarfBand.name = "LexiRedScarf";
          scarfBand.rotation.x = Math.PI / 2;
          scarfBand.position.set(0, foxSize.y * 0.67, foxSize.z * 0.19);
          scarfBand.castShadow = true;
          foxVisual.add(scarfBand);

          // Preserve the existing contact shadow and gameplay root transform.
          lexiRig.bodyPivot.visible = false;
          lexiRig.slashArc.visible = false;
          lexiRig.root.add(foxVisual);
          foxVisualRoot = foxVisual;
          foxMixer = new THREE.AnimationMixer(gltf.scene);
          for (const clip of gltf.animations) {
            const key = clip.name.toLowerCase().replace(/[^a-z]/g, "");
            foxActions.set(key, foxMixer.clipAction(clip));
          }
          // Start in a true idle loop; movement states switch to the authored walk/trot.
          const idleAction = getFoxAction("idle");
          if (idleAction) {
            idleAction.reset().setLoop(THREE.LoopRepeat, Infinity).play();
            activeFoxClipName = "idle";
          }
        },
        undefined,
        () => {
          // Keep the existing playable procedural character if the asset host is unavailable.
        },
      );

      const getFoxAction = (name: string) =>
        foxActions.get(name) ??
        [...foxActions.entries()].find(([key]) => key.endsWith(name) || key.includes(name))?.[1];

      const setFoxAnimation = (state: string) => {
        if (!foxMixer || foxActions.size === 0) return;
        const targetName =
          state === "walking" ? "walk" :
          state === "running" ? "trot" :
          state === "interaction" ? "graze" : "idle";
        const next = getFoxAction(targetName) ?? getFoxAction("idle");
        if (!next || activeFoxClipName === targetName) return;
        const previous = getFoxAction(activeFoxClipName);
        next.reset().setLoop(THREE.LoopRepeat, Infinity).fadeIn(0.2).play();
        previous?.fadeOut(0.2);
        activeFoxClipName = targetName;
      };

      const afterDraw = (cb: () => void) => {
        const gl = renderer.getContext() as WebGL2RenderingContext;
        if (typeof gl.fenceSync === "function") {
          const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
          gl.flush();
          const poll = () => {
            if (disposed) return;
            const status = sync ? gl.getSyncParameter(sync, gl.SYNC_STATUS) : gl.SIGNALED;
            if (status === gl.UNSIGNALED) {
              frameId = window.setTimeout(poll, 5);
            } else {
              if (sync) gl.deleteSync(sync);
              frameId = window.setTimeout(cb, 45);
            }
          };
          frameId = window.setTimeout(poll, 5);
        } else {
          frameId = window.setTimeout(cb, 50);
        }
      };

      const stepAndSyncScene = (dt: number) => {
        const k = keysRef.current;
        if (k["KeyQ"]) camYawRef.current += 1.9 * dt;
        if (k["KeyR"]) camYawRef.current -= 1.9 * dt;

        let moveX = joystickVecRef.current.x;
        let moveZ = joystickVecRef.current.z;
        if (k["KeyA"] || k["ArrowLeft"]) moveX -= 1;
        if (k["KeyD"] || k["ArrowRight"]) moveX += 1;
        if (k["KeyW"] || k["ArrowUp"]) moveZ += 1;
        if (k["KeyS"] || k["ArrowDown"]) moveZ -= 1;

        const jumpPressed = jumpQueuedRef.current;
        jumpQueuedRef.current = false;
        const strikePressed = strikeQueuedRef.current;
        strikeQueuedRef.current = false;

        if (!pausedRef.current) {
          const joyMag = Math.hypot(joystickVecRef.current.x, joystickVecRef.current.z);
          const events = sim.step(dt, {
            moveX,
            moveZ,
            camYaw: camYawRef.current,
            sprint: Boolean(k["ShiftLeft"] || k["ShiftRight"]) || joyMag > 0.85,
            jumpPressed,
            strikePressed,
          });

          if (events.jumped) {
            worldRefs.particles.spawnBurst(sim.player.x, sim.player.y + 0.1, sim.player.z, 8);
            playWordQuestTone("flip", soundRef.current);
          }
          if (events.landed) {
            worldRefs.particles.spawnBurst(sim.player.x, sim.player.y + 0.1, sim.player.z, 6);
          }
          for (const pk of events.pickedUp) {
            worldRefs.particles.spawnBurst(pk.x, pk.y, pk.z, 18);
            playWordQuestTone("hit", soundRef.current);
            savePersistedWorldState(islandId, sim.toPersistedState());
          }
          if (events.enemyDefeated) {
            playWordQuestTone("win", soundRef.current);
          } else if (events.enemyHit) {
            playWordQuestTone("hit", soundRef.current);
          }
          if (events.playerDamaged) {
            playWordQuestTone("miss", soundRef.current);
          }
        }

        // Sync Lexi 3D Transform & Smooth-Blended Procedural Animation
        lexiRig.root.position.set(sim.player.x, sim.player.y, sim.player.z);
        lexiRig.root.rotation.y = sim.player.yaw;
        animateLexiFox3D(lexiRig, sim.player.animState, sim.elapsed, sim.player.invulnTimer, dt);
        setFoxAnimation(sim.player.animState);
        foxMixer?.update(dt);

        // Keep tight directional shadow frustum centered around Lexi for crisp mobile shadows
        sun.position.set(sim.player.x + 22, sim.player.y + 34, sim.player.z + 16);
        sun.target.position.set(sim.player.x, sim.player.y, sim.player.z);
        sun.target.updateMatrixWorld();

        // Sync Collectibles rotation & subtle hover
        for (const col of bp.collectibles) {
          const mesh = worldRefs.collectibleMeshes.get(col.id);
          if (!mesh) continue;
          const hidden = sim.collectedSet.has(col.id);
          mesh.visible = !hidden;
          if (!hidden && !isReduced) {
            mesh.rotation.y = sim.elapsed * 2.4;
            mesh.position.y += Math.sin(sim.elapsed * 3.1 + col.x) * 0.0022;
          }
        }

        // Sync Treasure Chests lid opening + golden vertical light beam
        for (const ch of bp.chests) {
          const cm = worldRefs.chestMeshes.get(ch.id);
          if (!cm) continue;
          const opened = sim.openedChestSet.has(ch.id);
          const targetAngle = opened ? -1.45 : 0;
          cm.lidPivot.rotation.x = THREE.MathUtils.damp(cm.lidPivot.rotation.x, targetAngle, 8, dt);
          (cm.glow.material as THREE.MeshBasicMaterial).opacity = opened ? 0.58 : 0;
          (cm.beam.material as THREE.MeshBasicMaterial).opacity = opened ? 0.36 : 0;
          if (opened && !isReduced) {
            cm.beam.rotation.y = sim.elapsed * 0.85;
          }
        }

        // Sync Locked Gates lifting open + spinning keystone rune crystal
        for (const gate of bp.gates) {
          const gm = worldRefs.gateMeshes.get(gate.id);
          if (!gm) continue;
          const unlocked = sim.unlockedGateSet.has(gate.id);
          const targetY = unlocked ? 3.8 : 0;
          gm.bars.position.y = THREE.MathUtils.damp(gm.bars.position.y, targetY, 6, dt);
          if (!isReduced) {
            gm.runeCrystal.rotation.y = sim.elapsed * 1.9;
            gm.runeCrystal.position.y = 4.75 + Math.sin(sim.elapsed * 2.6) * 0.12;
          }
        }

        // Sync Dynamic Unlockable Bridges
        for (const br of bp.bridges) {
          const bm = worldRefs.bridgeMeshes.get(br.id);
          if (!bm) continue;
          const visible = !br.requiresUnlock || sim.unlockedBridgeSet.has(br.id);
          bm.mesh.visible = visible;
          bm.mesh.position.y = THREE.MathUtils.damp(bm.mesh.position.y, visible ? bm.baseY : bm.baseY - 3, 7, dt);
        }

        // Sync NPC Markers
        for (const npc of bp.npcs) {
          const nm = worldRefs.npcMeshes.get(npc.id);
          if (!nm) continue;
          nm.marker.rotation.y = sim.elapsed * 2.2;
          nm.marker.position.y = 2.65 + Math.sin(sim.elapsed * 3.2) * 0.14;
        }

        // Sync Enemies
        for (const en of sim.enemies) {
          const em = worldRefs.enemyMeshes.get(en.id);
          if (!em) continue;
          em.root.visible = !en.defeated;
          if (!en.defeated) {
            em.root.position.set(en.x, en.y, en.z);
            em.root.rotation.y = en.yaw;
            em.body.position.y = 0.65 + Math.abs(Math.sin(sim.elapsed * 4.5)) * 0.25;
            em.body.scale.setScalar(en.hitTimer > 0 ? 1.24 : 1.0);
          }
        }

        // Sync 3D Boss + Telegraph Ring + Wings/Rings + Ignis Fire Breath Cone
        if (sim.boss && worldRefs.bossRig) {
          const b = sim.boss;
          const br = worldRefs.bossRig;
          br.root.visible = !b.defeated;
          if (!b.defeated) {
            br.root.position.set(b.x, b.y, b.z);
            br.body.rotation.y = b.yaw;
            br.body.position.y = Math.sin(sim.elapsed * 2.2) * 0.18;
            if (br.wings) {
              const flap = Math.sin(sim.elapsed * 6.5) * 0.45;
              br.wings[0].rotation.z = flap;
              br.wings[1].rotation.z = -flap;
            }
            if (br.rings) {
              br.rings[0]!.rotation.y = sim.elapsed * 1.4;
              br.rings[1]!.rotation.z = sim.elapsed * 1.1;
            }
            const tMat = br.telegraphRing.material as THREE.MeshBasicMaterial;
            tMat.opacity = b.phase === "telegraph" ? 0.55 + 0.35 * Math.sin(sim.elapsed * 18) : 0;
            if (br.breathCone) {
              const bMat = br.breathCone.material as THREE.MeshBasicMaterial;
              bMat.opacity = b.phase === "telegraph" ? 0.58 + 0.28 * Math.sin(sim.elapsed * 22) : 0;
              const sc = 0.92 + Math.sin(sim.elapsed * 16) * 0.14;
              br.breathCone.scale.set(sc, sc, sc);
            }
          }
        }

        // Sync Portal Vortex Swirl, Celestial Astrolabe Rings, Wind Foliage & Ambient Biome Motes
        if (!isReduced) {
          worldRefs.portalVortex.rotation.z = sim.elapsed * 0.9;
          worldRefs.astrolabeRings.forEach((ring, idx) => {
            ring.rotation.z = sim.elapsed * (0.14 + idx * 0.08);
            ring.rotation.y = Math.sin(sim.elapsed * 0.22 + idx) * 0.18;
          });

          if (worldRefs.windFoliage) {
            const bladeMat = worldRefs.windFoliage.material as THREE.Material;
            const shaderRef = bladeMat.userData["shader"] as
              | { uniforms?: Record<string, { value: number }> }
              | undefined;
            if (shaderRef?.uniforms?.["uTime"]) {
              shaderRef.uniforms["uTime"].value = sim.elapsed;
            }
          }

          const ambPosAttr = worldRefs.ambientPoints.geometry.attributes["position"] as
            | THREE.BufferAttribute
            | undefined;
          if (ambPosAttr) {
            const arr = ambPosAttr.array as Float32Array;
            const baseArr = worldRefs.ambientBaseY;
            const isLavaBiome = bp.islandId === "dragons_challenge";
            const isSnowBiome = bp.islandId === "crystal_mountain";
            for (let i = 0; i < baseArr.length; i++) {
              const baseY = baseArr[i]!;
              if (isLavaBiome) {
                arr[i * 3 + 1] = ((baseY + sim.elapsed * 1.45) % 9.5) + 0.8;
              } else if (isSnowBiome) {
                arr[i * 3 + 1] = 10.2 - ((sim.elapsed * 1.15 + baseY) % 9.4);
              } else {
                arr[i * 3 + 1] = baseY + Math.sin(sim.elapsed * 1.6 + i * 0.7) * 0.45;
              }
            }
            ambPosAttr.needsUpdate = true;
          }

          for (const wMat of worldRefs.waterWaveMaterials) {
            const shaderRef = wMat.userData["shader"] as
              | { uniforms?: Record<string, { value: number }> }
              | undefined;
            if (shaderRef?.uniforms?.["uTime"]) {
              shaderRef.uniforms["uTime"].value = sim.elapsed;
            }
          }

          for (let fi = 0; fi < worldRefs.flickerFlames.length; fi++) {
            const fl = worldRefs.flickerFlames[fi]!;
            const pulse = 0.88 + Math.sin(sim.elapsed * 11 + fi * 2.1) * 0.2;
            fl.scale.set(pulse, 0.85 + Math.cos(sim.elapsed * 14 + fi) * 0.28, pulse);
          }

          if (worldRefs.sailboat) {
            worldRefs.sailboat.mesh.position.y =
              worldRefs.sailboat.baseY + Math.sin(sim.elapsed * 1.9) * 0.08;
            worldRefs.sailboat.mesh.rotation.z = Math.sin(sim.elapsed * 1.5) * 0.05;
          }

          for (const cl of worldRefs.clouds) {
            cl.mesh.position.x += cl.speed * dt;
            if (cl.mesh.position.x > 64) cl.mesh.position.x = -64;
          }
          for (const wt of worldRefs.waterTextures) {
            wt.offset.x += dt * 0.14;
          }
          for (const wft of worldRefs.waterfallTextures) {
            wft.offset.y -= dt * 0.95;
          }
        }

        worldRefs.particles.update(dt);

        // Smooth Damped 3rd-Person Follow Camera
        const dist = camDistRef.current;
        const pitch = camPitchRef.current;
        const yaw = camYawRef.current;
        const horizDist = Math.cos(pitch) * dist;
        desiredCamPos.set(
          sim.player.x + Math.sin(yaw) * horizDist,
          sim.player.y + 1.5 + Math.sin(pitch) * dist,
          sim.player.z + Math.cos(yaw) * horizDist,
        );
        desiredLookAt.set(sim.player.x, sim.player.y + 1.25, sim.player.z);

        const dampRate = 9.5;
        camPos.x = THREE.MathUtils.damp(camPos.x, desiredCamPos.x, dampRate, dt);
        camPos.y = THREE.MathUtils.damp(camPos.y, desiredCamPos.y, dampRate, dt);
        camPos.z = THREE.MathUtils.damp(camPos.z, desiredCamPos.z, dampRate, dt);
        camTarget.x = THREE.MathUtils.damp(camTarget.x, desiredLookAt.x, 12, dt);
        camTarget.y = THREE.MathUtils.damp(camTarget.y, desiredLookAt.y, 12, dt);
        camTarget.z = THREE.MathUtils.damp(camTarget.z, desiredLookAt.z, 12, dt);

        camera.position.copy(camPos);
        camera.lookAt(camTarget);

        // Sync lightweight React HUD at ~10Hz
        hudSyncAccum += dt;
        if (hudSyncAccum >= 0.1) {
          hudSyncAccum = 0;
          const nearby = sim.getNearbyInteractable();
          setHud({
            hearts: sim.player.hearts,
            maxHearts: sim.player.maxHearts,
            coins: sim.coinsCollected,
            crystals: sim.crystalsCollected,
            keys: sim.keysOwned,
            animState: sim.player.animState,
            bossNameKey: sim.boss ? sim.boss.spec.nameKey : null,
            bossHp: sim.boss ? sim.boss.hp : 0,
            bossMaxHp: sim.boss ? sim.boss.maxHp : 0,
            bossDefeated: sim.boss ? sim.boss.defeated : false,
            nearby,
          });
        }
      };

      stepAndSyncScene(0.016);
      renderer.render(scene, camera);
      setSceneReady(true);

      const loop = () => {
        if (disposed) return;
        const dt = Math.min(0.05, Math.max(0.001, clock.getDelta()));
        if (document.visibilityState !== "hidden") {
          stepAndSyncScene(dt);
          renderer.render(scene, camera);
        }
        if (isSoftwareGl) {
          afterDraw(loop);
        } else {
          frameId = window.requestAnimationFrame(loop);
        }
      };

      if (isSoftwareGl) {
        afterDraw(loop);
      } else {
        frameId = window.requestAnimationFrame(loop);
      }

      return () => {
        disposed = true;
        window.cancelAnimationFrame(frameId);
        window.clearTimeout(frameId);
        resizeObserver?.disconnect();
        renderer.domElement.removeEventListener("pointerdown", onCanvasPointerDown);
        renderer.domElement.removeEventListener("pointermove", onCanvasPointerMove);
        renderer.domElement.removeEventListener("pointerup", onCanvasPointerUp);
        renderer.domElement.removeEventListener("pointercancel", onCanvasPointerUp);
        renderer.domElement.removeEventListener("wheel", onWheel);
        renderer.domElement.removeEventListener("webglcontextlost", onContextLost);
        reg.disposeAll();
        foxMixer?.stopAllAction();
        foxKtx2Loader.dispose();
        foxVisualRoot?.traverse((object) => {
          const mesh = object as THREE.Mesh;
          if (!mesh.isMesh) return;
          mesh.geometry.dispose();
          const materials = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
          for (const material of materials) {
            for (const value of Object.values(material)) {
              if (value instanceof THREE.Texture) value.dispose();
            }
            material.dispose();
          }
        });
        envRT.dispose();
        renderer.dispose();
      };
    } catch {
      setWebglFailed(true);
      return;
    }
  }, [islandId, qualityTier]);

  const updateJoystickFromPointer = (clientX: number, clientY: number) => {
    const maxRadius = 42;
    const dx = clientX - joyOriginRef.current.x;
    const dy = clientY - joyOriginRef.current.y;
    const dist = Math.hypot(dx, dy);
    const clamped = Math.min(maxRadius, dist);
    const ang = Math.atan2(dy, dx);
    const kx = Math.cos(ang) * clamped;
    const ky = Math.sin(ang) * clamped;

    joystickVecRef.current = {
      x: kx / maxRadius,
      z: -ky / maxRadius,
    };
    setJoyKnob({ x: kx, y: ky, active: true });
  };

  const handleJoystickPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.stopPropagation();
    const rect = e.currentTarget.getBoundingClientRect();
    joyPointerIdRef.current = e.pointerId;
    joyOriginRef.current = {
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    };
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Ignore synthetic events in tests
    }
    updateJoystickFromPointer(e.clientX, e.clientY);
  };

  const handleJoystickPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (joyPointerIdRef.current !== e.pointerId) return;
    e.stopPropagation();
    updateJoystickFromPointer(e.clientX, e.clientY);
  };

  const handleJoystickPointerEnd = (e: React.PointerEvent<HTMLDivElement>) => {
    if (joyPointerIdRef.current !== e.pointerId) return;
    joyPointerIdRef.current = null;
    joystickVecRef.current = { x: 0, z: 0 };
    setJoyKnob({ x: 0, y: 0, active: false });
  };

  const handleOverlayMissionFinish = async (payload: SubmitMissionClientPayload) => {
    const currentOverlay = overlay;
    const res = await onCompleteMission(payload);
    const stars = res?.stars ?? (payload.localSummaryFallback.correctCount > 0 ? 2 : 0);
    const xpEarned = res?.totalXp ?? payload.localSummaryFallback.correctCount * 15;
    let coinsEarned = res?.coinsEarned ?? payload.localSummaryFallback.correctCount * 12;
    const sim = simRef.current;

    if (sim && stars > 0) {
      const unlockedBridges = sim.unlockBridgeByMission(payload.missionId);
      const unlockedGates = sim.unlockGateByMission(payload.missionId);
      if (currentOverlay?.kind === "mission" && currentOverlay.sourceGateId) {
        sim.unlockGate(currentOverlay.sourceGateId);
      }
      if (currentOverlay?.kind === "mission" && currentOverlay.sourceChestId) {
        if (sim.openChest(currentOverlay.sourceChestId)) {
          const chestSpec = sim.blueprint.chests.find((c) => c.id === currentOverlay.sourceChestId);
          const bonus = chestSpec?.rewardCoins ?? 30;
          sim.coinsCollected += bonus;
          coinsEarned += bonus;
        }
      }

      let headlineKey = "მისია შესრულდა!";
      if (currentOverlay?.kind === "mission" && currentOverlay.isBossBattle) {
        const dmg = stars >= 2 ? 999 : Math.round(sim.boss ? sim.boss.maxHp * 0.45 : 40);
        const { defeated } = sim.applyBossWordStrike(dmg);
        if (defeated) {
          headlineKey = "ბოსი დამარცხდა!";
        } else {
          setOverlay(null);
          showBanner(t("ძლიერი დარტყმა ბოსზე! სცადე 2+ ვარსკვლავი გამარჯვებისთვის."));
          persistCurrentWorld();
          return;
        }
      } else if (unlockedBridges.length > 0) {
        headlineKey = "ხიდი გაიშალა — გზა თავისუფალია!";
      } else if (unlockedGates.length > 0 || (currentOverlay?.kind === "mission" && currentOverlay.sourceGateId)) {
        headlineKey = "კარიბჭე გაიღო!";
      }

      sim.triggerVictory();
      worldRefsRef.current?.particles.spawnBurst(sim.player.x, sim.player.y + 1.5, sim.player.z, 28);
      persistCurrentWorld();
      setOverlay({
        kind: "victory_reward",
        stars,
        xpEarned,
        coinsEarned,
        crystalsEarned: stars >= 3 ? 2 : 1,
        headlineKey,
      });
      return;
    }

    setOverlay(null);
  };

  const resetCameraAndPlayer = () => {
    const sim = simRef.current;
    if (!sim) return;
    camYawRef.current = 0;
    camPitchRef.current = 0.42;
    camDistRef.current = 9.5;
    sim.player.x = sim.blueprint.spawn.x;
    sim.player.z = sim.blueprint.spawn.z;
    sim.player.y = sim.blueprint.spawn.y + 1;
    sim.player.vx = 0;
    sim.player.vz = 0;
    sim.player.vy = 0;
  };

  const nearbyActionText = (item: NearbyInteractable | null): string | null => {
    if (!item) return null;
    switch (item.kind) {
      case "npc":
        return `${t("საუბარი:")} ${t(item.labelKey)}`;
      case "chest":
        return `${t("სკივრის გახსნა:")} ${t(item.labelKey)}`;
      case "gate":
        return `${t("კარიბჭის გახსნა:")} ${t(item.labelKey)}`;
      case "boss":
        return `${t("ბოსთან შერკინება:")} ${t(item.labelKey)}`;
      case "portal": {
        const nextIsl = getIsland(item.targetIslandId);
        return `${t("პორტალი →")} ${t(nextIsl.nameKey)}`;
      }
    }
  };

  const nearbyPrompt = nearbyActionText(hud.nearby);
  const qualityLabel =
    qualityTier === "high" ? t("მაღალი") : qualityTier === "eco" ? t("ეკო") : t("ავტო");

  return (
    <section
      data-testid="wordquest-3d-adventure"
      aria-label={t("WordQuest 3D სათავგადასავლო სამყარო")}
      className="relative h-[78dvh] min-h-[520px] w-full overflow-hidden rounded-3xl border border-amber-400/40 bg-slate-950 shadow-2xl select-none"
    >
      {/* WebGL Canvas Host OR Graceful No-WebGL Fallback */}
      {webglFailed ? (
        <div
          data-testid="wq3d-webgl-fallback"
          className="grid h-full w-full place-items-center bg-slate-900 p-6 text-center text-slate-100"
        >
          <div className="max-w-md space-y-3">
            <Compass className="mx-auto h-12 w-12 text-amber-400" />
            <h2 className="font-display text-2xl font-bold">{t(islandDef.nameKey)}</h2>
            <p className="text-sm text-slate-300">
              {t("ამ მოწყობილობაზე 3D WebGL კონტექსტი დროებით მიუწვდომელია — შეგიძლია გააგრძელო მისიების და კუნძულების რეჟიმით.")}
            </p>
            {onOpenMissionHub ? (
              <Button type="button" onClick={onOpenMissionHub} className="bg-gold text-primary-foreground">
                {t("მისიების გახსნა")}
              </Button>
            ) : null}
          </div>
        </div>
      ) : (
        <div
          ref={mountRef}
          data-testid="wq3d-canvas-host"
          className="h-full w-full cursor-grab active:cursor-grabbing"
          style={{ touchAction: "none" }}
        />
      )}

      {/* Initial Loading Curtain */}
      {!sceneReady && !webglFailed ? (
        <div className="pointer-events-none absolute inset-0 z-10 grid place-items-center bg-slate-950/90 text-amber-200">
          <div className="space-y-2 text-center">
            <Sparkles className="mx-auto h-8 w-8 text-amber-400" />
            <p className="font-display text-lg font-bold">{t("3D სამყარო იტვირთება...")}</p>
          </div>
        </div>
      ) : null}

      {/* TOP FANTASY GAMEPLAY HUD (Hero Medallion + Hearts + Treasure Cluster + Quality Toggle) */}
      <div className="pointer-events-none absolute inset-x-3 top-3 z-20 flex flex-wrap items-start justify-between gap-2">
        {/* Top-Left Hero Medallion & Island Switcher */}
        <div className="pointer-events-auto flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-2 rounded-full border border-amber-400/50 bg-slate-950/88 py-1 pl-1 pr-3 shadow-xl">
            <div className="h-10 w-10 shrink-0 overflow-hidden rounded-full border-2 border-amber-400 shadow-inner">
              <LexiPortraitMedallion />
            </div>
            <div className="space-y-0.5">
              <div
                aria-label={t("მოთამაშის სიცოცხლე")}
                className="flex items-center gap-1"
              >
                {Array.from({ length: hud.maxHearts }).map((_, idx) => (
                  <Heart
                    key={idx}
                    className={cn(
                      "h-4 w-4 drop-shadow",
                      idx < hud.hearts
                        ? "fill-rose-500 text-rose-300"
                        : "fill-slate-800 text-slate-600",
                    )}
                  />
                ))}
              </div>
              <div className="text-[10px] font-bold tracking-wide text-amber-200 tabular-nums">
                Lv.{playerLevel} · {playerXp} XP
              </div>
            </div>
          </div>

          <button
            type="button"
            data-testid="wq3d-island-switcher-btn"
            onClick={() => setIslandDrawerOpen((v) => !v)}
            className="press flex min-h-10 items-center gap-2 rounded-2xl border border-amber-400/45 bg-slate-950/88 px-3 py-1.5 text-xs font-bold text-slate-100 shadow-lg hover:border-amber-300"
          >
            <span className="text-base">{islandDef.emblem}</span>
            <span>{t(islandDef.nameKey)}</span>
            <MapPin className="h-3.5 w-3.5 text-amber-400" />
          </button>
        </div>

        {/* Top-Right Treasure Counters & Quality / Camera / Sound Controls */}
        <div className="pointer-events-auto flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-2.5 rounded-2xl border border-amber-400/35 bg-slate-950/88 px-3 py-1.5 text-xs font-bold text-slate-100 shadow-lg tabular-nums">
            <span className="inline-flex items-center gap-1 text-amber-300">
              <Coins className="h-4 w-4 text-amber-400" />
              {hud.coins}
            </span>
            <span className="inline-flex items-center gap-1 text-yellow-200">
              <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
              {totalStars}
            </span>
            <span className="inline-flex items-center gap-1 text-sky-300">
              <Gem className="h-3.5 w-3.5" />
              {hud.crystals}
            </span>
            {hud.keys > 0 ? (
              <span className="inline-flex items-center gap-1 text-yellow-300">
                <KeyRound className="h-3.5 w-3.5" />
                {hud.keys}
              </span>
            ) : null}
          </div>

          <button
            type="button"
            data-testid="wq3d-quality-btn"
            onClick={cycleQualityTier}
            title={t("3D გრაფიკის ხარისხი")}
            aria-label={`${t("3D გრაფიკის ხარისხი")}: ${qualityLabel}`}
            className="press flex h-10 items-center gap-1.5 rounded-2xl border border-amber-400/30 bg-slate-950/88 px-2.5 text-[11px] font-bold text-amber-200 hover:border-amber-400/60"
          >
            <SlidersHorizontal className="h-3.5 w-3.5 text-amber-400" />
            <span>{qualityLabel}</span>
          </button>

          <button
            type="button"
            onClick={resetCameraAndPlayer}
            title={t("კამერის და პოზიციის განულება")}
            aria-label={t("კამერის და პოზიციის განულება")}
            className="grid h-10 w-10 place-items-center rounded-2xl border border-white/15 bg-slate-950/88 text-slate-200 hover:border-amber-400/50"
          >
            <RotateCcw className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={onToggleSound}
            aria-label={t("ხმოვანი ეფექტები")}
            className="grid h-10 w-10 place-items-center rounded-2xl border border-white/15 bg-slate-950/88 text-slate-200 hover:border-amber-400/50"
          >
            {soundEnabled ? <Volume2 className="h-4 w-4 text-emerald-400" /> : <VolumeX className="h-4 w-4 text-slate-400" />}
          </button>
        </div>
      </div>

      {/* Ornate Fantasy Boss Crest & Segmented Health Bar */}
      {hud.bossNameKey && !hud.bossDefeated ? (
        <div className="pointer-events-none absolute left-1/2 top-16 z-20 flex w-[min(390px,90%)] -translate-x-1/2 items-center gap-2.5 rounded-2xl border-2 border-rose-500/55 bg-slate-950/92 px-3 py-2 text-slate-100 shadow-2xl">
          <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full border-2 border-amber-400 bg-gradient-to-br from-rose-700 to-slate-950 text-amber-300 shadow">
            {islandId === "dragons_challenge" ? <Flame className="h-5 w-5" /> : <Swords className="h-5 w-5" />}
          </div>
          <div className="min-w-0 flex-1">
            <div className="mb-1 flex items-center justify-between text-xs font-extrabold">
              <span className="truncate text-rose-200">{t(hud.bossNameKey)}</span>
              <span className="tabular-nums text-amber-300">
                {hud.bossHp}/{hud.bossMaxHp} HP
              </span>
            </div>
            <div className="h-2.5 w-full overflow-hidden rounded-full border border-rose-900/80 bg-slate-900">
              <div
                style={{ width: `${Math.max(0, Math.round((hud.bossHp / Math.max(1, hud.bossMaxHp)) * 100))}%` }}
                className="h-full rounded-full bg-gradient-to-r from-red-600 via-orange-500 to-amber-400 transition-all duration-200"
              />
            </div>
          </div>
        </div>
      ) : null}

      {/* World Event Toast Banner */}
      {worldBanner ? (
        <div
          role="status"
          className="pointer-events-none absolute left-1/2 top-28 z-30 -translate-x-1/2 rounded-2xl border border-amber-400/55 bg-slate-950/95 px-4 py-2 text-center text-xs font-bold text-amber-200 shadow-2xl sm:text-sm"
        >
          {worldBanner}
        </div>
      ) : null}

      {/* Contextual Interact Prompt + Compact Desktop Hint */}
      <div className="pointer-events-none absolute bottom-4 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-2">
        {nearbyPrompt ? (
          <button
            type="button"
            data-testid="wq3d-nearby-prompt"
            onClick={triggerInteract}
            className="pointer-events-auto press flex min-h-11 items-center gap-2 rounded-2xl border-2 border-amber-400 bg-slate-950/95 px-4 py-2 text-xs font-bold text-amber-200 shadow-xl sm:text-sm"
          >
            <span className="grid h-6 w-6 place-items-center rounded-lg bg-amber-400 text-xs font-black text-slate-950">
              E
            </span>
            <span>{nearbyPrompt}</span>
          </button>
        ) : null}

        <div className="hidden rounded-xl border border-white/10 bg-slate-950/82 px-3 py-1 text-[11px] font-medium text-slate-300 md:block">
          WASD / Arrows · Space {t("ახტომა")} · E {t("ინტერაქცია")} · F {t("დარტყმა")} · Mouse {t("კამერა")}
        </div>
      </div>

      {/* SLEEK TRANSLUCENT MOBILE VIRTUAL JOYSTICK (Bottom Left) */}
      <div
        data-testid="wq3d-joystick"
        onPointerDown={handleJoystickPointerDown}
        onPointerMove={handleJoystickPointerMove}
        onPointerUp={handleJoystickPointerEnd}
        onPointerCancel={handleJoystickPointerEnd}
        aria-label={t("მოძრაობის ჯოისტიკი")}
        style={{ touchAction: "none" }}
        className="absolute bottom-5 left-5 z-20 grid h-28 w-28 place-items-center rounded-full border-2 border-white/35 bg-slate-950/45 shadow-xl sm:h-32 sm:w-32"
      >
        <div
          style={{
            transform: `translate3d(${joyKnob.x}px, ${joyKnob.y}px, 0)`,
          }}
          className={cn(
            "h-12 w-12 rounded-full border-2 shadow-lg transition-colors",
            joyKnob.active
              ? "border-amber-200 bg-white/65"
              : "border-white/70 bg-white/35",
          )}
        />
      </div>

      {/* SLEEK FANTASY MOBILE ACTION PAD: STRIKE, INTERACT & JUMP (Bottom Right) */}
      <div
        data-testid="wq3d-mobile-actions"
        className="absolute bottom-5 right-5 z-20 flex items-end gap-3"
        style={{ touchAction: "none" }}
      >
        <button
          type="button"
          data-testid="wq3d-btn-strike"
          onPointerDown={(e) => {
            e.stopPropagation();
            strikeQueuedRef.current = true;
          }}
          onClick={() => {
            strikeQueuedRef.current = true;
          }}
          aria-label={t("დარტყმა")}
          style={{ touchAction: "none" }}
          className="press grid h-12 w-12 place-items-center rounded-full border-2 border-white/40 bg-slate-950/65 text-slate-100 shadow-lg active:scale-95"
        >
          <Swords className="h-5 w-5" />
        </button>

        <button
          type="button"
          data-testid="wq3d-btn-interact"
          onPointerDown={(e) => {
            e.stopPropagation();
          }}
          onClick={triggerInteract}
          aria-label={t("ინტერაქცია")}
          style={{ touchAction: "none" }}
          className={cn(
            "press relative grid h-14 w-14 place-items-center rounded-full border-2 shadow-xl active:scale-95",
            nearbyPrompt
              ? "border-amber-300 bg-amber-400 text-slate-950"
              : "border-white/45 bg-slate-950/65 text-slate-100",
          )}
        >
          <Backpack className="h-5 w-5" />
          <span className="sr-only">E</span>
        </button>

        <button
          type="button"
          data-testid="wq3d-btn-jump"
          onPointerDown={(e) => {
            e.stopPropagation();
            jumpQueuedRef.current = true;
          }}
          onClick={() => {
            jumpQueuedRef.current = true;
          }}
          aria-label={t("ახტომა")}
          style={{ touchAction: "none" }}
          className="press grid h-16 w-16 place-items-center rounded-full border-2 border-white/65 bg-slate-950/75 text-white shadow-xl active:scale-95"
        >
          <ArrowUp className="h-7 w-7 stroke-[2.75]" />
          <span className="sr-only">{t("ხტომა")}</span>
        </button>
      </div>

      {/* 7-Island Sky Travel Switcher Drawer */}
      {islandDrawerOpen ? (
        <div
          data-testid="wq3d-island-drawer"
          className="absolute inset-x-3 top-16 z-30 mx-auto max-w-2xl rounded-3xl border border-amber-400/40 bg-slate-950/95 p-4 text-slate-100 shadow-2xl"
        >
          <div className="mb-3 flex items-center justify-between">
            <h3 className="font-display text-base font-bold">{t("მცურავი კუნძულების არქიპელაგი")}</h3>
            <button
              type="button"
              onClick={() => setIslandDrawerOpen(false)}
              aria-label={t("დახურვა")}
              className="grid h-8 w-8 place-items-center rounded-xl bg-slate-800 text-slate-300"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {WORDQUEST_ISLANDS.map((isl) => {
              const unlocked = isIslandUnlocked(isl, totalStars);
              const active = isl.id === islandId;
              return (
                <button
                  key={isl.id}
                  type="button"
                  disabled={!unlocked}
                  onClick={() => {
                    onSelectIslandId(isl.id);
                    setIslandDrawerOpen(false);
                  }}
                  className={cn(
                    "press flex min-h-12 items-center justify-between rounded-2xl border px-3 py-2 text-start text-xs font-bold",
                    active
                      ? "border-amber-400 bg-amber-500/20 text-amber-200"
                      : unlocked
                        ? "border-white/15 bg-slate-900 text-slate-100 hover:border-amber-400/50"
                        : "border-white/10 bg-slate-900/50 text-slate-500",
                  )}
                >
                  <span className="flex items-center gap-2">
                    <span className="text-lg">{isl.emblem}</span>
                    <span>{t(isl.nameKey)}</span>
                  </span>
                  {unlocked ? (
                    <span className="text-[11px] text-amber-300">{active ? t("აქ ხარ") : t("გადაფრენა")}</span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-[11px]">
                      <Lock className="h-3 w-3" />
                      {isl.starsRequired} ⭐
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      ) : null}

      {/* AAA VICTORY REWARD OVERLAY INSIDE 3D ADVENTURE */}
      {overlay?.kind === "victory_reward" ? (
        <div
          data-testid="wq3d-victory-modal"
          className="absolute inset-0 z-40 grid place-items-center bg-slate-950/80 p-4"
        >
          <div className="animate-pop relative w-full max-w-md overflow-hidden rounded-3xl border-2 border-amber-400/65 bg-[radial-gradient(ellipse_at_top,#1e1b4b_0%,#0f172a_68%,#090d16_100%)] p-6 text-center text-slate-100 shadow-[0_24px_60px_rgba(0,0,0,0.75)]">
            {/* Ribbon Header */}
            <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-amber-300/60 bg-gradient-to-r from-blue-700 via-indigo-700 to-blue-700 px-5 py-1.5 text-sm font-extrabold tracking-wide text-amber-200 shadow-lg">
              <Sparkles className="h-4 w-4 text-amber-300" />
              <span>{t(overlay.headlineKey)}</span>
            </div>

            {/* Earned Stars */}
            <div className="mt-4 flex justify-center gap-2">
              {[1, 2, 3].map((s) => (
                <Star
                  key={s}
                  className={cn(
                    "h-8 w-8",
                    s <= overlay.stars
                      ? "fill-amber-400 text-amber-300 drop-shadow-[0_0_10px_rgba(251,191,36,0.7)]"
                      : "text-slate-700",
                  )}
                />
              ))}
            </div>

            {/* Ornate Open Fantasy Chest */}
            <div className="mt-3 flex justify-center">
              <FantasyTreasureChestSvg />
            </div>

            {/* Reward Pills */}
            <div className="mt-3 flex flex-wrap items-center justify-center gap-3 text-sm font-extrabold tabular-nums">
              <span className="inline-flex items-center gap-1.5 rounded-xl border border-amber-400/40 bg-slate-900/90 px-3 py-1.5 text-amber-300">
                <Star className="h-4 w-4 fill-amber-400 text-amber-400" />+{overlay.xpEarned} XP
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-xl border border-yellow-400/40 bg-slate-900/90 px-3 py-1.5 text-yellow-300">
                <Coins className="h-4 w-4 text-amber-400" />+{overlay.coinsEarned}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-xl border border-purple-400/40 bg-slate-900/90 px-3 py-1.5 text-purple-300">
                <Gem className="h-4 w-4 text-purple-400" />+{overlay.crystalsEarned}
              </span>
            </div>

            <div className="mt-5">
              <Button
                type="button"
                size="lg"
                onClick={() => setOverlay(null)}
                className="min-h-11 w-full rounded-2xl bg-gold text-base font-extrabold text-primary-foreground shadow-glow"
              >
                {t("გაგრძელება 3D-ში")}
              </Button>
            </div>
          </div>
        </div>
      ) : null}

      {/* NPC DIALOGUE MODAL OVER 3D WORLD */}
      {overlay?.kind === "npc_dialogue" ? (
        <div
          data-testid="wq3d-npc-modal"
          className="absolute inset-0 z-40 grid place-items-center bg-slate-950/75 p-4"
        >
          <div className="w-full max-w-lg space-y-4 rounded-3xl border border-amber-400/45 bg-slate-900 p-5 text-slate-100 shadow-2xl">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-amber-400">
                  {t(overlay.npc.roleKey)}
                </span>
                <h3 className="font-display text-xl font-bold">{t(overlay.npc.nameKey)}</h3>
              </div>
              <button
                type="button"
                onClick={() => setOverlay(null)}
                aria-label={t("დახურვა")}
                className="grid h-9 w-9 place-items-center rounded-xl bg-slate-800 text-slate-300"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="rounded-2xl border border-white/10 bg-slate-950/80 p-3.5 text-sm leading-relaxed text-slate-200">
              {uiLang === "he"
                ? overlay.npc.greetingHe
                : uiLang === "en"
                  ? overlay.npc.greetingEn
                  : overlay.npc.greetingKa}
            </p>

            {/* Target language spoken greeting preview */}
            <div className="flex items-center justify-between gap-2 rounded-2xl border border-sky-400/25 bg-sky-500/10 px-3.5 py-2.5 text-xs">
              <span className="font-semibold text-sky-200">
                {learningLang === "he"
                  ? overlay.npc.greetingHe
                  : learningLang === "en"
                    ? overlay.npc.greetingEn
                    : overlay.npc.greetingKa}
              </span>
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={() =>
                  void sayWord(
                    learningLang === "he"
                      ? overlay.npc.greetingHe
                      : learningLang === "en"
                        ? overlay.npc.greetingEn
                        : overlay.npc.greetingKa,
                    localeForLang(learningLang),
                  )
                }
                className="shrink-0 gap-1 rounded-xl border-sky-400/40"
              >
                <Volume2 className="h-3.5 w-3.5" />
                <span>{t("მოსმენა")}</span>
              </Button>
            </div>

            <div className="flex flex-wrap justify-end gap-2.5 pt-1">
              <Button type="button" variant="outline" onClick={() => setOverlay(null)} className="min-h-11 rounded-xl">
                {t("გაგრძელება")}
              </Button>
              <Button
                type="button"
                onClick={() => setOverlay({ kind: "mission", mission: overlay.mission })}
                className="min-h-11 rounded-xl bg-gold px-5 font-bold text-primary-foreground shadow-glow"
              >
                {t("დაწყება")}: {t(overlay.mission.titleKey)}
              </Button>
            </div>
          </div>
        </div>
      ) : null}

      {/* EMBEDDED LANGUAGE CHALLENGE MODAL */}
      {overlay?.kind === "mission" ? (
        <div
          data-testid="wq3d-mission-modal"
          className="absolute inset-0 z-40 overflow-y-auto bg-slate-950/88 p-3 sm:p-6"
        >
          <SinglePlayerMission
            island={islandDef}
            mission={overlay.mission}
            learningLang={learningLang}
            explanationLang={explanationLang}
            soundEnabled={soundEnabled}
            onToggleSound={onToggleSound}
            onBack={() => setOverlay(null)}
            onFinish={handleOverlayMissionFinish}
          />
        </div>
      ) : null}
    </section>
  );
}
