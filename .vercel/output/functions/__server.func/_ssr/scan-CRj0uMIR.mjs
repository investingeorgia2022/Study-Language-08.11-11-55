import { o as __toESM } from "../_runtime.mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { g as require_jsx_runtime } from "../_libs/@radix-ui/react-checkbox+[...].mjs";
import { t as useServerFn } from "./useServerFn-CrZF2pjq.mjs";
import { c as useT } from "./i18n-DpByRiPL.mjs";
import { Ft as FileImage, I as RotateCw, dn as Camera, pt as LoaderCircle } from "../_libs/lucide-react.mjs";
import { t as Button } from "./button-Bw0yELZO.mjs";
import { t as Switch } from "./switch-FKj4OYXN.mjs";
import { t as Label } from "./label-DBD1bRRP.mjs";
import { a as useSettings } from "./settings-CaKnb7jx.mjs";
import { t as ocrImages } from "./ai.functions-k5LBQtSy.mjs";
import { n as imageFileToDataUrl, r as pdfToDataUrls } from "./images-D-EXi3vt.mjs";
import { n as OcrReview, t as OCR_ERRORS } from "./OcrReview-fLn9-Hqq.mjs";
import { t as Slider } from "./slider-BLrYy-GW.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/scan-CRj0uMIR.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function ScanPage() {
	const t = useT();
	const settings = useSettings();
	const ocr = useServerFn(ocrImages);
	const camRef = (0, import_react.useRef)(null);
	const fileRef = (0, import_react.useRef)(null);
	const [grayscale, setGrayscale] = (0, import_react.useState)(true);
	const [contrast, setContrast] = (0, import_react.useState)(1.3);
	const [previews, setPreviews] = (0, import_react.useState)([]);
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)(null);
	const [note, setNote] = (0, import_react.useState)(null);
	const [result, setResult] = (0, import_react.useState)(null);
	const [file, setFile] = (0, import_react.useState)(null);
	const run = async (f) => {
		setFile(f);
		setBusy(true);
		setError(null);
		setResult(null);
		setNote(null);
		try {
			const enh = {
				grayscale,
				contrast
			};
			let urls;
			if (f.type === "application/pdf" || f.name.toLowerCase().endsWith(".pdf")) {
				const r = await pdfToDataUrls(f, enh);
				urls = r.urls;
				if (r.total > urls.length) setNote(t("ამოიცნობა პირველი {n} გვერდი {total}-დან.", {
					n: urls.length,
					total: r.total
				}));
			} else if (f.type.startsWith("image/")) urls = [await imageFileToDataUrl(f, enh)];
			else {
				setError(t("აირჩიე ფოტო ან PDF."));
				return;
			}
			setPreviews(urls);
			const r = await ocr({ data: { images: urls } });
			if (r.error) setError(t(OCR_ERRORS[r.error] ?? OCR_ERRORS["unavailable"]));
			else if (!r.paragraphs.length) setError(t("ტექსტი ვერ მოიძებნა. სცადე უფრო მკაფიო ფოტო."));
			else setResult(r);
		} catch {
			setError(t("ფაილის დამუშავება ვერ მოხერხდა."));
		} finally {
			setBusy(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto max-w-3xl px-4 py-10",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
				className: "font-display text-4xl font-bold tracking-tight md:text-5xl",
				children: [
					t("ფოტოს და PDF-ის"),
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-gold",
						children: t("ამოცნობა")
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-muted-foreground",
				children: t("გადაიღე ან ატვირთე ფოტო, ან სკანირებული PDF. ებრაული (ნიქუდით), ქართული, ინგლისური და შერეული ტექსტი.")
			}),
			!settings.aiConsent ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 rounded-3xl glass p-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: t("ამოცნობისთვის ფოტო იგზავნება AI სერვისზე, AI დამუშავება კი გამორთულია.") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					asChild: true,
					variant: "outline",
					className: "mt-3 rounded-full",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/settings",
						children: t("პარამეტრებში ჩართვა")
					})
				})]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 rounded-3xl glass p-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap gap-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								ref: camRef,
								type: "file",
								accept: "image/*",
								capture: "environment",
								className: "hidden",
								onChange: (e) => {
									const f = e.target.files?.[0];
									if (f) run(f);
									e.target.value = "";
								}
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								ref: fileRef,
								type: "file",
								accept: "image/*,application/pdf",
								className: "hidden",
								onChange: (e) => {
									const f = e.target.files?.[0];
									if (f) run(f);
									e.target.value = "";
								}
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								className: "rounded-full bg-gold",
								disabled: busy,
								onClick: () => camRef.current?.click(),
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Camera, {}),
									" ",
									t("კამერა")
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								variant: "outline",
								className: "rounded-full",
								disabled: busy,
								onClick: () => fileRef.current?.click(),
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileImage, {}),
									" ",
									t("ფოტო ან PDF")
								]
							}),
							file && !busy && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								variant: "ghost",
								className: "rounded-full",
								onClick: () => void run(file),
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCw, {}),
									" ",
									t("ხელახლა")
								]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-5 grid gap-4 sm:grid-cols-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
								id: "gs",
								checked: grayscale,
								onCheckedChange: setGrayscale
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "gs",
								children: t("შავ-თეთრი გაუმჯობესება")
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3 text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "shrink-0",
								children: t("კონტრასტი")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slider, {
								min: 1,
								max: 2,
								step: .1,
								value: [contrast],
								onValueChange: (v) => setContrast(v[0] ?? 1.3)
							})]
						})]
					})]
				}),
				previews.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-4 flex gap-2 overflow-x-auto",
					children: previews.map((p, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: p,
						alt: `${t("გვერდი")} ${i + 1}`,
						className: "h-28 rounded-lg border"
					}, i))
				}),
				busy && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-6 flex items-center gap-2 text-muted-foreground",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "animate-spin" }),
						" ",
						t("ტექსტს ვცნობ…")
					]
				}),
				note && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-sm text-muted-foreground",
					children: note
				}),
				error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					role: "alert",
					className: "mt-6 text-destructive",
					children: error
				}),
				result && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(OcrReview, {
						result,
						previews
					})
				})
			] })
		]
	});
}
//#endregion
export { ScanPage as component };
