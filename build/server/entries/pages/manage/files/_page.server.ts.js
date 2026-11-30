import { i as hasPermission, o as db, s as files } from "../../../../chunks/auth.js";
import { i as redirect, n as fail } from "../../../../chunks/exports.js";
import { n as uploadPathFromUrl } from "../../../../chunks/uploads.js";
import { eq } from "drizzle-orm";
import { randomUUID } from "node:crypto";
import { mkdir, rename, unlink, writeFile } from "node:fs/promises";
import path from "node:path";
//#region src/routes/manage/files/+page.server.ts
var FILE_TYPES = [
	"images",
	"backgrounds",
	"pdfs",
	"goofyImages"
];
function sanitizeFilename(filename) {
	const extension = path.extname(filename);
	const safeBase = path.basename(filename, extension).replace(/[^a-zA-Z0-9._-]/g, "-").replace(/-+/g, "-").replace(/^-|-$/g, "");
	const safeExtension = extension.replace(/[^a-zA-Z0-9.]/g, "").toLowerCase();
	return `${safeBase || "file"}${safeExtension}`;
}
function isFileType(value) {
	return typeof value === "string" && FILE_TYPES.includes(value);
}
function createFileUrl(type, filename) {
	if (type === "goofyImages") return `/goofyImages/${filename}`;
	else if (type === "backgrounds") return `/bgs/${filename}`;
	else if (type === "images") return `/images/${filename}`;
	else if (type === "pdfs") return `/pdfs/${filename}`;
	return `/${type}/${filename}`;
}
function getUploadedFile(formData) {
	const value = formData.get("file");
	if (!(value instanceof File) || value.size === 0) return null;
	return value;
}
var actions = {
	create: async ({ request, locals }) => {
		const userId = locals.user?.id;
		if (!userId || !await hasPermission({ files: ["upload"] }, userId)) return redirect(302, "/");
		const formData = await request.formData();
		const file = getUploadedFile(formData);
		const type = formData.get("type");
		const name = formData.get("name")?.toString();
		if (!file) return fail(400, { error: "No file was provided" });
		if (!isFileType(type)) return fail(400, { error: "Invalid file type" });
		const id = randomUUID();
		const filename = sanitizeFilename(file.name);
		const fileExt = path.extname(filename);
		const url = createFileUrl(type, name ? name + fileExt : filename);
		const filePath = uploadPathFromUrl(url);
		try {
			await mkdir(path.dirname(filePath), { recursive: true });
			await writeFile(filePath, Buffer.from(await file.arrayBuffer()));
			console.log("File written to", filePath);
			try {
				const [created] = await db.insert(files).values({
					id,
					name: name ?? file.name,
					url,
					type
				}).returning();
				return {
					success: true,
					file: created
				};
			} catch (error) {
				await unlink(filePath).catch(() => {});
				throw error;
			}
		} catch (error) {
			console.error("Failed to create file:", error);
			return fail(500, { error: "Failed to create file" });
		}
	},
	delete: async ({ request, locals }) => {
		const userId = locals.user?.id;
		if (!userId || !await hasPermission({ files: ["delete"] }, userId)) return redirect(302, "/");
		const id = (await request.formData()).get("id");
		if (typeof id !== "string" || !id) return fail(400, { error: "Missing file ID" });
		const existing = (await db.select().from(files).where(eq(files.id, id)).limit(1))[0];
		if (!existing) return fail(404, { error: "File not found" });
		try {
			const filePath = uploadPathFromUrl(existing.url);
			await db.delete(files).where(eq(files.id, id));
			await unlink(filePath).catch((error) => {
				if (error.code !== "ENOENT") console.error(`Failed to delete file from disk: ${filePath}`, error);
			});
			return { success: true };
		} catch (error) {
			console.error("Failed to delete file:", error);
			return fail(500, { error: "Failed to delete file" });
		}
	},
	swap: async ({ request, locals }) => {
		const userId = locals.user?.id;
		if (!userId || !await hasPermission({ files: ["upload"] }, userId)) return redirect(302, "/");
		const formData = await request.formData();
		const id = formData.get("id");
		const file = getUploadedFile(formData);
		if (typeof id !== "string" || !id) return fail(400, { error: "Missing file ID" });
		if (!file) return fail(400, { error: "No replacement file was provided" });
		const existing = (await db.select().from(files).where(eq(files.id, id)).limit(1))[0];
		if (!existing) return fail(404, { error: "File not found" });
		try {
			const filePath = uploadPathFromUrl(existing.url);
			const tempPath = `${filePath}.${randomUUID()}.tmp`;
			await writeFile(tempPath, Buffer.from(await file.arrayBuffer()));
			try {
				await rename(tempPath, filePath);
			} catch (error) {
				await unlink(tempPath).catch(() => {});
				throw error;
			}
			return { success: true };
		} catch (error) {
			console.error("Failed to swap file:", error);
			return fail(500, { error: "Failed to replace file" });
		}
	}
};
var load = async (event) => {
	const userId = event.locals.user?.id;
	if (!userId || !await hasPermission({ files: ["upload"] }, userId)) return redirect(302, "/");
	return {};
};
//#endregion
export { actions, load };

//# sourceMappingURL=_page.server.ts.js.map