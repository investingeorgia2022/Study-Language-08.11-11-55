import { o as __toESM } from "../_runtime.mjs";
import { x as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { g as require_jsx_runtime } from "../_libs/@radix-ui/react-checkbox+[...].mjs";
import { c as useT, l as useUiLang } from "./i18n-DpByRiPL.mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { M as Search, N as ScrollText, Nt as FileUp, pt as LoaderCircle, x as Sparkles, yn as BookOpen, yt as Languages } from "../_libs/lucide-react.mjs";
import { t as Button } from "./button-Bw0yELZO.mjs";
import { n as sendToLifeLesson, r as sendToReader } from "./handoff-DGl5k-3k.mjs";
import { t as Input } from "./input-BMa0P1yt.mjs";
import { t as Switch } from "./switch-FKj4OYXN.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as Label } from "./label-DBD1bRRP.mjs";
import { t as extractText } from "./import-file-7lNWBeVd.mjs";
import { t as ArticleImport } from "./ArticleImport-B-WJQHWT.mjs";
import { t as FeatureGate } from "./FeatureGate-Ckb7OXRh.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/library-mn75yXLv.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var CATEGORIES = [
	{
		id: "torah",
		label: "თორა / თანახი",
		he: "תּוֹרָה · תַּנַ״ךְ"
	},
	{
		id: "siddur",
		label: "ლოცვები (სიდური)",
		he: "סִדּוּר"
	},
	{
		id: "classic",
		label: "კლასიკური ტექსტები",
		he: "מִשְׁנָה"
	}
];
var POINTS = /[\u0591-\u05BD\u05BF\u05C1\u05C2\u05C4\u05C5\u05C7]/g;
function stripNiqqud(s) {
	return s.normalize("NFD").replace(POINTS, "").normalize("NFC");
}
var rashi = (text) => ({
	kind: "rashi",
	text
});
var ctx = (text) => ({
	kind: "context",
	text
});
var LIBRARY = [
	{
		id: "bereshit-1",
		category: "torah",
		title: "დაბადება (ბერეშით) 1:1–5",
		heTitle: "בְּרֵאשִׁית א",
		source: "თორა, პირველი წიგნი",
		verses: [
			{
				ref: "1:1",
				he: "בְּרֵאשִׁית בָּרָא אֱלֹהִים אֵת הַשָּׁמַיִם וְאֵת הָאָרֶץ.",
				ka: "დასაბამად შექმნა ღმერთმა ცა და დედამიწა.",
				note: rashi("რაბი იცხაკის კითხვა: თორა ხომ პირველი მცნებით („ეს თვე იყოს თქვენთვის“) უნდა დაწყებულიყო? ის სამყაროს შექმნით იწყება იმის საჩვენებლად, რომ მთელი დედამიწა შემოქმედს ეკუთვნის და ის აძლევს მას, ვისაც ინებებს.")
			},
			{
				ref: "1:2",
				he: "וְהָאָרֶץ הָיְתָה תֹהוּ וָבֹהוּ וְחֹשֶׁךְ עַל פְּנֵי תְהוֹם וְרוּחַ אֱלֹהִים מְרַחֶפֶת עַל פְּנֵי הַמָּיִם.",
				ka: "დედამიწა კი იყო უსახო და ცარიელი, ბნელი იდო უფსკრულის პირზე და ღვთის სული იძვროდა წყლის ზედაპირზე.",
				note: rashi("„თოჰუ“ გაოცებასა და სიცარიელეს ნიშნავს — ადამიანი განცვიფრდებოდა მისი სიცარიელით. „მერახეფეთ“: დიდების ტახტი ჰაერში ლივლივებდა წყლის თავზე, როგორც მტრედი ლივლივებს თავის ბუდეზე.")
			},
			{
				ref: "1:3",
				he: "וַיֹּאמֶר אֱלֹהִים יְהִי אוֹר וַיְהִי אוֹר.",
				ka: "და თქვა ღმერთმა: იყოს ნათელი! და იქმნა ნათელი.",
				note: ctx("შესაქმე სიტყვით ხდება. მიშნა (ავოთ 5:1) ამბობს, რომ სამყარო „ათი ნათქვამით“ შეიქმნა; ეს მუხლი მათგან ერთ-ერთია.")
			},
			{
				ref: "1:4",
				he: "וַיַּרְא אֱלֹהִים אֶת הָאוֹר כִּי טוֹב וַיַּבְדֵּל אֱלֹהִים בֵּין הָאוֹר וּבֵין הַחֹשֶׁךְ.",
				ka: "და დაინახა ღმერთმა ნათელი, რომ კარგია, და გაჰყო ღმერთმა ნათელი და ბნელი.",
				note: rashi("აგადის მიხედვით: მან დაინახა, რომ ეს ნათელი ბოროტეულთა სახმარი არ არის, და მომავლისთვის მართალთათვის გადადო. მარტივი აზრით: დაინახა, რომ კარგია და არ შეშვენის ნათლისა და ბნელის აღრევა.")
			},
			{
				ref: "1:5",
				he: "וַיִּקְרָא אֱלֹהִים לָאוֹר יוֹם וְלַחֹשֶׁךְ קָרָא לָיְלָה וַיְהִי עֶרֶב וַיְהִי בֹקֶר יוֹם אֶחָד.",
				ka: "და უწოდა ღმერთმა ნათელს დღე, ბნელს კი უწოდა ღამე. და იყო საღამო, და იყო დილა — ერთი დღე.",
				note: rashi("წერია „ერთი დღე“ და არა „პირველი დღე“, რადგან იმ დღეს შემოქმედი ერთადერთი იყო თავის სამყაროში — ანგელოზები მხოლოდ მეორე დღეს შეიქმნენ.")
			}
		]
	},
	{
		id: "shemot-1",
		category: "torah",
		title: "გამოსვლა (შემოთ) 1:1–4",
		heTitle: "שְׁמוֹת א",
		source: "თორა, მეორე წიგნი",
		verses: [
			{
				ref: "1:1",
				he: "וְאֵלֶּה שְׁמוֹת בְּנֵי יִשְׂרָאֵל הַבָּאִים מִצְרָיְמָה אֵת יַעֲקֹב אִישׁ וּבֵיתוֹ בָּאוּ.",
				ka: "ესენია ისრაელის ძეთა სახელები, რომლებიც ეგვიპტეში მივიდნენ იაკობთან ერთად; თითოეული თავისი სახლეულით მივიდა.",
				note: rashi("თუმცა ისინი სიცოცხლეშივე სახელებით ჩამოთვალა, სიკვდილის შემდეგ კვლავ ჩამოთვლის, რათა მათი სიყვარული გვაჩვენოს: ისინი ვარსკვლავებს ჰგვანან, რომლებსაც შემოქმედი რიცხვითა და სახელებით გამოიყვანს და შეიყვანს.")
			},
			{
				ref: "1:2",
				he: "רְאוּבֵן שִׁמְעוֹן לֵוִי וִיהוּדָה.",
				ka: "რეუბენი, შიმონი, ლევი და იუდა.",
				note: ctx("ლეას პირველი ოთხი ვაჟი, დაბადების რიგით. წიგნის ებრაული სახელი „შემოთ“ („სახელები“) სწორედ ამ ჩამონათვალიდან მოდის.")
			},
			{
				ref: "1:3",
				he: "יִשָּׂשכָר זְבוּלֻן וּבִנְיָמִן.",
				ka: "ისაქარი, ზებულონი და ბენიამინი.",
				note: ctx("ლეას დანარჩენი ორი ვაჟი და რახელის უმცროსი ვაჟი ბენიამინი. იოსები აქ არ არის — ის უკვე ეგვიპტეში იყო.")
			},
			{
				ref: "1:4",
				he: "דָּן וְנַפְתָּלִי גָּד וְאָשֵׁר.",
				ka: "დანი და ნაფთალი, გადი და აშერი.",
				note: ctx("ბილჰასა და ზილფას ვაჟები. ასე სრულდება იაკობის თერთმეტი ვაჟის სია, რომლებიც მასთან ერთად ჩავიდნენ.")
			}
		]
	},
	{
		id: "shemot-20",
		category: "torah",
		title: "გამოსვლა (შემოთ) 20:2–3",
		heTitle: "שְׁמוֹת כ",
		source: "ათი მცნების დასაწყისი",
		verses: [{
			ref: "20:2",
			he: "אָנֹכִי יְהוָה אֱלֹהֶיךָ אֲשֶׁר הוֹצֵאתִיךָ מֵאֶרֶץ מִצְרַיִם מִבֵּית עֲבָדִים.",
			ka: "მე ვარ უფალი, შენი ღმერთი, რომელმაც გამოგიყვანე ეგვიპტის ქვეყნიდან, მონობის სახლიდან.",
			note: rashi("„რომელმაც გამოგიყვანე“ — ეს გამოყვანა თავისთავად საკმარისი საფუძველია იმისთვის, რომ ჩემი ერთგული იყოთ.")
		}, {
			ref: "20:3",
			he: "לֹא יִהְיֶה לְךָ אֱלֹהִים אֲחֵרִים עַל פָּנָי.",
			ka: "არ გყავდეს სხვა ღმერთები ჩემ წინაშე.",
			note: rashi("„ჩემ წინაშე“ — სანამ მე ვარსებობ; რათა არ თქვა, რომ კერპთაყვანისმცემლობის აკრძალვა მხოლოდ იმ თაობას ეხებოდა.")
		}]
	},
	{
		id: "tehillim-23",
		category: "torah",
		title: "ფსალმუნი 23:1–4",
		heTitle: "תְּהִלִּים כג",
		source: "თანახი, ქთუვიმ",
		verses: [
			{
				ref: "23:1",
				he: "מִזְמוֹר לְדָוִד יְהוָה רֹעִי לֹא אֶחְסָר.",
				ka: "დავითის ფსალმუნი. უფალი ჩემი მწყემსია, არაფერი მომაკლდება.",
				note: ctx("ფსალმუნი დავით მეფეს მიეწერება, რომელიც სიჭაბუკეში თვითონ იყო მწყემსი. მწყემსის სახე ზრუნვასა და წინამძღოლობას გამოხატავს.")
			},
			{
				ref: "23:2",
				he: "בִּנְאוֹת דֶּשֶׁא יַרְבִּיצֵנִי עַל מֵי מְנֻחוֹת יְנַהֲלֵנִי.",
				ka: "მწვანე მდელოებზე დამასვენებს, წყნარ წყლებთან მიმიძღვება.",
				note: ctx("„მეი მენუხოთ“ სიტყვასიტყვით „სიმშვიდის წყლებია“ — წყნარი წყალი, საიდანაც ცხვარს უშიშრად შეუძლია სმა.")
			},
			{
				ref: "23:3",
				he: "נַפְשִׁי יְשׁוֹבֵב יַנְחֵנִי בְמַעְגְּלֵי צֶדֶק לְמַעַן שְׁמוֹ.",
				ka: "სულს მიცოცხლებს, სიმართლის ბილიკებით მატარებს თავისი სახელის გულისათვის.",
				note: ctx("„მაღალეი ცედეკ“ — სწორი, გაკვალული ბილიკები. წინამძღოლობა აქ ზნეობრივ გზასაც ნიშნავს.")
			},
			{
				ref: "23:4",
				he: "גַּם כִּי אֵלֵךְ בְּגֵיא צַלְמָוֶת לֹא אִירָא רָע כִּי אַתָּה עִמָּדִי שִׁבְטְךָ וּמִשְׁעַנְתֶּךָ הֵמָּה יְנַחֲמֻנִי.",
				ka: "სიკვდილის აჩრდილის ხევშიც რომ ვიარო, არ შემეშინდება ბოროტის, რადგან შენ ჩემთან ხარ; შენი კვერთხი და შენი საყრდენი — ისინი მანუგეშებენ.",
				note: ctx("აქ ფსალმუნი მესამე პირიდან („ის“) მეორე პირზე („შენ“) გადადის — საფრთხის წუთს მიმართვა პირდაპირი ხდება. ამ ფსალმუნს ტრადიციულად შაბათის სუფრაზეც გალობენ.")
			}
		]
	},
	{
		id: "shema",
		category: "siddur",
		title: "შმა ისრაელ",
		heTitle: "שְׁמַע יִשְׂרָאֵל",
		source: "მეორე რჯული 6:4–7 · დილისა და საღამოს ლოცვა",
		verses: [
			{
				ref: "1",
				he: "שְׁמַע יִשְׂרָאֵל יְיָ אֱלֹהֵינוּ יְיָ אֶחָד.",
				ka: "ისმინე, ისრაელო: უფალი ჩვენი ღმერთია, უფალი ერთია.",
				note: rashi("უფალი, რომელიც ახლა მხოლოდ ჩვენი ღმერთია, მომავალში ყველა ხალხისთვის ერთადერთი უფალი იქნება. ამ მუხლის თქმისას ჩვეულებრივ თვალებს ხელით იფარავენ.")
			},
			{
				ref: "2",
				he: "בָּרוּךְ שֵׁם כְּבוֹד מַלְכוּתוֹ לְעוֹלָם וָעֶד.",
				ka: "კურთხეულია მისი დიდებული სამეფოს სახელი უკუნითი უკუნისამდე.",
				note: ctx("ეს წინადადება თორის ტექსტში არ არის, ამიტომ ჩუმად ითქმის. თალმუდი (ფესახიმ 56ა) მას იაკობს უკავშირებს.")
			},
			{
				ref: "3",
				he: "וְאָהַבְתָּ אֵת יְיָ אֱלֹהֶיךָ בְּכָל לְבָבְךָ וּבְכָל נַפְשְׁךָ וּבְכָל מְאֹדֶךָ.",
				ka: "შეიყვარე უფალი, შენი ღმერთი, მთელი შენი გულით, მთელი შენი სულით და მთელი შენი ძალით.",
				note: rashi("„მთელი გულით“ — ორივე მიდრეკილებით, კეთილითაც და ბოროტითაც; „მთელი სულით“ — მაშინაც კი, თუ სულს გართმევს; „მთელი ძალით“ — მთელი შენი ქონებით.")
			},
			{
				ref: "4",
				he: "וְהָיוּ הַדְּבָרִים הָאֵלֶּה אֲשֶׁר אָנֹכִי מְצַוְּךָ הַיּוֹם עַל לְבָבֶךָ.",
				ka: "და იყოს ეს სიტყვები, რომლებსაც დღეს გიბრძანებ, შენს გულში.",
				note: rashi("„დღეს“ — ეს სიტყვები ძველ, მობეზრებულ ბრძანებად ნუ მოგეჩვენება; ყოველდღე ახალივით მიიღე.")
			},
			{
				ref: "5",
				he: "וְשִׁנַּנְתָּם לְבָנֶיךָ וְדִבַּרְתָּ בָּם בְּשִׁבְתְּךָ בְּבֵיתֶךָ וּבְלֶכְתְּךָ בַדֶּרֶךְ וּבְשָׁכְבְּךָ וּבְקוּמֶךָ.",
				ka: "ჩააგონე ისინი შენს შვილებს და ილაპარაკე მათზე სახლში ჯდომისას, გზაზე სიარულისას, დაწოლისას და ადგომისას.",
				note: rashi("„ვეშინანთამ“ სიმახვილეს ნიშნავს: სიტყვები ისე მკაფიოდ გქონდეს პირზე, რომ კითხვაზე უყოყმანოდ უპასუხო. „შვილები“ მოწაფეებსაც გულისხმობს.")
			}
		]
	},
	{
		id: "modeh-ani",
		category: "siddur",
		title: "მოდე ანი",
		heTitle: "מוֹדֶה אֲנִי",
		source: "დილის ლოცვა გაღვიძებისას",
		verses: [{
			ref: "1",
			he: "מוֹדֶה אֲנִי לְפָנֶיךָ מֶלֶךְ חַי וְקַיָּם, שֶׁהֶחֱזַרְתָּ בִּי נִשְׁמָתִי בְּחֶמְלָה, רַבָּה אֱמוּנָתֶךָ.",
			ka: "გმადლობ შენ, ცოცხალო და მარადიულო მეფეო, რომ მოწყალებით დამიბრუნე სული; დიდია შენი ერთგულება.",
			note: ctx("ითქმის გაღვიძებისთანავე, ხელების დაბანამდეც, რადგან მასში ღვთის სახელი არ იხსენიება. ბოლო სიტყვები გოდების წიგნს (3:23) ეხმიანება. ლოცვა პირველად XVI საუკუნის წიგნ „სედერ ჰაიომში“ გვხვდება. ქალები ამბობენ „მოდა ანი“.")
		}]
	},
	{
		id: "birkat-hamazon",
		category: "siddur",
		title: "ბირკათ ჰამაზონ — პირველი კურთხევა",
		heTitle: "בִּרְכַּת הַמָּזוֹן",
		source: "ლოცვა ჭამის შემდეგ",
		verses: [
			{
				ref: "1",
				he: "בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, הַזָּן אֶת הָעוֹלָם כֻּלּוֹ בְּטוּבוֹ בְּחֵן בְּחֶסֶד וּבְרַחֲמִים.",
				ka: "კურთხეული ხარ შენ, უფალო, ჩვენო ღმერთო, სამყაროს მეფეო, რომელიც მთელ სამყაროს კვებავ შენი სიკეთით — მადლით, წყალობითა და თანაგრძნობით.",
				note: ctx("ჭამის შემდგომი ლოცვის საფუძველია მეორე რჯული 8:10: „შეჭამ, გაძღები და აკურთხებ უფალს“. თალმუდი (ბერახოთ 48ბ) პირველ კურთხევას მოშეს მიაწერს — იმ დროს, როცა მანანა ჩამოვიდა.")
			},
			{
				ref: "2",
				he: "הוּא נוֹתֵן לֶחֶם לְכָל בָּשָׂר כִּי לְעוֹלָם חַסְדּוֹ.",
				ka: "იგი აძლევს პურს ყოველ ხორციელს, რადგან მარადიულია მისი წყალობა.",
				note: ctx("ციტატაა ფსალმუნიდან 136:25. „ლეხემ“ (პური) აქ ზოგადად საზრდოს ნიშნავს.")
			},
			{
				ref: "3",
				he: "וּבְטוּבוֹ הַגָּדוֹל תָּמִיד לֹא חָסַר לָנוּ וְאַל יֶחְסַר לָנוּ מָזוֹן לְעוֹלָם וָעֶד.",
				ka: "და მისი დიდი სიკეთით არასოდეს მოგვკლებია და ნურც მოგვაკლდება საზრდო უკუნითი უკუნისამდე.",
				note: ctx("მადლიერება წარსულისთვის მომავლის თხოვნას უერთდება — ეს ებრაული კურთხევების ხშირი წყობაა.")
			},
			{
				ref: "4",
				he: "בַּעֲבוּר שְׁמוֹ הַגָּדוֹל, כִּי הוּא אֵל זָן וּמְפַרְנֵס לַכֹּל וּמֵטִיב לַכֹּל וּמֵכִין מָזוֹן לְכָל בְּרִיּוֹתָיו אֲשֶׁר בָּרָא.",
				ka: "მისი დიდი სახელის გულისათვის, რადგან იგი არის ღმერთი, რომელიც კვებავს და არჩენს ყველას, სიკეთეს უკეთებს ყველას და საზრდოს უმზადებს ყველა თავის ქმნილებას, რომლებიც შექმნა.",
				note: ctx("კურთხევა საყოველთაოა: ლაპარაკია არა მხოლოდ ადამიანებზე, არამედ ყველა ქმნილებაზე.")
			},
			{
				ref: "5",
				he: "בָּרוּךְ אַתָּה יְיָ, הַזָּן אֶת הַכֹּל.",
				ka: "კურთხეული ხარ შენ, უფალო, რომელიც ყველას კვებავ.",
				note: ctx("დამასრულებელი ფორმულა („ხათიმა“) მოკლედ იმეორებს კურთხევის მთავარ აზრს.")
			}
		]
	},
	{
		id: "avot-1",
		category: "classic",
		title: "პირკეი ავოთ 1 — რჩეული მიშნები",
		heTitle: "פִּרְקֵי אָבוֹת א",
		source: "მიშნა, ტრაქტატი ავოთ",
		verses: [
			{
				ref: "1:1",
				he: "מֹשֶׁה קִבֵּל תּוֹרָה מִסִּינַי וּמְסָרָהּ לִיהוֹשֻׁעַ, וִיהוֹשֻׁעַ לִזְקֵנִים, וּזְקֵנִים לִנְבִיאִים, וּנְבִיאִים מְסָרוּהָ לְאַנְשֵׁי כְנֶסֶת הַגְּדוֹלָה. הֵם אָמְרוּ שְׁלֹשָׁה דְבָרִים: הֱווּ מְתוּנִים בַּדִּין, וְהַעֲמִידוּ תַלְמִידִים הַרְבֵּה, וַעֲשׂוּ סְיָג לַתּוֹרָה.",
				ka: "მოშემ მიიღო თორა სინაიზე და გადასცა იეჰოშუას, იეჰოშუამ — უხუცესებს, უხუცესებმა — წინასწარმეტყველებს, წინასწარმეტყველებმა კი გადასცეს დიდი კრების კაცებს. მათ სამი რამ თქვეს: იყავით აუჩქარებელნი განსჯაში, აღზარდეთ ბევრი მოწაფე და შემოავლეთ ღობე თორას.",
				note: ctx("ტრაქტატი გადმოცემის ჯაჭვით იწყება, რათა აჩვენოს, რომ ზნეობრივი სწავლებაც სინაიდან მოდის. „დიდი კრება“ მეორე ტაძრის ხანის დასაწყისის ბრძენთა საბჭოა. „ღობე“ დამატებით სიფრთხილეს ნიშნავს, რომელიც მცნების დარღვევისგან იცავს.")
			},
			{
				ref: "1:2",
				he: "שִׁמְעוֹן הַצַּדִּיק הָיָה מִשְּׁיָרֵי כְנֶסֶת הַגְּדוֹלָה. הוּא הָיָה אוֹמֵר: עַל שְׁלֹשָׁה דְבָרִים הָעוֹלָם עוֹמֵד, עַל הַתּוֹרָה וְעַל הָעֲבוֹדָה וְעַל גְּמִילוּת חֲסָדִים.",
				ka: "შიმონ მართალი დიდი კრების უკანასკნელთაგანი იყო. იგი ამბობდა: სამ რამეზე დგას სამყარო — თორაზე, მსახურებაზე და სიკეთის ქმნაზე.",
				note: ctx("შიმონ ჰაცადიკი მღვდელმთავარი იყო. „ავოდა“ თავდაპირველად ტაძრის მსახურებას ნიშნავდა; ტაძრის დანგრევის შემდეგ ბრძენებმა მის ადგილას ლოცვა დააყენეს.")
			},
			{
				ref: "1:14",
				he: "הוּא הָיָה אוֹמֵר: אִם אֵין אֲנִי לִי, מִי לִי. וּכְשֶׁאֲנִי לְעַצְמִי, מָה אֲנִי. וְאִם לֹא עַכְשָׁיו, אֵימָתַי.",
				ka: "იგი ამბობდა: თუ მე არ ვარ ჩემთვის, ვინ არის ჩემთვის? და როცა მხოლოდ ჩემთვის ვარ, რა ვარ მე? და თუ ახლა არა — აბა როდის?",
				note: ctx("ჰილელის ცნობილი გამონათქვამი: საკუთარ თავზე პასუხისმგებლობა, სხვებზე ზრუნვა და გადაუდებლობა ერთმანეთს აწონასწორებს.")
			}
		]
	}
];
function GatedLibraryPage() {
	const t = useT();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FeatureGate, {
		perm: "library",
		title: t("ბიბლიოთეკა"),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LibraryPage, {})
	});
}
function LibraryPage() {
	const t = useT();
	const { lang } = useUiLang();
	const navigate = useNavigate();
	const [selected, setSelected] = (0, import_react.useState)(LIBRARY[0]);
	const [query, setQuery] = (0, import_react.useState)("");
	const [niqqud, setNiqqud] = (0, import_react.useState)(true);
	const [showKa, setShowKa] = (0, import_react.useState)(true);
	const [openNote, setOpenNote] = (0, import_react.useState)(null);
	const [importing, setImporting] = (0, import_react.useState)(false);
	const fileRef = (0, import_react.useRef)(null);
	const visibleCategories = (0, import_react.useMemo)(() => {
		const s = query.trim().toLowerCase();
		return CATEGORIES.map((c) => {
			const items = LIBRARY.filter((x) => {
				if (x.category !== c.id) return false;
				if (!s) return true;
				return t(x.title).toLowerCase().includes(s) || x.title.toLowerCase().includes(s) || x.heTitle.toLowerCase().includes(s) || t(x.source).toLowerCase().includes(s);
			});
			return {
				...c,
				items
			};
		}).filter((c) => c.items.length > 0);
	}, [query, t]);
	const he = (s) => niqqud ? s : stripNiqqud(s);
	const openInReader = () => {
		sendToReader(selected.verses.map((v) => he(v.he)).join("\n"));
		navigate({ to: "/read" });
	};
	const openImported = (got) => {
		sendToReader(got);
		navigate({ to: "/read" });
	};
	const onFile = async (f) => {
		if (!f) return;
		setImporting(true);
		try {
			const { text: got } = await extractText(f);
			if (!got) toast.error(t("ფაილში ტექსტი ვერ მოიძებნა. სკანირებული PDF-ისთვის გამოიყენე „ამოცნობა“ გვერდი."));
			else openImported(got);
		} catch {
			toast.error(t("ამ ტიპის ფაილი ჯერ არ არის მხარდაჭერილი. სცადე PDF, EPUB ან .txt"));
		} finally {
			setImporting(false);
			if (fileRef.current) fileRef.current.value = "";
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto max-w-6xl px-4 py-8 lg:px-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "font-display text-4xl font-bold tracking-tight md:text-5xl",
				children: lang === "ka" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					t("წმინდა"),
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-gold",
						children: t("ბიბლიოთეკა")
					})
				] }) : t("წმინდა ბიბლიოთეკა")
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-muted-foreground",
				children: t("თორა, ფსალმუნები და ლოცვები — ნიკუდით, ქართული თარგმანითა და განმარტებით.")
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				"aria-label": t("სტატიის ან წიგნის შემოტანა"),
				className: "mt-6 rounded-3xl luxury-card p-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-sm font-semibold text-foreground",
						children: t("ვებ-სტატია ან წიგნი (EPUB / PDF / TXT)")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-0.5 text-xs text-muted-foreground",
						children: t("ჩასვი სტატიის ბმული ან ატვირთე ფაილი — პირდაპირ მკითხველში გაიხსნება.")
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						ref: fileRef,
						type: "file",
						accept: ".pdf,.epub,.txt,.md,text/plain,application/pdf,application/epub+zip",
						className: "hidden",
						onChange: (e) => void onFile(e.target.files?.[0])
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						size: "sm",
						variant: "outline",
						className: "rounded-full",
						disabled: importing,
						onClick: () => fileRef.current?.click(),
						children: [
							importing ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileUp, {}),
							" ",
							t("ფაილის შემოტანა")
						]
					})] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArticleImport, { onImport: openImported })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 grid min-w-0 gap-6 lg:grid-cols-[300px_minmax(0,1fr)]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
					className: "min-w-0 space-y-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "pointer-events-none absolute top-1/2 start-3.5 h-4 w-4 -translate-y-1/2 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							value: query,
							onChange: (e) => setQuery(e.target.value),
							placeholder: t("ძებნა…"),
							className: "ps-10"
						})]
					}), visibleCategories.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "mb-2.5 flex items-baseline justify-between gap-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t(c.label) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							dir: "rtl",
							className: "font-read normal-case text-subtle",
							children: c.he
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid min-w-0 grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1",
						children: c.items.map((x) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "ghost",
							onClick: () => {
								setSelected(x);
								setOpenNote(null);
							},
							className: cn("h-auto min-w-0 justify-start whitespace-normal rounded-xl px-3.5 py-3 text-start text-sm transition-all", selected.id === x.id ? "bg-gold text-primary-foreground shadow-glow" : "luxury-surface hover:border-primary/30 hover:bg-secondary"),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block break-words font-medium",
									children: t(x.title)
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									dir: "rtl",
									className: "mt-0.5 block font-read text-xs opacity-85",
									children: x.heTitle
								})]
							})
						}, x.id))
					})] }, c.id))]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "min-w-0 rounded-3xl luxury-card p-5 sm:p-6 md:p-8",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									dir: "rtl",
									className: "font-read text-3xl text-foreground",
									children: selected.heTitle
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-1 text-sm text-muted-foreground",
									children: [
										t(selected.title),
										" · ",
										t(selected.source)
									]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex shrink-0 items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									size: "sm",
									variant: "outline",
									className: "rounded-full",
									"aria-label": t("გაკვეთილად ქცევა"),
									onClick: () => {
										sendToLifeLesson({
											text: selected.verses.map((v) => he(v.he)).join("\n"),
											sourceType: "text",
											title: selected.heTitle
										});
										navigate({ to: "/lesson" });
									},
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, {}),
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "hidden sm:inline",
											children: t("გაკვეთილად ქცევა")
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									size: "sm",
									className: "rounded-full bg-gold shadow-glow",
									"aria-label": t("მკითხველში"),
									onClick: openInReader,
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, {}),
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "hidden sm:inline",
											children: t("მკითხველში")
										})
									]
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4 flex flex-wrap gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 rounded-full border border-border/70 bg-background-alt/80 px-3.5 py-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
									id: "niq",
									checked: niqqud,
									onCheckedChange: setNiqqud
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "niq",
									className: "text-xs",
									children: t("ნიკუდი")
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 rounded-full border border-border/70 bg-background-alt/80 px-3.5 py-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
									id: "ka",
									checked: showKa,
									onCheckedChange: setShowKa
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Label, {
									htmlFor: "ka",
									className: "text-xs",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Languages, { className: "me-1 inline h-3 w-3 text-primary" }), t("ქართული")]
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
							className: "mt-6 space-y-5",
							children: selected.verses.map((v) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
								className: "border-b border-border/60 pb-5 last:border-0",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-[auto_minmax(0,1fr)] gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "mt-2 h-fit rounded-full border border-border/70 bg-secondary/80 px-2.5 py-0.5 text-xs tabular-nums text-muted-foreground",
										children: v.ref
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												dir: "rtl",
												className: "break-words font-read text-2xl leading-loose md:text-3xl",
												children: he(v.he)
											}),
											showKa && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "mt-1.5 break-words text-base leading-relaxed text-foreground/85",
												children: v.ka
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												onClick: () => setOpenNote(openNote === v.ref ? null : v.ref),
												className: "mt-2.5 inline-flex items-center gap-1.5 text-xs font-medium text-primary hover:underline",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScrollText, { className: "h-3.5 w-3.5" }),
													" ",
													v.note.kind === "rashi" ? t("რაშის განმარტება") : t("კონტექსტი")
												]
											}),
											openNote === v.ref && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "mt-2.5 rounded-2xl border border-primary/20 bg-background-alt/80 p-3.5 text-sm leading-relaxed",
												children: v.note.text
											})
										]
									})]
								})
							}, v.ref))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-4 text-xs text-muted-foreground",
							children: t("განმარტებები მოკლე შეჯამებებია მოსწავლეებისთვის და არა ორიგინალის ციტატები.")
						})
					]
				})]
			})
		]
	});
}
//#endregion
export { GatedLibraryPage as component };
