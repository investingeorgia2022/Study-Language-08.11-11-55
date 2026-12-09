import { o as __toESM } from "../_runtime.mjs";
import { l as createServerFn } from "./createServerFn-yTfeHp1H.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { g as require_jsx_runtime } from "../_libs/@radix-ui/react-checkbox+[...].mjs";
import { t as useServerFn } from "./useServerFn-CrZF2pjq.mjs";
import { c as useT } from "./i18n-DpByRiPL.mjs";
import { t as createSsrRpc } from "./createSsrRpc-D4eTTQrz.mjs";
import { ht as Link2, pt as LoaderCircle } from "../_libs/lucide-react.mjs";
import { t as Button } from "./button-Bw0yELZO.mjs";
import { d as string, l as object } from "../_libs/tanstack__zod-adapter+zod.mjs";
import { t as Input } from "./input-BMa0P1yt.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/ArticleImport-B-WJQHWT.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var importArticle = createServerFn({ method: "POST" }).inputValidator((d) => object({ url: string().max(2e3) }).parse(d)).handler(createSsrRpc("54dc709cf074bde23a3c6da357a3fa665cdbaf78f7e777d25031d70e49c76f65"));
function ArticleImport({ onImport }) {
	const t = useT();
	const call = useServerFn(importArticle);
	const [url, setUrl] = (0, import_react.useState)("");
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)("");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		className: "mt-4",
		onSubmit: async (e) => {
			e.preventDefault();
			setBusy(true);
			setError("");
			try {
				const r = await call({ data: { url } });
				const doc = new DOMParser().parseFromString(r.html, "text/html");
				doc.querySelectorAll("script,style,nav,header,footer,aside,form,iframe").forEach((el) => el.remove());
				const root = doc.querySelector("article") ?? doc.querySelector("main") ?? doc.body;
				root.querySelectorAll("p,h1,h2,h3,li,br").forEach((el) => el.append("\n"));
				const text = root.textContent?.replace(/[ \t]+/g, " ").replace(/\n\s*\n/g, "\n\n").trim();
				if (!text) throw new Error(t("ტექსტი ვერ მოიძებნა"));
				onImport(text);
			} catch (e) {
				setError(e instanceof Error ? e.message : t("სტატია ვერ ჩაიტვირთა"));
			} finally {
				setBusy(false);
			}
		},
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex gap-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
				type: "url",
				"aria-label": t("სტატიის მისამართი"),
				placeholder: "https://…",
				value: url,
				onChange: (e) => setUrl(e.target.value),
				required: true,
				className: "min-w-0 flex-1"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				type: "submit",
				variant: "outline",
				size: "icon",
				title: t("სტატიის შემოტანა"),
				"aria-label": t("სტატიის შემოტანა"),
				disabled: busy,
				children: busy ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link2, {})
			})]
		}), error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			role: "alert",
			className: "mt-2 text-sm text-destructive",
			children: error
		})]
	});
}
//#endregion
export { ArticleImport as t };
