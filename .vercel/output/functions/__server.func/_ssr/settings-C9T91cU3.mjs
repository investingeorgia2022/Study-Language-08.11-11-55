import { o as __toESM } from "../_runtime.mjs";
import { C as ClientOnly } from "../_libs/@tanstack/react-router+[...].mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { g as require_jsx_runtime } from "../_libs/@radix-ui/react-checkbox+[...].mjs";
import { t as useServerFn } from "./useServerFn-CrZF2pjq.mjs";
import { c as useT } from "./i18n-DpByRiPL.mjs";
import { A as getLearningEvents, C as clearAllPassportData, M as getPassportSettings, N as getPassportSnapshots, S as clearAllIntelligence, j as getPassportAppeals, k as getIntelligencePrefs } from "./passport-Dc3nveY2.mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { Gt as Download, dt as LogOut, ln as Check, m as Trash2 } from "../_libs/lucide-react.mjs";
import { t as supabase } from "./client-Bfdk5EIj.mjs";
import { t as Button } from "./button-Bw0yELZO.mjs";
import { m as useActiveProfile } from "./profiles-CMjFNETm.mjs";
import { i as getVocab, n as clearUnavailable } from "./vocab-DSQQjjdV.mjs";
import { t as Switch } from "./switch-FKj4OYXN.mjs";
import { r as useAuth } from "./auth-Ji5LT-8T.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as usePinGuard } from "./PinGuard-BBifGWDH.mjs";
import { t as deleteCloudIntelligence } from "./intelligence.functions-BlSM56uq.mjs";
import { a as useSettings, i as setSettings } from "./settings-CaKnb7jx.mjs";
import { n as deleteCloudPassportData } from "./passport.functions-6X4UeMTc.mjs";
import { i as currentPalette, n as applyPalette } from "./theme-CGgTA9LS.mjs";
import { c as clearAllTutorData, d as deleteCloudTutorData, g as getTutorSessions, h as getTutorPrefs, m as getTutorMemories } from "./tutor.functions-Dk9JZWlO.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/settings-C9T91cU3.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var OPTIONS = [
	{
		id: "slate",
		label: "გრაფიტი და ოქრო",
		swatch: [
			"#101115",
			"#E8C783",
			"#1B1C22"
		]
	},
	{
		id: "ocean",
		label: "ღრმა ოკეანე",
		swatch: [
			"#13233a",
			"#6fb3dc",
			"#e6eef5"
		]
	},
	{
		id: "emerald",
		label: "ზურმუხტი",
		swatch: [
			"#13261f",
			"#5fc39a",
			"#e5f1ec"
		]
	},
	{
		id: "mono",
		label: "მონოქრომი",
		swatch: [
			"#1f1f1f",
			"#e8e8e8",
			"#8a8a8a"
		]
	},
	{
		id: "original",
		label: "ორიგინალი (ფერადი)",
		swatch: [
			"#1b1838",
			"#f0c050",
			"#b57edc"
		]
	}
];
function PalettePicker() {
	const t = useT();
	const [active, setActive] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		setActive(currentPalette());
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		role: "radiogroup",
		"aria-label": t("ფერები"),
		className: "grid grid-cols-2 gap-3 sm:grid-cols-3",
		children: OPTIONS.map((o) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			type: "button",
			role: "radio",
			"aria-checked": active === o.id,
			onClick: () => {
				applyPalette(o.id);
				setActive(o.id);
			},
			className: cn("press relative flex flex-col gap-3 rounded-2xl border p-4 text-left transition-colors", active === o.id ? "border-primary bg-primary/10" : "bg-card/50 hover:bg-secondary"),
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "flex",
					children: o.swatch.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "-mr-2 h-7 w-7 rounded-full border-2 border-background",
						style: { background: c }
					}, c))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-sm font-medium",
					children: t(o.label)
				}),
				active === o.id && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "absolute right-3 top-3 h-4 w-4 text-primary" })
			]
		}, o.id))
	});
}
var TOGGLES = [
	{
		key: "aiConsent",
		title: "AI დამუშავება",
		text: "უცნობი სიტყვები იგზავნება AI თარგმნის სერვისზე. გამორთვისას მუშაობს მხოლოდ ჩაშენებული ლექსიკონი."
	},
	{
		key: "historyConsent",
		title: "კითხვის ისტორიის შენახვა",
		text: "ამ ბრაუზერში დაიმახსოვრებს ბოლო ტექსტს და პოზიციას. გამორთვისას ისტორია იშლება."
	},
	{
		key: "showTranslation",
		title: "თარგმანი სიტყვის ზემოთ",
		text: "აქტიური სიტყვის თარგმანი ჩანს პირდაპირ მის ზემოთ."
	}
];
function SettingsPage() {
	const t = useT();
	const s = useSettings();
	const auth = useAuth();
	const profile = useActiveProfile();
	const runDeleteCloud = useServerFn(deleteCloudIntelligence);
	const runDeleteCloudTutor = useServerFn(deleteCloudTutorData);
	const runDeleteCloudPassport = useServerFn(deleteCloudPassportData);
	const { guard, dialog } = usePinGuard();
	const exportData = () => {
		const payload = {
			exportedAt: (/* @__PURE__ */ new Date()).toISOString(),
			settings: s,
			vocabulary: getVocab(),
			intelligence: {
				preferences: getIntelligencePrefs(profile.id),
				events: getLearningEvents(profile.id)
			},
			tutor: {
				preferences: getTutorPrefs(profile.id),
				memories: getTutorMemories(profile.id),
				sessions: getTutorSessions(profile.id)
			},
			passport: {
				settings: getPassportSettings(profile.id, profile.name),
				appeals: getPassportAppeals(profile.id),
				snapshots: getPassportSnapshots(profile.id)
			}
		};
		const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
		const a = document.createElement("a");
		a.href = URL.createObjectURL(blob);
		a.download = "linguavision-data.json";
		a.click();
		URL.revokeObjectURL(a.href);
	};
	const deleteAll = async () => {
		if (!confirm(t("წაიშალოს ყველა მონაცემი ამ ბრაუზერიდან?"))) return;
		if (auth.user) await Promise.allSettled([
			runDeleteCloud({ data: {} }),
			runDeleteCloudTutor({ data: {} }),
			runDeleteCloudPassport({ data: {} })
		]);
		[
			"lv.vocab",
			"lv.history",
			"lv.settings",
			"lv.intelligence.events.v1",
			"lv.intelligence.prefs.v1",
			"lv.tutor.memories.v1",
			"lv.tutor.sessions.v1",
			"lv.tutor.prefs.v1",
			"lv.passport.v1"
		].forEach((k) => localStorage.removeItem(k));
		clearAllIntelligence();
		clearAllTutorData();
		clearAllPassportData();
		toast.success(t("მონაცემები წაიშალა"));
		window.location.reload();
	};
	const signOut = async () => {
		const { error } = await supabase.auth.signOut();
		if (error) {
			toast.error(t("ვერ მოხერხდა: {m}", { m: error.message }));
			return;
		}
		toast.success(t("ანგარიშიდან გამოხვედი"));
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto max-w-3xl px-4 py-8 lg:px-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "font-display text-4xl font-bold tracking-tight",
				children: t("პარამეტრები")
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-muted-foreground",
				children: t("ყველა მონაცემი ამჟამად ინახება მხოლოდ ამ მოწყობილობაზე.")
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-7",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mb-3 font-display text-xl font-semibold text-foreground",
					children: t("კონფიდენციალურობა და AI")
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "space-y-3",
					children: TOGGLES.map((o) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "grid cursor-pointer grid-cols-[minmax(0,1fr)_auto] items-center gap-4 rounded-2xl luxury-card p-5 transition-colors hover:border-primary/25",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block font-semibold text-foreground",
								children: t(o.title)
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "mt-1 block text-sm leading-relaxed text-muted-foreground",
								children: t(o.text)
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
							checked: s[o.key],
							onCheckedChange: (v) => {
								const apply = () => {
									setSettings({ [o.key]: v });
									if (o.key === "aiConsent") clearUnavailable();
								};
								if (o.key === "showTranslation") apply();
								else guard(apply);
							}
						})]
					}, o.key))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClientOnly, { fallback: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mt-8 h-48 rounded-3xl luxury-card opacity-60" }) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-8 rounded-3xl luxury-card p-5 sm:p-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-xl font-semibold text-foreground",
						children: t("გარეგნობა")
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-xs font-medium uppercase tracking-wider text-primary",
						children: t("ფერები")
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 mb-4 text-sm text-muted-foreground",
						children: t("აირჩიე აპის ფერთა პალიტრა. მუქი და ნათელი რეჟიმი ორივე მუშაობს.")
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PalettePicker, {})
				]
			}),
			auth.user && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-8 rounded-3xl luxury-card p-5 sm:p-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-xl font-semibold text-foreground",
						children: t("ანგარიში")
					}),
					auth.user.email && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-sm text-muted-foreground",
						children: auth.user.email
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-4",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							variant: "outline",
							className: "rounded-xl",
							onClick: () => void signOut(),
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, {}),
								" ",
								t("ანგარიშიდან გასვლა")
							]
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-8 rounded-3xl luxury-card p-5 sm:p-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-xl font-semibold text-foreground",
					children: t("მონაცემების მართვა")
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4 flex flex-wrap gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						variant: "outline",
						className: "rounded-xl",
						onClick: exportData,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, {}),
							" ",
							t("მონაცემების ექსპორტი")
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						variant: "destructive",
						className: "rounded-xl",
						onClick: () => guard(() => void deleteAll()),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, {}),
							" ",
							t("ყველაფრის წაშლა")
						]
					})]
				})]
			}),
			dialog
		]
	});
}
//#endregion
export { SettingsPage as component };
