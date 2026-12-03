#!/usr/bin/env node
// Points the database at files that were copied from UPLOAD_DIR into the club's
// Google Drive library, instead of at the local uploads.
//
// For every upload URL the site uses (the `files` table, page content, trip
// descriptions and trip forms), it finds the file with the same name in the
// matching Drive subfolder (Images / Backgrounds / PDFs / Goofy) and:
//   - rewrites each reference to /drive/<id>/<name>
//   - deletes the `files` row (the Drive copy already shows up in the file picker)
// If a file was renamed in Drive, it is matched by contents (MD5) against the
// local copy in UPLOAD_DIR (default ./uploads). Local files are not touched.
//
// Dry run by default; pass --apply to write. With --apply on a file: database, a
// copy is saved next to it first (<db>.bak-<timestamp>).
//
// Needs DATABASE_URL, GOOGLE_API_KEY and DRIVE_FILES_FOLDER_ID, e.g.
//   node --env-file=.env scripts/relink-uploads-to-drive.mjs
//   DATABASE_URL=file:/home/outing/outingclub-data/local.db GOOGLE_API_KEY=... \
//     DRIVE_FILES_FOLDER_ID=... node relink-uploads-to-drive.mjs --apply
//
// It imports @libsql/client, so run it from a folder that has the app's
// node_modules (the project root locally, ~/outingclub on the server).

import { createClient } from '@libsql/client';
import { copyFileSync, existsSync, readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import path from 'node:path';

const APPLY = process.argv.includes('--apply');
const { DATABASE_URL, GOOGLE_API_KEY, DRIVE_FILES_FOLDER_ID } = process.env;
const UPLOAD_DIR = path.resolve(process.env.UPLOAD_DIR || 'uploads');

for (const [name, value] of Object.entries({ DATABASE_URL, GOOGLE_API_KEY, DRIVE_FILES_FOLDER_ID })) {
	if (!value) {
		console.error(`${name} is not set`);
		process.exit(1);
	}
}

// --- Drive listing (same rules as src/lib/server/drive.ts and driveFiles.ts) ---

const API = 'https://www.googleapis.com/drive/v3/files';
const FOLDER_MIME = 'application/vnd.google-apps.folder';

const FOLDER_ALIASES = {
	images: 'images',
	image: 'images',
	photos: 'images',
	pictures: 'images',
	backgrounds: 'backgrounds',
	background: 'backgrounds',
	bgs: 'backgrounds',
	pdfs: 'pdfs',
	pdf: 'pdfs',
	documents: 'pdfs',
	goofy: 'goofyImages',
	goofyimages: 'goofyImages',
	goofyimage: 'goofyImages'
};
const fileTypeForFolder = (name) =>
	name ? (FOLDER_ALIASES[name.toLowerCase().replace(/[\s_-]+/g, '')] ?? null) : null;

const driveFileUrl = (id, name) => `/drive/${encodeURIComponent(id)}/${encodeURIComponent(name)}`;

async function listFolder(folderId) {
	const entries = [];
	let pageToken;
	do {
		const params = new URLSearchParams({
			q: `'${folderId.replace(/['\\]/g, '')}' in parents and trashed = false`,
			fields: 'nextPageToken, files(id, name, mimeType, md5Checksum)',
			pageSize: '1000',
			key: GOOGLE_API_KEY
		});
		if (pageToken) params.set('pageToken', pageToken);
		const res = await fetch(`${API}?${params}`);
		if (!res.ok) {
			throw new Error(`Google Drive API returned ${res.status}: ${(await res.text()).slice(0, 300)}`);
		}
		const data = await res.json();
		entries.push(...(data.files ?? []));
		pageToken = data.nextPageToken;
	} while (pageToken);
	return entries;
}

async function listDriveTree(folderId, maxDepth = 3, folderPath = []) {
	const entries = await listFolder(folderId);
	const files = entries
		.filter((f) => !f.name.startsWith('.') && !f.mimeType.startsWith('application/vnd.google-apps.'))
		.map((f) => ({ ...f, path: folderPath }));
	if (folderPath.length < maxDepth) {
		const nested = await Promise.all(
			entries
				.filter((f) => f.mimeType === FOLDER_MIME)
				.map((f) => listDriveTree(f.id, maxDepth, [...folderPath, f.name]))
		);
		files.push(...nested.flat());
	}
	return files;
}

// --- Upload URLs used by the site ---

const PREFIX_TYPES = {
	image: 'images',
	images: 'images',
	bgs: 'backgrounds',
	pdfs: 'pdfs',
	goofyImages: 'goofyImages'
};
// Stops at quotes (plain or JSON-escaped), whitespace and brackets.
const UPLOAD_URL_RE = /\/(image|images|bgs|pdfs|goofyImages)\/[^"'\\\s<>()]+/g;

const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
/** Matches `url` only where it isn't the start of a longer path (e.g. foo.jpg vs foo.jpg.bak). */
const urlRe = (url) => new RegExp(`${escapeRe(url)}(?![A-Za-z0-9._~%/-])`, 'g');

const db = createClient({ url: DATABASE_URL });

const fileRows = (await db.execute('select id, url, type from files')).rows;
const pageRows = (await db.execute('select id, title, content from pages')).rows;
const tripRows = (await db.execute('select id, title, description, form_elements from trips')).rows;

/** url -> file type */
const used = new Map();
for (const row of fileRows) {
	if (UPLOAD_URL_RE.test(row.url)) used.set(row.url, row.type);
	UPLOAD_URL_RE.lastIndex = 0;
}
const scan = (text) => {
	for (const m of String(text ?? '').matchAll(UPLOAD_URL_RE)) {
		if (!used.has(m[0])) used.set(m[0], PREFIX_TYPES[m[1]]);
	}
};
for (const p of pageRows) scan(p.content);
for (const t of tripRows) {
	scan(t.description);
	scan(t.form_elements);
}

// --- Match against Drive ---

console.log('Listing the Drive library...');
const driveFiles = (await listDriveTree(DRIVE_FILES_FOLDER_ID))
	.map((f) => ({ ...f, type: fileTypeForFolder(f.path[0]) }))
	.filter((f) => f.type);
console.log(`Found ${driveFiles.length} files in Drive, ${used.size} upload URLs in the database.\n`);

const matches = new Map(); // old url -> new url
const missing = [];
const ambiguous = [];

for (const [url, type] of [...used].sort()) {
	let name;
	try {
		name = decodeURIComponent(path.posix.basename(url));
	} catch {
		name = path.posix.basename(url);
	}
	const lower = name.toLowerCase();
	const tries = [
		driveFiles.filter((f) => f.type === type && f.name === name),
		driveFiles.filter((f) => f.type === type && f.name.toLowerCase() === lower),
		driveFiles.filter((f) => f.name.toLowerCase() === lower), // in another type's folder
		() => {
			// Renamed in Drive: match the local copy's contents, if it is still in UPLOAD_DIR.
			const local = path.join(UPLOAD_DIR, url.slice(1));
			if (!local.startsWith(UPLOAD_DIR + path.sep) || !existsSync(local)) return [];
			const md5 = createHash('md5').update(readFileSync(local)).digest('hex');
			return driveFiles.filter((f) => f.md5Checksum === md5);
		}
	];
	let found = [];
	for (const t of tries) {
		found = typeof t === 'function' ? t() : t;
		if (found.length > 0) break;
	}

	if (found.length === 1) {
		const f = found[0];
		const notes = [];
		if (f.type !== type) notes.push(`found in ${f.path[0]}/, expected ${type}`);
		if (f.name.toLowerCase() !== lower) notes.push('matched by file contents');
		const note = notes.length ? `  (${notes.join('; ')})` : '';
		matches.set(url, driveFileUrl(f.id, f.name));
		console.log(`  ok        ${url} -> ${[...f.path, f.name].join('/')}${note}`);
	} else if (found.length > 1) {
		ambiguous.push(url);
		console.log(`  AMBIGUOUS ${url}: ${found.map((f) => [...f.path, f.name].join('/')).join(', ')}`);
	} else {
		missing.push(url);
		console.log(`  MISSING   ${url}: no "${name}" in Drive`);
	}
}

// --- Rewrite ---

const replaceAll = (text) => {
	if (text == null) return { text, count: 0 };
	let out = String(text);
	let count = 0;
	for (const [from, to] of matches) {
		out = out.replace(urlRe(from), () => (count++, to));
	}
	return { text: out, count };
};

const statements = [];
let refCount = 0;

for (const p of pageRows) {
	const { text, count } = replaceAll(p.content);
	if (count) {
		refCount += count;
		console.log(`\n  page "${p.title}": ${count} reference(s)`);
		statements.push({ sql: 'update pages set content = ? where id = ?', args: [text, p.id] });
	}
}
for (const t of tripRows) {
	const d = replaceAll(t.description);
	const f = replaceAll(t.form_elements);
	if (d.count + f.count) {
		refCount += d.count + f.count;
		console.log(`\n  trip "${t.title}": ${d.count + f.count} reference(s)`);
		statements.push({
			sql: 'update trips set description = ?, form_elements = ? where id = ?',
			args: [d.text, f.text, t.id]
		});
	}
}
const rowsToDelete = fileRows.filter((r) => matches.has(r.url));
for (const r of rowsToDelete) {
	statements.push({ sql: 'delete from files where id = ?', args: [r.id] });
}

console.log(`
Summary:
  ${matches.size} matched, ${missing.length} missing from Drive, ${ambiguous.length} ambiguous
  ${refCount} references to rewrite, ${rowsToDelete.length} files rows to delete`);
if (missing.length || ambiguous.length) {
  console.log('  Missing/ambiguous URLs are left pointing at the local uploads.');
}

if (!APPLY) {
	console.log('\nDry run: nothing was changed. Run again with --apply to write.');
	process.exit(0);
}
if (statements.length === 0) {
	console.log('\nNothing to change.');
	process.exit(0);
}

if (DATABASE_URL.startsWith('file:')) {
	const dbPath = DATABASE_URL.slice('file:'.length);
	const backup = `${dbPath}.bak-${new Date().toISOString().replace(/[:.]/g, '-')}`;
	copyFileSync(dbPath, backup);
	console.log(`\nBacked up the database to ${backup}`);
}

await db.batch(statements, 'write'); // one transaction: all or nothing
console.log(`Applied ${statements.length} changes.`);
db.close();
