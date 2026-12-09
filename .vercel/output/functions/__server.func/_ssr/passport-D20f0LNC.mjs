import { o as __toESM } from "../_runtime.mjs";
import { C as ClientOnly, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { g as require_jsx_runtime } from "../_libs/@radix-ui/react-checkbox+[...].mjs";
import { t as useServerFn } from "./useServerFn-CrZF2pjq.mjs";
import { c as useT, l as useUiLang } from "./i18n-DpByRiPL.mjs";
import { A as useMissionAttempts, j as useProgress } from "./missions-DGhkoEth.mjs";
import { J as upsertPassportSnapshots, L as removePassportAppeal, N as getPassportSnapshots, Q as usePassportSettings, U as savePassportAppeal, X as useLearningEvents, Y as useIntelligencePrefs, Z as usePassportAppeals, q as updatePassportSettings, s as DEFAULT_SHARE_SCOPE, t as APPEAL_REASON_LABEL_KEY, v as buildLanguagePassport, y as buildShareablePassportSnapshot, z as replacePassportState } from "./passport-Dc3nveY2.mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { Gt as Download, H as Printer, Lt as FileCheckCorner, O as ShieldAlert, Rt as Eye, U as Plus, Xt as Cloud, bt as KeyRound, ft as Lock, k as Share2, ln as Check, m as Trash2, n as X, q as Pencil, qt as Copy } from "../_libs/lucide-react.mjs";
import { t as Button } from "./button-Bw0yELZO.mjs";
import { m as useActiveProfile } from "./profiles-CMjFNETm.mjs";
import { m as useMyVocab } from "./vocab-DSQQjjdV.mjs";
import { t as Textarea } from "./textarea-DwLvULbt.mjs";
import { t as Input } from "./input-BMa0P1yt.mjs";
import { t as Switch } from "./switch-FKj4OYXN.mjs";
import { a as DialogHeader, i as DialogFooter, n as DialogContent, o as DialogTitle, t as Dialog } from "./dialog-B0JGVOUV.mjs";
import { r as useAuth } from "./auth-Ji5LT-8T.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as PassportPortfolioView } from "./PassportPortfolioView-BDl4_fmo.mjs";
import { C as useLifeLessons } from "./life-lesson-D2EF_sgf.mjs";
import { a as revokePassportShareLink, c as syncPassportSnapshots, i as loadCloudPassport, o as saveCloudPassportProfile, r as deletePassportAppealCloud, s as submitPassportAppeal, t as createPassportShareLink } from "./passport.functions-6X4UeMTc.mjs";
import { t as require_lib } from "../_libs/qrcode.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/passport-D20f0LNC.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var import_lib = /* @__PURE__ */ __toESM(require_lib());
function QrCodeSvg({ value, size = 160, className }) {
	const t = useT();
	const matrix = (0, import_react.useMemo)(() => {
		const clean = value.trim();
		if (!clean) return null;
		try {
			const qr = import_lib.create(clean, { errorCorrectionLevel: "M" });
			const count = qr.modules.size;
			const parts = [];
			for (let r = 0; r < count; r++) for (let c = 0; c < count; c++) if (qr.modules.get(r, c)) parts.push(`M${c},${r}h1v1h-1z`);
			return {
				count,
				path: parts.join("")
			};
		} catch {
			return null;
		}
	}, [value]);
	if (!matrix) return null;
	const margin = 2;
	const viewSize = matrix.count + 4;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		role: "img",
		"aria-label": t("გაზიარებული ენის პასპორტის QR კოდი"),
		width: size,
		height: size,
		viewBox: `0 0 ${viewSize} ${viewSize}`,
		shapeRendering: "crispEdges",
		className,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
			width: viewSize,
			height: viewSize,
			fill: "#ffffff",
			rx: 1
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("g", {
			transform: `translate(${margin}, ${margin})`,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: matrix.path,
				fill: "#111116"
			})
		})]
	});
}
function PassportPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClientOnly, { fallback: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
		className: "mx-auto max-w-6xl px-4 py-8 lg:px-8",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "h-64 animate-pulse rounded-3xl luxury-card opacity-60",
			"aria-busy": "true"
		})
	}) });
}
var EXPIRY_OPTIONS = [
	{
		hours: 24,
		label: "24 საათი"
	},
	{
		hours: 168,
		label: "7 დღე"
	},
	{
		hours: 720,
		label: "30 დღე"
	},
	{
		hours: 2160,
		label: "90 დღე"
	}
];
function PassportWorkspace() {
	const t = useT();
	const { lang } = useUiLang();
	const auth = useAuth();
	const profile = useActiveProfile();
	const events = useLearningEvents(profile.id);
	const intelPrefs = useIntelligencePrefs(profile.id, profile.dailyGoalMin);
	const vocab = useMyVocab(profile.id);
	const lessons = useLifeLessons(profile.id);
	const missions = useMissionAttempts(profile.id);
	const progress = useProgress(profile.id);
	const passportSettings = usePassportSettings(profile.id, profile.name);
	const appeals = usePassportAppeals(profile.id);
	const runLoadCloud = useServerFn(loadCloudPassport);
	const runSaveProfile = useServerFn(saveCloudPassportProfile);
	const runSyncSnapshots = useServerFn(syncPassportSnapshots);
	const runSubmitAppeal = useServerFn(submitPassportAppeal);
	const runDeleteAppeal = useServerFn(deletePassportAppealCloud);
	const runCreateShare = useServerFn(createPassportShareLink);
	const runRevokeShare = useServerFn(revokePassportShareLink);
	const [peerFeedback, setPeerFeedback] = (0, import_react.useState)([]);
	const [shareLinks, setShareLinks] = (0, import_react.useState)([]);
	const [accessLogs, setAccessLogs] = (0, import_react.useState)([]);
	const [cloudLoaded, setCloudLoaded] = (0, import_react.useState)(false);
	const [syncing, setSyncing] = (0, import_react.useState)(false);
	const [recipientPreviewMode, setRecipientPreviewMode] = (0, import_react.useState)(false);
	const [showProfilePanel, setShowProfilePanel] = (0, import_react.useState)(false);
	const [showSharePanel, setShowSharePanel] = (0, import_react.useState)(false);
	const [draftName, setDraftName] = (0, import_react.useState)(passportSettings.displayName);
	const [draftHeadline, setDraftHeadline] = (0, import_react.useState)(passportSettings.headline);
	const [draftAvatarUrl, setDraftAvatarUrl] = (0, import_react.useState)(passportSettings.avatarUrl ?? "");
	const [draftLangs, setDraftLangs] = (0, import_react.useState)(passportSettings.targetLanguages);
	const [draftGoalInput, setDraftGoalInput] = (0, import_react.useState)("");
	const [draftGoals, setDraftGoals] = (0, import_react.useState)(passportSettings.nextGoals);
	const [shareScope, setShareScope] = (0, import_react.useState)(passportSettings.visibilityDefaults ?? DEFAULT_SHARE_SCOPE);
	const [shareLabel, setShareLabel] = (0, import_react.useState)("");
	const [shareExpiryHours, setShareExpiryHours] = (0, import_react.useState)(168);
	const [sharePasscode, setSharePasscode] = (0, import_react.useState)("");
	const [creatingShare, setCreatingShare] = (0, import_react.useState)(false);
	const [latestShareUrl, setLatestShareUrl] = (0, import_react.useState)(null);
	const [copiedUrl, setCopiedUrl] = (0, import_react.useState)(false);
	const [appealTarget, setAppealTarget] = (0, import_react.useState)(null);
	const [appealReason, setAppealReason] = (0, import_react.useState)("inaccurate_score");
	const [appealExplanation, setAppealExplanation] = (0, import_react.useState)("");
	const [appealExclude, setAppealExclude] = (0, import_react.useState)(true);
	const pulledRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		setDraftName(passportSettings.displayName);
		setDraftHeadline(passportSettings.headline);
		setDraftAvatarUrl(passportSettings.avatarUrl ?? "");
		setDraftLangs(passportSettings.targetLanguages);
		setDraftGoals(passportSettings.nextGoals);
		setShareScope(passportSettings.visibilityDefaults);
	}, [profile.id, passportSettings.updatedAt]);
	(0, import_react.useEffect)(() => {
		if (!auth.user) {
			pulledRef.current = null;
			setCloudLoaded(false);
			return;
		}
		const loadKey = `${auth.user.id}:${profile.id}`;
		if (pulledRef.current === loadKey) return;
		pulledRef.current = loadKey;
		(async () => {
			try {
				const res = await runLoadCloud({ data: { profileId: profile.id } });
				replacePassportState(profile.id, {
					...res.settings ? { settings: res.settings } : {},
					...res.snapshots.length > 0 ? { snapshots: res.snapshots } : {},
					...res.appeals.length > 0 ? { appeals: res.appeals } : {}
				});
				setShareLinks(res.shareLinks);
				setAccessLogs(res.accessLogs);
				setPeerFeedback(res.peerFeedback);
				setCloudLoaded(true);
			} catch {}
		})();
	}, [auth.user, profile.id]);
	const historicalSnapshots = (0, import_react.useMemo)(() => getPassportSnapshots(profile.id), [
		profile.id,
		events.length,
		lessons.length,
		missions.length,
		cloudLoaded
	]);
	const passport = (0, import_react.useMemo)(() => buildLanguagePassport({
		profile,
		settings: passportSettings,
		intelPrefs,
		events,
		vocab,
		lessons,
		missions,
		progress,
		peerFeedback,
		historicalSnapshots,
		appeals
	}), [
		profile,
		passportSettings,
		intelPrefs,
		events,
		vocab,
		lessons,
		missions,
		progress,
		peerFeedback,
		historicalSnapshots,
		appeals
	]);
	const ownerViewSnapshot = (0, import_react.useMemo)(() => buildShareablePassportSnapshot(passport, {
		targetLanguages: passport.targetLanguages,
		includeSummary: true,
		includeTimeline: true,
		includeSamples: true,
		includePeerFeedback: true,
		includeSelfReport: true,
		includeAppealsNote: true
	}, passportSettings.selectedSampleIds), [passport, passportSettings.selectedSampleIds]);
	const scopedRecipientSnapshot = (0, import_react.useMemo)(() => buildShareablePassportSnapshot(passport, shareScope, passportSettings.selectedSampleIds), [
		passport,
		shareScope,
		passportSettings.selectedSampleIds
	]);
	const appealsBySourceKey = (0, import_react.useMemo)(() => new Map(appeals.map((a) => [a.evidenceSourceKey, a])), [appeals]);
	const selectedSampleIds = (0, import_react.useMemo)(() => new Set(passportSettings.selectedSampleIds), [passportSettings.selectedSampleIds]);
	(0, import_react.useEffect)(() => {
		if (passport.evidenceTimeline.length > 0) upsertPassportSnapshots(profile.id, passport.evidenceTimeline);
	}, [profile.id, passport.evidenceTimeline]);
	const handleSaveProfile = async () => {
		const cleanLangs = draftLangs.length > 0 ? draftLangs : ["he"];
		const updated = updatePassportSettings(profile.id, {
			displayName: draftName.trim() || profile.name,
			headline: draftHeadline.trim().slice(0, 180),
			avatarUrl: draftAvatarUrl.trim() || null,
			targetLanguages: cleanLangs,
			nextGoals: draftGoals,
			visibilityDefaults: shareScope
		}, profile.name);
		setShowProfilePanel(false);
		if (auth.user) try {
			await runSaveProfile({ data: updated });
		} catch {}
		toast.success(t("პასპორტის პროფილი შენახულია"));
	};
	const handleToggleSample = async (sourceKey) => {
		const exists = passportSettings.selectedSampleIds.includes(sourceKey);
		const nextIds = exists ? passportSettings.selectedSampleIds.filter((id) => id !== sourceKey) : [...passportSettings.selectedSampleIds, sourceKey].slice(0, 50);
		const updated = updatePassportSettings(profile.id, { selectedSampleIds: nextIds }, profile.name);
		if (auth.user) runSaveProfile({ data: updated }).catch(() => {});
		toast.success(exists ? t("ნიმუში ამოიშალა") : t("ნიმუში ჩაირთო გაზიარებისთვის"));
	};
	const handleSyncCloud = async () => {
		if (!auth.user) return;
		setSyncing(true);
		try {
			await runSaveProfile({ data: passportSettings });
			if (passport.evidenceTimeline.length > 0) await runSyncSnapshots({ data: {
				profileId: profile.id,
				items: passport.evidenceTimeline.slice(0, 150)
			} });
			const cloud = await runLoadCloud({ data: { profileId: profile.id } });
			setShareLinks(cloud.shareLinks);
			setAccessLogs(cloud.accessLogs);
			toast.success(t("პასპორტი და ასლები სინქრონიზებულია"));
		} catch {
			toast.error(t("სინქრონიზაცია ვერ მოხერხდა"));
		} finally {
			setSyncing(false);
		}
	};
	const handleSubmitAppeal = async () => {
		if (!appealTarget) return;
		if (appealExplanation.trim().length < 5) {
			toast.error(t("გთხოვ დაწერო მინიმუმ 5 სიმბოლო განმარტებისთვის"));
			return;
		}
		savePassportAppeal(profile.id, {
			evidenceSourceKey: appealTarget.sourceKey,
			reason: appealReason,
			explanation: appealExplanation,
			excludeFromSummary: appealExclude
		});
		if (auth.user) try {
			await runSubmitAppeal({ data: {
				profileId: profile.id,
				evidenceSourceKey: appealTarget.sourceKey,
				reason: appealReason,
				explanation: appealExplanation,
				excludeFromSummary: appealExclude
			} });
		} catch {}
		setAppealTarget(null);
		setAppealExplanation("");
		toast.success(t("აპელაცია დაფიქსირდა"));
	};
	const handleCancelAppeal = async (evidenceSourceKey) => {
		removePassportAppeal(profile.id, evidenceSourceKey);
		if (auth.user) runDeleteAppeal({ data: {
			profileId: profile.id,
			evidenceSourceKey
		} }).catch(() => {});
		toast.success(t("აპელაცია გაუქმდა"));
	};
	const handleCreateShareLink = async () => {
		if (!auth.user) {
			toast.error(t("ონლაინ გაზიარების ბმულის შესაქმნელად შედი ანგარიშში"));
			return;
		}
		if (sharePasscode.trim().length > 0 && sharePasscode.trim().length < 4) {
			toast.error(t("პაროლი უნდა შეიცავდეს მინიმუმ 4 სიმბოლოს"));
			return;
		}
		setCreatingShare(true);
		try {
			const updatedSettings = updatePassportSettings(profile.id, { visibilityDefaults: shareScope }, profile.name);
			runSaveProfile({ data: updatedSettings }).catch(() => {});
			const res = await runCreateShare({ data: {
				profileId: profile.id,
				label: shareLabel.trim(),
				scope: shareScope,
				expiresInHours: shareExpiryHours,
				passcode: sharePasscode.trim() || void 0,
				snapshot: scopedRecipientSnapshot
			} });
			const fullUrl = `${window.location.origin}/passport/${res.shareToken}`;
			setLatestShareUrl(fullUrl);
			setShareLinks((prev) => [res.link, ...prev]);
			setSharePasscode("");
			setShareLabel("");
			toast.success(t("გაზიარების ბმული შეიქმნა"));
		} catch {
			toast.error(t("გაზიარების ბმულის შექმნა ვერ მოხერხდა"));
		} finally {
			setCreatingShare(false);
		}
	};
	const handleRevokeShareLink = async (linkId) => {
		try {
			const res = await runRevokeShare({ data: { linkId } });
			setShareLinks((prev) => prev.map((l) => l.id === linkId ? {
				...l,
				revokedAt: res.revokedAt
			} : l));
			toast.success(t("გაზიარების ბმული გაუქმდა"));
		} catch {
			toast.error(t("ბმულის გაუქმება ვერ მოხერხდა"));
		}
	};
	const handleExportJson = () => {
		const payload = {
			exportedAt: (/* @__PURE__ */ new Date()).toISOString(),
			passport,
			recipientSnapshotPreview: scopedRecipientSnapshot,
			immutableSnapshots: historicalSnapshots
		};
		const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
		const url = URL.createObjectURL(blob);
		const a = document.createElement("a");
		a.href = url;
		a.download = `linguavision-passport-${profile.id}-${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.json`;
		a.click();
		URL.revokeObjectURL(url);
		toast.success(t("პასპორტის JSON ექსპორტი ჩამოიტვირთა"));
	};
	const copyShareUrl = async () => {
		if (!latestShareUrl) return;
		try {
			await navigator.clipboard.writeText(latestShareUrl);
			setCopiedUrl(true);
			setTimeout(() => setCopiedUrl(false), 2e3);
			toast.success(t("ბმული დაკოპირდა"));
		} catch {
			toast.error(t("კოპირება ვერ მოხერხდა"));
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		dir: lang === "he" ? "rtl" : "ltr",
		className: "mx-auto max-w-6xl space-y-6 px-4 py-6 pb-24 sm:px-6 lg:px-8 lg:py-8 print:max-w-none print:p-0 print:pb-0",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "flex flex-wrap items-end justify-between gap-4 border-b border-border/70 pb-5 print:hidden",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0 space-y-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "inline-flex items-center gap-2 rounded-xl border border-primary/25 bg-primary/10 px-3 py-1 text-xs font-medium text-primary",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileCheckCorner, { className: "h-3.5 w-3.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("პორტატული სწავლის პორტფოლიო") })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "font-display text-3xl font-bold tracking-tight sm:text-4xl",
							children: t("დამოწმებული ენის პასპორტი")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "max-w-2xl text-sm leading-relaxed text-muted-foreground",
							children: t("მტკიცებულებაზე დაფუძნებული პორტფოლიო — ნაგულისხმევად პირადია. გააზიარე მხოლოდ შენ მიერ შერჩეული სექციები და ვადა.")
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							size: "sm",
							variant: recipientPreviewMode ? "default" : "outline",
							onClick: () => setRecipientPreviewMode((v) => !v),
							className: "min-h-10 rounded-xl",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: recipientPreviewMode ? t("მფლობელის ხედზე დაბრუნება") : t("მიმღების წინასწარი ხედი") })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							size: "sm",
							variant: "outline",
							onClick: () => setShowProfilePanel((v) => !v),
							className: "min-h-10 rounded-xl",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("პროფილი და ნიმუშები") })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							size: "sm",
							onClick: () => setShowSharePanel((v) => !v),
							className: "min-h-10 rounded-xl bg-gold text-primary-foreground shadow-glow",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Share2, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("გაზიარება და კონტროლი") })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							size: "sm",
							variant: "outline",
							onClick: () => window.print(),
							className: "min-h-10 rounded-xl",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Printer, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("ბეჭდვა / PDF") })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							size: "sm",
							variant: "outline",
							onClick: handleExportJson,
							className: "min-h-10 rounded-xl",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("ექსპორტი") })]
						}),
						auth.user && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							size: "sm",
							variant: "ghost",
							disabled: syncing,
							onClick: () => void handleSyncCloud(),
							className: "min-h-10 rounded-xl",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cloud, { className: cn("h-4 w-4 text-primary", syncing && "animate-pulse") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("სინქრონიზაცია") })]
						})
					]
				})]
			}),
			showProfilePanel && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				"aria-label": t("პასპორტის პროფილის რედაქტირება"),
				className: "space-y-5 rounded-3xl luxury-card border-primary/35 p-5 sm:p-6 print:hidden",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-lg font-bold",
							children: t("პასპორტის იდენტობა და მიზნები")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							size: "icon",
							variant: "ghost",
							onClick: () => setShowProfilePanel(false),
							"aria-label": t("დახურვა"),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" })
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-4 sm:grid-cols-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "space-y-1.5 text-xs",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-medium text-foreground",
									children: t("სახელი პორტფოლიოში")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									value: draftName,
									onChange: (e) => setDraftName(e.target.value),
									placeholder: profile.name,
									maxLength: 100
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "space-y-1.5 text-xs",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-medium text-foreground",
									children: t("მოკლე აღწერა / მიმართულება")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									value: draftHeadline,
									onChange: (e) => setDraftHeadline(e.target.value),
									placeholder: t("მაგ.: ყოველდღიური ებრაული და სამუშაო კომუნიკაცია"),
									maxLength: 180
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "space-y-1.5 text-xs sm:col-span-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-medium text-foreground",
									children: t("არჩევითი ფოტოს ბმული (https://)")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									value: draftAvatarUrl,
									onChange: (e) => setDraftAvatarUrl(e.target.value),
									placeholder: "https://..."
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-medium text-foreground",
							children: t("პასპორტში ასახული ენები")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex flex-wrap gap-2",
							children: ["he", "en"].map((l) => {
								const checked = draftLangs.includes(l);
								return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									"aria-pressed": checked,
									onClick: () => setDraftLangs((prev) => prev.includes(l) ? prev.length > 1 ? prev.filter((x) => x !== l) : prev : [...prev, l]),
									className: cn("rounded-xl border px-3 py-1.5 text-xs font-medium transition-colors", checked ? "border-primary bg-primary/15 text-foreground" : "border-border bg-secondary/50 text-muted-foreground"),
									children: l === "he" ? "עברית (Hebrew)" : "English"
								}, l);
							})
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-medium text-foreground",
								children: t("განვითარების მიზნები")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									value: draftGoalInput,
									onChange: (e) => setDraftGoalInput(e.target.value),
									placeholder: t("მაგ.: 3-წუთიანი დიალოგი მინიშნებების გარეშე"),
									maxLength: 140
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									type: "button",
									size: "sm",
									variant: "outline",
									disabled: !draftGoalInput.trim() || draftGoals.length >= 8,
									onClick: () => {
										setDraftGoals((prev) => [...prev, draftGoalInput.trim()]);
										setDraftGoalInput("");
									},
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("დამატება") })]
								})]
							}),
							draftGoals.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex flex-wrap gap-2 pt-1",
								children: draftGoals.map((g, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "inline-flex items-center gap-1.5 rounded-xl border border-border bg-secondary px-2.5 py-1 text-xs",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: g }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										"aria-label": t("წაშლა"),
										onClick: () => setDraftGoals((prev) => prev.filter((_, idx) => idx !== i)),
										className: "text-muted-foreground hover:text-destructive",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-3 w-3" })
									})]
								}, i))
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2 border-t border-border/60 pt-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-semibold text-foreground",
								children: t("ნამუშევრების ნიმუშების თანხმობა")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-muted-foreground",
								children: t("მხოლოდ აქ მონიშნული ნიმუშები გამოჩნდება გაზიარებისას. პირადი ჩატები, ხმოვანი ჩანაწერები და წყარო-დოკუმენტები არასოდეს იზიარება.")
							}),
							passport.workSamples.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs italic text-subtle",
								children: t("წერითი ან მისიის ნიმუშები ჯერ არ არის.")
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "space-y-2",
								children: passport.workSamples.slice(0, 12).map((ws) => {
									const chosen = selectedSampleIds.has(ws.sourceKey);
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
										className: "flex items-start justify-between gap-3 rounded-xl border border-border bg-secondary/40 p-3 text-xs",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												dir: "auto",
												className: "font-medium text-foreground",
												children: ws.taskContext
											}), ws.sampleExcerpt && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												dir: "auto",
												className: "mt-1 line-clamp-2 text-muted-foreground",
												children: ws.sampleExcerpt
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
											checked: chosen,
											onCheckedChange: () => void handleToggleSample(ws.sourceKey)
										})]
									}, ws.sourceKey);
								})
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex justify-end gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "ghost",
							size: "sm",
							onClick: () => setShowProfilePanel(false),
							children: t("გაუქმება")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							size: "sm",
							className: "bg-gold text-primary-foreground",
							onClick: () => void handleSaveProfile(),
							children: t("შენახვა")
						})]
					})
				]
			}),
			showSharePanel && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				"aria-label": t("კონფიდენციალური გაზიარების პარამეტრები"),
				className: "space-y-5 rounded-3xl luxury-card border-primary/35 p-5 sm:p-6 print:hidden",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-start justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-lg font-bold",
							children: t("გაზიარების ფარგლები, ვადა და გაუქმება")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-xs text-muted-foreground",
							children: t("ბმული იძლევა წვდომას მხოლოდ შერჩეულ სნეფშოტზე (noindex), არა შენს მთელ ანგარიშზე. შეგიძლია ნებისმიერ დროს გააუქმო.")
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							size: "icon",
							variant: "ghost",
							onClick: () => setShowSharePanel(false),
							"aria-label": t("დახურვა"),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" })
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-4 md:grid-cols-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2.5 rounded-2xl luxury-surface p-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-semibold uppercase tracking-wider text-primary",
									children: t("რა გამოჩნდეს გაზიარებულ ბმულში")
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "flex items-center justify-between gap-2 text-xs",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("უნარებისა და ენების შეჯამება") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
										checked: shareScope.includeSummary,
										onCheckedChange: (v) => setShareScope((s) => ({
											...s,
											includeSummary: v
										}))
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "flex items-center justify-between gap-2 text-xs",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("მტკიცებულებების ქრონოლოგია") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
										checked: shareScope.includeTimeline,
										onCheckedChange: (v) => setShareScope((s) => ({
											...s,
											includeTimeline: v
										}))
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "flex items-center justify-between gap-2 text-xs",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
										t("ჩემ მიერ დამტკიცებული ნიმუშები"),
										" (",
										passportSettings.selectedSampleIds.length,
										")"
									] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
										checked: shareScope.includeSamples,
										onCheckedChange: (v) => setShareScope((s) => ({
											...s,
											includeSamples: v
										}))
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "flex items-center justify-between gap-2 text-xs",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("პარტნიორების უკუკავშირი") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
										checked: shareScope.includePeerFeedback,
										onCheckedChange: (v) => setShareScope((s) => ({
											...s,
											includePeerFeedback: v
										}))
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "flex items-center justify-between gap-2 text-xs",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("თვითშეფასებული დონე") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
										checked: shareScope.includeSelfReport,
										onCheckedChange: (v) => setShareScope((s) => ({
											...s,
											includeSelfReport: v
										}))
									})]
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-3 rounded-2xl luxury-surface p-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-semibold uppercase tracking-wider text-primary",
									children: t("ვადა და დაცვა")
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "block space-y-1 text-xs",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("ბმულის ეტიკეტი (მხოლოდ შენთვის)") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										value: shareLabel,
										onChange: (e) => setShareLabel(e.target.value),
										placeholder: t("მაგ.: მასწავლებლისთვის ან გასაუბრებისთვის"),
										maxLength: 120
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-2 gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "space-y-1 text-xs",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("მოქმედების ვადა") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
											value: shareExpiryHours,
											onChange: (e) => setShareExpiryHours(Number(e.target.value)),
											className: "h-9 w-full rounded-xl border border-border bg-background px-2.5 text-xs",
											children: EXPIRY_OPTIONS.map((opt) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: opt.hours,
												children: t(opt.label)
											}, opt.hours))
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "space-y-1 text-xs",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("პაროლი (არასავალდებულო, ≥4)") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											type: "password",
											value: sharePasscode,
											onChange: (e) => setSharePasscode(e.target.value),
											placeholder: "••••",
											maxLength: 64
										})]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap gap-2 pt-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										type: "button",
										size: "sm",
										variant: "outline",
										onClick: () => setRecipientPreviewMode(true),
										className: "rounded-xl",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("მიმღების ზუსტი ხედის შემოწმება") })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										type: "button",
										size: "sm",
										disabled: creatingShare || !auth.user,
										onClick: () => void handleCreateShareLink(),
										className: "rounded-xl bg-gold text-primary-foreground shadow-glow",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeyRound, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("დროებითი ბმულის შექმნა") })]
									})]
								}),
								!auth.user && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-start gap-2 rounded-xl border border-amber-500/35 bg-amber-500/10 p-2.5 text-xs text-foreground",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "mt-0.5 h-4 w-4 shrink-0 text-amber-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: t("ონლაინ გაზიარების და QR ბმულის შესაქმნელად საჭიროა ანგარიშში შესვლა. ბეჭდვა/PDF და JSON ექსპორტი მუშაობს ავტორიზაციის გარეშეც.") }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
											to: "/auth",
											className: "inline-block font-semibold text-primary hover:underline",
											children: [t("ანგარიშში შესვლა"), " →"]
										})]
									})]
								})
							]
						})]
					}),
					latestShareUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-5 rounded-2xl border border-verified/40 bg-verified/10 p-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(QrCodeSvg, {
							value: latestShareUrl,
							size: 136,
							className: "shrink-0 rounded-xl border border-border bg-white p-1"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0 flex-1 space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-semibold text-verified",
								children: t("ახალი გაზიარების ბმული მზადაა (სრული ტოკენი მხოლოდ ახლა ჩანს)")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
									className: "min-w-0 flex-1 break-all rounded-xl border border-border bg-background px-3 py-2 text-xs text-foreground",
									children: latestShareUrl
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									size: "sm",
									variant: "outline",
									onClick: () => void copyShareUrl(),
									className: "rounded-xl",
									children: [copiedUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-3.5 w-3.5 text-verified" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("კოპირება") })]
								})]
							})]
						})]
					}),
					shareLinks.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs font-semibold uppercase tracking-wider text-subtle",
							children: [
								t("გაზიარებული ბმულები"),
								" (",
								shareLinks.length,
								")"
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "space-y-2",
							children: shareLinks.map((lnk) => {
								const expired = Date.parse(lnk.expiresAt) <= Date.now();
								const revoked = Boolean(lnk.revokedAt);
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-secondary/40 px-3.5 py-2.5 text-xs",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0 space-y-0.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "font-medium text-foreground",
											children: [
												lnk.label || lnk.tokenPrefix,
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "font-mono text-[11px] text-subtle",
													children: [
														"(",
														lnk.tokenPrefix,
														"…)"
													]
												})
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-[11px] text-muted-foreground tabular-nums",
											children: [
												revoked ? t("გაუქმებულია") : expired ? t("ვადაგასულია") : t("აქტიურია"),
												" ",
												"· ",
												t("ნახვები:"),
												" ",
												lnk.accessCount,
												lnk.hasPasscode ? ` · ${t("პაროლით დაცული")}` : ""
											]
										})]
									}), !revoked && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										size: "sm",
										variant: "ghost",
										onClick: () => void handleRevokeShareLink(lnk.id),
										className: "h-8 rounded-lg text-xs text-destructive hover:bg-destructive/10",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("გაუქმება") })]
									})]
								}, lnk.id);
							})
						})]
					}),
					accessLogs.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2 border-t border-border/60 pt-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-semibold uppercase tracking-wider text-subtle",
							children: t("წვდომის აუდიტის ჩანაწერები")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "space-y-1 text-[11px] text-muted-foreground",
							children: accessLogs.slice(0, 8).map((log) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "flex items-center justify-between gap-2 tabular-nums",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									log.outcome,
									" ",
									log.viewerHint ? `· ${log.viewerHint}` : ""
								] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: new Date(log.accessedAt).toLocaleString() })]
							}, log.id))
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PassportPortfolioView, {
				snapshot: recipientPreviewMode ? scopedRecipientSnapshot : ownerViewSnapshot,
				isOwner: !recipientPreviewMode,
				isRecipientPreview: recipientPreviewMode,
				appealsBySourceKey,
				selectedSampleIds,
				onOpenAppeal: (item) => {
					setAppealTarget(item);
					setAppealReason("inaccurate_score");
					setAppealExplanation("");
					setAppealExclude(true);
				},
				onCancelAppeal: (key) => void handleCancelAppeal(key),
				onToggleSample: (key) => void handleToggleSample(key)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
				open: Boolean(appealTarget),
				onOpenChange: (o) => !o && setAppealTarget(null),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
					className: "sm:max-w-md",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
							className: "font-display",
							children: t("მტკიცებულების გასაჩივრება ან კორექტირება")
						}) }),
						appealTarget && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-4 text-xs",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl border border-border bg-secondary/40 p-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										dir: "auto",
										className: "font-semibold text-foreground",
										children: appealTarget.taskContext
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 text-muted-foreground",
										children: appealTarget.resultSummary
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "block space-y-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-medium text-foreground",
										children: t("გასაჩივრების მიზეზი")
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
										value: appealReason,
										onChange: (e) => setAppealReason(e.target.value),
										className: "h-9 w-full rounded-xl border border-border bg-background px-2.5 text-xs",
										children: Object.keys(APPEAL_REASON_LABEL_KEY).map((reason) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: reason,
											children: t(APPEAL_REASON_LABEL_KEY[reason])
										}, reason))
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "block space-y-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-medium text-foreground",
										children: t("განმარტება")
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
										value: appealExplanation,
										onChange: (e) => setAppealExplanation(e.target.value),
										placeholder: t("აღწერე რატომ არის შედეგი უზუსტო ან ტექნიკურად ხარვეზიანი..."),
										rows: 3,
										maxLength: 1e3
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "flex items-center justify-between gap-2 rounded-xl border border-border bg-secondary/30 p-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("გამორიცხე უნარების შეჯამებიდან განხილვამდე") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
										checked: appealExclude,
										onCheckedChange: setAppealExclude
									})]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "ghost",
							size: "sm",
							onClick: () => setAppealTarget(null),
							children: t("გაუქმება")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							size: "sm",
							className: "bg-gold text-primary-foreground",
							onClick: () => void handleSubmitAppeal(),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("აპელაციის გაგზავნა") })]
						})] })
					]
				})
			})
		]
	});
}
//#endregion
export { PassportWorkspace, PassportPage as component };
