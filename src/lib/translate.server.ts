// Server-only contextual word translation via direct Google Gemini API adapter.
import { z } from "zod";
import { parseJson, runGemini, type GeminiClientLike } from "./ai.server";

const optionalText = z
  .unknown()
  .optional()
  .transform((value) => (typeof value === "string" && value.trim() ? value.trim() : undefined));

const optionalList = z
  .unknown()
  .optional()
  .transform((value) => {
    if (!Array.isArray(value)) return undefined;
    const list = value
      .filter((item): item is string => typeof item === "string")
      .map((item) => item.trim())
      .filter(Boolean)
      .slice(0, 4);
    return list.length > 0 ? list : undefined;
  });

const wordSchema = z.object({
  w: z.string().trim().min(1),
  t: z
    .unknown()
    .optional()
    .transform((value) => (typeof value === "string" && value.trim() ? value.trim() : null)),
  alternatives: optionalList,
  accepted: optionalList,
  ctx: optionalText,
  pos: optionalText,
  lemma: optionalText,
  root: optionalText,
  note: optionalText,
});
export type AiWord = z.infer<typeof wordSchema>;
const NAMES = { he: "Hebrew", ka: "Georgian", en: "English" } as const;

function extractCandidateItems(raw: unknown): unknown[] | null {
  if (Array.isArray(raw)) return raw;
  if (!raw || typeof raw !== "object") return null;
  const obj = raw as Record<string, unknown>;
  for (const key of ["items", "translations", "words", "results", "data"]) {
    if (Array.isArray(obj[key])) {
      return obj[key] as unknown[];
    }
  }
  return null;
}

export async function translateWordsAi(
  words: string[],
  context: string,
  target: "he" | "ka" | "en",
  alternatives = false,
  opts?: { retryBaseDelayMs?: number; timeoutMs?: number; client?: GeminiClientLike },
) {
  const startedAt = Date.now();
  const sys = `You are a precise lexicographer for Hebrew, Georgian and English.
Translate each given word into ${NAMES[target]} as it is used in the context sentence.
Rules: Never guess. If you are not confident, set "t" to null. Keep translations very short (1-4 words).
For Hebrew words give "lemma" and, where reliable, the 3-letter "root"; note prefixes/suffixes in "note" (in ${NAMES[target]}).
"ctx" = contextual meaning if it differs from the dictionary meaning. "pos" = part of speech in English.
${alternatives ? 'Also return "alternatives": 3–4 distinct valid translations or senses of this exact word, ordered by relevance to the context. Include t. Never pad the list with unrelated words; if fewer valid senses exist, return fewer. Return "accepted": every alternative that is correct in this sentence, including synonyms of the contextual answer. Non-contextual senses must not be accepted.' : ""}
Respond ONLY with JSON: {"items":[{"w":"<word exactly as given>","t":"...","ctx":"...","pos":"...","lemma":"...","root":"...","note":"..."}]}`;
  const user = `Context: """${context.slice(0, 1200)}"""\nWords: ${JSON.stringify(words)}`;

  const res = await runGemini(
    [
      { role: "system", content: sys },
      { role: "user", content: user },
    ],
    true,
    {
      operation: alternatives ? "translateWords:alternatives" : "translateWords",
      ...(opts ?? {}),
    },
  );
  if (res.error) {
    console.warn("[Translate] translateWordsAi provider error", {
      target,
      wordCount: words.length,
      alternatives,
      error: res.error,
      durationMs: Date.now() - startedAt,
    });
    return { items: [] as AiWord[], error: res.error };
  }

  const raw = parseJson<unknown>(res.text);
  const candidates = extractCandidateItems(raw);
  if (!candidates) {
    console.error("[Translate] translateWordsAi JSON parse/structure failed", {
      target,
      wordCount: words.length,
      rawLength: res.text.length,
      durationMs: Date.now() - startedAt,
    });
    return { items: [] as AiWord[], error: "unavailable" };
  }

  const items: AiWord[] = [];
  for (const entry of candidates) {
    const parsed = wordSchema.safeParse(entry);
    if (parsed.success) {
      items.push(parsed.data);
    }
  }

  if (words.length > 0 && items.length === 0) {
    console.error("[Translate] translateWordsAi yielded 0 valid items", {
      target,
      wordCount: words.length,
      candidateCount: candidates.length,
      durationMs: Date.now() - startedAt,
    });
    return { items: [] as AiWord[], error: "unavailable" };
  }

  console.info("[Translate] translateWordsAi completed", {
    target,
    requestedCount: words.length,
    returnedCount: items.length,
    durationMs: Date.now() - startedAt,
  });
  return { items, error: null as string | null };
}
