import { t as createClient } from "../_libs/supabase__supabase-js.mjs";
import { a as boolean, d as string, l as object, r as _enum } from "../_libs/tanstack__zod-adapter+zod.mjs";
import { n as GoogleGenAI, t as ApiError } from "../_libs/@google/genai.mjs";
import { createCipheriv, createDecipheriv, hkdfSync, randomBytes } from "node:crypto";
//#region node_modules/.nitro/vite/services/ssr/assets/ai.server-D5ibg4gW.js
var modelIdSchema = string().trim().min(2).max(120).regex(/^[a-zA-Z0-9._:/-]+$/, "Invalid model identifier");
var optionalApiKeyInputSchema = string().trim().min(12).max(256).regex(/^[\x21-\x7E]+$/, "Invalid API key format").optional();
var saveAiProviderSettingsSchema = object({
	apiKey: optionalApiKeyInputSchema,
	generationModel: modelIdSchema,
	transcriptionModel: modelIdSchema,
	verifyModelsAgainstProvider: boolean().optional()
});
var testAiProviderSchema = object({
	scope: _enum([
		"all",
		"auth",
		"generation",
		"transcription"
	]).default("all"),
	apiKey: optionalApiKeyInputSchema,
	generationModel: modelIdSchema.optional(),
	transcriptionModel: modelIdSchema.optional()
});
var listModelsInputSchema = object({ apiKey: optionalApiKeyInputSchema });
var ENCRYPTION_PREFIX = "v1";
var HKDF_SALT = Buffer.from("linguavision-ai-provider-settings-v1", "utf8");
var HKDF_INFO = Buffer.from("aes-256-gcm-gemini-api-key", "utf8");
var MIN_ENCRYPTION_SECRET_LEN = 16;
var PROBE_TIMEOUT_MS = 12e3;
var RUNTIME_CACHE_TTL_MS = 3e4;
function deriveAesKey(secret) {
	const clean = secret.trim();
	if (clean.length < MIN_ENCRYPTION_SECRET_LEN) throw new Error("AI_SETTINGS_ENCRYPTION_KEY must be at least 16 characters");
	const derived = hkdfSync("sha256", Buffer.from(clean, "utf8"), HKDF_SALT, HKDF_INFO, 32);
	return Buffer.from(derived);
}
function getEncryptionSecret(override) {
	return (override ?? process.env["AI_SETTINGS_ENCRYPTION_KEY"] ?? "").trim();
}
function isValidEncryptionSecret(secret) {
	return secret.trim().length >= MIN_ENCRYPTION_SECRET_LEN;
}
function encryptApiKey(plaintext, encryptionSecret) {
	const trimmed = plaintext.trim();
	if (!trimmed) throw new Error("Cannot encrypt an empty API key");
	const key = deriveAesKey(encryptionSecret);
	const iv = randomBytes(12);
	const cipher = createCipheriv("aes-256-gcm", key, iv);
	const encrypted = Buffer.concat([cipher.update(trimmed, "utf8"), cipher.final()]);
	const tag = cipher.getAuthTag();
	return `${ENCRYPTION_PREFIX}:${iv.toString("base64url")}:${tag.toString("base64url")}:${encrypted.toString("base64url")}`;
}
function decryptApiKey(payload, encryptionSecret) {
	const parts = payload.split(":");
	if (parts.length !== 4 || parts[0] !== ENCRYPTION_PREFIX) throw new Error("Invalid encrypted credential envelope");
	const iv = Buffer.from(parts[1], "base64url");
	const tag = Buffer.from(parts[2], "base64url");
	const ciphertext = Buffer.from(parts[3], "base64url");
	if (iv.length !== 12 || tag.length !== 16 || ciphertext.length === 0) throw new Error("Corrupted encrypted credential envelope");
	const key = deriveAesKey(encryptionSecret);
	const decipher = createDecipheriv("aes-256-gcm", key, iv);
	decipher.setAuthTag(tag);
	return Buffer.concat([decipher.update(ciphertext), decipher.final()]).toString("utf8").trim();
}
function maskApiKey(apiKey) {
	const trimmed = apiKey.trim();
	if (!trimmed) return "";
	if (trimmed.length >= 12) return `${trimmed.slice(0, 4)}••••${trimmed.slice(-4)}`;
	return "••••••••";
}
function redactSensitiveText(raw, knownSecrets = []) {
	let out = raw;
	for (const secret of knownSecrets) {
		const trimmed = secret.trim();
		if (trimmed.length >= 6) out = out.split(trimmed).join("[REDACTED]");
	}
	out = out.replace(/AIza[0-9A-Za-z_-]{8,}/g, "[REDACTED_KEY]");
	out = out.replace(/Bearer\s+[A-Za-z0-9._-]+/gi, "Bearer [REDACTED]");
	out = out.replace(/([?&]key=)[^&\s]+/gi, "$1[REDACTED]");
	return out.replace(/\s+/g, " ").trim().slice(0, 320);
}
var storeOverrideForTests = null;
var runtimeCache = null;
function invalidateRuntimeGeminiConfigCache() {
	runtimeCache = null;
}
function getSupabasePersistenceMissingConfig(encryptionSecretOverride) {
	const missing = [];
	if (!process.env["SUPABASE_URL"]?.trim()) missing.push("SUPABASE_URL");
	if (!process.env["SUPABASE_SERVICE_ROLE_KEY"]?.trim()) missing.push("SUPABASE_SERVICE_ROLE_KEY");
	if (!isValidEncryptionSecret(getEncryptionSecret(encryptionSecretOverride))) missing.push("AI_SETTINGS_ENCRYPTION_KEY");
	return missing;
}
function parseModelProbe(raw) {
	if (!raw || typeof raw !== "object") return null;
	const obj = raw;
	if (typeof obj["status"] !== "string" || typeof obj["model"] !== "string" || typeof obj["testedAt"] !== "string" || typeof obj["message"] !== "string") return null;
	return {
		status: obj["status"],
		model: obj["model"],
		testedAt: obj["testedAt"],
		message: obj["message"]
	};
}
function createDefaultStoreAdapter(encryptionSecretOverride) {
	if (storeOverrideForTests) return storeOverrideForTests;
	const missing = getSupabasePersistenceMissingConfig(encryptionSecretOverride);
	if (missing.length > 0) return {
		mode: "unconfigured",
		missingConfig: () => missing,
		load: async () => null,
		save: async () => {
			throw new Error(`persistence_unavailable:${missing.join(",")}`);
		}
	};
	return {
		mode: "encrypted_store",
		missingConfig: () => [],
		load: async () => {
			const { supabaseAdmin } = await import("./client.server-CIYFTvhK.mjs");
			const { data, error } = await supabaseAdmin.from("ai_provider_settings").select("*").eq("id", "global").maybeSingle();
			if (error) throw new Error(`db_load_failed:${error.message}`);
			if (!data) return null;
			return {
				encryptedApiKey: data.encrypted_api_key,
				keyHint: data.key_hint,
				keyUpdatedAt: data.key_updated_at,
				generationModel: data.generation_model || "gemini-4-hydrogen",
				transcriptionModel: data.transcription_model || "gemini-3.5-transcribe",
				lastTestStatus: data.last_test_status ?? null,
				lastTestAt: data.last_test_at,
				lastTestMessage: data.last_test_message,
				lastGenerationTest: parseModelProbe(data.last_generation_test),
				lastTranscriptionTest: parseModelProbe(data.last_transcription_test),
				updatedBy: data.updated_by,
				updatedAt: data.updated_at
			};
		},
		save: async (record) => {
			const { supabaseAdmin } = await import("./client.server-CIYFTvhK.mjs");
			const { error } = await supabaseAdmin.from("ai_provider_settings").upsert({
				id: "global",
				provider: "google_gemini",
				encrypted_api_key: record.encryptedApiKey,
				key_hint: record.keyHint,
				key_updated_at: record.keyUpdatedAt,
				generation_model: record.generationModel,
				transcription_model: record.transcriptionModel,
				last_test_status: record.lastTestStatus,
				last_test_at: record.lastTestAt,
				last_test_message: record.lastTestMessage,
				last_generation_test: record.lastGenerationTest,
				last_transcription_test: record.lastTranscriptionTest,
				updated_by: record.updatedBy,
				updated_at: record.updatedAt
			}, { onConflict: "id" });
			if (error) throw new Error(`db_save_failed:${error.message}`);
		}
	};
}
function getPersistenceStatus(deps) {
	const store = deps?.store ?? createDefaultStoreAdapter(deps?.encryptionSecret);
	const missing = store.missingConfig();
	return {
		available: store.mode === "encrypted_store" && missing.length === 0,
		mode: store.mode,
		missingConfig: missing
	};
}
async function resolveRuntimeGeminiConfig(deps) {
	const nowMs = Date.now();
	if (!deps?.store && !deps?.encryptionSecret && runtimeCache && runtimeCache.expiresAt > nowMs) return runtimeCache.config;
	const envKey = process.env["GEMINI_API_KEY"]?.trim() ?? "";
	const envGenModel = process.env["GEMINI_MODEL"]?.trim() || "gemini-4-hydrogen";
	const envTranscribeModel = process.env["GEMINI_TRANSCRIBE_MODEL"]?.trim() || "gemini-3.5-transcribe";
	const store = deps?.store ?? createDefaultStoreAdapter(deps?.encryptionSecret);
	if (store.mode !== "encrypted_store") {
		if (Boolean(deps?.store) || Boolean(process.env["SUPABASE_URL"]?.trim()) || Boolean(process.env["SUPABASE_SERVICE_ROLE_KEY"]?.trim())) {
			runtimeCache = null;
			return {
				ok: false,
				error: "persistence_unavailable",
				message: `AI provider settings persistence is unavailable (${store.missingConfig().join(", ") || "unconfigured"}). Refusing silent fallback to environment credentials.`
			};
		}
		const resolved = {
			ok: true,
			apiKey: envKey,
			generationModel: envGenModel,
			transcriptionModel: envTranscribeModel,
			source: envKey ? "environment_secret" : "none"
		};
		if (!deps?.store && !deps?.encryptionSecret) runtimeCache = {
			expiresAt: nowMs + RUNTIME_CACHE_TTL_MS,
			config: resolved
		};
		return resolved;
	}
	let record;
	try {
		record = await store.load();
	} catch (err) {
		runtimeCache = null;
		console.error("AI provider settings database unavailable during runtime resolution", err instanceof Error ? err.name : "error");
		return {
			ok: false,
			error: "persistence_unavailable",
			message: "AI provider settings database is unavailable; refusing silent fallback to environment credentials."
		};
	}
	const generationModel = record?.generationModel?.trim() || envGenModel;
	const transcriptionModel = record?.transcriptionModel?.trim() || envTranscribeModel;
	let apiKey = envKey;
	let source = envKey ? "environment_secret" : "none";
	if (record?.encryptedApiKey) {
		const encSecret = getEncryptionSecret(deps?.encryptionSecret);
		let decrypted = "";
		try {
			decrypted = decryptApiKey(record.encryptedApiKey, encSecret);
		} catch (err) {
			runtimeCache = null;
			console.error("Failed to decrypt stored AI provider credential", err instanceof Error ? err.name : "error");
			return {
				ok: false,
				error: "configuration_error",
				message: "Stored encrypted AI provider credential could not be decrypted; check AI_SETTINGS_ENCRYPTION_KEY or re-save the key in Settings."
			};
		}
		if (!decrypted) {
			runtimeCache = null;
			return {
				ok: false,
				error: "configuration_error",
				message: "Stored encrypted AI provider credential decrypted to an empty value."
			};
		}
		apiKey = decrypted;
		source = "encrypted_store";
	}
	const resolved = {
		ok: true,
		apiKey,
		generationModel,
		transcriptionModel,
		source
	};
	if (!deps?.store && !deps?.encryptionSecret) runtimeCache = {
		expiresAt: nowMs + RUNTIME_CACHE_TTL_MS,
		config: resolved
	};
	return resolved;
}
async function verifySupabaseBearerUser(token) {
	const supabaseUrl = process.env["SUPABASE_URL"]?.trim().replace(/\/+$/, "").replace(/\/rest\/v1$/i, "").replace(/\/+$/, "");
	const supabaseKey = process.env["SUPABASE_SERVICE_ROLE_KEY"]?.trim() || process.env["SUPABASE_PUBLISHABLE_KEY"]?.trim();
	if (!supabaseUrl || !supabaseKey) return {
		ok: false,
		status: 503,
		error: "auth_unconfigured",
		message: "Server authentication is not configured (SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY/SUPABASE_PUBLISHABLE_KEY are required)."
	};
	try {
		const isNewKey = supabaseKey.startsWith("sb_publishable_") || supabaseKey.startsWith("sb_secret_");
		const { data, error } = await createClient(supabaseUrl, supabaseKey, {
			global: { fetch: (input, init) => {
				const headers = new Headers(typeof Request !== "undefined" && input instanceof Request ? input.headers : void 0);
				if (init?.headers) new Headers(init.headers).forEach((v, k) => headers.set(k, v));
				if (isNewKey && headers.get("Authorization") === `Bearer ${supabaseKey}`) headers.delete("Authorization");
				headers.set("apikey", supabaseKey);
				return fetch(input, {
					...init,
					headers
				});
			} },
			auth: {
				storage: void 0,
				persistSession: false,
				autoRefreshToken: false
			}
		}).auth.getUser(token);
		if (error || !data?.user?.id) return {
			ok: false,
			status: 401,
			error: "unauthorized",
			message: "Invalid or expired session token."
		};
		const u = data.user;
		return {
			ok: true,
			user: {
				id: u.id,
				email: u.email ?? null,
				emailConfirmed: Boolean(u.email_confirmed_at || u.confirmed_at),
				appMetadata: u.app_metadata && typeof u.app_metadata === "object" ? u.app_metadata : {}
			}
		};
	} catch {
		return {
			ok: false,
			status: 401,
			error: "unauthorized",
			message: "Authentication verification failed."
		};
	}
}
async function checkSupabaseAdminTable(userId) {
	if (!process.env["SUPABASE_URL"]?.trim() || !process.env["SUPABASE_SERVICE_ROLE_KEY"]?.trim()) return false;
	try {
		const { supabaseAdmin } = await import("./client.server-CIYFTvhK.mjs");
		const { data, error } = await supabaseAdmin.from("app_admins").select("role").eq("user_id", userId).maybeSingle();
		if (error) return false;
		return data?.role === "admin";
	} catch {
		return false;
	}
}
function parseCsvList(raw) {
	if (!raw) return /* @__PURE__ */ new Set();
	return new Set(raw.split(",").map((s) => s.trim().toLowerCase()).filter(Boolean));
}
async function isVerifiedAdminUser(user, deps) {
	if (user.appMetadata["role"] === "admin" || user.appMetadata["is_admin"] === true) return true;
	if (parseCsvList(process.env["AI_ADMIN_USER_IDS"]).has(user.id.toLowerCase())) return true;
	if (user.emailConfirmed && user.email) {
		if (parseCsvList(process.env["AI_ADMIN_EMAILS"] || process.env["ADMIN_EMAILS"]).has(user.email.toLowerCase())) return true;
	}
	return await (deps?.checkAdminTable ?? checkSupabaseAdminTable)(user.id);
}
async function requireAiAdmin(request, deps) {
	const authHeader = request.headers.get("authorization")?.trim() ?? "";
	if (!authHeader || !authHeader.startsWith("Bearer ")) return {
		ok: false,
		status: 401,
		error: "unauthorized",
		message: "Authentication required."
	};
	const token = authHeader.slice(7).trim();
	if (!token || token.split(".").length !== 3) return {
		ok: false,
		status: 401,
		error: "unauthorized",
		message: "Invalid bearer token."
	};
	const verified = deps?.verifyUser ? await deps.verifyUser(token) : await verifySupabaseBearerUser(token);
	if (!verified.ok) return verified;
	if (!await isVerifiedAdminUser(verified.user, deps)) return {
		ok: false,
		status: 403,
		error: "forbidden",
		message: "Administrator privileges are required to manage AI provider settings."
	};
	return {
		ok: true,
		user: verified.user
	};
}
function defaultCreateGeminiClient(apiKey, apiVersion) {
	return new GoogleGenAI({
		apiKey,
		...apiVersion === "v1beta" ? { apiVersion: "v1beta" } : {},
		httpOptions: { headers: { "User-Agent": "aistudio-build" } }
	});
}
function classifyGeminiDiagnosticsError(err, knownSecrets = []) {
	if (err instanceof Error) {
		if (err.name === "AbortError" || err.name === "TimeoutError" || /timed?\s*out|abort/i.test(err.message)) return {
			status: "timeout",
			message: "The provider request timed out before completing."
		};
	}
	const obj = err && typeof err === "object" ? err : null;
	const httpStatus = err instanceof ApiError ? err.status : typeof obj?.["status"] === "number" ? obj["status"] : typeof obj?.["statusCode"] === "number" ? obj["statusCode"] : typeof obj?.["httpStatus"] === "number" ? obj["httpStatus"] : void 0;
	const code = typeof obj?.["code"] === "string" ? obj["code"] : "";
	const rawMessage = err instanceof Error ? err.message : typeof obj?.["message"] === "string" ? obj["message"] : "";
	const combined = `${code}\n${rawMessage}\n${typeof obj?.["body"] === "string" ? obj["body"] : obj?.["error"] && typeof obj["error"] === "object" ? JSON.stringify(obj["error"]) : ""}`;
	if (httpStatus === 401 || code === "UNAUTHENTICATED" || code === "API_KEY_INVALID" || /API_KEY_INVALID|API key not valid|invalid api key|UNAUTHENTICATED/i.test(combined)) return {
		status: "invalid_credentials",
		message: "The Google Gemini API key was rejected as invalid."
	};
	if (httpStatus === 403 || code === "PERMISSION_DENIED" || /PERMISSION_DENIED|not authorized|forbidden|disabled/i.test(combined)) return {
		status: "permission_denied",
		message: "Permission denied for this API key or requested resource."
	};
	if (httpStatus === 404 || code === "NOT_FOUND" || /NOT_FOUND|model.*not found|is not found for API version|not supported for generateContent|unsupported model/i.test(combined)) return {
		status: "model_not_found",
		message: "The configured model was not found or is not accessible to this API key."
	};
	if (httpStatus === 429 || code === "RESOURCE_EXHAUSTED" || /RESOURCE_EXHAUSTED|rate.?limit|quota/i.test(combined)) return {
		status: "rate_limited",
		message: "Google Gemini rate limit or quota exceeded for this key."
	};
	if (httpStatus === 408 || httpStatus === 504 || code === "DEADLINE_EXCEEDED" || /DEADLINE_EXCEEDED|timed?\s*out/i.test(combined)) return {
		status: "timeout",
		message: "The Google Gemini request timed out."
	};
	const safeSnippet = redactSensitiveText(rawMessage, knownSecrets);
	return {
		status: "provider_unavailable",
		message: safeSnippet ? `Google Gemini provider error: ${safeSnippet}` : "Google Gemini provider is currently unavailable."
	};
}
function normalizeModelId(name) {
	return name.replace(/^models\//, "").trim();
}
function buildMinimalSilentWavBase64() {
	const dataBytes = 3200;
	const buf = Buffer.alloc(3244, 0);
	buf.write("RIFF", 0, "ascii");
	buf.writeUInt32LE(3236, 4);
	buf.write("WAVE", 8, "ascii");
	buf.write("fmt ", 12, "ascii");
	buf.writeUInt32LE(16, 16);
	buf.writeUInt16LE(1, 20);
	buf.writeUInt16LE(1, 22);
	buf.writeUInt32LE(16e3, 24);
	buf.writeUInt32LE(32e3, 28);
	buf.writeUInt16LE(2, 32);
	buf.writeUInt16LE(16, 34);
	buf.write("data", 36, "ascii");
	buf.writeUInt32LE(dataBytes, 40);
	return buf.toString("base64");
}
async function withTimeout(promise, timeoutMs, abortCtrl) {
	let timer;
	try {
		return await Promise.race([promise, new Promise((_, reject) => {
			timer = setTimeout(() => {
				abortCtrl.abort();
				const err = /* @__PURE__ */ new Error("timeout");
				err.name = "TimeoutError";
				reject(err);
			}, timeoutMs);
		})]);
	} finally {
		if (timer !== void 0) clearTimeout(timer);
	}
}
async function collectModelsFromPager(pagerOrList) {
	const out = [];
	if (Symbol.asyncIterator in pagerOrList) {
		for await (const m of pagerOrList) {
			out.push(m);
			if (out.length >= 250) break;
		}
		return out;
	}
	if (Array.isArray(pagerOrList.page)) return pagerOrList.page;
	return out;
}
async function listAccessibleGeminiModels(apiKey, deps) {
	const testedAt = (deps?.now?.() ?? /* @__PURE__ */ new Date()).toISOString();
	const cleanKey = apiKey.trim();
	if (!cleanKey) return {
		ok: false,
		status: "missing_credentials",
		testedAt,
		message: "No Gemini API key is configured.",
		models: []
	};
	const factory = deps?.createGeminiClient ?? defaultCreateGeminiClient;
	const merged = /* @__PURE__ */ new Map();
	let anySucceeded = false;
	let lastError = null;
	for (const apiVersion of ["v1", "v1beta"]) {
		const abortCtrl = new AbortController();
		try {
			const models = await collectModelsFromPager(await withTimeout(factory(cleanKey, apiVersion).models.list({ config: { pageSize: 100 } }), PROBE_TIMEOUT_MS, abortCtrl));
			anySucceeded = true;
			for (const m of models) {
				const id = normalizeModelId(m.name ?? "");
				if (!id) continue;
				const actions = Array.isArray(m.supportedActions) ? m.supportedActions.filter((a) => typeof a === "string") : [];
				const existing = merged.get(id);
				const combinedActions = Array.from(/* @__PURE__ */ new Set([...existing?.supportedActions ?? [], ...actions]));
				const combinedVersions = Array.from(/* @__PURE__ */ new Set([...existing?.apiVersions ?? [], apiVersion]));
				const lowerId = id.toLowerCase();
				const isNonTextUtility = lowerId.includes("embedding") || lowerId.includes("-tts") || lowerId.includes("imagen") || lowerId.includes("-image") || lowerId.includes("lyria");
				const hasGenAction = combinedActions.includes("generateContent") || combinedActions.includes("streamGenerateContent") || combinedActions.includes("createInteraction") || combinedActions.includes("bidiGenerateContent");
				const supportsGeneration = !isNonTextUtility && (hasGenAction || combinedActions.length === 0 && lowerId.includes("gemini"));
				const supportsTranscription = lowerId.includes("transcribe") || combinedVersions.includes("v1beta") && !isNonTextUtility && (lowerId.includes("gemini-3") || lowerId.includes("gemini-4") || lowerId.includes("gemini-2.5")) && (hasGenAction || combinedActions.length === 0);
				merged.set(id, {
					id,
					displayName: (m.displayName || existing?.displayName || id).trim(),
					description: (m.description || existing?.description || "").trim(),
					supportedActions: combinedActions,
					apiVersions: combinedVersions,
					supportsGeneration,
					supportsTranscription
				});
			}
		} catch (err) {
			lastError = err;
		}
	}
	if (!anySucceeded) {
		const classified = classifyGeminiDiagnosticsError(lastError, [cleanKey]);
		return {
			ok: false,
			status: classified.status,
			testedAt,
			message: classified.message,
			models: []
		};
	}
	return {
		ok: true,
		testedAt,
		models: Array.from(merged.values()).sort((a, b) => a.id.localeCompare(b.id))
	};
}
async function probeGeminiAuth(apiKey, deps) {
	const testedAt = (deps?.now?.() ?? /* @__PURE__ */ new Date()).toISOString();
	const cleanKey = apiKey.trim();
	if (!cleanKey) return {
		status: "missing_credentials",
		testedAt,
		message: "No Gemini API key is configured."
	};
	const factory = deps?.createGeminiClient ?? defaultCreateGeminiClient;
	const abortCtrl = new AbortController();
	try {
		await collectModelsFromPager(await withTimeout(factory(cleanKey, "v1beta").models.list({ config: { pageSize: 5 } }), PROBE_TIMEOUT_MS, abortCtrl));
		return {
			status: "connected",
			testedAt,
			message: "API key authenticated with Google Gemini."
		};
	} catch (err) {
		const classified = classifyGeminiDiagnosticsError(err, [cleanKey]);
		return {
			status: classified.status,
			testedAt,
			message: classified.message
		};
	}
}
async function probeGenerationModel(apiKey, model, deps) {
	const testedAt = (deps?.now?.() ?? /* @__PURE__ */ new Date()).toISOString();
	const cleanKey = apiKey.trim();
	const cleanModel = normalizeModelId(model);
	if (!cleanKey) return {
		status: "missing_credentials",
		model: cleanModel,
		testedAt,
		message: "No Gemini API key is configured."
	};
	const factory = deps?.createGeminiClient ?? defaultCreateGeminiClient;
	const abortCtrl = new AbortController();
	try {
		await withTimeout(factory(cleanKey, "v1").models.generateContent({
			model: cleanModel,
			contents: "Reply with OK.",
			config: { abortSignal: abortCtrl.signal }
		}), PROBE_TIMEOUT_MS, abortCtrl);
		return {
			status: "connected",
			model: cleanModel,
			testedAt,
			message: `Generation model "${cleanModel}" responded to a live request.`
		};
	} catch (err) {
		const classified = classifyGeminiDiagnosticsError(err, [cleanKey]);
		return {
			status: classified.status,
			model: cleanModel,
			testedAt,
			message: classified.message
		};
	}
}
async function probeTranscriptionModel(apiKey, model, deps) {
	const testedAt = (deps?.now?.() ?? /* @__PURE__ */ new Date()).toISOString();
	const cleanKey = apiKey.trim();
	const cleanModel = normalizeModelId(model);
	if (!cleanKey) return {
		status: "missing_credentials",
		model: cleanModel,
		testedAt,
		message: "No Gemini API key is configured."
	};
	const factory = deps?.createGeminiClient ?? defaultCreateGeminiClient;
	const abortCtrl = new AbortController();
	try {
		const audioClient = factory(cleanKey, "v1beta");
		const silentWav = buildMinimalSilentWavBase64();
		await withTimeout(audioClient.interactions.create({
			model: cleanModel,
			store: false,
			input: [{
				type: "audio",
				data: silentWav,
				mime_type: "audio/wav"
			}, {
				type: "text",
				text: "Transcribe verbatim. Return empty string if silent."
			}]
		}, { signal: abortCtrl.signal }), PROBE_TIMEOUT_MS, abortCtrl);
		return {
			status: "connected",
			model: cleanModel,
			testedAt,
			message: `Transcription model "${cleanModel}" accepted a live v1beta audio probe.`
		};
	} catch (err) {
		const classified = classifyGeminiDiagnosticsError(err, [cleanKey]);
		return {
			status: classified.status,
			model: cleanModel,
			testedAt,
			message: classified.message
		};
	}
}
async function getAdminAiProviderSettingsView(deps) {
	const persistence = getPersistenceStatus(deps);
	const store = deps?.store ?? createDefaultStoreAdapter(deps?.encryptionSecret);
	let record = null;
	if (store.mode === "encrypted_store") try {
		record = await store.load();
	} catch {
		throw new Error("persistence_unavailable:AI provider settings database is unavailable.");
	}
	const envKey = process.env["GEMINI_API_KEY"]?.trim() ?? "";
	const hasStoredKey = Boolean(record?.encryptedApiKey);
	const hasEnvKey = Boolean(envKey);
	let credentialSource = "none";
	let maskedKey = null;
	if (hasStoredKey) {
		credentialSource = "encrypted_store";
		maskedKey = record?.keyHint || "••••••••";
	} else if (hasEnvKey) {
		credentialSource = "environment_secret";
		maskedKey = maskApiKey(envKey);
	}
	const generationModel = record?.generationModel?.trim() || process.env["GEMINI_MODEL"]?.trim() || "gemini-4-hydrogen";
	const transcriptionModel = record?.transcriptionModel?.trim() || process.env["GEMINI_TRANSCRIBE_MODEL"]?.trim() || "gemini-3.5-transcribe";
	return {
		provider: "google_gemini",
		scope: "global",
		hasStoredKey,
		hasEnvKey,
		credentialSource,
		maskedKey,
		keyUpdatedAt: record?.keyUpdatedAt ?? null,
		generationModel,
		transcriptionModel,
		persistence,
		lastTest: {
			status: record?.lastTestStatus ?? null,
			testedAt: record?.lastTestAt ?? null,
			message: record?.lastTestMessage ?? null,
			generation: record?.lastGenerationTest ?? null,
			transcription: record?.lastTranscriptionTest ?? null
		}
	};
}
async function resolveAdminCandidateApiKey(suppliedApiKey, deps) {
	const trimmed = suppliedApiKey?.trim();
	if (trimmed) return {
		ok: true,
		apiKey: trimmed,
		fromStoredOrEnv: false
	};
	const runtime = await resolveRuntimeGeminiConfig(deps);
	if (!runtime.ok) return runtime;
	return {
		ok: true,
		apiKey: runtime.apiKey,
		fromStoredOrEnv: true
	};
}
async function saveAdminAiProviderSettings(input, adminUserId, deps) {
	const persistence = getPersistenceStatus(deps);
	const store = deps?.store ?? createDefaultStoreAdapter(deps?.encryptionSecret);
	if (!persistence.available || store.mode !== "encrypted_store") return {
		ok: false,
		status: 503,
		error: "persistence_unavailable",
		message: `Secure server-side persistence is not configured. Missing required server configuration: ${persistence.missingConfig.join(", ")}. Plaintext database or browser storage is disabled.`
	};
	let existing;
	try {
		existing = await store.load();
	} catch {
		return {
			ok: false,
			status: 503,
			error: "persistence_unavailable",
			message: "AI provider settings database is unavailable."
		};
	}
	const encSecret = getEncryptionSecret(deps?.encryptionSecret);
	const nowIso = (deps?.now?.() ?? /* @__PURE__ */ new Date()).toISOString();
	const incomingKey = input.apiKey?.trim();
	let effectiveKeyForValidation = incomingKey ?? "";
	if (!effectiveKeyForValidation && existing?.encryptedApiKey) {
		try {
			effectiveKeyForValidation = decryptApiKey(existing.encryptedApiKey, encSecret);
		} catch {
			return {
				ok: false,
				status: 503,
				error: "configuration_error",
				message: "Stored encrypted API key could not be decrypted. Enter a new API key to replace it or verify AI_SETTINGS_ENCRYPTION_KEY."
			};
		}
		if (!effectiveKeyForValidation) return {
			ok: false,
			status: 503,
			error: "configuration_error",
			message: "Stored encrypted API key decrypted to an empty value."
		};
	}
	if (!effectiveKeyForValidation && !existing?.encryptedApiKey) effectiveKeyForValidation = process.env["GEMINI_API_KEY"]?.trim() ?? "";
	const genModel = normalizeModelId(input.generationModel);
	const transModel = normalizeModelId(input.transcriptionModel);
	const modelsChanged = genModel !== (existing?.generationModel ?? "gemini-4-hydrogen") || transModel !== (existing?.transcriptionModel ?? "gemini-3.5-transcribe");
	if (effectiveKeyForValidation && (input.verifyModelsAgainstProvider || modelsChanged)) {
		const listed = await listAccessibleGeminiModels(effectiveKeyForValidation, deps);
		if (!listed.ok) return {
			ok: false,
			status: listed.status === "invalid_credentials" || listed.status === "permission_denied" ? 422 : 503,
			error: listed.status,
			diagnosticStatus: listed.status,
			message: listed.message
		};
		const availableIds = new Set(listed.models.map((m) => m.id));
		if (!availableIds.has(genModel)) {
			const genProbe = await probeGenerationModel(effectiveKeyForValidation, genModel, deps);
			if (genProbe.status !== "connected") return {
				ok: false,
				status: 422,
				error: genProbe.status,
				diagnosticStatus: genProbe.status,
				message: `Generation model "${genModel}" is not accessible to this API key (${genProbe.message}).`
			};
		}
		if (!availableIds.has(transModel)) {
			const transProbe = await probeTranscriptionModel(effectiveKeyForValidation, transModel, deps);
			if (transProbe.status !== "connected") return {
				ok: false,
				status: 422,
				error: transProbe.status,
				diagnosticStatus: transProbe.status,
				message: `Transcription model "${transModel}" is not accessible to this API key (${transProbe.message}).`
			};
		}
	}
	let encryptedApiKey = existing?.encryptedApiKey ?? null;
	let keyHint = existing?.keyHint ?? null;
	let keyUpdatedAt = existing?.keyUpdatedAt ?? null;
	let resetTests = false;
	if (incomingKey) {
		encryptedApiKey = encryptApiKey(incomingKey, encSecret);
		keyHint = maskApiKey(incomingKey);
		keyUpdatedAt = nowIso;
		resetTests = true;
	}
	const nextRecord = {
		encryptedApiKey,
		keyHint,
		keyUpdatedAt,
		generationModel: genModel,
		transcriptionModel: transModel,
		lastTestStatus: resetTests ? null : existing?.lastTestStatus ?? null,
		lastTestAt: resetTests ? null : existing?.lastTestAt ?? null,
		lastTestMessage: resetTests ? null : existing?.lastTestMessage ?? null,
		lastGenerationTest: resetTests ? null : existing?.lastGenerationTest ?? null,
		lastTranscriptionTest: resetTests ? null : existing?.lastTranscriptionTest ?? null,
		updatedBy: adminUserId,
		updatedAt: nowIso
	};
	try {
		await store.save(nextRecord);
	} catch {
		return {
			ok: false,
			status: 503,
			error: "persistence_unavailable",
			message: "Failed to persist AI provider settings to the database."
		};
	}
	invalidateRuntimeGeminiConfigCache();
	return {
		ok: true,
		settings: await getAdminAiProviderSettingsView(deps)
	};
}
async function clearAdminAiProviderKey(adminUserId, deps) {
	const persistence = getPersistenceStatus(deps);
	const store = deps?.store ?? createDefaultStoreAdapter(deps?.encryptionSecret);
	if (!persistence.available || store.mode !== "encrypted_store") return {
		ok: false,
		status: 503,
		error: "persistence_unavailable",
		message: `Secure server-side persistence is not configured. Missing: ${persistence.missingConfig.join(", ")}.`
	};
	let existing;
	try {
		existing = await store.load();
		const nowIso = (deps?.now?.() ?? /* @__PURE__ */ new Date()).toISOString();
		await store.save({
			encryptedApiKey: null,
			keyHint: null,
			keyUpdatedAt: nowIso,
			generationModel: existing?.generationModel ?? "gemini-4-hydrogen",
			transcriptionModel: existing?.transcriptionModel ?? "gemini-3.5-transcribe",
			lastTestStatus: null,
			lastTestAt: null,
			lastTestMessage: null,
			lastGenerationTest: null,
			lastTranscriptionTest: null,
			updatedBy: adminUserId,
			updatedAt: nowIso
		});
	} catch {
		return {
			ok: false,
			status: 503,
			error: "persistence_unavailable",
			message: "AI provider settings database is unavailable."
		};
	}
	invalidateRuntimeGeminiConfigCache();
	return {
		ok: true,
		settings: await getAdminAiProviderSettingsView(deps)
	};
}
async function runAdminGeminiConnectionTest(input, adminUserId, deps) {
	const testedAt = (deps?.now?.() ?? /* @__PURE__ */ new Date()).toISOString();
	const candidate = await resolveAdminCandidateApiKey(input.apiKey, deps);
	let currentView;
	try {
		currentView = await getAdminAiProviderSettingsView(deps);
	} catch {
		currentView = {
			provider: "google_gemini",
			scope: "global",
			hasStoredKey: false,
			hasEnvKey: Boolean(process.env["GEMINI_API_KEY"]?.trim()),
			credentialSource: "none",
			maskedKey: null,
			keyUpdatedAt: null,
			generationModel: normalizeModelId(input.generationModel ?? "gemini-4-hydrogen"),
			transcriptionModel: normalizeModelId(input.transcriptionModel ?? "gemini-3.5-transcribe"),
			persistence: {
				available: false,
				mode: "unconfigured",
				missingConfig: ["DATABASE_UNAVAILABLE"]
			},
			lastTest: {
				status: null,
				testedAt: null,
				message: null,
				generation: null,
				transcription: null
			}
		};
	}
	if (!candidate.ok) {
		const auth = {
			status: "provider_unavailable",
			testedAt,
			message: candidate.message
		};
		return {
			test: {
				ok: false,
				overallStatus: "provider_unavailable",
				testedAt,
				message: candidate.message,
				auth
			},
			settings: currentView
		};
	}
	const { apiKey, fromStoredOrEnv } = candidate;
	const genModel = normalizeModelId(input.generationModel ?? currentView.generationModel);
	const transModel = normalizeModelId(input.transcriptionModel ?? currentView.transcriptionModel);
	if (!apiKey) {
		const auth = {
			status: "missing_credentials",
			testedAt,
			message: "No Gemini API key is configured."
		};
		const test = {
			ok: false,
			overallStatus: "missing_credentials",
			testedAt,
			message: auth.message,
			auth
		};
		await persistTestOutcomeIfStored(test, adminUserId, deps, fromStoredOrEnv);
		return {
			test,
			settings: await getAdminAiProviderSettingsView(deps)
		};
	}
	const auth = await probeGeminiAuth(apiKey, deps);
	let generation;
	let transcription;
	if (input.scope === "generation") generation = await probeGenerationModel(apiKey, genModel, deps);
	else if (input.scope === "transcription") transcription = await probeTranscriptionModel(apiKey, transModel, deps);
	else if (input.scope === "all") {
		if (auth.status === "connected") {
			generation = await probeGenerationModel(apiKey, genModel, deps);
			transcription = await probeTranscriptionModel(apiKey, transModel, deps);
		}
	}
	let overallStatus = auth.status;
	let message = auth.message;
	if (input.scope === "generation" && generation) {
		overallStatus = generation.status;
		message = generation.message;
	} else if (input.scope === "transcription" && transcription) {
		overallStatus = transcription.status;
		message = transcription.message;
	} else if (input.scope === "all") if (auth.status !== "connected") {
		overallStatus = auth.status;
		message = auth.message;
	} else if (generation && generation.status !== "connected") {
		overallStatus = generation.status;
		message = generation.message;
	} else if (transcription && transcription.status !== "connected") {
		overallStatus = transcription.status;
		message = transcription.message;
	} else {
		overallStatus = "connected";
		message = `Connected: API key, generation (${genModel}), and transcription (${transModel}) verified.`;
	}
	const test = {
		ok: overallStatus === "connected",
		overallStatus,
		testedAt,
		message,
		auth,
		...generation ? { generation } : {},
		...transcription ? { transcription } : {}
	};
	await persistTestOutcomeIfStored(test, adminUserId, deps, fromStoredOrEnv);
	return {
		test,
		settings: await getAdminAiProviderSettingsView(deps)
	};
}
async function persistTestOutcomeIfStored(test, adminUserId, deps, fromStoredOrEnv) {
	if (!fromStoredOrEnv) return;
	const store = deps?.store ?? createDefaultStoreAdapter(deps?.encryptionSecret);
	if (store.mode !== "encrypted_store") return;
	try {
		const existing = await store.load();
		await store.save({
			encryptedApiKey: existing?.encryptedApiKey ?? null,
			keyHint: existing?.keyHint ?? null,
			keyUpdatedAt: existing?.keyUpdatedAt ?? null,
			generationModel: existing?.generationModel ?? "gemini-4-hydrogen",
			transcriptionModel: existing?.transcriptionModel ?? "gemini-3.5-transcribe",
			lastTestStatus: test.overallStatus,
			lastTestAt: test.testedAt,
			lastTestMessage: test.message.slice(0, 480),
			lastGenerationTest: test.generation ?? existing?.lastGenerationTest ?? null,
			lastTranscriptionTest: test.transcription ?? existing?.lastTranscriptionTest ?? null,
			updatedBy: adminUserId,
			updatedAt: test.testedAt
		});
	} catch {}
}
var GEORGIAN_HEBREW_TRANSLIT_RULES = `STRICT GEORGIAN PHONETIC TRANSLITERATION RULES FOR HEBREW:
Whenever you write Hebrew pronunciation or transliteration for a Georgian learner, use ONLY the Georgian alphabet (მხედრული) and NEVER Latin letters.
Follow these exact consonant mappings without exception:
- פ and פּ = ფ (e.g. פתח -> ფათახ, ספר -> სეფერ)
- ט = ტ (e.g. טוֹבָה -> ტოვა)
- ק = კ (e.g. קַיִץ -> კაიც)
- ח = ხ (e.g. חַם -> ხამ)
- ע = ყ (or silent vowel / ყ as appropriate, e.g. עִבְרִית -> ივრით / ყივრით)
- כ = ხ
- כּ = ქ
- ת = თ
- ה = ჰ
- ב = ვ
- בּ = ბ
Reference examples: "שְׁאֵלָה טוֹבָה — შეელა ტოვა", "קַיִץ — კაიც", "חַם — ხამ", "עִבְרִית — ივრით / ყივრით".`;
var GeminiAdapterError = class extends Error {
	code;
	httpStatus;
	constructor(code, message, httpStatus) {
		super(message);
		this.name = "GeminiAdapterError";
		this.code = code;
		this.httpStatus = httpStatus;
	}
};
var cachedStandardClient = null;
var cachedAudioClient = null;
var testClientOverride = null;
function getGeminiApiKey() {
	return process.env["GEMINI_API_KEY"]?.trim() ?? "";
}
function getGeminiModel() {
	return process.env["GEMINI_MODEL"]?.trim() || "gemini-4-hydrogen";
}
function getGeminiTranscribeModel() {
	return process.env["GEMINI_TRANSCRIBE_MODEL"]?.trim() || "gemini-3.5-transcribe";
}
function getClient(kind = "standard", override, resolvedApiKey) {
	if (override) return override;
	if (testClientOverride) return testClientOverride(kind);
	const apiKey = (resolvedApiKey ?? getGeminiApiKey()).trim();
	if (!apiKey) throw new GeminiAdapterError("unconfigured", "GEMINI_API_KEY is not configured");
	if (kind === "audio") {
		if (cachedAudioClient?.key === apiKey) return cachedAudioClient.client;
		const client = new GoogleGenAI({
			apiKey,
			apiVersion: "v1beta",
			httpOptions: { headers: { "User-Agent": "aistudio-build" } }
		});
		cachedAudioClient = {
			key: apiKey,
			client
		};
		return client;
	}
	if (cachedStandardClient?.key === apiKey) return cachedStandardClient.client;
	const client = new GoogleGenAI({
		apiKey,
		httpOptions: { headers: { "User-Agent": "aistudio-build" } }
	});
	cachedStandardClient = {
		key: apiKey,
		client
	};
	return client;
}
async function resolveRuntimeConfigOrThrow() {
	const runtime = await resolveRuntimeGeminiConfig();
	if (!runtime.ok) throw new GeminiAdapterError("unconfigured", runtime.message);
	return runtime;
}
function classifyAiError(e) {
	if (e instanceof GeminiAdapterError) return e.code;
	if (e instanceof Error) {
		if (e.name === "AbortError" || e.message === "cancelled") return "cancelled";
		if (e.name === "TimeoutError" || e.name === "RequestTimeoutError" || e.message === "timeout") return "timeout";
	}
	const obj = e && typeof e === "object" ? e : null;
	const status = e instanceof ApiError ? e.status : typeof obj?.["status"] === "number" ? obj["status"] : typeof obj?.["statusCode"] === "number" ? obj["statusCode"] : typeof obj?.["httpStatus"] === "number" ? obj["httpStatus"] : void 0;
	const code = typeof obj?.["code"] === "string" ? obj["code"] : "";
	const combined = `${e instanceof Error ? e.message : typeof obj?.["message"] === "string" ? obj["message"] : ""}\n${typeof obj?.["body"] === "string" ? obj["body"] : obj?.["error"] && typeof obj["error"] === "object" ? JSON.stringify(obj["error"]) : ""}`;
	if (code === "unconfigured" || code === "missing_credentials" || code === "UNAUTHENTICATED" || code === "PERMISSION_DENIED" || code === "API_KEY_INVALID" || status === 401 || status === 403 || /API_KEY_INVALID|API key not valid|PERMISSION_DENIED|UNAUTHENTICATED/i.test(combined)) {
		console.error("Gemini authentication/configuration failure", status ?? code);
		return "unconfigured";
	}
	if (status === 429 || code === "rate_limited" || code === "RESOURCE_EXHAUSTED" || /RESOURCE_EXHAUSTED|rate.?limit/i.test(combined)) {
		console.error("Gemini rate limit/quota reached", status ?? code);
		return "rate_limited";
	}
	if (status === 402 || code === "payment_required") return "credits";
	if (status === 408 || status === 504 || code === "DEADLINE_EXCEEDED" || /DEADLINE_EXCEEDED|timed?\s*out/i.test(combined)) return "timeout";
	if (status === 499 || /aborted|cancelled/i.test(code)) return "cancelled";
	console.error("Gemini API error", status ?? code ?? (e instanceof Error ? e.name : "unknown"));
	return "unavailable";
}
function isTransientRetryable(code, e) {
	if (code !== "unavailable") return false;
	if (e instanceof ApiError && e.status >= 400 && e.status < 500) return false;
	const status = e && typeof e === "object" && typeof e.status === "number" ? e.status : void 0;
	if (status !== void 0 && status >= 400 && status < 500) return false;
	return true;
}
async function sleepWithAbort(ms, signal) {
	if (signal?.aborted) throw new GeminiAdapterError("cancelled", "cancelled");
	await new Promise((resolve, reject) => {
		const timer = setTimeout(() => {
			signal?.removeEventListener("abort", onAbort);
			resolve();
		}, ms);
		const onAbort = () => {
			clearTimeout(timer);
			reject(new GeminiAdapterError("cancelled", "cancelled"));
		};
		signal?.addEventListener("abort", onAbort, { once: true });
	});
}
function parseDataImageUrl(url) {
	const m = /^data:(image\/[a-zA-Z0-9.+-]+);base64,([A-Za-z0-9+/=\s]+)$/.exec(url.trim());
	if (!m) return null;
	return {
		mimeType: m[1],
		data: m[2].replace(/\s+/g, "")
	};
}
function extractTextFromInteraction(interaction) {
	if (Array.isArray(interaction.steps) && interaction.steps.length > 0) {
		let combined = "";
		for (const step of interaction.steps) if (step?.type === "model_output" && Array.isArray(step.content)) {
			for (const item of step.content) if (item?.type === "text" && typeof item.text === "string") combined += item.text;
		}
		if (combined) return combined;
	}
	return typeof interaction.output_text === "string" ? interaction.output_text : "";
}
function buildRequestOptions(opts) {
	const reqOpts = {};
	if (opts?.signal) reqOpts["signal"] = opts.signal;
	if (opts?.timeoutMs) reqOpts["timeout_ms"] = opts.timeoutMs;
	return Object.keys(reqOpts).length > 0 ? reqOpts : void 0;
}
function partsToInteractionContent(content) {
	if (typeof content === "string") return [{
		type: "text",
		text: content
	}];
	const out = [];
	for (const part of content) if (part.type === "text") out.push({
		type: "text",
		text: part.text
	});
	else if (part.type === "image_url") {
		const parsed = parseDataImageUrl(part.image_url.url);
		if (parsed) out.push({
			type: "image",
			data: parsed.data,
			mime_type: parsed.mimeType
		});
	}
	return out;
}
function partsToModelContentParts(content) {
	if (typeof content === "string") return [{ text: content }];
	const out = [];
	for (const part of content) if (part.type === "text") out.push({ text: part.text });
	else if (part.type === "image_url") {
		const parsed = parseDataImageUrl(part.image_url.url);
		if (parsed) out.push({ inlineData: {
			mimeType: parsed.mimeType,
			data: parsed.data
		} });
	}
	return out;
}
/**
* Plain-text or multimodal generation using the official Google GenAI SDK.
* Uses Gemini Interactions API for text/chat and models.generateContent for schema-less
* JSON-object mode (where Interactions API requires an explicit response_format schema).
*/
async function runGemini(messages, json = false, opts) {
	try {
		const runtime = opts?.client ? null : await resolveRuntimeConfigOrThrow();
		const client = getClient("standard", opts?.client, runtime?.apiKey);
		const model = runtime?.generationModel || getGeminiModel();
		const systemParts = [];
		const turns = [];
		for (const msg of messages) if (msg.role === "system") {
			if (typeof msg.content === "string" && msg.content.trim()) systemParts.push(msg.content.trim());
		} else turns.push(msg);
		const systemInstruction = systemParts.join("\n\n") || void 0;
		if (json) {
			const contents = turns.map((m) => ({
				role: m.role === "assistant" ? "model" : "user",
				parts: partsToModelContentParts(m.content)
			}));
			return {
				text: (await client.models.generateContent({
					model,
					contents,
					config: {
						...systemInstruction ? { systemInstruction } : {},
						responseMimeType: "application/json",
						...opts?.signal ? { abortSignal: opts.signal } : {}
					}
				})).text ?? "",
				error: null
			};
		}
		const input = turns.length === 1 && turns[0].role === "user" ? typeof turns[0].content === "string" ? turns[0].content : partsToInteractionContent(turns[0].content) : turns.map((m) => ({
			type: m.role === "assistant" ? "model_output" : "user_input",
			content: partsToInteractionContent(m.content)
		}));
		return {
			text: extractTextFromInteraction(await client.interactions.create({
				model,
				...systemInstruction ? { system_instruction: systemInstruction } : {},
				input,
				store: false
			}, buildRequestOptions(opts))),
			error: null
		};
	} catch (e) {
		return {
			text: "",
			error: classifyAiError(e)
		};
	}
}
/** Direct plain-text response helper via Gemini Interactions API. */
async function runText(instructions, input, opts) {
	const maxAttempts = 2;
	for (let attempt = 1; attempt <= maxAttempts; attempt++) try {
		const runtime = opts?.client ? null : await resolveRuntimeConfigOrThrow();
		return {
			text: extractTextFromInteraction(await getClient("standard", opts?.client, runtime?.apiKey).interactions.create({
				model: runtime?.generationModel || getGeminiModel(),
				system_instruction: instructions,
				input,
				store: false
			}, buildRequestOptions(opts))),
			error: null
		};
	} catch (e) {
		const code = classifyAiError(e);
		if (attempt < maxAttempts && isTransientRetryable(code, e) && !opts?.signal?.aborted) try {
			await sleepWithAbort(250 * attempt, opts?.signal);
			continue;
		} catch (abortErr) {
			return {
				text: "",
				error: classifyAiError(abortErr)
			};
		}
		return {
			text: "",
			error: code
		};
	}
	return {
		text: "",
		error: "unavailable"
	};
}
/**
* Structured JSON answer via Gemini Interactions API (`response_format` JSON Schema).
* Never fabricates responses when GEMINI_API_KEY is missing or the API errors.
*/
async function runStructured(_name, schema, instructions, input, opts) {
	const maxAttempts = 2;
	for (let attempt = 1; attempt <= maxAttempts; attempt++) try {
		const runtime = opts?.client ? null : await resolveRuntimeConfigOrThrow();
		const data = parseJson(extractTextFromInteraction(await getClient("standard", opts?.client, runtime?.apiKey).interactions.create({
			model: runtime?.generationModel || getGeminiModel(),
			system_instruction: instructions,
			input,
			response_format: schema,
			store: false
		}, buildRequestOptions(opts))));
		return data ? {
			data,
			error: null
		} : {
			data: null,
			error: "unavailable"
		};
	} catch (e) {
		const code = classifyAiError(e);
		if (attempt < maxAttempts && isTransientRetryable(code, e) && !opts?.signal?.aborted) try {
			await sleepWithAbort(250 * attempt, opts?.signal);
			continue;
		} catch (abortErr) {
			return {
				data: null,
				error: classifyAiError(abortErr)
			};
		}
		return {
			data: null,
			error: code
		};
	}
	return {
		data: null,
		error: "unavailable"
	};
}
/**
* Genuine incremental Gemini Interactions API stream (`stream: true`),
* yielding raw text deltas directly as Google's SSE stream emits them.
*/
async function* streamStructuredDeltas(_name, schema, instructions, input, opts) {
	const runtime = opts?.client ? null : await resolveRuntimeConfigOrThrow();
	const stream = await getClient("standard", opts?.client, runtime?.apiKey).interactions.create({
		model: runtime?.generationModel || getGeminiModel(),
		system_instruction: instructions,
		input,
		response_format: schema,
		store: false,
		stream: true
	}, buildRequestOptions(opts));
	let yieldedAnyText = false;
	for await (const event of stream) {
		if (opts?.signal?.aborted) throw new GeminiAdapterError("cancelled", "cancelled");
		if (event.event_type === "step.delta") {
			const delta = event.delta;
			if (delta?.type === "text" && typeof delta.text === "string" && delta.text.length > 0) {
				yieldedAnyText = true;
				yield delta.text;
			}
		} else if (event.event_type === "error") {
			const errObj = event.error;
			const msg = errObj?.message || errObj?.code || "Gemini stream error";
			throw new GeminiAdapterError(classifyAiError({
				code: errObj?.code,
				message: msg
			}), msg);
		} else if (event.event_type === "interaction.completed" && !yieldedAnyText) {
			const interaction = event.interaction;
			if (interaction) {
				const fallbackText = extractTextFromInteraction(interaction);
				if (fallbackText) {
					yieldedAnyText = true;
					yield fallbackText;
				}
			}
		}
	}
}
function normalizeAudioMime(mime) {
	const base = mime.split(";")[0]?.trim().toLowerCase() ?? "audio/webm";
	if (base === "audio/mp4" || base === "audio/x-m4a") return "audio/m4a";
	if (base === "audio/wave" || base === "audio/x-wav") return "audio/wav";
	return base;
}
/**
* Direct Gemini audio transcription using the Interactions API on v1beta (`gemini-3.5-transcribe`).
* Never generates or fabricates transcripts when speech is absent or credentials are missing.
*/
async function transcribeAudioAi(base64, mime, language, opts) {
	try {
		const runtime = opts?.client ? null : await resolveRuntimeConfigOrThrow();
		const audioClient = getClient("audio", opts?.client, runtime?.apiKey);
		const langHint = language === "he" ? "Hebrew" : language === "ka" ? "Georgian" : language === "en" ? "English" : "";
		const prompt = langHint ? `Transcribe this ${langHint} audio verbatim. Return ONLY the spoken words in ${langHint} without timestamps, labels, or commentary. If there is no intelligible speech, return an empty string.` : "Transcribe this audio verbatim. Return ONLY the spoken words without timestamps, labels, or commentary. If there is no intelligible speech, return an empty string.";
		return {
			transcript: extractTextFromInteraction(await audioClient.interactions.create({
				model: runtime?.transcriptionModel || getGeminiTranscribeModel(),
				store: false,
				input: [{
					type: "audio",
					data: base64,
					mime_type: normalizeAudioMime(mime)
				}, {
					type: "text",
					text: prompt
				}]
			}, buildRequestOptions(opts))).trim(),
			error: null
		};
	} catch (e) {
		return {
			transcript: "",
			error: classifyAiError(e)
		};
	}
}
/**
* Safely extracts and decodes a top-level string property from a streaming partial JSON object.
* Never leaks JSON syntax, keys, or incomplete escape / surrogate sequences.
*/
function extractStreamingJsonStringField(rawJsonPrefix, fieldName) {
	const len = rawJsonPrefix.length;
	let i = 0;
	let depth = 0;
	const decodeStringAt = (startAfterQuote) => {
		let out = "";
		let k = startAfterQuote;
		while (k < len) {
			const ch = rawJsonPrefix[k];
			if (ch === "\"") return {
				value: out,
				endIndex: k + 1,
				closed: true
			};
			if (ch === "\\") {
				if (k + 1 >= len) return {
					value: out,
					endIndex: len,
					closed: false
				};
				const esc = rawJsonPrefix[k + 1];
				switch (esc) {
					case "\"":
						out += "\"";
						k += 2;
						break;
					case "\\":
						out += "\\";
						k += 2;
						break;
					case "/":
						out += "/";
						k += 2;
						break;
					case "b":
						out += "\b";
						k += 2;
						break;
					case "f":
						out += "\f";
						k += 2;
						break;
					case "n":
						out += "\n";
						k += 2;
						break;
					case "r":
						out += "\r";
						k += 2;
						break;
					case "t":
						out += "	";
						k += 2;
						break;
					case "u": {
						if (k + 5 >= len) return {
							value: out,
							endIndex: len,
							closed: false
						};
						const hex = rawJsonPrefix.slice(k + 2, k + 6);
						if (!/^[0-9a-fA-F]{4}$/.test(hex)) {
							k += 2;
							break;
						}
						const code = parseInt(hex, 16);
						if (code >= 55296 && code <= 56319) {
							if (k + 11 < len && rawJsonPrefix[k + 6] === "\\" && rawJsonPrefix[k + 7] === "u") {
								const lowHex = rawJsonPrefix.slice(k + 8, k + 12);
								if (/^[0-9a-fA-F]{4}$/.test(lowHex)) {
									const lowCode = parseInt(lowHex, 16);
									out += String.fromCharCode(code, lowCode);
									k += 12;
									break;
								}
							}
							return {
								value: out,
								endIndex: len,
								closed: false
							};
						}
						out += String.fromCharCode(code);
						k += 6;
						break;
					}
					default:
						out += esc;
						k += 2;
				}
				continue;
			}
			out += ch;
			k += 1;
		}
		return {
			value: out,
			endIndex: len,
			closed: false
		};
	};
	while (i < len) {
		const ch = rawJsonPrefix[i];
		if (ch === "{" || ch === "[") {
			depth += 1;
			i += 1;
			continue;
		}
		if (ch === "}" || ch === "]") {
			depth = Math.max(0, depth - 1);
			i += 1;
			continue;
		}
		if (ch === "\"") {
			const token = decodeStringAt(i + 1);
			if (!token.closed) return {
				value: "",
				closed: false
			};
			let j = token.endIndex;
			while (j < len && /\s/.test(rawJsonPrefix[j])) j += 1;
			if (depth === 1 && token.value === fieldName && rawJsonPrefix[j] === ":") {
				j += 1;
				while (j < len && /\s/.test(rawJsonPrefix[j])) j += 1;
				if (j >= len) return {
					value: "",
					closed: false
				};
				if (rawJsonPrefix[j] === "\"") {
					const val = decodeStringAt(j + 1);
					return {
						value: val.value,
						closed: val.closed
					};
				}
				return {
					value: "",
					closed: true
				};
			}
			i = token.endIndex;
			continue;
		}
		i += 1;
	}
	return {
		value: "",
		closed: false
	};
}
function parseJson(t) {
	try {
		return JSON.parse(t.replace(/^\s*```json\s*|```\s*$/g, ""));
	} catch {
		return null;
	}
}
//#endregion
export { streamStructuredDeltas as _, getAdminAiProviderSettingsView as a, parseJson as c, runAdminGeminiConnectionTest as d, runGemini as f, saveAiProviderSettingsSchema as g, saveAdminAiProviderSettings as h, extractStreamingJsonStringField as i, requireAiAdmin as l, runText as m, classifyAiError as n, listAccessibleGeminiModels as o, runStructured as p, clearAdminAiProviderKey as r, listModelsInputSchema as s, GEORGIAN_HEBREW_TRANSLIT_RULES as t, resolveAdminCandidateApiKey as u, testAiProviderSchema as v, transcribeAudioAi as y };
