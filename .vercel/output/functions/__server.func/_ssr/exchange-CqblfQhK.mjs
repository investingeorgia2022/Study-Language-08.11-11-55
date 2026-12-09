import { _ as lazyRouteComponent, v as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { d as string, l as object, n as zodValidator, t as fallback } from "../_libs/tanstack__zod-adapter+zod.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/exchange-CqblfQhK.js
var $$splitComponentImporter = () => import("./exchange-DcwE_s0Y.mjs");
var Route = createFileRoute("/exchange/")({
	validateSearch: zodValidator(object({ tab: fallback(string(), "match").default("match") })),
	head: () => ({ meta: [
		{ title: "ენობრივი გაცვლა — LinguaVision" },
		{
			name: "description",
			content: "იპოვე მეწყვილე ენის გასაცვლელად: ქართული, ინგლისური, ებრაული."
		},
		{
			property: "og:title",
			content: "Language exchange — LinguaVision"
		},
		{
			property: "og:description",
			content: "Find a partner to practise Hebrew, Georgian and English."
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
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
