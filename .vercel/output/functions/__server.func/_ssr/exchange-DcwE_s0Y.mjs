import { o as __toESM } from "../_runtime.mjs";
import { b as Link, x as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { g as require_jsx_runtime } from "../_libs/@radix-ui/react-checkbox+[...].mjs";
import { s as detectBrowserTimeZone } from "./exchange-loop-Dycs8fhf.mjs";
import { c as useT, l as useUiLang } from "./i18n-DpByRiPL.mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { V as Radar, ct as MessageCircle, q as Pencil, s as Users, t as Zap, v as Star } from "../_libs/lucide-react.mjs";
import { t as supabase } from "./client-Bfdk5EIj.mjs";
import { t as Button } from "./button-Bw0yELZO.mjs";
import { t as Textarea } from "./textarea-DwLvULbt.mjs";
import { t as Input } from "./input-BMa0P1yt.mjs";
import { t as Switch } from "./switch-FKj4OYXN.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { i as useQuery, o as useQueryClient, t as useMutation } from "../_libs/tanstack__react-query.mjs";
import { E as useExchangeRealtime, _ as langOf, b as partnerId, c as fetchChats, d as fetchMe, i as LEVELS, l as fetchDirectory, m as fetchRatings, n as INTERESTS, r as LANGS, t as ExchangeGate, x as qk, y as mirrored } from "./exchange-CHpR3nRN.mjs";
import { t as Route } from "./exchange-CqblfQhK.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/exchange-DcwE_s0Y.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var TABS = [
	"match",
	"browse",
	"chats"
];
function ExchangePage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExchangeGate, { children: (user, minor) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Hub, {
		user,
		minor
	}) });
}
function Hub({ user, minor }) {
	const t = useT();
	const { lang: ui } = useUiLang();
	const { tab: raw } = Route.useSearch();
	const tab = TABS.includes(raw) ? raw : "match";
	const nav = Route.useNavigate();
	const me = useQuery({
		queryKey: qk.me(user.id),
		queryFn: () => fetchMe(user.id)
	});
	const [editing, setEditing] = (0, import_react.useState)(false);
	useExchangeRealtime([qk.matches(user.id)]);
	(0, import_react.useEffect)(() => {
		if (!me.data) return;
		supabase.from("exchange_profiles").update({
			is_online: true,
			last_active_at: (/* @__PURE__ */ new Date()).toISOString()
		}).eq("user_id", user.id);
		return () => {
			supabase.from("exchange_profiles").update({ is_online: false }).eq("user_id", user.id);
		};
	}, [me.data?.id, user.id]);
	if (me.isPending) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
		className: "min-h-[60vh]",
		"aria-busy": "true"
	});
	const profile = me.data;
	const tabs = [
		{
			id: "match",
			label: t("სწრაფი შერჩევა"),
			icon: Zap
		},
		{
			id: "browse",
			label: t("პარტნიორები"),
			icon: Users
		},
		{
			id: "chats",
			label: t("დიალოგები"),
			icon: MessageCircle
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto max-w-5xl px-4 pb-28 pt-8 md:pb-12",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
			className: "grid grid-cols-[minmax(0,1fr)_auto] items-end gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-w-0",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs uppercase tracking-[0.2em] text-muted-foreground",
					children: t("ტანდემი")
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "font-display text-3xl font-bold sm:text-4xl",
					children: ui === "ka" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						t("ენობრივი"),
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-gold",
							children: t("გაცვლა")
						})
					] }) : t("ენობრივი გაცვლა")
				})]
			}), profile && !editing && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				variant: "outline",
				className: "rounded-full",
				onClick: () => setEditing(true),
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, {}),
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "hidden sm:inline",
						children: t("პროფილი")
					})
				]
			})]
		}), !profile || editing ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProfileEditor, {
			user,
			minor,
			profile: profile ?? null,
			onDone: () => setEditing(false)
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MyCard, { p: profile }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				role: "tablist",
				className: "mt-6 grid grid-cols-3 gap-1 rounded-full glass p-1",
				children: tabs.map(({ id, label, icon: Icon }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					role: "tab",
					"aria-selected": tab === id,
					onClick: () => void nav({
						search: { tab: id },
						replace: true
					}),
					className: cn("flex min-w-0 items-center justify-center gap-1.5 rounded-full px-2 py-2 text-sm transition-all", tab === id ? "bg-gold text-primary-foreground shadow-glow" : "text-muted-foreground hover:text-foreground"),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-4 w-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "truncate",
						children: label
					})]
				}, id))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6",
				children: [
					tab === "match" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuickMatch, {}),
					tab === "browse" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Browse, {
						user,
						me: profile
					}),
					tab === "chats" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chats, { user })
				]
			})
		] })]
	});
}
function MyCard({ p }) {
	const t = useT();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "mt-6 grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4 rounded-3xl glass p-5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "grid h-14 w-14 place-items-center rounded-2xl bg-gold font-display text-2xl font-bold text-primary-foreground shadow-glow",
			children: p.display_name.slice(0, 1)
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "min-w-0",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "truncate font-display text-lg font-semibold",
					children: p.display_name
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm text-muted-foreground",
					children: [
						langOf(p.native_language).flag,
						" ",
						t(langOf(p.native_language).label),
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "inline-block rtl:rotate-180",
							children: "→"
						}),
						" ",
						langOf(p.target_language).flag,
						" ",
						t(langOf(p.target_language).label),
						" · ",
						p.level,
						p.timezone ? ` · ${p.timezone}` : ""
					]
				}),
				(p.availability_note || !p.accepts_unsolicited) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-0.5 text-xs text-muted-foreground",
					children: [
						p.availability_note ? p.availability_note : "",
						p.availability_note && !p.accepts_unsolicited ? " · " : "",
						!p.accepts_unsolicited ? t("ახალ მოთხოვნებს არ იღებს") : ""
					]
				})
			]
		})]
	});
}
function ProfileEditor({ user, minor, profile, onDone }) {
	const t = useT();
	const qc = useQueryClient();
	const [name, setName] = (0, import_react.useState)(profile?.display_name ?? user.user_metadata["full_name"]?.slice(0, 40) ?? "");
	const [native, setNative] = (0, import_react.useState)(profile?.native_language ?? "ka");
	const [target, setTarget] = (0, import_react.useState)(profile?.target_language ?? "en");
	const [lvl, setLvl] = (0, import_react.useState)(profile?.level ?? "A1");
	const [interests, setInterests] = (0, import_react.useState)(profile?.interests ?? []);
	const [bio, setBio] = (0, import_react.useState)(profile?.bio ?? "");
	const [timezone, setTimezone] = (0, import_react.useState)(profile?.timezone ?? detectBrowserTimeZone());
	const [availabilityNote, setAvailabilityNote] = (0, import_react.useState)(profile?.availability_note ?? "");
	const [acceptsUnsolicited, setAcceptsUnsolicited] = (0, import_react.useState)(profile?.accepts_unsolicited ?? true);
	const save = useMutation({
		mutationFn: async () => {
			const row = {
				display_name: name.trim(),
				native_language: native,
				target_language: target,
				level: lvl,
				interests,
				bio: bio.trim(),
				timezone: timezone.trim() || detectBrowserTimeZone(),
				availability_note: availabilityNote.trim(),
				accepts_unsolicited: acceptsUnsolicited
			};
			const r = profile ? await supabase.from("exchange_profiles").update(row).eq("user_id", user.id) : await supabase.from("exchange_profiles").insert({
				...row,
				user_id: user.id,
				is_minor: minor
			});
			if (r.error) throw r.error;
		},
		onSuccess: async () => {
			await qc.invalidateQueries({ queryKey: qk.me(user.id) });
			toast.success(t("პროფილი შენახულია"));
			onDone();
		},
		onError: () => toast.error(t("შენახვა ვერ მოხერხდა. სცადე ხელახლა."))
	});
	const valid = name.trim().length > 0 && native !== target;
	const Pick = ({ value, set, label }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
		className: "mb-2 text-sm font-medium",
		children: label
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "grid grid-cols-3 gap-2",
		children: LANGS.map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			type: "button",
			"aria-pressed": value === l.id,
			onClick: () => set(l.id),
			className: cn("min-h-11 rounded-2xl border px-2 py-2.5 text-sm transition-all", value === l.id ? "border-transparent bg-gold text-primary-foreground shadow-glow" : "border-border bg-secondary/60 hover:bg-secondary"),
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "mr-1",
				children: l.flag
			}), t(l.label)]
		}, l.id))
	})] });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		className: "mt-6 space-y-6 rounded-3xl glass p-6",
		onSubmit: (e) => {
			e.preventDefault();
			if (valid) save.mutate();
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-2xl font-semibold",
				children: profile ? t("პროფილის რედაქტირება") : t("შექმენი გაცვლის პროფილი")
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "block",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "mb-2 block text-sm font-medium",
					children: t("სახელი")
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
					value: name,
					maxLength: 40,
					onChange: (e) => setName(e.target.value),
					className: "rounded-2xl"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pick, {
				value: native,
				set: setNative,
				label: t("მშობლიური ენა")
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pick, {
				value: target,
				set: setTarget,
				label: t("ენა, რომელსაც ვსწავლობ")
			}),
			native === target && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-destructive",
				children: t("ენები განსხვავებული უნდა იყოს.")
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
				className: "mb-2 text-sm font-medium",
				children: t("ცოდნის დონე")
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-6 gap-2",
				children: LEVELS.map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					"aria-pressed": lvl === l,
					onClick: () => setLvl(l),
					className: cn("min-h-11 rounded-xl py-2 text-sm font-semibold", lvl === l ? "bg-gold text-primary-foreground shadow-glow" : "bg-secondary/60 hover:bg-secondary"),
					children: l
				}, l))
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
				className: "mb-2 text-sm font-medium",
				children: t("ინტერესები")
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex flex-wrap gap-2",
				children: INTERESTS.map((i) => {
					const on = interests.includes(i.id);
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						"aria-pressed": on,
						onClick: () => setInterests(on ? interests.filter((x) => x !== i.id) : [...interests, i.id]),
						className: cn("min-h-11 rounded-full border px-3 py-1.5 text-sm", on ? "border-primary bg-primary/15 text-foreground" : "border-border text-muted-foreground hover:text-foreground"),
						children: t(i.label)
					}, i.id);
				})
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-4 sm:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "block",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "mb-2 block text-sm font-medium",
						children: t("დროის სარტყელი")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						value: timezone,
						maxLength: 64,
						onChange: (e) => setTimezone(e.target.value),
						className: "rounded-2xl"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "block",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "mb-2 block text-sm font-medium",
						children: t("ხელმისაწვდომობის შენიშვნა")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						value: availabilityNote,
						maxLength: 120,
						onChange: (e) => setAvailabilityNote(e.target.value),
						placeholder: t("მაგ.: საღამოობით 19:00–21:00"),
						className: "rounded-2xl"
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "flex min-h-11 items-center justify-between gap-3 rounded-2xl bg-secondary/40 p-3 text-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("ახალი პარტნიორების მოთხოვნების მიღება") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
					checked: acceptsUnsolicited,
					onCheckedChange: setAcceptsUnsolicited
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "block",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "mb-2 block text-sm font-medium",
						children: t("მოკლე ბიო")
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
						value: bio,
						maxLength: 300,
						onChange: (e) => setBio(e.target.value),
						className: "rounded-2xl",
						placeholder: t("რამდენიმე სიტყვა შენ შესახებ")
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "mt-1 block text-end text-xs text-muted-foreground tabular-nums",
						children: [bio.length, "/300"]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					type: "submit",
					disabled: !valid || save.isPending,
					className: "min-h-11 rounded-full bg-gold px-6 text-primary-foreground shadow-glow",
					children: t("შენახვა")
				}), profile && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					type: "button",
					variant: "ghost",
					className: "min-h-11 rounded-full",
					onClick: onDone,
					children: t("გაუქმება")
				})]
			})
		]
	});
}
function QuickMatch() {
	const t = useT();
	const navigate = useNavigate();
	const [state, setState] = (0, import_react.useState)("idle");
	const go = async () => {
		setState("search");
		const [r] = await Promise.all([supabase.rpc("exchange_quick_match"), new Promise((ok) => setTimeout(ok, 1800))]);
		if (r.error) {
			toast.error(t("ძიება ვერ მოხერხდა. სცადე ხელახლა."));
			setState("idle");
			return;
		}
		if (!r.data) {
			setState("none");
			return;
		}
		navigate({
			to: "/exchange/$matchId",
			params: { matchId: r.data }
		});
	};
	const searching = state === "search";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "grid place-items-center rounded-[2rem] glass px-6 py-10 text-center",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative grid h-56 w-56 place-items-center",
				"aria-hidden": true,
				children: [
					[
						0,
						1,
						2
					].map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: cn("absolute inset-0 rounded-full border border-primary/40", searching && "animate-radar"),
						style: {
							animationDelay: `${i * .6}s`,
							transform: searching ? void 0 : `scale(${.45 + i * .27})`
						}
					}, i)),
					searching && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute inset-0 animate-spin rounded-full [animation-duration:2.4s] [background:conic-gradient(from_0deg,transparent_70%,color-mix(in_oklab,var(--primary)_45%,transparent))]" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "relative grid h-20 w-20 place-items-center rounded-full bg-gold text-primary-foreground shadow-glow",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Radar, { className: "h-9 w-9" })
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "mt-4 font-display text-2xl font-semibold",
				children: searching ? t("ვეძებთ მეწყვილეს…") : t("იპოვე მეწყვილე ახლავე")
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 max-w-sm text-sm text-muted-foreground",
				children: state === "none" ? t("ახლა შესაფერისი მეწყვილე ვერ მოიძებნა. სცადე მოგვიანებით ან დაათვალიერე კატალოგი.") : t("ვეძებთ ადამიანს, რომელიც შენს ენას სწავლობს და შენ მისას ისწავლი.")
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				size: "lg",
				disabled: searching,
				onClick: () => void go(),
				className: "mt-6 rounded-full bg-gold px-8 text-primary-foreground shadow-glow",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, {}),
					" ",
					t("დაწყება")
				]
			})
		]
	});
}
function Browse({ user, me }) {
	const t = useT();
	const navigate = useNavigate();
	const qc = useQueryClient();
	const dir = useQuery({
		queryKey: qk.directory(user.id),
		queryFn: () => fetchDirectory(user.id)
	});
	const ids = (dir.data ?? []).map((p) => p.user_id);
	const ratings = useQuery({
		queryKey: [
			"exchange",
			"ratings",
			ids
		],
		queryFn: () => fetchRatings(ids),
		enabled: ids.length > 0
	});
	const chats = useQuery({
		queryKey: qk.matches(user.id),
		queryFn: () => fetchChats(user.id)
	});
	const [lang, setLang] = (0, import_react.useState)("mine");
	const [lvl, setLvl] = (0, import_react.useState)("all");
	const [shared, setShared] = (0, import_react.useState)(false);
	const list = (0, import_react.useMemo)(() => (dir.data ?? []).filter((p) => (lang === "mine" ? mirrored(me, p) : lang === "all" || p.native_language === lang) && (lvl === "all" || p.level === lvl) && (!shared || p.interests.some((i) => me.interests.includes(i)))), [
		dir.data,
		lang,
		lvl,
		shared,
		me
	]);
	const write = useMutation({
		mutationFn: async (p) => {
			const existing = chats.data?.find((c) => partnerId(c.match, user.id) === p.user_id && c.match.status !== "completed");
			if (existing) return existing.match.id;
			const { data, error } = await supabase.from("exchange_matches").insert({
				user_1_id: user.id,
				user_2_id: p.user_id,
				status: "pending"
			}).select("id").single();
			if (error) throw error;
			return data.id;
		},
		onSuccess: (id) => {
			qc.invalidateQueries({ queryKey: qk.matches(user.id) });
			navigate({
				to: "/exchange/$matchId",
				params: { matchId: id }
			});
		},
		onError: () => toast.error(t("ამ პარტნიორთან დაკავშირება ახლა ვერ ხერხდება."))
	});
	const sel = "h-10 rounded-full border border-border bg-secondary/60 px-3 text-sm";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-wrap items-center gap-2",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
				"aria-label": t("სამიზნე ენა"),
				value: lang,
				onChange: (e) => setLang(e.target.value),
				className: sel,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
						value: "mine",
						children: t("სარკისებური ენები")
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
						value: "all",
						children: t("ყველა ენა")
					}),
					LANGS.map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
						value: l.id,
						children: [
							l.flag,
							" ",
							t(l.label)
						]
					}, l.id))
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
				"aria-label": t("დონე"),
				value: lvl,
				onChange: (e) => setLvl(e.target.value),
				className: sel,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
					value: "all",
					children: t("ყველა დონე")
				}), LEVELS.map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
					value: l,
					children: l
				}, l))]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				"aria-pressed": shared,
				onClick: () => setShared(!shared),
				className: cn(sel, shared && "border-primary bg-primary/15"),
				children: t("საერთო ინტერესები")
			})
		]
	}), dir.isPending ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "mt-6 text-sm text-muted-foreground",
		children: t("იტვირთება…")
	}) : list.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "mt-6 rounded-3xl glass p-6 text-center text-muted-foreground",
		children: t("ამ ფილტრებით პარტნიორი ვერ მოიძებნა.")
	}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
		className: "mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3",
		children: list.map((p) => {
			const r = ratings.data?.get(p.user_id);
			const hasActiveChat = Boolean(chats.data?.some((c) => partnerId(c.match, user.id) === p.user_id && c.match.status !== "completed"));
			const contactBlockedByPref = p.accepts_unsolicited === false && !hasActiveChat;
			return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				className: "flex flex-col rounded-3xl glass p-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "relative grid h-11 w-11 place-items-center rounded-2xl bg-secondary font-display text-lg font-bold",
								children: [p.display_name.slice(0, 1), p.is_online && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									title: t("ონლაინ"),
									className: "absolute -bottom-0.5 -end-0.5 h-3 w-3 rounded-full border-2 border-background bg-verified"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "truncate font-semibold",
									children: p.display_name
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "truncate text-xs text-muted-foreground",
									children: [p.is_online ? t("ონლაინ") : t("არ არის ონლაინ"), p.timezone ? ` · ${p.timezone}` : ""]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "flex shrink-0 items-center gap-1 text-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { className: "h-4 w-4 fill-primary text-primary" }), r ? `${r.avg.toFixed(1)} (${r.n})` : "—"]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-3 text-sm",
						children: [
							langOf(p.native_language).flag,
							" ",
							t(langOf(p.native_language).label),
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "inline-block rtl:rotate-180",
								children: "→"
							}),
							" ",
							langOf(p.target_language).flag,
							" ",
							t(langOf(p.target_language).label),
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "ms-1 rounded-full bg-secondary px-2 py-0.5 text-xs font-semibold",
								children: p.level
							})
						]
					}),
					p.availability_note && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-xs text-muted-foreground",
						children: p.availability_note
					}),
					p.bio && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 line-clamp-2 text-sm text-muted-foreground",
						children: p.bio
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-3 flex flex-wrap gap-1.5",
						children: p.interests.map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: cn("rounded-full px-2.5 py-0.5 text-xs", me.interests.includes(i) ? "bg-primary/20 text-foreground" : "bg-secondary text-muted-foreground"),
							children: t(INTERESTS.find((x) => x.id === i)?.label ?? i)
						}, i))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						disabled: write.isPending || contactBlockedByPref,
						onClick: () => write.mutate(p),
						className: "mt-4 min-h-11 w-full rounded-full bg-gold text-primary-foreground",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, {}),
							" ",
							contactBlockedByPref ? t("ახალ მოთხოვნებს არ იღებს") : t("მიწერე")
						]
					})
				]
			}, p.id);
		})
	})] });
}
function Chats({ user }) {
	const t = useT();
	const q = useQuery({
		queryKey: qk.matches(user.id),
		queryFn: () => fetchChats(user.id)
	});
	if (q.isPending) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "text-sm text-muted-foreground",
		children: t("იტვირთება…")
	});
	if (!q.data?.length) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "rounded-3xl glass p-6 text-center text-muted-foreground",
		children: t("ჯერ დიალოგები არ გაქვს. დაიწყე სწრაფი შერჩევით.")
	});
	const status = {
		pending: t("მოლოდინში"),
		active: t("აქტიური"),
		completed: t("დასრულებული")
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
		className: "space-y-2",
		children: q.data.map(({ match, partner, last, unread }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
			to: "/exchange/$matchId",
			params: { matchId: match.id },
			className: "grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-3xl glass p-4 transition-colors hover:bg-secondary/40",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "grid h-11 w-11 place-items-center rounded-2xl bg-secondary font-display text-lg font-bold",
					children: partner?.display_name.slice(0, 1)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "block truncate font-semibold",
						children: partner?.display_name
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: cn("block truncate text-sm", unread ? "text-foreground" : "text-muted-foreground"),
						children: last ? last.audio_url && !last.content ? `🎤 ${t("ხმოვანი შეტყობინება")}` : last.content : status[match.status]
					})]
				}),
				unread > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "grid h-6 min-w-6 place-items-center rounded-full bg-gold px-1.5 text-xs font-bold text-primary-foreground tabular-nums",
					"aria-label": t("წაუკითხავი: {n}", { n: unread }),
					children: unread
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-xs text-muted-foreground",
					children: status[match.status]
				})
			]
		}) }, match.id))
	});
}
//#endregion
export { ExchangePage as component };
