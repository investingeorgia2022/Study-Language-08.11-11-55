import { o as __toESM } from "../_runtime.mjs";
import { C as ClientOnly, b as Link, x as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { l as require_react_dom, u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { g as require_jsx_runtime } from "../_libs/@radix-ui/react-checkbox+[...].mjs";
import { t as useServerFn } from "./useServerFn-CrZF2pjq.mjs";
import { c as useT, l as useUiLang } from "./i18n-DpByRiPL.mjs";
import { D as sentenceStarts, E as sentenceAround, O as toParagraphs, l as earn, m as hebrewPrefixes, s as detectLang, v as normalizeWord } from "./missions-DGhkoEth.mjs";
import { I as recordLearningEvent } from "./passport-Dc3nveY2.mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { B as RefreshCw, C as SkipForward, D as ShieldCheck, En as ArrowUpToLine, I as RotateCw, K as Pilcrow, Nt as FileUp, Pt as FileText, R as Repeat, Rt as Eye, Tn as AudioLines, U as Plus, Ut as Ear, W as Play, X as Pause, _n as BookmarkPlus, jt as Focus, ln as Check, m as Trash2, mt as ListChecks, pt as LoaderCircle, q as Pencil, tt as Minus, u as Undo2, un as Captions, vn as BookmarkCheck, w as SkipBack, x as Sparkles, y as Square, yn as BookOpen, yt as Languages, z as Repeat1, zt as EyeOff } from "../_libs/lucide-react.mjs";
import { t as Button } from "./button-Bw0yELZO.mjs";
import { a as getActiveProfile, m as useActiveProfile, r as bump } from "./profiles-CMjFNETm.mjs";
import { _ as whenReady, d as retry, f as translateWords, h as useTranslationVersion, m as useMyVocab, r as getResult, s as keyOf, t as addWord, u as request } from "./vocab-DSQQjjdV.mjs";
import { t as Textarea } from "./textarea-DwLvULbt.mjs";
import { i as sendToShadow, n as sendToLifeLesson, o as takePendingText } from "./handoff-DGl5k-3k.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as Dropdown } from "./Dropdown-1hUXRQLw.mjs";
import { a as useSettings, i as setSettings, n as loadHistory, r as saveHistory } from "./settings-CaKnb7jx.mjs";
import { n as translateText } from "./ai.functions-k5LBQtSy.mjs";
import { t as extractText } from "./import-file-7lNWBeVd.mjs";
import { t as ArticleImport } from "./ArticleImport-B-WJQHWT.mjs";
import { t as Slider } from "./slider-BLrYy-GW.mjs";
import { t as explainGrammar } from "./learning.functions-DntkU1Bn.mjs";
import { i as PopoverTrigger$1, n as PopoverContent$1, r as PopoverPortal, t as Popover$1 } from "../_libs/radix-ui__react-popover.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/read-B7ILh6xF.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var import_react_dom = /* @__PURE__ */ __toESM(require_react_dom());
var VOICE_LANG = {
	he: "he-IL",
	ka: "ka-GE",
	en: "en-US"
};
function useReadingEngine(text, initialPosition = 0, prepare) {
	const prepareRef = (0, import_react.useRef)(prepare);
	prepareRef.current = prepare;
	const [preparing, setPreparing] = (0, import_react.useState)(false);
	const paras = (0, import_react.useMemo)(() => toParagraphs(text), [text]);
	const words = (0, import_react.useMemo)(() => {
		const out = [];
		paras.forEach((p, pi) => p.tokens.forEach((t) => {
			if (t.kind === "word") out.push({
				index: t.index,
				text: t.text,
				lang: t.lang ?? p.lang,
				para: pi
			});
		}));
		return out;
	}, [paras]);
	const starts = (0, import_react.useMemo)(() => sentenceStarts(paras), [paras]);
	const total = words.length;
	const [active, setActive] = (0, import_react.useState)(Math.min(initialPosition, Math.max(0, total - 1)));
	const [playing, setPlaying] = (0, import_react.useState)(false);
	const [mode, setMode] = (0, import_react.useState)("visual");
	const [speed, setSpeed] = (0, import_react.useState)(1);
	const speedRef = (0, import_react.useRef)(1);
	const [sync, setSync] = (0, import_react.useState)(null);
	const [pulse, setPulse] = (0, import_react.useState)(0);
	const speechSupported = typeof window !== "undefined" && "speechSynthesis" in window;
	(0, import_react.useEffect)(() => {
		setActive((a) => Math.min(a, Math.max(0, total - 1)));
	}, [total]);
	const sentenceOf = (0, import_react.useCallback)((i) => {
		let s = 0;
		for (const st of starts) if (st <= i) s = st;
		else break;
		const next = starts.find((st) => st > s) ?? total;
		return {
			start: s,
			end: next
		};
	}, [starts, total]);
	(0, import_react.useEffect)(() => {
		if (!playing || mode !== "visual") return;
		const w = words[active];
		if (!w) return;
		const delay = (380 + Math.min(w.text.length, 14) * 45) / speed;
		const id = window.setTimeout(() => {
			if (active >= total - 1) setPlaying(false);
			else setActive(active + 1);
		}, delay);
		return () => window.clearTimeout(id);
	}, [
		playing,
		mode,
		active,
		speed,
		words,
		total,
		pulse
	]);
	const audioRun = (0, import_react.useRef)(0);
	const speakFrom = (0, import_react.useCallback)((from) => {
		if (!speechSupported) return;
		const run = ++audioRun.current;
		window.speechSynthesis.cancel();
		const end = Math.min(from + 1, total);
		const slice = words.slice(from, end);
		if (!slice.length) {
			setPlaying(false);
			return;
		}
		const prep = prepareRef.current;
		if (prep) {
			setActive(from);
			setPreparing(true);
			prep(from, end).then(() => {
				if (run !== audioRun.current) return;
				setPreparing(false);
				if (end < total) prep(end, sentenceOf(end).end).catch(() => {});
				speakSlice(run, from, end, slice);
			}).catch(() => {
				if (run === audioRun.current) {
					setPreparing(false);
					setPlaying(false);
				}
			});
			return;
		}
		speakSlice(run, from, end, slice);
	}, [
		speechSupported,
		sentenceOf,
		words,
		total
	]);
	const speakSlice = (run, from, end, slice) => {
		const synth = window.speechSynthesis;
		let str = "";
		const offsets = [];
		for (const w of slice) {
			offsets.push(str.length);
			str += w.text + " ";
		}
		const lang = slice[0]?.lang ?? "en";
		const u = new SpeechSynthesisUtterance(str);
		u.lang = VOICE_LANG[lang];
		const voice = synth.getVoices().find((v) => v.lang.toLowerCase().startsWith(lang));
		if (voice) u.voice = voice;
		u.rate = speedRef.current;
		u.onboundary = (e) => {
			if (run !== audioRun.current || e.name !== "word") return;
			setSync("word");
			let k = 0;
			for (let j = 0; j < offsets.length; j++) if ((offsets[j] ?? 0) <= e.charIndex) k = j;
			setActive(from + k);
		};
		u.onstart = () => {
			if (run !== audioRun.current) return;
			(0, import_react_dom.flushSync)(() => {
				setActive(from);
				setSync("word");
			});
		};
		u.onend = () => {
			if (run !== audioRun.current) return;
			if (end >= total) {
				setPlaying(false);
				return;
			}
			setActive(end);
			speakFrom(end);
		};
		u.onerror = () => {
			if (run === audioRun.current) setPlaying(false);
		};
		(0, import_react_dom.flushSync)(() => setActive(from));
		synth.speak(u);
	};
	const stopAudio = (0, import_react.useCallback)(() => {
		audioRun.current++;
		setPreparing(false);
		if (speechSupported) window.speechSynthesis.cancel();
	}, [speechSupported]);
	(0, import_react.useEffect)(() => () => stopAudio(), [stopAudio]);
	const play = (0, import_react.useCallback)(() => {
		if (!total) return;
		const from = active >= total - 1 ? 0 : active;
		setPlaying(true);
		if (mode === "audio") speakFrom(from);
		else setActive(from);
	}, [
		total,
		active,
		mode,
		speakFrom
	]);
	const pause = (0, import_react.useCallback)(() => {
		setPlaying(false);
		stopAudio();
	}, [stopAudio]);
	const stop = (0, import_react.useCallback)(() => {
		setPlaying(false);
		stopAudio();
		setActive(0);
	}, [stopAudio]);
	const goto = (0, import_react.useCallback)((i) => {
		const n = Math.max(0, Math.min(total - 1, i));
		setActive(n);
		if (playing && mode === "audio") speakFrom(n);
	}, [
		total,
		playing,
		mode,
		speakFrom
	]);
	return {
		paras,
		words,
		total,
		active,
		playing,
		mode,
		speed,
		sync,
		speechSupported,
		preparing,
		play,
		pause,
		stop,
		next: (0, import_react.useCallback)(() => goto(active + 1), [goto, active]),
		prev: (0, import_react.useCallback)(() => goto(active - 1), [goto, active]),
		goto,
		repeatWord: (0, import_react.useCallback)(() => {
			setPulse((p) => p + 1);
			if (speechSupported && mode === "audio") {
				const w = words[active];
				if (w) {
					stopAudio();
					const u = new SpeechSynthesisUtterance(w.text);
					u.lang = VOICE_LANG[w.lang ?? "en"];
					u.rate = speed;
					window.speechSynthesis.speak(u);
					setPlaying(false);
				}
			}
		}, [
			speechSupported,
			mode,
			words,
			active,
			stopAudio,
			speed
		]),
		repeatSentence: (0, import_react.useCallback)(() => goto(sentenceOf(active).start), [
			goto,
			sentenceOf,
			active
		]),
		repeatParagraph: (0, import_react.useCallback)(() => {
			const p = words[active]?.para ?? 0;
			const first = words.find((w) => w.para === p);
			if (first) goto(first.index);
		}, [
			words,
			active,
			goto
		]),
		setMode: (0, import_react.useCallback)((m) => {
			pause();
			setSync(null);
			setMode(m);
		}, [pause]),
		setSpeed: (0, import_react.useCallback)((s) => {
			setSpeed(s);
			speedRef.current = s;
			if (playing && mode === "audio") speakFrom(active);
		}, [
			playing,
			mode,
			speakFrom,
			active
		]),
		sentenceOf
	};
}
var Popover = Popover$1;
var PopoverTrigger = PopoverTrigger$1;
var PopoverContent = import_react.forwardRef(({ className, align = "center", sideOffset = 4, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PopoverPortal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PopoverContent$1, {
	ref,
	align,
	sideOffset,
	className: cn("z-50 w-72 rounded-2xl border border-border bg-popover/95 p-4 text-popover-foreground shadow-[0_18px_48px_-14px_rgb(0_0_0/0.75)] backdrop-blur-xl outline-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 origin-(--radix-popover-content-transform-origin)", className),
	...props
}) }));
PopoverContent.displayName = PopoverContent$1.displayName;
var choices = /* @__PURE__ */ new Map();
var subs = /* @__PURE__ */ new Set();
var version = 0;
function choiceKey(profile, text, word, src, target) {
	return JSON.stringify([
		profile,
		text,
		normalizeWord(word),
		src,
		target
	]);
}
function translationOptions(values) {
	return [...new Set(values.flatMap((s) => s.split(";")).map((s) => s.trim()).filter((s) => s.length > 0))].slice(0, 4);
}
function isCorrectTranslation(selected, accepted) {
	const normalize = (value) => value.trim().normalize("NFKC").toLocaleLowerCase();
	return accepted.some((value) => normalize(value) === normalize(selected));
}
function getChoice(key) {
	const current = choices.get(key);
	if (current !== void 0) return current;
	try {
		const saved = localStorage.getItem("lv.word-choice:" + key);
		if (saved !== null) {
			choices.set(key, saved);
			return saved;
		}
	} catch {}
}
function selectChoice(key, value) {
	choices.set(key, value);
	try {
		localStorage.setItem("lv.word-choice:" + key, value);
	} catch {}
	version++;
	subs.forEach((fn) => fn());
}
function useChoiceVersion() {
	return (0, import_react.useSyncExternalStore)((fn) => {
		subs.add(fn);
		return () => subs.delete(fn);
	}, () => version, () => 0);
}
/** Translation target for a word: the preferred language, or the best other one if the word is already in it. */
function targetFor(src, preferred) {
	if (src !== preferred) return preferred;
	return src === "ka" ? "en" : "ka";
}
function TranslationChoices({ word, src, target, context, choiceId, aiAllowed, onSelect, children }) {
	const t = useT();
	const translate = useServerFn(translateWords);
	const [open, setOpen] = (0, import_react.useState)(false);
	const [loading, setLoading] = (0, import_react.useState)(false);
	const [options, setOptions] = (0, import_react.useState)(null);
	const [failed, setFailed] = (0, import_react.useState)(false);
	const [accepted, setAccepted] = (0, import_react.useState)([]);
	const [outcome, setOutcome] = (0, import_react.useState)(null);
	const retries = (0, import_react.useRef)(0);
	(0, import_react.useEffect)(() => {
		setOptions(null);
		setFailed(false);
		setOutcome(null);
		setAccepted([]);
		retries.current = 0;
	}, [choiceId]);
	const load = async (retry = false) => {
		if (!retry && options !== null || loading) return;
		setFailed(false);
		setOutcome(null);
		const result = getResult(word, src, target);
		const local = result?.status === "ok" ? translationOptions([result.t, result.ctx ?? ""]) : [];
		setOptions(local);
		setAccepted(local);
		if (!aiAllowed) return;
		setLoading(true);
		try {
			const response = await translate({ data: {
				words: [word],
				target,
				context: context.slice(0, 2e3),
				alternatives: true
			} });
			const item = response.items[0];
			if (response.error !== null) setFailed(true);
			setOptions(translationOptions([
				...item?.alternatives ?? [],
				item?.t ?? "",
				...local
			]));
			if (item?.t) setAccepted(translationOptions([
				item.t,
				item.ctx ?? "",
				...item.accepted ?? []
			]));
		} catch {
			setFailed(true);
		} finally {
			setLoading(false);
		}
	};
	const pickOption = (option) => {
		const right = isCorrectTranslation(option, accepted);
		if (right) {
			selectChoice(choiceId, option);
			setOutcome("right");
		} else {
			retries.current += 1;
			setOutcome("wrong");
		}
		recordLearningEvent({
			profileId: getActiveProfile().id,
			targetLang: src,
			skill: "reading",
			eventKind: "transfer",
			source: "reader",
			score: right ? Math.max(50, 100 - retries.current * 15) : 0,
			passed: right,
			itemId: `choice:${choiceId}`,
			conditions: {
				mode: "reading",
				novelContext: true,
				retries: retries.current,
				aiAssisted: aiAllowed
			},
			summary: word
		});
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Popover, {
		open,
		onOpenChange: (value) => {
			setOpen(value);
			if (value) {
				onSelect();
				load();
			}
		},
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PopoverTrigger, {
			asChild: true,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "ghost",
				className: "h-auto max-w-full whitespace-normal p-0 font-[inherit] text-[length:inherit] leading-[inherit] hover:bg-transparent",
				"aria-label": `${t("თარგმანის არჩევა")}: ${word}`,
				children
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PopoverContent, {
			side: "top",
			collisionPadding: 12,
			className: "w-72 max-w-[calc(100vw-24px)] rounded-2xl p-3.5 shadow-glow",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mb-2.5 text-xs font-semibold text-muted-foreground",
					children: t("აირჩიე სწორი თარგმანი")
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid gap-2",
					children: options?.map((option) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						disabled: loading,
						variant: "outline",
						className: "h-auto min-h-10 justify-between whitespace-normal rounded-xl text-start hover:border-primary/40",
						onClick: () => pickOption(option),
						children: [option, getChoice(choiceId) === option && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "shrink-0 text-verified" })]
					}, option))
				}),
				outcome === "wrong" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					role: "alert",
					className: "mt-3 text-sm text-destructive",
					children: t("ეს თარგმანი წინადადებას არ შეესაბამება. სცადე კიდევ.")
				}),
				outcome === "right" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					role: "status",
					className: "relative mt-3 overflow-hidden rounded-xl border border-verified/25 bg-verified/15 p-3 text-sm font-semibold text-verified",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							"aria-hidden": true,
							className: "fireworks",
							children: Array.from({ length: 12 }, (_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { className: "firework-spark" }, i))
						}),
						t("სწორია! მშვენიერი არჩევანია!"),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							size: "sm",
							variant: "ghost",
							className: "mt-2 w-full",
							onClick: () => setOpen(false),
							children: t("გაგრძელება")
						})
					]
				}),
				loading && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					role: "status",
					className: "mt-2.5 flex items-center gap-2 text-xs text-muted-foreground",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin text-primary" }), t("ვთარგმნი…")]
				}),
				!loading && (options?.length ?? 0) < 3 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-xs text-muted-foreground",
					children: failed ? t("თარგმანი მიუწვდომელია. სცადე ხელახლა.") : t("სხვა სანდო ვარიანტები ვერ მოიძებნა.")
				}),
				failed && !loading && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "ghost",
					size: "sm",
					className: "mt-2 w-full",
					onClick: () => void load(true),
					children: t("თავიდან ცდა")
				})
			]
		})]
	});
}
function ReaderText({ paras, active, fontSize, preferred, translationMode, onSelect, text, profileId, aiAllowed, choiceMode = false }) {
	const container = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		const el = container.current?.querySelector(`[data-word="${active}"]`);
		if (!el) return;
		const r = el.getBoundingClientRect();
		if (r.top < 120 || r.bottom > window.innerHeight - 180) el.scrollIntoView({
			block: "center",
			behavior: "smooth"
		});
	}, [active]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		ref: container,
		className: "space-y-8 font-read",
		style: {
			fontSize,
			lineHeight: translationMode === "all" ? 2.7 : 2.1
		},
		children: paras.map((p, pi) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			dir: p.lang === "he" ? "rtl" : "ltr",
			className: "break-words",
			children: p.tokens.map((t, ti) => t.kind === "sep" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t.text }, ti) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Word, {
				index: t.index,
				text: t.text,
				lang: t.lang ?? p.lang,
				isActive: t.index === active,
				preferred,
				showTranslation: translationMode === "all" || translationMode === "current" && t.index === active,
				onSelect,
				context: p.tokens.map((token) => token.text).join(""),
				fullText: text,
				profileId,
				aiAllowed,
				choiceMode
			}, ti))
		}, pi))
	});
}
var Word = (0, import_react.memo)(function Word({ index, text, lang, isActive, preferred, showTranslation, onSelect, context, fullText, profileId, aiAllowed, choiceMode }) {
	const choiceId = lang ? choiceKey(profileId, fullText, text, lang, targetFor(lang, preferred)) : "";
	const content = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: "inline-grid max-w-full grid-rows-[auto_auto] align-bottom",
		children: [showTranslation && lang && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bubble, {
			text,
			lang,
			preferred,
			choiceId
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "break-words text-center leading-relaxed",
			children: text
		})]
	});
	const target = lang ? targetFor(lang, preferred) : preferred;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		"data-word": index,
		className: cn("inline-grid max-w-full cursor-pointer grid-rows-[auto_auto] rounded-lg px-1 transition-colors duration-150 align-bottom", isActive ? "bg-primary/18 text-foreground ring-1 ring-primary/70 shadow-[0_0_14px_-6px_oklch(0.843_0.094_84.6/0.4)]" : "hover:bg-secondary/75"),
		children: lang ? choiceMode ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TranslationChoices, {
			word: text,
			src: lang,
			target,
			context,
			choiceId,
			aiAllowed,
			onSelect: () => onSelect(index),
			children: content
		}, `c:${choiceId}`) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WordContextMenu, {
			word: text,
			src: lang,
			target,
			context,
			aiAllowed,
			onSelect: () => onSelect(index),
			children: content
		}, `m:${choiceId}`) : content
	});
});
function WordContextMenu({ word, src, target, context, aiAllowed, onSelect, children }) {
	const t = useT();
	useTranslationVersion();
	const profileId = useActiveProfile().id;
	const vocab = useMyVocab(profileId);
	const runGrammar = useServerFn(explainGrammar);
	const [open, setOpen] = (0, import_react.useState)(false);
	const [grammar, setGrammar] = (0, import_react.useState)(null);
	const [grammarLoading, setGrammarLoading] = (0, import_react.useState)(false);
	const [grammarError, setGrammarError] = (0, import_react.useState)(null);
	const id = keyOf(word, src, target);
	const r = getResult(word, src, target);
	const saved = vocab.some((v) => v.id === id);
	const sentence = sentenceAround(context, word) || context.slice(0, 400);
	const handleOpenChange = (value) => {
		setOpen(value);
		if (value) {
			onSelect();
			if (!r) request([{
				text: word,
				src
			}], () => target, context, aiAllowed);
		}
	};
	const handleSave = () => {
		if (r?.status !== "ok") return;
		const ok = addWord({
			id,
			word,
			meaning: r.t,
			src,
			target,
			source: r.source,
			example: sentence,
			...r.lemma ? { lemma: r.lemma } : {},
			...r.ctx ? { ctx: r.ctx } : {},
			...r.pos ? { pos: r.pos } : {},
			...r.note ? { note: r.note } : {}
		});
		toast[ok ? "success" : "info"](ok ? t("სიტყვა შენახულია ლექსიკონში") : t("ეს სიტყვა უკვე ლექსიკონშია"));
	};
	const handleGrammar = async () => {
		if (!aiAllowed || grammarLoading) return;
		setGrammarLoading(true);
		setGrammarError(null);
		try {
			const res = await runGrammar({ data: {
				text: sentence.slice(0, 6e3),
				word: word.slice(0, 100),
				target
			} });
			if (res.error || !res.text) setGrammarError(res.error ?? t("გრამატიკული ანალიზი დროებით მიუწვდომელია."));
			else {
				setGrammar(res.text);
				recordLearningEvent({
					profileId,
					targetLang: src,
					skill: "grammar",
					eventKind: "exposure",
					source: "reader",
					score: null,
					passed: null,
					itemId: `reader-grammar:${id}`,
					conditions: {
						aiAssisted: true,
						mode: "reading"
					},
					summary: word
				});
			}
		} catch {
			setGrammarError(t("გრამატიკული ანალიზი დროებით მიუწვდომელია."));
		} finally {
			setGrammarLoading(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Popover, {
		open,
		onOpenChange: handleOpenChange,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PopoverTrigger, {
			asChild: true,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "ghost",
				className: "h-auto max-w-full whitespace-normal p-0 font-[inherit] text-[length:inherit] leading-[inherit] hover:bg-transparent",
				"aria-label": `${t("სიტყვის მენიუ")}: ${word}`,
				children
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PopoverContent, {
			side: "top",
			collisionPadding: 12,
			className: "w-80 max-w-[calc(100vw-24px)] space-y-3 p-3.5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-start justify-between gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							dir: "auto",
							className: "font-read text-xl font-semibold leading-tight",
							children: word
						}), !r || r.status === "loading" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-1 flex items-center gap-1.5 text-xs text-muted-foreground",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-3.5 w-3.5 animate-spin" }),
								" ",
								t("ვთარგმნი…")
							]
						}) : r.status === "ok" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							dir: "auto",
							className: "mt-1 text-sm font-medium text-primary",
							children: r.t
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-xs text-muted-foreground",
							children: t("თარგმანი მიუწვდომელია.")
						})]
					}), r?.status === "ok" && (r.source === "dictionary" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "inline-flex shrink-0 items-center gap-1 rounded-full bg-verified/15 px-2 py-0.5 text-[11px] text-verified",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-3 w-3" }),
							" ",
							t("ლექსიკონი")
						]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "inline-flex shrink-0 items-center gap-1 rounded-full bg-ai/15 px-2 py-0.5 text-[11px] text-ai",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-3 w-3" }), " AI"]
					}))]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-2 gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						size: "sm",
						variant: saved ? "secondary" : "default",
						className: cn("h-auto min-h-9 whitespace-normal py-1.5 text-xs", !saved && "bg-gold"),
						disabled: saved || r?.status !== "ok",
						onClick: handleSave,
						children: [saved ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookmarkCheck, { className: "h-3.5 w-3.5 shrink-0" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookmarkPlus, { className: "h-3.5 w-3.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: saved ? t("შენახულია") : t("ლექსიკონში შენახვა") })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						size: "sm",
						variant: "outline",
						className: "h-auto min-h-9 whitespace-normal py-1.5 text-xs",
						disabled: !aiAllowed || grammarLoading,
						onClick: () => void handleGrammar(),
						children: [grammarLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-3.5 w-3.5 shrink-0 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-3.5 w-3.5 shrink-0 text-ai" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("AI გრამატიკა") })]
					})]
				}),
				!aiAllowed && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between gap-2 rounded-lg bg-secondary/60 px-2.5 py-2 text-xs text-muted-foreground",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("AI გრამატიკისთვის ჩართე AI დამუშავება.") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/settings",
						className: "shrink-0 font-medium text-primary underline",
						children: t("ჩართვა")
					})]
				}),
				grammarError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					role: "alert",
					className: "text-xs text-destructive",
					children: grammarError
				}),
				grammar && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					dir: "auto",
					"data-testid": "grammar-explanation",
					className: "max-h-52 overflow-y-auto whitespace-pre-wrap rounded-xl bg-secondary/60 p-2.5 text-xs leading-relaxed",
					children: grammar
				})
			]
		})]
	});
}
function Bubble({ text, lang, preferred, choiceId }) {
	const t = useT();
	useTranslationVersion();
	useChoiceVersion();
	const [hydrated, setHydrated] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => setHydrated(true), []);
	const selected = hydrated ? getChoice(choiceId) : void 0;
	const target = targetFor(lang, preferred);
	const r = getResult(text, lang, target);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		dir: "auto",
		className: cn("pointer-events-none min-h-[2.8em] max-w-[14em] break-words px-1 pt-2 text-center font-sans text-[0.5em] leading-snug font-medium", r?.status === "ok" ? "text-primary" : "text-muted-foreground"),
		children: !r || r.status === "loading" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "inline h-[1em] w-[1em] animate-spin" }) : r.status === "ok" ? selected ?? r.t : t("თარგმანი მიუწვდომელია")
	});
}
var fullCache = /* @__PURE__ */ new Map();
function splitChunks(text, maxLen = 7500) {
	if (text.length <= maxLen) return [text];
	const chunks = [];
	let cur = "";
	for (const para of text.split(/\n{2,}/)) {
		if (cur && cur.length + para.length + 2 > maxLen) {
			chunks.push(cur);
			cur = "";
		}
		if (para.length > maxLen) for (let i = 0; i < para.length; i += maxLen) chunks.push(para.slice(i, i + maxLen));
		else cur = cur ? `${cur}\n\n${para}` : para;
	}
	if (cur) chunks.push(cur);
	return chunks;
}
function FullTextTranslation({ text, target, fontSize, aiAllowed }) {
	const t = useT();
	const runTranslate = useServerFn(translateText);
	const cacheKey = `${target}|${text}`;
	const [translated, setTranslated] = (0, import_react.useState)(() => fullCache.get(cacheKey) ?? null);
	const [loading, setLoading] = (0, import_react.useState)(false);
	const [failed, setFailed] = (0, import_react.useState)(false);
	const [attempt, setAttempt] = (0, import_react.useState)(0);
	(0, import_react.useEffect)(() => {
		const cached = fullCache.get(cacheKey);
		if (cached) {
			setTranslated(cached);
			setLoading(false);
			setFailed(false);
			return;
		}
		if (!aiAllowed) {
			setTranslated(null);
			setLoading(false);
			setFailed(false);
			return;
		}
		let cancelled = false;
		setTranslated(null);
		setLoading(true);
		setFailed(false);
		(async () => {
			const parts = [];
			for (const chunk of splitChunks(text)) {
				const res = await runTranslate({ data: {
					text: chunk,
					target
				} }).catch(() => ({
					text: "",
					error: "unavailable"
				}));
				if (cancelled) return;
				if (res.error || !res.text) {
					setFailed(true);
					setLoading(false);
					return;
				}
				parts.push(res.text.trim());
			}
			const joined = parts.join("\n\n");
			fullCache.set(cacheKey, joined);
			if (!cancelled) {
				setTranslated(joined);
				setLoading(false);
			}
		})();
		return () => {
			cancelled = true;
		};
	}, [
		cacheKey,
		text,
		target,
		aiAllowed,
		attempt,
		runTranslate
	]);
	const paragraphs = translated ? translated.split(/\n{1,}/).map((p) => p.trim()).filter(Boolean) : [];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		"aria-label": t("მთლიანი ტექსტის თარგმნა"),
		children: !aiAllowed ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-wrap items-center gap-3 py-4 text-sm text-muted-foreground",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("მთლიანი ტექსტის თარგმნას AI დამუშავება სჭირდება.") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				asChild: true,
				size: "sm",
				variant: "outline",
				className: "rounded-full",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/settings",
					children: t("ჩართვა")
				})
			})]
		}) : loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center gap-2 py-6 text-sm text-muted-foreground",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-4 w-4 animate-spin text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("მთლიანი ტექსტი ითარგმნება…") })]
		}) : failed ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-wrap items-center gap-3 py-4 text-sm text-muted-foreground",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("თარგმანი მიუწვდომელია. სცადე ხელახლა.") }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				size: "sm",
				variant: "outline",
				className: "rounded-full",
				onClick: () => setAttempt((a) => a + 1),
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "h-3.5 w-3.5" }),
					" ",
					t("ხელახლა ცდა")
				]
			})]
		}) : paragraphs.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			dir: target === "he" ? "rtl" : "ltr",
			className: "space-y-6 font-read leading-relaxed text-foreground/95",
			style: { fontSize },
			children: paragraphs.map((para, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "break-words",
				children: para
			}, idx))
		}) : null
	});
}
var LANG_NAME = {
	he: "עברית",
	ka: "ქართული",
	en: "English"
};
var REASON = {
	"no-ai": "ლექსიკონში არ არის, AI დამუშავება კი გამორთულია.",
	"not-found": "სანდო თარგმანი ვერ მოიძებნა.",
	error: "თარგმნის სერვისი დროებით მიუწვდომელია.",
	rate_limited: "ძალიან ბევრი მოთხოვნა — სცადე ცოტა ხანში.",
	credits: "AI კრედიტი ამოიწურა."
};
function WordDetail({ word, lang, preferred, context, aiAllowed }) {
	const t = useT();
	useTranslationVersion();
	const vocab = useMyVocab(useActiveProfile().id);
	const target = targetFor(lang, preferred);
	const r = getResult(word, lang, target);
	const id = keyOf(word, lang, target);
	const saved = vocab.some((v) => v.id === id);
	const prefixes = lang === "he" ? hebrewPrefixes(word) : [];
	const save = () => {
		if (r?.status !== "ok") return;
		const ok = addWord({
			id,
			word,
			meaning: r.t,
			src: lang,
			target,
			source: r.source,
			example: sentenceAround(context, word),
			...r.lemma ? { lemma: r.lemma } : {},
			...r.ctx ? { ctx: r.ctx } : {},
			...r.pos ? { pos: r.pos } : {},
			...r.note ? { note: r.note } : {}
		});
		toast[ok ? "success" : "info"](ok ? t("სიტყვა შენახულია ლექსიკონში") : t("ეს სიტყვა უკვე ლექსიკონშია"));
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-3xl luxury-card p-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-3 flex items-center justify-between gap-2 text-xs text-muted-foreground",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "font-medium",
					children: [
						LANG_NAME[lang],
						" → ",
						LANG_NAME[target]
					]
				}), r?.status === "ok" && (r.source === "dictionary" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "inline-flex items-center gap-1 rounded-lg bg-verified/15 px-2.5 py-0.5 text-verified",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-3 w-3" }),
						" ",
						t("ლექსიკონი")
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "inline-flex items-center gap-1 rounded-lg bg-ai/15 px-2.5 py-0.5 text-ai",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-3 w-3" }),
						" ",
						t("AI თარგმანი")
					]
				}))]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				dir: "auto",
				className: "font-read text-4xl font-semibold text-foreground",
				children: word
			}),
			!r || r.status === "loading" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 animate-pulse text-sm text-muted-foreground",
				children: t("ვთარგმნი…")
			}) : r.status === "ok" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-3 space-y-2.5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						dir: "auto",
						className: "font-display text-2xl font-semibold text-primary",
						children: r.t
					}),
					r.ctx && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-sm text-foreground/90",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-muted-foreground",
							children: [t("კონტექსტში:"), " "]
						}), r.ctx]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap gap-1.5 text-xs",
						children: [
							r.pos && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "rounded-lg border border-border bg-secondary px-2.5 py-0.5 text-muted-foreground",
								children: r.pos
							}),
							r.lemma && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								dir: "auto",
								className: "rounded-lg border border-border bg-secondary px-2.5 py-0.5 text-muted-foreground",
								children: [
									t("ფუძე:"),
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", {
										className: "text-foreground",
										children: r.lemma
									})
								]
							}),
							r.root && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								dir: "auto",
								className: "rounded-lg border border-border bg-secondary px-2.5 py-0.5 text-muted-foreground",
								children: [
									t("ძირი:"),
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", {
										className: "text-foreground",
										children: r.root
									})
								]
							})
						]
					}),
					r.note && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						dir: "auto",
						className: "text-sm leading-relaxed text-muted-foreground",
						children: r.note
					})
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-3 space-y-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm text-muted-foreground",
					children: [
						t("თარგმანი მიუწვდომელია."),
						" ",
						t(REASON[r.reason] ?? "")
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					size: "sm",
					variant: "outline",
					onClick: () => retry(word, lang, target, context, aiAllowed),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCw, {}),
						" ",
						t("ხელახლა")
					]
				})]
			}),
			prefixes.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-5 border-t border-border pt-4 text-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mb-1.5 text-xs text-subtle",
					children: t("შესაძლო პრეფიქსები (ავტომატური ანალიზი, გადაუმოწმებელი)")
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "space-y-1",
					children: prefixes.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-read text-lg text-primary",
							children: p.prefix
						}),
						" — ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-muted-foreground",
							children: t(p.meaning)
						})
					] }, p.prefix))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				className: "mt-5 w-full rounded-xl",
				variant: saved ? "secondary" : "default",
				disabled: saved || r?.status !== "ok",
				onClick: save,
				children: saved ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookmarkCheck, {}),
					" ",
					t("შენახულია")
				] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookmarkPlus, {}),
					" ",
					t("შენახვა ლექსიკონში")
				] })
			})
		]
	});
}
var SPEEDS = Array.from({ length: 16 }, (_, i) => ((i + 5) / 10).toFixed(1));
var ICON_BTN = "h-8 w-[22px] min-[400px]:w-7 sm:w-9 shrink-0 rounded-full text-foreground/90 hover:bg-primary/10 hover:text-foreground [&_svg]:size-4 sm:[&_svg]:size-[18px]";
function ControlBar({ e }) {
	const t = useT();
	const { lang } = useUiLang();
	const position = e.total ? e.active + 1 : 0;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-x-0 bottom-[calc(5.25rem+env(safe-area-inset-bottom))] z-30 px-3 pb-2 md:bottom-0 md:pb-3 lg:ps-60",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative mx-auto max-w-3xl rounded-[1.75rem] border border-border bg-card/95 px-2.5 pt-0.5 pb-2 shadow-[0_18px_42px_-12px_rgb(0_0_0/0.8)] backdrop-blur-xl sm:px-5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					"aria-hidden": true,
					className: "pointer-events-none absolute -top-px left-1/2 h-8 w-[52px] -translate-x-1/2 overflow-hidden",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-[-21px] left-0 h-[52px] w-[52px] rounded-full border border-border bg-background shadow-[inset_0_-6px_12px_-4px_rgb(0_0_0/0.55)]" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					"aria-label": e.playing ? t("პაუზა") : t("დაკვრა"),
					title: e.playing ? t("პაუზა") : t("დაკვრა"),
					onClick: e.playing ? e.pause : e.play,
					className: cn("absolute -top-[15px] left-1/2 grid h-10 w-10 -translate-x-1/2 cursor-pointer place-items-center rounded-full bg-gold text-primary-foreground transition-[box-shadow,scale] duration-200 active:scale-95 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring", "shadow-[0_6px_14px_-4px_rgb(0_0_0/0.6),inset_0_1px_1px_rgb(255_255_255/0.45),inset_0_-3px_6px_rgb(0_0_0/0.18)]", e.playing && "shadow-[0_0_22px_-2px_color-mix(in_oklab,var(--primary)_70%,transparent),inset_0_1px_1px_rgb(255_255_255/0.45),inset_0_-3px_6px_rgb(0_0_0/0.18)]"),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: cn("absolute h-[18px] w-[18px] translate-x-px fill-current transition-[opacity,scale] duration-200", e.playing ? "scale-50 opacity-0" : "scale-100 opacity-100") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pause, { className: cn("absolute h-[18px] w-[18px] fill-current transition-[opacity,scale] duration-200", e.playing ? "scale-100 opacity-100" : "scale-50 opacity-0") })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex min-w-0 flex-1 basis-0 items-center",
							children: [["visual", "audio"].map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center",
								children: [m === "audio" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									"aria-hidden": true,
									className: "mx-0.5 h-5 w-px shrink-0 bg-border sm:mx-1.5"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => e.setMode(m),
									disabled: m === "audio" && !e.speechSupported,
									"aria-label": m === "visual" ? t("ვიზუალური") : t("აუდიო"),
									title: m === "visual" ? t("ვიზუალური") : t("აუდიო"),
									"aria-pressed": e.mode === m,
									className: cn("grid h-8 w-6 shrink-0 cursor-pointer place-items-center rounded-full transition-colors duration-200 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40 min-[400px]:w-8 sm:w-9", e.mode === m ? "text-primary" : "text-muted-foreground hover:text-foreground"),
									children: m === "visual" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "h-[18px] w-[18px]" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AudioLines, { className: "h-[18px] w-[18px]" })
								})]
							}, m)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dropdown, {
								label: t("სიჩქარე"),
								value: e.speed.toFixed(1),
								onChange: (v) => e.setSpeed(Number(v)),
								options: SPEEDS.map((s) => ({
									value: s,
									label: `${s}x`
								})),
								className: "ms-0.5 h-6 gap-0 border-border/70 bg-background/50 px-1.5 text-[11px] tabular-nums sm:ms-2 sm:h-7 sm:gap-1 sm:px-2.5 sm:text-xs"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							"aria-hidden": true,
							className: "w-[52px] shrink-0"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex min-w-0 flex-1 basis-0 items-center justify-between sm:justify-end sm:gap-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "icon",
									variant: "ghost",
									className: ICON_BTN,
									"aria-label": t("წინა სიტყვა"),
									title: t("წინა სიტყვა"),
									onClick: e.prev,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SkipBack, {})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "icon",
									variant: "ghost",
									className: ICON_BTN,
									"aria-label": t("შემდეგი სიტყვა"),
									title: t("შემდეგი სიტყვა"),
									onClick: e.next,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SkipForward, {})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "icon",
									variant: "ghost",
									className: ICON_BTN,
									"aria-label": t("გაჩერება"),
									title: t("გაჩერება"),
									onClick: e.stop,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Square, {})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "icon",
									variant: "ghost",
									className: ICON_BTN,
									"aria-label": t("სიტყვის გამეორება"),
									title: t("სიტყვის გამეორება"),
									onClick: e.repeatWord,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Repeat1, {})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "icon",
									variant: "ghost",
									className: ICON_BTN,
									"aria-label": t("წინადადების გამეორება"),
									title: t("წინადადების გამეორება"),
									onClick: e.repeatSentence,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Repeat, {})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "icon",
									variant: "ghost",
									className: ICON_BTN,
									"aria-label": t("აბზაცის გამეორება"),
									title: t("აბზაცის გამეორება"),
									onClick: e.repeatParagraph,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pilcrow, {})
								})
							]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3 ps-9 pe-1 text-[11px] text-muted-foreground sm:ps-12",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slider, {
						"aria-label": t("პოზიცია ტექსტში"),
						dir: lang === "he" ? "rtl" : "ltr",
						min: 1,
						max: Math.max(1, e.total),
						step: 1,
						disabled: !e.total,
						value: [Math.max(1, position)],
						onValueChange: (v) => e.goto((v[0] ?? 1) - 1),
						className: "h-4 min-w-0 flex-1 [&_[data-orientation=horizontal]]:transition-[width] [&_[role=slider]]:border-2 [&_[role=slider]]:border-primary"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "shrink-0 tabular-nums",
						children: [
							position,
							"/",
							e.total
						]
					})]
				}),
				e.preparing && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 animate-pulse px-1 text-[11px] text-primary",
					children: t("თარგმანი მზადდება, რომ კითხვა არ შეფერხდეს…")
				}),
				e.mode === "audio" && e.sync === "sentence" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 px-1 text-[11px] text-muted-foreground",
					children: t("შენიშვნა: ამ ხმას სიტყვების საზღვრები არ აქვს — სინქრონიზაცია მხოლოდ წინადადების დონეზეა.")
				}),
				e.mode === "audio" && e.sync === "word" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 px-1 text-[11px] text-verified",
					children: t("სიტყვა-სიტყვით სინქრონიზაცია აქტიურია.")
				})
			]
		})
	});
}
var SAMPLES = [
	{
		label: "עברית",
		text: "בְּרֵאשִׁית בָּרָא אֱלֹהִים אֵת הַשָּׁמַיִם וְאֵת הָאָרֶץ.\nוַיֹּאמֶר אֱלֹהִים יְהִי אוֹר וַיְהִי אוֹר."
	},
	{
		label: "English",
		text: "Reading in a new language opens a new world. Every word is a small door, and every book is a house full of light."
	},
	{
		label: "ქართული",
		text: "წიგნის კითხვა ახალ სამყაროს გვიხსნის. ყოველი სიტყვა პატარა კარია, ყოველი წიგნი კი სინათლით სავსე სახლი."
	},
	{
		label: "Mixed",
		text: "שלום! My name is Nino. მე ვსწავლობ ებრაულს. אני אוהבת ספרים and I love reading books."
	}
];
function ReadPage() {
	const t = useT();
	const navigate = useNavigate();
	const [draft, setDraft] = (0, import_react.useState)("");
	const [text, setText] = (0, import_react.useState)(null);
	const [startAt, setStartAt] = (0, import_react.useState)(0);
	const [importing, setImporting] = (0, import_react.useState)(false);
	const fileRef = (0, import_react.useRef)(null);
	const [cleared, setCleared] = (0, import_react.useState)(null);
	const undoClear = (prev) => {
		setDraft(prev);
		setCleared(null);
	};
	const clearAll = () => {
		const prev = draft;
		setCleared(prev);
		setDraft("");
		toast(t("ტექსტი წაიშალა"), { action: {
			label: t("დაბრუნება"),
			onClick: () => undoClear(prev)
		} });
	};
	(0, import_react.useEffect)(() => {
		const pending = takePendingText();
		if (pending) {
			setDraft(pending);
			setText(pending);
			setStartAt(0);
			return;
		}
		const h = loadHistory();
		if (h?.text) {
			setDraft(h.text);
			setText(h.text);
			setStartAt(h.position);
		}
	}, []);
	const onFile = async (f) => {
		if (!f) return;
		setImporting(true);
		try {
			const { text: got, pages } = await extractText(f);
			if (!got) toast.error(t("ფაილში ტექსტი ვერ მოიძებნა. სკანირებული PDF-ისთვის გამოიყენე „ამოცნობა“ გვერდი."));
			else {
				setDraft(got);
				setCleared(null);
				toast.success(pages ? t("ამოღებულია {n} გვერდი — გადახედე და დაიწყე კითხვა", { n: pages }) : t("ტექსტი ჩაიტვირთა"));
			}
		} catch {
			toast.error(t("ამ ტიპის ფაილი ჯერ არ არის მხარდაჭერილი. სცადე PDF, EPUB ან .txt"));
		} finally {
			setImporting(false);
			if (fileRef.current) fileRef.current.value = "";
		}
	};
	if (text !== null) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reader, {
		text,
		startAt,
		onEdit: () => {
			setStartAt(0);
			setText(null);
		}
	}, text);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto max-w-3xl px-4 py-10 sm:px-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
				className: "font-display text-4xl font-bold tracking-tight md:text-5xl",
				children: [
					t("რას"),
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-gold",
						children: t("წავიკითხავთ")
					}),
					"?"
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-muted-foreground",
				children: t("ჩასვი ან აკრიფე ტექსტი, ან შემოიტანე PDF / EPUB / ტექსტური ფაილი.")
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 rounded-3xl luxury-card p-5 sm:p-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
						dir: "auto",
						value: draft,
						onChange: (e) => {
							setDraft(e.target.value);
							if (e.target.value) setCleared(null);
						},
						placeholder: t("ჩასვი ტექსტი აქ… · הדבק כאן טקסט… · Paste text here…"),
						className: "min-h-56 resize-y rounded-2xl border border-border bg-background-alt/80 p-4 font-read text-xl focus-visible:ring-1"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4 flex flex-wrap items-center gap-2",
						children: [
							SAMPLES.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "sm",
								variant: "secondary",
								className: "rounded-xl",
								onClick: () => {
									setDraft(s.text);
									setCleared(null);
								},
								children: s.label
							}, s.label)),
							draft && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								size: "sm",
								variant: "ghost",
								className: "rounded-xl text-destructive",
								onClick: clearAll,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, {}),
									" ",
									t("ტექსტის წაშლა")
								]
							}),
							cleared !== null && !draft && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								size: "sm",
								variant: "outline",
								className: "rounded-xl",
								onClick: () => undoClear(cleared),
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Undo2, {}),
									" ",
									t("დაბრუნება")
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								ref: fileRef,
								type: "file",
								accept: ".pdf,.epub,.txt,.md,text/plain,application/pdf,application/epub+zip",
								className: "hidden",
								onChange: (e) => void onFile(e.target.files?.[0])
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								size: "sm",
								variant: "outline",
								className: "rounded-xl sm:ms-auto",
								disabled: importing,
								onClick: () => fileRef.current?.click(),
								children: [
									importing ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileUp, {}),
									" ",
									t("ფაილის შემოტანა")
								]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-5 border-t border-border pt-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-medium uppercase tracking-wider text-subtle",
							children: t("სტატიის შემოტანა ბმულიდან")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArticleImport, { onImport: (got) => {
							setDraft(got);
							setCleared(null);
							setText(got);
							setStartAt(0);
						} })]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					size: "lg",
					className: "w-full rounded-xl bg-gold text-primary-foreground shadow-glow",
					disabled: !draft.trim(),
					onClick: () => setText(draft.trim()),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, {}),
						" ",
						t("კითხვის დაწყება")
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					size: "lg",
					variant: "outline",
					className: "rounded-xl",
					disabled: !draft.trim(),
					onClick: () => {
						sendToLifeLesson({
							text: draft.trim(),
							sourceType: "text"
						});
						navigate({ to: "/lesson" });
					},
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, {}),
						" ",
						t("გაკვეთილად ქცევა")
					]
				})]
			})
		]
	});
}
var TOOL_BTN = "h-8 w-8 shrink-0 rounded-xl border border-border bg-secondary/75 text-muted-foreground hover:border-primary/45 hover:text-foreground [&_svg]:size-3.5 sm:[&_svg]:size-4";
var TRANSLATION_MODES = [
	{
		value: "full",
		label: "მთლიანი ტექსტი",
		icon: FileText
	},
	{
		value: "all",
		label: "ყველა სიტყვა",
		icon: Captions
	},
	{
		value: "current",
		label: "მიმდინარე სიტყვა",
		icon: Focus
	},
	{
		value: "off",
		label: "გამორთული",
		icon: EyeOff
	}
];
var TARGET_SHORT = {
	ka: "ქა",
	en: "EN",
	he: "עב"
};
function Reader({ text, startAt, onEdit }) {
	const t = useT();
	const navigate = useNavigate();
	const settings = useSettings();
	const profile = useActiveProfile();
	const [choiceMode, setChoiceMode] = (0, import_react.useState)(false);
	const [showOriginal, setShowOriginal] = (0, import_react.useState)(false);
	const engineRef = (0, import_react.useRef)(null);
	const settingsRef = (0, import_react.useRef)(settings);
	settingsRef.current = settings;
	const paraOf = (pi) => engineRef.current?.paras[pi]?.tokens.map((k) => k.text).join("") ?? "";
	(0, import_react.useEffect)(() => {
		if (settings.translationMode !== "full") setShowOriginal(false);
	}, [settings.translationMode]);
	const e = useReadingEngine(text, startAt, (0, import_react.useCallback)(async (from, end) => {
		const eng = engineRef.current;
		if (!eng) return;
		const s = settingsRef.current;
		const slice = eng.words.slice(from, end).filter((w) => w.lang);
		await whenReady(slice.flatMap((w) => w.lang ? [{
			text: w.text,
			src: w.lang
		}] : []), (src) => targetFor(src, s.target), paraOf(slice[0]?.para ?? 0), s.aiConsent);
	}, []));
	engineRef.current = e;
	const active = e.words[e.active];
	const paraText = active ? e.paras[active.para]?.tokens.map((k) => k.text).join("") ?? "" : "";
	(0, import_react.useEffect)(() => {
		if (settings.translationMode !== "all" && settings.translationMode !== "current") return;
		const head = e.words.filter((w) => w.lang);
		const byPara = /* @__PURE__ */ new Map();
		for (const w of head) byPara.set(w.para, [...byPara.get(w.para) ?? [], w]);
		for (const [pi, ws] of byPara) request(ws.flatMap((w) => w.lang ? [{
			text: w.text,
			src: w.lang
		}] : []), (src) => targetFor(src, settings.target), paraOf(pi), settings.aiConsent);
	}, [
		e.words,
		settings.target,
		settings.aiConsent,
		settings.translationMode
	]);
	(0, import_react.useEffect)(() => {
		if (settings.translationMode !== "all" && settings.translationMode !== "current") return;
		const win = e.words.slice(Math.max(0, e.active - 2), e.active + 60).filter((w) => w.lang);
		request(win.flatMap((w) => w.lang ? [{
			text: w.text,
			src: w.lang
		}] : []), (src) => targetFor(src, settings.target), paraText, settings.aiConsent);
	}, [
		e.active,
		e.words,
		settings.target,
		settings.aiConsent,
		settings.translationMode,
		paraText
	]);
	(0, import_react.useEffect)(() => {
		saveHistory({
			text,
			position: e.active
		});
	}, [
		text,
		e.active,
		settings.historyConsent
	]);
	(0, import_react.useEffect)(() => {
		let ticks = 0;
		const id = window.setInterval(() => {
			if (document.visibilityState !== "visible") return;
			bump("seconds", 15);
			ticks += 1;
			if (ticks % 4 === 0) {
				earn(profile.id, "read", 5);
				recordLearningEvent({
					profileId: profile.id,
					targetLang: detectLang(text) ?? "he",
					skill: "reading",
					eventKind: "exposure",
					source: "reader",
					score: null,
					passed: null,
					conditions: {
						mode: "reading",
						durationMs: 6e4,
						aiAssisted: settingsRef.current.aiConsent
					},
					summary: `${text.slice(0, 40)}`
				});
			}
		}, 15e3);
		return () => window.clearInterval(id);
	}, [profile.id, text]);
	(0, import_react.useEffect)(() => {
		const onKey = (ev) => {
			if (ev.target.closest("input,textarea")) return;
			if (ev.code === "Space") {
				ev.preventDefault();
				if (e.playing) e.pause();
				else e.play();
			} else if (ev.key === "ArrowRight") e.next();
			else if (ev.key === "ArrowLeft") e.prev();
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [e]);
	const hasHebrew = /[\u05D0-\u05EA]/.test(text);
	const [barHidden, setBarHidden] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		let last = window.scrollY;
		const onScroll = () => {
			const y = window.scrollY;
			if (y < 80 || y < last - 6) setBarHidden(false);
			else if (y > last + 6) setBarHidden(true);
			last = y;
		};
		window.addEventListener("scroll", onScroll, { passive: true });
		return () => window.removeEventListener("scroll", onScroll);
	}, []);
	const activeMode = TRANSLATION_MODES.find((m) => m.value === settings.translationMode) ?? TRANSLATION_MODES[1];
	const ModeIcon = activeMode.icon;
	const fullView = settings.translationMode === "full";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto max-w-6xl px-4 pt-3 pb-96 sm:px-6 md:pb-64",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				role: "toolbar",
				"aria-label": t("კითხვის პარამეტრები"),
				"data-hidden": barHidden,
				onFocus: () => setBarHidden(false),
				className: "sticky top-14 z-30 -mx-1 mb-4 flex items-center gap-1.5 rounded-2xl border border-border bg-card/90 px-2 py-1.5 shadow-[0_14px_34px_-14px_rgb(0_0_0/0.65)] backdrop-blur-xl transition-[translate,opacity] duration-200 before:pointer-events-none before:absolute before:inset-x-10 before:-top-px before:h-px before:bg-linear-to-r before:from-transparent before:via-primary/70 before:to-transparent data-[hidden=true]:pointer-events-none data-[hidden=true]:-translate-y-[calc(100%+1rem)] data-[hidden=true]:opacity-0 sm:mx-0 sm:gap-2 sm:px-3 lg:top-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						size: "icon",
						variant: "ghost",
						className: TOOL_BTN,
						"aria-label": t("ტექსტის შეცვლა"),
						title: t("ტექსტის შეცვლა"),
						onClick: onEdit,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, {})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						size: "icon",
						variant: "ghost",
						className: TOOL_BTN,
						"aria-label": t("ტექსტის თავში"),
						title: t("ტექსტის თავში"),
						onClick: () => {
							e.stop();
							window.scrollTo({
								top: 0,
								behavior: "smooth"
							});
						},
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpToLine, {})
					}),
					hasHebrew && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						size: "icon",
						variant: "ghost",
						className: TOOL_BTN,
						"aria-label": t("გაიმეორე ხმამაღლა"),
						title: t("გაიმეორე ხმამაღლა"),
						onClick: () => {
							e.pause();
							sendToShadow(text);
							navigate({ to: "/coach" });
						},
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ear, {})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						size: "icon",
						variant: "ghost",
						className: TOOL_BTN,
						"aria-label": t("გაკვეთილად ქცევა"),
						title: t("გაკვეთილად ქცევა"),
						onClick: () => {
							e.pause();
							sendToLifeLesson({
								text,
								sourceType: "text"
							});
							navigate({ to: "/lesson" });
						},
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, {})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex h-8 min-w-0 flex-1 items-center rounded-xl border border-border bg-secondary/60 px-1 sm:gap-1 sm:px-1.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "icon",
								variant: "ghost",
								className: "h-6 w-6 shrink-0 rounded-lg sm:h-7 sm:w-7 [&_svg]:size-3.5",
								"aria-label": t("შრიფტის შემცირება"),
								onClick: () => setSettings({ fontSize: Math.max(16, settings.fontSize - 2) }),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Minus, {})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slider, {
								"aria-label": t("ტექსტის ზომა"),
								min: 16,
								max: 48,
								step: 2,
								value: [settings.fontSize],
								onValueChange: (v) => setSettings({ fontSize: v[0] ?? 24 }),
								className: "min-w-5 flex-1 [&_[role=slider]]:h-3.5 [&_[role=slider]]:w-3.5 [&_[role=slider]]:border-2 [&_[role=slider]]:border-primary"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "icon",
								variant: "ghost",
								className: "h-6 w-6 shrink-0 rounded-lg sm:h-7 sm:w-7 [&_svg]:size-3.5",
								"aria-label": t("შრიფტის გაზრდა"),
								onClick: () => setSettings({ fontSize: Math.min(48, settings.fontSize + 2) }),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, {})
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "w-5 shrink-0 text-center text-xs tabular-nums text-muted-foreground",
						children: settings.fontSize
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						"aria-hidden": true,
						className: "h-5 w-px shrink-0 bg-border"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						size: "sm",
						variant: choiceMode ? "default" : "ghost",
						"aria-pressed": choiceMode,
						"aria-label": t("სწორი თარგმანის ტესტი"),
						title: t("სწორი თარგმანის ტესტი"),
						onClick: () => setChoiceMode((v) => !v),
						className: cn("h-8 shrink-0 gap-1.5 rounded-xl px-2 text-xs sm:px-3", choiceMode ? "bg-gold text-primary-foreground shadow-glow" : "border border-border bg-secondary/60 text-muted-foreground hover:text-foreground"),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListChecks, { className: "h-3.5 w-3.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "hidden md:inline",
							children: t("სწორი თარგმანის ტესტი")
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dropdown, {
						label: t("თარგმანის რეჟიმი"),
						title: `${t("თარგმანი")}: ${t(activeMode.label)}`,
						value: settings.translationMode,
						onChange: (v) => setSettings({ translationMode: v }),
						icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ModeIcon, { className: cn("h-3.5 w-3.5 shrink-0", settings.translationMode !== "off" ? "text-primary" : "text-muted-foreground") }),
						triggerContent: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "hidden truncate lg:block",
							children: t(activeMode.label)
						}),
						className: cn("h-8 shrink-0 gap-1 rounded-xl px-2 text-xs sm:gap-1.5 sm:px-3", settings.translationMode !== "off" ? "border-primary/40 bg-primary/12 text-foreground" : "border-border bg-secondary/60 text-muted-foreground"),
						options: TRANSLATION_MODES.map((m) => {
							const Icon = m.icon;
							return {
								value: m.value,
								label: t(m.label),
								icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-4 w-4 shrink-0 text-primary" })
							};
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dropdown, {
						label: t("თარგმნის ენა"),
						value: settings.target,
						onChange: (v) => setSettings({ target: v }),
						icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Languages, { className: "h-3.5 w-3.5 shrink-0 text-primary" }),
						triggerContent: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "min-[400px]:hidden",
								children: TARGET_SHORT[settings.target]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "hidden min-[400px]:inline",
								children: settings.target === "ka" ? t("ქართული") : settings.target === "en" ? "English" : "עברית"
							})]
						}),
						className: "h-8 shrink-0 gap-1 rounded-xl border-border px-2 text-xs sm:gap-1.5 sm:px-3",
						options: [
							{
								value: "ka",
								label: t("ქართული")
							},
							{
								value: "en",
								label: "English"
							},
							{
								value: "he",
								label: "עברית"
							}
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClientOnly, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-6 lg:grid-cols-[minmax(0,1fr)_330px] lg:gap-8",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "min-w-0 rounded-3xl luxury-card p-5 sm:p-8 md:p-11",
					children: [fullView && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-border pb-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "inline-flex items-center gap-1.5 text-xs font-medium text-primary",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "h-3.5 w-3.5 shrink-0" }), showOriginal ? t("ორიგინალი ტექსტი") : t("მთლიანი ტექსტის თარგმნა")]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							size: "sm",
							variant: "outline",
							className: "h-8 rounded-xl border-primary/40 px-3 text-xs",
							onClick: () => setShowOriginal((v) => !v),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "h-3.5 w-3.5" }), showOriginal ? t("თარგმანის ჩვენება") : t("ორიგინალის ჩვენება")]
						})]
					}), fullView && !showOriginal ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FullTextTranslation, {
						text,
						target: settings.target,
						fontSize: settings.fontSize,
						aiAllowed: settings.aiConsent
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReaderText, {
						paras: e.paras,
						active: e.active,
						fontSize: settings.fontSize,
						preferred: settings.target,
						translationMode: settings.translationMode,
						text,
						profileId: profile.id,
						aiAllowed: settings.aiConsent,
						choiceMode,
						onSelect: (index) => {
							e.pause();
							e.goto(index);
						}
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
					className: "lg:sticky lg:top-18 lg:self-start",
					children: [active?.lang ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WordDetail, {
						word: active.text,
						lang: active.lang,
						preferred: settings.target,
						context: paraText,
						aiAllowed: settings.aiConsent
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "rounded-2xl luxury-card p-5 text-sm text-muted-foreground",
						children: t("აირჩიე სიტყვა.")
					}), !settings.aiConsent && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 px-1 text-xs text-muted-foreground",
						children: t("AI დამუშავება გამორთულია — მუშაობს მხოლოდ ჩაშენებული ლექსიკონი.")
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ControlBar, { e })
		]
	});
}
//#endregion
export { ReadPage as component };
