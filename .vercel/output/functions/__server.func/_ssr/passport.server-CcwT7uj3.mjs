import { H as sanitizeShareScope, O as enforcePassportShareScope } from "./passport-Dc3nveY2.mjs";
import { createHash, randomBytes, scryptSync, timingSafeEqual } from "node:crypto";
//#region node_modules/.nitro/vite/services/ssr/assets/passport.server-CcwT7uj3.js
var __defProp = Object.defineProperty;
var __exportAll = (all, no_symbols) => {
	let target = {};
	for (var name in all) __defProp(target, name, {
		get: all[name],
		enumerable: true
	});
	if (!no_symbols) __defProp(target, Symbol.toStringTag, { value: "Module" });
	return target;
};
var passport_server_exports = /* @__PURE__ */ __exportAll({
	buildViewerHint: () => buildViewerHint,
	checkShareAccessRateLimit: () => checkShareAccessRateLimit,
	consumeShareRateLimit: () => consumeShareRateLimit,
	generateShareToken: () => generateShareToken,
	hashPasscode: () => hashPasscode,
	hashShareToken: () => hashShareToken,
	isSupabaseAdminConfigured: () => isSupabaseAdminConfigured,
	resolvePublicPassportShare: () => resolvePublicPassportShare,
	resolveRateLimiterMode: () => resolveRateLimiterMode,
	shareRowToJsonSnapshot: () => shareRowToJsonSnapshot,
	verifyPasscode: () => verifyPasscode
});
var storeOverrideForTests = null;
function generateShareToken() {
	const token = `lvp_${randomBytes(24).toString("base64url")}`;
	return {
		token,
		tokenHash: hashShareToken(token),
		tokenPrefix: token.slice(0, 12)
	};
}
function hashShareToken(token) {
	return createHash("sha256").update(token.trim()).digest("hex");
}
function hashPasscode(passcode) {
	const salt = randomBytes(16).toString("hex");
	return `scrypt:${salt}:${scryptSync(passcode.normalize("NFKC"), salt, 32).toString("hex")}`;
}
function verifyPasscode(passcode, storedHash) {
	const parts = storedHash.split(":");
	if (parts.length !== 3 || parts[0] !== "scrypt") return false;
	const [, salt, expectedHex] = parts;
	if (!salt || !expectedHex || expectedHex.length !== 64) return false;
	try {
		const actual = scryptSync(passcode.normalize("NFKC"), salt, 32);
		const expected = Buffer.from(expectedHex, "hex");
		if (actual.length !== expected.length) return false;
		return timingSafeEqual(actual, expected);
	} catch {
		return false;
	}
}
function buildViewerHint(request) {
	const fwd = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "";
	const ua = request.headers.get("user-agent")?.trim() ?? "";
	return `${fwd ? createHash("sha256").update(fwd).digest("hex").slice(0, 10) : "direct"}:${ua.replace(/[^\w\s./()-]/g, "").slice(0, 64) || "unknown"}`.slice(0, 120);
}
var SHARE_LIMIT_PER_MIN = 25;
var SHARE_TOKEN_GLOBAL_LIMIT_PER_MIN = 45;
var SHARE_TOKEN_FAIL_LIMIT_PER_MIN = 10;
var REDIS_TIMEOUT_MS = 2500;
var rateStore = /* @__PURE__ */ new Map();
function resolveRateLimiterMode() {
	const redisUrl = process.env["RATE_LIMIT_REDIS_URL"]?.trim().replace(/\/+$/, "") ?? "";
	const redisToken = process.env["RATE_LIMIT_REDIS_TOKEN"]?.trim() ?? "";
	if (redisUrl && !redisToken || !redisUrl && redisToken) return "misconfigured";
	if (redisUrl && redisToken) {
		if (!/^https?:\/\/[^/\s]+/i.test(redisUrl)) return "misconfigured";
		return "redis";
	}
	const explicitMode = process.env["PASSPORT_RATE_LIMIT_MODE"]?.trim().toLowerCase() ?? "";
	if (explicitMode) {
		if (explicitMode === "single_instance") return "single_instance_memory";
		return "unconfigured";
	}
	return "unconfigured";
}
function checkShareAccessRateLimit(bucketKey, now = Date.now(), limit = SHARE_LIMIT_PER_MIN) {
	const cutoff = now - 6e4;
	const hits = (rateStore.get(bucketKey) ?? []).filter((t) => t > cutoff);
	if (hits.length >= limit) {
		rateStore.set(bucketKey, hits);
		return false;
	}
	hits.push(now);
	if (rateStore.size > 4e3) {
		const first = rateStore.keys().next().value;
		if (first) rateStore.delete(first);
	}
	rateStore.set(bucketKey, hits);
	return true;
}
function isBucketOverLimitLocal(bucketKey, now, limit) {
	const cutoff = now - 6e4;
	const hits = (rateStore.get(bucketKey) ?? []).filter((t) => t > cutoff);
	if (hits.length !== (rateStore.get(bucketKey)?.length ?? 0)) rateStore.set(bucketKey, hits);
	return hits.length >= limit;
}
async function executeRedisPipeline(commands) {
	const redisUrl = process.env["RATE_LIMIT_REDIS_URL"]?.trim().replace(/\/+$/, "") ?? "";
	const redisToken = process.env["RATE_LIMIT_REDIS_TOKEN"]?.trim() ?? "";
	if (!redisUrl || !redisToken) return null;
	const controller = new AbortController();
	const timer = setTimeout(() => controller.abort(), REDIS_TIMEOUT_MS);
	try {
		const res = await fetch(`${redisUrl}/pipeline`, {
			method: "POST",
			headers: {
				Authorization: `Bearer ${redisToken}`,
				"Content-Type": "application/json"
			},
			body: JSON.stringify(commands),
			signal: controller.signal
		});
		if (!res.ok) {
			console.warn("Passport share rate limiter rejected request");
			return null;
		}
		const parsed = await res.json();
		if (!Array.isArray(parsed) || parsed.length !== commands.length) {
			console.warn("Passport share rate limiter returned unexpected payload shape");
			return null;
		}
		for (const item of parsed) {
			if (typeof item !== "object" || item === null) {
				console.warn("Passport share rate limiter returned invalid entry");
				return null;
			}
			if ("error" in item && item.error != null) {
				console.warn("Passport share rate limiter reported command error");
				return null;
			}
		}
		return parsed;
	} catch {
		console.warn("Passport share rate limiter unavailable");
		return null;
	} finally {
		clearTimeout(timer);
	}
}
function parseRedisInteger(value, allowNull) {
	if (value === null && allowNull) return 0;
	if (typeof value === "number") return Number.isSafeInteger(value) && value >= 0 ? value : null;
	if (typeof value === "string" && /^\d+$/.test(value)) {
		const n = Number(value);
		return Number.isSafeInteger(n) && n >= 0 ? n : null;
	}
	return null;
}
async function consumeShareRateLimit(bucketKey, now = Date.now(), limit = SHARE_LIMIT_PER_MIN) {
	const mode = resolveRateLimiterMode();
	if (mode === "misconfigured" || mode === "unconfigured") return {
		allowed: false,
		reason: "service_unavailable"
	};
	if (mode === "single_instance_memory") return checkShareAccessRateLimit(bucketKey, now, limit) ? {
		allowed: true,
		mode
	} : {
		allowed: false,
		reason: "rate_limited"
	};
	const key = `lv:pshare:${bucketKey}:${Math.floor(now / 6e4)}`;
	const results = await executeRedisPipeline([["INCR", key], [
		"EXPIRE",
		key,
		120
	]]);
	if (!results) return {
		allowed: false,
		reason: "service_unavailable"
	};
	const count = parseRedisInteger(results[0]?.result, false);
	const expireOk = parseRedisInteger(results[1]?.result, false);
	if (count === null || count < 1 || expireOk === null) {
		console.warn("Passport share rate limiter returned malformed counter");
		return {
			allowed: false,
			reason: "service_unavailable"
		};
	}
	if (count > limit) return {
		allowed: false,
		reason: "rate_limited"
	};
	return {
		allowed: true,
		mode: "redis"
	};
}
async function isBucketOverLimit(bucketKey, now, limit) {
	const mode = resolveRateLimiterMode();
	if (mode === "misconfigured" || mode === "unconfigured") return {
		ok: false,
		reason: "service_unavailable"
	};
	if (mode === "single_instance_memory") return {
		ok: true,
		limited: isBucketOverLimitLocal(bucketKey, now, limit)
	};
	const results = await executeRedisPipeline([["GET", `lv:pshare:${bucketKey}:${Math.floor(now / 6e4)}`]]);
	if (!results) return {
		ok: false,
		reason: "service_unavailable"
	};
	const count = parseRedisInteger(results[0]?.result ?? null, true);
	if (count === null) {
		console.warn("Passport share rate limiter returned malformed failure count");
		return {
			ok: false,
			reason: "service_unavailable"
		};
	}
	return {
		ok: true,
		limited: count >= limit
	};
}
function isSupabaseAdminConfigured() {
	return Boolean(process.env["SUPABASE_URL"]?.trim() && process.env["SUPABASE_SERVICE_ROLE_KEY"]?.trim());
}
function createSupabaseShareStore() {
	if (storeOverrideForTests) return storeOverrideForTests;
	if (!isSupabaseAdminConfigured()) return null;
	return {
		async findByTokenHash(tokenHash) {
			const { supabaseAdmin } = await import("./client.server-CIYFTvhK.mjs");
			const { data, error } = await supabaseAdmin.from("passport_share_links").select("id,owner_id,profile_id,token_hash,token_prefix,label,scope,passcode_hash,snapshot_payload,expires_at,revoked_at,last_accessed_at,access_count,created_at").eq("token_hash", tokenHash).maybeSingle();
			if (error) throw new Error("share_lookup_failed");
			if (!data) return null;
			return {
				id: data.id,
				owner_id: data.owner_id,
				profile_id: data.profile_id,
				token_hash: data.token_hash,
				token_prefix: data.token_prefix,
				label: data.label,
				scope: data.scope,
				passcode_hash: data.passcode_hash,
				snapshot_payload: data.snapshot_payload,
				expires_at: data.expires_at,
				revoked_at: data.revoked_at,
				last_accessed_at: data.last_accessed_at,
				access_count: data.access_count,
				created_at: data.created_at
			};
		},
		async recordAccess(params) {
			const { supabaseAdmin } = await import("./client.server-CIYFTvhK.mjs");
			const { error } = await supabaseAdmin.rpc("record_passport_share_access", {
				_share_link_id: params.shareLinkId,
				_owner_id: params.ownerId,
				_outcome: params.outcome,
				_viewer_hint: params.viewerHint,
				_increment_count: params.incrementCount,
				_accessed_at: params.nowIso
			});
			if (error) throw new Error("share_access_record_failed");
		}
	};
}
async function resolvePublicPassportShare(params) {
	const cleanToken = params.token.trim();
	if (!/^lvp_[A-Za-z0-9_-]{20,80}$/.test(cleanToken)) return {
		ok: false,
		error: "invalid_request"
	};
	const now = params.now ?? Date.now();
	const nowIso = new Date(now).toISOString();
	const tokenHash = hashShareToken(cleanToken);
	const ipDecision = await consumeShareRateLimit(`${params.clientKey}:${tokenHash.slice(0, 12)}`, now, SHARE_LIMIT_PER_MIN);
	if (!ipDecision.allowed) return {
		ok: false,
		error: ipDecision.reason === "service_unavailable" ? "service_unavailable" : "rate_limited"
	};
	const tokenDecision = await consumeShareRateLimit(`tok:${tokenHash.slice(0, 16)}`, now, SHARE_TOKEN_GLOBAL_LIMIT_PER_MIN);
	if (!tokenDecision.allowed) return {
		ok: false,
		error: tokenDecision.reason === "service_unavailable" ? "service_unavailable" : "rate_limited"
	};
	const store = params.store ?? createSupabaseShareStore();
	if (!store) return {
		ok: false,
		error: "service_unavailable"
	};
	let row;
	try {
		row = await store.findByTokenHash(tokenHash);
	} catch {
		console.warn("Passport share lookup unavailable");
		return {
			ok: false,
			error: "service_unavailable"
		};
	}
	if (!row) return {
		ok: false,
		error: "not_found"
	};
	try {
		if (row.revoked_at) {
			await store.recordAccess({
				shareLinkId: row.id,
				ownerId: row.owner_id,
				outcome: "revoked",
				viewerHint: params.viewerHint,
				incrementCount: false,
				nowIso
			});
			return {
				ok: false,
				error: "revoked"
			};
		}
		const expMs = Date.parse(row.expires_at);
		if (!Number.isFinite(expMs) || expMs <= now) {
			await store.recordAccess({
				shareLinkId: row.id,
				ownerId: row.owner_id,
				outcome: "expired",
				viewerHint: params.viewerHint,
				incrementCount: false,
				nowIso
			});
			return {
				ok: false,
				error: "expired"
			};
		}
		if (row.passcode_hash) {
			const failBucket = `fail:${tokenHash.slice(0, 16)}`;
			const failStatus = await isBucketOverLimit(failBucket, now, SHARE_TOKEN_FAIL_LIMIT_PER_MIN);
			if (!failStatus.ok) return {
				ok: false,
				error: "service_unavailable"
			};
			if (failStatus.limited) {
				await store.recordAccess({
					shareLinkId: row.id,
					ownerId: row.owner_id,
					outcome: "rate_limited",
					viewerHint: params.viewerHint,
					incrementCount: false,
					nowIso
				});
				return {
					ok: false,
					error: "rate_limited"
				};
			}
			const provided = params.passcode?.trim() ?? "";
			if (!provided) return {
				ok: false,
				error: "passcode_required"
			};
			if (!verifyPasscode(provided, row.passcode_hash)) {
				const failInc = await consumeShareRateLimit(failBucket, now, SHARE_TOKEN_FAIL_LIMIT_PER_MIN);
				if (!failInc.allowed && failInc.reason === "service_unavailable") return {
					ok: false,
					error: "service_unavailable"
				};
				await store.recordAccess({
					shareLinkId: row.id,
					ownerId: row.owner_id,
					outcome: "denied_passcode",
					viewerHint: params.viewerHint,
					incrementCount: false,
					nowIso
				});
				return {
					ok: false,
					error: "invalid_passcode"
				};
			}
		}
		await store.recordAccess({
			shareLinkId: row.id,
			ownerId: row.owner_id,
			outcome: "granted",
			viewerHint: params.viewerHint,
			incrementCount: true,
			nowIso
		});
	} catch {
		console.warn("Passport share access recording unavailable");
		return {
			ok: false,
			error: "service_unavailable"
		};
	}
	const cleanScope = sanitizeShareScope(row.scope);
	const safeSnapshot = enforcePassportShareScope(row.snapshot_payload, cleanScope);
	return {
		ok: true,
		shareId: row.id,
		label: row.label,
		expiresAt: row.expires_at,
		createdAt: row.created_at,
		scope: cleanScope,
		snapshot: safeSnapshot
	};
}
function shareRowToJsonSnapshot(snapshot) {
	return snapshot;
}
//#endregion
export { passport_server_exports as n, resolvePublicPassportShare as r, buildViewerHint as t };
