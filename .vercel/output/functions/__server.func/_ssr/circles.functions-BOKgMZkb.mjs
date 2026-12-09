import { l as createServerFn } from "./createServerFn-yTfeHp1H.mjs";
import { t as requireSupabaseAuth } from "./auth-middleware-DXDAgtZ3.mjs";
import { c as number, d as string, l as object } from "../_libs/tanstack__zod-adapter+zod.mjs";
import { t as createServerRpc } from "./createServerRpc-D228ng_7.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/circles.functions-BOKgMZkb.js
var id = string().uuid();
var listCircles_createServerFn_handler = createServerRpc({
	id: "f5c9d88cf8b3b22248154410b12c14e57abbee698cb8f5bd487645626feaed49",
	name: "listCircles",
	filename: "src/lib/circles.functions.ts"
}, (opts) => listCircles.__executeServer(opts));
var listCircles = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).handler(listCircles_createServerFn_handler, async ({ context }) => {
	const r = await context.supabase.from("reading_circles").select("id,title,text,owner_id,invite_code").order("created_at", { ascending: false }).limit(100);
	if (r.error) throw new Error("კლუბების ჩატვირთვა ვერ მოხერხდა");
	return r.data;
});
var createCircle_createServerFn_handler = createServerRpc({
	id: "d8ed15b03d1a6a14bafb0014d2cd6cc2d6e4cf67473930d2c04f33980b6905b2",
	name: "createCircle",
	filename: "src/lib/circles.functions.ts"
}, (opts) => createCircle.__executeServer(opts));
var createCircle = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator((d) => object({
	title: string().trim().min(1).max(120),
	text: string().trim().min(1).max(1e5),
	name: string().trim().min(1).max(80)
}).parse(d)).handler(createCircle_createServerFn_handler, async ({ data, context }) => {
	const r = await context.supabase.from("reading_circles").insert({
		title: data.title,
		text: data.text,
		owner_id: context.userId
	}).select("id,invite_code").single();
	if (r.error) throw new Error("კლუბის შექმნა ვერ მოხერხდა");
	if ((await context.supabase.rpc("join_reading_circle", {
		code: r.data.invite_code,
		display_name: data.name
	})).error) throw new Error("კლუბი შეიქმნა, მაგრამ გაწევრიანება ვერ მოხერხდა");
	return r.data.id;
});
var joinCircle_createServerFn_handler = createServerRpc({
	id: "6f97df50c56c6b9f92dc9ca2b68ff85f4b6fdfde753d97dac67120f3b36ae17f",
	name: "joinCircle",
	filename: "src/lib/circles.functions.ts"
}, (opts) => joinCircle.__executeServer(opts));
var joinCircle = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator((d) => object({
	code: string().trim().regex(/^[a-f0-9]{24}$/),
	name: string().trim().min(1).max(80)
}).parse(d)).handler(joinCircle_createServerFn_handler, async ({ data, context }) => {
	const r = await context.supabase.rpc("join_reading_circle", {
		code: data.code,
		display_name: data.name
	});
	if (r.error) throw new Error("მოწვევის კოდი ვერ მოიძებნა");
	return r.data;
});
var circleDetails_createServerFn_handler = createServerRpc({
	id: "ee658b244c13778b42c2278ef041389c59645c806c9587009464f1c30074e030",
	name: "circleDetails",
	filename: "src/lib/circles.functions.ts"
}, (opts) => circleDetails.__executeServer(opts));
var circleDetails = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator((d) => object({ id }).parse(d)).handler(circleDetails_createServerFn_handler, async ({ data, context }) => {
	const [members, notes] = await Promise.all([context.supabase.from("reading_circle_members").select("user_id,name,progress").eq("circle_id", data.id).order("joined_at").limit(100), context.supabase.from("reading_circle_notes").select("id,user_id,body,quote,created_at").eq("circle_id", data.id).order("created_at", { ascending: false }).limit(100)]);
	if (members.error || notes.error) throw new Error("ჩანიშვნების ჩატვირთვა ვერ მოხერხდა");
	return {
		members: members.data,
		notes: notes.data
	};
});
var addCircleNote_createServerFn_handler = createServerRpc({
	id: "c89177a45474dac44c7b6c2263d0cc9ffd461b536d3622c49b76c79114176f06",
	name: "addCircleNote",
	filename: "src/lib/circles.functions.ts"
}, (opts) => addCircleNote.__executeServer(opts));
var addCircleNote = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator((d) => object({
	id,
	body: string().trim().min(1).max(4e3),
	quote: string().max(1e3)
}).parse(d)).handler(addCircleNote_createServerFn_handler, async ({ data, context }) => {
	if ((await context.supabase.from("reading_circle_notes").insert({
		circle_id: data.id,
		user_id: context.userId,
		body: data.body,
		quote: data.quote
	})).error) throw new Error("ჩანიშვნის შენახვა ვერ მოხერხდა");
	return { ok: true };
});
var saveCircleProgress_createServerFn_handler = createServerRpc({
	id: "925ff0f368e3410318b5a76d8cccd0ea4809aaefb9c77bb07e80a74174094983",
	name: "saveCircleProgress",
	filename: "src/lib/circles.functions.ts"
}, (opts) => saveCircleProgress.__executeServer(opts));
var saveCircleProgress = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator((d) => object({
	id,
	progress: number().int().min(0).max(100)
}).parse(d)).handler(saveCircleProgress_createServerFn_handler, async ({ data, context }) => {
	if ((await context.supabase.from("reading_circle_members").update({ progress: data.progress }).eq("circle_id", data.id).eq("user_id", context.userId)).error) throw new Error("პროგრესი ვერ შეინახა");
	return { ok: true };
});
var deleteCircle_createServerFn_handler = createServerRpc({
	id: "485acfa3d56d1b52884d9df59087490f04e43406ead8403ac5845ed8ca16febb",
	name: "deleteCircle",
	filename: "src/lib/circles.functions.ts"
}, (opts) => deleteCircle.__executeServer(opts));
var deleteCircle = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator((d) => object({ id }).parse(d)).handler(deleteCircle_createServerFn_handler, async ({ data, context }) => {
	if ((await context.supabase.from("reading_circles").delete().eq("id", data.id).eq("owner_id", context.userId)).error) throw new Error("კლუბი ვერ წაიშალა");
	return { ok: true };
});
var deleteCircleNote_createServerFn_handler = createServerRpc({
	id: "bf9c154890f912be7440bb5c2d451ce55d59abcc79c4cb105994fe1bcd69279c",
	name: "deleteCircleNote",
	filename: "src/lib/circles.functions.ts"
}, (opts) => deleteCircleNote.__executeServer(opts));
var deleteCircleNote = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator((d) => object({ id }).parse(d)).handler(deleteCircleNote_createServerFn_handler, async ({ data, context }) => {
	if ((await context.supabase.from("reading_circle_notes").delete().eq("id", data.id).eq("user_id", context.userId)).error) throw new Error("ჩანიშვნა ვერ წაიშალა");
	return { ok: true };
});
//#endregion
export { addCircleNote_createServerFn_handler, circleDetails_createServerFn_handler, createCircle_createServerFn_handler, deleteCircleNote_createServerFn_handler, deleteCircle_createServerFn_handler, joinCircle_createServerFn_handler, listCircles_createServerFn_handler, saveCircleProgress_createServerFn_handler };
