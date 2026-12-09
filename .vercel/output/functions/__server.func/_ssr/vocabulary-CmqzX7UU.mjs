import { o as __toESM } from "../_runtime.mjs";
import { C as ClientOnly, b as Link, x as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { g as require_jsx_runtime, n as CheckboxIndicator, t as Checkbox$1 } from "../_libs/@radix-ui/react-checkbox+[...].mjs";
import { t as useServerFn } from "./useServerFn-CrZF2pjq.mjs";
import { c as useT, l as useUiLang } from "./i18n-DpByRiPL.mjs";
import { v as normalizeWord } from "./missions-DGhkoEth.mjs";
import { B as resolveExampleSentence, G as speak, _ as analyzeReviewQueue, x as canSpeak } from "./passport-Dc3nveY2.mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { D as ShieldCheck, L as RotateCcw, M as Search, Zt as Clock, a as Volume2, gn as Brain, ln as Check, m as Trash2, n as X, pt as LoaderCircle, x as Sparkles, yn as BookOpen } from "../_libs/lucide-react.mjs";
import { t as Button } from "./button-Bw0yELZO.mjs";
import { m as useActiveProfile } from "./profiles-CMjFNETm.mjs";
import { a as grade, l as removeWord, m as useMyVocab, p as updateWord } from "./vocab-DSQQjjdV.mjs";
import { r as sendToReader } from "./handoff-DGl5k-3k.mjs";
import { t as Input } from "./input-BMa0P1yt.mjs";
import { t as Dropdown } from "./Dropdown-1hUXRQLw.mjs";
import { C as useLifeLessons } from "./life-lesson-D2EF_sgf.mjs";
import { a as useSettings } from "./settings-CaKnb7jx.mjs";
import { n as generateStory } from "./learning.functions-DntkU1Bn.mjs";
import { i as TabsTrigger$1, n as TabsContent$1, r as TabsList$1, t as Tabs$1 } from "../_libs/radix-ui__react-tabs.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/vocabulary-CmqzX7UU.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var Tabs = Tabs$1;
var TabsList = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsList$1, {
	ref,
	className: cn("inline-flex h-10 items-center justify-center rounded-2xl border border-border bg-secondary/75 p-1 text-muted-foreground", className),
	...props
}));
TabsList.displayName = TabsList$1.displayName;
var TabsTrigger = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger$1, {
	ref,
	className: cn("inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl px-3.5 py-1.5 text-sm font-medium ring-offset-background cursor-pointer transition-all duration-150 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed hover:text-foreground data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-sm", className),
	...props
}));
TabsTrigger.displayName = TabsTrigger$1.displayName;
var TabsContent = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent$1, {
	ref,
	className: cn("mt-2 ring-offset-background focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2", className),
	...props
}));
TabsContent.displayName = TabsContent$1.displayName;
var Checkbox = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox$1, {
	ref,
	className: cn("grid place-content-center peer h-4 w-4 shrink-0 rounded-sm border border-primary shadow cursor-pointer focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground", className),
	...props,
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CheckboxIndicator, {
		className: cn("grid place-content-center text-current"),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4" })
	})
}));
Checkbox.displayName = Checkbox$1.displayName;
function StoryGenerator({ vocab }) {
	const t = useT();
	const call = useServerFn(generateStory);
	const nav = useNavigate();
	const settings = useSettings();
	const [language, setLanguage] = (0, import_react.useState)("he");
	const [level, setLevel] = (0, import_react.useState)("A1");
	const [selected, setSelected] = (0, import_react.useState)([]);
	const [topic, setTopic] = (0, import_react.useState)("");
	const [story, setStory] = (0, import_react.useState)("");
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)("");
	const words = vocab.filter((v) => v.src === language);
	const chosen = words.filter((w) => selected.includes(w.id));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "space-y-4 rounded-3xl luxury-card p-5 sm:p-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-2xl font-semibold",
				children: t("AI მოთხრობა")
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-sm text-muted-foreground",
				children: t("აირჩიე 1–20 შენახული სიტყვა, ენა და დონე — AI შექმნის პერსონალიზებულ მოთხრობას.")
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dropdown, {
					label: t("ენა"),
					value: language,
					onChange: (v) => {
						setLanguage(v);
						setSelected([]);
					},
					options: [
						{
							value: "he",
							label: "עברית"
						},
						{
							value: "ka",
							label: "ქართული"
						},
						{
							value: "en",
							label: "English"
						}
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dropdown, {
					label: t("დონე"),
					value: level,
					onChange: setLevel,
					options: [
						"A1",
						"A2",
						"B1",
						"B2",
						"C1",
						"C2"
					].map((value) => ({
						value,
						label: value
					}))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
				"aria-label": t("მოთხრობის თემა"),
				value: topic,
				onChange: (e) => setTopic(e.target.value),
				maxLength: 200,
				placeholder: t("მოთხრობის თემა (მაგ.: ბაზარში, მოგზაურობა)")
			}),
			words.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex max-h-56 flex-wrap gap-2 overflow-auto rounded-2xl border border-border/70 bg-background-alt/75 p-3",
				children: words.map((w) => {
					const checked = selected.includes(w.id);
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "flex cursor-pointer items-center gap-2 rounded-xl border border-border/70 bg-card/80 px-3 py-1.5 text-sm transition-colors hover:border-primary/50",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
							checked,
							disabled: !checked && chosen.length >= 20,
							onCheckedChange: (v) => setSelected((s) => v ? [...s, w.id] : s.filter((id) => id !== w.id))
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							dir: "auto",
							className: "font-read text-base",
							children: w.word
						})]
					}, w.id);
				})
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted-foreground",
				children: t("ამ ენაზე შენახული სიტყვები ჯერ არ გაქვს.")
			}),
			!settings.aiConsent && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center gap-2 rounded-2xl border border-border/60 bg-secondary/70 px-3 py-2 text-xs text-muted-foreground",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("მოთხრობის შესაქმნელად ჩართე AI დამუშავება.") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/settings",
					className: "font-medium text-primary underline",
					children: t("ჩართვა")
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				className: "rounded-full bg-gold shadow-glow",
				disabled: busy || !chosen.length || !settings.aiConsent,
				onClick: async () => {
					setBusy(true);
					setError("");
					try {
						const r = await call({ data: {
							words: chosen.map((w) => w.word),
							language,
							level,
							topic
						} });
						if (r.error) setError(r.error);
						else setStory(r.text);
					} catch {
						setError(t("მოთხრობის შექმნა ვერ მოხერხდა."));
					} finally {
						setBusy(false);
					}
				},
				children: [
					busy ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, {}),
					t("მოთხრობის შექმნა"),
					" · ",
					chosen.length,
					"/20"
				]
			}),
			error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				role: "alert",
				className: "text-sm text-destructive",
				children: error
			}),
			story && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-4 rounded-2xl border border-primary/25 bg-background-alt/75 p-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					dir: "auto",
					className: "whitespace-pre-wrap font-read text-xl leading-loose",
					children: story
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					className: "rounded-full bg-gold",
					onClick: () => {
						sendToReader(story);
						nav({ to: "/read" });
					},
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, {}),
						" ",
						t("მკითხველში გახსნა")
					]
				})]
			})
		]
	});
}
[
	[
		"א",
		"ალეფ",
		"—"
	],
	[
		"ב",
		"ბეთ",
		"ბ / ვ"
	],
	[
		"ג",
		"გიმელ",
		"გ"
	],
	[
		"ד",
		"დალეთ",
		"დ"
	],
	[
		"ה",
		"ჰე",
		"ჰ"
	],
	[
		"ו",
		"ვავ",
		"ვ"
	],
	[
		"ז",
		"ზაინ",
		"ზ"
	],
	[
		"ח",
		"ხეთ",
		"ხ"
	],
	[
		"ט",
		"ტეთ",
		"ტ"
	],
	[
		"י",
		"იოდ",
		"ი"
	],
	[
		"כ",
		"ქაფ",
		"ქ / ხ"
	],
	[
		"ל",
		"ლამედ",
		"ლ"
	],
	[
		"מ",
		"მემ",
		"მ"
	],
	[
		"נ",
		"ნუნ",
		"ნ"
	],
	[
		"ס",
		"სამეხ",
		"ს"
	],
	[
		"ע",
		"აინ",
		"—"
	],
	[
		"פ",
		"ფე",
		"პ / ფ"
	],
	[
		"צ",
		"ცადი",
		"ც"
	],
	[
		"ק",
		"ყოფ",
		"ყ"
	],
	[
		"ר",
		"რეშ",
		"რ"
	],
	[
		"ש",
		"შინ / სინ",
		"შ / ს"
	],
	[
		"ת",
		"თავ",
		"თ"
	]
].map(([char, name, sound]) => ({
	char,
	name,
	sound
}));
var FINAL_BASE = Object.fromEntries([
	["ך", "כ"],
	["ם", "מ"],
	["ן", "נ"],
	["ף", "פ"],
	["ץ", "צ"]
].map(([f, b]) => [f, b]));
/** Letters only, niqqud removed, final forms folded into their base letter. */
function plainHebrew(s) {
	return [...s.normalize("NFD").replace(/[\u0591-\u05C7]/g, "")].filter((c) => c >= "א" && c <= "ת").map((c) => FINAL_BASE[c] ?? c).join("");
}
[
	[
		"כתב",
		"წერა",
		[
			["כּוֹתֵב", "წერს"],
			["מִכְתָּב", "წერილი"],
			[
				"כְּתֹבֶת",
				"მისამართი",
				"כתובת"
			],
			["כְּתִיבָה", "წერა (პროცესი)"],
			["כָּתוּב", "დაწერილი"]
		]
	],
	[
		"למד",
		"სწავლა",
		[
			["לוֹמֵד", "სწავლობს"],
			["תַּלְמִיד", "მოსწავლე"],
			[
				"לִמּוּד",
				"სწავლა",
				"לימוד"
			],
			["מְלַמֵּד", "ასწავლის"],
			["תַּלְמוּד", "თალმუდი"]
		]
	],
	[
		"ספר",
		"თვლა; თხრობა",
		[
			["סֵפֶר", "წიგნი"],
			[
				"סִפּוּר",
				"მოთხრობა",
				"סיפור"
			],
			["מִסְפָּר", "რიცხვი"],
			[
				"סִפְרִיָּה",
				"ბიბლიოთეკა",
				"ספרייה"
			],
			["סוֹפֵר", "მწერალი"]
		]
	],
	[
		"אכל",
		"ჭამა",
		[
			["אוֹכֵל", "ჭამს"],
			[
				"אֹכֶל",
				"საკვები",
				"אוכל"
			],
			["מַאֲכָל", "კერძი"],
			["אֲכִילָה", "ჭამა (პროცესი)"]
		]
	],
	[
		"דבר",
		"ლაპარაკი",
		[
			["מְדַבֵּר", "ლაპარაკობს"],
			["דָּבָר", "რამ; სიტყვა"],
			[
				"דִּבּוּר",
				"ლაპარაკი",
				"דיבור"
			],
			["דּוֹבֵר", "სპიკერი; წარმომადგენელი"]
		]
	],
	[
		"שמר",
		"დაცვა",
		[
			["שׁוֹמֵר", "მცველი; იცავს"],
			["שְׁמִירָה", "დაცვა"],
			["מִשְׁמָר", "გუშაგობა"],
			["מִשְׁמֶרֶת", "ცვლა (სამუშაო)"]
		]
	],
	[
		"עבד",
		"მუშაობა",
		[
			["עוֹבֵד", "მუშაობს; მუშაკი"],
			["עֲבוֹדָה", "სამუშაო"],
			["עֶבֶד", "მონა"],
			["מַעְבָּדָה", "ლაბორატორია"]
		]
	],
	[
		"ילד",
		"შობა",
		[
			["יֶלֶד", "ბიჭი"],
			["יַלְדָּה", "გოგო"],
			["יְלָדִים", "ბავშვები"],
			[
				"לֵדָה",
				"მშობიარობა",
				"לידה"
			],
			["מוֹלֶדֶת", "სამშობლო"]
		]
	],
	[
		"קרא",
		"კითხვა; დაძახება",
		[
			["קוֹרֵא", "კითხულობს"],
			["קְרִיאָה", "კითხვა (პროცესი)"],
			["מִקְרָא", "წმინდა წერილი (თანახი)"]
		]
	],
	[
		"חשב",
		"ფიქრი",
		[
			["חוֹשֵׁב", "ფიქრობს"],
			["מַחְשָׁבָה", "ფიქრი"],
			["מַחְשֵׁב", "კომპიუტერი"],
			["חֶשְׁבּוֹן", "ანგარიში"]
		]
	],
	[
		"שלמ",
		"სისრულე",
		[
			["שָׁלוֹם", "მშვიდობა"],
			["שָׁלֵם", "მთლიანი"],
			["מְשַׁלֵּם", "იხდის"],
			["תַּשְׁלוּם", "გადახდა"]
		]
	],
	[
		"גדל",
		"ზრდა",
		[
			["גָּדוֹל", "დიდი"],
			["גָּדֵל", "იზრდება"],
			["מִגְדָּל", "კოშკი"],
			[
				"גֹּדֶל",
				"ზომა",
				"גודל"
			]
		]
	]
].map(([letters, meaning, words]) => ({
	letters,
	meaning,
	words: words.map(([word, m, alt]) => ({
		word,
		meaning: m,
		...alt ? { alt } : {}
	}))
}));
[
	[
		"שלום",
		"שָׁלוֹם",
		"მშვიდობა; გამარჯობა",
		"שלום, אני דני.",
		"გამარჯობა, მე დანი ვარ."
	],
	[
		"בית",
		"בַּיִת",
		"სახლი",
		"זה בית גדול.",
		"ეს დიდი სახლია."
	],
	[
		"ספר",
		"סֵפֶר",
		"წიგნი",
		"אני קורא ספר.",
		"მე წიგნს ვკითხულობ."
	],
	[
		"מים",
		"מַיִם",
		"წყალი",
		"אני שותה מים.",
		"მე წყალს ვსვამ."
	],
	[
		"יום",
		"יוֹם",
		"დღე",
		"זה יום יפה.",
		"ეს ლამაზი დღეა."
	],
	[
		"לילה",
		"לַיְלָה",
		"ღამე",
		"לילה טוב!",
		"ღამე მშვიდობისა!"
	],
	[
		"אור",
		"אוֹר",
		"სინათლე",
		"יש אור בחדר.",
		"ოთახში სინათლეა."
	],
	[
		"טוב",
		"טוֹב",
		"კარგი",
		"הספר הזה טוב.",
		"ეს წიგნი კარგია."
	],
	[
		"אהבה",
		"אַהֲבָה",
		"სიყვარული",
		"אהבה היא כוח.",
		"სიყვარული ძალაა."
	],
	[
		"ילד",
		"יֶלֶד",
		"ბიჭი; ბავშვი",
		"יש ילד בגן.",
		"ბაღში ბავშვია."
	],
	[
		"אמא",
		"אִמָּא",
		"დედა",
		"אמא שלי בבית.",
		"დედაჩემი სახლშია."
	],
	[
		"אבא",
		"אַבָּא",
		"მამა",
		"אבא שלי עובד.",
		"მამაჩემი მუშაობს."
	],
	[
		"לחם",
		"לֶחֶם",
		"პური",
		"אני אוכל לחם.",
		"მე პურს ვჭამ."
	],
	[
		"חבר",
		"חָבֵר",
		"მეგობარი",
		"דני הוא חבר טוב.",
		"დანი კარგი მეგობარია."
	],
	[
		"תודה",
		"תּוֹדָה",
		"მადლობა",
		"תודה רבה!",
		"დიდი მადლობა!"
	],
	[
		"כלב",
		"כֶּלֶב",
		"ძაღლი",
		"יש לי כלב קטן.",
		"მე პატარა ძაღლი მყავს."
	],
	[
		"חתול",
		"חָתוּל",
		"კატა",
		"יש לי חתול שחור.",
		"მე შავი კატა მყავს."
	],
	[
		"שמש",
		"שֶׁמֶשׁ",
		"მზე",
		"יש שמש בחוץ.",
		"გარეთ მზეა."
	],
	[
		"עיר",
		"עִיר",
		"ქალაქი",
		"תל אביב היא עיר גדולה.",
		"თელ-ავივი დიდი ქალაქია."
	],
	[
		"שולחן",
		"שֻׁלְחָן",
		"მაგიდა",
		"יש שולחן בחדר.",
		"ოთახში მაგიდაა."
	],
	[
		"מורה",
		"מוֹרֶה",
		"მასწავლებელი",
		"הוא מורה לעברית.",
		"ის ებრაულის მასწავლებელია."
	],
	[
		"קפה",
		"קָפֶה",
		"ყავა",
		"אני רוצה קפה, בבקשה.",
		"ყავა მინდა, თუ შეიძლება."
	],
	[
		"שוק",
		"שׁוּק",
		"ბაზარი",
		"זה שוק גדול.",
		"ეს დიდი ბაზარია."
	],
	[
		"דרך",
		"דֶּרֶךְ",
		"გზა",
		"זאת דרך ארוכה.",
		"ეს გრძელი გზაა."
	]
].map(([word, pointed, meaning, example, exampleKa]) => ({
	word,
	pointed,
	meaning,
	example,
	exampleKa
}));
var DB = "lv-voice";
var STORE = "clips";
function open() {
	return new Promise((resolve, reject) => {
		const r = indexedDB.open(DB, 1);
		r.onupgradeneeded = () => r.result.createObjectStore(STORE);
		r.onsuccess = () => resolve(r.result);
		r.onerror = () => reject(r.error ?? /* @__PURE__ */ new Error("indexedDB"));
	});
}
async function tx(mode, run) {
	const db = await open();
	return new Promise((resolve, reject) => {
		const transaction = db.transaction(STORE, mode);
		const req = run(transaction.objectStore(STORE));
		transaction.oncomplete = () => {
			resolve(req.result);
			db.close();
		};
		transaction.onerror = () => {
			reject(transaction.error ?? /* @__PURE__ */ new Error("indexedDB"));
			db.close();
		};
		transaction.onabort = () => {
			reject(transaction.error ?? /* @__PURE__ */ new Error("indexedDB"));
			db.close();
		};
	});
}
/** One clip per word: niqqud and spelling variants of the same letters share it. */
var voiceKey = (text) => plainHebrew(text);
async function getVoice(text) {
	const k = voiceKey(text);
	if (!k || typeof indexedDB === "undefined") return null;
	return await tx("readonly", (s) => s.get(k)) ?? null;
}
/** Says a word: the parent's recording when there is one, otherwise the browser voice. Returns "parent" or "browser". */
async function sayWord(text, lang = "he-IL") {
	const clip = await getVoice(text).catch(() => null);
	if (clip) {
		const url = URL.createObjectURL(clip);
		const audio = new Audio(url);
		audio.onended = () => URL.revokeObjectURL(url);
		try {
			await audio.play();
			return "parent";
		} catch {
			URL.revokeObjectURL(url);
		}
	}
	speak(text, lang);
	return "browser";
}
var STATUS = {
	new: "ახალი",
	learning: "ვსწავლობ",
	known: "ვიცი"
};
function VocabPage() {
	const t = useT();
	const { lang } = useUiLang();
	const profile = useActiveProfile();
	const vocab = useMyVocab(profile.id);
	const lessons = useLifeLessons(profile.id);
	const due = vocab.filter((v) => v.due <= Date.now() && v.status !== "known");
	const queue = (0, import_react.useMemo)(() => analyzeReviewQueue(vocab), [vocab]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto max-w-5xl px-4 py-8 lg:px-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-6 flex flex-wrap items-end justify-between gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "font-display text-4xl font-bold tracking-tight md:text-5xl",
						children: lang === "ka" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
							t("ჩემი"),
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-gold",
								children: t("ლექსიკონი")
							})
						] }) : t("ჩემი ლექსიკონი")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-2 text-sm text-muted-foreground",
						children: [
							t(profile.name),
							" · ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "tabular-nums text-foreground",
								children: vocab.length
							}),
							" ",
							t("სიტყვა ·"),
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "tabular-nums text-primary",
								children: due.length
							}),
							" ",
							t("გასამეორებელი")
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					asChild: true,
					size: "sm",
					variant: "outline",
					className: "rounded-xl",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/intelligence",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Brain, { className: "h-4 w-4 text-primary" }), t("ენის ინტელექტი")]
					})
				})]
			}),
			vocab.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-5 grid grid-cols-3 gap-2.5 sm:max-w-lg",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl luxury-surface px-3.5 py-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block text-[11px] text-muted-foreground",
							children: t("ვადაგადაცილებული")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
							className: cn("font-display text-lg tabular-nums", queue.overdue.length > 0 ? "text-destructive" : "text-foreground"),
							children: queue.overdue.length
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl luxury-surface px-3.5 py-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block text-[11px] text-muted-foreground",
							children: t("დღეს გასამეორებელი")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
							className: "font-display text-lg tabular-nums text-primary",
							children: queue.dueToday.length
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl luxury-surface px-3.5 py-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block text-[11px] text-muted-foreground",
							children: t("დაგეგმილი")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
							className: "font-display text-lg tabular-nums text-foreground",
							children: queue.upcoming.length
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tabs, {
				defaultValue: "review",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsList, {
						className: "h-auto w-full flex-wrap justify-start gap-1.5 rounded-2xl p-1.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsTrigger, {
								value: "review",
								className: "gap-1.5 rounded-xl px-4 py-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Brain, { className: "h-4 w-4" }),
									" ",
									t("გამეორება")
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
								value: "list",
								className: "rounded-xl px-4 py-2",
								children: t("ყველა სიტყვა")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsTrigger, {
								value: "story",
								className: "gap-1.5 rounded-xl px-4 py-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-4 w-4" }),
									" ",
									t("AI მოთხრობა")
								]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
						value: "review",
						className: "mt-6",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Review, {
							due,
							lessons,
							empty: vocab.length === 0
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
						value: "list",
						className: "mt-6",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WordList, { vocab })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
						value: "story",
						className: "mt-6",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StoryGenerator, { vocab })
					})
				]
			}),
			profile.kind === "parent" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-8",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClientOnly, {})
			})
		]
	});
}
function Empty() {
	const t = useT();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-3xl luxury-card p-10 text-center",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-muted-foreground",
			children: t("ლექსიკონი ჯერ ცარიელია. კითხვისას დააჭირე „შენახვა ლექსიკონში“.")
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			asChild: true,
			className: "mt-5 rounded-full bg-gold px-6 shadow-glow",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/read",
				children: t("კითხვაზე გადასვლა")
			})
		})]
	});
}
function Review({ due, lessons, empty }) {
	const t = useT();
	const [revealed, setRevealed] = (0, import_react.useState)(false);
	const [done, setDone] = (0, import_react.useState)(0);
	const [mode, setMode] = (0, import_react.useState)("recognition");
	const [confidence, setConfidence] = (0, import_react.useState)("medium");
	const [recallInput, setRecallInput] = (0, import_react.useState)("");
	const [rescheduleMsg, setRescheduleMsg] = (0, import_react.useState)(null);
	if (empty) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Empty, {});
	const card = due[0];
	if (!card) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-3xl luxury-card p-10 text-center",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "font-display text-2xl text-foreground",
			children: t("ყველაფერი გამეორებულია ✨")
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "mt-2 text-muted-foreground",
			children: [
				t("დღეს"),
				" ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-semibold tabular-nums text-primary",
					children: done
				}),
				" ",
				t("სიტყვა გაიმეორე. შემდეგი გამეორება — როცა დრო მოვა.")
			]
		})]
	});
	const exampleInfo = resolveExampleSentence(card, lessons);
	const recallMatch = mode === "recall" && recallInput.trim() ? normalizeWord(recallInput) === normalizeWord(card.word) : null;
	const rate = (q) => {
		grade(card.id, q, {
			mode,
			confidence,
			hintUsed: false,
			retries: q < 3 ? 1 : 0
		});
		setRescheduleMsg(q < 3 ? t("სიტყვა თავიდან დაიგეგმა ხვალისთვის — რთული სიტყვები უფრო ხშირად ბრუნდება.") : null);
		setRevealed(false);
		setRecallInput("");
		setConfidence("medium");
		setDone((d) => d + 1);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-xl",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-3 flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "inline-flex items-center gap-1.5 rounded-full border border-border bg-secondary/70 px-3 py-1 tabular-nums",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "h-3.5 w-3.5 text-primary" }),
						" ",
						t("დარჩა"),
						" ",
						due.length
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					role: "group",
					"aria-label": t("გამეორების რეჟიმი"),
					className: "inline-flex rounded-full border border-border bg-secondary/60 p-0.5",
					children: ["recognition", "recall"].map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						"aria-pressed": mode === m,
						onClick: () => {
							setMode(m);
							setRevealed(false);
							setRecallInput("");
						},
						className: cn("rounded-full px-3 py-1 text-xs font-medium transition-colors", mode === m ? "bg-gold text-primary-foreground shadow-glow" : "text-muted-foreground hover:text-foreground"),
						children: m === "recognition" ? t("ცნობა (სიტყვა → აზრი)") : t("აქტიური გახსენება (აზრი → სიტყვა)")
					}, m))
				})]
			}),
			rescheduleMsg && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				role: "status",
				className: "mb-3 flex items-center gap-2 rounded-2xl border border-primary/30 bg-primary/10 px-4 py-2 text-xs text-foreground",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "h-3.5 w-3.5 shrink-0 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: rescheduleMsg })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative min-h-72 rounded-3xl luxury-card p-8 text-center shadow-glow [perspective:1000px]",
				children: [
					mode === "recognition" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						dir: "auto",
						className: "font-read text-5xl tracking-wide text-foreground",
						children: card.word
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						size: "icon",
						variant: "outline",
						className: "mt-3 rounded-full border-border/80 bg-secondary/70 hover:border-primary/40 hover:text-primary",
						"aria-label": t("გამოთქმის მოსმენა"),
						onClick: () => void sayWord(card.word, VOICE[card.src]),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "h-4 w-4" })
					})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-medium uppercase tracking-wider text-muted-foreground",
							children: t("გაიხსენე სამიზნე სიტყვა")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							dir: "auto",
							className: "mt-2 font-display text-3xl text-primary",
							children: card.meaning
						}),
						!revealed && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mx-auto mt-4 max-w-xs",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								dir: "auto",
								"aria-label": t("ჩაწერე გახსენებული სიტყვა (სურვილისამებრ)"),
								value: recallInput,
								onChange: (e) => setRecallInput(e.target.value),
								placeholder: t("ჩაწერე ან გაიხსენე გონებაში…"),
								className: "text-center font-read text-xl"
							})
						})
					] }),
					exampleInfo && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContextLine, {
						card,
						sentence: exampleInfo.sentence,
						hideWord: mode === "recall" && !revealed,
						...exampleInfo.fromLessonTitle ? { fromLessonTitle: exampleInfo.fromLessonTitle } : {}
					}),
					revealed ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-6 animate-bubble border-t border-border/60 pt-5",
						children: [mode === "recognition" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							dir: "auto",
							className: "font-display text-3xl text-primary",
							children: card.meaning
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							dir: "auto",
							className: "font-read text-5xl tracking-wide text-foreground",
							children: card.word
						}), recallMatch !== null && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: cn("mt-2 text-xs font-semibold", recallMatch ? "text-verified" : "text-muted-foreground"),
							children: recallMatch ? t("ზუსტად გაიხსენე!") : `${t("შენი პასუხი:")} ${recallInput}`
						})] }), card.ctx && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1.5 text-sm text-muted-foreground",
							children: card.ctx
						})]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						className: "mt-8 rounded-full px-6",
						variant: "secondary",
						onClick: () => setRevealed(true),
						children: t("პასუხის ნახვა")
					})
				]
			}),
			revealed && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 space-y-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-center gap-2 text-xs",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-muted-foreground",
						children: [t("რამდენად დარწმუნებული იყავი?"), ":"]
					}), [
						{
							id: "low",
							label: "ვვარაუდობდი"
						},
						{
							id: "medium",
							label: "ნაწილობრივ"
						},
						{
							id: "high",
							label: "დარწმუნებული"
						}
					].map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						"aria-pressed": confidence === c.id,
						onClick: () => setConfidence(c.id),
						className: cn("rounded-full border px-2.5 py-1 transition-colors", confidence === c.id ? "border-primary bg-primary/15 font-semibold text-primary" : "border-border/70 text-muted-foreground hover:text-foreground"),
						children: t(c.label)
					}, c.id))]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-2 gap-2.5 sm:grid-cols-4",
					children: [
						{
							q: 1,
							l: t("არ ვიცი")
						},
						{
							q: 3,
							l: t("რთული")
						},
						{
							q: 4,
							l: t("კარგი")
						},
						{
							q: 5,
							l: t("მარტივი")
						}
					].map((b) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: b.q >= 4 ? "default" : "outline",
						className: cn("h-11 rounded-xl font-medium", b.q >= 4 && "bg-gold shadow-glow"),
						onClick: () => rate(b.q),
						children: b.l
					}, b.q))
				})]
			})
		]
	});
}
var VOICE = {
	he: "he-IL",
	en: "en-US",
	ka: "ka-GE"
};
/** The sentence the word was saved from (or matched from a saved lesson), with the word marked. */
function ContextLine({ card, sentence, fromLessonTitle, hideWord = false }) {
	const t = useT();
	const text = sentence ?? card.example ?? "";
	const i = text.indexOf(card.word);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mt-5 rounded-2xl border border-border/60 bg-background-alt/75 p-4 text-start",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "mb-1.5 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2 text-xs text-muted-foreground",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "truncate",
				children: fromLessonTitle ? `${t("შენი გაკვეთილიდან")}: ${fromLessonTitle}` : t("სადაც ეს სიტყვა შეგხვდა")
			}), canSpeak() && !hideWord && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				"aria-label": t("წინადადების მოსმენა"),
				className: "rounded-full p-1 transition-colors hover:text-primary",
				onClick: () => speak(text, VOICE[card.src]),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "h-4 w-4" })
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			dir: "auto",
			"data-testid": "word-context",
			className: "line-clamp-3 font-read text-lg leading-relaxed",
			children: i < 0 ? text : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				text.slice(0, i),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("mark", {
					className: "rounded bg-primary/25 px-1 text-foreground",
					children: hideWord ? "____" : card.word
				}),
				text.slice(i + card.word.length)
			] })
		})]
	});
}
function WordList({ vocab }) {
	const t = useT();
	const [q, setQ] = (0, import_react.useState)("");
	const [statusFilter, setStatusFilter] = (0, import_react.useState)("all");
	const [editing, setEditing] = (0, import_react.useState)(null);
	const [value, setValue] = (0, import_react.useState)("");
	const list = (0, import_react.useMemo)(() => {
		const s = q.trim().toLowerCase();
		return vocab.filter((v) => {
			if (statusFilter !== "all" && v.status !== statusFilter) return false;
			if (!s) return true;
			return v.word.toLowerCase().includes(s) || v.meaning.toLowerCase().includes(s);
		});
	}, [
		vocab,
		q,
		statusFilter
	]);
	if (!vocab.length) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Empty, {});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative flex-1",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "pointer-events-none absolute top-1/2 start-3.5 h-4 w-4 -translate-y-1/2 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
				value: q,
				onChange: (e) => setQ(e.target.value),
				placeholder: t("ძებნა…"),
				className: "ps-10"
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "flex flex-wrap gap-1.5",
			children: [
				"all",
				"new",
				"learning",
				"known"
			].map((key) => {
				const active = statusFilter === key;
				const label = key === "all" ? t("ყველა") : t(STATUS[key]);
				return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => setStatusFilter(key),
					className: cn("rounded-xl border px-3 py-1.5 text-xs font-medium transition-colors", active ? "border-primary/40 bg-primary/15 text-primary" : "border-border/70 bg-card/70 text-muted-foreground hover:text-foreground"),
					children: label
				}, key);
			})
		})]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
		className: "space-y-2.5",
		children: list.map((v) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
			className: "grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-2xl luxury-card p-4 transition-colors hover:border-primary/25",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-w-0",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-baseline gap-x-3 gap-y-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							dir: "auto",
							className: "font-read text-2xl text-foreground",
							children: v.word
						}), editing === v.id ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "flex items-center gap-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									value,
									onChange: (e) => setValue(e.target.value),
									className: "h-8 w-48",
									autoFocus: true
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "icon",
									variant: "ghost",
									"aria-label": t("შენახვა"),
									onClick: () => {
										if (value.trim()) updateWord(v.id, { meaning: value.trim() });
										setEditing(null);
									},
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "icon",
									variant: "ghost",
									"aria-label": t("გაუქმება"),
									onClick: () => setEditing(null),
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {})
								})
							]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							dir: "auto",
							className: "truncate text-base font-medium text-primary hover:underline",
							onClick: () => {
								setEditing(v.id);
								setValue(v.meaning);
							},
							children: v.meaning
						})]
					}),
					v.example && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						dir: "auto",
						className: "mt-1 line-clamp-1 text-xs text-muted-foreground",
						children: v.example
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-2 flex flex-wrap items-center gap-2 text-xs text-muted-foreground",
						children: [
							v.source === "dictionary" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "inline-flex items-center gap-1 text-verified",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-3 w-3" }), t("ლექსიკონი")]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "inline-flex items-center gap-1 text-ai",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-3 w-3" }), "AI"]
							}),
							v.pos && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "rounded-md bg-secondary/80 px-2 py-0.5 text-[11px]",
								children: v.pos
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => updateWord(v.id, v.status === "known" ? {
									status: "learning",
									due: Date.now()
								} : { status: "known" }),
								className: cn("rounded-full px-2.5 py-0.5 font-medium transition-colors", v.status === "known" ? "bg-verified/15 text-verified" : "bg-secondary text-muted-foreground hover:text-foreground"),
								children: t(STATUS[v.status])
							})
						]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex shrink-0 items-center gap-1",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					size: "icon",
					variant: "ghost",
					className: "rounded-full text-muted-foreground hover:text-primary",
					"aria-label": t("გამოთქმის მოსმენა"),
					onClick: () => void sayWord(v.word, VOICE[v.src]),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "h-4 w-4" })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					size: "icon",
					variant: "ghost",
					className: "rounded-full text-muted-foreground hover:text-destructive",
					"aria-label": t("წაშლა"),
					onClick: () => removeWord(v.id),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-4 w-4" })
				})]
			})]
		}, v.id))
	})] });
}
//#endregion
export { VocabPage as component };
