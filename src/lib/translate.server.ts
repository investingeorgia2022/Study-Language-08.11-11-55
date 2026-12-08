// Server-only contextual word translation via direct Google Gemini API adapter.
import { z } from "zod";
import { parseJson, runGemini } from "./ai.server";

const optionalText = z.string().nullish().transform((value) => value ?? undefined);
const optionalList = z.array(z.string()).nullish().transform((value) => value?.slice(0, 4));
const wordSchema = z.object({
  w: z.string(),
  t: z.string().nullable(),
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

export async function translateWordsAi(
  words: string[],
  context: string,
  target: "he" | "ka" | "en",
  alternatives = false,
) {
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
  );
  if (res.error) {
    return { items: [] as AiWord[], error: res.error };
  }
  try {
    const raw = parseJson<unknown>(res.text);
    const json = z.object({ items: z.array(wordSchema) }).parse(raw);
    return { items: json.items, error: null as string | null };
  } catch (e) {
    console.error("AI translate parse failed", e instanceof Error ? e.message : "invalid");
    return { items: [] as AiWord[], error: "unavailable" };
  }
}
