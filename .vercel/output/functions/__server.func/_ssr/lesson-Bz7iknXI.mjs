import { _ as lazyRouteComponent, v as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { s as translate } from "./i18n-DpByRiPL.mjs";
import { d as string, l as object, n as zodValidator } from "../_libs/tanstack__zod-adapter+zod.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/lesson-Bz7iknXI.js
var $$splitComponentImporter = () => import("./lesson-D_g5fcGL.mjs");
var Route = createFileRoute("/lesson")({
	validateSearch: zodValidator(object({ id: string().optional() })),
	head: ({ match }) => ({ meta: [
		{ title: translate(match.context.uiLang, "ცხოვრებიდან გაკვეთილამდე — LinguaVision") },
		{
			name: "description",
			content: "Turn real-world photos, PDFs, texts and audio into structured, traceable language lessons."
		},
		{
			property: "og:title",
			content: translate(match.context.uiLang, "ცხოვრებიდან გაკვეთილამდე — LinguaVision")
		},
		{
			property: "og:description",
			content: "Turn real-world photos, PDFs, texts and audio into structured, traceable language lessons."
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
