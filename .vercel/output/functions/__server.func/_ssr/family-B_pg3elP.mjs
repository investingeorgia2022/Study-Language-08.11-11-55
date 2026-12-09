import { o as __toESM } from "../_runtime.mjs";
import { C as ClientOnly, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { g as require_jsx_runtime } from "../_libs/@radix-ui/react-checkbox+[...].mjs";
import { c as useT } from "./i18n-DpByRiPL.mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { D as ShieldCheck, Lt as FileCheckCorner, Sn as Bell, U as Plus, c as UserRound, ft as Lock, m as Trash2, s as Users } from "../_libs/lucide-react.mjs";
import { t as Button } from "./button-Bw0yELZO.mjs";
import { c as removeProfile, h as useFamily, l as setActive, m as useActiveProfile, o as lastDays, p as updateProfile, t as addChild, u as setPin } from "./profiles-CMjFNETm.mjs";
import { t as Input } from "./input-BMa0P1yt.mjs";
import { t as Switch } from "./switch-FKj4OYXN.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as usePinGuard } from "./PinGuard-BBifGWDH.mjs";
import { t as Dropdown } from "./Dropdown-1hUXRQLw.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/family-B_pg3elP.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var AGES = [
	"4-7",
	"8-12",
	"13-17"
];
var PERMS = [
	{
		key: "aiTeacher",
		label: "AI მასწავლებელი"
	},
	{
		key: "library",
		label: "რელიგიური ბიბლიოთეკა"
	},
	{
		key: "screen",
		label: "ეკრანის თარგმნა"
	}
];
function FamilyPage() {
	const t = useT();
	const fam = useFamily();
	const active = useActiveProfile();
	const [name, setName] = (0, import_react.useState)("");
	const [age, setAge] = (0, import_react.useState)("8-12");
	const { guard, dialog } = usePinGuard();
	const [pinInput, setPinInput] = (0, import_react.useState)("");
	const isParent = active.kind === "parent";
	const switchTo = (id) => {
		if (id === "parent") guard(() => setActive(id));
		else setActive(id);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto max-w-5xl px-4 py-8 lg:px-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
				className: "font-display text-4xl font-bold tracking-tight md:text-5xl",
				children: [
					t("ოჯახის"),
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-gold",
						children: t("პროფილები")
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-2 text-muted-foreground",
				children: [
					t("აქტიური პროფილი:"),
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", {
						className: "text-foreground",
						children: t(active.name)
					}),
					t(". ყველა მონაცემი ამ მოწყობილობაზე ინახება; მდებარეობას არ ვაკონტროლებთ.")
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 flex flex-wrap items-center gap-2",
				children: [fam.profiles.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					onClick: () => switchTo(p.id),
					className: cn("flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-all", p.id === active.id ? "bg-gold text-primary-foreground shadow-glow" : "luxury-surface text-muted-foreground hover:border-primary/35 hover:text-foreground"),
					children: [
						p.kind === "parent" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "h-4 w-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserRound, { className: "h-4 w-4" }),
						" ",
						t(p.name)
					]
				}, p.id)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					asChild: true,
					size: "sm",
					variant: "outline",
					className: "ms-auto rounded-full",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/passport",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileCheckCorner, { className: "h-4 w-4 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("ენის პასპორტი") })]
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClientOnly, {}),
			!isParent ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-8 space-y-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Report, { p: active }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClientOnly, {})]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-8 space-y-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-4 md:grid-cols-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-3xl luxury-card p-5 sm:p-6",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-xl font-semibold",
								children: t("ბავშვის დამატება")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-3.5 flex flex-wrap gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										value: name,
										onChange: (e) => setName(e.target.value),
										placeholder: t("სახელი"),
										className: "min-w-0 flex-1"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dropdown, {
										label: t("ასაკი"),
										value: age,
										onChange: setAge,
										className: "rounded-xl",
										options: AGES.map((a) => ({
											value: a,
											label: `${a} ${t("წ.")}`
										}))
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										className: "rounded-xl bg-gold",
										disabled: !name.trim(),
										onClick: () => {
											addChild(name.trim(), age);
											setName("");
											toast.success(t("პროფილი დაემატა"));
										},
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, {}),
											" ",
											t("დამატება")
										]
									})
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-3xl luxury-card p-5 sm:p-6",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
									className: "flex items-center gap-2 font-display text-xl font-semibold",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "h-5 w-5 text-primary" }),
										" ",
										t("მშობლის PIN")
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 text-sm text-muted-foreground",
									children: t("ბავშვი მშობლის პროფილზე PIN-ის გარეშე ვერ გადავა.")
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-3.5 flex gap-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											inputMode: "numeric",
											maxLength: 6,
											value: pinInput,
											onChange: (e) => setPinInput(e.target.value.replace(/\D/g, "")),
											placeholder: fam.pin ? "••••" : t("4–6 ციფრი")
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											className: "rounded-xl",
											disabled: pinInput.length < 4,
											onClick: () => guard(() => {
												setPin(pinInput);
												setPinInput("");
												toast.success(t("PIN შენახულია"));
											}),
											children: t("შენახვა")
										}),
										fam.pin && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											variant: "ghost",
											onClick: () => guard(() => setPin(null)),
											children: t("მოხსნა")
										})
									]
								})
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClientOnly, {}),
					fam.profiles.filter((p) => p.kind === "child").length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-muted-foreground",
						children: t("ბავშვის პროფილი ჯერ არ არის.")
					}),
					fam.profiles.filter((p) => p.kind === "child").map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-5 rounded-3xl luxury-card p-5 sm:p-6",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 border-b border-border/60 pb-3.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
									className: "truncate font-display text-2xl font-semibold",
									children: [
										t(p.name),
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-sm font-normal text-muted-foreground",
											children: [
												"(",
												p.ageGroup,
												" ",
												t("წ.)")
											]
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "icon",
									variant: "ghost",
									className: "rounded-full text-muted-foreground hover:text-destructive",
									"aria-label": t("წაშლა"),
									onClick: () => guard(() => {
										if (confirm(t("წაიშალოს {name}?", { name: p.name }))) removeProfile(p.id);
									}),
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-4 w-4" })
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Report, { p }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClientOnly, {}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid gap-3 sm:grid-cols-2 lg:grid-cols-4",
								children: [PERMS.map((perm) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "flex items-center justify-between gap-2 rounded-xl border border-border/60 bg-background-alt/75 px-3.5 py-2.5 text-sm",
									children: [t(perm.label), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
										checked: p.permissions[perm.key],
										onCheckedChange: (v) => guard(() => updateProfile(p.id, { permissions: {
											...p.permissions,
											[perm.key]: v
										} }))
									})]
								}, perm.key)), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "flex items-center justify-between gap-2 rounded-xl border border-border/60 bg-background-alt/75 px-3.5 py-2.5 text-sm",
									children: [t("დღიური მიზანი"), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dropdown, {
										label: t("დღიური მიზანი"),
										value: String(p.dailyGoalMin),
										onChange: (v) => {
											const m = Number(v);
											guard(() => updateProfile(p.id, { dailyGoalMin: m }));
										},
										className: "h-8",
										options: [
											"5",
											"10",
											"15",
											"20",
											"30"
										].map((m) => ({
											value: m,
											label: `${m} ${t("წთ")}`
										}))
									})]
								})]
							})
						]
					}, p.id)),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "flex items-center gap-2 text-xs text-muted-foreground",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-4 w-4 text-verified" }),
							" ",
							t("ბავშვის პროფილზე AI მასწავლებელი ავტომატურად ასაკისთვის შესაფერის რეჟიმში მუშაობს.")
						]
					})
				]
			}),
			dialog
		]
	});
}
function Report({ p }) {
	const t = useT();
	const days = lastDays(p, 7);
	const max = Math.max(1, ...days.map((d) => d.stat.seconds));
	const today = days[days.length - 1].stat;
	const week = days.reduce((a, d) => ({
		seconds: a.seconds + d.stat.seconds,
		words: a.words + d.stat.words,
		reviews: a.reviews + d.stat.reviews
	}), {
		seconds: 0,
		words: 0,
		reviews: 0
	});
	const goalPct = Math.min(100, Math.round(today.seconds / 60 / p.dailyGoalMin * 100));
	const inactiveDays = p.lastActive ? Math.floor((Date.now() - p.lastActive) / 864e5) : null;
	const strong = week.reviews >= week.words ? t("გამეორება") : t("ახალი სიტყვები");
	const weak = week.reviews >= week.words ? t("ახალი სიტყვების დამატება") : t("გამეორება");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-2xl border border-border/70 bg-background-alt/70 p-4 sm:p-5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-3 flex flex-wrap items-center justify-between gap-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs font-semibold uppercase tracking-wider text-primary",
				children: t("სტატისტიკა")
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs text-muted-foreground",
				children: t("ბოლო 7 დღე — კითხვის წუთები")
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-5 md:grid-cols-[minmax(0,1fr)_260px]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex h-36 items-end gap-2.5 rounded-xl border border-border/50 bg-background/40 px-3 pb-2.5 pt-5",
				children: days.map((d) => {
					const mins = Math.round(d.stat.seconds / 60);
					const pct = Math.max(4, Math.round(d.stat.seconds / max * 100));
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "group flex h-full flex-1 flex-col items-center justify-end gap-1.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[10px] font-medium tabular-nums text-muted-foreground opacity-80 transition-opacity group-hover:text-primary group-hover:opacity-100",
								children: mins > 0 ? mins : ""
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex h-full w-full items-end",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: cn("w-full rounded-t-lg transition-all", d.stat.seconds > 0 ? "bg-gold shadow-glow" : "bg-secondary/80"),
									style: { height: d.stat.seconds > 0 ? `${pct}%` : "4px" },
									title: `${mins} ${t("წთ")}`
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[11px] tabular-nums text-muted-foreground",
								children: d.date.slice(8)
							})
						]
					}, d.date);
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-2 rounded-xl border border-border/50 bg-background/40 p-3.5 text-sm",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "tabular-nums",
						children: [
							t("დღეს:"),
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", {
								className: "text-foreground",
								children: Math.round(today.seconds / 60)
							}),
							" / ",
							p.dailyGoalMin,
							" ",
							t("წთ ("),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-primary",
								children: [goalPct, "%"]
							}),
							")"
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "tabular-nums",
						children: [
							t("კვირაში:"),
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: Math.round(week.seconds / 60) }),
							" ",
							t("წთ ·"),
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: week.words }),
							" ",
							t("ახალი სიტყვა ·"),
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: week.reviews }),
							" ",
							t("გამეორება")
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs leading-relaxed text-muted-foreground",
						children: [
							t("ძლიერი მხარე:"),
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-foreground",
								children: strong
							}),
							" ",
							t("· გასაუმჯობესებელი:"),
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-foreground",
								children: weak
							})
						]
					}),
					inactiveDays !== null && inactiveDays >= 2 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "flex items-center gap-1.5 text-xs font-medium text-primary",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, { className: "h-3.5 w-3.5" }),
							" ",
							inactiveDays,
							" ",
							t("დღეა არ უვარჯიშია.")
						]
					}),
					inactiveDays === null && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-muted-foreground",
						children: t("აქტივობა ჯერ არ არის.")
					})
				]
			})]
		})]
	});
}
//#endregion
export { FamilyPage as component };
