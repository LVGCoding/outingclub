import { Bt as run, Nt as attr, Pt as clsx, Ut as escape_html, b as html, c as ensure_array_like, h as spread_props, l as head, n as attr_style, o as derived, t as attr_class, v as stringify } from "../../chunks/server2.js";
import { o as on, r as createSubscriber, t as MediaQuery } from "../../chunks/index-server.js";
import "../../chunks/index-server2.js";
import { t as Button } from "../../chunks/button.js";
import { i as mulberry32, n as cn } from "../../chunks/utils.js";
import "../../chunks/button2.js";
import "../../chunks/forms.js";
import { t as page } from "../../chunks/state.js";
import { t as Icon } from "../../chunks/Icon.js";
import { t as Chevron_down } from "../../chunks/chevron-down.js";
import { t as Chevron_right } from "../../chunks/chevron-right.js";
import { n as setFileContext } from "../../chunks/fileState.js";
import { r as getFiles } from "../../chunks/files.remote.js";
//#region node_modules/mode-watcher/node_modules/runed/dist/internal/configurable-globals.js
var defaultWindow$1 = void 0;
//#endregion
//#region node_modules/mode-watcher/node_modules/runed/dist/internal/utils/dom.js
/**
* Handles getting the active element in a document or shadow root.
* If the active element is within a shadow root, it will traverse the shadow root
* to find the active element.
* If not, it will return the active element in the document.
*
* @param document A document or shadow root to get the active element from.
* @returns The active element in the document or shadow root.
*/
function getActiveElement$1(document) {
	let activeElement = document.activeElement;
	while (activeElement?.shadowRoot) {
		const node = activeElement.shadowRoot.activeElement;
		if (node === activeElement) break;
		else activeElement = node;
	}
	return activeElement;
}
//#endregion
//#region node_modules/mode-watcher/node_modules/runed/dist/utilities/active-element/active-element.svelte.js
var ActiveElement$1 = class {
	#document;
	#subscribe;
	constructor(options = {}) {
		const { window = defaultWindow$1, document = window?.document } = options;
		if (window === void 0) return;
		this.#document = document;
		this.#subscribe = createSubscriber((update) => {
			const cleanupFocusIn = on(window, "focusin", update);
			const cleanupFocusOut = on(window, "focusout", update);
			return () => {
				cleanupFocusIn();
				cleanupFocusOut();
			};
		});
	}
	get current() {
		this.#subscribe?.();
		if (!this.#document) return null;
		return getActiveElement$1(this.#document);
	}
};
new ActiveElement$1();
//#endregion
//#region node_modules/mode-watcher/node_modules/runed/dist/utilities/watch/watch.svelte.js
function runWatcher$1(sources, flush, effect, options = {}) {
	const { lazy = false } = options;
}
function watch$1(sources, effect, options) {
	runWatcher$1(sources, "post", effect, options);
}
function watchPre$1(sources, effect, options) {
	runWatcher$1(sources, "pre", effect, options);
}
watch$1.pre = watchPre$1;
function watchOnce$1(source, effect) {}
function watchOncePre$1(source, effect) {}
watchOnce$1.pre = watchOncePre$1;
//#endregion
//#region node_modules/mode-watcher/node_modules/runed/dist/utilities/persisted-state/persisted-state.svelte.js
function getStorage(storageType, window) {
	switch (storageType) {
		case "local": return window.localStorage;
		case "session": return window.sessionStorage;
	}
}
/**
* Creates reactive state that is persisted and synchronized across browser sessions and tabs using Web Storage.
* @param key The unique key used to store the state in the storage.
* @param initialValue The initial value of the state if not already present in the storage.
* @param options Configuration options including storage type, serializer for complex data types, and whether to sync state changes across tabs.
*
* @see {@link https://runed.dev/docs/utilities/persisted-state}
*/
var PersistedState = class {
	#current;
	#key;
	#serializer;
	#storage;
	#subscribe;
	#version = 0;
	constructor(key, initialValue, options = {}) {
		const { storage: storageType = "local", serializer = {
			serialize: JSON.stringify,
			deserialize: JSON.parse
		}, syncTabs = true, window = defaultWindow$1 } = options;
		this.#current = initialValue;
		this.#key = key;
		this.#serializer = serializer;
		if (window === void 0) return;
		const storage = getStorage(storageType, window);
		this.#storage = storage;
		const existingValue = storage.getItem(key);
		if (existingValue !== null) this.#current = this.#deserialize(existingValue);
		else this.#serialize(initialValue);
		if (syncTabs && storageType === "local") this.#subscribe = createSubscriber(() => {
			return on(window, "storage", this.#handleStorageEvent);
		});
	}
	get current() {
		this.#subscribe?.();
		this.#version;
		const root = this.#deserialize(this.#storage?.getItem(this.#key)) ?? this.#current;
		const proxies = /* @__PURE__ */ new WeakMap();
		const proxy = (value) => {
			if (value === null || value?.constructor.name === "Date" || typeof value !== "object") return value;
			let p = proxies.get(value);
			if (!p) {
				p = new Proxy(value, {
					get: (target, property) => {
						this.#version;
						return proxy(Reflect.get(target, property));
					},
					set: (target, property, value) => {
						this.#version += 1;
						Reflect.set(target, property, value);
						this.#serialize(root);
						return true;
					}
				});
				proxies.set(value, p);
			}
			return p;
		};
		return proxy(root);
	}
	set current(newValue) {
		this.#serialize(newValue);
		this.#version += 1;
	}
	#handleStorageEvent = (event) => {
		if (event.key !== this.#key || event.newValue === null) return;
		this.#current = this.#deserialize(event.newValue);
		this.#version += 1;
	};
	#deserialize(value) {
		try {
			return this.#serializer.deserialize(value);
		} catch (error) {
			console.error(`Error when parsing "${value}" from persisted store "${this.#key}"`, error);
			return;
		}
	}
	#serialize(value) {
		try {
			if (value != void 0) this.#storage?.setItem(this.#key, this.#serializer.serialize(value));
		} catch (error) {
			console.error(`Error when writing value from persisted store "${this.#key}" to ${this.#storage}`, error);
		}
	}
};
//#endregion
//#region node_modules/mode-watcher/node_modules/runed/dist/utilities/resource/resource.svelte.js
function debounce(fn, delay) {
	let timeoutId;
	let lastResolve = null;
	return (...args) => {
		return new Promise((resolve) => {
			if (lastResolve) lastResolve(void 0);
			lastResolve = resolve;
			clearTimeout(timeoutId);
			timeoutId = setTimeout(async () => {
				const result = await fn(...args);
				if (lastResolve) {
					lastResolve(result);
					lastResolve = null;
				}
			}, delay);
		});
	};
}
function throttle(fn, delay) {
	let lastRun = 0;
	let lastPromise = null;
	return (...args) => {
		const now = Date.now();
		if (lastRun && now - lastRun < delay) return lastPromise ?? Promise.resolve(void 0);
		lastRun = now;
		lastPromise = fn(...args);
		return lastPromise;
	};
}
function runResource(source, fetcher, options = {}, effectFn) {
	const { lazy = false, once = false, initialValue, debounce: debounceTime, throttle: throttleTime } = options;
	let current = initialValue;
	let loading = false;
	let error = void 0;
	let cleanupFns = [];
	const runCleanup = () => {
		cleanupFns.forEach((fn) => fn());
		cleanupFns = [];
	};
	const onCleanup = (fn) => {
		cleanupFns = [...cleanupFns, fn];
	};
	const baseFetcher = async (value, previousValue, refetching = false) => {
		try {
			loading = true;
			error = void 0;
			runCleanup();
			const controller = new AbortController();
			onCleanup(() => controller.abort());
			const result = await fetcher(value, previousValue, {
				data: current,
				refetching,
				onCleanup,
				signal: controller.signal
			});
			current = result;
			return result;
		} catch (e) {
			if (!(e instanceof DOMException && e.name === "AbortError")) error = e;
			return;
		} finally {
			loading = false;
		}
	};
	const runFetcher = debounceTime ? debounce(baseFetcher, debounceTime) : throttleTime ? throttle(baseFetcher, throttleTime) : baseFetcher;
	const sources = Array.isArray(source) ? source : [source];
	let prevValues;
	effectFn((values, previousValues) => {
		if (once && prevValues) return;
		if (prevValues && JSON.stringify(values) === JSON.stringify(prevValues)) return;
		prevValues = values;
		runFetcher(Array.isArray(source) ? values : values[0], Array.isArray(source) ? previousValues : previousValues?.[0]);
	}, { lazy });
	return {
		get current() {
			return current;
		},
		get loading() {
			return loading;
		},
		get error() {
			return error;
		},
		mutate: (value) => {
			current = value;
		},
		refetch: (info) => {
			const values = sources.map((s) => s());
			return runFetcher(Array.isArray(source) ? values : values[0], Array.isArray(source) ? values : values[0], info ?? true);
		}
	};
}
function resource(source, fetcher, options) {
	return runResource(source, fetcher, options, (fn, options) => {
		const sources = Array.isArray(source) ? source : [source];
		const getters = () => sources.map((s) => s());
		watch$1(getters, (values, previousValues) => {
			fn(values, previousValues ?? []);
		}, options);
	});
}
function resourcePre(source, fetcher, options) {
	return runResource(source, fetcher, options, (fn, options) => {
		const sources = Array.isArray(source) ? source : [source];
		const getter = () => sources.map((s) => s());
		watch$1.pre(getter, (values, previousValues) => {
			fn(values, previousValues ?? []);
		}, options);
	});
}
resource.pre = resourcePre;
//#endregion
//#region node_modules/mode-watcher/dist/utils.js
/**
* Sanitizes an array of classnames by removing any empty strings.
*/
function sanitizeClassNames(classNames) {
	return classNames.filter((className) => className.length > 0);
}
var noopStorage = {
	getItem: (_key) => null,
	setItem: (_key, _value) => {}
};
var isBrowser = typeof document !== "undefined";
//#endregion
//#region node_modules/mode-watcher/node_modules/svelte-toolbelt/dist/utils/is.js
function isFunction(value) {
	return typeof value === "function";
}
function isObject(value) {
	return value !== null && typeof value === "object";
}
//#endregion
//#region node_modules/mode-watcher/node_modules/svelte-toolbelt/dist/box/box.svelte.js
var BoxSymbol = Symbol("box");
var isWritableSymbol = Symbol("is-writable");
function isBox(value) {
	return isObject(value) && BoxSymbol in value;
}
/**
* @returns Whether the value is a WritableBox
*
* @see {@link https://runed.dev/docs/functions/box}
*/
function isWritableBox(value) {
	return box.isBox(value) && isWritableSymbol in value;
}
function box(initialValue) {
	let current = initialValue;
	return {
		[BoxSymbol]: true,
		[isWritableSymbol]: true,
		get current() {
			return current;
		},
		set current(v) {
			current = v;
		}
	};
}
function boxWith(getter, setter) {
	const derived$1 = derived(getter);
	if (setter) return {
		[BoxSymbol]: true,
		[isWritableSymbol]: true,
		get current() {
			return derived$1();
		},
		set current(v) {
			setter(v);
		}
	};
	return {
		[BoxSymbol]: true,
		get current() {
			return getter();
		}
	};
}
function boxFrom(value) {
	if (box.isBox(value)) return value;
	if (isFunction(value)) return box.with(value);
	return box(value);
}
/**
* Function that gets an object of boxes, and returns an object of reactive values
*
* @example
* const count = box(0)
* const flat = box.flatten({ count, double: box.with(() => count.current) })
* // type of flat is { count: number, readonly double: number }
*
* @see {@link https://runed.dev/docs/functions/box}
*/
function boxFlatten(boxes) {
	return Object.entries(boxes).reduce((acc, [key, b]) => {
		if (!box.isBox(b)) return Object.assign(acc, { [key]: b });
		if (box.isWritableBox(b)) Object.defineProperty(acc, key, {
			get() {
				return b.current;
			},
			set(v) {
				b.current = v;
			}
		});
		else Object.defineProperty(acc, key, { get() {
			return b.current;
		} });
		return acc;
	}, {});
}
/**
* Function that converts a box to a readonly box.
*
* @example
* const count = box(0) // WritableBox<number>
* const countReadonly = box.readonly(count) // ReadableBox<number>
*
* @see {@link https://runed.dev/docs/functions/box}
*/
function toReadonlyBox(b) {
	if (!box.isWritableBox(b)) return b;
	return {
		[BoxSymbol]: true,
		get current() {
			return b.current;
		}
	};
}
box.from = boxFrom;
box.with = boxWith;
box.flatten = boxFlatten;
box.readonly = toReadonlyBox;
box.isBox = isBox;
box.isWritableBox = isWritableBox;
//#endregion
//#region node_modules/mode-watcher/node_modules/svelte-toolbelt/dist/utils/style-to-css.js
function createParser(matcher, replacer) {
	const regex = RegExp(matcher, "g");
	return (str) => {
		if (typeof str !== "string") throw new TypeError(`expected an argument of type string, but got ${typeof str}`);
		if (!str.match(regex)) return str;
		return str.replace(regex, replacer);
	};
}
var camelToKebab = createParser(/[A-Z]/, (match) => `-${match.toLowerCase()}`);
function styleToCSS(styleObj) {
	if (!styleObj || typeof styleObj !== "object" || Array.isArray(styleObj)) throw new TypeError(`expected an argument of type object, but got ${typeof styleObj}`);
	return Object.keys(styleObj).map((property) => `${camelToKebab(property)}: ${styleObj[property]};`).join("\n");
}
//#endregion
//#region node_modules/mode-watcher/node_modules/svelte-toolbelt/dist/utils/style.js
function styleToString(style = {}) {
	return styleToCSS(style).replace("\n", " ");
}
styleToString({
	position: "absolute",
	width: "1px",
	height: "1px",
	padding: "0",
	margin: "-1px",
	overflow: "hidden",
	clip: "rect(0, 0, 0, 0)",
	whiteSpace: "nowrap",
	borderWidth: "0",
	transform: "translateX(-100%)"
});
//#endregion
//#region node_modules/mode-watcher/node_modules/svelte-toolbelt/node_modules/runed/dist/internal/configurable-globals.js
var defaultWindow = void 0;
//#endregion
//#region node_modules/mode-watcher/node_modules/svelte-toolbelt/node_modules/runed/dist/internal/utils/dom.js
/**
* Handles getting the active element in a document or shadow root.
* If the active element is within a shadow root, it will traverse the shadow root
* to find the active element.
* If not, it will return the active element in the document.
*
* @param document A document or shadow root to get the active element from.
* @returns The active element in the document or shadow root.
*/
function getActiveElement(document) {
	let activeElement = document.activeElement;
	while (activeElement?.shadowRoot) {
		const node = activeElement.shadowRoot.activeElement;
		if (node === activeElement) break;
		else activeElement = node;
	}
	return activeElement;
}
//#endregion
//#region node_modules/mode-watcher/node_modules/svelte-toolbelt/node_modules/runed/dist/utilities/active-element/active-element.svelte.js
var ActiveElement = class {
	#document;
	#subscribe;
	constructor(options = {}) {
		const { window = defaultWindow, document = window?.document } = options;
		if (window === void 0) return;
		this.#document = document;
		this.#subscribe = createSubscriber((update) => {
			const cleanupFocusIn = on(window, "focusin", update);
			const cleanupFocusOut = on(window, "focusout", update);
			return () => {
				cleanupFocusIn();
				cleanupFocusOut();
			};
		});
	}
	get current() {
		this.#subscribe?.();
		if (!this.#document) return null;
		return getActiveElement(this.#document);
	}
};
new ActiveElement();
//#endregion
//#region node_modules/mode-watcher/node_modules/svelte-toolbelt/node_modules/runed/dist/utilities/watch/watch.svelte.js
function runWatcher(sources, flush, effect, options = {}) {
	const { lazy = false } = options;
}
function watch(sources, effect, options) {
	runWatcher(sources, "post", effect, options);
}
function watchPre(sources, effect, options) {
	runWatcher(sources, "pre", effect, options);
}
watch.pre = watchPre;
function watchOnce(source, effect) {}
function watchOncePre(source, effect) {}
watchOnce.pre = watchOncePre;
//#endregion
//#region node_modules/mode-watcher/dist/storage-keys.svelte.js
var modeStorageKey = box("mode-watcher-mode");
var themeStorageKey = box("mode-watcher-theme");
//#endregion
//#region node_modules/mode-watcher/dist/modes.js
/**
* the modes that are supported, used for validation & type
* derivation
*/
var modes = [
	"dark",
	"light",
	"system"
];
function isValidMode(value) {
	if (typeof value !== "string") return false;
	return modes.includes(value);
}
//#endregion
//#region node_modules/mode-watcher/dist/mode-states.svelte.js
var UserPrefersMode = class {
	#defaultValue = "system";
	#storage = isBrowser ? localStorage : noopStorage;
	#initialValue = this.#storage.getItem(modeStorageKey.current);
	#value = isValidMode(this.#initialValue) ? this.#initialValue : this.#defaultValue;
	#persisted = this.#makePersisted();
	#makePersisted(value = this.#value) {
		return new PersistedState(modeStorageKey.current, value, { serializer: {
			serialize: (v) => v,
			deserialize: (v) => {
				if (isValidMode(v)) return v;
				return this.#defaultValue;
			}
		} });
	}
	constructor() {}
	get current() {
		return this.#persisted.current;
	}
	set current(newValue) {
		this.#persisted.current = newValue;
	}
};
var SystemPrefersMode = class {
	#defaultValue = void 0;
	#track = true;
	#current = this.#defaultValue;
	#mediaQueryState = typeof window !== "undefined" && typeof window.matchMedia === "function" ? new MediaQuery("prefers-color-scheme: light") : { current: false };
	query() {
		if (!isBrowser) return;
		this.#current = this.#mediaQueryState.current ? "light" : "dark";
	}
	tracking(active) {
		this.#track = active;
	}
	constructor() {
		this.query = this.query.bind(this);
		this.tracking = this.tracking.bind(this);
	}
	get current() {
		return this.#current;
	}
};
/**
* Writable state that represents the user's preferred mode
* (`"dark"`, `"light"` or `"system"`)
*/
var userPrefersMode = new UserPrefersMode();
/**
* Readable store that represents the system's preferred mode (`"dark"`, `"light"` or `undefined`)
*/
var systemPrefersMode = new SystemPrefersMode();
//#endregion
//#region node_modules/mode-watcher/dist/theme-state.svelte.js
var CustomTheme = class {
	#storage = isBrowser ? localStorage : noopStorage;
	#initialValue = this.#storage.getItem(themeStorageKey.current);
	#value = this.#initialValue === null || this.#initialValue === void 0 ? "" : this.#initialValue;
	#persisted = this.#makePersisted();
	#makePersisted(value = this.#value) {
		return new PersistedState(themeStorageKey.current, value, { serializer: {
			serialize: (v) => {
				if (typeof v !== "string") return "";
				return v;
			},
			deserialize: (v) => v
		} });
	}
	constructor() {}
	/**
	* The current theme.
	* @returns The current theme.
	*/
	get current() {
		return this.#persisted.current;
	}
	/**
	* Set the current theme.
	* @param newValue The new theme to set.
	*/
	set current(newValue) {
		this.#persisted.current = newValue;
	}
};
/**
* A custom theme to apply and persist to the root `html` element.
*/
var customTheme = new CustomTheme();
//#endregion
//#region node_modules/mode-watcher/dist/without-transition.js
var timeoutAction;
var timeoutEnable;
/**
* Whether this is the first time the function has been
* called, which will be true for the initial load, where
* we shouldn't need to disable any transitions, as there
* is nothing to transition from.
*/
var hasLoaded = false;
var styleElement = null;
function getStyleElement() {
	if (styleElement) return styleElement;
	styleElement = document.createElement("style");
	styleElement.appendChild(document.createTextNode(`* {
		-webkit-transition: none !important;
		-moz-transition: none !important;
		-o-transition: none !important;
		-ms-transition: none !important;
		transition: none !important;
	}`));
	return styleElement;
}
function withoutTransition(action, synchronous = false) {
	if (typeof document === "undefined") return;
	if (!hasLoaded) {
		hasLoaded = true;
		action();
		return;
	}
	if (typeof process !== "undefined" && process.env.NODE_ENV === "test" || typeof window !== "undefined" && window.__vitest_worker__) {
		action();
		return;
	}
	clearTimeout(timeoutAction);
	clearTimeout(timeoutEnable);
	const style = getStyleElement();
	const disable = () => document.head.appendChild(style);
	const enable = () => {
		if (style.parentNode) document.head.removeChild(style);
	};
	function executeAction() {
		action();
		window.requestAnimationFrame(enable);
	}
	if (typeof window.requestAnimationFrame !== "undefined") {
		disable();
		if (synchronous) executeAction();
		else window.requestAnimationFrame(() => {
			executeAction();
		});
		return;
	}
	disable();
	timeoutAction = window.setTimeout(() => {
		action();
		timeoutEnable = window.setTimeout(enable, 16);
	}, 16);
}
//#endregion
//#region node_modules/mode-watcher/dist/states.svelte.js
var themeColors = box(void 0);
var disableTransitions = box(true);
var synchronousModeChanges = box(false);
var darkClassNames = box([]);
var lightClassNames = box([]);
function createDerivedMode() {
	const current = derived(() => {
		if (!isBrowser) return void 0;
		const derivedMode = userPrefersMode.current === "system" ? systemPrefersMode.current : userPrefersMode.current;
		const sanitizedDarkClassNames = sanitizeClassNames(darkClassNames.current);
		const sanitizedLightClassNames = sanitizeClassNames(lightClassNames.current);
		function update() {
			const htmlEl = document.documentElement;
			const themeColorEl = document.querySelector("meta[name=\"theme-color\"]");
			if (derivedMode === "light") {
				if (sanitizedDarkClassNames.length) htmlEl.classList.remove(...sanitizedDarkClassNames);
				if (sanitizedLightClassNames.length) htmlEl.classList.add(...sanitizedLightClassNames);
				htmlEl.style.colorScheme = "light";
				if (themeColorEl && themeColors.current) themeColorEl.setAttribute("content", themeColors.current.light);
			} else {
				if (sanitizedLightClassNames.length) htmlEl.classList.remove(...sanitizedLightClassNames);
				if (sanitizedDarkClassNames.length) htmlEl.classList.add(...sanitizedDarkClassNames);
				htmlEl.style.colorScheme = "dark";
				if (themeColorEl && themeColors.current) themeColorEl.setAttribute("content", themeColors.current.dark);
			}
		}
		if (disableTransitions.current) withoutTransition(update, synchronousModeChanges.current);
		else update();
		return derivedMode;
	});
	return { get current() {
		return current();
	} };
}
function createDerivedTheme() {
	const current = derived(() => {
		customTheme.current;
		if (!isBrowser) return void 0;
		function update() {
			document.documentElement.setAttribute("data-theme", customTheme.current);
		}
		if (disableTransitions.current) withoutTransition(update, run(() => synchronousModeChanges.current));
		else update();
		return customTheme.current;
	});
	return { get current() {
		return current();
	} };
}
/**
* Derived store that represents the current mode (`"dark"`, `"light"` or `undefined`)
*/
var derivedMode = createDerivedMode();
createDerivedTheme();
//#endregion
//#region node_modules/mode-watcher/dist/mode.js
/** Toggle between light and dark mode */
function toggleMode() {
	userPrefersMode.current = derivedMode.current === "dark" ? "light" : "dark";
}
function defineConfig(config) {
	return config;
}
/** Used to set the mode on initial page load to prevent FOUC */
function setInitialMode({ defaultMode = "system", themeColors, darkClassNames = ["dark"], lightClassNames = [], defaultTheme = "", modeStorageKey = "mode-watcher-mode", themeStorageKey = "mode-watcher-theme" }) {
	const rootEl = document.documentElement;
	const mode = localStorage.getItem(modeStorageKey) ?? defaultMode;
	const theme = localStorage.getItem(themeStorageKey) ?? defaultTheme;
	const light = mode === "light" || mode === "system" && window.matchMedia("(prefers-color-scheme: light)").matches;
	if (light) {
		if (darkClassNames.length) rootEl.classList.remove(...darkClassNames.filter(Boolean));
		if (lightClassNames.length) rootEl.classList.add(...lightClassNames.filter(Boolean));
	} else {
		if (lightClassNames.length) rootEl.classList.remove(...lightClassNames.filter(Boolean));
		if (darkClassNames.length) rootEl.classList.add(...darkClassNames.filter(Boolean));
	}
	rootEl.style.colorScheme = light ? "light" : "dark";
	if (themeColors) {
		const themeMetaEl = document.querySelector("meta[name=\"theme-color\"]");
		if (themeMetaEl) themeMetaEl.setAttribute("content", mode === "light" ? themeColors.light : themeColors.dark);
	}
	if (theme) {
		rootEl.setAttribute("data-theme", theme);
		localStorage.setItem(themeStorageKey, theme);
	}
	localStorage.setItem(modeStorageKey, mode);
}
//#endregion
//#region node_modules/mode-watcher/dist/components/mode-watcher-lite.svelte
function Mode_watcher_lite($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { themeColors } = $$props;
		if (themeColors) $$renderer.push(`<!--[0--><meta name="theme-color"${attr("content", themeColors.dark)}/>`);
		else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]-->`);
	});
}
//#endregion
//#region node_modules/mode-watcher/dist/components/mode-watcher-full.svelte
function Mode_watcher_full($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { trueNonce = "", initConfig, themeColors } = $$props;
		head("1funsus", $$renderer, ($$renderer) => {
			if (themeColors) $$renderer.push(`<!--[0--><meta name="theme-color"${attr("content", themeColors.dark)}/>`);
			else $$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--]--> ${html(`<script${trueNonce ? ` nonce=${trueNonce}` : ""}>(` + setInitialMode.toString() + `)(` + JSON.stringify(initConfig) + `);<\/script>`)}`);
		});
	});
}
//#endregion
//#region node_modules/mode-watcher/dist/components/mode-watcher.svelte
function Mode_watcher($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { track = true, defaultMode = "system", themeColors: themeColorsProp, disableTransitions: disableTransitionsProp = true, darkClassNames: darkClassNamesProp = ["dark"], lightClassNames: lightClassNamesProp = [], defaultTheme = "", nonce = "", themeStorageKey: themeStorageKeyProp = "mode-watcher-theme", modeStorageKey: modeStorageKeyProp = "mode-watcher-mode", disableHeadScriptInjection = false, synchronousModeChanges: synchronousModeChangesProp = false } = $$props;
		modeStorageKey.current = modeStorageKeyProp;
		themeStorageKey.current = themeStorageKeyProp;
		darkClassNames.current = darkClassNamesProp;
		lightClassNames.current = lightClassNamesProp;
		disableTransitions.current = disableTransitionsProp;
		themeColors.current = themeColorsProp;
		synchronousModeChanges.current = synchronousModeChangesProp;
		const initConfig = defineConfig({
			defaultMode,
			themeColors: themeColorsProp,
			darkClassNames: darkClassNamesProp,
			lightClassNames: lightClassNamesProp,
			defaultTheme,
			modeStorageKey: modeStorageKeyProp,
			themeStorageKey: themeStorageKeyProp
		});
		const trueNonce = derived(() => typeof window === "undefined" ? nonce : "");
		if (disableHeadScriptInjection) {
			$$renderer.push("<!--[0-->");
			Mode_watcher_lite($$renderer, { themeColors: themeColors.current });
		} else {
			$$renderer.push("<!--[-1-->");
			Mode_watcher_full($$renderer, {
				trueNonce: trueNonce(),
				initConfig,
				themeColors: themeColors.current
			});
		}
		$$renderer.push(`<!--]-->`);
	});
}
//#endregion
//#region node_modules/@lucide/svelte/dist/icons/circle-user-round.svelte
function Circle_user_round($$renderer, $$props) {
	let { $$slots, $$events, ...props } = $$props;
	Icon($$renderer, spread_props([props, { icon: {
		"name": "circle-user-round",
		"size": 24,
		"node": [
			["path", { "d": "M17.925 20.056a6 6 0 0 0-11.851.001" }],
			["circle", {
				"cx": "12",
				"cy": "11",
				"r": "4"
			}],
			["circle", {
				"cx": "12",
				"cy": "12",
				"r": "10"
			}]
		],
		"aliases": ["user-circle-2"]
	} }]));
}
//#endregion
//#region node_modules/@lucide/svelte/dist/icons/clipboard-pen.svelte
function Clipboard_pen($$renderer, $$props) {
	let { $$slots, $$events, ...props } = $$props;
	Icon($$renderer, spread_props([props, { icon: {
		"name": "clipboard-pen",
		"size": 24,
		"node": [
			["path", { "d": "M16 4h2a2 2 0 0 1 2 2v2" }],
			["path", { "d": "M21.34 15.664a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z" }],
			["path", { "d": "M8 22H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" }],
			["rect", {
				"x": "8",
				"y": "2",
				"width": "8",
				"height": "4",
				"rx": "1"
			}]
		],
		"aliases": ["clipboard-edit"]
	} }]));
}
//#endregion
//#region node_modules/@lucide/svelte/dist/icons/compass.svelte
function Compass($$renderer, $$props) {
	let { $$slots, $$events, ...props } = $$props;
	Icon($$renderer, spread_props([props, { icon: {
		"name": "compass",
		"size": 24,
		"node": [["circle", {
			"cx": "12",
			"cy": "12",
			"r": "10"
		}], ["path", { "d": "m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z" }]]
	} }]));
}
//#endregion
//#region node_modules/@lucide/svelte/dist/icons/face-grinning.svelte
function Face_grinning($$renderer, $$props) {
	let { $$slots, $$events, ...props } = $$props;
	Icon($$renderer, spread_props([props, { icon: {
		"name": "face-grinning",
		"size": 24,
		"node": [
			["path", { "d": "M15 10V9" }],
			["path", { "d": "M7.084 14.302a5.12 5.12 0 009.833 0 .24.24 0 00-.235-.302H7.32a.24.24 0 00-.235.302" }],
			["path", { "d": "M9 10V9" }],
			["circle", {
				"cx": "12",
				"cy": "12",
				"r": "10"
			}]
		],
		"aliases": ["laugh"]
	} }]));
}
//#endregion
//#region node_modules/@lucide/svelte/dist/icons/face-neutral.svelte
function Face_neutral($$renderer, $$props) {
	let { $$slots, $$events, ...props } = $$props;
	Icon($$renderer, spread_props([props, { icon: {
		"name": "face-neutral",
		"size": 24,
		"node": [
			["path", { "d": "M15 10V9" }],
			["path", { "d": "M8 16h8" }],
			["path", { "d": "M9 10V9" }],
			["circle", {
				"cx": "12",
				"cy": "12",
				"r": "10"
			}]
		],
		"aliases": ["meh"]
	} }]));
}
//#endregion
//#region node_modules/@lucide/svelte/dist/icons/house.svelte
function House($$renderer, $$props) {
	let { $$slots, $$events, ...props } = $$props;
	Icon($$renderer, spread_props([props, { icon: {
		"name": "house",
		"size": 24,
		"node": [["path", { "d": "M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" }], ["path", { "d": "M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" }]],
		"aliases": ["home"]
	} }]));
}
//#endregion
//#region node_modules/@lucide/svelte/dist/icons/messages-square.svelte
function Messages_square($$renderer, $$props) {
	let { $$slots, $$events, ...props } = $$props;
	Icon($$renderer, spread_props([props, { icon: {
		"name": "messages-square",
		"size": 24,
		"node": [["path", { "d": "M16 10a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 14.286V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" }], ["path", { "d": "M20 9a2 2 0 0 1 2 2v10.286a.71.71 0 0 1-1.212.502l-2.202-2.202A2 2 0 0 0 17.172 19H10a2 2 0 0 1-2-2v-1" }]]
	} }]));
}
//#endregion
//#region node_modules/@lucide/svelte/dist/icons/moon.svelte
function Moon($$renderer, $$props) {
	let { $$slots, $$events, ...props } = $$props;
	Icon($$renderer, spread_props([props, { icon: {
		"name": "moon",
		"size": 24,
		"node": [["path", { "d": "M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401" }]]
	} }]));
}
//#endregion
//#region node_modules/@lucide/svelte/dist/icons/park.svelte
function Park($$renderer, $$props) {
	let { $$slots, $$events, ...props } = $$props;
	Icon($$renderer, spread_props([props, { icon: {
		"name": "park",
		"size": 24,
		"node": [
			["path", { "d": "M12 18h10" }],
			["path", { "d": "M13.248 9.998A4.5 4.5 0 0 0 11.75 8.6V8a1 1 0 0 0-7.5 0 4.9 4.9 0 0 0 2.25 9H8" }],
			["path", { "d": "m15 14-2 6" }],
			["path", { "d": "m19 14 2 6" }],
			["path", { "d": "M21 14h-8" }],
			["path", { "d": "M8 20v-5.922a2 2 0 0 0-.586-1.414L6.5 11.75" }],
			["path", { "d": "M9.205 12.795 8 14" }],
			["circle", {
				"cx": "19",
				"cy": "6",
				"r": "2"
			}]
		]
	} }]));
}
//#endregion
//#region node_modules/@lucide/svelte/dist/icons/sun.svelte
function Sun($$renderer, $$props) {
	let { $$slots, $$events, ...props } = $$props;
	Icon($$renderer, spread_props([props, { icon: {
		"name": "sun",
		"size": 24,
		"node": [
			["circle", {
				"cx": "12",
				"cy": "12",
				"r": "4"
			}],
			["path", { "d": "M12 2v2" }],
			["path", { "d": "M12 20v2" }],
			["path", { "d": "m4.93 4.93 1.41 1.41" }],
			["path", { "d": "m17.66 17.66 1.41 1.41" }],
			["path", { "d": "M2 12h2" }],
			["path", { "d": "M20 12h2" }],
			["path", { "d": "m6.34 17.66-1.41 1.41" }],
			["path", { "d": "m19.07 4.93-1.41 1.41" }]
		]
	} }]));
}
//#endregion
//#region node_modules/@lucide/svelte/dist/icons/user-group.svelte
function User_group($$renderer, $$props) {
	let { $$slots, $$events, ...props } = $$props;
	Icon($$renderer, spread_props([props, { icon: {
		"name": "user-group",
		"size": 24,
		"node": [
			["path", { "d": "M17 21v-1a2 2 0 00-2-2H9a2 2 0 00-2 2v1" }],
			["path", { "d": "M19 10h1a2 2 0 012 2v1" }],
			["path", { "d": "M5 10H4a2 2 0 00-2 2v1" }],
			["circle", {
				"cx": "12",
				"cy": "11",
				"r": "3"
			}],
			["circle", {
				"cx": "18",
				"cy": "4",
				"r": "2"
			}],
			["circle", {
				"cx": "6",
				"cy": "4",
				"r": "2"
			}]
		]
	} }]));
}
//#endregion
//#region src/lib/goofy/goofyMode.svelte.ts
var enabled = false;
var goofyImageSources = [];
var originalSources = /* @__PURE__ */ new WeakMap();
var observer;
function getRandomGoofyImage() {
	return goofyImageSources[Math.floor(Math.random() * goofyImageSources.length)];
}
function goofyifyImage(image) {
	if (goofyImageSources.length === 0) return;
	if (!originalSources.has(image)) originalSources.set(image, image.src);
	if (!image.dataset.goofy) {
		image.src = getRandomGoofyImage();
		image.dataset.goofy = "true";
	}
}
function goofyifyImages() {
	document.querySelectorAll("img").forEach(goofyifyImage);
}
function restoreImages() {
	document.querySelectorAll("img").forEach((image) => {
		const original = originalSources.get(image);
		if (original) image.src = original;
		delete image.dataset.goofy;
	});
}
function startObserver() {
	if (observer || typeof document === "undefined") return;
	observer = new MutationObserver((mutations) => {
		if (!enabled) return;
		for (const mutation of mutations) for (const node of mutation.addedNodes) {
			if (!(node instanceof Element)) continue;
			if (node instanceof HTMLImageElement) goofyifyImage(node);
			node.querySelectorAll("img").forEach(goofyifyImage);
		}
	});
	observer.observe(document.body, {
		childList: true,
		subtree: true
	});
}
function apply() {
	if (typeof document === "undefined") return;
	if (enabled) {
		goofyifyImages();
		startObserver();
	} else {
		restoreImages();
		observer?.disconnect();
		observer = void 0;
	}
}
function initialize(imageSources) {
	if (typeof window === "undefined") return;
	enabled = false;
	goofyImageSources = imageSources;
	requestAnimationFrame(apply);
}
function toggle() {
	enabled = !enabled;
	apply();
}
function set(value) {
	enabled = value;
	apply();
}
var goofyMode = {
	get enabled() {
		return enabled;
	},
	toggle,
	set,
	initialize
};
//#endregion
//#region src/routes/+layout.svelte
function link($$renderer, { label, href, icon, noHover }) {
	const Icon = icon;
	$$renderer.push(`<li class="grow"><a${attr_class(clsx(cn("flex items-center gap-1 border-b-2 border-transparent px-2 py-3 marker:hidden  lg:p-4 ", {
		"border-accent": page.url.pathname === href,
		"hover:bg-[#199619bf]": !noHover
	})))}${attr("href", href)}>`);
	if (icon) {
		$$renderer.push("<!--[0-->");
		if (Icon) {
			$$renderer.push("<!--[-->");
			Icon($$renderer, {
				size: 15,
				class: "inline"
			});
			$$renderer.push("<!--]-->");
		} else {
			$$renderer.push("<!--[!-->");
			$$renderer.push("<!--]-->");
		}
	} else $$renderer.push("<!--[-1-->");
	$$renderer.push(`<!--]--> ${escape_html(label)}</a></li>`);
}
function dropdown($$renderer, { label, href, items, icon }) {
	const Icon = icon;
	const id = `dropdown-${Math.random().toString(36).slice(2)}`;
	$$renderer.push(`<div class="group/dd relative hidden lg:block"><a type="button"${attr("href", href)}${attr_class(clsx(cn("flex items-center gap-1 border-b-2 border-transparent px-0 py-3 marker:hidden hover:bg-[#199619bf] lg:p-4", { "border-accent": page.url.pathname === href })))} aria-haspopup="true">`);
	if (icon) {
		$$renderer.push("<!--[0-->");
		if (Icon) {
			$$renderer.push("<!--[-->");
			Icon($$renderer, {
				size: 15,
				class: "inline"
			});
			$$renderer.push("<!--]-->");
		} else {
			$$renderer.push("<!--[!-->");
			$$renderer.push("<!--]-->");
		}
	} else $$renderer.push("<!--[-1-->");
	$$renderer.push(`<!--]--> ${escape_html(label)} `);
	Chevron_down($$renderer, { size: 15 });
	$$renderer.push(`<!----></a> <div class="invisible absolute top-full left-0 z-20 pt-3 opacity-0 transition-opacity duration-200 group-focus-within/dd:visible group-focus-within/dd:opacity-100 group-hover/dd:visible group-hover/dd:opacity-100"><ul class="min-w-50 rounded-xl border border-white/10 bg-black/80 p-2 text-white backdrop-blur"><!--[-->`);
	const each_array = ensure_array_like(items);
	for (let i = 0, $$length = each_array.length; i < $$length; i++) {
		let item = each_array[i];
		$$renderer.push(`<li><a${attr("href", item.href)} class="flex items-center rounded-md px-3 py-2 text-sm font-normal text-white/90 hover:bg-[#199619bf] hover:text-white">${escape_html(item.label)}</a></li>`);
	}
	$$renderer.push(`<!--]--></ul></div></div> <div class="contents lg:hidden"><label${attr("for", id)} class="dropdown-menu-toggle flex items-center hover:bg-[#199619bf] svelte-12qhfyh">`);
	link($$renderer, {
		href,
		label,
		icon,
		noHover: true
	});
	$$renderer.push(`<!----> `);
	Chevron_right($$renderer, {});
	$$renderer.push(`<!----></label> <input${attr("id", id)} type="checkbox" class="dropdown-menu-toggle hidden svelte-12qhfyh"/> <div class="dropdown-menu hidden pl-2 text-sm svelte-12qhfyh"><!--[-->`);
	const each_array_1 = ensure_array_like(items);
	for (let i = 0, $$length = each_array_1.length; i < $$length; i++) {
		let item = each_array_1[i];
		link($$renderer, {
			href: item.href,
			label: item.label
		});
	}
	$$renderer.push(`<!--]--></div></div>`);
}
function _layout($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { children, data } = $$props;
		let fileState = {
			backgrounds: [],
			goofyImages: [],
			images: [],
			pdfs: [],
			refetch: async () => {
				await getFiles().refresh();
				const files = await getFiles();
				fileState.backgrounds = files.filter((f) => f.type === "backgrounds");
				fileState.goofyImages = files.filter((f) => f.type === "goofyImages");
				fileState.images = files.filter((f) => f.type === "images");
				fileState.pdfs = files.filter((f) => f.type === "pdfs");
			}
		};
		setFileContext(fileState);
		var seededRand, backdrop, manageItems;
		var $$promises = $$renderer.run([() => fileState.refetch(), () => {
			seededRand = mulberry32(data.seed);
			backdrop = derived(() => !goofyMode.enabled || fileState.goofyImages.length === 0 ? fileState.backgrounds[Math.floor(seededRand() * fileState.backgrounds.length)] : fileState.goofyImages[Math.floor(seededRand() * fileState.goofyImages.length)]);
			manageItems = derived(() => {
				let items = [];
				if (data.canCreateTrips) items.push({
					label: "Manage Trips",
					href: "/manage/trips"
				});
				if (data.canViewUsers) items.push({
					label: "Manage Users",
					href: "/manage/users"
				});
				if (data.canCreatePages) items.push({
					label: "Manage Pages",
					href: "/manage/pages"
				});
				if (data.canUploadFiles) items.push({
					label: "Manage Files",
					href: "/manage/files"
				});
				return items;
			});
		}]);
		head("12qhfyh", $$renderer, ($$renderer) => {
			$$renderer.title(($$renderer) => {
				$$renderer.push(`<title>Rpi Outing Trips</title>`);
			});
			$$renderer.push(`<link rel="icon" href="/ROC_favicon.png"/>`);
		});
		Mode_watcher($$renderer, { defaultMode: "dark" });
		$$renderer.push(`<!----> <header class="dark flex flex-wrap items-center border-b bg-background px-6 py-2 lg:px-16 lg:py-0"><div class="flex flex-1 items-center justify-between"><a href="/"><img style="min-width:48px;" class="h-12" alt="logo" src="/logo.png"/></a></div> <label for="menu-toggle" class="pointer-cursor block lg:hidden"><svg class="fill-current text-foreground" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20"><title>menu</title><path d="M0 3h20v2H0V3zm0 6h20v2H0V9zm0 6h20v2H0v-2z"></path></svg></label> <input class="hidden svelte-12qhfyh" type="checkbox" id="menu-toggle"/> <div class="hidden w-full lg:flex lg:w-auto lg:items-center svelte-12qhfyh" id="menu"><nav><ul class="items-center justify-between pt-4 text-sm leading-[25px] font-normal text-foreground lg:flex lg:pt-0">`);
		link($$renderer, {
			href: "/",
			label: "Home",
			icon: House
		});
		$$renderer.push(`<!----> `);
		$$renderer.async_block([$$promises[1]], ($$renderer) => {
			if (data.paths["activity"]) {
				$$renderer.push("<!--[0-->");
				$$renderer.async_block([$$promises[1]], ($$renderer) => {
					dropdown($$renderer, {
						label: "Activities",
						href: void 0,
						icon: Compass,
						items: data.paths["activity"].map((path) => ({
							label: path.title,
							href: path.link ? path.path : `/activities/${path.path}`
						}))
					});
				});
			} else $$renderer.push("<!--[-1-->");
		});
		$$renderer.push(`<!--]--> `);
		$$renderer.async_block([$$promises[1]], ($$renderer) => {
			if (data.paths["club"]) {
				$$renderer.push("<!--[0-->");
				$$renderer.async_block([$$promises[1]], ($$renderer) => {
					dropdown($$renderer, {
						label: "Club",
						href: void 0,
						icon: User_group,
						items: data.paths["club"].map((path) => ({
							label: path.title,
							href: path.link ? path.path : `/club/${path.path}`
						}))
					});
				});
			} else $$renderer.push("<!--[-1-->");
		});
		$$renderer.push(`<!--]--> `);
		$$renderer.async_block([$$promises[1]], ($$renderer) => {
			if (data.paths["social"]) {
				$$renderer.push("<!--[0-->");
				$$renderer.async_block([$$promises[1]], ($$renderer) => {
					dropdown($$renderer, {
						label: "Social Media",
						href: void 0,
						icon: Messages_square,
						items: data.paths["social"].map((path) => ({
							label: path.title,
							href: path.path
						}))
					});
				});
			} else $$renderer.push("<!--[-1-->");
		});
		$$renderer.push(`<!--]--> `);
		link($$renderer, {
			href: "/trip",
			label: "Trips",
			icon: Park
		});
		$$renderer.push(`<!----> `);
		$$renderer.async_block([$$promises[1]], ($$renderer) => {
			if (manageItems().length > 0) {
				$$renderer.push("<!--[0-->");
				$$renderer.async_block([$$promises[1]], ($$renderer) => {
					dropdown($$renderer, {
						label: "Manage",
						icon: Clipboard_pen,
						href: void 0,
						items: manageItems()
					});
				});
			} else $$renderer.push("<!--[-1-->");
		});
		$$renderer.push(`<!--]--> `);
		$$renderer.async_block([$$promises[1]], ($$renderer) => {
			if (data.user) {
				$$renderer.push(`<!--[0--><form class="flex flex-1 items-center justify-between pr-2" method="post" action="/login/?/signOut">`);
				Button($$renderer, {
					style: "margin-top: 10px; margin-bottom: 8px;",
					variant: "outline",
					type: "submit",
					children: ($$renderer) => {
						$$renderer.push(`<!---->Sign out`);
					},
					$$slots: { default: true }
				});
				$$renderer.push(`<!----></form>`);
			} else {
				$$renderer.push("<!--[-1-->");
				link($$renderer, {
					href: "/login",
					label: "Login/Register"
				});
			}
		});
		$$renderer.push(`<!--]--> `);
		Button($$renderer, {
			class: "bg-card",
			onclick: toggleMode,
			variant: "outline",
			size: "icon",
			children: ($$renderer) => {
				Sun($$renderer, { class: "h-[1.2rem] w-[1.2rem] scale-100 rotate-0 transition-all! dark:scale-0 dark:-rotate-90" });
				$$renderer.push(`<!----> `);
				Moon($$renderer, { class: "absolute h-[1.2rem] w-[1.2rem] scale-0 rotate-90 transition-all! dark:scale-100 dark:rotate-0" });
				$$renderer.push(`<!----> <span class="sr-only">Toggle theme</span>`);
			},
			$$slots: { default: true }
		});
		$$renderer.push(`<!----> `);
		Button($$renderer, {
			href: "/profile",
			class: "ml-2",
			variant: "outline",
			size: "icon",
			children: ($$renderer) => {
				Circle_user_round($$renderer, {});
			},
			$$slots: { default: true }
		});
		$$renderer.push(`<!----> `);
		$$renderer.async_block([$$promises[1]], ($$renderer) => {
			Button($$renderer, {
				class: "ml-2",
				title: "Turn on Goofy mode",
				variant: "outline",
				size: "icon",
				onclick: () => goofyMode.toggle(),
				children: ($$renderer) => {
					$$renderer.async_block([$$promises[1]], ($$renderer) => {
						if (goofyMode.enabled) {
							$$renderer.push("<!--[0-->");
							Face_neutral($$renderer, {});
						} else {
							$$renderer.push("<!--[-1-->");
							Face_grinning($$renderer, {});
						}
					});
					$$renderer.push(`<!--]-->`);
				},
				$$slots: { default: true }
			});
		});
		$$renderer.push(`</ul></nav></div></header> `);
		$$renderer.async([$$promises[1]], ($$renderer) => {
			$$renderer.push(`<div class="height-full w-full grow overflow-y-auto p-5 lg:p-10"${attr_style(`background-image: url(${stringify(backdrop()?.url)}); background-size: cover; background-position: center; `)}>`);
			children($$renderer);
			$$renderer.push(`<!----></div>`);
		});
	});
}
//#endregion
export { _layout as default };

//# sourceMappingURL=_layout.svelte.js.map