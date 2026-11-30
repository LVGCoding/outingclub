import { a as stackless } from "./error.js";
//#region node_modules/@sveltejs/kit/src/exports/env/index.js
/** @import { StandardSchemaV1 } from '@standard-schema/spec' */
/** @import { DefinedEnvVars, EnvVarConfig } from '@sveltejs/kit/env' */
/**
* Utility for defining [environment variables](https://svelte.dev/docs/kit/environment-variables),
* which are made available via `$app/env/public` and `$app/env/private`.
*
* @example
* ```js
* import { defineEnvVars } from '@sveltejs/kit/env';
* import * as v from 'valibot';
*
* export const variables = defineEnvVars({
* 	API_URL: {
* 		schema: v.pipe(v.string(), v.url())
* 	},
* 	PORT: {
* 		schema: (value) => {
* 			if (value === undefined) return 3000;
* 			const port = Number(value);
* 			if (!Number.isInteger(port)) throw new Error('PORT must be an integer');
* 			return port;
* 		}
* 	}
* });
* ```
*
* @template {Record<string, EnvVarConfig<any>>} T
* @param {T} variables
* @returns {DefinedEnvVars<T>}
*/
function defineEnvVars(variables) {
	/** @type {Record<string, EnvVarConfig<any>>} */
	const normalized = {};
	for (const [name, config] of Object.entries(variables)) normalized[name] = typeof config.schema === "function" && !("~standard" in config.schema) ? {
		...config,
		schema: normalize_env_schema(config.schema)
	} : config;
	return normalized;
}
/**
* @param {(value: string | undefined) => any} fn
* @returns {StandardSchemaV1<string | undefined, any>}
*/
function normalize_env_schema(fn) {
	return { "~standard": { validate(value) {
		let result;
		try {
			result = fn(value);
		} catch (error) {
			return { issues: [{ message: error instanceof Error ? error.message || "Invalid value" : String(error) }] };
		}
		if (result instanceof Promise) return result;
		return { value: result };
	} } };
}
//#endregion
//#region src/env.ts
var variables = defineEnvVars({
	DATABASE_URL: { description: "The database connection string." },
	ORIGIN: { description: "The app origin (base URL), e.g. `http://localhost:5173`." },
	BETTER_AUTH_SECRET: { description: "Secret used to sign tokens. For production use 32 characters generated with high entropy. See [Better Auth installation](https://www.better-auth.com/docs/installation)." },
	UPLOAD_DIR: {
		description: "Folder where uploaded files (images, backgrounds, PDFs, goofy images) are stored and served from. Defaults to `uploads` in the project folder. In production, use an absolute path outside the app folder so redeploys do not wipe uploads.",
		schema: (value) => value || "uploads"
	},
	GOOGLE_API_KEY: {
		description: "Google API key with the Google Drive API enabled. Used to list the public Cairn archive folder. Optional: the Cairn page shows a notice if unset.",
		schema: (value) => value || void 0
	},
	DRIVE_FILES_FOLDER_ID: {
		description: "ID of the Google Drive folder holding site files, with subfolders Images, Backgrounds, PDFs and Goofy. Must be shared as \"Anyone with the link can view\". Optional: without it only uploaded files are used.",
		schema: (value) => value || void 0
	},
	CAIRN_FOLDER_ID: {
		description: "ID of the Google Drive folder holding Cairn issues (the part after /folders/ in its URL). The folder must be shared as \"Anyone with the link can view\".",
		schema: (value) => value || void 0
	}
});
//#endregion
//#region node_modules/@sveltejs/kit/src/exports/internal/env.js
/** @import { StandardSchemaV1 } from '@standard-schema/spec' */
/** @import { EnvVarConfig } from '@sveltejs/kit/env' */
var MISSING = { message: `Value is missing. If it is optional, add a validator declaring it as such.` };
var BAD_VALIDATOR = { message: "Variable was configured with a validator that does not implement Standard Schema" };
var ASYNC_VALIDATOR = { message: "Variable uses an async validator, which is not supported" };
/**
* @param {Record<string, EnvVarConfig<any> | undefined>} variables
* @param {string | undefined} value
* @param {string} name
* @param {Record<string, StandardSchemaV1.Issue[]>} issues
* @returns
*/
function validate(variables, value, name, issues) {
	const validator = (variables[name] ?? {}).schema;
	if (!validator) {
		if (value === void 0) issues[name] = [MISSING];
		return value;
	}
	if (!validator["~standard"]) {
		issues[name] = [BAD_VALIDATOR];
		return;
	}
	const result = validator["~standard"].validate(value);
	if (result instanceof Promise) {
		issues[name] = [ASYNC_VALIDATOR];
		return;
	}
	if (result.issues) {
		issues[name] = [...result.issues];
		return;
	}
	return result.value;
}
/**
* @param {Record<string, StandardSchemaV1.Issue[]>} issues
*/
function handle_issues(issues) {
	const entries = Object.entries(issues);
	if (entries.length === 0) return;
	let message = "Invalid environment variables\n";
	for (const [name, issues] of entries) message += `\n${name}\n${issues.map((issue) => `  - ${issue.message}`).join("\n")}\n`;
	throw stackless(message);
}
//#endregion
//#region .svelte-kit/generated/build/env/config.js
var issues = {};
var dynamic_private_env = {};
var explicit_public_env = {};
var rendered_env = {};
handle_issues(issues);
function set_env(env) {
	const issues = {};
	dynamic_private_env.DATABASE_URL = validate(variables, env.DATABASE_URL, "DATABASE_URL", issues);
	dynamic_private_env.ORIGIN = validate(variables, env.ORIGIN, "ORIGIN", issues);
	dynamic_private_env.BETTER_AUTH_SECRET = validate(variables, env.BETTER_AUTH_SECRET, "BETTER_AUTH_SECRET", issues);
	dynamic_private_env.UPLOAD_DIR = validate(variables, env.UPLOAD_DIR, "UPLOAD_DIR", issues);
	dynamic_private_env.GOOGLE_API_KEY = validate(variables, env.GOOGLE_API_KEY, "GOOGLE_API_KEY", issues);
	dynamic_private_env.DRIVE_FILES_FOLDER_ID = validate(variables, env.DRIVE_FILES_FOLDER_ID, "DRIVE_FILES_FOLDER_ID", issues);
	dynamic_private_env.CAIRN_FOLDER_ID = validate(variables, env.CAIRN_FOLDER_ID, "CAIRN_FOLDER_ID", issues);
	handle_issues(issues);
}
//#endregion
export { variables as a, set_env as i, explicit_public_env as n, rendered_env as r, dynamic_private_env as t };

//# sourceMappingURL=config.js.map