import { o as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { g as require_jsx_runtime } from "../_libs/@radix-ui/react-checkbox+[...].mjs";
import { c as useT } from "./i18n-DpByRiPL.mjs";
import { ft as Lock } from "../_libs/lucide-react.mjs";
import { t as Button } from "./button-Bw0yELZO.mjs";
import { g as verifyParentPin, s as parentVerified } from "./profiles-CMjFNETm.mjs";
import { t as Input } from "./input-BMa0P1yt.mjs";
import { a as DialogHeader, n as DialogContent, o as DialogTitle, r as DialogDescription, t as Dialog } from "./dialog-B0JGVOUV.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/PinGuard-BBifGWDH.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
/** `guard(action)` runs the action now, or after the parent PIN is entered. Render `dialog` once in the page. */
function usePinGuard() {
	const t = useT();
	const [pending, setPending] = (0, import_react.useState)(null);
	const [pin, setPin] = (0, import_react.useState)("");
	const [wrong, setWrong] = (0, import_react.useState)(false);
	const close = () => {
		setPending(null);
		setPin("");
		setWrong(false);
	};
	const guard = (action) => {
		if (parentVerified()) action();
		else setPending(() => action);
	};
	const submit = () => {
		if (!verifyParentPin(pin)) {
			setWrong(true);
			return;
		}
		const action = pending;
		close();
		action?.();
	};
	return {
		guard,
		dialog: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
			open: pending !== null,
			onOpenChange: (o) => {
				if (!o) close();
			},
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
				className: "max-w-sm rounded-3xl",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, {
					className: "flex items-center gap-2 font-display text-xl",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "h-5 w-5 text-primary" }),
						" ",
						t("მშობლის PIN")
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, { children: t("ამ ცვლილებას მშობლის დადასტურება სჭირდება.") })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					className: "space-y-3",
					onSubmit: (e) => {
						e.preventDefault();
						submit();
					},
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							autoFocus: true,
							type: "password",
							inputMode: "numeric",
							autoComplete: "off",
							maxLength: 6,
							"aria-label": t("მშობლის PIN"),
							"aria-invalid": wrong,
							value: pin,
							onChange: (e) => {
								setPin(e.target.value.replace(/\D/g, ""));
								setWrong(false);
							},
							className: "text-center text-2xl tracking-[0.5em]"
						}),
						wrong && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							role: "alert",
							className: "text-sm text-destructive",
							children: t("არასწორი PIN")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "submit",
							className: "w-full rounded-full bg-gold",
							disabled: pin.length < 4,
							children: t("დადასტურება")
						})
					]
				})]
			})
		})
	};
}
//#endregion
export { usePinGuard as t };
