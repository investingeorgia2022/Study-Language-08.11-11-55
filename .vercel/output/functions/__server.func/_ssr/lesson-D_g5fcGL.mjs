import { o as __toESM } from "../_runtime.mjs";
import { b as Link, x as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { l as createServerFn } from "./createServerFn-yTfeHp1H.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { g as require_jsx_runtime } from "../_libs/@radix-ui/react-checkbox+[...].mjs";
import { t as useServerFn } from "./useServerFn-CrZF2pjq.mjs";
import { t as requireSupabaseAuth } from "./auth-middleware-DXDAgtZ3.mjs";
import { c as useT, l as useUiLang } from "./i18n-DpByRiPL.mjs";
import { l as earn } from "./missions-DGhkoEth.mjs";
import { G as speak, I as recordLearningEvent } from "./passport-Dc3nveY2.mjs";
import { t as createSsrRpc } from "./createSsrRpc-D4eTTQrz.mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { $t as CircleX, B as RefreshCw, I as RotateCw, It as FileHeadphone, J as PenTool, L as RotateCcw, Mt as Flag, Nt as FileUp, O as ShieldAlert, On as ArrowLeft, Pt as FileText, Rt as Eye, St as Image, U as Plus, Ut as Ear, Wt as Dumbbell, _n as BookmarkPlus, _t as Library, a as Volume2, d as TriangleAlert, dn as Camera, en as CircleQuestionMark, in as CircleCheck, it as MessageSquare, m as Trash2, o as VideoOff, pt as LoaderCircle, r as WifiOff, tn as CirclePlus, vn as BookmarkCheck, vt as Layers, wn as Award, x as Sparkles, yn as BookOpen, yt as Languages } from "../_libs/lucide-react.mjs";
import { t as supabase } from "./client-Bfdk5EIj.mjs";
import { t as Button } from "./button-Bw0yELZO.mjs";
import { m as useActiveProfile } from "./profiles-CMjFNETm.mjs";
import { a as boolean, c as number, d as string, f as unknown, i as array, l as object, o as custom, r as _enum, u as record } from "../_libs/tanstack__zod-adapter+zod.mjs";
import { g as useVocab, m as useMyVocab, s as keyOf } from "./vocab-DSQQjjdV.mjs";
import { t as Textarea } from "./textarea-DwLvULbt.mjs";
import { a as takeLifeLessonDraft, i as sendToShadow, r as sendToReader, t as sendScene } from "./handoff-DGl5k-3k.mjs";
import { t as Input } from "./input-BMa0P1yt.mjs";
import { t as Switch } from "./switch-FKj4OYXN.mjs";
import { r as useAuth } from "./auth-Ji5LT-8T.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as Label } from "./label-DBD1bRRP.mjs";
import { C as useLifeLessons, S as suggestCefrForLearner, _ as resolveTargetLang, a as buildLessonIdempotencyKey, b as saveLifeLessonRecord, c as detectSourceLanguage, d as getLifeLessonById, f as isListeningAvailable, g as patchLifeLessonRecord, h as parseSubtitleTranscript, i as MAX_TEXT_CHARS, l as findLifeLessonByIdempotencyKey, m as markLessonSectionCompleted, n as MAX_DOCUMENT_BYTES, o as classifyInputFile, p as linkVocabKeyToLesson, r as MAX_IMAGE_BYTES, s as deleteLifeLessonRecord, t as MAX_AUDIO_BYTES, u as findUncertainSpans, v as sanitizePlainText, x as splitParagraphs, y as saveLessonVocabCandidate } from "./life-lesson-D2EF_sgf.mjs";
import { a as useSettings, i as setSettings } from "./settings-CaKnb7jx.mjs";
import { t as Route } from "./lesson-Bz7iknXI.mjs";
import { t as ocrImages } from "./ai.functions-k5LBQtSy.mjs";
import { n as imageFileToDataUrl, r as pdfToDataUrls } from "./images-D-EXi3vt.mjs";
import { t as extractText } from "./import-file-7lNWBeVd.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/lesson-D_g5fcGL.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function LessonCompletionStage({ record, xpEarned, onBackToLesson, onCreateNew }) {
	const t = useT();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "mx-auto max-w-2xl rounded-3xl luxury-card p-6 text-center sm:p-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-verified/15 text-verified",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-7 w-7" })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "mt-4 font-display text-2xl font-bold text-foreground sm:text-3xl",
				children: t("გაკვეთილი დასრულებულია!")
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				dir: "auto",
				className: "mt-1.5 text-sm text-muted-foreground",
				children: record.title
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 grid gap-3 sm:grid-cols-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl border border-border bg-secondary/40 p-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-muted-foreground",
							children: t("ქვიზის შედეგი")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-1 font-display text-2xl font-bold tabular-nums text-foreground",
							children: [record.quizScore ?? 0, "%"]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl border border-border bg-secondary/40 p-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-muted-foreground",
							children: t("შენახული სიტყვები")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 font-display text-2xl font-bold tabular-nums text-foreground",
							children: record.linkedVocabKeys.length
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl border border-border bg-secondary/40 p-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-muted-foreground",
							children: t("დაგროვებული XP")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-1 inline-flex items-center gap-1 font-display text-2xl font-bold tabular-nums text-primary",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Award, { className: "h-5 w-5" }),
								" +",
								xpEarned
							]
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-5 text-xs text-muted-foreground",
				children: t("შენახული სიტყვები უკვე ჩანიშნულია SM-2 განმეორების გრაფიკში.")
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 grid gap-2.5 sm:grid-cols-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						asChild: true,
						size: "lg",
						className: "rounded-xl bg-gold text-primary-foreground shadow-glow",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/practice",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dumbbell, { className: "h-4 w-4" }), t("პრაქტიკა და გამეორება")]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						asChild: true,
						size: "lg",
						variant: "outline",
						className: "rounded-xl",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/vocabulary",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Library, { className: "h-4 w-4" }), t("პირადი ლექსიკონი")]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						asChild: true,
						size: "lg",
						variant: "outline",
						className: "rounded-xl",
						onClick: () => sendToReader(record.correctedText),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/read",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "h-4 w-4" }), t("მკითხველში გახსნა")]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						size: "lg",
						variant: "outline",
						className: "rounded-xl",
						onClick: onCreateNew,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CirclePlus, { className: "h-4 w-4" }), t("ახალი გაკვეთილი")]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "ghost",
				className: "mt-4 rounded-xl text-xs text-muted-foreground",
				onClick: onBackToLesson,
				children: t("გაკვეთილზე დაბრუნება")
			})
		]
	});
}
function LessonImportStage({ online, savedLessons, initialText = "", onSubmitText, onSelectFile, onOpenLesson, onDeleteLesson }) {
	const t = useT();
	const settings = useSettings();
	const [pastedText, setPastedText] = (0, import_react.useState)(initialText);
	const [dragOver, setDragOver] = (0, import_react.useState)(false);
	const [fileError, setFileError] = (0, import_react.useState)(null);
	const [confirmDeleteId, setConfirmDeleteId] = (0, import_react.useState)(null);
	const cameraRef = (0, import_react.useRef)(null);
	const imagePdfRef = (0, import_react.useRef)(null);
	const docRef = (0, import_react.useRef)(null);
	const audioRef = (0, import_react.useRef)(null);
	const handleFile = (file) => {
		if (!file) return;
		setFileError(null);
		const cls = classifyInputFile(file);
		if (!cls.ok) {
			if (cls.reason === "video_unsupported") setFileError(t("ვიდეო ფაილების პირდაპირი დამუშავება ჯერ არ არის მხარდაჭერილი. გთხოვ ატვირთე აუდიო (.mp3, .wav, .m4a, .ogg) ან ჩასვი .vtt / .srt ტრანსკრიპტი."));
			else if (cls.reason === "too_large") setFileError(t("ფაილი აღემატება დასაშვებ ზომას (სურათი 15MB, დოკუმენტი 30MB, აუდიო 5.5MB)."));
			else if (cls.reason === "empty_file") setFileError(t("არჩეული ფაილი ცარიელია."));
			else setFileError(t("ეს ფორმატი მხარდაჭერილი არ არის. გამოიყენე JPG/PNG/WEBP, PDF, EPUB, TXT/MD/CSV, VTT/SRT ან აუდიო (MP3/WAV/M4A/OGG/WEBM)."));
			return;
		}
		onSelectFile(file);
	};
	const trimmedLen = pastedText.trim().length;
	const textTooLong = trimmedLen > MAX_TEXT_CHARS;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [
			!online && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				role: "status",
				className: "flex items-start gap-3 rounded-2xl border border-amber-500/40 bg-amber-500/10 p-4 text-sm text-foreground",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WifiOff, { className: "mt-0.5 h-4 w-4 shrink-0 text-amber-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-semibold",
					children: t("ოფლაინ რეჟიმი")
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-0.5 text-xs text-muted-foreground",
					children: t("ინტერნეტის გარეშე შეგიძლია გააგრძელო უკვე შენახული გაკვეთილები და სიტყვები, ხოლო ახალი AI ანალიზი და OCR საჭიროებს კავშირს.")
				})] })]
			}),
			!settings.aiConsent && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				role: "region",
				"aria-label": t("AI დამუშავების თანხმობა"),
				className: "rounded-3xl border border-primary/40 bg-primary/8 p-5",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-start justify-between gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex min-w-0 flex-1 items-start gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "mt-0.5 h-5 w-5 shrink-0 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-sm font-semibold text-foreground",
								children: t("AI დამუშავებისთვის საჭიროა თანხმობა")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-xs leading-relaxed text-muted-foreground",
								children: t("გაკვეთილის შესაქმნელად დამატებული ტექსტი, სურათი ან აუდიო იგზავნება კონფიგურირებულ AI სერვისზე. ჩასწორება და ადგილობრივი შემოტანა ყოველთვის შენს კონტროლშია.")
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex shrink-0 flex-wrap items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							size: "sm",
							className: "rounded-xl bg-gold text-primary-foreground shadow-glow",
							onClick: () => setSettings({ aiConsent: true }),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-3.5 w-3.5" }), t("თანხმობა და ჩართვა")]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							size: "sm",
							variant: "outline",
							className: "rounded-xl",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/settings",
								children: t("პარამეტრები")
							})
						})]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				"aria-label": t("მასალის შემოტანა"),
				onDragOver: (e) => {
					e.preventDefault();
					setDragOver(true);
				},
				onDragLeave: () => setDragOver(false),
				onDrop: (e) => {
					e.preventDefault();
					setDragOver(false);
					handleFile(e.dataTransfer.files?.[0]);
				},
				className: cn("rounded-3xl luxury-card p-5 transition-colors sm:p-7", dragOver && "border-primary bg-primary/5"),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col gap-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-start justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-xl font-semibold text-foreground",
								children: t("აირჩიე რეალური მასალა")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-xs text-muted-foreground",
								children: t("მენიუ, ჩეკი, წერილი, წიგნის გვერდი, დოკუმენტი, სუბტიტრები ან ხმოვანი ჩანაწერი.")
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "inline-flex items-center gap-1.5 rounded-xl border border-border bg-secondary/70 px-3 py-1 text-xs text-muted-foreground",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-3.5 w-3.5 text-primary" }), t("ჯერ შეამოწმებ ტექსტს, შემდეგ შეიქმნება გაკვეთილი")]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							ref: cameraRef,
							type: "file",
							accept: "image/*",
							capture: "environment",
							className: "hidden",
							onChange: (e) => {
								handleFile(e.target.files?.[0]);
								e.target.value = "";
							}
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							ref: imagePdfRef,
							type: "file",
							accept: "image/jpeg,image/png,image/webp,image/gif,image/bmp,application/pdf,.pdf",
							className: "hidden",
							onChange: (e) => {
								handleFile(e.target.files?.[0]);
								e.target.value = "";
							}
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							ref: docRef,
							type: "file",
							accept: ".txt,.md,.csv,.epub,.vtt,.srt,text/plain,text/markdown,text/csv,application/epub+zip",
							className: "hidden",
							onChange: (e) => {
								handleFile(e.target.files?.[0]);
								e.target.value = "";
							}
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							ref: audioRef,
							type: "file",
							accept: "audio/mpeg,audio/wav,audio/ogg,audio/mp4,audio/x-m4a,audio/webm,.mp3,.wav,.ogg,.m4a,.webm",
							className: "hidden",
							onChange: (e) => {
								handleFile(e.target.files?.[0]);
								e.target.value = "";
							}
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-3 sm:grid-cols-2 lg:grid-cols-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => cameraRef.current?.click(),
									className: "flex flex-col items-start gap-2 rounded-2xl border border-border bg-secondary/50 p-4 text-start transition-colors hover:border-primary/45 hover:bg-secondary",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "grid h-9 w-9 place-items-center rounded-xl bg-gold text-primary-foreground shadow-glow",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Camera, { className: "h-4 w-4" })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-sm font-semibold text-foreground",
											children: t("კამერით გადაღება")
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-xs text-muted-foreground",
											children: t("ფოტო პირდაპირ კამერიდან")
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => imagePdfRef.current?.click(),
									className: "flex flex-col items-start gap-2 rounded-2xl border border-border bg-secondary/50 p-4 text-start transition-colors hover:border-primary/45 hover:bg-secondary",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "grid h-9 w-9 place-items-center rounded-xl border border-border bg-background text-primary",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Image, { className: "h-4 w-4" })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-sm font-semibold text-foreground",
											children: t("ფოტო ან PDF")
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-xs text-muted-foreground",
											children: [
												"JPG, PNG, WEBP, PDF (",
												Math.round(MAX_IMAGE_BYTES / 1024 / 1024),
												"/",
												Math.round(MAX_DOCUMENT_BYTES / 1024 / 1024),
												" MB)"
											]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => docRef.current?.click(),
									className: "flex flex-col items-start gap-2 rounded-2xl border border-border bg-secondary/50 p-4 text-start transition-colors hover:border-primary/45 hover:bg-secondary",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "grid h-9 w-9 place-items-center rounded-xl border border-border bg-background text-primary",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "h-4 w-4" })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-sm font-semibold text-foreground",
											children: t("დოკუმენტი / სუბტიტრი")
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-xs text-muted-foreground",
											children: "EPUB, TXT, MD, CSV, VTT, SRT"
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => audioRef.current?.click(),
									className: "flex flex-col items-start gap-2 rounded-2xl border border-border bg-secondary/50 p-4 text-start transition-colors hover:border-primary/45 hover:bg-secondary",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "grid h-9 w-9 place-items-center rounded-xl border border-border bg-background text-primary",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileHeadphone, { className: "h-4 w-4" })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-sm font-semibold text-foreground",
											children: t("აუდიო ჩანაწერი")
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-xs text-muted-foreground",
											children: [
												"MP3, WAV, M4A, OGG, WEBM (",
												(MAX_AUDIO_BYTES / 1e6).toFixed(1),
												" MB)"
											]
										})
									]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-2 text-xs text-muted-foreground",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileUp, { className: "h-3.5 w-3.5 shrink-0 text-subtle" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("ან გადმოათრიე ფაილი აქ.") }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "inline-flex items-center gap-1 text-subtle",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(VideoOff, { className: "h-3.5 w-3.5" }), t("ვიდეო ფაილები (.mp4/.mov) ჯერ არ არის მხარდაჭერილი — გამოიყენე აუდიო ან .vtt/.srt.")]
								})
							]
						}),
						fileError && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							role: "alert",
							className: "flex items-start gap-2.5 rounded-2xl border border-destructive/40 bg-destructive/10 p-3.5 text-sm text-destructive",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "mt-0.5 h-4 w-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: fileError })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "border-t border-border pt-5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mb-2 flex items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										htmlFor: "ltl-paste-input",
										className: "text-sm font-semibold text-foreground",
										children: t("ან ჩასვი ტექსტი პირდაპირ")
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: cn("text-xs tabular-nums", textTooLong ? "font-semibold text-destructive" : "text-muted-foreground"),
										children: [
											trimmedLen,
											" / ",
											MAX_TEXT_CHARS
										]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
									id: "ltl-paste-input",
									dir: "auto",
									value: pastedText,
									onChange: (e) => {
										setPastedText(e.target.value);
										if (fileError) setFileError(null);
									},
									placeholder: t("ჩასვი შეტყობინება, მენიუ, სტატიის ნაწყვეტი, დიალოგი ან ჩანიშვნა…"),
									className: "min-h-36 resize-y rounded-2xl border border-border bg-background-alt/80 p-4 font-read text-lg focus-visible:ring-1"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-3 flex flex-wrap items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-muted-foreground",
										children: t("ტექსტი გაიწმინდება სახიფათო HTML თეგებისგან, აბზაცები და ნიკუდი შენარჩუნდება.")
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										size: "lg",
										className: "rounded-xl bg-gold text-primary-foreground shadow-glow",
										disabled: !trimmedLen || textTooLong,
										onClick: () => onSubmitText(pastedText),
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Layers, { className: "h-4 w-4" }), t("ტექსტის შემოწმებაზე გადასვლა")]
									})]
								})
							]
						})
					]
				})
			}),
			savedLessons.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				"aria-label": t("შენახული გაკვეთილები"),
				className: "rounded-3xl luxury-card p-5 sm:p-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
					className: "font-display text-lg font-semibold text-foreground",
					children: [
						t("შენახული გაკვეთილები"),
						" (",
						savedLessons.length,
						")"
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-4 grid gap-3 sm:grid-cols-2",
					children: savedLessons.map((item) => {
						const confirming = confirmDeleteId === item.id;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex flex-col justify-between gap-3 rounded-2xl border border-border bg-secondary/40 p-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "truncate font-display text-sm font-semibold text-foreground",
											children: item.title
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: cn("shrink-0 rounded-full px-2 py-0.5 text-[11px] font-medium", item.status === "completed" ? "bg-verified/15 text-verified" : "bg-primary/15 text-primary"),
											children: item.status === "completed" ? t("დასრულებული") : t("მზადაა")
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 line-clamp-2 text-xs text-muted-foreground",
										children: item.lesson.contextSummary
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "mt-2 text-[11px] tabular-nums text-subtle",
										children: [
											item.sourceLang.toUpperCase(),
											" → ",
											item.targetLang.toUpperCase(),
											" ·",
											" ",
											item.level,
											" · ",
											item.linkedVocabKeys.length,
											" ",
											t("შენახული სიტყვა"),
											item.quizScore !== null ? ` · ${t("ქვიზი")} ${item.quizScore}%` : ""
										]
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center justify-between gap-2 border-t border-border/70 pt-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "sm",
									variant: "outline",
									className: "rounded-xl",
									onClick: () => onOpenLesson(item),
									children: t("გახსნა")
								}), confirming ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										size: "sm",
										variant: "destructive",
										className: "h-8 rounded-xl px-2.5 text-xs",
										onClick: () => {
											setConfirmDeleteId(null);
											onDeleteLesson(item);
										},
										children: t("დადასტურება")
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										size: "sm",
										variant: "ghost",
										className: "h-8 rounded-xl px-2 text-xs",
										onClick: () => setConfirmDeleteId(null),
										children: t("გაუქმება")
									})]
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									size: "sm",
									variant: "ghost",
									className: "h-8 rounded-xl px-2.5 text-xs text-muted-foreground hover:text-destructive",
									"aria-label": t("წყაროსა და გაკვეთილის წაშლა"),
									onClick: () => setConfirmDeleteId(item.id),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-3.5 w-3.5" }), t("წაშლა")]
								})]
							})]
						}, item.id);
					})
				})]
			})
		]
	});
}
var TTS_LOCALE = {
	he: "he-IL",
	en: "en-US",
	ka: "ka-GE"
};
var TABS = [
	{
		id: "source",
		label: "წყარო"
	},
	{
		id: "vocab",
		label: "ლექსიკონი"
	},
	{
		id: "grammar",
		label: "გრამატიკა"
	},
	{
		id: "comprehension",
		label: "გაგება"
	},
	{
		id: "practice",
		label: "პრაქტიკა"
	},
	{
		id: "quiz",
		label: "ქვიზი"
	}
];
function LessonPlayerStage({ record, audioUrl, online, aiConsent, regeneratingSection, onMarkSection, onLinkVocab, onUpdateDraft, onReportAndRegenerate, onCompleteQuiz, onDeleteLesson, onCreateNew }) {
	const t = useT();
	const navigate = useNavigate();
	const allVocab = useVocab();
	const [tab, setTab] = (0, import_react.useState)("vocab");
	const [highlightedPara, setHighlightedPara] = (0, import_react.useState)(null);
	const [revealedAnswers, setRevealedAnswers] = (0, import_react.useState)({});
	const [revealedHints, setRevealedHints] = (0, import_react.useState)({});
	const [quizAnswers, setQuizAnswers] = (0, import_react.useState)({});
	const [quizSubmitted, setQuizSubmitted] = (0, import_react.useState)(false);
	const [confirmDelete, setConfirmDelete] = (0, import_react.useState)(false);
	const paraRefs = (0, import_react.useRef)({});
	const listeningOk = isListeningAvailable(record.hasUploadedAudio);
	const savedKeys = (0, import_react.useMemo)(() => {
		const set = /* @__PURE__ */ new Set();
		for (const item of allVocab) if ((item.profileId ?? "parent") === record.profileId) set.add(item.id);
		return set;
	}, [allVocab, record.profileId]);
	const isVocabSaved = (cand) => {
		const k = keyOf(cand.word, record.sourceLang, record.targetLang);
		return savedKeys.has(k) || record.linkedVocabKeys.includes(k);
	};
	const handleSaveWord = (cand) => {
		const res = saveLessonVocabCandidate(cand, record);
		onLinkVocab(res.vocabKey);
		if (res.added) toast.success(t("სიტყვა შენახულია პირად ლექსიკონში"));
		else toast(t("ეს სიტყვა უკვე გაქვს ლექსიკონში"));
		onMarkSection("vocab");
	};
	const handleSaveAllVocab = () => {
		let addedCount = 0;
		let dupCount = 0;
		for (const cand of record.lesson.vocabCandidates) {
			const res = saveLessonVocabCandidate(cand, record);
			onLinkVocab(res.vocabKey);
			if (res.added) addedCount++;
			else dupCount++;
		}
		if (addedCount > 0) toast.success(t("დაემატა {n} ახალი სიტყვა", { n: addedCount }));
		else if (dupCount > 0) toast(t("ყველა სიტყვა უკვე შენახულია ლექსიკონში"));
		onMarkSection("vocab");
	};
	const jumpToSource = (paragraphIndex) => {
		setHighlightedPara(paragraphIndex);
		setTab("source");
		window.setTimeout(() => {
			paraRefs.current[paragraphIndex]?.scrollIntoView?.({
				behavior: "smooth",
				block: "center"
			});
		}, 60);
	};
	const trackedSections = [
		"vocab",
		"grammar",
		"comprehension",
		"speaking",
		"quiz"
	];
	const doneCount = trackedSections.filter((s) => record.completedSections.includes(s)).length;
	const submitQuiz = () => {
		const items = record.lesson.reviewQuiz;
		if (items.length === 0) return;
		let correct = 0;
		items.forEach((q, idx) => {
			if (quizAnswers[idx] === q.answer) correct++;
		});
		const score = Math.round(correct / items.length * 100);
		setQuizSubmitted(true);
		onMarkSection("quiz");
		onCompleteQuiz(score);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "rounded-3xl luxury-card p-5 sm:p-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-start justify-between gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0 flex-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center gap-2 text-xs text-muted-foreground",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "rounded-full bg-primary/15 px-2.5 py-0.5 font-semibold text-primary",
											children: record.level
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "rounded-full border border-border bg-secondary/60 px-2.5 py-0.5 uppercase",
											children: [
												record.sourceLang,
												" → ",
												record.targetLang
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "tabular-nums",
											children: [
												doneCount,
												" / ",
												trackedSections.length,
												" ",
												t("სექცია")
											]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									dir: "auto",
									className: "mt-2 font-display text-2xl font-bold text-foreground sm:text-3xl",
									children: record.title
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									dir: "auto",
									className: "mt-1.5 text-sm leading-relaxed text-muted-foreground",
									children: record.lesson.contextSummary
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									size: "sm",
									variant: "outline",
									className: "rounded-xl",
									onClick: () => {
										sendToReader(record.correctedText);
										navigate({ to: "/read" });
									},
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "h-3.5 w-3.5" }), t("მკითხველში გახსნა")]
								}),
								listeningOk && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									size: "sm",
									variant: "outline",
									className: "rounded-xl",
									onClick: () => {
										sendToShadow(record.correctedText);
										navigate({ to: "/coach" });
									},
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ear, { className: "h-3.5 w-3.5" }), t("ხმამაღლა კითხვა")]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "sm",
									variant: "ghost",
									className: "rounded-xl",
									onClick: onCreateNew,
									children: t("ახალი მასალა")
								})
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-4 h-1.5 w-full overflow-hidden rounded-full bg-secondary",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "h-full rounded-full bg-gold transition-[width] duration-300",
							style: { width: `${Math.round(doneCount / trackedSections.length * 100)}%` }
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-border/70 pt-3 text-xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-muted-foreground",
							children: [
								t("შენახული სიტყვები ამ გაკვეთილიდან"),
								":",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
									className: "tabular-nums text-foreground",
									children: record.linkedVocabKeys.length
								})
							]
						}), confirmDelete ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-destructive",
									children: t("წაიშალოს წყაროც და გაკვეთილიც?")
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "sm",
									variant: "destructive",
									className: "h-7 rounded-xl px-2.5 text-xs",
									onClick: onDeleteLesson,
									children: t("წაშლა")
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "sm",
									variant: "ghost",
									className: "h-7 rounded-xl px-2 text-xs",
									onClick: () => setConfirmDelete(false),
									children: t("გაუქმება")
								})
							]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							size: "sm",
							variant: "ghost",
							className: "h-7 rounded-xl px-2 text-xs text-muted-foreground hover:text-destructive",
							onClick: () => setConfirmDelete(true),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-3.5 w-3.5" }), t("წყაროსა და გაკვეთილის წაშლა")]
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				role: "tablist",
				"aria-label": t("გაკვეთილის სექციები"),
				className: "flex gap-1.5 overflow-x-auto rounded-2xl border border-border bg-secondary/60 p-1.5",
				children: TABS.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					role: "tab",
					"aria-selected": tab === item.id,
					onClick: () => setTab(item.id),
					className: cn("shrink-0 rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm", tab === item.id ? "bg-gold text-primary-foreground shadow-glow" : "text-muted-foreground hover:bg-background/50 hover:text-foreground"),
					children: t(item.label)
				}, item.id))
			}),
			tab === "source" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "space-y-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-3xl luxury-card p-5 sm:p-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display text-lg font-semibold text-foreground",
							children: t("დადასტურებული ორიგინალი ტექსტი")
						}),
						audioUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-3 rounded-2xl border border-border bg-secondary/40 p-3",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("audio", {
								controls: true,
								src: audioUrl,
								className: "w-full"
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
							className: "mt-4 space-y-3",
							children: record.paragraphs.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								ref: (el) => {
									paraRefs.current[p.index] = el;
								},
								className: cn("rounded-2xl border p-4 transition-colors", highlightedPara === p.index ? "border-primary bg-primary/10 ring-1 ring-primary/40" : "border-border bg-background/40"),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mb-1.5 flex items-center justify-between text-xs text-muted-foreground",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
										t("აბზაცი"),
										" ",
										p.index + 1
									] }), p.uncertain && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "rounded-full bg-amber-500/20 px-2 py-0.5 text-[11px] text-amber-600 dark:text-amber-300",
										children: t("დასაზუსტებელი მონაკვეთი")
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									dir: "auto",
									className: "font-read text-lg leading-relaxed text-foreground",
									children: p.text
								})]
							}, p.index))
						})
					]
				}), record.lesson.adaptedVersion && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-3xl border border-primary/35 bg-primary/5 p-5 sm:p-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-4 w-4 text-primary" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "font-display text-lg font-semibold text-foreground",
										children: t("ადაპტირებული ვერსია (AI)")
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "rounded-full bg-primary/15 px-2.5 py-0.5 text-xs font-semibold text-primary",
										children: record.lesson.adaptedVersion.level
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReportSectionControl, {
								section: "adapted",
								busy: regeneratingSection === "adapted",
								disabled: !online || !aiConsent,
								onSubmit: onReportAndRegenerate
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-1 text-xs text-muted-foreground",
							children: [
								t("ეს არის AI-ის მიერ გამარტივებული სასწავლო ვერსია და არ ცვლის ორიგინალ წყაროს."),
								" ",
								record.lesson.adaptedVersion.note
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							dir: "auto",
							className: "mt-4 whitespace-pre-wrap font-read text-lg leading-relaxed text-foreground",
							children: record.lesson.adaptedVersion.text
						})
					]
				})]
			}),
			tab === "vocab" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "space-y-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-3xl luxury-card p-5 sm:p-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
							className: "font-display text-lg font-semibold text-foreground",
							children: [
								t("საკვანძო სიტყვები წყაროდან"),
								" (",
								record.lesson.vocabCandidates.length,
								")"
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-muted-foreground",
							children: t("1 კლიკით შეინახე პირად ლექსიკონში — დუბლიკატები არ იქმნება და ავტომატურად ემატება SM-2 გამეორებას.")
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-2",
							children: [record.lesson.vocabCandidates.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								size: "sm",
								className: "rounded-xl bg-gold text-primary-foreground shadow-glow",
								onClick: handleSaveAllVocab,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookmarkPlus, { className: "h-3.5 w-3.5" }), t("ყველა ახალი სიტყვის შენახვა")]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReportSectionControl, {
								section: "vocab",
								busy: regeneratingSection === "vocab",
								disabled: !online || !aiConsent,
								onSubmit: onReportAndRegenerate
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-4 grid gap-3 md:grid-cols-2",
						children: record.lesson.vocabCandidates.map((cand, i) => {
							const saved = isVocabSaved(cand);
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
								className: "flex flex-col justify-between gap-3 rounded-2xl border border-border bg-background/50 p-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-start justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex flex-wrap items-center gap-2",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														dir: "auto",
														className: "font-read text-xl font-bold text-foreground",
														children: cand.word
													}),
													cand.pos && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "rounded-full bg-secondary px-2 py-0.5 text-[11px] text-muted-foreground",
														children: cand.pos
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "rounded-full bg-primary/15 px-2 py-0.5 text-[11px] font-semibold text-primary",
														children: cand.difficulty
													})
												]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												dir: "auto",
												className: "mt-1 text-sm font-medium text-foreground",
												children: cand.meaning
											})]
										}), listeningOk && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											"aria-label": `${t("გამოთქმა")}: ${cand.word}`,
											onClick: () => speak(cand.word, TTS_LOCALE[record.sourceLang]),
											className: "shrink-0 rounded-xl border border-border bg-secondary/70 p-2 text-muted-foreground hover:text-primary",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "h-4 w-4" })
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mt-2.5 rounded-xl bg-secondary/40 p-2.5 text-xs",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "font-medium text-subtle",
											children: [
												t("წინადადება წყაროდან"),
												":",
												" "
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											dir: "auto",
											className: "font-read text-foreground",
											children: cand.sourceSentence
										})]
									}),
									cand.aiNote && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										dir: "auto",
										className: "mt-2 text-xs text-muted-foreground",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "font-semibold text-primary",
												children: [t("AI შენიშვნა"), ":"]
											}),
											" ",
											cand.aiNote
										]
									})
								] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center justify-between gap-2 border-t border-border/60 pt-2.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => jumpToSource(cand.sourceParagraphIndex),
										className: "truncate text-xs text-primary hover:underline",
										children: [
											t("აბზაცი"),
											" ",
											cand.sourceParagraphIndex + 1,
											" ·",
											" ",
											cand.sourceSpan.slice(0, 28)
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										size: "sm",
										variant: saved ? "secondary" : "outline",
										className: "h-8 rounded-xl px-3 text-xs",
										onClick: () => handleSaveWord(cand),
										children: [saved ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookmarkCheck, { className: "h-3.5 w-3.5 text-verified" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookmarkPlus, { className: "h-3.5 w-3.5" }), saved ? t("შენახულია") : t("შენახვა")]
									})]
								})]
							}, `${cand.word}-${i}`);
						})
					})]
				}), record.lesson.expressions.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-3xl luxury-card p-5 sm:p-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display text-lg font-semibold text-foreground",
							children: t("სასარგებლო გამოთქმები და კოლოკაციები")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReportSectionControl, {
							section: "expressions",
							busy: regeneratingSection === "expressions",
							disabled: !online || !aiConsent,
							onSubmit: onReportAndRegenerate
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-4 space-y-2.5",
						children: record.lesson.expressions.map((exp, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "rounded-2xl border border-border bg-background/50 p-3.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-baseline justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										dir: "auto",
										className: "font-read text-lg font-semibold text-foreground",
										children: exp.phrase
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => jumpToSource(exp.sourceParagraphIndex),
										className: "text-xs text-primary hover:underline",
										children: [
											t("აბზაცი"),
											" ",
											exp.sourceParagraphIndex + 1
										]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									dir: "auto",
									className: "mt-1 text-sm text-foreground",
									children: exp.meaning
								}),
								exp.note && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									dir: "auto",
									className: "mt-1 text-xs text-muted-foreground",
									children: exp.note
								})
							]
						}, idx))
					})]
				})]
			}),
			tab === "grammar" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-3xl luxury-card p-5 sm:p-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-display text-lg font-semibold text-foreground",
						children: t("გრამატიკული დაკვირვებები")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-muted-foreground",
						children: t("წყაროდან მოყვანილი ფრაგმენტი და AI სასწავლო მაგალითი მკაფიოდ გამიჯნულია.")
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							size: "sm",
							variant: "outline",
							className: "rounded-xl",
							onClick: () => onMarkSection("grammar"),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-3.5 w-3.5 text-verified" }), record.completedSections.includes("grammar") ? t("შესწავლილია") : t("მონიშნე შესწავლილად")]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReportSectionControl, {
							section: "grammar",
							busy: regeneratingSection === "grammar",
							disabled: !online || !aiConsent,
							onSubmit: onReportAndRegenerate
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-4 space-y-4",
					children: record.lesson.grammarNotes.map((g, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "rounded-2xl border border-border bg-background/50 p-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
									dir: "auto",
									className: "font-display text-base font-semibold text-foreground",
									children: g.title
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2",
									children: [g.certainty === "uncertain" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "inline-flex items-center gap-1 rounded-full bg-amber-500/20 px-2.5 py-0.5 text-[11px] font-medium text-amber-700 dark:text-amber-300",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "h-3 w-3" }), t("დაუზუსტებელი ანალიზი")]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => jumpToSource(g.sourceParagraphIndex),
										className: "text-xs text-primary hover:underline",
										children: [
											t("აბზაცი"),
											" ",
											g.sourceParagraphIndex + 1
										]
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								dir: "auto",
								className: "mt-2 text-sm leading-relaxed text-foreground",
								children: g.explanation
							}),
							g.certainty === "uncertain" && g.uncertaintyNote && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 rounded-xl bg-amber-500/10 p-2.5 text-xs text-amber-700 dark:text-amber-300",
								children: g.uncertaintyNote
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-3 grid gap-2 sm:grid-cols-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl border border-border/70 bg-secondary/40 p-2.5 text-xs",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "block font-semibold text-subtle",
										children: [t("წყაროდან"), ":"]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										dir: "auto",
										className: "mt-0.5 block font-read text-sm text-foreground",
										children: g.sourceSpan
									})]
								}), g.aiExample && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl border border-primary/25 bg-primary/5 p-2.5 text-xs",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "block font-semibold text-primary",
										children: [t("AI მაგალითი"), ":"]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										dir: "auto",
										className: "mt-0.5 block font-read text-sm text-foreground",
										children: g.aiExample
									})]
								})]
							})
						]
					}, idx))
				})]
			}),
			tab === "comprehension" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "space-y-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-3xl luxury-card p-5 sm:p-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display text-lg font-semibold text-foreground",
							children: t("გაგების შეკითხვები")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								size: "sm",
								variant: "outline",
								className: "rounded-xl",
								onClick: () => onMarkSection("comprehension"),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-3.5 w-3.5 text-verified" }), record.completedSections.includes("comprehension") ? t("შესწავლილია") : t("მონიშნე შესწავლილად")]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReportSectionControl, {
								section: "comprehension",
								busy: regeneratingSection === "comprehension",
								disabled: !online || !aiConsent,
								onSubmit: onReportAndRegenerate
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-4 space-y-3",
						children: record.lesson.comprehensionQuestions.map((q, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "rounded-2xl border border-border bg-background/50 p-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-start justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										dir: "auto",
										className: "font-medium text-foreground",
										children: [
											idx + 1,
											". ",
											q.question
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => jumpToSource(q.sourceParagraphIndex),
										className: "shrink-0 text-xs text-primary hover:underline",
										children: [
											t("აბზაცი"),
											" ",
											q.sourceParagraphIndex + 1
										]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-3 flex flex-wrap gap-2",
									children: [q.hint && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										size: "sm",
										variant: "ghost",
										className: "h-7 rounded-xl px-2.5 text-xs",
										onClick: () => setRevealedHints((s) => ({
											...s,
											[idx]: !s[idx]
										})),
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleQuestionMark, { className: "h-3.5 w-3.5" }), revealedHints[idx] ? t("მინიშნების დამალვა") : t("მინიშნება")]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										size: "sm",
										variant: "outline",
										className: "h-7 rounded-xl px-2.5 text-xs",
										onClick: () => setRevealedAnswers((s) => ({
											...s,
											[idx]: !s[idx]
										})),
										children: revealedAnswers[idx] ? t("პასუხის დამალვა") : t("პასუხის ნახვა")
									})]
								}),
								revealedHints[idx] && q.hint && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									dir: "auto",
									className: "mt-2 rounded-xl bg-secondary/50 p-2.5 text-xs text-muted-foreground",
									children: q.hint
								}),
								revealedAnswers[idx] && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									dir: "auto",
									className: "mt-2 rounded-xl border border-verified/30 bg-verified/10 p-2.5 text-sm text-foreground",
									children: q.answer
								})
							]
						}, idx))
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-3xl luxury-card p-5 sm:p-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ear, { className: "h-4 w-4 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display text-lg font-semibold text-foreground",
							children: t("მოსმენის სავარჯიშოები")
						})]
					}), !listeningOk ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-xs text-muted-foreground",
						children: t("მოსმენის დავალებები ამ მოწყობილობაზე ან ამ წყაროსთვის მიუწვდომელია — საჭიროა ატვირთული აუდიო ან ბრაუზერის ხმოვანი მხარდაჭერა.")
					}) : record.lesson.listeningTasks.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-xs text-muted-foreground",
						children: t("ამ ტექსტის მოსასმენად შეგიძლია გამოიყენო „ხმამაღლა კითხვა“ ღილაკი ზემოთ, ან დაამატო აუდიო წყარო.")
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4 space-y-3",
						children: [audioUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("audio", {
							controls: true,
							src: audioUrl,
							className: "w-full"
						}), record.lesson.listeningTasks.map((task, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl border border-border bg-background/50 p-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									dir: "auto",
									className: "text-sm font-medium text-foreground",
									children: task.prompt
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									dir: "auto",
									className: "mt-1.5 text-xs text-muted-foreground",
									children: task.focusQuestion
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-2 flex flex-wrap gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										size: "sm",
										variant: "outline",
										className: "h-8 rounded-xl text-xs",
										onClick: () => speak(task.script, TTS_LOCALE[record.sourceLang]),
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "h-3.5 w-3.5" }), t("მონაკვეთის მოსმენა")]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => jumpToSource(task.sourceParagraphIndex),
										className: "text-xs text-primary hover:underline",
										children: [
											t("აბზაცი"),
											" ",
											task.sourceParagraphIndex + 1
										]
									})]
								})
							]
						}, i))]
					})]
				})]
			}),
			tab === "practice" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "space-y-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-3xl luxury-card p-5 sm:p-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquare, { className: "h-4 w-4 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-display text-lg font-semibold text-foreground",
								children: t("სასაუბრო სცენარები და როლური თამაში")
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReportSectionControl, {
							section: "speaking",
							busy: regeneratingSection === "speaking",
							disabled: !online || !aiConsent,
							onSubmit: onReportAndRegenerate
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-4 grid gap-3 sm:grid-cols-2",
						children: record.lesson.speakingPrompts.map((sp, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "flex flex-col justify-between gap-3 rounded-2xl border border-border bg-background/50 p-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
									dir: "auto",
									className: "font-semibold text-foreground",
									children: sp.title
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									dir: "auto",
									className: "mt-1 text-xs leading-relaxed text-muted-foreground",
									children: sp.scenario
								}),
								sp.starterLine && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									dir: "auto",
									className: "mt-2 rounded-xl bg-secondary/50 p-2.5 font-read text-sm text-foreground",
									children: [
										"“",
										sp.starterLine,
										"”"
									]
								}),
								sp.targetWords.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-2 flex flex-wrap gap-1",
									children: sp.targetWords.map((w) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										dir: "auto",
										className: "rounded-full border border-border px-2 py-0.5 text-[11px] text-muted-foreground",
										children: w
									}, w))
								})
							] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								size: "sm",
								className: "rounded-xl bg-gold text-primary-foreground shadow-glow",
								onClick: () => {
									onMarkSection("speaking");
									sendScene(`${sp.title}\n${sp.scenario}\n${record.correctedText.slice(0, 900)}`);
									navigate({ to: "/teacher" });
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquare, { className: "h-3.5 w-3.5" }), t("გაითამაშე AI მასწავლებელთან")]
							})]
						}, idx))
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-3xl luxury-card p-5 sm:p-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PenTool, { className: "h-4 w-4 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-display text-lg font-semibold text-foreground",
								children: t("წერითი დავალებები")
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReportSectionControl, {
							section: "writing",
							busy: regeneratingSection === "writing",
							disabled: !online || !aiConsent,
							onSubmit: onReportAndRegenerate
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4 space-y-4",
						children: [record.lesson.writingTasks.map((wt, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl border border-border bg-background/50 p-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									dir: "auto",
									className: "text-sm font-medium text-foreground",
									children: wt.prompt
								}),
								wt.targetWords.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-1.5 text-xs text-muted-foreground",
									children: [
										t("გამოსაყენებელი სიტყვები"),
										": ",
										wt.targetWords.join(", ")
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
									dir: "auto",
									rows: 3,
									value: record.writingDrafts[idx] ?? "",
									onChange: (e) => onUpdateDraft(idx, e.target.value),
									placeholder: t("დაწერე შენი პასუხი აქ…"),
									className: "mt-3 resize-y rounded-xl border border-border bg-background-alt/70 font-read text-base"
								}),
								wt.modelHint && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									dir: "auto",
									className: "mt-2 text-xs text-muted-foreground",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "font-semibold text-primary",
											children: [t("ნიმუში / მინიშნება"), ":"]
										}),
										" ",
										wt.modelHint
									]
								})
							]
						}, idx)), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							size: "sm",
							variant: "outline",
							className: "rounded-xl",
							onClick: () => {
								onMarkSection("writing");
								toast.success(t("წერითი ნაწილი შენახულია"));
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-3.5 w-3.5 text-verified" }), t("წერის შენახვა")]
						})]
					})]
				})]
			}),
			tab === "quiz" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-3xl luxury-card p-5 sm:p-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display text-lg font-semibold text-foreground",
							children: t("შემაჯამებელი ქვიზი")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-muted-foreground",
							children: t("შეამოწმე გაკვეთილის მასალა და დააგროვე XP.")
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReportSectionControl, {
							section: "quiz",
							busy: regeneratingSection === "quiz",
							disabled: !online || !aiConsent,
							onSubmit: onReportAndRegenerate
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-4 space-y-4",
						children: record.lesson.reviewQuiz.map((q, idx) => {
							const chosen = quizAnswers[idx];
							const isCorrect = chosen === q.answer;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
								className: "rounded-2xl border border-border bg-background/50 p-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-start justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											dir: "auto",
											className: "font-medium text-foreground",
											children: [
												idx + 1,
												". ",
												q.prompt
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => jumpToSource(q.sourceParagraphIndex),
											className: "text-xs text-primary hover:underline",
											children: [
												t("აბზაცი"),
												" ",
												q.sourceParagraphIndex + 1
											]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "mt-3 grid gap-2 sm:grid-cols-2",
										children: q.options.map((opt) => {
											const selected = chosen === opt;
											const showRight = quizSubmitted && opt === q.answer;
											const showWrong = quizSubmitted && selected && opt !== q.answer;
											return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												disabled: quizSubmitted,
												onClick: () => setQuizAnswers((prev) => ({
													...prev,
													[idx]: opt
												})),
												className: cn("rounded-xl border px-3 py-2 text-start text-sm transition-colors", showRight ? "border-verified bg-verified/15 text-foreground" : showWrong ? "border-destructive bg-destructive/15 text-destructive" : selected ? "border-primary bg-primary/15 text-foreground" : "border-border bg-secondary/40 text-foreground hover:bg-secondary"),
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													dir: "auto",
													children: opt
												})
											}, opt);
										})
									}),
									quizSubmitted && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: cn("mt-2 text-xs", isCorrect ? "text-verified" : "text-muted-foreground"),
										children: [
											isCorrect ? t("სწორია!") : `${t("სწორი პასუხი")}: ${q.answer}`,
											" ",
											q.explanation ? `— ${q.explanation}` : ""
										]
									})
								]
							}, idx);
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4",
						children: [record.quizScore !== null && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "inline-flex items-center gap-1.5 text-sm font-semibold text-verified",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Award, { className: "h-4 w-4" }),
								t("ბოლო შედეგი"),
								": ",
								record.quizScore,
								"%"
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							size: "lg",
							className: "ms-auto rounded-xl bg-gold text-primary-foreground shadow-glow",
							disabled: record.lesson.reviewQuiz.length === 0 || record.lesson.reviewQuiz.some((_, i) => !quizAnswers[i]),
							onClick: submitQuiz,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-4 w-4" }), t("ქვიზის დასრულება")]
						})]
					})
				]
			})
		]
	});
}
function ReportSectionControl({ section, busy, disabled, onSubmit }) {
	const t = useT();
	const [open, setOpen] = (0, import_react.useState)(false);
	const [reason, setReason] = (0, import_react.useState)("");
	if (!open) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
		size: "sm",
		variant: "ghost",
		disabled: busy || disabled,
		className: "h-8 rounded-xl px-2.5 text-xs text-muted-foreground hover:text-foreground",
		onClick: () => setOpen(true),
		children: [busy ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-3.5 w-3.5 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flag, { className: "h-3.5 w-3.5" }), t("ხარვეზის შეტყობინება")]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-wrap items-center gap-2",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
				value: reason,
				onChange: (e) => setReason(e.target.value),
				placeholder: t("რა არის გასასწორებელი?"),
				className: "h-8 w-48 rounded-xl text-xs"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				size: "sm",
				variant: "outline",
				disabled: busy || disabled,
				className: "h-8 rounded-xl px-2.5 text-xs",
				onClick: async () => {
					if (await onSubmit(section, reason)) {
						setOpen(false);
						setReason("");
					}
				},
				children: [busy ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-3.5 w-3.5 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "h-3.5 w-3.5" }), t("მხოლოდ ამ სექციის განახლება")]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				size: "sm",
				variant: "ghost",
				className: "h-8 rounded-xl px-2 text-xs",
				onClick: () => setOpen(false),
				children: t("გაუქმება")
			})
		]
	});
}
var STAGE_LABELS = {
	reading_file: "ფაილის წაკითხვა და შემოწმება…",
	rendering_pdf: "PDF გვერდების მომზადება…",
	running_ocr: "სურათიდან ტექსტის ამოცნობა (OCR)…",
	transcribing_audio: "აუდიო ჩანაწერის ტრანსკრიპცია…",
	generating_lesson: "პერსონალიზებული გაკვეთილის შექმნა…"
};
function LessonProcessingStage({ stage, error, canRetry, onRetry, onCancel }) {
	const t = useT();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		"aria-live": "polite",
		className: "mx-auto max-w-xl rounded-3xl luxury-card p-6 text-center sm:p-8",
		children: error ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-destructive/15 text-destructive",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "h-6 w-6" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-xl font-semibold text-foreground",
					children: t("დამუშავება ვერ დასრულდა")
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					role: "alert",
					className: "text-sm text-muted-foreground",
					children: error
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap justify-center gap-3 pt-2",
					children: [canRetry && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						size: "lg",
						className: "rounded-xl bg-gold text-primary-foreground shadow-glow",
						onClick: onRetry,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCw, { className: "h-4 w-4" }), t("ხელახლა ცდა")]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						size: "lg",
						variant: "outline",
						className: "rounded-xl",
						onClick: onCancel,
						children: t("უკან დაბრუნება")
					})]
				})
			]
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-primary/15 text-primary",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-6 w-6 animate-spin" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-xl font-semibold text-foreground",
					children: t(STAGE_LABELS[stage])
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1.5 text-xs text-muted-foreground",
					children: t("პროცესი მიმდინარეობს რეალურ სერვისზე — ტექსტს ან თარგმანს არასოდეს ვიგონებთ.")
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "h-1.5 w-full overflow-hidden rounded-full bg-secondary",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-full w-1/3 animate-pulse rounded-full bg-gold" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					variant: "ghost",
					className: "rounded-xl text-muted-foreground",
					onClick: onCancel,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { className: "h-4 w-4" }), t("გაუქმება")]
				})
			]
		})
	});
}
var LANG_OPTIONS = [
	{
		value: "he",
		label: "עברית"
	},
	{
		value: "en",
		label: "English"
	},
	{
		value: "ka",
		label: "ქართული"
	}
];
var LEVELS = [
	"A1",
	"A2",
	"B1",
	"B2",
	"C1",
	"C2"
];
var LENGTH_OPTIONS = [
	{
		value: "short",
		label: "მოკლე"
	},
	{
		value: "standard",
		label: "სტანდარტული"
	},
	{
		value: "deep",
		label: "ღრმა"
	}
];
var EMPHASIS_OPTIONS = [
	{
		value: "balanced",
		label: "ბალანსირებული"
	},
	{
		value: "vocabulary",
		label: "ლექსიკა"
	},
	{
		value: "reading",
		label: "კითხვა"
	},
	{
		value: "grammar",
		label: "გრამატიკა"
	},
	{
		value: "speaking",
		label: "საუბარი"
	},
	{
		value: "writing",
		label: "წერა"
	}
];
var GOAL_OPTIONS = [
	{
		value: "general",
		label: "ზოგადი გაგება"
	},
	{
		value: "reading",
		label: "თავისუფალი კითხვა"
	},
	{
		value: "vocabulary",
		label: "სიტყვების დაგროვება"
	},
	{
		value: "grammar",
		label: "გრამატიკის ათვისება"
	},
	{
		value: "speaking",
		label: "ყოველდღიური საუბარი"
	}
];
function LessonReviewStage({ sourceType, rawText, paragraphs, previews, audioUrl, note, config, online, aiConsent, onParagraphsChange, onConfigChange, onBack, onGenerate }) {
	const t = useT();
	const [mobileTab, setMobileTab] = (0, import_react.useState)("edit");
	const combinedText = paragraphs.map((p) => p.text.trim()).filter(Boolean).join("\n\n");
	const detection = detectSourceLanguage(combinedText, [config.sourceLang]);
	const uncertainSpans = findUncertainSpans(paragraphs);
	const charCount = combinedText.length;
	const tooLong = charCount > MAX_TEXT_CHARS;
	const needsLangConfirmation = detection.ambiguous && !config.langConfirmed;
	const updateParagraph = (index, nextText) => {
		onParagraphsChange(paragraphs.map((p, i) => i === index ? {
			...p,
			text: nextText,
			uncertain: nextText.includes("[?]") || typeof p.confidence === "number" && p.confidence < 80
		} : p));
	};
	const removeParagraph = (index) => {
		onParagraphsChange(paragraphs.filter((_, i) => i !== index).map((p, idx) => ({
			...p,
			index: idx
		})));
	};
	const addParagraph = () => {
		onParagraphsChange([...paragraphs, {
			index: paragraphs.length,
			text: ""
		}]);
	};
	const revertRaw = () => {
		const parts = rawText.split(/\n{2,}/).map((s) => s.trim()).filter(Boolean).map((text, index) => ({
			index,
			text
		}));
		onParagraphsChange(parts.length ? parts : [{
			index: 0,
			text: rawText
		}]);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						variant: "ghost",
						size: "sm",
						className: "-ms-2 rounded-xl text-muted-foreground",
						onClick: onBack,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-4 w-4 rtl:rotate-180" }), t("მასალის შეცვლა")]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-1 font-display text-2xl font-bold text-foreground",
						children: t("წყაროს შემოწმება და ჩასწორება")
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-muted-foreground",
						children: t("ამოღებული ტექსტი არ ითარგმნება და არ იკვეცება ავტომატურად — შეასწორე აბზაცები გაკვეთილის შექმნამდე.")
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex rounded-xl border border-border bg-secondary/70 p-1 lg:hidden",
					role: "tablist",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						role: "tab",
						"aria-selected": mobileTab === "edit",
						onClick: () => setMobileTab("edit"),
						className: cn("flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors", mobileTab === "edit" ? "bg-background text-foreground shadow-sm" : "text-muted-foreground"),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "h-3.5 w-3.5" }), t("ტექსტის ჩასწორება")]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						role: "tab",
						"aria-selected": mobileTab === "source",
						onClick: () => setMobileTab("source"),
						className: cn("flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors", mobileTab === "source" ? "bg-background text-foreground shadow-sm" : "text-muted-foreground"),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "h-3.5 w-3.5" }), t("ორიგინალი წყარო")]
					})]
				})]
			}),
			note && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "rounded-2xl border border-border bg-secondary/50 px-4 py-2.5 text-xs text-muted-foreground",
				children: note
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-5 lg:grid-cols-2 lg:items-start",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					"aria-label": t("ორიგინალი წყარო"),
					className: cn("rounded-3xl luxury-card p-5", mobileTab === "source" ? "block" : "hidden lg:block"),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mb-3 flex items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-sm font-semibold text-foreground",
								children: t("ორიგინალი წყარო")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "rounded-full border border-border bg-secondary px-2.5 py-0.5 text-[11px] uppercase text-muted-foreground",
								children: sourceType
							})]
						}),
						previews.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "space-y-3",
							children: previews.map((src, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", {
								className: "overflow-hidden rounded-2xl border border-border bg-background/60",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src,
									alt: `${t("გვერდი")} ${i + 1}`,
									className: "max-h-96 w-full object-contain"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figcaption", {
									className: "border-t border-border/60 px-3 py-1.5 text-[11px] text-muted-foreground",
									children: [
										t("გვერდი"),
										" ",
										i + 1
									]
								})]
							}, i))
						}),
						audioUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mb-3 rounded-2xl border border-border bg-secondary/40 p-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mb-2 text-xs font-medium text-foreground",
								children: t("ატვირთული აუდიო")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("audio", {
								controls: true,
								src: audioUrl,
								className: "w-full"
							})]
						}),
						previews.length === 0 && !audioUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "max-h-96 overflow-y-auto rounded-2xl border border-border bg-background-alt/60 p-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mb-2 text-[11px] font-medium uppercase tracking-wider text-subtle",
								children: t("საწყისი ამოღებული ტექსტი")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
								dir: "auto",
								className: "whitespace-pre-wrap font-read text-sm leading-relaxed text-muted-foreground",
								children: rawText
							})]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					"aria-label": t("ტექსტის ჩასწორება"),
					className: cn("rounded-3xl luxury-card p-5", mobileTab === "edit" ? "block" : "hidden lg:block"),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mb-3 flex flex-wrap items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
								className: "text-sm font-semibold text-foreground",
								children: [
									t("ამოღებული აბზაცები"),
									" (",
									paragraphs.length,
									")"
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: cn("text-xs tabular-nums", tooLong ? "font-semibold text-destructive" : "text-muted-foreground"),
									children: [
										charCount,
										" / ",
										MAX_TEXT_CHARS
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									size: "sm",
									variant: "ghost",
									className: "h-7 rounded-xl px-2 text-xs",
									onClick: revertRaw,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "h-3 w-3" }), t("საწყისზე დაბრუნება")]
								})]
							})]
						}),
						uncertainSpans.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							role: "status",
							className: "mb-4 flex items-start gap-2.5 rounded-2xl border border-amber-500/40 bg-amber-500/10 p-3 text-xs text-foreground",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "mt-0.5 h-4 w-4 shrink-0 text-amber-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "font-semibold",
								children: [
									t("აღმოჩნდა დასაზუსტებელი მონაკვეთები"),
									" (",
									uncertainSpans.length,
									")"
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-0.5 text-muted-foreground",
								children: t("[?] ნიშნები ან დაბალი სანდოობის აბზაცები შეგიძლია შეასწორო ორიგინალთან შედარებით.")
							})] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
							className: "space-y-3",
							children: paragraphs.map((p, idx) => {
								const hasMarker = p.text.includes("[?]");
								const lowConf = typeof p.confidence === "number" && p.confidence < 80;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: cn("rounded-2xl border p-3", hasMarker || lowConf ? "border-amber-500/50 bg-amber-500/5" : "border-border bg-background/40"),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mb-1.5 flex items-center justify-between gap-2 text-xs",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "font-medium text-muted-foreground",
													children: [
														t("აბზაცი"),
														" ",
														idx + 1
													]
												}),
												typeof p.confidence === "number" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "rounded-full bg-secondary px-2 py-0.5 text-[11px] tabular-nums text-muted-foreground",
													children: [p.confidence, "%"]
												}),
												(hasMarker || lowConf) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "rounded-full bg-amber-500/20 px-2 py-0.5 text-[11px] font-medium text-amber-700 dark:text-amber-300",
													children: t("დასაზუსტებელი")
												})
											]
										}), paragraphs.length > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											"aria-label": t("აბზაცის წაშლა"),
											onClick: () => removeParagraph(idx),
											className: "rounded-lg p-1 text-muted-foreground hover:text-destructive",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-3.5 w-3.5" })
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
										dir: "auto",
										value: p.text,
										rows: Math.min(10, Math.max(2, Math.ceil(Math.max(1, p.text.length) / 56))),
										onChange: (e) => updateParagraph(idx, e.target.value),
										"aria-label": `${t("აბზაცი")} ${idx + 1}`,
										className: "resize-y border-0 bg-transparent p-0 font-read text-lg shadow-none focus-visible:ring-0"
									})]
								}, idx);
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							size: "sm",
							variant: "outline",
							className: "mt-3 rounded-xl",
							onClick: addParagraph,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-3.5 w-3.5" }), t("აბზაცის დამატება")]
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				"aria-label": t("გაკვეთილის პარამეტრები"),
				className: "rounded-3xl luxury-card p-5 sm:p-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-5 md:grid-cols-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "inline-flex items-center gap-1.5 text-sm font-semibold text-foreground",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Languages, { className: "h-4 w-4 text-primary" }), t("წყაროს ენა")]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-xs tabular-nums text-muted-foreground",
									children: [
										t("ამოცნობა"),
										": ",
										detection.lang.toUpperCase(),
										" (",
										detection.confidence,
										"%)"
									]
								})]
							}),
							needsLangConfirmation && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								role: "alert",
								className: "rounded-2xl border border-amber-500/40 bg-amber-500/10 p-3 text-xs text-foreground",
								children: t("ტექსტი მოკლეა ან შერეულია — დაადასტურე წყაროს ძირითადი ენა.")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap gap-2",
								children: [LANG_OPTIONS.map((opt) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => onConfigChange({
										sourceLang: opt.value,
										langConfirmed: true,
										targetLang: resolveTargetLang(opt.value, config.targetLang)
									}),
									className: cn("rounded-xl border px-3 py-1.5 text-xs font-medium transition-colors", config.sourceLang === opt.value ? "border-primary bg-primary/15 text-foreground" : "border-border bg-secondary/50 text-muted-foreground hover:text-foreground"),
									children: opt.label
								}, opt.value)), detection.ambiguous && !config.langConfirmed && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									size: "sm",
									variant: "outline",
									className: "h-8 rounded-xl border-verified/50 text-xs text-verified",
									onClick: () => onConfigChange({ langConfirmed: true }),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-3.5 w-3.5" }), t("დავადასტურე")]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "pt-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mb-1.5 text-xs font-medium text-muted-foreground",
									children: t("ახსნისა და თარგმანის ენა")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex flex-wrap gap-2",
									children: LANG_OPTIONS.map((opt) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										disabled: opt.value === config.sourceLang,
										onClick: () => onConfigChange({ targetLang: opt.value }),
										className: cn("rounded-xl border px-3 py-1.5 text-xs font-medium transition-colors disabled:opacity-40", config.targetLang === opt.value ? "border-primary bg-primary/15 text-foreground" : "border-border bg-secondary/50 text-muted-foreground hover:text-foreground"),
										children: opt.label
									}, opt.value))
								})]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mb-1.5 text-xs font-medium text-muted-foreground",
								children: t("დონე (CEFR)")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex flex-wrap gap-1.5",
								children: LEVELS.map((lv) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => onConfigChange({ level: lv }),
									className: cn("rounded-xl border px-2.5 py-1 text-xs font-semibold tabular-nums transition-colors", config.level === lv ? "border-primary bg-gold text-primary-foreground shadow-glow" : "border-border bg-secondary/50 text-muted-foreground hover:text-foreground"),
									children: lv
								}, lv))
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid gap-3 sm:grid-cols-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mb-1.5 text-xs font-medium text-muted-foreground",
									children: t("გაკვეთილის მოცულობა")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex flex-wrap gap-1.5",
									children: LENGTH_OPTIONS.map((opt) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => onConfigChange({ lengthPref: opt.value }),
										className: cn("rounded-xl border px-2.5 py-1 text-xs font-medium transition-colors", config.lengthPref === opt.value ? "border-primary bg-primary/15 text-foreground" : "border-border bg-secondary/50 text-muted-foreground hover:text-foreground"),
										children: t(opt.label)
									}, opt.value))
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mb-1.5 text-xs font-medium text-muted-foreground",
									children: t("სწავლის მიზანი")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
									value: config.goal,
									"aria-label": t("სწავლის მიზანი"),
									onChange: (e) => onConfigChange({ goal: e.target.value }),
									className: "h-8 w-full rounded-xl border border-border bg-secondary/60 px-2.5 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary",
									children: GOAL_OPTIONS.map((g) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: g.value,
										children: t(g.label)
									}, g.value))
								})] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mb-1.5 text-xs font-medium text-muted-foreground",
								children: t("აქცენტი")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex flex-wrap gap-1.5",
								children: EMPHASIS_OPTIONS.map((opt) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => onConfigChange({ emphasis: opt.value }),
									className: cn("rounded-xl border px-2.5 py-1 text-xs font-medium transition-colors", config.emphasis === opt.value ? "border-primary bg-primary/15 text-foreground" : "border-border bg-secondary/50 text-muted-foreground hover:text-foreground"),
									children: t(opt.label)
								}, opt.value))
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-3 rounded-2xl border border-border/80 bg-background/40 px-3.5 py-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "ltl-adapted",
									className: "text-xs leading-snug text-foreground",
									children: t("დაამატე გამარტივებული ვერსია (AI ადაპტაცია)")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
									id: "ltl-adapted",
									checked: config.includeAdapted,
									onCheckedChange: (v) => onConfigChange({ includeAdapted: v })
								})]
							})
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "text-xs text-muted-foreground",
						children: !aiConsent ? t("AI დამუშავება გამორთულია — ჩართე თანხმობა გენერაციისთვის.") : !online ? t("გაკვეთილის შესაქმნელად საჭიროა ინტერნეტი.") : needsLangConfirmation ? t("დაადასტურე წყაროს ენა გაგრძელებამდე.") : t("გაკვეთილის ყოველი განმარტება მიებმება წყაროს კონკრეტულ აბზაცს.")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						size: "lg",
						className: "rounded-xl bg-gold text-primary-foreground shadow-glow",
						disabled: !combinedText || tooLong || !aiConsent || !online || needsLangConfirmation,
						onClick: onGenerate,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-4 w-4" }), t("გაკვეთილის შექმნა")]
					})]
				})]
			})
		]
	});
}
var langSchema = _enum([
	"he",
	"en",
	"ka"
]);
var levelSchema = _enum([
	"A1",
	"A2",
	"B1",
	"B2",
	"C1",
	"C2"
]);
var lengthSchema = _enum([
	"short",
	"standard",
	"deep"
]);
var emphasisSchema = _enum([
	"balanced",
	"vocabulary",
	"reading",
	"grammar",
	"speaking",
	"writing"
]);
var goalSchema = _enum([
	"general",
	"reading",
	"speaking",
	"vocabulary",
	"grammar"
]);
var sectionSchema = _enum([
	"vocab",
	"expressions",
	"grammar",
	"comprehension",
	"speaking",
	"writing",
	"listening",
	"quiz",
	"adapted"
]);
var transcribeSourceAudio = createServerFn({ method: "POST" }).inputValidator((d) => object({
	audioBase64: string().min(16).max(8e6).regex(/^[A-Za-z0-9+/=]+$/),
	mime: _enum([
		"audio/webm",
		"audio/webm;codecs=opus",
		"audio/ogg",
		"audio/ogg;codecs=opus",
		"audio/mp4",
		"audio/mpeg",
		"audio/wav"
	]),
	languageHint: langSchema.optional()
}).parse(d)).handler(createSsrRpc("796622135b43224156b22c65f867fe8ff164a15c0c0b6b9a48f6f37d059e36f7"));
var generateLifeLesson = createServerFn({ method: "POST" }).inputValidator((d) => object({
	paragraphs: array(object({
		index: number().int().min(0).max(200),
		text: string().trim().min(1).max(6e3)
	})).min(1).max(60),
	sourceLang: langSchema,
	targetLang: langSchema,
	level: levelSchema,
	lengthPref: lengthSchema,
	emphasis: emphasisSchema,
	goal: goalSchema,
	childSafe: boolean(),
	includeAdapted: boolean(),
	hasAudio: boolean(),
	knownWords: array(string().max(80)).max(60).default([])
}).parse(d)).handler(createSsrRpc("3edfe1478e25ff405b3e4425927732fae8a1acf53c05834d0313f61cab58d9b2"));
var regenerateLifeLessonSection = createServerFn({ method: "POST" }).inputValidator((d) => object({
	section: sectionSchema,
	reportReason: string().trim().max(300).default(""),
	paragraphs: array(object({
		index: number().int().min(0).max(200),
		text: string().trim().min(1).max(6e3)
	})).min(1).max(60),
	sourceLang: langSchema,
	targetLang: langSchema,
	level: levelSchema,
	childSafe: boolean()
}).parse(d)).handler(createSsrRpc("f70cc68c1152ea78eba5216b3bf0d48cbbf119a58595ff9adee20f1bd5e4d21b"));
var saveCloudLifeLesson = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator((d) => object({
	profileId: string().trim().min(1).max(64),
	title: string().trim().min(1).max(180),
	sourceType: _enum([
		"photo",
		"pdf",
		"document",
		"text",
		"audio"
	]),
	sourceLang: langSchema,
	langConfidence: number().int().min(0).max(100),
	targetLang: langSchema,
	rawText: string().trim().min(1).max(1e5),
	correctedText: string().trim().min(1).max(1e5),
	uncertainSpans: array(unknown()).max(100).default([]),
	extractionVersion: number().int().min(1).default(1),
	storagePath: string().max(512).nullable().default(null),
	idempotencyKey: string().trim().min(8).max(160),
	level: levelSchema,
	lengthPref: lengthSchema,
	emphasis: emphasisSchema,
	lessonPayload: custom()
}).parse(d)).handler(createSsrRpc("db78ecbaca571bf55eb93fff578ae80e347b346ebb5aa65ecc7cbbad739e5194"));
createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).handler(createSsrRpc("15e4406b3a93a66e712b7ceba91737ed4dfc227505cb0ddfc15f1ee87c0b5a56"));
var deleteCloudLifeSource = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator((d) => object({ sourceId: string().uuid() }).parse(d)).handler(createSsrRpc("be36baa76914439aa7ec58e8be82b9103a46968fd7a2046e02cdb834bc25aae9"));
var recordCloudLessonEvent = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator((d) => object({
	lessonId: string().uuid(),
	eventType: _enum([
		"started",
		"section_completed",
		"section_reported",
		"section_regenerated",
		"quiz_completed",
		"lesson_completed",
		"vocab_linked"
	]),
	sectionKey: sectionSchema.optional(),
	vocabKey: string().max(240).optional(),
	payload: record(string(), unknown()).default({})
}).parse(d)).handler(createSsrRpc("5130472c29270423c8677c87b323f4ba0f0639e48e80101e82635988b65a3771"));
createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator((d) => object({ storagePath: string().min(3).max(512) }).parse(d)).handler(createSsrRpc("60863ea4f0e3d7b0b7447b1e360b499033303435fb20d60ce3476534ba80bfbc"));
function fileToBase64(file) {
	return new Promise((resolve, reject) => {
		const reader = new FileReader();
		reader.onload = () => {
			const res = typeof reader.result === "string" ? reader.result : "";
			const idx = res.indexOf(",");
			resolve(idx >= 0 ? res.slice(idx + 1) : res);
		};
		reader.onerror = () => reject(/* @__PURE__ */ new Error("read_failed"));
		reader.readAsDataURL(file);
	});
}
function LifeLessonPage() {
	const t = useT();
	const { lang: uiLang } = useUiLang();
	const search = Route.useSearch();
	const auth = useAuth();
	const settings = useSettings();
	const profile = useActiveProfile();
	const myVocab = useMyVocab(profile.id);
	const savedLessons = useLifeLessons(profile.id);
	const runOcr = useServerFn(ocrImages);
	const runAudioTranscribe = useServerFn(transcribeSourceAudio);
	const runGenerateLesson = useServerFn(generateLifeLesson);
	const runRegenerateSection = useServerFn(regenerateLifeLessonSection);
	const runSaveCloud = useServerFn(saveCloudLifeLesson);
	const runDeleteCloud = useServerFn(deleteCloudLifeSource);
	const runRecordEvent = useServerFn(recordCloudLessonEvent);
	const [online, setOnline] = (0, import_react.useState)(() => typeof navigator === "undefined" ? true : navigator.onLine);
	(0, import_react.useEffect)(() => {
		const on = () => setOnline(true);
		const off = () => setOnline(false);
		window.addEventListener("online", on);
		window.addEventListener("offline", off);
		return () => {
			window.removeEventListener("online", on);
			window.removeEventListener("offline", off);
		};
	}, []);
	const [mode, setMode] = (0, import_react.useState)("import");
	const [procStage, setProcStage] = (0, import_react.useState)("reading_file");
	const [procError, setProcError] = (0, import_react.useState)(null);
	const [regeneratingSection, setRegeneratingSection] = (0, import_react.useState)(null);
	const [sourceType, setSourceType] = (0, import_react.useState)("text");
	const [rawText, setRawText] = (0, import_react.useState)("");
	const [paragraphs, setParagraphs] = (0, import_react.useState)([]);
	const [previews, setPreviews] = (0, import_react.useState)([]);
	const [audioUrl, setAudioUrl] = (0, import_react.useState)(null);
	const [sourceNote, setSourceNote] = (0, import_react.useState)(null);
	const [hasUploadedAudio, setHasUploadedAudio] = (0, import_react.useState)(false);
	const [pendingFile, setPendingFile] = (0, import_react.useState)(null);
	const [activeLessonId, setActiveLessonId] = (0, import_react.useState)(null);
	const [lastXp, setLastXp] = (0, import_react.useState)(0);
	const [config, setConfig] = (0, import_react.useState)(() => ({
		title: "",
		sourceLang: "he",
		langConfirmed: false,
		targetLang: settings.target,
		level: suggestCefrForLearner(profile.ageGroup, myVocab.length),
		lengthPref: "standard",
		emphasis: "balanced",
		goal: "general",
		includeAdapted: false
	}));
	const opTokenRef = (0, import_react.useRef)(0);
	const lastActionRef = (0, import_react.useRef)("extract");
	const cloudIdMapRef = (0, import_react.useRef)(/* @__PURE__ */ new Map());
	const audioUrlRef = (0, import_react.useRef)(null);
	const replaceAudioUrl = (nextUrl) => {
		if (audioUrlRef.current) URL.revokeObjectURL(audioUrlRef.current);
		audioUrlRef.current = nextUrl;
		setAudioUrl(nextUrl);
	};
	(0, import_react.useEffect)(() => {
		return () => {
			if (audioUrlRef.current) URL.revokeObjectURL(audioUrlRef.current);
		};
	}, []);
	const errorMessageFor = (code) => {
		if (code === "rate_limited") return t("ძალიან ბევრი მოთხოვნა — სცადე ცოტა ხანში.");
		if (code === "credits") return t("AI კრედიტი ამოიწურა.");
		if (code === "empty_transcript") return t("აუდიოში საუბარი ვერ ამოიცნო. სცადე უფრო მკაფიო ჩანაწერი.");
		if (code === "text_too_long") return t("ტექსტი აღემატება მაქსიმალურ ზომას (18 000 სიმბოლო). შეამცირე მოცულობა.");
		if (code === "invalid_size") return t("აუდიო ფაილი ცარიელია ან ძალიან დიდია.");
		if (code === "offline") return t("ამ მოქმედებისთვის საჭიროა ინტერნეტ-კავშირი.");
		return t("სერვისი დროებით მიუწვდომელია. სცადე ხელახლა.");
	};
	const enterReviewWithText = (params) => {
		const cleaned = params.cleaned.slice(0, MAX_TEXT_CHARS);
		const paras = params.paras && params.paras.length > 0 ? params.paras : splitParagraphs(cleaned);
		const combined = paras.map((p) => p.text).join("\n\n");
		const det = detectSourceLanguage(combined);
		setSourceType(params.type);
		setRawText(combined);
		setParagraphs(paras);
		setPreviews(params.previewImgs ?? []);
		setHasUploadedAudio(Boolean(params.hasAudio));
		setSourceNote(params.note ?? null);
		setConfig((prev) => ({
			...prev,
			title: params.title ?? prev.title,
			sourceLang: det.lang,
			langConfirmed: !det.ambiguous,
			targetLang: resolveTargetLang(det.lang, settings.target),
			level: suggestCefrForLearner(profile.ageGroup, myVocab.length)
		}));
		setMode("review");
	};
	(0, import_react.useEffect)(() => {
		const draft = takeLifeLessonDraft();
		if (draft) {
			const cleaned = sanitizePlainText(draft.text);
			const paras = draft.paragraphs?.length ? draft.paragraphs.map((p, idx) => ({
				index: idx,
				text: sanitizePlainText(p.text),
				...typeof p.confidence === "number" ? { confidence: p.confidence } : {},
				...p.text.includes("[?]") || typeof p.confidence === "number" && p.confidence < 80 ? { uncertain: true } : {}
			})) : splitParagraphs(cleaned);
			enterReviewWithText({
				cleaned,
				type: draft.sourceType,
				...draft.title ? { title: draft.title } : {},
				paras,
				...draft.previews ? { previewImgs: draft.previews } : {}
			});
			return;
		}
		if (search.id) {
			const found = getLifeLessonById(search.id, profile.id);
			if (found) {
				setActiveLessonId(found.id);
				setMode("player");
			}
		}
	}, [search.id]);
	const activeLesson = activeLessonId ? savedLessons.find((l) => l.id === activeLessonId) ?? getLifeLessonById(activeLessonId, profile.id) : void 0;
	const extractFromFile = async (file) => {
		const cls = classifyInputFile(file);
		if (!cls.ok) return;
		const token = ++opTokenRef.current;
		lastActionRef.current = "extract";
		setPendingFile(file);
		setProcError(null);
		setProcStage("reading_file");
		setMode("processing");
		try {
			if (cls.kind === "subtitle") {
				replaceAudioUrl(null);
				const text = parseSubtitleTranscript(await file.text());
				if (token !== opTokenRef.current) return;
				if (!text) {
					setProcError(t("ფაილში წასაკითხი ტექსტი ვერ მოიძებნა."));
					return;
				}
				enterReviewWithText({
					cleaned: text,
					type: "document",
					title: file.name
				});
				return;
			}
			if (cls.kind === "document") {
				replaceAudioUrl(null);
				const { text, pages } = await extractText(file);
				if (token !== opTokenRef.current) return;
				const cleaned = sanitizePlainText(text);
				if (!cleaned) {
					setProcError(t("დოკუმენტში ტექსტი ვერ მოიძებნა."));
					return;
				}
				enterReviewWithText({
					cleaned,
					type: "document",
					title: file.name,
					note: pages ? t("ამოღებულია {n} გვერდი / თავი.", { n: pages }) : null
				});
				return;
			}
			if (cls.kind === "pdf") {
				replaceAudioUrl(null);
				const extracted = await extractText(file);
				if (token !== opTokenRef.current) return;
				const cleanedDigital = sanitizePlainText(extracted.text);
				if (cleanedDigital.length >= 25) {
					enterReviewWithText({
						cleaned: cleanedDigital,
						type: "pdf",
						title: file.name,
						note: extracted.pages ? t("PDF-დან ამოღებულია {n} გვერდი.", { n: extracted.pages }) : null
					});
					return;
				}
				if (!online) {
					setProcError(errorMessageFor("offline"));
					return;
				}
				if (!settings.aiConsent) {
					setProcError(t("სკანირებული PDF-ის ამოსაცნობად ჩართე AI დამუშავების თანხმობა."));
					return;
				}
				setProcStage("rendering_pdf");
				const rendered = await pdfToDataUrls(file, {
					grayscale: true,
					contrast: 1.3
				}, 6);
				if (token !== opTokenRef.current) return;
				setProcStage("running_ocr");
				const ocrRes = await runOcr({ data: { images: rendered.urls } });
				if (token !== opTokenRef.current) return;
				if (ocrRes.error || ocrRes.paragraphs.length === 0) {
					setProcError(ocrRes.error ? errorMessageFor(ocrRes.error) : t("ტექსტი ვერ მოიძებნა. სცადე უფრო მკაფიო ფოტო."));
					return;
				}
				const paras = ocrRes.paragraphs.map((p, idx) => ({
					index: idx,
					text: sanitizePlainText(p.text),
					confidence: p.score,
					...p.confidence !== "high" || p.text.includes("[?]") ? { uncertain: true } : {}
				}));
				enterReviewWithText({
					cleaned: paras.map((p) => p.text).join("\n\n"),
					type: "pdf",
					title: file.name,
					paras,
					previewImgs: rendered.urls,
					note: rendered.total > rendered.urls.length ? t("ამოიცნობა პირველი {n} გვერდი {total}-დან.", {
						n: rendered.urls.length,
						total: rendered.total
					}) : null
				});
				return;
			}
			if (cls.kind === "image") {
				replaceAudioUrl(null);
				if (!online) {
					setProcError(errorMessageFor("offline"));
					return;
				}
				if (!settings.aiConsent) {
					setProcError(t("სურათიდან ტექსტის ამოსაცნობად ჩართე AI დამუშავების თანხმობა."));
					return;
				}
				setProcStage("running_ocr");
				const dataUrl = await imageFileToDataUrl(file, {
					grayscale: true,
					contrast: 1.3
				});
				if (token !== opTokenRef.current) return;
				const ocrRes = await runOcr({ data: { images: [dataUrl] } });
				if (token !== opTokenRef.current) return;
				if (ocrRes.error || ocrRes.paragraphs.length === 0) {
					setProcError(ocrRes.error ? errorMessageFor(ocrRes.error) : t("ტექსტი ვერ მოიძებნა. სცადე უფრო მკაფიო ფოტო."));
					return;
				}
				const paras = ocrRes.paragraphs.map((p, idx) => ({
					index: idx,
					text: sanitizePlainText(p.text),
					confidence: p.score,
					...p.confidence !== "high" || p.text.includes("[?]") ? { uncertain: true } : {}
				}));
				enterReviewWithText({
					cleaned: paras.map((p) => p.text).join("\n\n"),
					type: "photo",
					title: file.name,
					paras,
					previewImgs: [dataUrl]
				});
				return;
			}
			if (cls.kind === "audio") {
				if (!online) {
					setProcError(errorMessageFor("offline"));
					return;
				}
				if (!settings.aiConsent) {
					setProcError(t("აუდიო ტრანსკრიპციისთვის ჩართე AI დამუშავების თანხმობა."));
					return;
				}
				replaceAudioUrl(URL.createObjectURL(file));
				setProcStage("transcribing_audio");
				const base64 = await fileToBase64(file);
				if (token !== opTokenRef.current) return;
				const allowedMime = cls.normalizedMime;
				const res = await runAudioTranscribe({ data: {
					audioBase64: base64,
					mime: allowedMime
				} });
				if (token !== opTokenRef.current) return;
				if (res.error || !res.transcript.trim()) {
					setProcError(errorMessageFor(res.error ?? "empty_transcript"));
					return;
				}
				enterReviewWithText({
					cleaned: sanitizePlainText(res.transcript),
					type: "audio",
					title: file.name,
					hasAudio: true
				});
			}
		} catch {
			if (token !== opTokenRef.current) return;
			setProcError(t("ფაილის დამუშავება ვერ მოხერხდა."));
		}
	};
	const handleGenerateLesson = async () => {
		const cleanParas = paragraphs.map((p) => ({
			...p,
			text: sanitizePlainText(p.text)
		})).filter((p) => p.text.length > 0).map((p, idx) => ({
			...p,
			index: idx
		}));
		if (cleanParas.length === 0) return;
		const correctedText = cleanParas.map((p) => p.text).join("\n\n");
		const idempotencyKey = buildLessonIdempotencyKey({
			correctedText,
			sourceLang: config.sourceLang,
			targetLang: config.targetLang,
			level: config.level,
			lengthPref: config.lengthPref,
			emphasis: config.emphasis
		});
		const existingLocal = findLifeLessonByIdempotencyKey(idempotencyKey, profile.id);
		if (existingLocal) {
			setActiveLessonId(existingLocal.id);
			setMode("player");
			toast(t("იგივე პარამეტრებით უკვე შექმნილი გაკვეთილი გაიხსნა."));
			return;
		}
		if (!online) {
			setProcError(errorMessageFor("offline"));
			setMode("processing");
			return;
		}
		const token = ++opTokenRef.current;
		lastActionRef.current = "generate";
		setProcError(null);
		setProcStage("generating_lesson");
		setMode("processing");
		try {
			const childSafe = profile.kind === "child" || profile.ageGroup === "4-7" || profile.ageGroup === "8-12";
			const knownWords = myVocab.filter((v) => v.status === "known").slice(0, 50).map((v) => v.word);
			const res = await runGenerateLesson({ data: {
				paragraphs: cleanParas.map((p) => ({
					index: p.index,
					text: p.text
				})),
				sourceLang: config.sourceLang,
				targetLang: config.targetLang,
				level: config.level,
				lengthPref: config.lengthPref,
				emphasis: config.emphasis,
				goal: config.goal,
				childSafe,
				includeAdapted: config.includeAdapted,
				hasAudio: hasUploadedAudio,
				knownWords
			} });
			if (token !== opTokenRef.current) return;
			if (res.error || !res.lesson) {
				setProcError(errorMessageFor(res.error ?? "unavailable"));
				return;
			}
			const now = Date.now();
			const det = detectSourceLanguage(correctedText, [config.sourceLang]);
			const uncertainSpans = findUncertainSpans(cleanParas);
			const localRecord = {
				id: `ll_${now}_${Math.random().toString(36).slice(2, 7)}`,
				profileId: profile.id,
				sourceId: `src_${now}`,
				idempotencyKey,
				title: res.lesson.title || config.title || t("გაკვეთილი"),
				sourceType,
				sourceLang: config.sourceLang,
				langConfidence: det.confidence,
				targetLang: config.targetLang,
				rawText,
				correctedText,
				paragraphs: cleanParas,
				uncertainSpans,
				extractionVersion: 1,
				hasUploadedAudio,
				level: config.level,
				lengthPref: config.lengthPref,
				emphasis: config.emphasis,
				goal: config.goal,
				lesson: res.lesson,
				linkedVocabKeys: [],
				completedSections: [],
				quizScore: null,
				writingDrafts: {},
				reports: [],
				status: "ready",
				createdAt: now,
				updatedAt: now
			};
			const saved = saveLifeLessonRecord(localRecord);
			setActiveLessonId(saved.id);
			setMode("player");
			if (auth.user) (async () => {
				let storagePath = null;
				if (pendingFile) {
					const safeExt = pendingFile.name.split(".").pop()?.replace(/[^a-z0-9]/gi, "") || "bin";
					const candidatePath = `${auth.user.id}/${crypto.randomUUID()}.${safeExt}`;
					if (!(await supabase.storage.from("life-sources").upload(candidatePath, pendingFile, { upsert: false })).error) storagePath = candidatePath;
				}
				const cloudRes = await runSaveCloud({ data: {
					profileId: profile.id,
					title: saved.title,
					sourceType: saved.sourceType,
					sourceLang: saved.sourceLang,
					langConfidence: saved.langConfidence,
					targetLang: saved.targetLang,
					rawText: saved.rawText,
					correctedText: saved.correctedText,
					uncertainSpans: saved.uncertainSpans,
					extractionVersion: saved.extractionVersion,
					storagePath,
					idempotencyKey: saved.idempotencyKey,
					level: saved.level,
					lengthPref: saved.lengthPref,
					emphasis: saved.emphasis,
					lessonPayload: saved.lesson
				} });
				cloudIdMapRef.current.set(saved.id, {
					sourceId: cloudRes.sourceId,
					lessonId: cloudRes.lessonId
				});
			})().catch(() => {});
		} catch {
			if (token !== opTokenRef.current) return;
			setProcError(errorMessageFor("unavailable"));
		}
	};
	const handleReportAndRegenerate = async (section, reason) => {
		if (!activeLesson) return false;
		setRegeneratingSection(section);
		try {
			const childSafe = profile.kind === "child" || profile.ageGroup === "4-7" || profile.ageGroup === "8-12";
			const res = await runRegenerateSection({ data: {
				section,
				reportReason: reason,
				paragraphs: activeLesson.paragraphs.map((p) => ({
					index: p.index,
					text: p.text
				})),
				sourceLang: activeLesson.sourceLang,
				targetLang: activeLesson.targetLang,
				level: activeLesson.level,
				childSafe
			} });
			if (res.error || !res.patch) {
				toast.error(errorMessageFor(res.error ?? "unavailable"));
				return false;
			}
			const nextLesson = {
				...activeLesson.lesson,
				...res.patch
			};
			const nextReports = [...activeLesson.reports, {
				section,
				reason: reason.trim() || "Regenerated",
				createdAt: Date.now()
			}];
			patchLifeLessonRecord(activeLesson.id, {
				lesson: nextLesson,
				reports: nextReports
			}, profile.id);
			toast.success(t("სექცია განახლდა."));
			const cloudIds = cloudIdMapRef.current.get(activeLesson.id);
			if (auth.user && cloudIds) runRecordEvent({ data: {
				lessonId: cloudIds.lessonId,
				eventType: "section_regenerated",
				sectionKey: section,
				payload: { reason: reason.slice(0, 120) }
			} }).catch(() => {});
			return true;
		} catch {
			toast.error(errorMessageFor("unavailable"));
			return false;
		} finally {
			setRegeneratingSection(null);
		}
	};
	const handleDeleteLesson = (target) => {
		deleteLifeLessonRecord(target.id, profile.id);
		if (activeLessonId === target.id) {
			setActiveLessonId(null);
			setMode("import");
		}
		const cloudIds = cloudIdMapRef.current.get(target.id);
		if (auth.user && cloudIds) {
			runDeleteCloud({ data: { sourceId: cloudIds.sourceId } }).catch(() => {});
			cloudIdMapRef.current.delete(target.id);
		}
		toast.success(t("წყარო და გაკვეთილი წაიშალა"));
	};
	const resetToImport = () => {
		opTokenRef.current += 1;
		setProcError(null);
		setActiveLessonId(null);
		setPendingFile(null);
		setPreviews([]);
		replaceAudioUrl(null);
		setMode("import");
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		dir: uiLang === "he" ? "rtl" : "ltr",
		className: "mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:py-10",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mb-6 flex flex-wrap items-end justify-between gap-3",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-primary",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-3.5 w-3.5" }), t("ცხოვრებიდან გაკვეთილამდე")]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-1 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl",
					children: t("რეალური მასალა — სრული გაკვეთილი")
				})] })
			}),
			mode === "import" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LessonImportStage, {
				online,
				savedLessons,
				onSubmitText: (txt) => {
					setPendingFile(null);
					replaceAudioUrl(null);
					const cleaned = sanitizePlainText(txt);
					if (!cleaned) return;
					enterReviewWithText({
						cleaned,
						type: "text"
					});
				},
				onSelectFile: (f) => void extractFromFile(f),
				onOpenLesson: (item) => {
					setActiveLessonId(item.id);
					setMode("player");
				},
				onDeleteLesson: handleDeleteLesson
			}),
			mode === "processing" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LessonProcessingStage, {
				stage: procStage,
				error: procError,
				canRetry: lastActionRef.current === "generate" || lastActionRef.current === "extract" && pendingFile !== null,
				onRetry: () => {
					if (lastActionRef.current === "generate") handleGenerateLesson();
					else if (pendingFile) extractFromFile(pendingFile);
				},
				onCancel: () => {
					opTokenRef.current += 1;
					setProcError(null);
					setMode(lastActionRef.current === "generate" ? "review" : "import");
				}
			}),
			mode === "review" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LessonReviewStage, {
				sourceType,
				rawText,
				paragraphs,
				previews,
				audioUrl,
				note: sourceNote,
				config,
				online,
				aiConsent: settings.aiConsent,
				onParagraphsChange: setParagraphs,
				onConfigChange: (patch) => setConfig((prev) => ({
					...prev,
					...patch
				})),
				onBack: resetToImport,
				onGenerate: () => void handleGenerateLesson()
			}),
			mode === "player" && activeLesson && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LessonPlayerStage, {
				record: activeLesson,
				audioUrl: activeLesson.hasUploadedAudio ? audioUrl : null,
				online,
				aiConsent: settings.aiConsent,
				regeneratingSection,
				onMarkSection: (sec) => {
					markLessonSectionCompleted(activeLesson.id, sec, profile.id);
					const skillForSection = sec === "grammar" ? "grammar" : sec === "writing" ? "writing" : sec === "speaking" ? "speaking" : sec === "listening" ? "listening" : sec === "vocab" || sec === "expressions" ? "vocabulary" : "reading";
					const hasWritingContent = sec === "writing" && Object.values(activeLesson.writingDrafts).some((v) => v.trim().length >= 8);
					recordLearningEvent({
						profileId: profile.id,
						targetLang: activeLesson.sourceLang,
						skill: skillForSection,
						eventKind: hasWritingContent ? "attempt" : "completion",
						source: "life_lesson",
						score: hasWritingContent ? 75 : null,
						passed: hasWritingContent ? true : null,
						itemId: `lesson:${activeLesson.id}:${sec}`,
						conditions: {
							difficulty: activeLesson.level,
							mode: sec === "writing" ? "writing" : "reading",
							aiAssisted: true
						},
						summary: `${activeLesson.title} (${sec})`
					});
					const cloudIds = cloudIdMapRef.current.get(activeLesson.id);
					if (auth.user && cloudIds) runRecordEvent({ data: {
						lessonId: cloudIds.lessonId,
						eventType: "section_completed",
						sectionKey: sec
					} }).catch(() => {});
				},
				onLinkVocab: (vocabKey) => {
					linkVocabKeyToLesson(activeLesson.id, vocabKey, profile.id);
					const cloudIds = cloudIdMapRef.current.get(activeLesson.id);
					if (auth.user && cloudIds) runRecordEvent({ data: {
						lessonId: cloudIds.lessonId,
						eventType: "vocab_linked",
						vocabKey
					} }).catch(() => {});
				},
				onUpdateDraft: (taskIndex, value) => {
					patchLifeLessonRecord(activeLesson.id, { writingDrafts: {
						...activeLesson.writingDrafts,
						[taskIndex]: value
					} }, profile.id);
				},
				onReportAndRegenerate: handleReportAndRegenerate,
				onCompleteQuiz: (score) => {
					const firstCompletion = activeLesson.status !== "completed";
					patchLifeLessonRecord(activeLesson.id, {
						quizScore: score,
						status: "completed"
					}, profile.id);
					recordLearningEvent({
						profileId: profile.id,
						targetLang: activeLesson.sourceLang,
						skill: "reading",
						eventKind: "transfer",
						source: "life_lesson",
						score,
						passed: score >= 70,
						itemId: `lesson-quiz:${activeLesson.id}`,
						conditions: {
							difficulty: activeLesson.level,
							novelContext: true,
							mode: "reading",
							aiAssisted: false
						},
						summary: activeLesson.title
					});
					const xp = firstCompletion ? 25 : 0;
					if (firstCompletion) earn(profile.id, "lesson", 25);
					setLastXp(xp);
					setMode("complete");
					const cloudIds = cloudIdMapRef.current.get(activeLesson.id);
					if (auth.user && cloudIds) runRecordEvent({ data: {
						lessonId: cloudIds.lessonId,
						eventType: "lesson_completed",
						payload: { score }
					} }).catch(() => {});
				},
				onDeleteLesson: () => handleDeleteLesson(activeLesson),
				onCreateNew: resetToImport
			}),
			mode === "complete" && activeLesson && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LessonCompletionStage, {
				record: activeLesson,
				xpEarned: lastXp,
				onBackToLesson: () => setMode("player"),
				onCreateNew: resetToImport
			})
		]
	});
}
//#endregion
export { LifeLessonPage as component };
