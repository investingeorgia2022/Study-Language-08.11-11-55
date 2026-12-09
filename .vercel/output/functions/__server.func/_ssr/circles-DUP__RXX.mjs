import { o as __toESM } from "../_runtime.mjs";
import { b as Link, x as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { l as createServerFn } from "./createServerFn-yTfeHp1H.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { g as require_jsx_runtime } from "../_libs/@radix-ui/react-checkbox+[...].mjs";
import { t as useServerFn } from "./useServerFn-CrZF2pjq.mjs";
import { t as requireSupabaseAuth } from "./auth-middleware-DXDAgtZ3.mjs";
import { c as useT } from "./i18n-DpByRiPL.mjs";
import { t as createSsrRpc } from "./createSsrRpc-D4eTTQrz.mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { B as RefreshCw, U as Plus, m as Trash2, pt as LoaderCircle, qt as Copy, s as Users, yn as BookOpen } from "../_libs/lucide-react.mjs";
import { t as Button } from "./button-Bw0yELZO.mjs";
import { c as number, d as string, l as object } from "../_libs/tanstack__zod-adapter+zod.mjs";
import { t as Textarea } from "./textarea-DwLvULbt.mjs";
import { r as sendToReader } from "./handoff-DGl5k-3k.mjs";
import { t as Input } from "./input-BMa0P1yt.mjs";
import { r as useAuth } from "./auth-Ji5LT-8T.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { i as useQuery, o as useQueryClient } from "../_libs/tanstack__react-query.mjs";
import { n as ProgressIndicator, t as Progress$1 } from "../_libs/radix-ui__react-progress.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/circles-DUP__RXX.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var Progress = import_react.forwardRef(({ className, value, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Progress$1, {
	ref,
	value,
	className: cn("relative h-2 w-full overflow-hidden rounded-full bg-primary/20", className),
	...props,
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProgressIndicator, {
		className: "h-full w-full flex-1 bg-primary transition-all",
		style: { transform: `translateX(-${100 - (value || 0)}%)` }
	})
}));
Progress.displayName = Progress$1.displayName;
var id = string().uuid();
var listCircles = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).handler(createSsrRpc("f5c9d88cf8b3b22248154410b12c14e57abbee698cb8f5bd487645626feaed49"));
var createCircle = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator((d) => object({
	title: string().trim().min(1).max(120),
	text: string().trim().min(1).max(1e5),
	name: string().trim().min(1).max(80)
}).parse(d)).handler(createSsrRpc("d8ed15b03d1a6a14bafb0014d2cd6cc2d6e4cf67473930d2c04f33980b6905b2"));
var joinCircle = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator((d) => object({
	code: string().trim().regex(/^[a-f0-9]{24}$/),
	name: string().trim().min(1).max(80)
}).parse(d)).handler(createSsrRpc("6f97df50c56c6b9f92dc9ca2b68ff85f4b6fdfde753d97dac67120f3b36ae17f"));
var circleDetails = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator((d) => object({ id }).parse(d)).handler(createSsrRpc("ee658b244c13778b42c2278ef041389c59645c806c9587009464f1c30074e030"));
var addCircleNote = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator((d) => object({
	id,
	body: string().trim().min(1).max(4e3),
	quote: string().max(1e3)
}).parse(d)).handler(createSsrRpc("c89177a45474dac44c7b6c2263d0cc9ffd461b536d3622c49b76c79114176f06"));
createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator((d) => object({
	id,
	progress: number().int().min(0).max(100)
}).parse(d)).handler(createSsrRpc("925ff0f368e3410318b5a76d8cccd0ea4809aaefb9c77bb07e80a74174094983"));
var deleteCircle = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator((d) => object({ id }).parse(d)).handler(createSsrRpc("485acfa3d56d1b52884d9df59087490f04e43406ead8403ac5845ed8ca16febb"));
var deleteCircleNote = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator((d) => object({ id }).parse(d)).handler(createSsrRpc("bf9c154890f912be7440bb5c2d451ce55d59abcc79c4cb105994fe1bcd69279c"));
function Circles() {
	const t = useT();
	const { user, ready } = useAuth();
	const nav = useNavigate();
	const qc = useQueryClient();
	const list = useServerFn(listCircles), create = useServerFn(createCircle), join = useServerFn(joinCircle), details = useServerFn(circleDetails), note = useServerFn(addCircleNote), remove = useServerFn(deleteCircle), removeNote = useServerFn(deleteCircleNote);
	const [id, setId] = (0, import_react.useState)("");
	const [title, setTitle] = (0, import_react.useState)("");
	const [text, setText] = (0, import_react.useState)("");
	const [name, setName] = (0, import_react.useState)("");
	const [code, setCode] = (0, import_react.useState)("");
	const [body, setBody] = (0, import_react.useState)("");
	const [quote, setQuote] = (0, import_react.useState)("");
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)("");
	const circles = useQuery({
		queryKey: ["circles", user?.id],
		queryFn: () => list(),
		enabled: !!user
	});
	const selected = circles.data?.find((c) => c.id === id);
	const info = useQuery({
		queryKey: [
			"circle",
			id,
			user?.id
		],
		queryFn: () => details({ data: { id } }),
		enabled: !!user && !!selected
	});
	const refresh = async () => {
		await qc.invalidateQueries({ queryKey: ["circles"] });
		await qc.invalidateQueries({ queryKey: ["circle"] });
	};
	const action = async (fn) => {
		setBusy(true);
		setError("");
		try {
			await fn();
			await refresh();
		} catch (e) {
			setError(e instanceof Error ? e.message : t("შენახვა ვერ მოხერხდა"));
		} finally {
			setBusy(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto max-w-5xl px-4 py-8",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "font-display text-3xl font-bold",
			children: t("სამკითხველო კლუბები")
		}), !ready ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "mt-6 animate-spin" }) : !user ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			className: "mt-6",
			asChild: true,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/auth",
				children: t("შესვლა")
			})
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 flex flex-wrap gap-2",
				children: [circles.data?.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					variant: id === c.id ? "default" : "outline",
					className: "h-auto max-w-full whitespace-normal",
					onClick: () => setId(c.id),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, {}), c.title]
				}, c.id)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					size: "icon",
					variant: "ghost",
					"aria-label": t("განახლება"),
					onClick: () => void refresh(),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, {})
				})]
			}),
			(circles.isError || info.isError) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				role: "alert",
				className: "mt-3 text-destructive",
				children: t("კლუბის ჩატვირთვა ვერ მოხერხდა")
			}),
			selected ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-8 space-y-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "min-w-0 flex-1 break-words font-display text-2xl",
								children: selected.title
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								onClick: () => {
									sendToReader(selected.text);
									sessionStorage.setItem("lv.reading-circle", JSON.stringify({
										id: selected.id,
										text: selected.text
									}));
									nav({ to: "/read" });
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, {}), t("კითხვა")]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "icon",
								variant: "outline",
								title: t("მოწვევის კოპირება"),
								"aria-label": t("მოწვევის კოპირება"),
								onClick: () => void navigator.clipboard.writeText(selected.invite_code).then(() => toast.success(t("დაკოპირებულია"))).catch(() => setError(t("კოპირება ვერ მოხერხდა"))),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, {})
							}),
							selected.owner_id === user.id && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "icon",
								variant: "ghost",
								"aria-label": t("კლუბის წაშლა"),
								disabled: busy,
								onClick: () => {
									if (confirm(t("წაიშალოს კლუბი და ყველა ჩანიშვნა?"))) action(async () => {
										await remove({ data: { id } });
										setId("");
									});
								},
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, {})
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "break-all text-xs text-muted-foreground",
						children: [
							t("მოწვევის კოდი"),
							": ",
							selected.invite_code
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid gap-4 sm:grid-cols-2",
						children: info.data?.members.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "flex justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "break-words",
									children: m.name
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [m.progress, "%"] })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Progress, { value: m.progress })]
						}, m.user_id))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("summary", {
						className: "cursor-pointer text-primary",
						children: t("საერთო ტექსტი")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						dir: "auto",
						className: "mt-3 max-h-80 overflow-auto whitespace-pre-wrap font-read text-xl",
						children: selected.text
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						className: "space-y-3 border-t pt-5",
						onSubmit: (e) => {
							e.preventDefault();
							action(async () => {
								await note({ data: {
									id,
									body,
									quote
								} });
								setBody("");
								setQuote("");
							});
						},
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-display text-xl",
								children: t("გაზიარებული ჩანიშვნები")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								"aria-label": t("ციტატა"),
								placeholder: t("ციტატა"),
								value: quote,
								maxLength: 1e3,
								onChange: (e) => setQuote(e.target.value)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
								"aria-label": t("ჩანიშვნა"),
								placeholder: t("ჩანიშვნა"),
								value: body,
								maxLength: 4e3,
								onChange: (e) => setBody(e.target.value),
								required: true
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								disabled: busy || !body.trim(),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, {}), t("ჩანიშვნის დამატება")]
							})
						]
					}),
					info.data?.notes.map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "border-b pb-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm text-muted-foreground",
									children: info.data.members.find((m) => m.user_id === n.user_id)?.name ?? t("წევრი")
								}), n.user_id === user.id && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "icon",
									variant: "ghost",
									"aria-label": t("ჩანიშვნის წაშლა"),
									onClick: () => void action(() => removeNote({ data: { id: n.id } })),
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, {})
								})]
							}),
							n.quote && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("blockquote", {
								dir: "auto",
								className: "my-2 border-s-2 border-primary ps-3 text-muted-foreground",
								children: n.quote
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								dir: "auto",
								className: "whitespace-pre-wrap break-words",
								children: n.body
							})
						]
					}, n.id))
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 text-muted-foreground",
				children: t("აირჩიე კლუბი ან შექმენი ახალი.")
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-10 grid gap-8 border-t pt-6 md:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					className: "space-y-3",
					onSubmit: (e) => {
						e.preventDefault();
						action(async () => {
							const cid = await create({ data: {
								title,
								text,
								name
							} });
							setId(cid);
							setTitle("");
							setText("");
						});
					},
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-xl",
							children: t("ახალი კლუბი")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							"aria-label": t("შენი სახელი"),
							placeholder: t("შენი სახელი"),
							value: name,
							maxLength: 80,
							onChange: (e) => setName(e.target.value),
							required: true
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							"aria-label": t("კლუბის სახელი"),
							placeholder: t("კლუბის სახელი"),
							value: title,
							maxLength: 120,
							onChange: (e) => setTitle(e.target.value),
							required: true
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
							"aria-label": t("კლუბის ტექსტი"),
							placeholder: t("საერთო ტექსტი"),
							value: text,
							maxLength: 1e5,
							onChange: (e) => setText(e.target.value),
							required: true
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							disabled: busy,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, {}), t("კლუბის შექმნა")]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					className: "space-y-3",
					onSubmit: (e) => {
						e.preventDefault();
						action(async () => setId(await join({ data: {
							code,
							name
						} })));
					},
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-xl",
							children: t("კლუბში გაწევრიანება")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							"aria-label": t("წევრის სახელი"),
							placeholder: t("შენი სახელი"),
							value: name,
							maxLength: 80,
							onChange: (e) => setName(e.target.value),
							required: true
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							"aria-label": t("მოწვევის კოდი"),
							placeholder: t("მოწვევის კოდი"),
							value: code,
							onChange: (e) => setCode(e.target.value),
							required: true
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							disabled: busy,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, {}), t("გაწევრიანება")]
						})
					]
				})]
			}),
			busy && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "mt-4 animate-spin" }),
			error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				role: "alert",
				className: "mt-4 text-destructive",
				children: error
			})
		] })]
	});
}
//#endregion
export { Circles as component };
