import { o as __toESM } from "../_runtime.mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { g as require_jsx_runtime } from "../_libs/@radix-ui/react-checkbox+[...].mjs";
import { t as useServerFn } from "./useServerFn-CrZF2pjq.mjs";
import { c as useT, l as useUiLang } from "./i18n-DpByRiPL.mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { $ as MonitorUp, Ct as ImageUp, Kt as Crop, L as RotateCcw, S as Smartphone, X as Pause, Z as MousePointerClick, jn as Accessibility, k as Share2, ln as Check, pt as LoaderCircle, vt as Layers, y as Square, yt as Languages } from "../_libs/lucide-react.mjs";
import { t as Button } from "./button-Bw0yELZO.mjs";
import { t as Switch } from "./switch-FKj4OYXN.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { a as useSettings } from "./settings-CaKnb7jx.mjs";
import { n as translateText, t as ocrImages } from "./ai.functions-k5LBQtSy.mjs";
import { t as canvasToDataUrl } from "./images-D-EXi3vt.mjs";
import { t as FeatureGate } from "./FeatureGate-Ckb7OXRh.mjs";
import { n as OcrReview, t as OCR_ERRORS } from "./OcrReview-fLn9-Hqq.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/screen-Df_oHjoq.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var CHAT = [
	{
		he: "שלום! מה שלומך?",
		ka: "გამარჯობა! როგორ ხარ?",
		me: false
	},
	{
		he: "טוב, תודה. ואתה?",
		ka: "კარგად, გმადლობ. შენ?",
		me: true
	},
	{
		he: "נפגשים היום בערב?",
		ka: "ვხვდებით დღეს საღამოს?",
		me: false
	},
	{
		he: "כן, בשמחה!",
		ka: "დიახ, სიამოვნებით!",
		me: true
	}
];
function AndroidSimulator() {
	const t = useT();
	const [a11y, setA11y] = (0, import_react.useState)(false);
	const [overlay, setOverlay] = (0, import_react.useState)(false);
	const [on, setOn] = (0, import_react.useState)(false);
	const [paused, setPaused] = (0, import_react.useState)(false);
	const [pos, setPos] = (0, import_react.useState)({
		x: 78,
		y: 62
	});
	const frame = (0, import_react.useRef)(null);
	const drag = (0, import_react.useRef)(null);
	const ready = a11y && overlay;
	const step = !a11y ? 1 : !overlay ? 2 : !on ? 3 : 4;
	const reset = () => {
		setA11y(false);
		setOverlay(false);
		setOn(false);
		setPaused(false);
		setPos({
			x: 78,
			y: 62
		});
	};
	const steps = [
		{
			n: 1,
			icon: Accessibility,
			title: t("Accessibility სერვისის ჩართვა"),
			text: t("Android-ის პარამეტრებში მომხმარებელი თვითონ რთავს LinguaVision-ის სერვისს. ის კითხულობს მხოლოდ ეკრანზე ხილულ ტექსტს."),
			control: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
				"aria-label": t("Accessibility სერვისი"),
				checked: a11y,
				onCheckedChange: (v) => {
					setA11y(v);
					if (!v) setOn(false);
				}
			})
		},
		{
			n: 2,
			icon: Layers,
			title: t("„სხვა აპების თავზე ჩვენება“"),
			text: t("ეს ნებართვა საჭიროა, რომ მცურავი ღილაკი და თარგმანი სხვა აპლიკაციის თავზე გამოჩნდეს."),
			control: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
				"aria-label": t("სხვა აპების თავზე ჩვენება"),
				checked: overlay,
				onCheckedChange: (v) => {
					setOverlay(v);
					if (!v) setOn(false);
				}
			})
		},
		{
			n: 3,
			icon: MousePointerClick,
			title: t("დააჭირე მცურავ ღილაკს"),
			text: t("ღილაკი ჩნდება ნებისმიერი აპის თავზე. შეგიძლია გადაათრიო; დაჭერისას ეკრანის ტექსტი ითარგმნება."),
			control: null
		},
		{
			n: 4,
			icon: Languages,
			title: t("თარგმანი ტექსტის თავზე"),
			text: t("ქართული თარგმანი ჩნდება თითოეული შეტყობინების ზემოთ. შეტყობინებების ზოლიდან ყოველთვის შეგიძლია პაუზა ან გაჩერება."),
			control: null
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid gap-6 md:grid-cols-[minmax(0,1fr)_280px]",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ol", {
			className: "space-y-3",
			children: [steps.map(({ n, icon: Icon, title, text, control }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				className: cn("grid grid-cols-[auto_minmax(0,1fr)_auto] items-start gap-3 rounded-2xl border p-4 transition-colors", step === n ? "border-primary bg-primary/10" : "bg-background/40"),
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: cn("grid h-8 w-8 shrink-0 place-items-center rounded-full text-sm font-semibold", step > n ? "bg-verified/20 text-verified" : "bg-secondary"),
						children: step > n ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4" }) : n
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "flex items-center gap-2 font-semibold",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-4 w-4 shrink-0 text-primary" }),
								" ",
								title
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm text-muted-foreground",
							children: text
						})]
					}),
					control
				]
			}, n)), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				variant: "ghost",
				size: "sm",
				className: "rounded-full",
				onClick: reset,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, {}),
					" ",
					t("თავიდან")
				]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mx-auto w-full max-w-[280px]",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				ref: frame,
				className: "relative aspect-[9/18] select-none overflow-hidden rounded-[2.2rem] border-4 border-foreground/20 bg-card shadow-glow",
				"aria-label": t("Android ტელეფონის სიმულაცია"),
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between bg-secondary px-4 py-1 text-[10px] text-muted-foreground",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "12:30" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("სიმულაცია") })]
					}),
					on && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-2 bg-primary/15 px-3 py-1.5 text-[11px]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "truncate",
							children: ["LinguaVision ", paused ? t("შეჩერებულია") : t("თარგმნის")]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "flex shrink-0 gap-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								"aria-label": paused ? t("გაგრძელება") : t("პაუზა"),
								className: "rounded-md bg-background/60 p-1",
								onClick: () => setPaused(!paused),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pause, { className: "h-3 w-3" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								"aria-label": t("გაჩერება"),
								className: "rounded-md bg-background/60 p-1",
								onClick: () => {
									setOn(false);
									setPaused(false);
								},
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Square, { className: "h-3 w-3" })
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "border-b px-4 py-2 text-sm font-semibold",
						dir: "rtl",
						children: "דנה"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "space-y-4 p-3 pt-5",
						dir: "rtl",
						children: CHAT.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: cn("relative w-fit max-w-[85%] rounded-2xl px-3 py-1.5 text-sm", m.me ? "mr-auto bg-primary/25" : "bg-secondary"),
							children: [on && !paused && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								dir: "ltr",
								className: "animate-bubble absolute bottom-[calc(100%-4px)] left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-md bg-primary px-1.5 py-0.5 text-[10px] font-semibold text-primary-foreground",
								children: m.ka
							}), m.he]
						}, m.he))
					}),
					ready ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						"aria-label": t("მცურავი თარგმნის ღილაკი"),
						"aria-pressed": on,
						className: cn("absolute z-20 grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 touch-none place-items-center rounded-full bg-gold font-display text-xl font-extrabold text-primary-foreground shadow-glow", !on && "animate-pulse"),
						style: {
							left: `${pos.x}%`,
							top: `${pos.y}%`
						},
						onPointerDown: (e) => {
							drag.current = { moved: false };
							e.currentTarget.setPointerCapture(e.pointerId);
						},
						onPointerMove: (e) => {
							if (!drag.current || !frame.current) return;
							if (Math.abs(e.movementX) + Math.abs(e.movementY) > 1) drag.current.moved = true;
							const r = frame.current.getBoundingClientRect();
							setPos({
								x: Math.min(90, Math.max(10, (e.clientX - r.left) / r.width * 100)),
								y: Math.min(92, Math.max(12, (e.clientY - r.top) / r.height * 100))
							});
						},
						onPointerUp: () => {
							const moved = drag.current?.moved;
							drag.current = null;
							if (!moved) {
								setOn(!on);
								setPaused(false);
							}
						},
						onKeyDown: (e) => {
							if (e.key === "Enter" || e.key === " ") {
								e.preventDefault();
								setOn(!on);
								setPaused(false);
							}
						},
						children: t("ლ")
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "absolute inset-x-3 bottom-3 rounded-xl bg-background/80 p-2 text-center text-[11px] text-muted-foreground",
						children: t("ჩართე ორივე ნებართვა, რომ მცურავი ღილაკი გამოჩნდეს")
					})
				]
			})
		})]
	});
}
function GatedScreenPage() {
	const t = useT();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FeatureGate, {
		perm: "screen",
		title: t("ეკრანის თარგმნა"),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScreenPage, {})
	});
}
function ScreenPage() {
	const t = useT();
	const { lang: ui } = useUiLang();
	const settings = useSettings();
	const ocr = useServerFn(ocrImages);
	const translate = useServerFn(translateText);
	const [shot, setShot] = (0, import_react.useState)(null);
	const [sel, setSel] = (0, import_react.useState)(null);
	const drag = (0, import_react.useRef)(null);
	const imgRef = (0, import_react.useRef)(null);
	const [busy, setBusy] = (0, import_react.useState)(null);
	const [error, setError] = (0, import_react.useState)(null);
	const [result, setResult] = (0, import_react.useState)(null);
	const [translation, setTranslation] = (0, import_react.useState)(null);
	const [supported, setSupported] = (0, import_react.useState)(true);
	(0, import_react.useEffect)(() => {
		setSupported(!!navigator.mediaDevices?.getDisplayMedia);
	}, []);
	const fileRef = (0, import_react.useRef)(null);
	const loadImage = async (src) => {
		setError(null);
		setResult(null);
		setTranslation(null);
		setSel(null);
		try {
			const blob = typeof src === "string" ? await (await fetch(src)).blob() : src;
			const bmp = await createImageBitmap(blob);
			const scale = Math.min(1, 2e3 / Math.max(bmp.width, bmp.height));
			const w = Math.round(bmp.width * scale), h = Math.round(bmp.height * scale);
			const c = document.createElement("canvas");
			c.width = w;
			c.height = h;
			c.getContext("2d").drawImage(bmp, 0, 0, w, h);
			const scaled = await createImageBitmap(c);
			setShot({
				url: c.toDataURL("image/jpeg", .85),
				w,
				h,
				bmp: scaled
			});
		} catch {
			setError(t("სურათის გახსნა ვერ მოხერხდა. სცადე PNG ან JPG ფაილი."));
		}
	};
	(0, import_react.useEffect)(() => {
		let shared = null;
		try {
			shared = sessionStorage.getItem("lv.shared");
			sessionStorage.removeItem("lv.shared");
		} catch {}
		if (shared) {
			loadImage(shared);
			toast.success(t("გაზიარებული სკრინშოტი ჩაიტვირთა — მონიშნე არე და ამოიცანი."));
		}
	}, []);
	const capture = async () => {
		setError(null);
		setResult(null);
		setTranslation(null);
		setSel(null);
		let stream = null;
		try {
			stream = await navigator.mediaDevices.getDisplayMedia({
				video: true,
				audio: false
			});
			const video = document.createElement("video");
			video.srcObject = stream;
			video.muted = true;
			await video.play();
			await new Promise((r) => requestAnimationFrame(() => r(null)));
			const bmp = await createImageBitmap(video);
			const c = document.createElement("canvas");
			c.width = bmp.width;
			c.height = bmp.height;
			c.getContext("2d").drawImage(bmp, 0, 0);
			setShot({
				url: c.toDataURL("image/jpeg", .8),
				w: bmp.width,
				h: bmp.height,
				bmp
			});
		} catch {
			setError(t("ეკრანის გადაღება გაუქმდა ან ნებართვა არ მოგვცა."));
		} finally {
			stream?.getTracks().forEach((k) => k.stop());
		}
	};
	const point = (e) => {
		const r = imgRef.current.getBoundingClientRect();
		return {
			x: (e.clientX - r.left) / r.width * 100,
			y: (e.clientY - r.top) / r.height * 100
		};
	};
	const recognise = async () => {
		if (!shot) return;
		setBusy("ocr");
		setError(null);
		setResult(null);
		setTranslation(null);
		const crop = sel && sel.w > 1 && sel.h > 1 ? {
			x: sel.x / 100 * shot.w,
			y: sel.y / 100 * shot.h,
			w: sel.w / 100 * shot.w,
			h: sel.h / 100 * shot.h
		} : void 0;
		const url = canvasToDataUrl(shot.bmp, shot.w, shot.h, {
			grayscale: false,
			contrast: 1.1
		}, crop);
		const r = await ocr({ data: { images: [url] } }).catch(() => ({
			paragraphs: [],
			languages: [],
			error: "unavailable"
		}));
		setBusy(null);
		if (r.error) setError(t(OCR_ERRORS[r.error] ?? OCR_ERRORS["unavailable"]));
		else if (!r.paragraphs.length) setError(t("ამ არეში ტექსტი ვერ მოიძებნა."));
		else setResult(r);
	};
	const doTranslate = async () => {
		if (!result) return;
		setBusy("tr");
		const r = await translate({ data: {
			text: result.paragraphs.map((p) => p.text).join("\n\n").slice(0, 8e3),
			target: settings.target
		} }).catch(() => ({
			text: "",
			error: "unavailable"
		}));
		setBusy(null);
		if (r.error || !r.text) toast.error(t("თარგმანი მიუწვდომელია. სცადე ხელახლა."));
		else setTranslation(r.text);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto max-w-4xl px-4 py-10",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "font-display text-4xl font-bold tracking-tight md:text-5xl",
				children: ui === "ka" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					t("ეკრანის"),
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-gold",
						children: t("თარგმნა")
					})
				] }) : t("ეკრანის თარგმნა")
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-muted-foreground",
				children: t("აირჩიე ეკრანი, ფანჯარა ან ბრაუზერის ჩანართი. ვიღებთ მხოლოდ ერთ კადრს და მაშინვე ვაჩერებთ გადაღებას.")
			}),
			!settings.aiConsent ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 rounded-3xl glass p-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: t("ამისთვის საჭიროა AI დამუშავება.") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					asChild: true,
					variant: "outline",
					className: "mt-3 rounded-full",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/settings",
						children: t("ჩართვა")
					})
				})]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						className: "rounded-full bg-gold",
						disabled: !supported,
						onClick: () => void capture(),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MonitorUp, {}),
							" ",
							t("ეკრანის გადაღება")
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						variant: "outline",
						className: "ml-2 rounded-full",
						onClick: () => fileRef.current?.click(),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImageUp, {}),
							" ",
							t("სკრინშოტის ატვირთვა")
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						ref: fileRef,
						type: "file",
						accept: "image/png,image/jpeg,image/webp",
						className: "hidden",
						"aria-label": t("სკრინშოტის ფაილი"),
						onChange: (e) => {
							const f = e.target.files?.[0];
							e.target.value = "";
							if (f) loadImage(f);
						}
					}),
					!supported && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted-foreground",
						children: t("ეს ბრაუზერი ეკრანის გადაღებას არ უჭერს მხარს (ტელეფონის ბრაუზერების უმეტესობა). ატვირთე სკრინშოტი ან გაუზიარე ის LinguaVision-ს.")
					}),
					shot && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-3xl glass p-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mb-2 flex items-center gap-2 text-sm text-muted-foreground",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crop, { className: "h-4 w-4" }),
									" ",
									t("გადაათრიე არის მოსანიშნად, ან ამოიცანი მთელი ეკრანი.")
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative touch-none select-none overflow-hidden rounded-xl",
								onPointerDown: (e) => {
									const p = point(e);
									drag.current = p;
									setSel({
										x: p.x,
										y: p.y,
										w: 0,
										h: 0
									});
									e.target.setPointerCapture(e.pointerId);
								},
								onPointerMove: (e) => {
									if (!drag.current) return;
									const p = point(e);
									const s = drag.current;
									setSel({
										x: Math.min(s.x, p.x),
										y: Math.min(s.y, p.y),
										w: Math.abs(p.x - s.x),
										h: Math.abs(p.y - s.y)
									});
								},
								onPointerUp: () => {
									drag.current = null;
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									ref: imgRef,
									src: shot.url,
									alt: t("ეკრანის კადრი"),
									className: "w-full",
									draggable: false
								}), sel && sel.w > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "pointer-events-none absolute border-2 border-primary bg-primary/15 shadow-glow",
									style: {
										left: `${sel.x}%`,
										top: `${sel.y}%`,
										width: `${sel.w}%`,
										height: `${sel.h}%`
									}
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-3 flex flex-wrap gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									className: "rounded-full",
									disabled: !!busy,
									onClick: () => void recognise(),
									children: [
										busy === "ocr" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Languages, {}),
										" ",
										sel && sel.w > 1 ? t("მონიშნული არის ამოცნობა") : t("მთელი კადრის ამოცნობა")
									]
								}), sel && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "ghost",
									className: "rounded-full",
									onClick: () => setSel(null),
									children: t("მონიშვნის მოხსნა")
								})]
							})
						]
					}),
					error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						role: "alert",
						className: "text-destructive",
						children: error
					}),
					result && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(OcrReview, {
						result,
						extra: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-4",
							children: translation ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-2xl bg-secondary p-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mb-2 flex items-center justify-between text-xs text-ai",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("AI თარგმანი") }), "share" in navigator && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										className: "inline-flex items-center gap-1 text-foreground",
										onClick: () => void navigator.share({ text: translation }),
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Share2, { className: "h-3 w-3" }),
											" ",
											t("გაზიარება")
										]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									dir: "auto",
									className: "whitespace-pre-wrap",
									children: translation
								})]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								variant: "secondary",
								className: "rounded-full",
								disabled: busy === "tr",
								onClick: () => void doTranslate(),
								children: [
									busy === "tr" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Languages, {}),
									" ",
									t("მთლიანი ტექსტის თარგმნა")
								]
							})
						})
					}, result.paragraphs.length + (result.paragraphs[0]?.text ?? ""))
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-10 rounded-3xl glass p-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "flex items-center gap-2 font-display text-xl font-semibold",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Share2, { className: "h-5 w-5 text-primary" }),
							" ",
							t("სკრინშოტის გაზიარება ტელეფონიდან")
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ol", {
						className: "mt-3 list-decimal space-y-1 pl-5 text-sm text-muted-foreground",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: t("გახსენი LinguaVision Chrome-ში და მენიუდან აირჩიე „მთავარ ეკრანზე დამატება“.") }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: t("გადაიღე სკრინშოტი ნებისმიერ აპლიკაციაში.") }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: t("დააჭირე „გაზიარება“ და აირჩიე LinguaVision — სურათი აქ გაიხსნება სათარგმნად.") })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-xs text-muted-foreground",
						children: t("სურათი სერვერზე არ ინახება. გაზიარება მუშაობს მხოლოდ გამოქვეყნებულ, დაინსტალირებულ აპლიკაციაში.")
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-6 rounded-3xl border border-dashed p-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "flex items-center gap-2 font-display text-xl font-semibold",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Smartphone, { className: "h-5 w-5 text-primary" }),
							" ",
							t("Android: მცურავი ღილაკი (სიმულაცია)")
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm text-muted-foreground",
						children: t("ასე იმუშავებს მომავალი Android აპლიკაცია: შენი ცალსახა თანხმობით, პაუზისა და შეჩერების ღილაკებით. ფარული ჩაწერა არ იქნება. ქვემოთ — ინტერაქტიული სიმულატორი.")
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-4",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AndroidSimulator, {})
					})
				]
			})
		]
	});
}
//#endregion
export { GatedScreenPage as component };
