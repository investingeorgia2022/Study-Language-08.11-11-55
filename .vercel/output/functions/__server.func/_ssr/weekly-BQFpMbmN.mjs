import { _ as lazyRouteComponent, v as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { l as createServerFn } from "./createServerFn-yTfeHp1H.mjs";
import { s as translate } from "./i18n-DpByRiPL.mjs";
import { t as createSsrRpc } from "./createSsrRpc-D4eTTQrz.mjs";
import { a as boolean, l as object, n as zodValidator, t as fallback } from "../_libs/tanstack__zod-adapter+zod.mjs";
import { n as queryOptions } from "../_libs/tanstack__react-query.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/weekly-BQFpMbmN.js
/** This week's Torah portion split into its seven readings. `israel` picks the Israel or diaspora schedule. */
var getWeekly = createServerFn({ method: "GET" }).inputValidator((d) => object({ israel: boolean() }).parse(d)).handler(createSsrRpc("78185a6358993f338404ae9dea645d5253fa44350144af9ff014c20bb3574dd0"));
var weeklyQuery = (israel) => queryOptions({
	queryKey: ["weekly", israel],
	queryFn: () => getWeekly({ data: { israel } }),
	staleTime: 36e5
});
var $$splitNotFoundComponentImporter = () => import("./weekly-4CmpLdFy.mjs");
var $$splitErrorComponentImporter = () => import("./weekly-DelEJ9L2.mjs");
var $$splitComponentImporter = () => import("./weekly-60LquloE.mjs");
var Route = createFileRoute("/weekly")({
	validateSearch: zodValidator(object({ israel: fallback(boolean(), true).default(true) })),
	loaderDeps: ({ search }) => ({ israel: search["israel"] }),
	loader: ({ context, deps }) => context.queryClient.ensureQueryData(weeklyQuery(deps.israel)),
	head: ({ match }) => ({ meta: [
		{ title: translate(match.context.uiLang, "კვირის თავი — LinguaVision") },
		{
			name: "description",
			content: "This week's Torah portion in Hebrew: a reading for every day until Shabbat, its key words and roots."
		},
		{
			property: "og:title",
			content: translate(match.context.uiLang, "კვირის თავი — LinguaVision")
		},
		{
			property: "og:description",
			content: "This week's Torah portion with a day-by-day reading plan, key words and roots."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter, "component"),
	errorComponent: lazyRouteComponent($$splitErrorComponentImporter, "errorComponent"),
	notFoundComponent: lazyRouteComponent($$splitNotFoundComponentImporter, "notFoundComponent")
});
//#endregion
export { weeklyQuery as n, Route as t };
