import { o as __toESM } from "../_runtime.mjs";
import { x as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { g as require_jsx_runtime } from "../_libs/@radix-ui/react-checkbox+[...].mjs";
import { c as useT } from "./i18n-DpByRiPL.mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { at as MessagesSquare, m as Trash2, qt as Copy, x as Sparkles, yn as BookOpen } from "../_libs/lucide-react.mjs";
import { t as Button } from "./button-Bw0yELZO.mjs";
import { t as Textarea } from "./textarea-DwLvULbt.mjs";
import { n as sendToLifeLesson, r as sendToReader, t as sendScene } from "./handoff-DGl5k-3k.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as levelOf } from "./ocr-D5EWbfAD.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/OcrReview-fLn9-Hqq.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var TONE = {
	high: "bg-verified/15 text-verified",
	medium: "bg-primary/15 text-primary",
	low: "bg-destructive/15 text-destructive"
};
var BAR = {
	high: "bg-verified",
	medium: "bg-primary",
	low: "bg-destructive"
};
function OcrReview({ result, extra, previews }) {
	const t = useT();
	const navigate = useNavigate();
	const [paras, setParas] = (0, import_react.useState)(() => result.paragraphs.map((p) => ({
		text: p.text,
		score: p.score,
		edited: false
	})));
	const text = paras.map((p) => p.text.trim()).filter(Boolean).join("\n\n");
	const avg = paras.length ? Math.round(paras.reduce((a, p) => a + p.score, 0) / paras.length) : 0;
	const low = paras.filter((p) => !p.edited && levelOf(p.score) !== "high").length;
	const open = () => {
		sendToReader(text);
		navigate({ to: "/read" });
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-3xl glass p-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-4 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0 text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "font-semibold",
						children: [
							t("ამოცნობილი ტექსტი —"),
							" ",
							paras.length,
							" ",
							t("აბზაცი")
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "truncate text-xs text-muted-foreground",
						children: [
							t("ენები:"),
							" ",
							result.languages.join(", ") || "—",
							" ",
							t("· სანდოობა AI-ის საკუთარი შეფასებაა")
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: cn("shrink-0 rounded-full px-3 py-1 text-sm font-semibold tabular-nums", TONE[levelOf(avg)]),
					title: t("საშუალო სანდოობა"),
					children: [
						t("საშ."),
						" ",
						avg,
						"%"
					]
				})]
			}),
			low > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mb-3 text-sm text-muted-foreground",
				children: [
					low,
					" ",
					t("აბზაცი ნაკლებად სანდოა — შეადარე ფოტოს და შეასწორე პირდაპირ ველში.")
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
				className: "space-y-3",
				children: paras.map((p, i) => {
					const lvl = levelOf(p.score);
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "rounded-2xl border bg-background/40 p-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mb-2 grid grid-cols-[auto_minmax(0,1fr)_auto_auto] items-center gap-2 text-xs",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-muted-foreground",
										children: [
											t("აბზაცი"),
											" ",
											i + 1
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "h-1.5 overflow-hidden rounded-full bg-secondary",
										role: "progressbar",
										"aria-label": t("აბზაცი {n}-ის სანდოობა", { n: i + 1 }),
										"aria-valuemin": 0,
										"aria-valuemax": 100,
										"aria-valuenow": p.score,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: cn("block h-full rounded-full", BAR[lvl]),
											style: { width: `${p.score}%` }
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: cn("rounded-full px-2 py-0.5 font-semibold tabular-nums", TONE[lvl]),
										children: [p.score, "%"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										"aria-label": t("აბზაცი {n}-ის წაშლა", { n: i + 1 }),
										className: "rounded-md p-1 text-muted-foreground hover:text-destructive",
										onClick: () => setParas(paras.filter((_, j) => j !== i)),
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-4 w-4" })
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
								dir: "auto",
								value: p.text,
								rows: Math.min(10, Math.max(2, Math.ceil(p.text.length / 60))),
								onChange: (e) => setParas(paras.map((q, j) => j === i ? {
									...q,
									text: e.target.value,
									edited: true
								} : q)),
								className: "resize-y border-0 bg-transparent p-0 font-read text-lg shadow-none focus-visible:ring-0",
								"aria-label": t("აბზაცი {n}-ის ტექსტი", { n: i + 1 })
							}),
							p.edited && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-xs text-verified",
								children: t("შესწორებულია ხელით")
							})
						]
					}, i);
				})
			}),
			extra,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-5 grid gap-2 sm:grid-cols-[minmax(0,1fr)_auto]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					size: "lg",
					className: "rounded-full bg-gold text-base shadow-glow",
					disabled: !text,
					onClick: open,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, {}),
						" ",
						t("გახსენი კითხვის რეჟიმში")
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					size: "lg",
					variant: "outline",
					className: "rounded-full",
					disabled: !text,
					onClick: () => {
						navigator.clipboard.writeText(text);
						toast.success(t("დაკოპირდა"));
					},
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, {}),
						" ",
						t("კოპირება")
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				variant: "outline",
				className: "mt-2 h-auto min-h-11 w-full whitespace-normal rounded-full py-2",
				disabled: !text,
				onClick: () => {
					sendToLifeLesson({
						text,
						sourceType: "photo",
						languages: result.languages,
						paragraphs: paras.map((p) => ({
							text: p.text,
							confidence: p.score
						})),
						...previews?.length ? { previews } : {}
					});
					navigate({ to: "/lesson" });
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, {}),
					" ",
					t("შექმენი გაკვეთილი ამ ტექსტიდან")
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				variant: "outline",
				className: "mt-2 h-auto min-h-11 w-full whitespace-normal rounded-full py-2",
				disabled: !text,
				onClick: () => {
					sendScene(text.slice(0, 1500));
					navigate({ to: "/teacher" });
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessagesSquare, {}),
					" ",
					t("გაითამაშე სცენა ამ ტექსტით")
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-center text-xs text-muted-foreground",
				children: t("AI მასწავლებელი ამ ტექსტიდან ააწყობს საუბარს: მენიუ — მიმტანთან, წამალი — აფთიაქში.")
			})
		]
	});
}
var OCR_ERRORS = {
	rate_limited: "ძალიან ბევრი მოთხოვნა — სცადე ცოტა ხანში.",
	credits: "AI კრედიტი ამოიწურა.",
	unavailable: "ამოცნობის სერვისი დროებით მიუწვდომელია. სცადე ხელახლა."
};
//#endregion
export { OcrReview as n, OCR_ERRORS as t };
