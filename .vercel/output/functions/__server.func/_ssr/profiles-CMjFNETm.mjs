import { o as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/profiles-CMjFNETm.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var ZERO = {
	seconds: 0,
	words: 0,
	reviews: 0,
	read: 0
};
var KEY = "lv.family";
var PARENT = {
	id: "parent",
	name: "მშობელი",
	kind: "parent",
	ageGroup: "adult",
	dailyGoalMin: 15,
	permissions: {
		aiTeacher: true,
		screen: true,
		library: true
	},
	stats: {},
	lastActive: 0
};
var DEFAULT = {
	profiles: [PARENT],
	activeId: "parent",
	pin: null
};
var state = DEFAULT;
var loaded = false;
var subs = /* @__PURE__ */ new Set();
function load() {
	if (loaded || typeof window === "undefined") return;
	loaded = true;
	try {
		const r = localStorage.getItem(KEY);
		if (r) state = {
			...DEFAULT,
			...JSON.parse(r)
		};
	} catch {}
}
function commit(next) {
	state = next;
	if (typeof window !== "undefined") try {
		localStorage.setItem(KEY, JSON.stringify(state));
	} catch {}
	subs.forEach((f) => f());
}
var subscribe = (f) => {
	subs.add(f);
	return () => subs.delete(f);
};
function getFamily() {
	load();
	return state;
}
function useFamily() {
	return (0, import_react.useSyncExternalStore)(subscribe, getFamily, () => DEFAULT);
}
function getActiveProfile() {
	const s = getFamily();
	return s.profiles.find((p) => p.id === s.activeId) ?? s.profiles[0] ?? PARENT;
}
function useActiveProfile() {
	const s = useFamily();
	return s.profiles.find((p) => p.id === s.activeId) ?? s.profiles[0] ?? PARENT;
}
var today = (d = /* @__PURE__ */ new Date()) => d.toISOString().slice(0, 10);
function addChild(name, ageGroup) {
	const s = getFamily();
	const p = {
		id: `c${Date.now()}`,
		name,
		kind: "child",
		ageGroup,
		dailyGoalMin: 10,
		permissions: {
			aiTeacher: ageGroup !== "4-7",
			screen: false,
			library: true
		},
		stats: {},
		lastActive: 0
	};
	commit({
		...s,
		profiles: [...s.profiles, p]
	});
}
function updateProfile(id, patch) {
	const s = getFamily();
	commit({
		...s,
		profiles: s.profiles.map((p) => p.id === id ? {
			...p,
			...patch
		} : p)
	});
}
function removeProfile(id) {
	const s = getFamily();
	if (id === "parent") return;
	commit({
		...s,
		profiles: s.profiles.filter((p) => p.id !== id),
		activeId: s.activeId === id ? "parent" : s.activeId
	});
}
function setActive(id) {
	commit({
		...getFamily(),
		activeId: id
	});
}
function setPin(pin) {
	commit({
		...getFamily(),
		pin
	});
}
function bump(field, amount = 1) {
	const s = getFamily();
	const p = getActiveProfile();
	const d = today();
	const cur = {
		...ZERO,
		...p.stats[d]
	};
	const stats = {
		...p.stats,
		[d]: {
			...cur,
			[field]: cur[field] + amount
		}
	};
	commit({
		...s,
		profiles: s.profiles.map((x) => x.id === p.id ? {
			...x,
			stats,
			lastActive: Date.now()
		} : x)
	});
}
/** Can the active profile use a feature? Parents always can. */
function allowed(p, perm) {
	return p.kind === "parent" || p.permissions[perm];
}
function lastDays(p, n = 7) {
	const out = [];
	for (let i = n - 1; i >= 0; i--) {
		const d = today(/* @__PURE__ */ new Date(Date.now() - i * 864e5));
		out.push({
			date: d,
			stat: {
				...ZERO,
				...p.stats[d]
			}
		});
	}
	return out;
}
var UNLOCK_MS = 9e5;
/** Access rule: allowed by permission, or temporarily unlocked with the PIN until `unlockedUntil`. */
function canAccess(p, perm, unlockedUntil = 0, now = Date.now()) {
	return allowed(p, perm) || unlockedUntil > now;
}
var unlocks = /* @__PURE__ */ new Map();
function unlockedUntil(profileId, perm) {
	return unlocks.get(`${profileId}:${perm}`) ?? 0;
}
/** Returns true and opens the feature for UNLOCK_MS when the PIN matches. */
function unlockWithPin(perm, pin, now = Date.now()) {
	const s = getFamily();
	if (!s.pin || pin !== s.pin) return false;
	unlocks.set(`${s.activeId}:${perm}`, now + UNLOCK_MS);
	return true;
}
var parentUntil = 0;
/** True when no PIN is set, or the PIN was entered within the last UNLOCK_MS. */
function parentVerified(now = Date.now()) {
	return !getFamily().pin || parentUntil > now;
}
function verifyParentPin(pin, now = Date.now()) {
	const s = getFamily();
	if (!s.pin || pin !== s.pin) return false;
	parentUntil = now + UNLOCK_MS;
	return true;
}
//#endregion
export { getActiveProfile as a, removeProfile as c, unlockWithPin as d, unlockedUntil as f, verifyParentPin as g, useFamily as h, canAccess as i, setActive as l, useActiveProfile as m, allowed as n, lastDays as o, updateProfile as p, bump as r, parentVerified as s, addChild as t, setPin as u };
