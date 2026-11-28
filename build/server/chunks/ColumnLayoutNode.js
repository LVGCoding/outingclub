import { g as __commonJSMin } from "./auth.js";
import { C as getContext, Nt as attr, Pt as clsx, S as getAllContexts, T as setContext, Ut as escape_html, a as bind_props, c as ensure_array_like, g as store_get, h as spread_props, i as await_block, n as attr_style, o as derived, t as attr_class, v as stringify, y as unsubscribe_stores } from "./server2.js";
import { n as onDestroy, r as tick, t as mount } from "./index-server2.js";
import { et as writable, n as Input, t as Label } from "./label.js";
import { n as buttonVariants, r as cn$2, t as Button } from "./button.js";
import { n as cn$3 } from "./utils.js";
import "./button2.js";
import { n as Radio_group_item, t as Radio_group } from "./radio-group.js";
import { n as Popover_trigger, r as Popover_content, t as Popover } from "./popover.js";
import "./input.js";
import { n as Field_label, t as Field } from "./field.js";
//#region node_modules/lexical/Lexical.prod.mjs
/**
* Copyright (c) Meta Platforms, Inc. and affiliates.
*
* This source code is licensed under the MIT license found in the
* LICENSE file in the root directory of this source tree.
*
*/
function t(t, ...e) {
	const n = new URL("https://lexical.dev/docs/error"), r = new URLSearchParams();
	r.append("code", t);
	for (const t of e) r.append("v", t);
	throw n.search = r.toString(), Error(`Minified Lexical error #${t}; visit ${n.toString()} for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`);
}
function e(t, ...e) {
	const n = new URL("https://lexical.dev/docs/error"), r = new URLSearchParams();
	r.append("code", t);
	for (const t of e) r.append("v", t);
	n.search = r.toString(), console.warn(`Minified Lexical warning #${t}; visit ${n.toString()} for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`);
}
var n = "undefined" != typeof window && void 0 !== window.document && void 0 !== window.document.createElement;
var r = n && "documentMode" in document ? document.documentMode : null;
var i = n && /Mac|iPod|iPhone|iPad/.test(navigator.platform);
var o$1 = n && /^(?!.*Seamonkey)(?=.*Firefox).*/i.test(navigator.userAgent);
var s$3 = !(!n || !("InputEvent" in window) || r) && "getTargetRanges" in new window.InputEvent("input");
var l$1 = n && /Version\/[\d.]+.*Safari/.test(navigator.userAgent);
var c$1 = n && /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;
var a = n && /Android/.test(navigator.userAgent);
var u$1 = n && /^(?=.*Chrome).*/i.test(navigator.userAgent);
var f$1 = n && a && u$1;
var d$2 = n && /AppleWebKit\/[\d.]+/.test(navigator.userAgent) && i && !u$1;
var h$1 = 0;
var g$3 = 1;
var _$3 = 2;
var N$1 = 1;
var b$3 = 2;
var w$3 = 3;
var E$4 = 4;
var O$4 = 5;
var M$3 = 6;
var A$3 = l$1 || c$1 || d$2 ? "\xA0" : "​";
var P$2 = "\n\n";
var D$5 = o$1 ? "\xA0" : A$3;
var F$4 = "֑-߿יִ-﷽ﹰ-ﻼ";
var L$2 = "A-Za-zÀ-ÖØ-öø-ʸ̀-֐ࠀ-῿‎Ⰰ-﬜︀-﹯﻽-￿";
new RegExp("^[^" + L$2 + "]*[" + F$4 + "]");
new RegExp("^[^" + F$4 + "]*[" + L$2 + "]");
var z$4 = {
	bold: 1,
	capitalize: 1024,
	code: 16,
	highlight: 128,
	italic: 2,
	lowercase: 256,
	strikethrough: 4,
	subscript: 32,
	superscript: 64,
	underline: 8,
	uppercase: 512
};
var R$4 = {
	directionless: 1,
	unmergeable: 2
};
var B$3 = {
	center: 2,
	end: 6,
	justify: 4,
	left: 1,
	right: 3,
	start: 5
};
var W$6 = {
	[b$3]: "center",
	[M$3]: "end",
	[E$4]: "justify",
	[N$1]: "left",
	[w$3]: "right",
	[O$4]: "start"
};
var J$5 = {
	normal: 0,
	segmented: 2,
	token: 1
};
var j$4 = {
	[h$1]: "normal",
	[_$3]: "segmented",
	[g$3]: "token"
};
var U$3 = "$config";
function V$6(t, e, n, r, i, o) {
	let s = t.getFirstChild();
	for (; null !== s;) {
		const t = s.__key;
		s.__parent === e && (Oi(s) && V$6(s, t, n, r, i, o), n.has(t) || o.delete(t), i.push(t)), s = s.getNextSibling();
	}
}
var Y$6 = !1;
var q$5 = 0;
function H$6(t) {
	q$5 = t.timeStamp;
}
function G$5(t, e, n) {
	const r = "BR" === t.nodeName, i = e.__lexicalLineBreak;
	return i && (t === i || r && t.previousSibling === i) || r && void 0 !== Oo(t, n);
}
function X$5(t, e, n) {
	const r = ks(hs(n));
	let i = null, o = null;
	null !== r && r.anchorNode === t && (i = r.anchorOffset, o = r.focusOffset);
	const s = t.nodeValue;
	null !== s && Jo(e, s, i, o, !1);
}
function Q$7(t, e, n) {
	if (Nr(t)) {
		const e = t.anchor.getNode();
		if (e.is(n) && t.format !== e.getFormat()) return !1;
	}
	return yo(e) && n.isAttached();
}
function Z$7(t, e, n, r) {
	for (let i = t; i && !Ws(i); i = ss(i)) {
		const t = Oo(i, e);
		if (void 0 !== t) {
			const e = wo(t, n);
			if (e) return Pi(e) || !ws(i) ? void 0 : [i, e];
		} else if (i === r) return [r, Fo(n)];
	}
}
function tt$5(t, e, n) {
	Y$6 = !0;
	const r = performance.now() - q$5 > 100;
	try {
		Ni(t, () => {
			const i = jr() || function(t) {
				return t.getEditorState().read(() => {
					const t = jr();
					return null !== t ? t.clone() : null;
				});
			}(t), s = /* @__PURE__ */ new Map(), l = t.getRootElement(), c = t._editorState, a = t._blockCursorElement;
			let u = !1, f = "";
			for (let n = 0; n < e.length; n++) {
				const d = e[n], h = d.type, g = d.target, _ = Z$7(g, t, c, l);
				if (!_) continue;
				const [p, y] = _;
				if ("characterData" === h) r && _r(y) && yo(g) && Q$7(i, g, y) && X$5(g, y, t);
				else if ("childList" === h) {
					u = !0;
					const e = d.addedNodes;
					for (let n = 0; n < e.length; n++) {
						const r = e[n], i = Eo(r), s = r.parentNode;
						if (null != s && r !== a && null === i && !G$5(r, s, t)) {
							if (o$1) {
								const t = (ws(r) ? r.innerText : null) || r.nodeValue;
								t && (f += t);
							}
							s.removeChild(r);
						}
					}
					const n = d.removedNodes, r = n.length;
					if (r > 0) {
						let e = 0;
						for (let i = 0; i < r; i++) {
							const r = n[i];
							(G$5(r, g, t) || a === r) && (g.appendChild(r), e++);
						}
						r !== e && s.set(p, y);
					}
				}
			}
			if (s.size > 0) for (const [e, n] of s) n.reconcileObservedMutation(e, t);
			const d = n.takeRecords();
			if (d.length > 0) {
				for (let e = 0; e < d.length; e++) {
					const n = d[e], r = n.addedNodes, i = n.target;
					for (let e = 0; e < r.length; e++) {
						const n = r[e], o = n.parentNode;
						null == o || "BR" !== n.nodeName || G$5(n, i, t) || o.removeChild(n);
					}
				}
				n.takeRecords();
			}
			null !== i && (u && Lo(i), o$1 && rs(t) && i.insertRawText(f));
		});
	} finally {
		Y$6 = !1;
	}
}
function et$4(t) {
	const e = t._observer;
	if (null !== e) tt$5(t, e.takeRecords(), e);
}
function nt$5(t) {
	(function(t) {
		0 === q$5 && hs(t).addEventListener("textInput", H$6, !0);
	})(t), t._observer = new MutationObserver((e, n) => {
		tt$5(t, e, n);
	});
}
var rt$4 = class {
	key;
	parse;
	unparse;
	isEqual;
	defaultValue;
	constructor(t, e) {
		this.key = t, this.parse = e.parse.bind(e), this.unparse = (e.unparse || ht$5).bind(e), this.isEqual = (e.isEqual || Object.is).bind(e), this.defaultValue = this.parse(void 0);
	}
};
function it$5(t, e) {
	return new rt$4(t, e);
}
function ot$4(t, e, n = "latest") {
	const r = ("latest" === n ? t.getLatest() : t).__state;
	return r ? r.getValue(e) : e.defaultValue;
}
function lt$3(t, e, n) {
	let r;
	if (ai(), "function" == typeof n) {
		const i = t.getLatest(), o = ot$4(i, e);
		if (r = n(o), e.isEqual(o, r)) return i;
	} else r = n;
	const i = t.getWritable();
	return ut$2(i).updateFromKnown(e, r), i;
}
function ct$2(t) {
	const e = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Set();
	for (let r = "function" == typeof t ? t : t.replace; r.prototype && void 0 !== r.prototype.getType; r = Object.getPrototypeOf(r)) {
		const { ownNodeConfig: t } = js(r);
		if (t && t.stateConfigs) for (const r of t.stateConfigs) {
			let t;
			"stateConfig" in r ? (t = r.stateConfig, r.flat && n.add(t.key)) : t = r, e.set(t.key, t);
		}
	}
	return {
		flatKeys: n,
		sharedConfigMap: e
	};
}
var at$4 = class at$4 {
	node;
	knownState;
	unknownState;
	sharedNodeState;
	size;
	constructor(t, e, n = void 0, r = /* @__PURE__ */ new Map(), i = void 0) {
		this.node = t, this.sharedNodeState = e, this.unknownState = n, this.knownState = r;
		const { sharedConfigMap: o } = this.sharedNodeState, s = void 0 !== i ? i : function(t, e, n) {
			let r = n.size;
			if (e) for (const i in e) {
				const e = t.get(i);
				e && n.has(e) || r++;
			}
			return r;
		}(o, n, r);
		this.size = s;
	}
	getValue(t) {
		const e = this.knownState.get(t);
		if (void 0 !== e) return e;
		this.sharedNodeState.sharedConfigMap.set(t.key, t);
		let n = t.defaultValue;
		if (this.unknownState && t.key in this.unknownState) {
			const e = this.unknownState[t.key];
			void 0 !== e && (n = t.parse(e)), this.updateFromKnown(t, n);
		}
		return n;
	}
	getInternalState() {
		return [this.unknownState, this.knownState];
	}
	toJSON() {
		const t = { ...this.unknownState }, e = {};
		for (const [e, n] of this.knownState) e.isEqual(n, e.defaultValue) ? delete t[e.key] : t[e.key] = e.unparse(n);
		for (const n of this.sharedNodeState.flatKeys) n in t && (e[n] = t[n], delete t[n]);
		return dt$3(t) && (e.$ = t), e;
	}
	getWritable(t) {
		if (this.node === t) return this;
		const { sharedNodeState: e, unknownState: n } = this, r = new Map(this.knownState);
		return new at$4(t, e, function(t, e, n) {
			let r;
			if (n) for (const [i, o] of Object.entries(n)) {
				const n = t.get(i);
				n ? e.has(n) || e.set(n, n.parse(o)) : (r = r || {}, r[i] = o);
			}
			return r;
		}(e.sharedConfigMap, r, n), r, this.size);
	}
	updateFromKnown(t, e) {
		const n = t.key;
		this.sharedNodeState.sharedConfigMap.set(n, t);
		const { knownState: r, unknownState: i } = this;
		r.has(t) || i && n in i || (i && (delete i[n], this.unknownState = dt$3(i)), this.size++), r.set(t, e);
	}
	updateFromUnknown(t, e) {
		const n = this.sharedNodeState.sharedConfigMap.get(t);
		n ? this.updateFromKnown(n, n.parse(e)) : (this.unknownState = this.unknownState || {}, t in this.unknownState || this.size++, this.unknownState[t] = e);
	}
	updateFromJSON(t) {
		const { knownState: e } = this;
		for (const t of e.keys()) e.set(t, t.defaultValue);
		if (this.size = e.size, this.unknownState = void 0, t) for (const [e, n] of Object.entries(t)) this.updateFromUnknown(e, n);
	}
};
function ut$2(t) {
	const e = t.getWritable(), n = e.__state ? e.__state.getWritable(e) : new at$4(e, ft$4(e));
	return e.__state = n, n;
}
function ft$4(t) {
	return t.__state ? t.__state.sharedNodeState : io(Ds(), t.getType()).sharedNodeState;
}
function dt$3(t) {
	if (t) for (const e in t) return t;
}
function ht$5(t) {
	return t;
}
function gt$4(t, e, n) {
	for (const [r, i] of e.knownState) {
		if (t.has(r.key)) continue;
		t.add(r.key);
		const e = n ? n.getValue(r) : r.defaultValue;
		if (e !== i && !r.isEqual(e, i)) return !0;
	}
	return !1;
}
function _t$4(t, e, n) {
	const { unknownState: r } = e, i = n ? n.unknownState : void 0;
	if (r) for (const [e, n] of Object.entries(r)) {
		if (t.has(e)) continue;
		t.add(e);
		if (n !== (i ? i[e] : void 0)) return !0;
	}
	return !1;
}
function pt$4(t, e) {
	const n = t.__state;
	return n && n.node === t ? n.getWritable(e) : n;
}
function yt$5(t, e) {
	const n = t.__mode, r = t.__format, i = t.__style, o = e.__mode, s = e.__format, l = e.__style, c = t.__state, a = e.__state;
	return (null === n || n === o) && (null === r || r === s) && (null === i || i === l) && (null === t.__state || c === a || function(t, e) {
		if (t === e) return !0;
		if (t && e && t.size !== e.size) return !1;
		const n = /* @__PURE__ */ new Set();
		return !(t && gt$4(n, t, e) || e && gt$4(n, e, t) || t && _t$4(n, t, e) || e && _t$4(n, e, t));
	}(c, a));
}
function mt$2(t, e) {
	const n = t.mergeWithSibling(e), r = di()._normalizedNodes;
	return r.add(t.__key), r.add(e.__key), n;
}
function xt$5(t) {
	let e, n, r = t;
	if ("" !== r.__text || !r.isSimpleText() || r.isUnmergeable()) {
		for (; null !== (e = r.getPreviousSibling()) && _r(e) && e.isSimpleText() && !e.isUnmergeable();) {
			if ("" !== e.__text) {
				if (yt$5(e, r)) {
					r = mt$2(e, r);
					break;
				}
				break;
			}
			e.remove();
		}
		for (; null !== (n = r.getNextSibling()) && _r(n) && n.isSimpleText() && !n.isUnmergeable();) {
			if ("" !== n.__text) {
				if (yt$5(r, n)) {
					r = mt$2(r, n);
					break;
				}
				break;
			}
			n.remove();
		}
	} else r.remove();
}
function Ct$4(t) {
	return St$5(t.anchor), St$5(t.focus), t;
}
function St$5(t) {
	for (; "element" === t.type;) {
		const e = t.getNode(), n = t.offset;
		let r, i;
		if (n === e.getChildrenSize() ? (r = e.getChildAtIndex(n - 1), i = !0) : (r = e.getChildAtIndex(n), i = !1), _r(r)) {
			t.set(r.__key, i ? r.getTextContentSize() : 0, "text", !0);
			break;
		}
		if (!Oi(r)) break;
		t.set(r.__key, i ? r.getChildrenSize() : 0, "element", !0);
	}
}
var vt$5;
var kt$4;
var Tt$5;
var Nt$5;
var bt$4;
var wt$4;
var Et$4;
var Ot$4;
var Mt$5;
var At$5;
var Pt$5 = "";
var Dt$4 = null;
var Ft$4 = null;
var Lt$4 = !1;
var It$4 = !1;
function Kt$4(t, e) {
	const n = Et$4.get(t);
	if (null !== e) {
		const n = ee$2(t);
		n.parentNode === e && e.removeChild(n);
	}
	if (Ot$4.has(t) || kt$4._keyToDOMMap.delete(t), Oi(n)) {
		const t = Ht$2(n, Et$4);
		zt$3(t, 0, t.length - 1, null);
	}
	void 0 !== n && Zo(At$5, Tt$5, Nt$5, n, "destroyed");
}
function zt$3(t, e, n, r) {
	for (let i = e; i <= n; ++i) {
		const e = t[i];
		void 0 !== e && Kt$4(e, r);
	}
}
function Rt$4(t, e) {
	t.setProperty("text-align", e);
}
var Bt$3 = "40px";
function Wt$4(t, e) {
	const n = vt$5.theme.indent;
	if ("string" == typeof n) {
		const r = t.classList.contains(n);
		e > 0 && !r ? t.classList.add(n) : e < 1 && r && t.classList.remove(n);
	}
	const r = getComputedStyle(t).getPropertyValue("--lexical-indent-base-value") || Bt$3;
	t.style.setProperty("padding-inline-start", 0 === e ? "" : `calc(${e} * ${r})`);
}
function Jt$4(t, e) {
	const n = t.style;
	0 === e ? Rt$4(n, "") : 1 === e ? Rt$4(n, "left") : 2 === e ? Rt$4(n, "center") : 3 === e ? Rt$4(n, "right") : 4 === e ? Rt$4(n, "justify") : 5 === e ? Rt$4(n, "start") : 6 === e && Rt$4(n, "end");
}
function jt$3(t, e) {
	const n = function(t) {
		const e = t.__dir;
		if (null !== e) return e;
		if (Fi(t)) return null;
		const n = t.getParentOrThrow();
		return Fi(n) && null === n.__dir ? "auto" : null;
	}(e);
	null !== n ? t.dir = n : t.removeAttribute("dir");
}
function $t$4(e, n) {
	const r = Ot$4.get(e);
	void 0 === r && t(60);
	const i = r.createDOM(vt$5, kt$4);
	if (function(t, e, n) {
		const r = n._keyToDOMMap;
		(function(t, e, n) {
			const r = `__lexicalKey_${e._key}`;
			t[r] = n;
		})(e, n, t), r.set(t, e);
	}(e, i, kt$4), _r(r) ? i.setAttribute("data-lexical-text", "true") : Pi(r) && i.setAttribute("data-lexical-decorator", "true"), Oi(r)) {
		const t = r.__indent, e = r.__size;
		if (jt$3(i, r), 0 !== t && Wt$4(i, t), 0 !== e) {
			const t = e - 1;
			Ut$3(Ht$2(r, Ot$4), r, 0, t, r.getDOMSlot(i));
		}
		const n = r.__format;
		0 !== n && Jt$4(i, n), r.isInline() || Yt$2(null, r, i);
	} else {
		const t = r.getTextContent();
		if (Pi(r)) {
			const t = r.decorate(kt$4, vt$5);
			null !== t && Xt$2(e, t), i.contentEditable = "false";
		}
		Pt$5 += t;
	}
	return null !== n && n.insertChild(i), Zo(At$5, Tt$5, Nt$5, r, "created"), i;
}
function Ut$3(t, e, n, r, i) {
	const o = Pt$5;
	Pt$5 = "";
	let s = n;
	for (; s <= r; ++s) {
		$t$4(t[s], i);
		const e = Ot$4.get(t[s]);
		null !== e && _r(e) ? null === Dt$4 && (Dt$4 = e.getFormat(), Ft$4 = e.getStyle()) : Oi(e) && s < r && !e.isInline() && (Pt$5 += P$2);
	}
	i.element.__lexicalTextContent = Pt$5, Pt$5 = o + Pt$5;
}
function Vt$2(t, e) {
	if (t) {
		const n = t.__last;
		if (n) {
			const t = e.get(n);
			if (t) return Xn(t) ? "line-break" : Pi(t) && t.isInline() ? "decorator" : null;
		}
		return "empty";
	}
	return null;
}
function Yt$2(t, e, n) {
	const r = Vt$2(t, Et$4), i = Vt$2(e, Ot$4);
	r !== i && e.getDOMSlot(n).setManagedLineBreak(i);
}
function qt$2(e, n, r) {
	var i;
	Dt$4 = null, Ft$4 = null, function(e, n, r) {
		const i = Pt$5, o = e.__size, s = n.__size;
		Pt$5 = "";
		const l = r.element;
		if (1 === o && 1 === s) {
			const t = e.__first, r = n.__first;
			if (t === r) Gt$1(t, l);
			else {
				const e = ee$2(t), n = $t$4(r, null);
				try {
					l.replaceChild(n, e);
				} catch (i) {
					if ("object" == typeof i && null != i) {
						const o = `${i.toString()} Parent: ${l.tagName}, new child: {tag: ${n.tagName} key: ${r}}, old child: {tag: ${e.tagName}, key: ${t}}.`;
						throw new Error(o);
					}
					throw i;
				}
				Kt$4(t, null);
			}
			const i = Ot$4.get(r);
			_r(i) && null === Dt$4 && (Dt$4 = i.getFormat(), Ft$4 = i.getStyle());
		} else {
			const i = Ht$2(e, Et$4), c = Ht$2(n, Ot$4);
			if (i.length !== o && t(227), c.length !== s && t(228), 0 === o) 0 !== s && Ut$3(c, 0, 0, s - 1, r);
			else if (0 === s) {
				if (0 !== o) {
					const t = null == r.after && null == r.before && null == r.element.__lexicalLineBreak;
					zt$3(i, 0, o - 1, t ? null : l), t && (l.textContent = "");
				}
			} else (function(t, e, n, r, i, o) {
				const s = r - 1, l = i - 1;
				let c, a, u = o.getFirstChild(), f = 0, d = 0;
				for (; f <= s && d <= l;) {
					const t = e[f], r = n[d];
					if (t === r) u = Qt$2(Gt$1(r, o.element)), f++, d++;
					else {
						if (void 0 === a && (a = Zt$2(n, d)), void 0 === c) c = Zt$2(e, f);
						else if (!c.has(t)) {
							f++;
							continue;
						}
						if (!a.has(t)) {
							u = Qt$2(ee$2(t)), Kt$4(t, o.element), f++, c.delete(t);
							continue;
						}
						if (c.has(r)) {
							const t = os(kt$4, r);
							t !== u && o.withBefore(u).insertChild(t), u = Qt$2(Gt$1(r, o.element)), f++, d++;
						} else $t$4(r, o.withBefore(u)), d++;
					}
					const i = Ot$4.get(r);
					null !== i && _r(i) ? null === Dt$4 && (Dt$4 = i.getFormat(), Ft$4 = i.getStyle()) : Oi(i) && d <= l && !i.isInline() && (Pt$5 += P$2);
				}
				const h = f > s, g = d > l;
				if (h && !g) {
					const t = n[l + 1], e = void 0 === t ? null : kt$4.getElementByKey(t);
					Ut$3(n, 0, d, l, o.withBefore(e));
				} else g && !h && zt$3(e, f, s, o.element);
			})(0, i, c, o, s, r);
		}
		l.__lexicalTextContent = Pt$5, Pt$5 = i + Pt$5;
	}(e, n, n.getDOMSlot(r)), i = n, null == Dt$4 || Dt$4 === i.__textFormat || It$4 || i.setTextFormat(Dt$4), function(t) {
		null == Ft$4 || Ft$4 === t.__textStyle || It$4 || t.setTextStyle(Ft$4);
	}(n);
}
function Ht$2(e, n) {
	const r = [];
	let i = e.__first;
	for (; null !== i;) {
		const e = n.get(i);
		void 0 === e && t(101), r.push(i), i = e.__next;
	}
	return r;
}
function Gt$1(e, n) {
	const r = Et$4.get(e);
	let i = Ot$4.get(e);
	void 0 !== r && void 0 !== i || t(61);
	const o = Lt$4 || wt$4.has(e) || bt$4.has(e), s = os(kt$4, e);
	if (r === i && !o) {
		let t;
		if (Oi(r)) {
			const e = s.__lexicalTextContent;
			"string" == typeof e ? t = e : (t = r.getTextContent(), s.__lexicalTextContent = t);
		} else t = r.getTextContent();
		return Pt$5 += t, s;
	}
	if (r !== i && o && Zo(At$5, Tt$5, Nt$5, i, "updated"), i.updateDOM(r, s, vt$5)) {
		const r = $t$4(e, null);
		return null === n && t(62), n.replaceChild(r, s), Kt$4(e, null), r;
	}
	if (Oi(r)) {
		Oi(i) || t(334, e);
		const n = i.__indent;
		(Lt$4 || n !== r.__indent) && Wt$4(s, n);
		const l = i.__format;
		if ((Lt$4 || l !== r.__format) && Jt$4(s, l), o) qt$2(r, i, s), Fi(i) || i.isInline() || Yt$2(r, i, s);
		else {
			const t = s.__lexicalTextContent;
			let e;
			"string" == typeof t ? e = t : (e = r.getTextContent(), s.__lexicalTextContent = e), Pt$5 += e;
		}
		if ((Lt$4 || i.__dir !== r.__dir) && (jt$3(s, i), Fi(i) && !Lt$4)) {
			for (const t of i.getChildren()) if (Oi(t)) jt$3(os(kt$4, t.getKey()), t);
		}
	} else {
		const t = i.getTextContent();
		if (Pi(i)) {
			const t = i.decorate(kt$4, vt$5);
			null !== t && Xt$2(e, t);
		}
		Pt$5 += t;
	}
	if (!It$4 && Fi(i) && i.__cachedText !== Pt$5) {
		const t = i.getWritable();
		t.__cachedText = Pt$5, i = t;
	}
	return s;
}
function Xt$2(t, e) {
	let n = kt$4._pendingDecorators;
	const r = kt$4._decorators;
	if (null === n) {
		if (r[t] === e) return;
		n = Ao(kt$4);
	}
	n[t] = e;
}
function Qt$2(t) {
	let e = t.nextSibling;
	return null !== e && e === kt$4._blockCursorElement && (e = e.nextSibling), e;
}
function Zt$2(t, e) {
	const n = /* @__PURE__ */ new Set();
	for (let r = e; r < t.length; r++) n.add(t[r]);
	return n;
}
function te$3(t, e, n, r, i, o) {
	Pt$5 = "", Lt$4 = 2 === r, kt$4 = n, vt$5 = n._config, Tt$5 = n._nodes, Nt$5 = kt$4._listeners.mutation, bt$4 = i, wt$4 = o, Et$4 = t._nodeMap, Ot$4 = e._nodeMap, It$4 = e._readOnly, Mt$5 = new Map(n._keyToDOMMap);
	const s = /* @__PURE__ */ new Map();
	return At$5 = s, Gt$1("root", null), kt$4 = void 0, Tt$5 = void 0, bt$4 = void 0, wt$4 = void 0, Et$4 = void 0, Ot$4 = void 0, vt$5 = void 0, Mt$5 = void 0, At$5 = void 0, s;
}
function ee$2(e) {
	const n = Mt$5.get(e);
	return void 0 === n && t(75, e), n;
}
function ne$2(t) {
	return { type: t };
}
var re$1 = ne$2("SELECTION_CHANGE_COMMAND");
var oe$2 = ne$2("CLICK_COMMAND");
var se$1 = ne$2("BEFORE_INPUT_COMMAND");
var le$2 = ne$2("INPUT_COMMAND");
var ce$1 = ne$2("COMPOSITION_START_COMMAND");
var ae$1 = ne$2("COMPOSITION_END_COMMAND");
var ue$1 = ne$2("DELETE_CHARACTER_COMMAND");
var fe$1 = ne$2("INSERT_LINE_BREAK_COMMAND");
var de$1 = ne$2("INSERT_PARAGRAPH_COMMAND");
var he$1 = ne$2("CONTROLLED_TEXT_INSERTION_COMMAND");
var ge$1 = ne$2("PASTE_COMMAND");
var _e$1 = ne$2("REMOVE_TEXT_COMMAND");
var pe$1 = ne$2("DELETE_WORD_COMMAND");
var ye$1 = ne$2("DELETE_LINE_COMMAND");
var me$1 = ne$2("FORMAT_TEXT_COMMAND");
var xe$1 = ne$2("UNDO_COMMAND");
var Ce$1 = ne$2("REDO_COMMAND");
var Se$1 = ne$2("KEYDOWN_COMMAND");
var ve$1 = ne$2("KEY_ARROW_RIGHT_COMMAND");
var ke$2 = ne$2("MOVE_TO_END");
var Te$1 = ne$2("KEY_ARROW_LEFT_COMMAND");
var Ne = ne$2("MOVE_TO_START");
var be$1 = ne$2("KEY_ARROW_UP_COMMAND");
var we = ne$2("KEY_ARROW_DOWN_COMMAND");
var Ee$1 = ne$2("KEY_ENTER_COMMAND");
var Oe$2 = ne$2("KEY_SPACE_COMMAND");
var Me$1 = ne$2("KEY_BACKSPACE_COMMAND");
var Ae$1 = ne$2("KEY_ESCAPE_COMMAND");
var Pe$1 = ne$2("KEY_DELETE_COMMAND");
var De$1 = ne$2("KEY_TAB_COMMAND");
var Le$2 = ne$2("INDENT_CONTENT_COMMAND");
var Ie$1 = ne$2("OUTDENT_CONTENT_COMMAND");
var Ke$1 = ne$2("DROP_COMMAND");
var ze$1 = ne$2("FORMAT_ELEMENT_COMMAND");
var Re$1 = ne$2("DRAGSTART_COMMAND");
var Be$1 = ne$2("DRAGOVER_COMMAND");
var We$1 = ne$2("DRAGEND_COMMAND");
var Je = ne$2("COPY_COMMAND");
var je = ne$2("CUT_COMMAND");
var $e$1 = ne$2("SELECT_ALL_COMMAND");
var He$1 = ne$2("FOCUS_COMMAND");
var Ge = ne$2("BLUR_COMMAND");
var Xe = ne$2("KEY_MODIFIER_COMMAND");
var Qe$1 = Object.freeze({});
var Ze$1 = [
	["keydown", function(t, e) {
		if (tn$1 = t.timeStamp, en$1 = t.key, e.isComposing()) return;
		is(e, Se$1, t);
	}],
	["pointerdown", function(t, e) {
		const n = t.target, r = t.pointerType;
		Es(n) && "touch" !== r && "pen" !== r && 0 === t.button && Ni(e, () => {
			lo(n) || (cn$1 = !0);
		});
	}],
	["compositionstart", function(t, e) {
		is(e, ce$1, t);
	}],
	["compositionend", function(t, e) {
		o$1 ? un$1 = !0 : c$1 || !l$1 && !d$2 ? is(e, ae$1, t) : (fn$1 = !0, dn$1 = t.data);
	}],
	["input", function(t, e) {
		t.stopPropagation(), Ni(e, () => {
			e.dispatchCommand(le$2, t);
		}, { event: t }), rn$1 = null;
	}],
	["click", function(t, e) {
		Ni(e, () => {
			const n = jr(), r = ks(hs(e)), i = $r();
			if (r) {
				if (Nr(n)) {
					const e = n.anchor, o = e.getNode();
					if ("element" === e.type && 0 === e.offset && n.isCollapsed() && !Fi(o) && 1 === Do().getChildrenSize() && o.getTopLevelElementOrThrow().isEmpty() && null !== i && n.is(i)) r.removeAllRanges(), n.dirty = !0;
					else if (3 === t.detail && !n.isCollapsed()) {
						if (o !== n.focus.getNode()) {
							const t = Us(o, (t) => Oi(t) && !t.isInline());
							Oi(t) && t.select(0);
						}
					}
				} else if ("touch" === t.pointerType || "pen" === t.pointerType) {
					const n = r.anchorNode;
					if (ws(n) || yo(n)) Lo(Jr(i, r, e, t));
				}
			}
			is(e, oe$2, t);
		});
	}],
	["cut", Qe$1],
	["copy", Qe$1],
	["dragstart", Qe$1],
	["dragover", Qe$1],
	["dragend", Qe$1],
	["paste", Qe$1],
	["focus", Qe$1],
	["blur", Qe$1],
	["drop", Qe$1]
];
s$3 && Ze$1.push(["beforeinput", (t, e) => function(t, e) {
	const n = t.inputType;
	if ("deleteCompositionText" === n || o$1 && rs(e)) return;
	if ("insertCompositionText" === n) return;
	is(e, se$1, t);
}(t, e)]);
var tn$1 = 0;
var en$1 = null;
var nn$1 = 0;
var rn$1 = null;
var on$1 = /* @__PURE__ */ new WeakMap();
var sn$1 = /* @__PURE__ */ new WeakMap();
var ln$1 = !1;
var cn$1 = !1;
var an$1 = !1;
var un$1 = !1;
var fn$1 = !1;
var dn$1 = "";
var hn$1 = null;
var gn$1 = [
	0,
	"",
	0,
	"root",
	0
];
function _n$1(t, e, n, r, i) {
	const o = t.anchor, l = t.focus, c = o.getNode(), a = di(), u = ks(hs(a)), f = null !== u ? u.anchorNode : null, d = o.key, h = a.getElementByKey(d), g = n.length;
	return d !== l.key || !_r(c) || (!i && (!s$3 || nn$1 < r + 50) || c.isDirty() && g < 2 || Ko(n)) && o.offset !== l.offset && !c.isComposing() || po(c) || c.isDirty() && g > 1 || (i || !s$3) && null !== h && !c.isComposing() && f !== xo(h) || null !== u && null !== e && (!e.collapsed || e.startContainer !== u.anchorNode || e.startOffset !== u.anchorOffset) || c.getFormat() !== t.format || c.getStyle() !== t.style || function(t, e) {
		if (e.isSegmented()) return !0;
		if (!t.isCollapsed()) return !1;
		const n = t.anchor.offset, r = e.getParentOrThrow(), i = _o(e);
		return 0 === n ? !e.canInsertTextBefore() || !r.canInsertTextBefore() && !e.isComposing() || i || function(t) {
			const e = t.getPreviousSibling();
			return (_r(e) || Oi(e) && e.isInline()) && !e.canInsertTextAfter();
		}(e) : n === e.getTextContentSize() && (!e.canInsertTextAfter() || !r.canInsertTextAfter() && !e.isComposing() || i);
	}(t, c);
}
function pn$1(t, e) {
	return yo(t) && null !== t.nodeValue && 0 !== e && e !== t.nodeValue.length;
}
function yn$1(e, n, r) {
	const { anchorNode: i, anchorOffset: o, focusNode: s, focusOffset: l } = e;
	ln$1 && (ln$1 = !1, pn$1(i, o) && pn$1(s, l) && !hn$1) || Ni(n, () => {
		if (!r) return void Lo(null);
		if (!ao(n, i, s)) return;
		let c = jr();
		if (hn$1 && Nr(c) && c.isCollapsed()) {
			const t = c.anchor, e = hn$1.anchor;
			(t.key === e.key && t.offset === e.offset + 1 || 1 === t.offset && e.getNode().is(t.getNode().getPreviousSibling())) && (c = hn$1.clone(), Lo(c));
		}
		if (hn$1 = null, Nr(c)) {
			const r = c.anchor, i = r.getNode();
			if (c.isCollapsed()) {
				"Range" === e.type && e.anchorNode === e.focusNode && (c.dirty = !0);
				const o = hs(n).event, s = o ? o.timeStamp : performance.now(), [l, a, u, f, d] = gn$1, h = Do(), g = !1 === n.isComposing() && "" === h.getTextContent();
				if (s < d + 200 && r.offset === u && r.key === f) mn$1(c, l, a);
				else if ("text" === r.type) _r(i) || t(141), xn$1(c, i);
				else if ("element" === r.type && !g) {
					Oi(i) || t(259);
					const e = r.getNode();
					e.isEmpty() ? function(t, e) {
						mn$1(t, e.getTextFormat(), e.getTextStyle());
					}(c, e) : mn$1(c, 0, "");
				}
			} else {
				const t = r.key, e = c.focus.key, n = c.getNodes(), i = n.length, s = c.isBackward(), a = s ? l : o, u = s ? o : l, f = s ? e : t, d = s ? t : e;
				let h = 2047, g = !1;
				for (let t = 0; t < i; t++) {
					const e = n[t], r = e.getTextContentSize();
					if (_r(e) && 0 !== r && !(0 === t && e.__key === f && a === r || t === i - 1 && e.__key === d && 0 === u) && (g = !0, h &= e.getFormat(), 0 === h)) break;
				}
				c.format = g ? h : 0;
			}
		}
		is(n, re$1, void 0);
	});
}
function mn$1(t, e, n) {
	t.format === e && t.style === n || (t.format = e, t.style = n, t.dirty = !0);
}
function xn$1(t, e) {
	mn$1(t, e.getFormat(), e.getStyle());
}
function Cn$1(t) {
	if (!t.getTargetRanges) return null;
	const e = t.getTargetRanges();
	return 0 === e.length ? null : e[0];
}
function Sn$1(e) {
	const n = e.inputType, r = Cn$1(e), i = di(), o = jr();
	if ("deleteContentBackward" === n) {
		if (null === o) {
			const t = $r();
			if (!Nr(t)) return !0;
			Lo(t.clone());
		}
		if (Nr(o)) {
			const n = o.anchor.key === o.focus.key;
			if (s = e.timeStamp, "MediaLast" === en$1 && s < tn$1 + 30 && i.isComposing() && n) {
				if (No(null), tn$1 = 0, setTimeout(() => {
					Ni(i, () => {
						No(null);
					});
				}, 30), Nr(o)) {
					const e = o.anchor.getNode();
					e.markDirty(), _r(e) || t(142), xn$1(o, e);
				}
			} else {
				No(null), e.preventDefault();
				const t = o.anchor.getNode(), r = t.getTextContent(), s = t.canInsertTextAfter(), l = 0 === o.anchor.offset && o.focus.offset === r.length;
				let c = f$1 && n && !l && s;
				if (c && o.isCollapsed() && (c = !Pi(ns(o.anchor, !0))), !c) {
					is(i, ue$1, !0);
					const t = jr();
					f$1 && Nr(t) && t.isCollapsed() && (hn$1 = t, setTimeout(() => hn$1 = null));
				}
			}
			return !0;
		}
	}
	var s;
	if (!Nr(o)) return !0;
	const l = e.data;
	null !== rn$1 && Wo(!1, i, rn$1), o.dirty && null === rn$1 || !o.isCollapsed() || Fi(o.anchor.getNode()) || null === r || o.applyDOMRange(r), rn$1 = null;
	const a = o.anchor, u = o.focus, d = a.getNode(), h = u.getNode();
	if ("insertText" === n || "insertTranspose" === n) {
		if ("\n" === l) e.preventDefault(), is(i, fe$1, !1);
		else if (l === P$2) e.preventDefault(), is(i, de$1, void 0);
		else if (null == l && e.dataTransfer) {
			const t = e.dataTransfer.getData("text/plain");
			e.preventDefault(), o.insertRawText(t);
		} else null != l && _n$1(o, r, l, e.timeStamp, !0) ? (e.preventDefault(), is(i, he$1, l)) : rn$1 = l;
		return nn$1 = e.timeStamp, !0;
	}
	switch (e.preventDefault(), n) {
		case "insertFromYank":
		case "insertFromDrop":
		case "insertReplacementText":
			is(i, he$1, e);
			break;
		case "insertFromComposition":
			No(null), is(i, he$1, e);
			break;
		case "insertLineBreak":
			No(null), is(i, fe$1, !1);
			break;
		case "insertParagraph":
			No(null), an$1 && !c$1 ? (an$1 = !1, is(i, fe$1, !1)) : is(i, de$1, void 0);
			break;
		case "insertFromPaste":
		case "insertFromPasteAsQuotation":
			is(i, ge$1, e);
			break;
		case "deleteByComposition":
			(function(t, e) {
				return t !== e || Oi(t) || Oi(e) || !_o(t) || !_o(e);
			})(d, h) && is(i, _e$1, e);
			break;
		case "deleteByDrag":
		case "deleteByCut":
			is(i, _e$1, e);
			break;
		case "deleteContent":
			is(i, ue$1, !1);
			break;
		case "deleteWordBackward":
			is(i, pe$1, !0);
			break;
		case "deleteWordForward":
			is(i, pe$1, !1);
			break;
		case "deleteHardLineBackward":
		case "deleteSoftLineBackward":
			is(i, ye$1, !0);
			break;
		case "deleteContentForward":
		case "deleteHardLineForward":
		case "deleteSoftLineForward":
			is(i, ye$1, !1);
			break;
		case "formatStrikeThrough":
			is(i, me$1, "strikethrough");
			break;
		case "formatBold":
			is(i, me$1, "bold");
			break;
		case "formatItalic":
			is(i, me$1, "italic");
			break;
		case "formatUnderline":
			is(i, me$1, "underline");
			break;
		case "historyUndo":
			is(i, xe$1, void 0);
			break;
		case "historyRedo": is(i, Ce$1, void 0);
	}
	return !0;
}
function vn$1(t) {
	if (ws(t.target) && lo(t.target)) return !0;
	const e = di(), n = jr(), r = t.data, i = Cn$1(t);
	if (null != r && Nr(n) && _n$1(n, i, r, t.timeStamp, !1)) {
		un$1 && (Nn$1(e, r), un$1 = !1);
		const i = n.anchor.getNode(), a = ks(hs(e));
		if (null === a) return !0;
		const u = n.isBackward(), f = u ? n.anchor.offset : n.focus.offset, h = u ? n.focus.offset : n.anchor.offset;
		s$3 && !n.isCollapsed() && _r(i) && null !== a.anchorNode && i.getTextContent().slice(0, f) + r + i.getTextContent().slice(f + h) === Bo(a.anchorNode) || is(e, he$1, r);
		const g = r.length;
		o$1 && g > 1 && "insertCompositionText" === t.inputType && !e.isComposing() && (n.anchor.offset -= g), l$1 || c$1 || d$2 || !e.isComposing() || (tn$1 = 0, No(null));
	} else Wo(!1, e, null !== r ? r : void 0), un$1 && (Nn$1(e, r || void 0), un$1 = !1);
	return function() {
		ai();
		et$4(di());
	}(), !0;
}
function kn(t) {
	const e = di(), n = jr();
	if (Nr(n) && !e.isComposing()) {
		const r = n.anchor, i = n.anchor.getNode();
		No(r.key), (t.timeStamp < tn$1 + 30 || "element" === r.type || !n.isCollapsed() || i.getFormat() !== n.format || _r(i) && i.getStyle() !== n.style) && is(e, he$1, D$5);
	}
	return !0;
}
function Tn$1(t) {
	return Nn$1(di(), t.data), !0;
}
function Nn$1(t, e) {
	const n = t._compositionKey;
	if (No(null), null !== n && null != e) {
		if ("" === e) {
			const e = wo(n), r = xo(t.getElementByKey(n));
			null !== r && null !== r.nodeValue && _r(e) && Jo(e, r.nodeValue, null, null, !0);
			return;
		}
		if ("\n" === e[e.length - 1]) {
			const e = jr();
			if (Nr(e)) {
				const n = e.focus;
				e.anchor.set(n.key, n.offset, n.type), is(t, Ee$1, null);
				return;
			}
		}
	}
	Wo(!0, t, e);
}
function bn$1(t) {
	const e = di();
	if (null == t.key) return !0;
	if (fn$1 && Ho(t)) return Ni(e, () => {
		Nn$1(e, dn$1);
	}), fn$1 = !1, dn$1 = "", !0;
	if (function(t) {
		return Vo(t, "ArrowRight", { shiftKey: "any" });
	}(t)) is(e, ve$1, t);
	else if (function(t) {
		return Vo(t, "ArrowRight", Yo);
	}(t)) is(e, ke$2, t);
	else if (function(t) {
		return Vo(t, "ArrowLeft", { shiftKey: "any" });
	}(t)) is(e, Te$1, t);
	else if (function(t) {
		return Vo(t, "ArrowLeft", Yo);
	}(t)) is(e, Ne, t);
	else if (function(t) {
		return Vo(t, "ArrowUp", {
			altKey: "any",
			shiftKey: "any"
		});
	}(t)) is(e, be$1, t);
	else if (function(t) {
		return Vo(t, "ArrowDown", {
			altKey: "any",
			shiftKey: "any"
		});
	}(t)) is(e, we, t);
	else if (function(t) {
		return Vo(t, "Enter", {
			altKey: "any",
			ctrlKey: "any",
			metaKey: "any",
			shiftKey: !0
		});
	}(t)) an$1 = !0, is(e, Ee$1, t);
	else if (function(t) {
		return " " === t.key;
	}(t)) is(e, Oe$2, t);
	else if (function(t) {
		return i && Vo(t, "o", { ctrlKey: !0 });
	}(t)) t.preventDefault(), an$1 = !0, is(e, fe$1, !0);
	else if (function(t) {
		return Vo(t, "Enter", {
			altKey: "any",
			ctrlKey: "any",
			metaKey: "any"
		});
	}(t)) an$1 = !1, is(e, Ee$1, t);
	else if (function(t) {
		return Vo(t, "Backspace", { shiftKey: "any" }) || i && Vo(t, "h", { ctrlKey: !0 });
	}(t)) Ho(t) ? is(e, Me$1, t) : (t.preventDefault(), is(e, ue$1, !0));
	else if (function(t) {
		return "Escape" === t.key;
	}(t)) is(e, Ae$1, t);
	else if (function(t) {
		return Vo(t, "Delete", {}) || i && Vo(t, "d", { ctrlKey: !0 });
	}(t)) !function(t) {
		return "Delete" === t.key;
	}(t) ? (t.preventDefault(), is(e, ue$1, !1)) : is(e, Pe$1, t);
	else if (function(t) {
		return Vo(t, "Backspace", qo);
	}(t)) t.preventDefault(), is(e, pe$1, !0);
	else if (function(t) {
		return Vo(t, "Delete", qo);
	}(t)) t.preventDefault(), is(e, pe$1, !1);
	else if (function(t) {
		return i && Vo(t, "Backspace", { metaKey: !0 });
	}(t)) t.preventDefault(), is(e, ye$1, !0);
	else if (function(t) {
		return i && (Vo(t, "Delete", { metaKey: !0 }) || Vo(t, "k", { ctrlKey: !0 }));
	}(t)) t.preventDefault(), is(e, ye$1, !1);
	else if (function(t) {
		return Vo(t, "b", Yo);
	}(t)) t.preventDefault(), is(e, me$1, "bold");
	else if (function(t) {
		return Vo(t, "u", Yo);
	}(t)) t.preventDefault(), is(e, me$1, "underline");
	else if (function(t) {
		return Vo(t, "i", Yo);
	}(t)) t.preventDefault(), is(e, me$1, "italic");
	else if (function(t) {
		return Vo(t, "Tab", { shiftKey: "any" });
	}(t)) is(e, De$1, t);
	else if (function(t) {
		return Vo(t, "z", Yo);
	}(t)) t.preventDefault(), is(e, xe$1, void 0);
	else if (function(t) {
		if (i) return Vo(t, "z", {
			metaKey: !0,
			shiftKey: !0
		});
		return Vo(t, "y", { ctrlKey: !0 }) || Vo(t, "z", {
			ctrlKey: !0,
			shiftKey: !0
		});
	}(t)) t.preventDefault(), is(e, Ce$1, void 0);
	else {
		const n = e._editorState._selection;
		null === n || Nr(n) ? Go(t) && (t.preventDefault(), is(e, $e$1, t)) : !function(t) {
			return Vo(t, "c", Yo);
		}(t) ? !function(t) {
			return Vo(t, "x", Yo);
		}(t) ? Go(t) && (t.preventDefault(), is(e, $e$1, t)) : (t.preventDefault(), is(e, je, t)) : (t.preventDefault(), is(e, Je, t));
	}
	return function(t) {
		return t.ctrlKey || t.shiftKey || t.altKey || t.metaKey;
	}(t) && e.dispatchCommand(Xe, t), !0;
}
function wn$1(t) {
	let e = t.__lexicalEventHandles;
	return void 0 === e && (e = [], t.__lexicalEventHandles = e), e;
}
var En = /* @__PURE__ */ new Map();
function On(t) {
	const e = Ts(t.target);
	if (null === e) return;
	const n = fo(e.anchorNode);
	if (null === n) return;
	cn$1 && (cn$1 = !1, Ni(n, () => {
		const r = $r(), i = e.anchorNode;
		if (ws(i) || yo(i)) Lo(Jr(r, e, n, t));
	}));
	const r = zo(n), i = r[r.length - 1], o = i._key, s = En.get(o), l = s || i;
	l !== n && yn$1(e, l, !1), yn$1(e, n, !0), n !== i ? En.set(o, n) : s && En.delete(o);
}
function Mn(t) {
	t._lexicalHandled = !0;
}
function An(t) {
	return !0 === t._lexicalHandled;
}
function Dn(e) {
	const n = on$1.get(e);
	if (void 0 === n) return void 0;
	const r = sn$1.get(n);
	if (void 0 === r) return void 0;
	const i = r - 1;
	i >= 0 || t(164), on$1.delete(e), sn$1.set(n, i), 0 === i && n.removeEventListener("selectionchange", On);
	const o = ho(e);
	uo(o) ? (function(t) {
		if (null !== t._parentEditor) {
			const e = zo(t), n = e[e.length - 1]._key;
			En.get(n) === t && En.delete(n);
		} else En.delete(t._key);
	}(o), e.__lexicalEditor = null) : o && t(198);
	const s = wn$1(e);
	for (let t = 0; t < s.length; t++) s[t]();
	e.__lexicalEventHandles = [];
}
function Fn$1(t, e, n) {
	ai();
	const r = t.__key, i = t.getParent();
	if (null === i) return;
	const o = function(t) {
		const e = jr();
		if (!Nr(e) || !Oi(t)) return e;
		const { anchor: n, focus: r } = e, i = n.getNode(), o = r.getNode();
		fs(i, t) && n.set(t.__key, 0, "element");
		fs(o, t) && r.set(t.__key, 0, "element");
		return e;
	}(t);
	let s = !1;
	if (Nr(o) && e) {
		const e = o.anchor, n = o.focus;
		e.key === r && (Yr(e, t, i, t.getPreviousSibling(), t.getNextSibling()), s = !0), n.key === r && (Yr(n, t, i, t.getPreviousSibling(), t.getNextSibling()), s = !0);
	} else wr(o) && e && t.isSelected() && t.selectPrevious();
	if (Nr(o) && e && !s) {
		const e = t.getIndexWithinParent();
		ko(t), Ur(o, i, e, -1);
	} else ko(t);
	n || ps(i) || i.canBeEmpty() || !i.isEmpty() || Fn$1(i, e), e && o && Fi(i) && i.isEmpty() && i.selectEnd();
}
function Ln(t) {
	return t;
}
var In = Symbol.for("ephemeral");
function Kn(t) {
	return t[In] || !1;
}
var zn = class {
	__type;
	__key;
	__parent;
	__prev;
	__next;
	__state;
	static getType() {
		const { ownNodeType: e } = js(this);
		return void 0 === e && t(64, this.name), e;
	}
	static clone(e) {
		t(65, this.name);
	}
	$config() {
		return {};
	}
	config(t, e) {
		const n = e.extends || Object.getPrototypeOf(this.constructor);
		return Object.assign(e, {
			extends: n,
			type: t
		}), { [t]: e };
	}
	afterCloneFrom(t) {
		this.__key === t.__key ? (this.__parent = t.__parent, this.__next = t.__next, this.__prev = t.__prev, this.__state = t.__state) : t.__state && (this.__state = t.__state.getWritable(this));
	}
	static importDOM;
	constructor(t) {
		this.__type = this.constructor.getType(), this.__parent = null, this.__prev = null, this.__next = null, Object.defineProperty(this, "__state", {
			configurable: !0,
			enumerable: !1,
			value: void 0,
			writable: !0
		}), vo(this, t);
	}
	getType() {
		return this.__type;
	}
	isInline() {
		t(137, this.constructor.name);
	}
	isAttached() {
		let t = this.__key;
		for (; null !== t;) {
			if ("root" === t) return !0;
			const e = wo(t);
			if (null === e) break;
			t = e.__parent;
		}
		return !1;
	}
	isSelected(t) {
		const e = t || jr();
		if (null == e) return !1;
		const n = e.getNodes().some((t) => t.__key === this.__key);
		if (_r(this)) return n;
		if (Nr(e) && "element" === e.anchor.type && "element" === e.focus.type) {
			if (e.isCollapsed()) return !1;
			const t = this.getParent();
			if (Pi(this) && this.isInline() && t) {
				const n = e.isBackward() ? e.focus : e.anchor;
				if (t.is(n.getNode()) && n.offset === t.getChildrenSize() && this.is(t.getLastChild())) return !1;
			}
		}
		return n;
	}
	getKey() {
		return this.__key;
	}
	getIndexWithinParent() {
		const t = this.getParent();
		if (null === t) return -1;
		let e = t.getFirstChild(), n = 0;
		for (; null !== e;) {
			if (this.is(e)) return n;
			n++, e = e.getNextSibling();
		}
		return -1;
	}
	getParent() {
		const t = this.getLatest().__parent;
		return null === t ? null : wo(t);
	}
	getParentOrThrow() {
		const e = this.getParent();
		return null === e && t(66, this.__key), e;
	}
	getTopLevelElement() {
		let e = this;
		for (; null !== e;) {
			const n = e.getParent();
			if (ps(n)) return Oi(e) || e === this && Pi(e) || t(194), e;
			e = n;
		}
		return null;
	}
	getTopLevelElementOrThrow() {
		const e = this.getTopLevelElement();
		return null === e && t(67, this.__key), e;
	}
	getParents() {
		const t = [];
		let e = this.getParent();
		for (; null !== e;) t.push(e), e = e.getParent();
		return t;
	}
	getParentKeys() {
		const t = [];
		let e = this.getParent();
		for (; null !== e;) t.push(e.__key), e = e.getParent();
		return t;
	}
	getPreviousSibling() {
		const t = this.getLatest().__prev;
		return null === t ? null : wo(t);
	}
	getPreviousSiblings() {
		const t = [], e = this.getParent();
		if (null === e) return t;
		let n = e.getFirstChild();
		for (; null !== n && !n.is(this);) t.push(n), n = n.getNextSibling();
		return t;
	}
	getNextSibling() {
		const t = this.getLatest().__next;
		return null === t ? null : wo(t);
	}
	getNextSiblings() {
		const t = [];
		let e = this.getNextSibling();
		for (; null !== e;) t.push(e), e = e.getNextSibling();
		return t;
	}
	getCommonAncestor(t) {
		const e = Oi(this) ? this : this.getParent(), n = Oi(t) ? t : t.getParent(), r = e && n ? Nl(e, n) : null;
		return r ? r.commonAncestor : null;
	}
	is(t) {
		return null != t && this.__key === t.__key;
	}
	isBefore(e) {
		const n = Nl(this, e);
		return null !== n && ("descendant" === n.type || ("branch" === n.type ? -1 === vl(n) : ("same" !== n.type && "ancestor" !== n.type && t(279), !1)));
	}
	isParentOf(t) {
		const e = Nl(this, t);
		return null !== e && "ancestor" === e.type;
	}
	getNodesBetween(e) {
		const n = this.isBefore(e), r = [], i = /* @__PURE__ */ new Set();
		let o = this;
		for (; null !== o;) {
			const s = o.__key;
			if (i.has(s) || (i.add(s), r.push(o)), o === e) break;
			const l = Oi(o) ? n ? o.getFirstChild() : o.getLastChild() : null;
			if (null !== l) {
				o = l;
				continue;
			}
			const c = n ? o.getNextSibling() : o.getPreviousSibling();
			if (null !== c) {
				o = c;
				continue;
			}
			const a = o.getParentOrThrow();
			if (i.has(a.__key) || r.push(a), a === e) break;
			let u = null, f = a;
			do {
				if (null === f && t(68), u = n ? f.getNextSibling() : f.getPreviousSibling(), f = f.getParent(), null === f) break;
				null !== u || i.has(f.__key) || r.push(f);
			} while (null === u);
			o = u;
		}
		return n || r.reverse(), r;
	}
	isDirty() {
		const t = di()._dirtyLeaves;
		return null !== t && t.has(this.__key);
	}
	getLatest() {
		if (Kn(this)) return this;
		const e = wo(this.__key);
		return null === e && t(113), e;
	}
	getWritable() {
		if (Kn(this)) return this;
		ai();
		const t = fi(), e = di(), n = t._nodeMap, r = this.__key, i = this.getLatest(), o = e._cloneNotNeeded, s = jr();
		if (null !== s && s.setCachedNodes(null), o.has(r)) return To(i), i;
		const l = Ks(i);
		return o.add(r), To(l), n.set(r, l), l;
	}
	getTextContent() {
		return "";
	}
	getTextContentSize() {
		return this.getTextContent().length;
	}
	createDOM(e, n) {
		t(70);
	}
	updateDOM(e, n, r) {
		t(71);
	}
	exportDOM(t) {
		return { element: this.createDOM(t._config, t) };
	}
	exportJSON() {
		const t = this.__state ? this.__state.toJSON() : void 0;
		return {
			type: this.__type,
			version: 1,
			...t
		};
	}
	static importJSON(e) {
		t(18, this.name);
	}
	updateFromJSON(t) {
		return function(t, e) {
			const n = t.getWritable(), r = e.$;
			let i = r;
			for (const t of ft$4(n).flatKeys) t in e && (void 0 !== i && i !== r || (i = { ...r }), i[t] = e[t]);
			return (n.__state || i) && ut$2(t).updateFromJSON(i), n;
		}(this, t);
	}
	static transform() {
		return null;
	}
	remove(t) {
		Fn$1(this, !0, t);
	}
	replace(e, n) {
		ai();
		let r = jr();
		null !== r && (r = r.clone()), xs(this, e);
		const i = this.getLatest(), o = this.__key, s = e.__key, l = e.getWritable(), c = this.getParentOrThrow().getWritable(), a = c.__size;
		ko(l);
		const u = i.getPreviousSibling(), f = i.getNextSibling(), d = i.__prev, h = i.__next, g = i.__parent;
		if (Fn$1(i, !1, !0), null === u) c.__first = s;
		else u.getWritable().__next = s;
		if (l.__prev = d, null === f) c.__last = s;
		else f.getWritable().__prev = s;
		if (l.__next = h, l.__parent = g, c.__size = a, n && (Oi(this) && Oi(l) || t(139), this.getChildren().forEach((t) => {
			l.append(t);
		})), Nr(r)) {
			Lo(r);
			const t = r.anchor, e = r.focus;
			t.key === o && kr(t, l), e.key === o && kr(e, l);
		}
		return bo() === o && No(s), l;
	}
	insertAfter(t, e = !0) {
		ai(), xs(this, t);
		const n = this.getWritable(), r = t.getWritable(), i = r.getParent(), o = jr();
		let s = !1, l = !1;
		if (null !== i) {
			const e = t.getIndexWithinParent();
			if (ko(r), Nr(o)) {
				const t = i.__key, n = o.anchor, r = o.focus;
				s = "element" === n.type && n.key === t && n.offset === e + 1, l = "element" === r.type && r.key === t && r.offset === e + 1;
			}
		}
		const c = this.getNextSibling(), a = this.getParentOrThrow().getWritable(), u = r.__key, f = n.__next;
		if (null === c) a.__last = u;
		else c.getWritable().__prev = u;
		if (a.__size++, n.__next = u, r.__next = f, r.__prev = n.__key, r.__parent = n.__parent, e && Nr(o)) {
			const t = this.getIndexWithinParent();
			Ur(o, a, t + 1);
			const e = a.__key;
			s && o.anchor.set(e, t + 2, "element"), l && o.focus.set(e, t + 2, "element");
		}
		return t;
	}
	insertBefore(t, e = !0) {
		ai(), xs(this, t);
		const n = this.getWritable(), r = t.getWritable(), i = r.__key;
		ko(r);
		const o = this.getPreviousSibling(), s = this.getParentOrThrow().getWritable(), l = n.__prev, c = this.getIndexWithinParent();
		if (null === o) s.__first = i;
		else o.getWritable().__next = i;
		s.__size++, n.__prev = i, r.__prev = l, r.__next = n.__key, r.__parent = n.__parent;
		const a = jr();
		if (e && Nr(a)) Ur(a, this.getParentOrThrow(), c);
		return t;
	}
	isParentRequired() {
		return !1;
	}
	createParentElementNode() {
		return ji();
	}
	selectStart() {
		return this.selectPrevious();
	}
	selectEnd() {
		return this.selectNext(0, 0);
	}
	selectPrevious(t, e) {
		ai();
		const n = this.getPreviousSibling(), r = this.getParentOrThrow();
		if (null === n) return r.select(0, 0);
		if (Oi(n)) return n.select();
		if (!_r(n)) {
			const t = n.getIndexWithinParent() + 1;
			return r.select(t, t);
		}
		return n.select(t, e);
	}
	selectNext(t, e) {
		ai();
		const n = this.getNextSibling(), r = this.getParentOrThrow();
		if (null === n) return r.select();
		if (Oi(n)) return n.select(0, 0);
		if (!_r(n)) {
			const t = n.getIndexWithinParent();
			return r.select(t, t);
		}
		return n.select(t, e);
	}
	markDirty() {
		this.getWritable();
	}
	reconcileObservedMutation(t, e) {
		this.markDirty();
	}
};
var Rn$1 = "historic";
var Wn = "history-merge";
var qn = class qn extends zn {
	static getType() {
		return "linebreak";
	}
	static clone(t) {
		return new qn(t.__key);
	}
	constructor(t) {
		super(t);
	}
	getTextContent() {
		return "\n";
	}
	createDOM() {
		return document.createElement("br");
	}
	updateDOM() {
		return !1;
	}
	isInline() {
		return !0;
	}
	static importDOM() {
		return { br: (t) => function(t) {
			const e = t.parentElement;
			if (null !== e && As(e)) {
				const n = e.firstChild;
				if (n === t || n.nextSibling === t && Qn(n)) {
					const n = e.lastChild;
					if (n === t || n.previousSibling === t && Qn(n)) return !0;
				}
			}
			return !1;
		}(t) || function(t) {
			const e = t.parentElement;
			if (null !== e && As(e)) {
				const n = e.firstChild;
				if (n === t || n.nextSibling === t && Qn(n)) return !1;
				const r = e.lastChild;
				if (r === t || r.previousSibling === t && Qn(r)) return !0;
			}
			return !1;
		}(t) ? null : {
			conversion: Hn,
			priority: 0
		} };
	}
	static importJSON(t) {
		return Gn().updateFromJSON(t);
	}
};
function Hn(t) {
	return { node: Gn() };
}
function Gn() {
	return ms(new qn());
}
function Xn(t) {
	return t instanceof qn;
}
function Qn(t) {
	return yo(t) && /^( |\t|\r?\n)+$/.test(t.textContent || "");
}
function Zn(t, e) {
	return 16 & e ? "code" : e & 128 ? "mark" : 32 & e ? "sub" : 64 & e ? "sup" : null;
}
function tr(t, e) {
	return 1 & e ? "strong" : 2 & e ? "em" : "span";
}
function er(t, e, n, r, i) {
	const o = r.classList;
	let s = Qo(i, "base");
	void 0 !== s && o.add(...s), s = Qo(i, "underlineStrikethrough");
	let l = !1;
	const c = 8 & e && 4 & e;
	void 0 !== s && (8 & n && 4 & n ? (l = !0, c || o.add(...s)) : c && o.remove(...s));
	for (const t in z$4) {
		const r = z$4[t];
		if (s = Qo(i, t), void 0 !== s) if (n & r) {
			if (l && ("underline" === t || "strikethrough" === t)) {
				e & r && o.remove(...s);
				continue;
			}
			(0 === (e & r) || c && "underline" === t || "strikethrough" === t) && o.add(...s);
		} else e & r && o.remove(...s);
	}
}
function nr(t, e, n) {
	const r = e.firstChild, i = n.isComposing(), s = t + (i ? A$3 : "");
	if (null == r) e.textContent = s;
	else {
		const t = r.nodeValue;
		if (t !== s) if (i || o$1) {
			const [e, n, i] = function(t, e) {
				const n = t.length, r = e.length;
				let i = 0, o = 0;
				for (; i < n && i < r && t[i] === e[i];) i++;
				for (; o + i < n && o + i < r && t[n - o - 1] === e[r - o - 1];) o++;
				return [
					i,
					n - i - o,
					e.slice(i, r - o)
				];
			}(t, s);
			0 !== n && r.deleteData(e, n), r.insertData(e, i);
		} else r.nodeValue = s;
	}
}
function rr(t, e, n, r, i, o) {
	nr(i, t, e);
	const s = o.theme.text;
	void 0 !== s && er(0, 0, r, t, s);
}
function ir(t, e) {
	const n = document.createElement(e);
	return n.appendChild(t), n;
}
var or = class or extends zn {
	__text;
	__format;
	__style;
	__mode;
	__detail;
	static getType() {
		return "text";
	}
	static clone(t) {
		return new or(t.__text, t.__key);
	}
	afterCloneFrom(t) {
		super.afterCloneFrom(t), this.__text = t.__text, this.__format = t.__format, this.__style = t.__style, this.__mode = t.__mode, this.__detail = t.__detail;
	}
	constructor(t = "", e) {
		super(e), this.__text = t, this.__format = 0, this.__style = "", this.__mode = 0, this.__detail = 0;
	}
	getFormat() {
		return this.getLatest().__format;
	}
	getDetail() {
		return this.getLatest().__detail;
	}
	getMode() {
		return j$4[this.getLatest().__mode];
	}
	getStyle() {
		return this.getLatest().__style;
	}
	isToken() {
		return 1 === this.getLatest().__mode;
	}
	isComposing() {
		return this.__key === bo();
	}
	isSegmented() {
		return 2 === this.getLatest().__mode;
	}
	isDirectionless() {
		return !!(1 & this.getLatest().__detail);
	}
	isUnmergeable() {
		return !!(2 & this.getLatest().__detail);
	}
	hasFormat(t) {
		const e = z$4[t];
		return 0 !== (this.getFormat() & e);
	}
	isSimpleText() {
		return "text" === this.__type && 0 === this.__mode;
	}
	getTextContent() {
		return this.getLatest().__text;
	}
	getFormatFlags(t, e) {
		return Co(this.getLatest().__format, t, e);
	}
	canHaveFormat() {
		return !0;
	}
	isInline() {
		return !0;
	}
	createDOM(t, e) {
		const n = this.__format, r = Zn(0, n), i = tr(0, n), o = null === r ? i : r, s = document.createElement(o);
		let l = s;
		this.hasFormat("code") && s.setAttribute("spellcheck", "false"), null !== r && (l = document.createElement(i), s.appendChild(l));
		rr(l, this, 0, n, this.__text, t);
		const c = this.__style;
		return "" !== c && (s.style.cssText = c), s;
	}
	updateDOM(e, n, r) {
		const i = this.__text, o = e.__format, s = this.__format, l = Zn(0, o), c = Zn(0, s), a = tr(0, o), u = tr(0, s);
		if ((null === l ? a : l) !== (null === c ? u : c)) return !0;
		if (l === c && a !== u) {
			const e = n.firstChild;
			e ?? t(48);
			const o = document.createElement(u);
			return rr(o, this, 0, s, i, r), n.replaceChild(o, e), !1;
		}
		let f = n;
		null !== c && null !== l && (f = n.firstChild, f ?? t(49)), nr(i, f, this);
		const d = r.theme.text;
		void 0 !== d && o !== s && er(0, o, s, f, d);
		const h = e.__style, g = this.__style;
		return h !== g && (n.style.cssText = g), !1;
	}
	static importDOM() {
		return {
			"#text": () => ({
				conversion: ur,
				priority: 0
			}),
			b: () => ({
				conversion: lr,
				priority: 0
			}),
			code: () => ({
				conversion: hr,
				priority: 0
			}),
			em: () => ({
				conversion: hr,
				priority: 0
			}),
			i: () => ({
				conversion: hr,
				priority: 0
			}),
			mark: () => ({
				conversion: hr,
				priority: 0
			}),
			s: () => ({
				conversion: hr,
				priority: 0
			}),
			span: () => ({
				conversion: sr,
				priority: 0
			}),
			strong: () => ({
				conversion: hr,
				priority: 0
			}),
			sub: () => ({
				conversion: hr,
				priority: 0
			}),
			sup: () => ({
				conversion: hr,
				priority: 0
			}),
			u: () => ({
				conversion: hr,
				priority: 0
			})
		};
	}
	static importJSON(t) {
		return gr().updateFromJSON(t);
	}
	updateFromJSON(t) {
		return super.updateFromJSON(t).setTextContent(t.text).setFormat(t.format).setDetail(t.detail).setMode(t.mode).setStyle(t.style);
	}
	exportDOM(e) {
		let { element: n } = super.exportDOM(e);
		return ws(n) || t(132), n.style.whiteSpace = "pre-wrap", this.hasFormat("lowercase") ? n.style.textTransform = "lowercase" : this.hasFormat("uppercase") ? n.style.textTransform = "uppercase" : this.hasFormat("capitalize") && (n.style.textTransform = "capitalize"), this.hasFormat("bold") && (n = ir(n, "b")), this.hasFormat("italic") && (n = ir(n, "i")), this.hasFormat("strikethrough") && (n = ir(n, "s")), this.hasFormat("underline") && (n = ir(n, "u")), { element: n };
	}
	exportJSON() {
		return {
			detail: this.getDetail(),
			format: this.getFormat(),
			mode: this.getMode(),
			style: this.getStyle(),
			text: this.getTextContent(),
			...super.exportJSON()
		};
	}
	selectionTransform(t, e) {}
	setFormat(t) {
		const e = this.getWritable();
		return e.__format = "string" == typeof t ? z$4[t] : t, e;
	}
	setDetail(t) {
		const e = this.getWritable();
		return e.__detail = "string" == typeof t ? R$4[t] : t, e;
	}
	setStyle(t) {
		const e = this.getWritable();
		return e.__style = t, e;
	}
	toggleFormat(t) {
		const e = Co(this.getFormat(), t, null);
		return this.setFormat(e);
	}
	toggleDirectionless() {
		const t = this.getWritable();
		return t.__detail ^= 1, t;
	}
	toggleUnmergeable() {
		const t = this.getWritable();
		return t.__detail ^= 2, t;
	}
	setMode(t) {
		const e = J$5[t];
		if (this.__mode === e) return this;
		const n = this.getWritable();
		return n.__mode = e, n;
	}
	setTextContent(t) {
		if (this.__text === t) return this;
		const e = this.getWritable();
		return e.__text = t, e;
	}
	select(t, e) {
		ai();
		let n = t, r = e;
		const i = jr(), o = this.getTextContent(), s = this.__key;
		if ("string" == typeof o) {
			const t = o.length;
			void 0 === n && (n = t), void 0 === r && (r = t);
		} else n = 0, r = 0;
		if (!Nr(i)) return zr(s, n, s, r, "text", "text");
		{
			const t = bo();
			t !== i.anchor.key && t !== i.focus.key || No(s), i.setTextNodeRange(this, n, this, r);
		}
		return i;
	}
	selectStart() {
		return this.select(0, 0);
	}
	selectEnd() {
		const t = this.getTextContentSize();
		return this.select(t, t);
	}
	spliceText(t, e, n, r) {
		const i = this.getWritable(), o = i.__text, s = n.length;
		let l = t;
		l < 0 && (l = s + l, l < 0 && (l = 0));
		const c = jr();
		if (r && Nr(c)) {
			const e = t + s;
			c.setTextNodeRange(i, e, i, e);
		}
		return i.__text = o.slice(0, l) + n + o.slice(l + e), i;
	}
	canInsertTextBefore() {
		return !0;
	}
	canInsertTextAfter() {
		return !0;
	}
	splitText(...t) {
		ai();
		const e = this.getLatest(), n = e.getTextContent();
		if ("" === n) return [];
		const r = e.__key, i = bo(), o = n.length;
		t.sort((t, e) => t - e), t.push(o);
		const s = [], l = t.length;
		for (let e = 0, r = 0; e < o && r <= l; r++) {
			const i = t[r];
			i > e && (s.push(n.slice(e, i)), e = i);
		}
		const c = s.length;
		if (1 === c) return [e];
		const a = s[0], u = e.getParent();
		let f;
		const d = e.getFormat(), h = e.getStyle(), g = e.__detail;
		let _ = !1, p = null, y = null;
		const m = jr();
		if (Nr(m)) {
			const [t, e] = m.isBackward() ? [m.focus, m.anchor] : [m.anchor, m.focus];
			"text" === t.type && t.key === r && (p = t), "text" === e.type && e.key === r && (y = e);
		}
		e.isSegmented() ? (f = gr(a), f.__format = d, f.__style = h, f.__detail = g, f.__state = pt$4(e, f), _ = !0) : f = e.setTextContent(a);
		const x = [f];
		for (let t = 1; t < c; t++) {
			const n = gr(s[t]);
			n.__format = d, n.__style = h, n.__detail = g, n.__state = pt$4(e, n);
			const o = n.__key;
			i === r && No(o), x.push(n);
		}
		const C = p ? p.offset : null, S = y ? y.offset : null;
		let v = 0;
		for (const t of x) {
			if (!p && !y) break;
			const e = v + t.getTextContentSize();
			if (null !== p && null !== C && C <= e && C >= v && (p.set(t.getKey(), C - v, "text"), C < e && (p = null)), null !== y && null !== S && S <= e && S >= v) {
				y.set(t.getKey(), S - v, "text");
				break;
			}
			v = e;
		}
		if (null !== u) {
			(function(t) {
				const e = t.getPreviousSibling(), n = t.getNextSibling();
				null !== e && To(e);
				null !== n && To(n);
			})(this);
			const t = u.getWritable(), e = this.getIndexWithinParent();
			_ ? (t.splice(e, 0, x), this.remove()) : t.splice(e, 1, x), Nr(m) && Ur(m, u, e, c - 1);
		}
		return x;
	}
	mergeWithSibling(e) {
		const n = e === this.getPreviousSibling();
		n || e === this.getNextSibling() || t(50);
		const r = this.__key, i = e.__key, o = this.__text, s = o.length;
		bo() === i && No(r);
		const l = jr();
		if (Nr(l)) {
			const t = l.anchor, o = l.focus;
			null !== t && t.key === i && qr(t, n, r, e, s), null !== o && o.key === i && qr(o, n, r, e, s);
		}
		const c = e.__text, a = n ? c + o : o + c;
		this.setTextContent(a);
		const u = this.getWritable();
		return e.remove(), u;
	}
	isTextEntity() {
		return !1;
	}
};
function sr(t) {
	return {
		forChild: pr(t.style),
		node: null
	};
}
function lr(t) {
	const e = t, n = "normal" === e.style.fontWeight;
	return {
		forChild: pr(e.style, n ? void 0 : "bold"),
		node: null
	};
}
var cr = /* @__PURE__ */ new WeakMap();
function ar(t) {
	if (!ws(t)) return !1;
	if ("PRE" === t.nodeName) return !0;
	const e = t.style.whiteSpace;
	return "string" == typeof e && e.startsWith("pre");
}
function ur(e) {
	const n = e;
	null === e.parentElement && t(129);
	let r = n.textContent || "";
	if (null !== function(t) {
		let e, n = t.parentNode;
		const r = [t];
		for (; null !== n && void 0 === (e = cr.get(n)) && !ar(n);) r.push(n), n = n.parentNode;
		const i = void 0 === e ? n : e;
		for (let t = 0; t < r.length; t++) cr.set(r[t], i);
		return i;
	}(n)) {
		const t = r.split(/(\r?\n|\t)/), e = [], n = t.length;
		for (let r = 0; r < n; r++) {
			const n = t[r];
			"\n" === n || "\r\n" === n ? e.push(Gn()) : "	" === n ? e.push(mr()) : "" !== n && e.push(gr(n));
		}
		return { node: e };
	}
	if (r = r.replace(/\r/g, "").replace(/[ \t\n]+/g, " "), "" === r) return { node: null };
	if (" " === r[0]) {
		let t = n, e = !0;
		for (; null !== t && null !== (t = fr(t, !1));) {
			const n = t.textContent || "";
			if (n.length > 0) {
				/[ \t\n]$/.test(n) && (r = r.slice(1)), e = !1;
				break;
			}
		}
		e && (r = r.slice(1));
	}
	if (" " === r[r.length - 1]) {
		let t = n, e = !0;
		for (; null !== t && null !== (t = fr(t, !0));) if ((t.textContent || "").replace(/^( |\t|\r?\n)+/, "").length > 0) {
			e = !1;
			break;
		}
		e && (r = r.slice(0, r.length - 1));
	}
	return "" === r ? { node: null } : { node: gr(r) };
}
function fr(t, e) {
	let n = t;
	for (;;) {
		let t;
		for (; null === (t = e ? n.nextSibling : n.previousSibling);) {
			const t = n.parentElement;
			if (null === t) return null;
			n = t;
		}
		if (n = t, ws(n)) {
			const t = n.style.display;
			if ("" === t && !Ms(n) || "" !== t && !t.startsWith("inline")) return null;
		}
		let r = n;
		for (; null !== (r = e ? n.firstChild : n.lastChild);) n = r;
		if (yo(n)) return n;
		if ("BR" === n.nodeName) return null;
	}
}
var dr = {
	code: "code",
	em: "italic",
	i: "italic",
	mark: "highlight",
	s: "strikethrough",
	strong: "bold",
	sub: "subscript",
	sup: "superscript",
	u: "underline"
};
function hr(t) {
	const e = dr[t.nodeName.toLowerCase()];
	return void 0 === e ? { node: null } : {
		forChild: pr(t.style, e),
		node: null
	};
}
function gr(t = "") {
	return ms(new or(t));
}
function _r(t) {
	return t instanceof or;
}
function pr(t, e) {
	const n = t.fontWeight, r = t.textDecoration.split(" "), i = "700" === n || "bold" === n, o = r.includes("line-through"), s = "italic" === t.fontStyle, l = r.includes("underline"), c = t.verticalAlign;
	return (t) => _r(t) ? (i && !t.hasFormat("bold") && t.toggleFormat("bold"), o && !t.hasFormat("strikethrough") && t.toggleFormat("strikethrough"), s && !t.hasFormat("italic") && t.toggleFormat("italic"), l && !t.hasFormat("underline") && t.toggleFormat("underline"), "sub" !== c || t.hasFormat("subscript") || t.toggleFormat("subscript"), "super" !== c || t.hasFormat("superscript") || t.toggleFormat("superscript"), e && !t.hasFormat(e) && t.toggleFormat(e), t) : t;
}
var yr = class yr extends or {
	static getType() {
		return "tab";
	}
	static clone(t) {
		return new yr(t.__key);
	}
	constructor(t) {
		super("	", t), this.__detail = 2;
	}
	static importDOM() {
		return null;
	}
	createDOM(t) {
		const e = super.createDOM(t), n = Qo(t.theme, "tab");
		if (void 0 !== n) e.classList.add(...n);
		return e;
	}
	static importJSON(t) {
		return mr().updateFromJSON(t);
	}
	setTextContent(t) {
		return "	" !== t && "" !== t && e(126), super.setTextContent("	");
	}
	spliceText(e, n, r, i) {
		return "" === r && 0 === n || "	" === r && 1 === n || t(286), this;
	}
	setDetail(e) {
		return 2 !== e && t(127), this;
	}
	setMode(e) {
		return "normal" !== e && t(128), this;
	}
	canInsertTextBefore() {
		return !1;
	}
	canInsertTextAfter() {
		return !1;
	}
};
function mr() {
	return ms(new yr());
}
function xr(t) {
	return t instanceof yr;
}
var Cr = class {
	key;
	offset;
	type;
	_selection;
	constructor(t, e, n) {
		this._selection = null, this.key = t, this.offset = e, this.type = n;
	}
	is(t) {
		return this.key === t.key && this.offset === t.offset && this.type === t.type;
	}
	isBefore(t) {
		if (this.key === t.key) return this.offset < t.offset;
		return Sl(Ll(bl(this, "next")), Ll(bl(t, "next"))) < 0;
	}
	getNode() {
		const e = wo(this.key);
		return null === e && t(20), e;
	}
	set(t, e, n, r) {
		const i = this._selection, o = this.key;
		r && this.key === t && this.offset === e && this.type === n || (this.key = t, this.offset = e, this.type = n, ci() || (bo() === o && No(t), null !== i && (i.setCachedNodes(null), i.dirty = !0)));
	}
};
function Sr(t, e, n) {
	return new Cr(t, e, n);
}
function vr(t, e) {
	let n = e.__key, r = t.offset, i = "element";
	if (_r(e)) {
		i = "text";
		const t = e.getTextContentSize();
		r > t && (r = t);
	} else if (!Oi(e)) {
		const t = e.getNextSibling();
		if (_r(t)) n = t.__key, r = 0, i = "text";
		else {
			const t = e.getParent();
			t && (n = t.__key, r = e.getIndexWithinParent() + 1);
		}
	}
	t.set(n, r, i);
}
function kr(t, e) {
	if (Oi(e)) {
		const n = e.getLastDescendant();
		Oi(n) || _r(n) ? vr(t, n) : vr(t, e);
	} else vr(t, e);
}
var Tr = class Tr {
	_nodes;
	_cachedNodes;
	dirty;
	constructor(t) {
		this._cachedNodes = null, this._nodes = t, this.dirty = !1;
	}
	getCachedNodes() {
		return this._cachedNodes;
	}
	setCachedNodes(t) {
		this._cachedNodes = t;
	}
	is(t) {
		if (!wr(t)) return !1;
		const e = this._nodes, n = t._nodes;
		return e.size === n.size && Array.from(e).every((t) => n.has(t));
	}
	isCollapsed() {
		return !1;
	}
	isBackward() {
		return !1;
	}
	getStartEndPoints() {
		return null;
	}
	add(t) {
		this.dirty = !0, this._nodes.add(t), this._cachedNodes = null;
	}
	delete(t) {
		this.dirty = !0, this._nodes.delete(t), this._cachedNodes = null;
	}
	clear() {
		this.dirty = !0, this._nodes.clear(), this._cachedNodes = null;
	}
	has(t) {
		return this._nodes.has(t);
	}
	clone() {
		return new Tr(new Set(this._nodes));
	}
	extract() {
		return this.getNodes();
	}
	insertRawText(t) {}
	insertText() {}
	insertNodes(t) {
		const e = this.getNodes(), n = e.length, r = e[n - 1];
		let i;
		if (_r(r)) i = r.select();
		else {
			const t = r.getIndexWithinParent() + 1;
			i = r.getParentOrThrow().select(t, t);
		}
		i.insertNodes(t);
		for (let t = 0; t < n; t++) e[t].remove();
	}
	getNodes() {
		const t = this._cachedNodes;
		if (null !== t) return t;
		const e = this._nodes, n = [];
		for (const t of e) {
			const e = wo(t);
			null !== e && n.push(e);
		}
		return ci() || (this._cachedNodes = n), n;
	}
	getTextContent() {
		const t = this.getNodes();
		let e = "";
		for (let n = 0; n < t.length; n++) e += t[n].getTextContent();
		return e;
	}
	deleteNodes() {
		const t = this.getNodes();
		if ((jr() || $r()) === this && t[0]) {
			const e = ll(t[0], "next");
			El(xl(e, e));
		}
		for (const e of t) e.remove();
	}
};
function Nr(t) {
	return t instanceof br;
}
var br = class br {
	format;
	style;
	anchor;
	focus;
	_cachedNodes;
	dirty;
	constructor(t, e, n, r) {
		this.anchor = t, this.focus = e, t._selection = this, e._selection = this, this._cachedNodes = null, this.format = n, this.style = r, this.dirty = !1;
	}
	getCachedNodes() {
		return this._cachedNodes;
	}
	setCachedNodes(t) {
		this._cachedNodes = t;
	}
	is(t) {
		return !!Nr(t) && this.anchor.is(t.anchor) && this.focus.is(t.focus) && this.format === t.format && this.style === t.style;
	}
	isCollapsed() {
		return this.anchor.is(this.focus);
	}
	getNodes() {
		const t = this._cachedNodes;
		if (null !== t) return t;
		const e = function(t) {
			const e = [], [n, r] = t.getTextSlices();
			n && e.push(n.caret.origin);
			const i = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Set();
			for (const n of t) if (rl(n)) {
				const { origin: t } = n;
				0 === e.length ? i.add(t) : (o.add(t), e.push(t));
			} else {
				const { origin: t } = n;
				Oi(t) && o.has(t) || e.push(t);
			}
			r && e.push(r.caret.origin);
			if (nl(t.focus) && Oi(t.focus.origin) && null === t.focus.getNodeAtCaret()) for (let n = fl(t.focus.origin, "previous"); rl(n) && i.has(n.origin) && !n.origin.isEmpty() && n.origin.is(e[e.length - 1]); n = hl(n)) i.delete(n.origin), e.pop();
			for (; e.length > 1;) {
				const t = e[e.length - 1];
				if (!Oi(t) || o.has(t) || t.isEmpty() || i.has(t)) break;
				e.pop();
			}
			if (0 === e.length && t.isCollapsed()) {
				const n = Ll(t.anchor), r = Ll(t.anchor.getFlipped()), i = (t) => tl(t) ? t.origin : t.getNodeAtCaret(), o = i(n) || i(r) || (t.anchor.getNodeAtCaret() ? n.origin : r.origin);
				e.push(o);
			}
			return e;
		}(zl(Ml(this), "next"));
		return ci() || (this._cachedNodes = e), e;
	}
	setTextNodeRange(t, e, n, r) {
		this.anchor.set(t.__key, e, "text"), this.focus.set(n.__key, r, "text");
	}
	getTextContent() {
		const t = this.getNodes();
		if (0 === t.length) return "";
		const e = t[0], n = t[t.length - 1], r = this.anchor, i = this.focus, o = r.isBefore(i), [s, l] = Or(this);
		let c = "", a = !0;
		for (let u = 0; u < t.length; u++) {
			const f = t[u];
			if (Oi(f) && !f.isInline()) a || (c += "\n"), a = !f.isEmpty();
			else if (a = !1, _r(f)) {
				let t = f.getTextContent();
				f === e ? f === n ? "element" === r.type && "element" === i.type && i.offset !== r.offset || (t = s < l ? t.slice(s, l) : t.slice(l, s)) : t = o ? t.slice(s) : t.slice(l) : f === n && (t = o ? t.slice(0, l) : t.slice(0, s)), c += t;
			} else !Pi(f) && !Xn(f) || f === n && this.isCollapsed() || (c += f.getTextContent());
		}
		return c;
	}
	applyDOMRange(t) {
		const e = di(), n = e.getEditorState()._selection, r = Ir(t.startContainer, t.startOffset, t.endContainer, t.endOffset, e, n);
		if (null === r) return;
		const [i, o] = r;
		this.anchor.set(i.key, i.offset, i.type, !0), this.focus.set(o.key, o.offset, o.type, !0), Ct$4(this);
	}
	clone() {
		const t = this.anchor, e = this.focus;
		return new br(Sr(t.key, t.offset, t.type), Sr(e.key, e.offset, e.type), this.format, this.style);
	}
	toggleFormat(t) {
		this.format = Co(this.format, t, null), this.dirty = !0;
	}
	setFormat(t) {
		this.format = t, this.dirty = !0;
	}
	setStyle(t) {
		this.style = t, this.dirty = !0;
	}
	hasFormat(t) {
		const e = z$4[t];
		return 0 !== (this.format & e);
	}
	insertRawText(t) {
		const e = t.split(/(\r?\n|\t)/), n = [], r = e.length;
		for (let t = 0; t < r; t++) {
			const r = e[t];
			"\n" === r || "\r\n" === r ? n.push(Gn()) : "	" === r ? n.push(mr()) : n.push(gr(r));
		}
		this.insertNodes(n);
	}
	insertText(e) {
		const n = this.anchor, r = this.focus, i = this.format, o = this.style;
		let s = n, l = r;
		!this.isCollapsed() && r.isBefore(n) && (s = r, l = n), "element" === s.type && function(t, e, n, r) {
			const i = t.getNode(), o = i.getChildAtIndex(t.offset), s = gr();
			if (s.setFormat(n), s.setStyle(r), $i(o)) o.splice(0, 0, [s]);
			else {
				const t = Fi(i) ? ji().append(s) : s;
				null === o ? i.append(t) : o.insertBefore(t);
			}
			t.is(e) && e.set(s.__key, 0, "text"), t.set(s.__key, 0, "text");
		}(s, l, i, o), "element" === l.type && wl(l, Ll(bl(l, "next")));
		const c = s.offset;
		let a = l.offset;
		const u = this.getNodes(), f = u.length;
		let d = u[0];
		_r(d) || t(26);
		const h = d.getTextContent().length, g = d.getParentOrThrow();
		let _ = u[f - 1];
		if (1 === f && "element" === l.type && (a = h, l.set(s.key, a, "text")), this.isCollapsed() && c === h && (po(d) || !d.canInsertTextAfter() || !g.canInsertTextAfter() && null === d.getNextSibling())) {
			let t = d.getNextSibling();
			if (_r(t) && t.canInsertTextBefore() && !po(t) || (t = gr(), t.setFormat(i), t.setStyle(o), g.canInsertTextAfter() ? d.insertAfter(t) : g.insertAfter(t)), t.select(0, 0), d = t, "" !== e) return void this.insertText(e);
		} else if (this.isCollapsed() && 0 === c && (po(d) || !d.canInsertTextBefore() || !g.canInsertTextBefore() && null === d.getPreviousSibling())) {
			let t = d.getPreviousSibling();
			if (_r(t) && !po(t) || (t = gr(), t.setFormat(i), g.canInsertTextBefore() ? d.insertBefore(t) : g.insertBefore(t)), t.select(), d = t, "" !== e) return void this.insertText(e);
		} else if (d.isSegmented() && c !== h) {
			const t = gr(d.getTextContent());
			t.setFormat(i), d.replace(t), d = t;
		} else if (!this.isCollapsed() && "" !== e) {
			const t = _.getParent();
			if (!g.canInsertTextBefore() || !g.canInsertTextAfter() || Oi(t) && (!t.canInsertTextBefore() || !t.canInsertTextAfter())) return this.insertText(""), Lr(this.anchor, this.focus, null), void this.insertText(e);
		}
		if (1 === f) {
			if (_o(d)) {
				const t = gr(e);
				t.select(), d.replace(t);
				return;
			}
			const t = d.getFormat(), n = d.getStyle();
			if (c !== a || t === i && n === o) {
				if (xr(d)) {
					const t = gr(e);
					t.setFormat(i), t.setStyle(o), t.select(), d.replace(t);
					return;
				}
			} else {
				if ("" !== d.getTextContent()) {
					const t = gr(e);
					if (t.setFormat(i), t.setStyle(o), t.select(), 0 === c) d.insertBefore(t, !1);
					else {
						const [e] = d.splitText(c);
						e.insertAfter(t, !1);
					}
					t.isComposing() && "text" === this.anchor.type && (this.anchor.offset -= e.length);
					return;
				}
				d.setFormat(i), d.setStyle(o);
			}
			const r = a - c;
			d = d.spliceText(c, r, e, !0), "" === d.getTextContent() ? d.remove() : "text" === this.anchor.type && (d.isComposing() ? this.anchor.offset -= e.length : (this.format = t, this.style = n));
		} else {
			const t = /* @__PURE__ */ new Set([...d.getParentKeys(), ..._.getParentKeys()]), n = Oi(d) ? d : d.getParentOrThrow();
			let r = Oi(_) ? _ : _.getParentOrThrow(), i = _;
			if (!n.is(r) && r.isInline()) do
				i = r, r = r.getParentOrThrow();
			while (r.isInline());
			if ("text" === l.type && (0 !== a || "" === _.getTextContent()) || "element" === l.type && _.getIndexWithinParent() < a) if (_r(_) && !_o(_) && a !== _.getTextContentSize()) {
				if (_.isSegmented()) {
					const t = gr(_.getTextContent());
					_.replace(t), _ = t;
				}
				Fi(l.getNode()) || "text" !== l.type || (_ = _.spliceText(0, a, "")), t.add(_.__key);
			} else {
				const t = _.getParentOrThrow();
				t.canBeEmpty() || 1 !== t.getChildrenSize() ? _.remove() : t.remove();
			}
			else t.add(_.__key);
			const o = r.getChildren(), s = new Set(u), g = n.is(r), p = n.isInline() && null === d.getNextSibling() ? n : d;
			for (let t = o.length - 1; t >= 0; t--) {
				const e = o[t];
				if (e.is(d) || Oi(e) && e.isParentOf(d)) break;
				e.isAttached() && (!s.has(e) || e.is(i) ? g || p.insertAfter(e, !1) : e.remove());
			}
			if (!g) {
				let e = r, n = null;
				for (; null !== e;) {
					const r = e.getChildren(), i = r.length;
					(0 === i || r[i - 1].is(n)) && (t.delete(e.__key), n = e), e = e.getParent();
				}
			}
			if (_o(d)) if (c === h) d.select();
			else {
				const t = gr(e);
				t.select(), d.replace(t);
			}
			else d = d.spliceText(c, h - c, e, !0), "" === d.getTextContent() ? d.remove() : "text" === this.anchor.type && (d.isComposing() ? this.anchor.offset -= e.length : (this.format = d.getFormat(), this.style = d.getStyle()));
			for (let e = 1; e < f; e++) {
				const n = u[e], r = n.__key;
				t.has(r) || n.remove();
			}
		}
	}
	removeText() {
		const t = jr() === this;
		Ol(this, Fl(Ml(this))), t && jr() !== this && Lo(this);
	}
	formatText(t, e = null) {
		if (this.isCollapsed()) return this.toggleFormat(t), void No(null);
		const n = this.getNodes(), r = [];
		for (const t of n) _r(t) && r.push(t);
		const i = (e) => {
			n.forEach((n) => {
				if (Oi(n)) {
					const r = n.getFormatFlags(t, e);
					n.setTextFormat(r);
				}
			});
		}, o = r.length;
		if (0 === o) return this.toggleFormat(t), No(null), void i(e);
		const s = this.anchor, l = this.focus, c = this.isBackward(), a = c ? l : s, u = c ? s : l;
		let f = 0, d = r[0], h = "element" === a.type ? 0 : a.offset;
		if ("text" === a.type && h === d.getTextContentSize() && (f = 1, d = r[1], h = 0), null == d) return;
		const g = d.getFormatFlags(t, e);
		i(g);
		const _ = o - 1;
		let p = r[_];
		const y = "text" === u.type ? u.offset : p.getTextContentSize();
		if (d.is(p)) {
			if (h === y) return;
			if (po(d) || 0 === h && y === d.getTextContentSize()) d.setFormat(g);
			else {
				const t = d.splitText(h, y), e = 0 === h ? t[0] : t[1];
				e.setFormat(g), "text" === a.type && a.set(e.__key, 0, "text"), "text" === u.type && u.set(e.__key, y - h, "text");
			}
			this.format = g;
			return;
		}
		0 === h || po(d) || ([, d] = d.splitText(h), h = 0), d.setFormat(g);
		const m = p.getFormatFlags(t, g);
		y > 0 && (y === p.getTextContentSize() || po(p) || ([p] = p.splitText(y)), p.setFormat(m));
		for (let e = f + 1; e < _; e++) {
			const n = r[e], i = n.getFormatFlags(t, m);
			n.setFormat(i);
		}
		"text" === a.type && a.set(d.__key, h, "text"), "text" === u.type && u.set(p.__key, y, "text"), this.format = g | m;
	}
	insertNodes(e) {
		if (0 === e.length) return;
		if (this.isCollapsed() || this.removeText(), "root" === this.anchor.key) {
			this.insertParagraph();
			const n = jr();
			return Nr(n) || t(134), n.insertNodes(e);
		}
		const n = (this.isBackward() ? this.focus : this.anchor).getNode(), r = Us(n, Ps), i = e[e.length - 1];
		if (Oi(r) && "__language" in r) {
			if ("__language" in e[0]) this.insertText(e[0].getTextContent());
			else {
				const t = Zr(this);
				r.splice(t, 0, e), i.selectEnd();
			}
			return;
		}
		if (!e.some((t) => (Oi(t) || Pi(t)) && !t.isInline())) {
			Oi(r) || t(211, n.constructor.name, n.getType());
			const o = Zr(this);
			r.splice(o, 0, e), i.selectEnd();
			return;
		}
		const o = function(t) {
			const e = ji();
			let n = null;
			for (let r = 0; r < t.length; r++) {
				const i = t[r], o = Xn(i);
				if (o || Pi(i) && i.isInline() || Oi(i) && i.isInline() || _r(i) || i.isParentRequired()) {
					if (null === n && (n = i.createParentElementNode(), e.append(n), o)) continue;
					null !== n && n.append(i);
				} else e.append(i), n = null;
			}
			return e;
		}(e), s = o.getLastDescendant(), l = o.getChildren(), c = !Oi(r) || !r.isEmpty() ? this.insertParagraph() : null, a = l[l.length - 1];
		let u = l[0];
		var f;
		Oi(f = u) && Ps(f) && !f.isEmpty() && Oi(r) && (!r.isEmpty() || r.canMergeWhenEmpty()) && (Oi(r) || t(211, n.constructor.name, n.getType()), r.append(...u.getChildren()), u = l[1]), u && (null === r && t(212, n.constructor.name, n.getType()), function(e, n) {
			const r = n.getParentOrThrow().getLastChild();
			let i = n;
			const o = [n];
			for (; i !== r;) i.getNextSibling() || t(140), i = i.getNextSibling(), o.push(i);
			let s = e;
			for (const t of o) s = s.insertAfter(t);
		}(r, u));
		const d = Us(s, Ps);
		c && Oi(d) && (c.canMergeWhenEmpty() || Ps(a)) && (d.append(...c.getChildren()), c.remove()), Oi(r) && r.isEmpty() && r.remove(), s.selectEnd();
		const h = Oi(r) ? r.getLastChild() : null;
		Xn(h) && d !== r && h.remove();
	}
	insertParagraph() {
		if ("root" === this.anchor.key) {
			const t = ji();
			return Do().splice(this.anchor.offset, 0, [t]), t.select(), t;
		}
		const e = Zr(this), n = Us(this.anchor.getNode(), Ps);
		Oi(n) || t(213);
		const r = n.getChildAtIndex(e), i = r ? [r, ...r.getNextSiblings()] : [], o = n.insertNewAfter(this, !1);
		return o ? (o.append(...i), o.selectStart(), o) : null;
	}
	insertLineBreak(t) {
		const e = Gn();
		if (this.insertNodes([e]), t) {
			const t = e.getParentOrThrow(), n = e.getIndexWithinParent();
			t.select(n, n);
		}
	}
	extract() {
		const t = [...this.getNodes()], e = t.length;
		let n = t[0], r = t[e - 1];
		const [i, o] = Or(this), s = this.isBackward(), [l, c] = s ? [this.focus, this.anchor] : [this.anchor, this.focus], [a, u] = s ? [o, i] : [i, o];
		if (0 === e) return [];
		if (1 === e) {
			if (_r(n) && !this.isCollapsed()) {
				const t = n.splitText(a, u), e = 0 === a ? t[0] : t[1];
				return e ? (l.set(e.getKey(), 0, "text"), c.set(e.getKey(), e.getTextContentSize(), "text"), [e]) : [];
			}
			return [n];
		}
		if (_r(n) && (a === n.getTextContentSize() ? t.shift() : 0 !== a && ([, n] = n.splitText(a), t[0] = n, l.set(n.getKey(), 0, "text"))), _r(r)) {
			const e = r.getTextContent().length;
			0 === u ? t.pop() : u !== e && ([r] = r.splitText(u), t[t.length - 1] = r, c.set(r.getKey(), r.getTextContentSize(), "text"));
		}
		return t;
	}
	modify(t, e, n) {
		if (ei(this, t, e, n)) return;
		const r = "move" === t, i = di(), o = ks(hs(i));
		if (!o) return;
		const s = i._blockCursorElement, l = i._rootElement, c = this.focus.getNode();
		if (null === l || null === s || !Oi(c) || c.isInline() || c.canBeEmpty() || vs(s, i, l), this.dirty) {
			let t = os(i, this.anchor.key), e = os(i, this.focus.key);
			"text" === this.anchor.type && (t = xo(t)), "text" === this.focus.type && (e = xo(e)), t && e && Hr(o, t, this.anchor.offset, e, this.focus.offset);
		}
		if (function(t, e, n, r) {
			t.modify(e, n, r);
		}(o, t, e ? "backward" : "forward", n), o.rangeCount > 0) {
			const t = o.getRangeAt(0), n = this.anchor.getNode(), i = Fi(n) ? n : _s(n);
			if (this.applyDOMRange(t), this.dirty = !0, !r) {
				const n = this.getNodes(), r = [];
				let s = !1;
				for (let t = 0; t < n.length; t++) {
					const e = n[t];
					fs(e, i) ? r.push(e) : s = !0;
				}
				if (s && r.length > 0) if (e) {
					const t = r[0];
					Oi(t) ? t.selectStart() : t.getParentOrThrow().selectStart();
				} else {
					const t = r[r.length - 1];
					Oi(t) ? t.selectEnd() : t.getParentOrThrow().selectEnd();
				}
				o.anchorNode === t.startContainer && o.anchorOffset === t.startOffset || function(t) {
					const e = t.focus, n = t.anchor, r = n.key, i = n.offset, o = n.type;
					n.set(e.key, e.offset, e.type, !0), e.set(r, i, o, !0);
				}(this);
			}
		}
		"lineboundary" === n && ei(this, t, e, n, "decorators");
	}
	forwardDeletion(t, e, n) {
		if (!n && ("element" === t.type && Oi(e) && t.offset === e.getChildrenSize() || "text" === t.type && t.offset === e.getTextContentSize())) {
			const t = e.getParent(), n = e.getNextSibling() || (null === t ? null : t.getNextSibling());
			if (Oi(n) && n.isShadowRoot()) return !0;
		}
		return !1;
	}
	deleteCharacter(t) {
		const e = this.isCollapsed();
		if (this.isCollapsed()) {
			const e = this.anchor;
			let n = e.getNode();
			if (this.forwardDeletion(e, n, t)) return;
			const r = yl(bl(e, t ? "previous" : "next"));
			if (r.getTextSlices().every((t) => null === t || 0 === t.distance)) {
				let t = { type: "initial" };
				for (const e of r.iterNodeCarets("shadowRoot")) if (rl(e)) if (e.origin.isInline());
				else {
					if (e.origin.isShadowRoot()) {
						if ("merge-block" === t.type) break;
						if (Oi(r.anchor.origin) && r.anchor.origin.isEmpty()) {
							const t = Ll(e);
							Ol(this, xl(t, t)), r.anchor.origin.remove();
						}
						return;
					}
					"merge-next-block" !== t.type && "merge-block" !== t.type || (t = {
						block: t.block,
						caret: e,
						type: "merge-block"
					});
				}
				else {
					if ("merge-block" === t.type) break;
					if (nl(e)) {
						if (Oi(e.origin)) {
							if (e.origin.isInline()) {
								if (!e.origin.isParentOf(r.anchor.origin)) break;
							} else t = {
								block: e.origin,
								type: "merge-next-block"
							};
							continue;
						}
						if (Pi(e.origin)) {
							if (e.origin.isIsolated());
							else if ("merge-next-block" === t.type && (e.origin.isKeyboardSelectable() || !e.origin.isInline()) && Oi(r.anchor.origin) && r.anchor.origin.isEmpty()) {
								r.anchor.origin.remove();
								const t = Br();
								t.add(e.origin.getKey()), Lo(t);
							} else e.origin.remove();
							return;
						}
						break;
					}
				}
				if ("merge-block" === t.type) {
					const { caret: e, block: n } = t;
					return Ol(this, xl(!e.origin.isEmpty() && n.isEmpty() ? Al(ll(n, e.direction)) : r.anchor, e)), this.removeText();
				}
			}
			const i = this.focus;
			if (this.modify("extend", t, "character"), this.isCollapsed()) {
				if (t && 0 === e.offset && Mr(this, e.getNode())) return;
			} else {
				const r = "text" === i.type ? i.getNode() : null;
				if (n = "text" === e.type ? e.getNode() : null, null !== r && r.isSegmented()) {
					const e = i.offset, o = r.getTextContentSize();
					if (r.is(n) || t && e !== o || !t && 0 !== e) return void Pr(r, t, e);
				} else if (null !== n && n.isSegmented()) {
					const i = e.offset, o = n.getTextContentSize();
					if (n.is(r) || t && 0 !== i || !t && i !== o) return void Pr(n, t, i);
				}
				(function(t, e) {
					const n = t.anchor, r = t.focus, i = n.getNode();
					if (i === r.getNode() && "text" === n.type && "text" === r.type) {
						const t = n.offset, o = r.offset, s = t < o, l = s ? t : o, c = s ? o : t, a = c - 1;
						if (l !== a) (function(t) {
							return !(Ko(t) || Ar(t));
						})(i.getTextContent().slice(l, c)) && (e ? r.set(r.key, a, r.type) : n.set(n.key, a, n.type));
					}
				})(this, t);
			}
		}
		if (this.removeText(), t && !e && this.isCollapsed() && "element" === this.anchor.type && 0 === this.anchor.offset) {
			const t = this.anchor.getNode();
			t.isEmpty() && Fi(t.getParent()) && null === t.getPreviousSibling() && Mr(this, t);
		}
	}
	deleteLine(t) {
		this.isCollapsed() && this.modify("extend", t, "lineboundary"), this.isCollapsed() ? this.deleteCharacter(t) : this.removeText();
	}
	deleteWord(t) {
		if (this.isCollapsed()) {
			const e = this.anchor, n = e.getNode();
			if (this.forwardDeletion(e, n, t)) return;
			this.modify("extend", t, "word");
		}
		this.removeText();
	}
	isBackward() {
		return this.focus.isBefore(this.anchor);
	}
	getStartEndPoints() {
		return [this.anchor, this.focus];
	}
};
function wr(t) {
	return t instanceof Tr;
}
function Er(t) {
	const e = t.offset;
	if ("text" === t.type) return e;
	const n = t.getNode();
	return e === n.getChildrenSize() ? n.getTextContent().length : 0;
}
function Or(t) {
	const e = t.getStartEndPoints();
	if (null === e) return [0, 0];
	const [n, r] = e;
	return "element" === n.type && "element" === r.type && n.key === r.key && n.offset === r.offset ? [0, 0] : [Er(n), Er(r)];
}
function Mr(t, e) {
	for (let n = e; n; n = n.getParent()) {
		if (Oi(n)) {
			if (n.collapseAtStart(t)) return !0;
			if (ps(n)) break;
		}
		if (n.getPreviousSibling()) break;
	}
	return !1;
}
var Ar = (() => {
	try {
		const t = /* @__PURE__ */ new RegExp("\\p{Emoji}", "u"), e = t.test.bind(t);
		if (e("❤️") && e("#️⃣") && e("👍")) return e;
	} catch (t) {}
	return () => !1;
})();
function Pr(t, e, n) {
	const r = t, i = r.getTextContent().split(/(?=\s)/g), o = i.length;
	let s = 0, l = 0;
	for (let t = 0; t < o; t++) {
		const r = t === o - 1;
		if (l = s, s += i[t].length, e && s === n || s > n || r) {
			i.splice(t, 1), r && (l = void 0);
			break;
		}
	}
	const c = i.join("").trim();
	"" === c ? r.remove() : (r.setTextContent(c), r.select(l, l));
}
function Dr(e, n, r, i) {
	let o, s = n;
	if (ws(e)) {
		let l = !1;
		const c = e.childNodes, a = c.length, u = i._blockCursorElement;
		s === a && (l = !0, s = a - 1);
		let f = c[s], d = !1;
		if (f === u) f = c[s + 1], d = !0;
		else if (null !== u) {
			const t = u.parentNode;
			if (e === t) n > Array.prototype.indexOf.call(t.children, u) && s--;
		}
		if (o = Io(f), _r(o)) s = al(o, l ? "next" : "previous");
		else {
			let c = Io(e);
			if (null === c) return null;
			if (Oi(c)) {
				const a = i.getElementByKey(c.getKey());
				null === a && t(214);
				const u = c.getDOMSlot(a);
				[c, s] = u.resolveChildIndex(c, a, e, n), Oi(c) || t(215), l && s >= c.getChildrenSize() && (s = Math.max(0, c.getChildrenSize() - 1));
				let f = c.getChildAtIndex(s);
				if (Oi(f) && function(t, e, n) {
					const r = t.getParent();
					return null === n || null === r || !r.canBeEmpty() || r !== n.getNode();
				}(f, 0, r)) {
					const t = l ? f.getLastDescendant() : f.getFirstDescendant();
					null === t ? c = f : (f = t, c = Oi(f) ? f : f.getParentOrThrow()), s = 0;
				}
				_r(f) ? (o = f, c = null, s = al(f, l ? "next" : "previous")) : f !== c && l && !d && (Oi(c) || t(216), s = Math.min(c.getChildrenSize(), s + 1));
			} else {
				const t = c.getIndexWithinParent();
				s = 0 === n && Pi(c) && Io(e) === c ? t : t + 1, c = c.getParentOrThrow();
			}
			if (Oi(c)) return Sr(c.__key, s, "element");
		}
	} else o = Io(e);
	return _r(o) ? Sr(o.__key, al(o, s, "clamp"), "text") : null;
}
function Fr(t, e, n) {
	const r = t.offset, i = t.getNode();
	if (0 === r) {
		const r = i.getPreviousSibling(), o = i.getParent();
		if (e) {
			if ((n || !e) && null === r && Oi(o) && o.isInline()) {
				const e = o.getPreviousSibling();
				_r(e) && t.set(e.__key, e.getTextContent().length, "text");
			}
		} else Oi(r) && !n && r.isInline() ? t.set(r.__key, r.getChildrenSize(), "element") : _r(r) && t.set(r.__key, r.getTextContent().length, "text");
	} else if (r === i.getTextContent().length) {
		const r = i.getNextSibling(), o = i.getParent();
		if (e && Oi(r) && r.isInline()) t.set(r.__key, 0, "element");
		else if ((n || e) && null === r && Oi(o) && o.isInline() && !o.canInsertTextAfter()) {
			const e = o.getNextSibling();
			_r(e) && t.set(e.__key, 0, "text");
		}
	}
}
function Lr(t, e, n) {
	if ("text" === t.type && "text" === e.type) {
		const r = t.isBefore(e), i = t.is(e);
		Fr(t, r, i), Fr(e, !r, i), i && e.set(t.key, t.offset, t.type);
		const o = di();
		if (o.isComposing() && o._compositionKey !== t.key && Nr(n)) {
			const r = n.anchor, i = n.focus;
			t.set(r.key, r.offset, r.type, !0), e.set(i.key, i.offset, i.type, !0);
		}
	}
}
function Ir(t, e, n, r, i, o) {
	if (null === t || null === n || !ao(i, t, n)) return null;
	const s = Dr(t, e, Nr(o) ? o.anchor : null, i);
	if (null === s) return null;
	const l = Dr(n, r, Nr(o) ? o.focus : null, i);
	if (null === l) return null;
	if ("element" === s.type && "element" === l.type) {
		const e = Io(t), r = Io(n);
		if (Pi(e) && Pi(r)) return null;
	}
	return Lr(s, l, o), [s, l];
}
function zr(t, e, n, r, i, o) {
	const s = fi(), l = new br(Sr(t, e, i), Sr(n, r, o), 0, "");
	return l.dirty = !0, s._selection = l, l;
}
function Rr() {
	return new br(Sr("root", 0, "element"), Sr("root", 0, "element"), 0, "");
}
function Br() {
	return new Tr(/* @__PURE__ */ new Set());
}
function Jr(t, e, n, r) {
	const i = n._window;
	if (null === i) return null;
	const o = r || i.event, s = o ? o.type : void 0, l = "selectionchange" === s, c = !Y$6 && (l || "beforeinput" === s || "compositionstart" === s || "compositionend" === s || "click" === s && o && 3 === o.detail || "drop" === s || void 0 === s);
	let a, u, f, d;
	if (Nr(t) && !c) return t.clone();
	if (null === e) return null;
	if (a = e.anchorNode, u = e.focusNode, f = e.anchorOffset, d = e.focusOffset, (l || void 0 === s) && Nr(t) && !ao(n, a, u)) return t.clone();
	const h = Ir(a, f, u, d, n, t);
	if (null === h) return null;
	const [g, _] = h;
	return new br(g, _, Nr(t) ? t.format : 0, Nr(t) ? t.style : "");
}
function jr() {
	return fi()._selection;
}
function $r() {
	return di()._editorState._selection;
}
function Ur(t, e, n, r = 1) {
	const i = t.anchor, o = t.focus, s = i.getNode(), l = o.getNode();
	if (!e.is(s) && !e.is(l)) return;
	const c = e.__key;
	if (t.isCollapsed()) {
		const e = i.offset;
		if (n <= e && r > 0 || n < e && r < 0) {
			const n = Math.max(0, e + r);
			i.set(c, n, "element"), o.set(c, n, "element"), Vr(t);
		}
	} else {
		const s = t.isBackward(), l = s ? o : i, a = l.getNode(), u = s ? i : o, f = u.getNode();
		if (e.is(a)) {
			const t = l.offset;
			(n <= t && r > 0 || n < t && r < 0) && l.set(c, Math.max(0, t + r), "element");
		}
		if (e.is(f)) {
			const t = u.offset;
			(n <= t && r > 0 || n < t && r < 0) && u.set(c, Math.max(0, t + r), "element");
		}
	}
	Vr(t);
}
function Vr(t) {
	const e = t.anchor, n = e.offset, r = t.focus, i = r.offset, o = e.getNode(), s = r.getNode();
	if (t.isCollapsed()) {
		if (!Oi(o)) return;
		const t = o.getChildrenSize(), i = n >= t, s = i ? o.getChildAtIndex(t - 1) : o.getChildAtIndex(n);
		if (_r(s)) {
			let t = 0;
			i && (t = s.getTextContentSize()), e.set(s.__key, t, "text"), r.set(s.__key, t, "text");
		}
		return;
	}
	if (Oi(o)) {
		const t = o.getChildrenSize(), r = n >= t, i = r ? o.getChildAtIndex(t - 1) : o.getChildAtIndex(n);
		if (_r(i)) {
			let t = 0;
			r && (t = i.getTextContentSize()), e.set(i.__key, t, "text");
		}
	}
	if (Oi(s)) {
		const t = s.getChildrenSize(), e = i >= t, n = e ? s.getChildAtIndex(t - 1) : s.getChildAtIndex(i);
		if (_r(n)) {
			let t = 0;
			e && (t = n.getTextContentSize()), r.set(n.__key, t, "text");
		}
	}
}
function Yr(t, e, n, r, i) {
	let o = null, s = 0, l = null;
	null !== r ? (o = r.__key, _r(r) ? (s = r.getTextContentSize(), l = "text") : Oi(r) && (s = r.getChildrenSize(), l = "element")) : null !== i && (o = i.__key, _r(i) ? l = "text" : Oi(i) && (l = "element")), null !== o && null !== l ? t.set(o, s, l) : (s = e.getIndexWithinParent(), -1 === s && (s = n.getChildrenSize()), t.set(n.__key, s, "element"));
}
function qr(t, e, n, r, i) {
	"text" === t.type ? t.set(n, t.offset + (e ? 0 : i), "text") : t.offset > r.getIndexWithinParent() && t.set(t.key, t.offset - 1, "element");
}
function Hr(t, e, n, r, i) {
	try {
		t.setBaseAndExtent(e, n, r, i);
	} catch (t) {}
}
function Gr(t, e, n, r, i, s, l) {
	const c = r.anchorNode, a = r.focusNode, u = r.anchorOffset, f = r.focusOffset, d = document.activeElement;
	if (i.has("collaboration") && d !== s || null !== d && co(d)) return;
	if (!Nr(e)) return void (null !== t && ao(n, c, a) && r.removeAllRanges());
	const h = e.anchor, g = e.focus, _ = h.key, p = g.key, y = os(n, _), m = os(n, p), x = h.offset, C = g.offset, S = e.format, v = e.style, k = e.isCollapsed();
	let T = y, N = m, b = !1;
	if ("text" === h.type) {
		T = xo(y);
		const t = h.getNode();
		b = t.getFormat() !== S || t.getStyle() !== v;
	} else Nr(t) && "text" === t.anchor.type && (b = !0);
	var w, E, O, M, A;
	if (("text" === g.type && (N = xo(m)), null !== T && null !== N) && (k && (null === t || b || Nr(t) && (t.format !== S || t.style !== v)) && (w = S, E = v, O = x, M = _, A = performance.now(), gn$1 = [
		w,
		E,
		O,
		M,
		A
	]), u !== x || f !== C || c !== T || a !== N || "Range" === r.type && k || (null !== d && s.contains(d) || i.has("skip-selection-focus") || s.focus({ preventScroll: !0 }), "element" === h.type))) {
		if (Hr(r, T, x, N, C), !o$1 || !e.isCollapsed() || null === s || i.has("skip-selection-focus") || null !== document.activeElement && s.contains(document.activeElement) || s.focus({ preventScroll: !0 }), !i.has("skip-scroll-into-view") && e.isCollapsed() && null !== s && s === document.activeElement) {
			const t = Nr(e) && "element" === e.anchor.type ? T.childNodes[x] || null : r.rangeCount > 0 ? r.getRangeAt(0) : null;
			if (null !== t) {
				let e;
				if (t instanceof Text) {
					const n = document.createRange();
					n.selectNode(t), e = n.getBoundingClientRect();
				} else e = t.getBoundingClientRect();
				(function(t, e, n) {
					const r = ls(n), i = ds(r);
					if (null === r || null === i) return;
					let { top: o, bottom: s } = e, l = 0, c = 0, a = n;
					for (; null !== a;) {
						const e = a === r.body;
						if (e) l = 0, c = hs(t).innerHeight;
						else {
							const t = a.getBoundingClientRect();
							l = t.top, c = t.bottom;
						}
						let n = 0;
						if (o < l ? n = -(l - o) : s > c && (n = s - c), 0 !== n) if (e) i.scrollBy(0, n);
						else {
							const t = a.scrollTop;
							a.scrollTop += n;
							const e = a.scrollTop - t;
							o -= e, s -= e;
						}
						if (e) break;
						a = ss(a);
					}
				})(n, e, s);
			}
		}
		ln$1 = !0;
	}
}
function Xr(t) {
	let e = jr() || $r();
	null === e && (e = Do().selectEnd()), e.insertNodes(t);
}
function Zr(e) {
	let n = e;
	e.isCollapsed() || n.removeText();
	const r = jr();
	Nr(r) && (n = r), Nr(n) || t(161);
	const i = n.anchor;
	let o = i.getNode(), s = i.offset;
	for (; !Ps(o);) {
		const t = o;
		if ([o, s] = ti(o, s), t.is(o)) break;
	}
	return s;
}
function ti(t, e) {
	const n = t.getParent();
	if (!n) {
		const t = ji();
		return Do().append(t), t.select(), [Do(), 0];
	}
	if (_r(t)) {
		const r = t.splitText(e);
		if (0 === r.length) return [n, t.getIndexWithinParent()];
		const i = 0 === e ? 0 : 1;
		return [n, r[0].getIndexWithinParent() + i];
	}
	if (!Oi(t) || 0 === e) return [n, t.getIndexWithinParent()];
	const r = t.getChildAtIndex(e);
	if (r) {
		const n = new br(Sr(t.__key, e, "element"), Sr(t.__key, e, "element"), 0, ""), i = t.insertNewAfter(n);
		i && i.append(r, ...r.getNextSiblings());
	}
	return [n, t.getIndexWithinParent() + 1];
}
function ei(t, e, n, r, i = "decorators-and-blocks") {
	if ("move" === e && "character" === r && !t.isCollapsed()) {
		const [e, r] = n === t.isBackward() ? [t.focus, t.anchor] : [t.anchor, t.focus];
		return r.set(e.key, e.offset, e.type), !0;
	}
	const o = bl(t.focus, n ? "previous" : "next"), s = "lineboundary" === r, l = "move" === e;
	let c = o, a = "decorators-and-blocks" === i;
	if (!Il(c)) {
		for (const t of c) {
			a = !1;
			const { origin: e } = t;
			if (!Pi(e) || e.isIsolated() || (c = t, !s || !e.isInline())) break;
		}
		if (a) for (const t of yl(o).iterNodeCarets("extend" === e ? "shadowRoot" : "root")) {
			if (rl(t)) t.origin.isInline() || (c = t);
			else {
				if (Oi(t.origin)) continue;
				Pi(t.origin) && !t.origin.isInline() && (c = t);
			}
			break;
		}
	}
	if (c === o) return !1;
	if (l && !s && Pi(c.origin) && c.origin.isKeyboardSelectable()) {
		const t = Br();
		return t.add(c.origin.getKey()), Lo(t), !0;
	}
	return c = Ll(c), l && wl(t.anchor, c), wl(t.focus, c), a || !s;
}
var ni = null;
var ri = null;
var ii = !1;
var oi = !1;
var si = 0;
var li = {
	characterData: !0,
	childList: !0,
	subtree: !0
};
function ci() {
	return ii || null !== ni && ni._readOnly;
}
function ai() {
	ii && t(13);
}
function ui() {
	si > 99 && t(14);
}
function fi() {
	return null === ni && t(195, hi()), ni;
}
function di() {
	return null === ri && t(196, hi()), ri;
}
function hi() {
	let t = 0;
	const e = /* @__PURE__ */ new Set(), n = Zi.version;
	if ("undefined" != typeof window) for (const r of document.querySelectorAll("[contenteditable]")) {
		const i = ho(r);
		if (uo(i)) t++;
		else if (i) {
			let t = String(i.constructor.version || "<0.17.1");
			t === n && (t += " (separately built, likely a bundler configuration issue)"), e.add(t);
		}
	}
	let r = ` Detected on the page: ${t} compatible editor(s) with version ${n}`;
	return e.size && (r += ` and incompatible editors with versions ${Array.from(e).join(", ")}`), r;
}
function gi() {
	return ri;
}
function _i(t, e, n) {
	const r = e.__type, i = io(t, r);
	let o = n.get(r);
	void 0 === o && (o = Array.from(i.transforms), n.set(r, o));
	const s = o.length;
	for (let t = 0; t < s && (o[t](e), e.isAttached()); t++);
}
function pi(t, e) {
	return void 0 !== t && t.__key !== e && t.isAttached();
}
function yi(t, e) {
	if (!e) return;
	const n = t._updateTags;
	let r = e;
	Array.isArray(e) || (r = [e]);
	for (const t of r) n.add(t);
}
function xi(e, n) {
	const r = e.type, i = n.get(r);
	void 0 === i && t(17, r);
	const o = i.klass;
	e.type !== o.getType() && t(18, o.name);
	const s = o.importJSON(e), l = e.children;
	if (Oi(s) && Array.isArray(l)) for (let t = 0; t < l.length; t++) {
		const e = xi(l[t], n);
		s.append(e);
	}
	return s;
}
function Ci(t, e, n) {
	const r = ni, i = ii, o = ri;
	ni = e, ii = !0, ri = t;
	try {
		return n();
	} finally {
		ni = r, ii = i, ri = o;
	}
}
function Si(t, e) {
	const n = t._pendingEditorState, r = t._rootElement, i = t._headless || null === r;
	if (null === n) return;
	const o = t._editorState, s = o._selection, l = n._selection, c = 0 !== t._dirtyType, a = ni, u = ii, f = ri, d = t._updating, h = t._observer;
	let g = null;
	if (t._pendingEditorState = null, t._editorState = n, !i && c && null !== h) {
		ri = t, ni = n, ii = !1, t._updating = !0;
		try {
			const e = t._dirtyType, r = t._dirtyElements, i = t._dirtyLeaves;
			h.disconnect(), g = te$3(o, n, t, e, r, i);
		} catch (e) {
			if (e instanceof Error && t._onError(e), oi) throw e;
			Gi(t, null, r, n), nt$5(t), t._dirtyType = 2, oi = !0, Si(t, o), oi = !1;
			return;
		} finally {
			h.observe(r, li), t._updating = d, ni = a, ii = u, ri = f;
		}
	}
	n._readOnly || (n._readOnly = !0);
	const _ = t._dirtyLeaves, p = t._dirtyElements, y = t._normalizedNodes, m = t._updateTags, x = t._deferred;
	c && (t._dirtyType = 0, t._cloneNotNeeded.clear(), t._dirtyLeaves = /* @__PURE__ */ new Set(), t._dirtyElements = /* @__PURE__ */ new Map(), t._normalizedNodes = /* @__PURE__ */ new Set(), t._updateTags = /* @__PURE__ */ new Set()), function(t, e) {
		const n = t._decorators;
		let r = t._pendingDecorators || n;
		const i = e._nodeMap;
		let o;
		for (o in r) i.has(o) || (r === n && (r = Ao(t)), delete r[o]);
	}(t, n);
	const C = i ? null : ks(hs(t));
	if (t._editable && null !== C && (c || null === l || l.dirty || !l.is(s)) && null !== r && !m.has("skip-dom-selection")) {
		ri = t, ni = n;
		try {
			if (null !== h && h.disconnect(), c || null === l || l.dirty) {
				const e = t._blockCursorElement;
				null !== e && vs(e, t, r), Gr(s, l, t, C, m, r);
			}
			(function(t, e, n) {
				let r = t._blockCursorElement;
				if (Nr(n) && n.isCollapsed() && "element" === n.anchor.type && e.contains(document.activeElement)) {
					const i = n.anchor, o = i.getNode(), s = i.offset;
					let l = !1, c = null;
					if (s === o.getChildrenSize()) Ss(o.getChildAtIndex(s - 1)) && (l = !0);
					else {
						const e = o.getChildAtIndex(s);
						if (null !== e && Ss(e)) {
							const n = e.getPreviousSibling();
							(null === n || Ss(n)) && (l = !0, c = t.getElementByKey(e.__key));
						}
					}
					if (l) {
						const n = t.getElementByKey(o.__key);
						null === r && (t._blockCursorElement = r = function(t) {
							const e = t.theme, n = document.createElement("div");
							n.contentEditable = "false", n.setAttribute("data-lexical-cursor", "true");
							let r = e.blockCursor;
							if (void 0 !== r) {
								if ("string" == typeof r) r = e.blockCursor = Hl(r);
								void 0 !== r && n.classList.add(...r);
							}
							return n;
						}(t._config)), e.style.caretColor = "transparent", null === c ? n.appendChild(r) : n.insertBefore(r, c);
						return;
					}
				}
				null !== r && vs(r, t, e);
			})(t, r, l);
		} finally {
			null !== h && h.observe(r, li), ri = f, ni = a;
		}
	}
	null !== g && function(t, e, n, r, i) {
		const o = Array.from(t._listeners.mutation), s = o.length;
		for (let t = 0; t < s; t++) {
			const [s, l] = o[t];
			for (const t of l) {
				const o = e.get(t);
				void 0 !== o && s(o, {
					dirtyLeaves: r,
					prevEditorState: i,
					updateTags: n
				});
			}
		}
	}(t, g, m, _, o), Nr(l) || null === l || null !== s && s.is(l) || t.dispatchCommand(re$1, void 0);
	const S = t._pendingDecorators;
	null !== S && (t._decorators = S, t._pendingDecorators = null, vi("decorator", t, !0, S)), function(t, e, n) {
		const r = Po(e), i = Po(n);
		r !== i && vi("textcontent", t, !0, i);
	}(t, e || o, n), vi("update", t, !0, {
		dirtyElements: p,
		dirtyLeaves: _,
		editorState: n,
		mutatedNodes: g,
		normalizedNodes: y,
		prevEditorState: e || o,
		tags: m
	}), function(t, e) {
		if (t._deferred = [], 0 !== e.length) {
			const n = t._updating;
			t._updating = !0;
			try {
				for (let t = 0; t < e.length; t++) e[t]();
			} finally {
				t._updating = n;
			}
		}
	}(t, x), function(t) {
		const e = t._updates;
		if (0 !== e.length) {
			const n = e.shift();
			if (n) {
				const [e, r] = n;
				Ti(t, e, r);
			}
		}
	}(t);
}
function vi(t, e, n, ...r) {
	const i = e._updating;
	e._updating = n;
	try {
		const n = Array.from(e._listeners[t]);
		for (let t = 0; t < n.length; t++) n[t].apply(null, r);
	} finally {
		e._updating = i;
	}
}
function ki(e, n) {
	const r = e._updates;
	let i = n || !1;
	for (; 0 !== r.length;) {
		const n = r.shift();
		if (n) {
			const [r, o] = n, s = e._pendingEditorState;
			let l;
			void 0 !== o && (l = o.onUpdate, o.skipTransforms && (i = !0), o.discrete && (null === s && t(191), s._flushSync = !0), l && e._deferred.push(l), yi(e, o.tag)), null == s ? Ti(e, r, o) : r();
		}
	}
	return i;
}
function Ti(e, n, r) {
	const i = e._updateTags;
	let o, s = !1, l = !1;
	void 0 !== r && (o = r.onUpdate, yi(e, r.tag), s = r.skipTransforms || !1, l = r.discrete || !1), o && e._deferred.push(o);
	const c = e._editorState;
	let a = e._pendingEditorState, u = !1;
	(null === a || a._readOnly) && (a = e._pendingEditorState = Li(a || c), u = !0), a._flushSync = l;
	const f = ni, d = ii, h = ri, g = e._updating;
	ni = a, ii = !1, e._updating = !0, ri = e;
	const _ = e._headless || null === e.getRootElement();
	eo(null);
	try {
		u && (_ ? null !== c._selection && (a._selection = c._selection.clone()) : a._selection = function(t, e) {
			const n = t.getEditorState()._selection, r = ks(hs(t));
			return Nr(n) || null == n ? Jr(n, r, t, e) : n.clone();
		}(e, r && r.event || null));
		const i = e._compositionKey;
		n(), s = ki(e, s), function(t, e) {
			const n = e.getEditorState()._selection, r = t._selection;
			if (Nr(r)) {
				const t = r.anchor, e = r.focus;
				let i;
				if ("text" === t.type && (i = t.getNode(), i.selectionTransform(n, r)), "text" === e.type) {
					const t = e.getNode();
					i !== t && t.selectionTransform(n, r);
				}
			}
		}(a, e), 0 !== e._dirtyType && (s ? function(t, e) {
			const n = e._dirtyLeaves, r = t._nodeMap;
			for (const t of n) {
				const e = r.get(t);
				_r(e) && e.isAttached() && e.isSimpleText() && !e.isUnmergeable() && xt$5(e);
			}
		}(a, e) : function(t, e) {
			const n = e._dirtyLeaves, r = e._dirtyElements, i = t._nodeMap, o = bo(), s = /* @__PURE__ */ new Map();
			let l = n, c = l.size, a = r, u = a.size;
			for (; c > 0 || u > 0;) {
				if (c > 0) {
					e._dirtyLeaves = /* @__PURE__ */ new Set();
					for (const t of l) {
						const r = i.get(t);
						_r(r) && r.isAttached() && r.isSimpleText() && !r.isUnmergeable() && xt$5(r), void 0 !== r && pi(r, o) && _i(e, r, s), n.add(t);
					}
					if (l = e._dirtyLeaves, c = l.size, c > 0) {
						si++;
						continue;
					}
				}
				e._dirtyLeaves = /* @__PURE__ */ new Set(), e._dirtyElements = /* @__PURE__ */ new Map(), a.delete("root") && a.set("root", !0);
				for (const t of a) {
					const n = t[0], l = t[1];
					if (r.set(n, l), !l) continue;
					const c = i.get(n);
					void 0 !== c && pi(c, o) && _i(e, c, s);
				}
				l = e._dirtyLeaves, c = l.size, a = e._dirtyElements, u = a.size, si++;
			}
			e._dirtyLeaves = n, e._dirtyElements = r;
		}(a, e), ki(e), function(t, e, n, r) {
			const i = t._nodeMap, o = e._nodeMap, s = [];
			for (const [t] of r) {
				const e = o.get(t);
				void 0 !== e && (e.isAttached() || (Oi(e) && V$6(e, t, i, o, s, r), i.has(t) || r.delete(t), s.push(t)));
			}
			for (const t of s) o.delete(t);
			for (const t of n) {
				const e = o.get(t);
				void 0 === e || e.isAttached() || (i.has(t) || n.delete(t), o.delete(t));
			}
		}(c, a, e._dirtyLeaves, e._dirtyElements));
		i !== e._compositionKey && (a._flushSync = !0);
		const o = a._selection;
		if (Nr(o)) {
			const e = a._nodeMap, n = o.anchor.key, r = o.focus.key;
			void 0 !== e.get(n) && void 0 !== e.get(r) || t(19);
		} else wr(o) && 0 === o._nodes.size && (a._selection = null);
	} catch (t) {
		t instanceof Error && e._onError(t), e._pendingEditorState = c, e._dirtyType = 2, e._cloneNotNeeded.clear(), e._dirtyLeaves = /* @__PURE__ */ new Set(), e._dirtyElements.clear(), Si(e);
		return;
	} finally {
		ni = f, ii = d, ri = h, e._updating = g, si = 0;
	}
	0 !== e._dirtyType || e._deferred.length > 0 || function(t, e) {
		const n = e.getEditorState()._selection, r = t._selection;
		if (null !== r) {
			if (r.dirty || !r.is(n)) return !0;
		} else if (null !== n) return !0;
		return !1;
	}(a, e) ? a._flushSync ? (a._flushSync = !1, Si(e)) : u && so(() => {
		Si(e);
	}) : (a._flushSync = !1, u && (i.clear(), e._deferred = [], e._pendingEditorState = null));
}
function Ni(t, e, n) {
	ri === t && void 0 === n ? e() : Ti(t, e, n);
}
var bi = class bi {
	element;
	before;
	after;
	constructor(t, e, n) {
		this.element = t, this.before = e || null, this.after = n || null;
	}
	withBefore(t) {
		return new bi(this.element, t, this.after);
	}
	withAfter(t) {
		return new bi(this.element, this.before, t);
	}
	withElement(t) {
		return this.element === t ? this : new bi(t, this.before, this.after);
	}
	insertChild(e) {
		const n = this.before || this.getManagedLineBreak();
		return null !== n && n.parentElement !== this.element && t(222), this.element.insertBefore(e, n), this;
	}
	removeChild(e) {
		return e.parentElement !== this.element && t(223), this.element.removeChild(e), this;
	}
	replaceChild(e, n) {
		return n.parentElement !== this.element && t(224), this.element.replaceChild(e, n), this;
	}
	getFirstChild() {
		const t = this.after ? this.after.nextSibling : this.element.firstChild;
		return t === this.before || t === this.getManagedLineBreak() ? null : t;
	}
	getManagedLineBreak() {
		return this.element.__lexicalLineBreak || null;
	}
	setManagedLineBreak(t) {
		if (null === t) this.removeManagedLineBreak();
		else {
			const e = "decorator" === t && (d$2 || c$1 || l$1);
			this.insertManagedLineBreak(e);
		}
	}
	removeManagedLineBreak() {
		const t = this.getManagedLineBreak();
		if (t) {
			const e = this.element, n = "IMG" === t.nodeName ? t.nextSibling : null;
			n && e.removeChild(n), e.removeChild(t), e.__lexicalLineBreak = void 0;
		}
	}
	insertManagedLineBreak(t) {
		const e = this.getManagedLineBreak();
		if (e) {
			if (t === ("IMG" === e.nodeName)) return;
			this.removeManagedLineBreak();
		}
		const n = this.element, r = this.before, i = document.createElement("br");
		if (n.insertBefore(i, r), t) {
			const t = document.createElement("img");
			t.setAttribute("data-lexical-linebreak", "true"), t.style.cssText = "display: inline !important; border: 0px !important; margin: 0px !important;", t.alt = "", n.insertBefore(t, i), n.__lexicalLineBreak = t;
		} else n.__lexicalLineBreak = i;
	}
	getFirstChildOffset() {
		let t = 0;
		for (let e = this.after; null !== e; e = e.previousSibling) t++;
		return t;
	}
	resolveChildIndex(t, e, n, r) {
		if (n === this.element) {
			const e = this.getFirstChildOffset();
			return [t, Math.min(e + t.getChildrenSize(), Math.max(e, r))];
		}
		const i = wi(e, n);
		i.push(r);
		const o = wi(e, this.element);
		let s = t.getIndexWithinParent();
		for (let t = 0; t < o.length; t++) {
			const e = i[t], n = o[t];
			if (void 0 === e || e < n) break;
			if (e > n) {
				s += 1;
				break;
			}
		}
		return [t.getParentOrThrow(), s];
	}
};
function wi(e, n) {
	const r = [];
	let i = n;
	for (; i !== e && null !== i; i = i.parentNode) {
		let t = 0;
		for (let e = i.previousSibling; null !== e; e = e.previousSibling) t++;
		r.push(t);
	}
	return i !== e && t(225), r.reverse();
}
var Ei = class extends zn {
	__first;
	__last;
	__size;
	__format;
	__style;
	__indent;
	__dir;
	__textFormat;
	__textStyle;
	constructor(t) {
		super(t), this.__first = null, this.__last = null, this.__size = 0, this.__format = 0, this.__style = "", this.__indent = 0, this.__dir = null, this.__textFormat = 0, this.__textStyle = "";
	}
	afterCloneFrom(t) {
		super.afterCloneFrom(t), this.__key === t.__key && (this.__first = t.__first, this.__last = t.__last, this.__size = t.__size), this.__indent = t.__indent, this.__format = t.__format, this.__style = t.__style, this.__dir = t.__dir, this.__textFormat = t.__textFormat, this.__textStyle = t.__textStyle;
	}
	getFormat() {
		return this.getLatest().__format;
	}
	getFormatType() {
		return W$6[this.getFormat()] || "";
	}
	getStyle() {
		return this.getLatest().__style;
	}
	getIndent() {
		return this.getLatest().__indent;
	}
	getChildren() {
		const t = [];
		let e = this.getFirstChild();
		for (; null !== e;) t.push(e), e = e.getNextSibling();
		return t;
	}
	getChildrenKeys() {
		const t = [];
		let e = this.getFirstChild();
		for (; null !== e;) t.push(e.__key), e = e.getNextSibling();
		return t;
	}
	getChildrenSize() {
		return this.getLatest().__size;
	}
	isEmpty() {
		return 0 === this.getChildrenSize();
	}
	isDirty() {
		const t = di()._dirtyElements;
		return null !== t && t.has(this.__key);
	}
	isLastChild() {
		const t = this.getLatest(), e = this.getParentOrThrow().getLastChild();
		return null !== e && e.is(t);
	}
	getAllTextNodes() {
		const t = [];
		let e = this.getFirstChild();
		for (; null !== e;) {
			if (_r(e) && t.push(e), Oi(e)) {
				const n = e.getAllTextNodes();
				t.push(...n);
			}
			e = e.getNextSibling();
		}
		return t;
	}
	getFirstDescendant() {
		let t = this.getFirstChild();
		for (; Oi(t);) {
			const e = t.getFirstChild();
			if (null === e) break;
			t = e;
		}
		return t;
	}
	getLastDescendant() {
		let t = this.getLastChild();
		for (; Oi(t);) {
			const e = t.getLastChild();
			if (null === e) break;
			t = e;
		}
		return t;
	}
	getDescendantByIndex(t) {
		const e = this.getChildren(), n = e.length;
		if (t >= n) {
			const t = e[n - 1];
			return Oi(t) && t.getLastDescendant() || t || null;
		}
		const r = e[t];
		return Oi(r) && r.getFirstDescendant() || r || null;
	}
	getFirstChild() {
		const t = this.getLatest().__first;
		return null === t ? null : wo(t);
	}
	getFirstChildOrThrow() {
		const e = this.getFirstChild();
		return null === e && t(45, this.__key), e;
	}
	getLastChild() {
		const t = this.getLatest().__last;
		return null === t ? null : wo(t);
	}
	getLastChildOrThrow() {
		const e = this.getLastChild();
		return null === e && t(96, this.__key), e;
	}
	getChildAtIndex(t) {
		const e = this.getChildrenSize();
		let n, r;
		if (t < e / 2) {
			for (n = this.getFirstChild(), r = 0; null !== n && r <= t;) {
				if (r === t) return n;
				n = n.getNextSibling(), r++;
			}
			return null;
		}
		for (n = this.getLastChild(), r = e - 1; null !== n && r >= t;) {
			if (r === t) return n;
			n = n.getPreviousSibling(), r--;
		}
		return null;
	}
	getTextContent() {
		let t = "";
		const e = this.getChildren(), n = e.length;
		for (let r = 0; r < n; r++) {
			const i = e[r];
			t += i.getTextContent(), Oi(i) && r !== n - 1 && !i.isInline() && (t += P$2);
		}
		return t;
	}
	getTextContentSize() {
		let t = 0;
		const e = this.getChildren(), n = e.length;
		for (let r = 0; r < n; r++) {
			const i = e[r];
			t += i.getTextContentSize(), Oi(i) && r !== n - 1 && !i.isInline() && (t += 2);
		}
		return t;
	}
	getDirection() {
		return this.getLatest().__dir;
	}
	getTextFormat() {
		return this.getLatest().__textFormat;
	}
	hasFormat(t) {
		if ("" !== t) {
			const e = B$3[t];
			return 0 !== (this.getFormat() & e);
		}
		return !1;
	}
	hasTextFormat(t) {
		const e = z$4[t];
		return 0 !== (this.getTextFormat() & e);
	}
	getFormatFlags(t, e) {
		return Co(this.getLatest().__textFormat, t, e);
	}
	getTextStyle() {
		return this.getLatest().__textStyle;
	}
	select(t, e) {
		ai();
		const n = jr();
		let r = t, i = e;
		const o = this.getChildrenSize();
		if (!this.canBeEmpty()) {
			if (0 === t && 0 === e) {
				const t = this.getFirstChild();
				if (_r(t) || Oi(t)) return t.select(0, 0);
			} else if (!(void 0 !== t && t !== o || void 0 !== e && e !== o)) {
				const t = this.getLastChild();
				if (_r(t) || Oi(t)) return t.select();
			}
		}
		void 0 === r && (r = o), void 0 === i && (i = o);
		const s = this.__key;
		return Nr(n) ? (n.anchor.set(s, r, "element"), n.focus.set(s, i, "element"), n.dirty = !0, n) : zr(s, r, s, i, "element", "element");
	}
	selectStart() {
		const t = this.getFirstDescendant();
		return t ? t.selectStart() : this.select();
	}
	selectEnd() {
		const t = this.getLastDescendant();
		return t ? t.selectEnd() : this.select();
	}
	clear() {
		const t = this.getWritable();
		return this.getChildren().forEach((t) => t.remove()), t;
	}
	append(...t) {
		return this.splice(this.getChildrenSize(), 0, t);
	}
	setDirection(t) {
		const e = this.getWritable();
		return e.__dir = t, e;
	}
	setFormat(t) {
		return this.getWritable().__format = "" !== t ? B$3[t] : 0, this;
	}
	setStyle(t) {
		return this.getWritable().__style = t || "", this;
	}
	setTextFormat(t) {
		const e = this.getWritable();
		return e.__textFormat = t, e;
	}
	setTextStyle(t) {
		const e = this.getWritable();
		return e.__textStyle = t, e;
	}
	setIndent(t) {
		return this.getWritable().__indent = t, this;
	}
	splice(e, n, r) {
		Kn(this) && t(324, this.__key, this.__type);
		const i = this.getChildrenSize(), o = this.getWritable();
		e + n <= i || t(226, String(e), String(n), String(i));
		const s = o.__key, l = [], c = [], a = this.getChildAtIndex(e + n);
		let u = null, f = i - n + r.length;
		if (0 !== e) if (e === i) u = this.getLastChild();
		else {
			const t = this.getChildAtIndex(e);
			null !== t && (u = t.getPreviousSibling());
		}
		if (n > 0) {
			let e = null === u ? this.getFirstChild() : u.getNextSibling();
			for (let r = 0; r < n; r++) {
				null === e && t(100);
				const n = e.getNextSibling(), r = e.__key;
				ko(e.getWritable()), c.push(r), e = n;
			}
		}
		let d = u;
		for (const e of r) {
			null !== d && e.is(d) && (u = d = d.getPreviousSibling());
			const n = e.getWritable();
			n.__parent === s && f--, ko(n);
			const r = e.__key;
			if (null === d) o.__first = r, n.__prev = null;
			else {
				const t = d.getWritable();
				t.__next = r, n.__prev = t.__key;
			}
			e.__key === s && t(76), n.__parent = s, l.push(r), d = e;
		}
		if (e + n === i) {
			if (null !== d) d.getWritable().__next = null, o.__last = d.__key;
		} else if (null !== a) {
			const t = a.getWritable();
			if (null !== d) {
				const e = d.getWritable();
				t.__prev = d.__key, e.__next = a.__key;
			} else t.__prev = null;
		}
		if (o.__size = f, c.length) {
			const t = jr();
			if (Nr(t)) {
				const e = new Set(c), n = new Set(l), { anchor: r, focus: i } = t;
				Mi(r, e, n) && Yr(r, r.getNode(), this, u, a), Mi(i, e, n) && Yr(i, i.getNode(), this, u, a), 0 !== f || this.canBeEmpty() || ps(this) || this.remove();
			}
		}
		return o;
	}
	getDOMSlot(t) {
		return new bi(t);
	}
	exportDOM(t) {
		const { element: e } = super.exportDOM(t);
		if (ws(e)) {
			const t = this.getIndent();
			t > 0 && (e.style.paddingInlineStart = 40 * t + "px");
			const n = this.getDirection();
			n && (e.dir = n);
		}
		return { element: e };
	}
	exportJSON() {
		const t = {
			children: [],
			direction: this.getDirection(),
			format: this.getFormatType(),
			indent: this.getIndent(),
			...super.exportJSON()
		}, e = this.getTextFormat(), n = this.getTextStyle();
		return 0 === e && "" === n || ps(this) || this.getChildren().some(_r) || (0 !== e && (t.textFormat = e), "" !== n && (t.textStyle = n)), t;
	}
	updateFromJSON(t) {
		return super.updateFromJSON(t).setFormat(t.format).setIndent(t.indent).setDirection(t.direction).setTextFormat(t.textFormat || 0).setTextStyle(t.textStyle || "");
	}
	insertNewAfter(t, e) {
		return null;
	}
	canIndent() {
		return !0;
	}
	collapseAtStart(t) {
		return !1;
	}
	excludeFromCopy(t) {
		return !1;
	}
	canReplaceWith(t) {
		return !0;
	}
	canInsertAfter(t) {
		return !0;
	}
	canBeEmpty() {
		return !0;
	}
	canInsertTextBefore() {
		return !0;
	}
	canInsertTextAfter() {
		return !0;
	}
	isInline() {
		return !1;
	}
	isShadowRoot() {
		return !1;
	}
	canMergeWith(t) {
		return !1;
	}
	extractWithChild(t, e, n) {
		return !1;
	}
	canMergeWhenEmpty() {
		return !1;
	}
	reconcileObservedMutation(t, e) {
		const n = this.getDOMSlot(t);
		let r = n.getFirstChild();
		for (let t = this.getFirstChild(); t; t = t.getNextSibling()) {
			const i = e.getElementByKey(t.getKey());
			null !== i && (null == r ? (n.insertChild(i), r = i) : r !== i && n.replaceChild(i, r), r = r.nextSibling);
		}
	}
};
function Oi(t) {
	return t instanceof Ei;
}
function Mi(t, e, n) {
	let r = t.getNode();
	for (; r;) {
		const t = r.__key;
		if (e.has(t) && !n.has(t)) return !0;
		r = r.getParent();
	}
	return !1;
}
var Ai = class extends zn {
	decorate(t, e) {
		return null;
	}
	isIsolated() {
		return !1;
	}
	isInline() {
		return !0;
	}
	isKeyboardSelectable() {
		return !0;
	}
};
function Pi(t) {
	return t instanceof Ai;
}
var Di = class Di extends Ei {
	__cachedText;
	static getType() {
		return "root";
	}
	static clone() {
		return new Di();
	}
	constructor() {
		super("root"), this.__cachedText = null;
	}
	getTopLevelElementOrThrow() {
		t(51);
	}
	getTextContent() {
		const t = this.__cachedText;
		return !ci() && 0 !== di()._dirtyType || null === t ? super.getTextContent() : t;
	}
	remove() {
		t(52);
	}
	replace(e) {
		t(53);
	}
	insertBefore(e) {
		t(54);
	}
	insertAfter(e) {
		t(55);
	}
	updateDOM(t, e) {
		return !1;
	}
	splice(e, n, r) {
		for (const e of r) Oi(e) || Pi(e) || t(282);
		return super.splice(e, n, r);
	}
	static importJSON(t) {
		return Do().updateFromJSON(t);
	}
	collapseAtStart() {
		return !0;
	}
};
function Fi(t) {
	return t instanceof Di;
}
function Li(t) {
	return new Ri(new Map(t._nodeMap));
}
function Ii() {
	return new Ri(/* @__PURE__ */ new Map([["root", new Di()]]));
}
function Ki(e) {
	const n = e.exportJSON(), r = e.constructor;
	if (n.type !== r.getType() && t(130, r.name), Oi(e)) {
		const i = n.children;
		Array.isArray(i) || t(59, r.name);
		const o = e.getChildren();
		for (let t = 0; t < o.length; t++) {
			const e = Ki(o[t]);
			i.push(e);
		}
	}
	return n;
}
var Ri = class Ri {
	_nodeMap;
	_selection;
	_flushSync;
	_readOnly;
	constructor(t, e) {
		this._nodeMap = t, this._selection = e || null, this._flushSync = !1, this._readOnly = !1;
	}
	isEmpty() {
		return 1 === this._nodeMap.size && null === this._selection;
	}
	read(t, e) {
		return Ci(e && e.editor || null, this, t);
	}
	clone(t) {
		const e = new Ri(this._nodeMap, void 0 === t ? this._selection : t);
		return e._readOnly = !0, e;
	}
	toJSON() {
		return Ci(null, this, () => ({ root: Ki(Do()) }));
	}
};
var Bi = class extends Ei {
	static getType() {
		return "artificial";
	}
	createDOM(t) {
		return document.createElement("div");
	}
};
var Wi = class Wi extends Ei {
	static getType() {
		return "paragraph";
	}
	static clone(t) {
		return new Wi(t.__key);
	}
	createDOM(t) {
		const e = document.createElement("p"), n = Qo(t.theme, "paragraph");
		if (void 0 !== n) e.classList.add(...n);
		return e;
	}
	updateDOM(t, e, n) {
		return !1;
	}
	static importDOM() {
		return { p: (t) => ({
			conversion: Ji,
			priority: 0
		}) };
	}
	exportDOM(t) {
		const { element: e } = super.exportDOM(t);
		if (ws(e)) {
			this.isEmpty() && e.append(document.createElement("br"));
			const t = this.getFormatType();
			t && (e.style.textAlign = t);
		}
		return { element: e };
	}
	static importJSON(t) {
		return ji().updateFromJSON(t);
	}
	exportJSON() {
		const t = super.exportJSON();
		if (void 0 === t.textFormat || void 0 === t.textStyle) {
			const e = this.getChildren().find(_r);
			e ? (t.textFormat = e.getFormat(), t.textStyle = e.getStyle()) : (t.textFormat = this.getTextFormat(), t.textStyle = this.getTextStyle());
		}
		return t;
	}
	insertNewAfter(t, e) {
		const n = ji();
		n.setTextFormat(t.format), n.setTextStyle(t.style);
		const r = this.getDirection();
		return n.setDirection(r), n.setFormat(this.getFormatType()), n.setStyle(this.getStyle()), this.insertAfter(n, e), n;
	}
	collapseAtStart() {
		const t = this.getChildren();
		if (0 === t.length || _r(t[0]) && "" === t[0].getTextContent().trim()) {
			if (null !== this.getNextSibling()) return this.selectNext(), this.remove(), !0;
			if (null !== this.getPreviousSibling()) return this.selectPrevious(), this.remove(), !0;
		}
		return !1;
	}
};
function Ji(t) {
	const e = ji();
	return t.style && (e.setFormat(t.style.textAlign), Rs(t, e)), { node: e };
}
function ji() {
	return ms(new Wi());
}
function $i(t) {
	return t instanceof Wi;
}
function Gi(t, e, n, r) {
	const i = t._keyToDOMMap;
	i.clear(), t._editorState = Ii(), t._pendingEditorState = r, t._compositionKey = null, t._dirtyType = 0, t._cloneNotNeeded.clear(), t._dirtyLeaves = /* @__PURE__ */ new Set(), t._dirtyElements.clear(), t._normalizedNodes = /* @__PURE__ */ new Set(), t._updateTags = /* @__PURE__ */ new Set(), t._updates = [], t._blockCursorElement = null;
	const o = t._observer;
	null !== o && (o.disconnect(), t._observer = null), null !== e && (e.textContent = ""), null !== n && (n.textContent = "", i.set("root", n));
}
function Xi(t) {
	const e = /* @__PURE__ */ new Set(), n = /* @__PURE__ */ new Set();
	let r = t;
	for (; r;) {
		const { ownNodeConfig: t } = js(r), i = r.transform;
		if (!n.has(i)) {
			n.add(i);
			const t = r.transform();
			t && e.add(t);
		}
		if (t) {
			const n = t.$transform;
			n && e.add(n), r = t.extends;
		} else {
			const t = Object.getPrototypeOf(r);
			r = t.prototype instanceof zn && t !== zn ? t : void 0;
		}
	}
	return e;
}
function Qi(t) {
	const e = t || {}, n = gi(), r = e.theme || {}, i = void 0 === t ? n : e.parentEditor || null, o = e.disableEvents || !1, s = Ii(), l = e.namespace || (null !== i ? i._config.namespace : Ro()), c = e.editorState, a = [
		Di,
		or,
		qn,
		yr,
		Wi,
		Bi,
		...e.nodes || []
	], { onError: u, html: f } = e, d = void 0 === e.editable || e.editable;
	let h;
	if (void 0 === t && null !== n) h = n._nodes;
	else {
		h = /* @__PURE__ */ new Map();
		for (let t = 0; t < a.length; t++) {
			let e = a[t], n = null, r = null;
			if ("function" != typeof e) {
				const t = e;
				e = t.replace, n = t.with, r = t.withKlass || null;
			}
			js(e);
			const i = e.getType(), o = Xi(e);
			h.set(i, {
				exportDOM: f && f.export ? f.export.get(e) : void 0,
				klass: e,
				replace: n,
				replaceWithKlass: r,
				sharedNodeState: ct$2(a[t]),
				transforms: o
			});
		}
	}
	const g = new Zi(s, i, h, {
		disableEvents: o,
		namespace: l,
		theme: r
	}, u || console.error, function(t, e) {
		const n = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Set(), i = (t) => {
			Object.keys(t).forEach((e) => {
				let r = n.get(e);
				void 0 === r && (r = [], n.set(e, r)), r.push(t[e]);
			});
		};
		return t.forEach((t) => {
			const e = t.klass.importDOM;
			if (null == e || r.has(e)) return;
			r.add(e);
			const n = e.call(t.klass);
			null !== n && i(n);
		}), e && i(e), n;
	}(h, f ? f.import : void 0), d, t);
	return void 0 !== c && (g._pendingEditorState = c, g._dirtyType = 2), function(t) {
		t.registerCommand(se$1, Sn$1, 0), t.registerCommand(le$2, vn$1, 0), t.registerCommand(ce$1, kn, 0), t.registerCommand(ae$1, Tn$1, 0), t.registerCommand(Se$1, bn$1, 0);
	}(g), g;
}
var Zi = class {
	static version;
	_headless;
	_parentEditor;
	_rootElement;
	_editorState;
	_pendingEditorState;
	_compositionKey;
	_deferred;
	_keyToDOMMap;
	_updates;
	_updating;
	_listeners;
	_commands;
	_nodes;
	_decorators;
	_pendingDecorators;
	_config;
	_dirtyType;
	_cloneNotNeeded;
	_dirtyLeaves;
	_dirtyElements;
	_normalizedNodes;
	_updateTags;
	_observer;
	_key;
	_onError;
	_htmlConversions;
	_window;
	_editable;
	_blockCursorElement;
	_createEditorArgs;
	constructor(t, e, n, r, i, o, s, l) {
		this._createEditorArgs = l, this._parentEditor = e, this._rootElement = null, this._editorState = t, this._pendingEditorState = null, this._compositionKey = null, this._deferred = [], this._keyToDOMMap = /* @__PURE__ */ new Map(), this._updates = [], this._updating = !1, this._listeners = {
			decorator: /* @__PURE__ */ new Set(),
			editable: /* @__PURE__ */ new Set(),
			mutation: /* @__PURE__ */ new Map(),
			root: /* @__PURE__ */ new Set(),
			textcontent: /* @__PURE__ */ new Set(),
			update: /* @__PURE__ */ new Set()
		}, this._commands = /* @__PURE__ */ new Map(), this._config = r, this._nodes = n, this._decorators = {}, this._pendingDecorators = null, this._dirtyType = 0, this._cloneNotNeeded = /* @__PURE__ */ new Set(), this._dirtyLeaves = /* @__PURE__ */ new Set(), this._dirtyElements = /* @__PURE__ */ new Map(), this._normalizedNodes = /* @__PURE__ */ new Set(), this._updateTags = /* @__PURE__ */ new Set(), this._observer = null, this._key = Ro(), this._onError = i, this._htmlConversions = o, this._editable = s, this._headless = null !== e && e._headless, this._window = null, this._blockCursorElement = null;
	}
	isComposing() {
		return null != this._compositionKey;
	}
	registerUpdateListener(t) {
		const e = this._listeners.update;
		return e.add(t), () => {
			e.delete(t);
		};
	}
	registerEditableListener(t) {
		const e = this._listeners.editable;
		return e.add(t), () => {
			e.delete(t);
		};
	}
	registerDecoratorListener(t) {
		const e = this._listeners.decorator;
		return e.add(t), () => {
			e.delete(t);
		};
	}
	registerTextContentListener(t) {
		const e = this._listeners.textcontent;
		return e.add(t), () => {
			e.delete(t);
		};
	}
	registerRootListener(t) {
		const e = this._listeners.root;
		return t(this._rootElement, null), e.add(t), () => {
			t(null, this._rootElement), e.delete(t);
		};
	}
	registerCommand(e, n, r) {
		void 0 === r && t(35);
		const i = this._commands;
		i.has(e) || i.set(e, [
			/* @__PURE__ */ new Set(),
			/* @__PURE__ */ new Set(),
			/* @__PURE__ */ new Set(),
			/* @__PURE__ */ new Set(),
			/* @__PURE__ */ new Set()
		]);
		const o = i.get(e);
		void 0 === o && t(36, String(e));
		const s = o[r];
		return s.add(n), () => {
			s.delete(n), o.every((t) => 0 === t.size) && i.delete(e);
		};
	}
	registerMutationListener(t, e, n) {
		const r = this.resolveRegisteredNodeAfterReplacements(this.getRegisteredNode(t)).klass, i = this._listeners.mutation;
		let o = i.get(e);
		void 0 === o && (o = /* @__PURE__ */ new Set(), i.set(e, o)), o.add(r);
		const s = n && n.skipInitialization;
		return void 0 !== s && s || this.initializeMutationListener(e, r), () => {
			o.delete(r), 0 === o.size && i.delete(e);
		};
	}
	getRegisteredNode(e) {
		const n = this._nodes.get(e.getType());
		return void 0 === n && t(37, e.name), n;
	}
	resolveRegisteredNodeAfterReplacements(t) {
		for (; t.replaceWithKlass;) t = this.getRegisteredNode(t.replaceWithKlass);
		return t;
	}
	initializeMutationListener(t, e) {
		const n = this._editorState, r = Is(n).get(e.getType());
		if (!r) return;
		const i = /* @__PURE__ */ new Map();
		for (const t of r.keys()) i.set(t, "created");
		i.size > 0 && t(i, {
			dirtyLeaves: /* @__PURE__ */ new Set(),
			prevEditorState: n,
			updateTags: /* @__PURE__ */ new Set(["registerMutationListener"])
		});
	}
	registerNodeTransformToKlass(t, e) {
		const n = this.getRegisteredNode(t);
		return n.transforms.add(e), n;
	}
	registerNodeTransform(t, e) {
		const n = this.registerNodeTransformToKlass(t, e), r = [n], i = n.replaceWithKlass;
		if (null != i) {
			const t = this.registerNodeTransformToKlass(i, e);
			r.push(t);
		}
		return function(t, e) {
			const n = Is(t.getEditorState()), r = [];
			for (const t of e) {
				const e = n.get(t);
				e && r.push(e);
			}
			if (0 === r.length) return;
			t.update(() => {
				for (const t of r) for (const e of t.keys()) {
					const t = wo(e);
					t && t.markDirty();
				}
			}, null === t._pendingEditorState ? { tag: Wn } : void 0);
		}(this, r.map((t) => t.klass.getType())), () => {
			r.forEach((t) => t.transforms.delete(e));
		};
	}
	hasNode(t) {
		return this._nodes.has(t.getType());
	}
	hasNodes(t) {
		return t.every(this.hasNode.bind(this));
	}
	dispatchCommand(t, e) {
		return is(this, t, e);
	}
	getDecorators() {
		return this._decorators;
	}
	getRootElement() {
		return this._rootElement;
	}
	getKey() {
		return this._key;
	}
	setRootElement(t) {
		const e = this._rootElement;
		if (t !== e) {
			const n = Qo(this._config.theme, "root"), r = this._pendingEditorState || this._editorState;
			if (this._rootElement = t, Gi(this, e, t, r), null !== e && (this._config.disableEvents || Dn(e), null != n && e.classList.remove(...n)), null !== t) {
				const e = ds(t), r = t.style;
				r.userSelect = "text", r.whiteSpace = "pre-wrap", r.wordBreak = "break-word", t.setAttribute("data-lexical-editor", "true"), this._window = e, this._dirtyType = 2, nt$5(this), this._updateTags.add(Wn), Si(this), this._config.disableEvents || function(t, e) {
					const n = t.ownerDocument;
					on$1.set(t, n);
					const r = sn$1.get(n) ?? 0;
					r < 1 && n.addEventListener("selectionchange", On), sn$1.set(n, r + 1), t.__lexicalEditor = e;
					const i = wn$1(t);
					for (let n = 0; n < Ze$1.length; n++) {
						const [r, o] = Ze$1[n], s = "function" == typeof o ? (t) => {
							An(t) || (Mn(t), (e.isEditable() || "click" === r) && o(t, e));
						} : (t) => {
							if (An(t)) return;
							Mn(t);
							const n = e.isEditable();
							switch (r) {
								case "cut": return n && is(e, je, t);
								case "copy": return is(e, Je, t);
								case "paste": return n && is(e, ge$1, t);
								case "dragstart": return n && is(e, Re$1, t);
								case "dragover": return n && is(e, Be$1, t);
								case "dragend": return n && is(e, We$1, t);
								case "focus": return n && is(e, He$1, t);
								case "blur": return n && is(e, Ge, t);
								case "drop": return n && is(e, Ke$1, t);
							}
						};
						t.addEventListener(r, s), i.push(() => {
							t.removeEventListener(r, s);
						});
					}
				}(t, this), null != n && t.classList.add(...n);
			} else this._window = null, this._updateTags.add(Wn), Si(this);
			vi("root", this, !1, t, e);
		}
	}
	getElementByKey(t) {
		return this._keyToDOMMap.get(t) || null;
	}
	getEditorState() {
		return this._editorState;
	}
	setEditorState(e, n) {
		e.isEmpty() && t(38);
		let r = e;
		r._readOnly && (r = Li(e), r._selection = e._selection ? e._selection.clone() : null), et$4(this);
		const i = this._pendingEditorState, o = this._updateTags, s = void 0 !== n ? n.tag : null;
		null === i || i.isEmpty() || (null != s && o.add(s), Si(this)), this._pendingEditorState = r, this._dirtyType = 2, this._dirtyElements.set("root", !1), this._compositionKey = null, null != s && o.add(s), this._updating || Si(this);
	}
	parseEditorState(t, e) {
		return function(t, e, n) {
			const r = Ii(), i = ni, o = ii, s = ri, l = e._dirtyElements, c = e._dirtyLeaves, a = e._cloneNotNeeded, u = e._dirtyType;
			e._dirtyElements = /* @__PURE__ */ new Map(), e._dirtyLeaves = /* @__PURE__ */ new Set(), e._cloneNotNeeded = /* @__PURE__ */ new Set(), e._dirtyType = 0, ni = r, ii = !1, ri = e, eo(null);
			try {
				const i = e._nodes;
				xi(t.root, i), n && n(), r._readOnly = !0;
			} catch (t) {
				t instanceof Error && e._onError(t);
			} finally {
				e._dirtyElements = l, e._dirtyLeaves = c, e._cloneNotNeeded = a, e._dirtyType = u, ni = i, ii = o, ri = s;
			}
			return r;
		}("string" == typeof t ? JSON.parse(t) : t, this, e);
	}
	read(t) {
		return Si(this), this.getEditorState().read(t, { editor: this });
	}
	update(t, e) {
		(function(t, e, n) {
			t._updating ? t._updates.push([e, n]) : Ti(t, e, n);
		})(this, t, e);
	}
	focus(t, e = {}) {
		const n = this._rootElement;
		null !== n && (n.setAttribute("autocapitalize", "off"), Ni(this, () => {
			const r = jr(), i = Do();
			null !== r ? r.dirty || Lo(r.clone()) : 0 !== i.getChildrenSize() && ("rootStart" === e.defaultSelection ? i.selectStart() : i.selectEnd()), as("focus"), us(() => {
				n.removeAttribute("autocapitalize"), t && t();
			});
		}), null === this._pendingEditorState && n.removeAttribute("autocapitalize"));
	}
	blur() {
		const t = this._rootElement;
		null !== t && t.blur();
		const e = ks(this._window);
		null !== e && e.removeAllRanges();
	}
	isEditable() {
		return this._editable;
	}
	setEditable(t) {
		this._editable !== t && (this._editable = t, vi("editable", this, !0, t));
	}
	toJSON() {
		return { editorState: this._editorState.toJSON() };
	}
};
Zi.version = "0.40.0+prod.esm";
var to = null;
function eo(t) {
	to = t;
}
var no = 1;
function io(e, n) {
	const r = oo(e, n);
	return void 0 === r && t(30, n), r;
}
function oo(t, e) {
	return t._nodes.get(e);
}
var so = "function" == typeof queueMicrotask ? queueMicrotask : (t) => {
	Promise.resolve().then(t);
};
function lo(t) {
	return Pi(Mo(t));
}
function co(t) {
	const e = document.activeElement;
	if (!ws(e)) return !1;
	const n = e.nodeName;
	return Pi(Mo(t)) && ("INPUT" === n || "TEXTAREA" === n || "true" === e.contentEditable && null == ho(e));
}
function ao(t, e, n) {
	const r = t.getRootElement();
	try {
		return null !== r && r.contains(e) && r.contains(n) && null !== e && !co(e) && fo(e) === t;
	} catch (t) {
		return !1;
	}
}
function uo(t) {
	return t instanceof Zi;
}
function fo(t) {
	let e = t;
	for (; null != e;) {
		const t = ho(e);
		if (uo(t)) return t;
		e = ss(e);
	}
	return null;
}
function ho(t) {
	return t ? t.__lexicalEditor : null;
}
function _o(t) {
	return xr(t) || t.isToken();
}
function po(t) {
	return _o(t) || t.isSegmented();
}
function yo(t) {
	return Es(t) && 3 === t.nodeType;
}
function mo(t) {
	return Es(t) && 9 === t.nodeType;
}
function xo(t) {
	let e = t;
	for (; null != e;) {
		if (yo(e)) return e;
		e = e.firstChild;
	}
	return null;
}
function Co(t, e, n) {
	const r = z$4[e];
	if (null !== n && (t & r) === (n & r)) return t;
	let i = t ^ r;
	return "subscript" === e ? i &= ~z$4.superscript : "superscript" === e ? i &= ~z$4.subscript : "lowercase" === e ? (i &= ~z$4.uppercase, i &= ~z$4.capitalize) : "uppercase" === e ? (i &= ~z$4.lowercase, i &= ~z$4.capitalize) : "capitalize" === e && (i &= ~z$4.lowercase, i &= ~z$4.uppercase), i;
}
function vo(t, e) {
	const n = function() {
		const t = to;
		return to = null, t;
	}();
	if (null != (e = e || n && n.__key)) return void (t.__key = e);
	ai(), ui();
	const r = di(), i = fi(), o = "" + no++;
	i._nodeMap.set(o, t), Oi(t) ? r._dirtyElements.set(o, !0) : r._dirtyLeaves.add(o), r._cloneNotNeeded.add(o), r._dirtyType = 1, t.__key = o;
}
function ko(t) {
	const e = t.getParent();
	if (null !== e) {
		const n = t.getWritable(), r = e.getWritable(), i = t.getPreviousSibling(), o = t.getNextSibling(), s = null !== o ? o.__key : null, l = null !== i ? i.__key : null, c = null !== i ? i.getWritable() : null, a = null !== o ? o.getWritable() : null;
		null === i && (r.__first = s), null === o && (r.__last = l), null !== c && (c.__next = s), null !== a && (a.__prev = l), n.__prev = null, n.__next = null, n.__parent = null, r.__size--;
	}
}
function To(e) {
	ui(), Kn(e) && t(323, e.__key, e.__type);
	const n = e.getLatest(), r = n.__parent, i = fi(), o = di(), s = i._nodeMap, l = o._dirtyElements;
	null !== r && function(t, e, n) {
		let r = t;
		for (; null !== r;) {
			if (n.has(r)) return;
			const t = e.get(r);
			if (void 0 === t) break;
			n.set(r, !1), r = t.__parent;
		}
	}(r, s, l);
	const c = n.__key;
	o._dirtyType = 1, Oi(e) ? l.set(c, !0) : o._dirtyLeaves.add(c);
}
function No(t) {
	ai();
	const e = di(), n = e._compositionKey;
	if (t !== n) {
		if (e._compositionKey = t, null !== n) {
			const t = wo(n);
			null !== t && t.getWritable();
		}
		if (null !== t) {
			const e = wo(t);
			null !== e && e.getWritable();
		}
	}
}
function bo() {
	if (ci()) return null;
	return di()._compositionKey;
}
function wo(t, e) {
	const n = (e || fi())._nodeMap.get(t);
	return void 0 === n ? null : n;
}
function Eo(t, e) {
	const n = Oo(t, di());
	return void 0 !== n ? wo(n, e) : null;
}
function Oo(t, e) {
	return t[`__lexicalKey_${e._key}`];
}
function Mo(t, e) {
	let n = t;
	for (; null != n;) {
		const t = Eo(n, e);
		if (null !== t) return t;
		n = ss(n);
	}
	return null;
}
function Ao(t) {
	const e = t._decorators, n = Object.assign({}, e);
	return t._pendingDecorators = n, n;
}
function Po(t) {
	return t.read(() => Do().getTextContent());
}
function Do() {
	return Fo(fi());
}
function Fo(t) {
	return t._nodeMap.get("root");
}
function Lo(t) {
	ai();
	const e = fi();
	null !== t && (t.dirty = !0, t.setCachedNodes(null)), e._selection = t;
}
function Io(t) {
	const e = di(), n = function(t, e) {
		let n = t;
		for (; null != n;) {
			const t = Oo(n, e);
			if (void 0 !== t) return t;
			n = ss(n);
		}
		return null;
	}(t, e);
	if (null === n) return t === e.getRootElement() ? wo("root") : null;
	return wo(n);
}
function Ko(t) {
	return /[\uD800-\uDBFF][\uDC00-\uDFFF]/g.test(t);
}
function zo(t) {
	const e = [];
	let n = t;
	for (; null !== n;) e.push(n), n = n._parentEditor;
	return e;
}
function Ro() {
	return Math.random().toString(36).replace(/[^a-z]+/g, "").substring(0, 5);
}
function Bo(t) {
	return yo(t) ? t.nodeValue : null;
}
function Wo(t, e, n) {
	const r = ks(hs(e));
	if (null === r) return;
	const i = r.anchorNode;
	let { anchorOffset: o, focusOffset: s } = r;
	if (null !== i) {
		let e = Bo(i);
		const r = Mo(i);
		if (null !== e && _r(r)) {
			if (e === A$3 && n) {
				const t = n.length;
				e = n, o = t, s = t;
			}
			null !== e && Jo(r, e, o, s, t);
		}
	}
}
function Jo(t, e, n, r, i) {
	let o = t;
	if (o.isAttached() && (i || !o.isDirty())) {
		const s = o.isComposing();
		let a = e;
		(s || i) && e[e.length - 1] === A$3 && (a = e.slice(0, -1));
		const u = o.getTextContent();
		if (i || a !== u) {
			if ("" === a) {
				if (No(null), l$1 || c$1 || d$2) o.remove();
				else {
					const t = di();
					setTimeout(() => {
						t.update(() => {
							o.isAttached() && o.remove();
						});
					}, 20);
				}
				return;
			}
			const e = o.getParent(), i = $r(), u = o.getTextContentSize(), f = bo(), h = o.getKey();
			if (o.isToken() || null !== f && h === f && !s || Nr(i) && (null !== e && !e.canInsertTextBefore() && 0 === i.anchor.offset || i.anchor.key === t.__key && 0 === i.anchor.offset && !o.canInsertTextBefore() && !s || i.focus.key === t.__key && i.focus.offset === u && !o.canInsertTextAfter() && !s)) return void o.markDirty();
			const g = jr();
			if (!Nr(g) || null === n || null === r) return void jo(o, a, g);
			if (g.setTextNodeRange(o, n, o, r), o.isSegmented()) {
				const t = gr(o.getTextContent());
				o.replace(t), o = t;
			}
			jo(o, a, g);
		}
	}
}
function jo(t, e, n) {
	if (t.setTextContent(e), Nr(n)) {
		const e = t.getKey();
		for (const r of ["anchor", "focus"]) {
			const i = n[r];
			"text" === i.type && i.key === e && (i.offset = al(t, i.offset, "clamp"));
		}
	}
}
function $o(t, e, n) {
	const r = e[n] || !1;
	return "any" === r || r === t[n];
}
function Uo(t, e) {
	return $o(t, e, "altKey") && $o(t, e, "ctrlKey") && $o(t, e, "shiftKey") && $o(t, e, "metaKey");
}
function Vo(t, e, n) {
	return Uo(t, n) && t.key.toLowerCase() === e.toLowerCase();
}
var Yo = {
	ctrlKey: !i,
	metaKey: i
};
var qo = {
	altKey: i,
	ctrlKey: !i
};
function Ho(t) {
	return "Backspace" === t.key;
}
function Go(t) {
	return Vo(t, "a", Yo);
}
function Qo(t, e) {
	void 0 === t.__lexicalClassNameCache && (t.__lexicalClassNameCache = {});
	const n = t.__lexicalClassNameCache, r = n[e];
	if (void 0 !== r) return r;
	const i = t[e];
	if ("string" == typeof i) {
		const t = Hl(i);
		return n[e] = t, t;
	}
	return i;
}
function Zo(e, n, r, i, o) {
	if (0 === r.size) return;
	const s = i.__type, l = i.__key, c = n.get(s);
	void 0 === c && t(33, s);
	const a = c.klass;
	let u = e.get(a);
	void 0 === u && (u = /* @__PURE__ */ new Map(), e.set(a, u));
	const f = u.get(l), d = "destroyed" === f && "created" === o;
	(void 0 === f || d) && u.set(l, d ? "updated" : o);
}
function es(t, e, n) {
	const r = t.getParent();
	let i = n, o = t;
	return null !== r && (e && 0 === n ? (i = o.getIndexWithinParent(), o = r) : e || n !== o.getChildrenSize() || (i = o.getIndexWithinParent() + 1, o = r)), o.getChildAtIndex(e ? i - 1 : i);
}
function ns(t, e) {
	const n = t.offset;
	if ("element" === t.type) return es(t.getNode(), e, n);
	{
		const r = t.getNode();
		if (e && 0 === n || !e && n === r.getTextContentSize()) {
			const t = e ? r.getPreviousSibling() : r.getNextSibling();
			return null === t ? es(r.getParentOrThrow(), e, r.getIndexWithinParent() + (e ? 0 : 1)) : t;
		}
	}
	return null;
}
function rs(t) {
	const e = hs(t).event, n = e && e.inputType;
	return "insertFromPaste" === n || "insertFromPasteAsQuotation" === n;
}
function is(t, e, n) {
	return function(t, e, n) {
		const r = zo(t);
		for (let i = 4; i >= 0; i--) for (let o = 0; o < r.length; o++) {
			const s = r[o], l = s._commands.get(e);
			if (void 0 !== l) {
				const e = l[i];
				if (void 0 !== e) {
					const r = Array.from(e), i = r.length;
					let o = !1;
					if (Ni(s, () => {
						for (let e = 0; e < i; e++) if (r[e](n, t)) return void (o = !0);
					}), o) return o;
				}
			}
		}
		return !1;
	}(t, e, n);
}
function os(e, n) {
	const r = e._keyToDOMMap.get(n);
	return void 0 === r && t(75, n), r;
}
function ss(t) {
	const e = t.assignedSlot || t.parentElement;
	return Os(e) ? e.host : e;
}
function ls(t) {
	return mo(t) ? t : ws(t) ? t.ownerDocument : null;
}
function as(t) {
	ai();
	di()._updateTags.add(t);
}
function us(t) {
	ai();
	di()._deferred.push(t);
}
function fs(t, e) {
	let n = t.getParent();
	for (; null !== n;) {
		if (n.is(e)) return !0;
		n = n.getParent();
	}
	return !1;
}
function ds(t) {
	const e = ls(t);
	return e ? e.defaultView : null;
}
function hs(e) {
	const n = e._window;
	return null === n && t(78), n;
}
function gs(t) {
	return Oi(t) && t.isInline() || Pi(t) && t.isInline();
}
function _s(t) {
	let e = t.getParentOrThrow();
	for (; null !== e;) {
		if (ps(e)) return e;
		e = e.getParentOrThrow();
	}
	return e;
}
function ps(t) {
	return Fi(t) || Oi(t) && t.isShadowRoot();
}
function ms(e) {
	const n = di(), r = e.getType(), i = oo(n, r);
	void 0 === i && t(200, e.constructor.name, r);
	const { replace: o, replaceWithKlass: s } = i;
	if (null !== o) {
		const n = o(e), i = n.constructor;
		return null !== s ? n instanceof s || t(201, s.name, s.getType(), i.name, i.getType(), e.constructor.name, r) : n instanceof e.constructor && i !== e.constructor || t(202, i.name, i.getType(), e.constructor.name, r), n.__key === e.__key && t(203, e.constructor.name, r, i.name, i.getType()), n;
	}
	return e;
}
function xs(e, n) {
	!Fi(e.getParent()) || Oi(n) || Pi(n) || t(99);
}
function Cs(e) {
	const n = wo(e);
	return null === n && t(63, e), n;
}
function Ss(t) {
	return (Pi(t) || Oi(t) && !t.canBeEmpty()) && !t.isInline();
}
function vs(t, e, n) {
	n.style.removeProperty("caret-color"), e._blockCursorElement = null;
	const r = t.parentElement;
	null !== r && r.removeChild(t);
}
function ks(t) {
	return n ? (t || window).getSelection() : null;
}
function Ts(t) {
	const e = ds(t);
	return e ? e.getSelection() : null;
}
function bs(t) {
	return ws(t) && "A" === t.tagName;
}
function ws(t) {
	return Es(t) && 1 === t.nodeType;
}
function Es(t) {
	return "object" == typeof t && null !== t && "nodeType" in t && "number" == typeof t.nodeType;
}
function Os(t) {
	return Es(t) && 11 === t.nodeType;
}
function Ms(t) {
	const e = /* @__PURE__ */ new RegExp(/^(a|abbr|acronym|b|cite|code|del|em|i|ins|kbd|label|mark|output|q|ruby|s|samp|span|strong|sub|sup|time|u|tt|var|#text)$/, "i");
	return null !== t.nodeName.match(e);
}
function As(t) {
	const e = /* @__PURE__ */ new RegExp(/^(address|article|aside|blockquote|canvas|dd|div|dl|dt|fieldset|figcaption|figure|footer|form|h1|h2|h3|h4|h5|h6|header|hr|li|main|nav|noscript|ol|p|pre|section|table|td|tfoot|ul|video)$/, "i");
	return null !== t.nodeName.match(e);
}
function Ps(t) {
	if (Pi(t) && !t.isInline()) return !0;
	if (!Oi(t) || ps(t)) return !1;
	const e = t.getFirstChild(), n = null === e || Xn(e) || _r(e) || e.isInline();
	return !t.isInline() && !1 !== t.canBeEmpty() && n;
}
function Ds() {
	return di();
}
var Fs = /* @__PURE__ */ new WeakMap();
var Ls = /* @__PURE__ */ new Map();
function Is(e) {
	if (!e._readOnly && e.isEmpty()) return Ls;
	e._readOnly || t(192);
	let n = Fs.get(e);
	return n || (n = function(t) {
		const e = /* @__PURE__ */ new Map();
		for (const [n, r] of t._nodeMap) {
			const t = r.__type;
			let i = e.get(t);
			i || (i = /* @__PURE__ */ new Map(), e.set(t, i)), i.set(n, r);
		}
		return e;
	}(e), Fs.set(e, n)), n;
}
function Ks(t) {
	const e = t.constructor.clone(t);
	return e.afterCloneFrom(t), e;
}
function zs(t) {
	return (e = Ks(t))[In] = !0, e;
	var e;
}
function Rs(t, e) {
	const n = parseInt(t.style.paddingInlineStart, 10) || 0, r = Math.round(n / 40);
	e.setIndent(r);
}
function Bs(t) {
	t.__lexicalUnmanaged = !0;
}
function Ws(t) {
	return !0 === t.__lexicalUnmanaged;
}
function Js(t, e) {
	return function(t, e) {
		return Object.prototype.hasOwnProperty.call(t, e);
	}(t, e) && t[e] !== zn[e];
}
function js(e) {
	const n = U$3 in e.prototype ? e.prototype[U$3]() : void 0, r = function(e) {
		if (!(e === zn || e.prototype instanceof zn)) {
			let n = "<unknown>", r = "<unknown>";
			try {
				n = e.getType();
			} catch (t) {}
			try {
				Zi.version && (r = JSON.parse(Zi.version));
			} catch (t) {}
			t(290, e.name, n, r);
		}
		return e === Ai || e === Ei || e === zn;
	}(e), i = !r && Js(e, "getType") ? e.getType() : void 0;
	let o, s = i;
	if (n) if (i) o = n[i];
	else for (const [t, e] of Object.entries(n)) s = t, o = e;
	if (!r && s && (Js(e, "getType") || (e.getType = () => s), Js(e, "clone") || (e.clone = (t) => (eo(t), new e())), Js(e, "importJSON") || (e.importJSON = o && o.$importJSON || ((t) => new e().updateFromJSON(t))), !Js(e, "importDOM") && o)) {
		const { importDOM: t } = o;
		t && (e.importDOM = () => t);
	}
	return {
		ownNodeConfig: o,
		ownNodeType: s
	};
}
function $s(t) {
	const e = Ds();
	ai();
	return new (e.resolveRegisteredNodeAfterReplacements(e.getRegisteredNode(t))).klass();
}
var Us = (t, e) => {
	let n = t;
	for (; null != n && !Fi(n);) {
		if (e(n)) return n;
		n = n.getParent();
	}
	return null;
};
var Vs = {
	next: "previous",
	previous: "next"
};
var Ys = class {
	origin;
	constructor(t) {
		this.origin = t;
	}
	[Symbol.iterator]() {
		return Cl({
			hasNext: nl,
			initial: this.getAdjacentCaret(),
			map: (t) => t,
			step: (t) => t.getAdjacentCaret()
		});
	}
	getAdjacentCaret() {
		return ll(this.getNodeAtCaret(), this.direction);
	}
	getSiblingCaret() {
		return ll(this.origin, this.direction);
	}
	remove() {
		const t = this.getNodeAtCaret();
		return t && t.remove(), this;
	}
	replaceOrInsert(t, e) {
		const n = this.getNodeAtCaret();
		return t.is(this.origin) || t.is(n) || (null === n ? this.insert(t) : n.replace(t, e)), this;
	}
	splice(e, n, r = "next") {
		const i = r === this.direction ? n : Array.from(n).reverse();
		let o = this;
		const s = this.getParentAtCaret(), l = /* @__PURE__ */ new Map();
		for (let t = o.getAdjacentCaret(); null !== t && l.size < e; t = t.getAdjacentCaret()) {
			const e = t.origin.getWritable();
			l.set(e.getKey(), e);
		}
		for (const e of i) {
			if (l.size > 0) {
				const n = o.getNodeAtCaret();
				if (n) if (l.delete(n.getKey()), l.delete(e.getKey()), n.is(e) || o.origin.is(e));
				else {
					const t = e.getParent();
					t && t.is(s) && e.remove(), n.replace(e);
				}
				else null === n && t(263, Array.from(l).join(" "));
			} else o.insert(e);
			o = ll(e, this.direction);
		}
		for (const t of l.values()) t.remove();
		return this;
	}
};
var qs = class qs extends Ys {
	type = "child";
	getLatest() {
		const t = this.origin.getLatest();
		return t === this.origin ? this : fl(t, this.direction);
	}
	getParentCaret(t = "root") {
		return ll(Xs(this.getParentAtCaret(), t), this.direction);
	}
	getFlipped() {
		const t = Gs(this.direction);
		return ll(this.getNodeAtCaret(), t) || fl(this.origin, t);
	}
	getParentAtCaret() {
		return this.origin;
	}
	getChildCaret() {
		return this;
	}
	isSameNodeCaret(t) {
		return t instanceof qs && this.direction === t.direction && this.origin.is(t.origin);
	}
	isSamePointCaret(t) {
		return this.isSameNodeCaret(t);
	}
};
var Hs = {
	root: Fi,
	shadowRoot: ps
};
function Gs(t) {
	return Vs[t];
}
function Xs(t, e = "root") {
	return Hs[e](t) ? null : t;
}
var Qs = class Qs extends Ys {
	type = "sibling";
	getLatest() {
		const t = this.origin.getLatest();
		return t === this.origin ? this : ll(t, this.direction);
	}
	getSiblingCaret() {
		return this;
	}
	getParentAtCaret() {
		return this.origin.getParent();
	}
	getChildCaret() {
		return Oi(this.origin) ? fl(this.origin, this.direction) : null;
	}
	getParentCaret(t = "root") {
		return ll(Xs(this.getParentAtCaret(), t), this.direction);
	}
	getFlipped() {
		const t = Gs(this.direction);
		return ll(this.getNodeAtCaret(), t) || fl(this.origin.getParentOrThrow(), t);
	}
	isSamePointCaret(t) {
		return t instanceof Qs && this.direction === t.direction && this.origin.is(t.origin);
	}
	isSameNodeCaret(t) {
		return (t instanceof Qs || t instanceof Zs) && this.direction === t.direction && this.origin.is(t.origin);
	}
};
var Zs = class Zs extends Ys {
	type = "text";
	offset;
	constructor(t, e) {
		super(t), this.offset = e;
	}
	getLatest() {
		const t = this.origin.getLatest();
		return t === this.origin ? this : cl(t, this.direction, this.offset);
	}
	getParentAtCaret() {
		return this.origin.getParent();
	}
	getChildCaret() {
		return null;
	}
	getParentCaret(t = "root") {
		return ll(Xs(this.getParentAtCaret(), t), this.direction);
	}
	getFlipped() {
		return cl(this.origin, Gs(this.direction), this.offset);
	}
	isSamePointCaret(t) {
		return t instanceof Zs && this.direction === t.direction && this.origin.is(t.origin) && this.offset === t.offset;
	}
	isSameNodeCaret(t) {
		return (t instanceof Qs || t instanceof Zs) && this.direction === t.direction && this.origin.is(t.origin);
	}
	getSiblingCaret() {
		return ll(this.origin, this.direction);
	}
};
function tl(t) {
	return t instanceof Zs;
}
function nl(t) {
	return t instanceof Qs;
}
function rl(t) {
	return t instanceof qs;
}
var il = {
	next: class extends Zs {
		direction = "next";
		getNodeAtCaret() {
			return this.origin.getNextSibling();
		}
		insert(t) {
			return this.origin.insertAfter(t), this;
		}
	},
	previous: class extends Zs {
		direction = "previous";
		getNodeAtCaret() {
			return this.origin.getPreviousSibling();
		}
		insert(t) {
			return this.origin.insertBefore(t), this;
		}
	}
};
var ol = {
	next: class extends Qs {
		direction = "next";
		getNodeAtCaret() {
			return this.origin.getNextSibling();
		}
		insert(t) {
			return this.origin.insertAfter(t), this;
		}
	},
	previous: class extends Qs {
		direction = "previous";
		getNodeAtCaret() {
			return this.origin.getPreviousSibling();
		}
		insert(t) {
			return this.origin.insertBefore(t), this;
		}
	}
};
var sl = {
	next: class extends qs {
		direction = "next";
		getNodeAtCaret() {
			return this.origin.getFirstChild();
		}
		insert(t) {
			return this.origin.splice(0, 0, [t]), this;
		}
	},
	previous: class extends qs {
		direction = "previous";
		getNodeAtCaret() {
			return this.origin.getLastChild();
		}
		insert(t) {
			return this.origin.splice(this.origin.getChildrenSize(), 0, [t]), this;
		}
	}
};
function ll(t, e) {
	return t ? new ol[e](t) : null;
}
function cl(t, e, n) {
	return t ? new il[e](t, al(t, n)) : null;
}
function al(t, n, r = "error") {
	const i = t.getTextContentSize();
	let o = "next" === n ? i : "previous" === n ? 0 : n;
	return (o < 0 || o > i) && ("clamp" !== r && e(284, String(n), String(i), t.getKey()), o = o < 0 ? 0 : i), o;
}
function ul(t, e) {
	return new _l(t, e);
}
function fl(t, e) {
	return Oi(t) ? new sl[e](t) : null;
}
function dl(t) {
	return t && t.getChildCaret() || t;
}
function hl(t) {
	return t && dl(t.getAdjacentCaret());
}
var gl = class gl {
	type = "node-caret-range";
	direction;
	anchor;
	focus;
	constructor(t, e, n) {
		this.anchor = t, this.focus = e, this.direction = n;
	}
	getLatest() {
		const t = this.anchor.getLatest(), e = this.focus.getLatest();
		return t === this.anchor && e === this.focus ? this : new gl(t, e, this.direction);
	}
	isCollapsed() {
		return this.anchor.isSamePointCaret(this.focus);
	}
	getTextSlices() {
		const t = (t) => {
			const e = this[t].getLatest();
			return tl(e) ? function(t, e) {
				const { direction: n, origin: r } = t;
				return ul(t, al(r, "focus" === e ? Gs(n) : n) - t.offset);
			}(e, t) : null;
		}, e = t("anchor"), n = t("focus");
		if (e && n) {
			const { caret: t } = e, { caret: r } = n;
			if (t.isSameNodeCaret(r)) return [ul(t, r.offset - t.offset), null];
		}
		return [e, n];
	}
	iterNodeCarets(t = "root") {
		const e = tl(this.anchor) ? this.anchor.getSiblingCaret() : this.anchor.getLatest(), n = this.focus.getLatest(), r = tl(n), i = (e) => e.isSameNodeCaret(n) ? null : hl(e) || e.getParentCaret(t);
		return Cl({
			hasNext: (t) => null !== t && !(r && n.isSameNodeCaret(t)),
			initial: e.isSameNodeCaret(n) ? null : i(e),
			map: (t) => t,
			step: i
		});
	}
	[Symbol.iterator]() {
		return this.iterNodeCarets("root");
	}
};
var _l = class {
	type = "slice";
	caret;
	distance;
	constructor(t, e) {
		this.caret = t, this.distance = e;
	}
	getSliceIndices() {
		const { distance: t, caret: { offset: e } } = this, n = e + t;
		return n < e ? [n, e] : [e, n];
	}
	getTextContent() {
		const [t, e] = this.getSliceIndices();
		return this.caret.origin.getTextContent().slice(t, e);
	}
	getTextContentSize() {
		return Math.abs(this.distance);
	}
	removeTextSlice() {
		const { caret: { origin: t, direction: e } } = this, [n, r] = this.getSliceIndices(), i = t.getTextContent();
		return cl(t.setTextContent(i.slice(0, n) + i.slice(r)), e, n);
	}
};
function yl(t) {
	return xl(t, ll(Do(), t.direction));
}
function ml(t) {
	return xl(t, t);
}
function xl(e, n) {
	return e.direction !== n.direction && t(265), new gl(e, n, e.direction);
}
function Cl(t) {
	const { initial: e, hasNext: n, step: r, map: i } = t;
	let o = e;
	return {
		[Symbol.iterator]() {
			return this;
		},
		next() {
			if (!n(o)) return {
				done: !0,
				value: void 0
			};
			const t = {
				done: !1,
				value: i(o)
			};
			return o = r(o), t;
		}
	};
}
function Sl(e, n) {
	const r = Nl(e.origin, n.origin);
	switch (null === r && t(275, e.origin.getKey(), n.origin.getKey()), r.type) {
		case "same": {
			const t = "text" === e.type, r = "text" === n.type;
			return t && r ? function(t, e) {
				return Math.sign(t - e);
			}(e.offset, n.offset) : e.type === n.type ? 0 : t ? -1 : r ? 1 : "child" === e.type ? -1 : 1;
		}
		case "ancestor": return "child" === e.type ? -1 : 1;
		case "descendant": return "child" === n.type ? 1 : -1;
		case "branch": return vl(r);
	}
}
function vl(t) {
	const { a: e, b: n } = t, r = e.__key, i = n.__key;
	let o = e, s = n;
	for (; o && s; o = o.getNextSibling(), s = s.getNextSibling()) {
		if (o.__key === i) return -1;
		if (s.__key === r) return 1;
	}
	return null === o ? 1 : -1;
}
function kl(t, e) {
	return e.is(t);
}
function Tl(t) {
	return Oi(t) ? [t.getLatest(), null] : [t.getParent(), t.getLatest()];
}
function Nl(e, n) {
	if (e.is(n)) return {
		commonAncestor: e,
		type: "same"
	};
	const r = /* @__PURE__ */ new Map();
	for (let [t, n] = Tl(e); t; n = t, t = t.getParent()) r.set(t, n);
	for (let [i, o] = Tl(n); i; o = i, i = i.getParent()) {
		const s = r.get(i);
		if (void 0 !== s) return null === s ? (kl(e, i) || t(276), {
			commonAncestor: i,
			type: "ancestor"
		}) : null === o ? (kl(n, i) || t(277), {
			commonAncestor: i,
			type: "descendant"
		}) : ((Oi(s) || kl(e, s)) && (Oi(o) || kl(n, o)) && i.is(s.getParent()) && i.is(o.getParent()) || t(278), {
			a: s,
			b: o,
			commonAncestor: i,
			type: "branch"
		});
	}
	return null;
}
function bl(e, n) {
	const { type: r, key: i, offset: o } = e, s = Cs(e.key);
	return "text" === r ? (_r(s) || t(266, s.getType(), i), cl(s, n, o)) : (Oi(s) || t(267, s.getType(), i), Rl(s, e.offset, n));
}
function wl(e, n) {
	const { origin: r, direction: i } = n, o = "next" === i;
	tl(n) ? e.set(r.getKey(), n.offset, "text") : nl(n) ? _r(r) ? e.set(r.getKey(), al(r, i), "text") : e.set(r.getParentOrThrow().getKey(), r.getIndexWithinParent() + (o ? 1 : 0), "element") : (rl(n) && Oi(r) || t(268), e.set(r.getKey(), o ? 0 : r.getChildrenSize(), "element"));
}
function El(t) {
	const e = jr(), n = Nr(e) ? e : Rr();
	return Ol(n, t), Lo(n), n;
}
function Ol(t, e) {
	wl(t.anchor, e.anchor), wl(t.focus, e.focus);
}
function Ml(t) {
	const { anchor: e, focus: n } = t, r = bl(e, "next"), i = bl(n, "next"), o = Sl(r, i) <= 0 ? "next" : "previous";
	return xl(Kl(r, o), Kl(i, o));
}
function Al(t) {
	const { direction: e, origin: n } = t, r = ll(n, Gs(e)).getNodeAtCaret();
	return r ? ll(r, e) : fl(n.getParentOrThrow(), e);
}
function Pl(t, e = "root") {
	const n = [t];
	for (let r = rl(t) ? t.getParentCaret(e) : t.getSiblingCaret(); null !== r; r = r.getParentCaret(e)) n.push(Al(r));
	return n;
}
function Dl(t) {
	return !!t && t.origin.isAttached();
}
function Fl(e, n = "removeEmptySlices") {
	if (e.isCollapsed()) return e;
	const r = "root", i = "next";
	let o = n;
	const s = zl(e, i), l = Pl(s.anchor, r), c = Pl(s.focus.getFlipped(), r), a = /* @__PURE__ */ new Set(), u = [];
	for (const t of s.iterNodeCarets(r)) if (rl(t)) a.add(t.origin.getKey());
	else if (nl(t)) {
		const { origin: e } = t;
		Oi(e) && !a.has(e.getKey()) || u.push(e);
	}
	for (const t of u) t.remove();
	for (const t of s.getTextSlices()) {
		if (!t) continue;
		const { origin: e } = t.caret, n = e.getTextContentSize(), r = Al(ll(e, i)), s = e.getMode();
		if (Math.abs(t.distance) === n && "removeEmptySlices" === o || "token" === s && 0 !== t.distance) r.remove();
		else if (0 !== t.distance) {
			o = "removeEmptySlices";
			let e = t.removeTextSlice();
			const n = t.caret.origin;
			if ("segmented" === s) {
				const t = e.origin, n = gr(t.getTextContent()).setStyle(t.getStyle()).setFormat(t.getFormat());
				r.replaceOrInsert(n), e = cl(n, i, e.offset);
			}
			n.is(l[0].origin) && (l[0] = e), n.is(c[0].origin) && (c[0] = e.getFlipped());
		}
	}
	let f, d;
	for (const t of l) if (Dl(t)) {
		f = Ll(t);
		break;
	}
	for (const t of c) if (Dl(t)) {
		d = Ll(t);
		break;
	}
	const h = function(t, e, n) {
		if (!t || !e) return null;
		const r = t.getParentAtCaret(), i = e.getParentAtCaret();
		if (!r || !i) return null;
		const o = r.getParents().reverse();
		o.push(r);
		const s = i.getParents().reverse();
		s.push(i);
		const l = Math.min(o.length, s.length);
		let c = 0;
		for (; c < l && o[c] === s[c]; c++);
		const a = (t, e) => {
			let n;
			for (let r = c; r < t.length; r++) {
				const i = t[r];
				if (ps(i)) return;
				!n && e(i) && (n = i);
			}
			return n;
		}, u = a(o, Ps), f = u && a(s, (t) => n.has(t.getKey()) && Ps(t));
		return u && f ? [u, f] : null;
	}(f, d, a);
	if (h) {
		const [t, e] = h;
		fl(t, "previous").splice(0, e.getChildren()), e.remove();
	}
	const g = [
		f,
		d,
		...l,
		...c
	].find(Dl);
	if (g) return ml(Kl(Ll(g), e.direction));
	t(269, JSON.stringify(l.map((t) => t.origin.__key)));
}
function Ll(t) {
	const e = function(t) {
		let e = t;
		for (; rl(e);) {
			const t = hl(e);
			if (!rl(t)) break;
			e = t;
		}
		return e;
	}(t.getLatest()), { direction: n } = e;
	if (_r(e.origin)) return tl(e) ? e : cl(e.origin, n, n);
	const r = e.getAdjacentCaret();
	return nl(r) && _r(r.origin) ? cl(r.origin, n, Gs(n)) : e;
}
function Il(t) {
	return tl(t) && t.offset !== al(t.origin, t.direction);
}
function Kl(t, e) {
	return t.direction === e ? t : t.getFlipped();
}
function zl(t, e) {
	return t.direction === e ? t : xl(Kl(t.focus, e), Kl(t.anchor, e));
}
function Rl(t, e, n) {
	let r = fl(t, "next");
	for (let t = 0; t < e; t++) {
		const t = r.getAdjacentCaret();
		if (null === t) break;
		r = t;
	}
	return Kl(r, n);
}
function Hl(...t) {
	const e = [];
	for (const n of t) if (n && "string" == typeof n) for (const [t] of n.matchAll(/\S+/g)) e.push(t);
	return e;
}
function Gl(t, ...e) {
	const n = Hl(...e);
	n.length > 0 && t.classList.add(...n);
}
function Xl(t, ...e) {
	const n = Hl(...e);
	n.length > 0 && t.classList.remove(...n);
}
//#endregion
//#region node_modules/@lexical/selection/LexicalSelection.prod.mjs
/**
* Copyright (c) Meta Platforms, Inc. and affiliates.
*
* This source code is licensed under the MIT license found in the
* LICENSE file in the root directory of this source tree.
*
*/
function K$4(e, ...t) {
	const n = new URL("https://lexical.dev/docs/error"), o = new URLSearchParams();
	o.append("code", e);
	for (const e of t) o.append("v", e);
	throw n.search = o.toString(), Error(`Minified Lexical error #${e}; visit ${n.toString()} for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`);
}
var E$3 = /* @__PURE__ */ new Map();
function F$3(e) {
	const t = {};
	if (!e) return t;
	const n = e.split(";");
	for (const e of n) if ("" !== e) {
		const [n, o] = e.split(/:([^]+)/);
		n && o && (t[n.trim()] = o.trim());
	}
	return t;
}
function b$2(e) {
	let t = E$3.get(e);
	return void 0 === t && (t = F$3(e), E$3.set(e, t)), t;
}
function R$3(e) {
	let t = "";
	for (const n in e) n && (t += `${n}: ${e[n]};`);
	return t;
}
function M$2(e, t, n = "self") {
	const o = e.getStartEndPoints();
	if (t.isSelected(e) && !po(t) && null !== o) {
		const [l, r] = o, s = e.isBackward(), i = l.getNode(), c = r.getNode(), f = t.is(i), u = t.is(c);
		if (f || u) {
			const [o, l] = Or(e), r = i.is(c), f = t.is(s ? c : i), u = t.is(s ? i : c);
			let d, p = 0;
			if (r) p = o > l ? l : o, d = o > l ? o : l;
			else if (f) p = s ? l : o, d = void 0;
			else if (u) p = 0, d = s ? o : l;
			const h = t.__text.slice(p, d);
			h !== t.__text && ("clone" === n && (t = zs(t)), t.__text = h);
		}
	}
	return t;
}
function D$4(t, n) {
	(Nr(t) ? t.isCollapsed() : _r(t) || Oi(t)) || K$4(280);
	const l = b$2(Nr(t) ? t.style : _r(t) ? t.getStyle() : t.getTextStyle()), r = Object.entries(n).reduce((e, [n, o]) => ("function" == typeof o ? e[n] = o(l[n], t) : null === o ? delete e[n] : e[n] = o, e), { ...l }), s = R$3(r);
	Nr(t) || _r(t) ? t.setStyle(s) : t.setTextStyle(s), E$3.set(s, r);
}
function U$2(e, t) {
	if (Nr(e) && e.isCollapsed()) {
		D$4(e, t);
		const n = e.anchor.getNode();
		Oi(n) && n.isEmpty() && D$4(n, t);
	}
	j$3((e) => {
		D$4(e, t);
	});
	const n = e.getNodes();
	if (n.length > 0) {
		const e = /* @__PURE__ */ new Set();
		for (const l of n) {
			if (!Oi(l) || !l.canBeEmpty() || 0 !== l.getChildrenSize()) continue;
			const n = l.getKey();
			e.has(n) || (e.add(n), D$4(l, t));
		}
	}
}
function j$3(t) {
	const n = jr();
	if (!n) return;
	const o = /* @__PURE__ */ new Map(), l = (e) => o.get(e.getKey()) || [0, e.getTextContentSize()];
	if (Nr(n)) for (const e of Ml(n).getTextSlices()) e && o.set(e.caret.origin.getKey(), e.getSliceIndices());
	const r = n.getNodes();
	for (const n of r) {
		if (!_r(n) || !n.canHaveFormat()) continue;
		const [o, r] = l(n);
		if (r !== o) if (po(n) || 0 === o && r === n.getTextContentSize()) t(n);
		else t(n.splitText(o, r)[0 === o ? 0 : 1]);
	}
	Nr(n) && "text" === n.anchor.type && "text" === n.focus.type && n.anchor.key === n.focus.key && H$5(n);
}
function H$5(e) {
	if (e.isBackward()) {
		const { anchor: t, focus: n } = e, { key: o, offset: l, type: r } = t;
		t.set(n.key, n.offset, n.type), n.set(o, l, r);
	}
}
function V$5(e, t) {
	const n = e.getFormatType(), o = e.getIndent();
	n !== t.getFormatType() && t.setFormat(n), o !== t.getIndent() && t.setIndent(o);
}
function W$5(e, t, n = V$5) {
	if (null === e) return;
	const l = e.getStartEndPoints(), r = /* @__PURE__ */ new Map();
	let s = null;
	if (l) {
		const [e, t] = l;
		s = Rr(), s.anchor.set(e.key, e.offset, e.type), s.focus.set(t.key, t.offset, t.type);
		const n = Us(e.getNode(), Ps), i = Us(t.getNode(), Ps);
		Oi(n) && r.set(n.getKey(), n), Oi(i) && r.set(i.getKey(), i);
	}
	for (const t of e.getNodes()) if (Oi(t) && Ps(t)) r.set(t.getKey(), t);
	else if (null === l) {
		const e = Us(t, Ps);
		Oi(e) && r.set(e.getKey(), e);
	}
	for (const [e, o] of r) {
		const l = t();
		n(o, l), o.replace(l, !0), s && (e === s.anchor.key && s.anchor.set(l.getKey(), s.anchor.offset, s.anchor.type), e === s.focus.key && s.focus.set(l.getKey(), s.focus.offset, s.focus.type));
	}
	s && e.is(jr()) && Lo(s);
}
var B$2 = "undefined" != typeof window && void 0 !== window.document && void 0 !== window.document.createElement;
var _$1 = B$2 && "documentMode" in document ? document.documentMode : null;
var k = B$2 && /Mac|iPod|iPhone|iPad/.test(navigator.platform);
B$2 && /^(?!.*Seamonkey)(?=.*Firefox).*/i.test(navigator.userAgent);
B$2 && "InputEvent" in window && !_$1 && "getTargetRanges" in new window.InputEvent("input");
B$2 && /Version\/[\d.]+.*Safari/.test(navigator.userAgent);
B$2 && /iPad|iPhone|iPod/.test(navigator.userAgent) && window.MSStream;
B$2 && /Android/.test(navigator.userAgent);
B$2 && /^(?=.*Chrome).*/i.test(navigator.userAgent);
B$2 && /AppleWebKit\/[\d.]+/.test(navigator.userAgent);
var Q$5 = B$2;
var Z$5 = k;
function st$3(t) {
	return t ? t.getAdjacentCaret() : null;
}
function Bt$2(t, e) {
	const n = [], o = Array.from(t).reverse();
	for (let t = o.pop(); void 0 !== t; t = o.pop()) if (e(t)) n.push(t);
	else if (Oi(t)) for (const e of kt$3(t)) o.push(e);
	return n;
}
function kt$3(t) {
	return $t$3(fl(t, "previous"));
}
function $t$3(t) {
	return Cl({
		hasNext: nl,
		initial: t.getAdjacentCaret(),
		map: (t) => t.origin.getLatest(),
		step: (t) => t.getAdjacentCaret()
	});
}
function g$2(e, n) {
	if ("undefined" == typeof document || "undefined" == typeof window && void 0 === global.window) throw new Error("To use $generateHtmlFromNodes in headless mode please initialize a headless browser implementation such as JSDom before calling this function.");
	const t = document.createElement("div"), o = Do().getChildren();
	for (let l = 0; l < o.length; l++) x$2(e, o[l], t, n);
	return t.innerHTML;
}
function x$2(t, o, l, u = null) {
	let f = null === u || o.isSelected(u);
	const a = Oi(o) && o.excludeFromCopy("html");
	let d = o;
	null !== u && _r(o) && (d = M$2(u, o, "clone"));
	const p = Oi(d) ? d.getChildren() : [], h = oo(t, d.getType());
	let m;
	m = h && void 0 !== h.exportDOM ? h.exportDOM(t, d) : d.exportDOM(t);
	const { element: g, after: w } = m;
	if (!g) return !1;
	const y = document.createDocumentFragment();
	for (let e = 0; e < p.length; e++) {
		const n = p[e], l = x$2(t, n, y, u);
		!f && Oi(o) && l && o.extractWithChild(n, u, "html") && (f = !0);
	}
	if (f && !a) {
		if ((ws(g) || Os(g)) && g.append(y), l.append(g), w) {
			const e = w.call(d, g);
			e && (Os(g) ? g.replaceChildren(e) : g.replaceWith(e));
		}
	} else l.append(y);
	return f;
}
//#endregion
//#region node_modules/@lexical/extension/LexicalExtension.prod.mjs
/**
* Copyright (c) Meta Platforms, Inc. and affiliates.
*
* This source code is licensed under the MIT license found in the
* LICENSE file in the root directory of this source tree.
*
*/
var L = Symbol.for("preact-signals");
function T() {
	if (W$4 > 1) return void W$4--;
	let t, e = !1;
	for (; void 0 !== G$4;) {
		let n = G$4;
		for (G$4 = void 0, Z$4++; void 0 !== n;) {
			const i = n.o;
			if (n.o = void 0, n.f &= -3, !(8 & n.f) && X$4(n)) try {
				n.c();
			} catch (n) {
				e || (t = n, e = !0);
			}
			n = i;
		}
	}
	if (Z$4 = 0, W$4--, e) throw t;
}
var F$1;
var G$4;
function V$4(t) {
	const e = F$1;
	F$1 = void 0;
	try {
		return t();
	} finally {
		F$1 = e;
	}
}
var W$4 = 0;
var Z$4 = 0;
var J$3 = 0;
function H$3(t) {
	if (void 0 === F$1) return;
	let e = t.n;
	return void 0 === e || e.t !== F$1 ? (e = {
		i: 0,
		S: t,
		p: F$1.s,
		n: void 0,
		t: F$1,
		e: void 0,
		x: void 0,
		r: e
	}, void 0 !== F$1.s && (F$1.s.n = e), F$1.s = e, t.n = e, 32 & F$1.f && t.S(e), e) : -1 === e.i ? (e.i = 0, void 0 !== e.n && (e.n.p = e.p, void 0 !== e.p && (e.p.n = e.n), e.p = F$1.s, e.n = void 0, F$1.s.n = e, F$1.s = e), e) : void 0;
}
function q$4(t, e) {
	this.v = t, this.i = 0, this.n = void 0, this.t = void 0, this.W = null == e ? void 0 : e.watched, this.Z = null == e ? void 0 : e.unwatched, this.name = null == e ? void 0 : e.name;
}
function X$4(t) {
	for (let e = t.s; void 0 !== e; e = e.n) if (e.S.i !== e.i || !e.S.h() || e.S.i !== e.i) return !0;
	return !1;
}
function Y$4(t) {
	for (let e = t.s; void 0 !== e; e = e.n) {
		const n = e.S.n;
		if (void 0 !== n && (e.r = n), e.S.n = e, e.i = -1, void 0 === e.n) {
			t.s = e;
			break;
		}
	}
}
function tt$4(t) {
	let e, n = t.s;
	for (; void 0 !== n;) {
		const t = n.p;
		-1 === n.i ? (n.S.U(n), void 0 !== t && (t.n = n.n), void 0 !== n.n && (n.n.p = t)) : e = n, n.S.n = n.r, void 0 !== n.r && (n.r = void 0), n = t;
	}
	t.s = e;
}
function et$3(t, e) {
	q$4.call(this, void 0), this.x = t, this.s = void 0, this.g = J$3 - 1, this.f = 4, this.W = null == e ? void 0 : e.watched, this.Z = null == e ? void 0 : e.unwatched, this.name = null == e ? void 0 : e.name;
}
function it$4(t) {
	const e = t.u;
	if (t.u = void 0, "function" == typeof e) {
		W$4++;
		const n = F$1;
		F$1 = void 0;
		try {
			e();
		} catch (e) {
			throw t.f &= -2, t.f |= 8, ot$3(t), e;
		} finally {
			F$1 = n, T();
		}
	}
}
function ot$3(t) {
	for (let e = t.s; void 0 !== e; e = e.n) e.S.U(e);
	t.x = void 0, t.s = void 0, it$4(t);
}
function st$2(t) {
	if (F$1 !== this) throw new Error("Out-of-order effect");
	tt$4(this), F$1 = t, this.f &= -2, 8 & this.f && ot$3(this), T();
}
function rt$3(t, e) {
	this.x = t, this.u = void 0, this.s = void 0, this.o = void 0, this.f = 32, this.name = null == e ? void 0 : e.name;
}
function ct$1(t, e) {
	const n = new rt$3(t, e);
	try {
		n.c();
	} catch (t) {
		throw n.d(), t;
	}
	const i = n.d.bind(n);
	return i[Symbol.dispose] = i, i;
}
q$4.prototype.brand = L, q$4.prototype.h = function() {
	return !0;
}, q$4.prototype.S = function(t) {
	const e = this.t;
	e !== t && void 0 === t.e && (t.x = e, this.t = t, void 0 !== e ? e.e = t : V$4(() => {
		var t;
		null == (t = this.W) || t.call(this);
	}));
}, q$4.prototype.U = function(t) {
	if (void 0 !== this.t) {
		const e = t.e, n = t.x;
		void 0 !== e && (e.x = n, t.e = void 0), void 0 !== n && (n.e = e, t.x = void 0), t === this.t && (this.t = n, void 0 === n && V$4(() => {
			var t;
			null == (t = this.Z) || t.call(this);
		}));
	}
}, q$4.prototype.subscribe = function(t) {
	return ct$1(() => {
		const e = this.value, n = F$1;
		F$1 = void 0;
		try {
			t(e);
		} finally {
			F$1 = n;
		}
	}, { name: "sub" });
}, q$4.prototype.valueOf = function() {
	return this.value;
}, q$4.prototype.toString = function() {
	return this.value + "";
}, q$4.prototype.toJSON = function() {
	return this.value;
}, q$4.prototype.peek = function() {
	const t = F$1;
	F$1 = void 0;
	try {
		return this.value;
	} finally {
		F$1 = t;
	}
}, Object.defineProperty(q$4.prototype, "value", {
	get() {
		const t = H$3(this);
		return void 0 !== t && (t.i = this.i), this.v;
	},
	set(t) {
		if (t !== this.v) {
			if (Z$4 > 100) throw new Error("Cycle detected");
			this.v = t, this.i++, J$3++, W$4++;
			try {
				for (let t = this.t; void 0 !== t; t = t.x) t.t.N();
			} finally {
				T();
			}
		}
	}
}), et$3.prototype = new q$4(), et$3.prototype.h = function() {
	if (this.f &= -3, 1 & this.f) return !1;
	if (32 == (36 & this.f)) return !0;
	if (this.f &= -5, this.g === J$3) return !0;
	if (this.g = J$3, this.f |= 1, this.i > 0 && !X$4(this)) return this.f &= -2, !0;
	const t = F$1;
	try {
		Y$4(this), F$1 = this;
		const t = this.x();
		(16 & this.f || this.v !== t || 0 === this.i) && (this.v = t, this.f &= -17, this.i++);
	} catch (t) {
		this.v = t, this.f |= 16, this.i++;
	}
	return F$1 = t, tt$4(this), this.f &= -2, !0;
}, et$3.prototype.S = function(t) {
	if (void 0 === this.t) {
		this.f |= 36;
		for (let t = this.s; void 0 !== t; t = t.n) t.S.S(t);
	}
	q$4.prototype.S.call(this, t);
}, et$3.prototype.U = function(t) {
	if (void 0 !== this.t && (q$4.prototype.U.call(this, t), void 0 === this.t)) {
		this.f &= -33;
		for (let t = this.s; void 0 !== t; t = t.n) t.S.U(t);
	}
}, et$3.prototype.N = function() {
	if (!(2 & this.f)) {
		this.f |= 6;
		for (let t = this.t; void 0 !== t; t = t.x) t.t.N();
	}
}, Object.defineProperty(et$3.prototype, "value", { get() {
	if (1 & this.f) throw new Error("Cycle detected");
	const t = H$3(this);
	if (this.h(), void 0 !== t && (t.i = this.i), 16 & this.f) throw this.v;
	return this.v;
} }), rt$3.prototype.c = function() {
	const t = this.S();
	try {
		if (8 & this.f) return;
		if (void 0 === this.x) return;
		const t = this.x();
		"function" == typeof t && (this.u = t);
	} finally {
		t();
	}
}, rt$3.prototype.S = function() {
	if (1 & this.f) throw new Error("Cycle detected");
	this.f |= 1, this.f &= -9, it$4(this), Y$4(this), W$4++;
	const t = F$1;
	return F$1 = this, st$2.bind(this, t);
}, rt$3.prototype.N = function() {
	2 & this.f || (this.f |= 2, this.o = G$4, G$4 = this);
}, rt$3.prototype.d = function() {
	this.f |= 8, 1 & this.f || ot$3(this);
}, rt$3.prototype.dispose = function() {
	this.d();
};
var Jt$3 = class Jt$3 extends Ai {
	static getType() {
		return "horizontalrule";
	}
	static clone(t) {
		return new Jt$3(t.__key);
	}
	static importJSON(t) {
		return qt$1().updateFromJSON(t);
	}
	static importDOM() {
		return { hr: () => ({
			conversion: Ht$1,
			priority: 0
		}) };
	}
	exportDOM() {
		return { element: document.createElement("hr") };
	}
	createDOM(t) {
		const e = document.createElement("hr");
		return Gl(e, t.theme.hr), e;
	}
	getTextContent() {
		return "\n";
	}
	isInline() {
		return !1;
	}
	updateDOM() {
		return !1;
	}
};
function Ht$1() {
	return { node: qt$1() };
}
function qt$1() {
	return $s(Jt$3);
}
//#endregion
//#region node_modules/svelte-lexical/dist/core/composerContext.js
function getEditor() {
	return getContext("editor");
}
/**
* Save `editor` in the svelte component context
*/
function setEditor(editor) {
	setContext("editor", editor);
}
function getIsEditable() {
	return getContext("isEditable");
}
function getActiveEditor() {
	return getContext("activeEditor");
}
/**
* Save `historyState` in the svelte component context
*/
function setHistoryStateContext(historyState) {
	setContext("historyState", historyState);
}
function getBold() {
	return getContext("isBold");
}
/**
* Editor plugins and decorator nodes don't fall under the same component hierarchy under the composer. They can't share context.
* This shared context at editor level allows sharing between plugins and decorator nodes.
*/
function createSharedEditorContext() {
	setContext("editorSharedContext", {});
}
function getSharedEditorContext() {
	return getContext("editorSharedContext");
}
function getImageHistoryPluginType() {
	return getSharedEditorContext().ImageHistoryComponentType;
}
var pt$2 = "undefined" != typeof window && void 0 !== window.document && void 0 !== window.document.createElement;
var ht$3 = pt$2 && "documentMode" in document ? document.documentMode : null;
pt$2 && /Mac|iPod|iPhone|iPad/.test(navigator.platform);
pt$2 && "InputEvent" in window && !ht$3 && "getTargetRanges" in new window.InputEvent("input");
pt$2 && /Version\/[\d.]+.*Safari/.test(navigator.userAgent);
pt$2 && /iPad|iPhone|iPod/.test(navigator.userAgent) && window.MSStream;
pt$2 && /^(?=.*Chrome).*/i.test(navigator.userAgent);
pt$2 && /AppleWebKit\/[\d.]+/.test(navigator.userAgent);
var Et$2 = class Et$2 extends Ei {
	static getType() {
		return "quote";
	}
	static clone(t) {
		return new Et$2(t.__key);
	}
	createDOM(t) {
		const e = document.createElement("blockquote");
		return Gl(e, t.theme.quote), e;
	}
	updateDOM(t, e) {
		return !1;
	}
	static importDOM() {
		return { blockquote: (t) => ({
			conversion: Ft$2,
			priority: 0
		}) };
	}
	exportDOM(t) {
		const { element: e } = super.exportDOM(t);
		if (ws(e)) {
			this.isEmpty() && e.append(document.createElement("br"));
			const t = this.getFormatType();
			t && (e.style.textAlign = t);
			const n = this.getDirection();
			n && (e.dir = n);
		}
		return { element: e };
	}
	static importJSON(t) {
		return _t$2().updateFromJSON(t);
	}
	insertNewAfter(t, e) {
		const n = ji(), r = this.getDirection();
		return n.setDirection(r), this.insertAfter(n, e), n;
	}
	collapseAtStart() {
		const t = ji();
		return this.getChildren().forEach((e) => t.append(e)), this.replace(t), !0;
	}
	canMergeWhenEmpty() {
		return !0;
	}
};
function _t$2() {
	return ms(new Et$2());
}
function Ot$2(t) {
	return t instanceof Et$2;
}
var Pt$2 = class Pt$2 extends Ei {
	__tag;
	static getType() {
		return "heading";
	}
	static clone(t) {
		return new Pt$2(t.__tag, t.__key);
	}
	constructor(t, e) {
		super(e), this.__tag = t;
	}
	getTag() {
		return this.__tag;
	}
	setTag(t) {
		const e = this.getWritable();
		return this.__tag = t, e;
	}
	createDOM(t) {
		const e = this.__tag, n = document.createElement(e), r = t.theme.heading;
		if (void 0 !== r) {
			const t = r[e];
			Gl(n, t);
		}
		return n;
	}
	updateDOM(t, e, n) {
		return t.__tag !== this.__tag;
	}
	static importDOM() {
		return {
			h1: (t) => ({
				conversion: At$2,
				priority: 0
			}),
			h2: (t) => ({
				conversion: At$2,
				priority: 0
			}),
			h3: (t) => ({
				conversion: At$2,
				priority: 0
			}),
			h4: (t) => ({
				conversion: At$2,
				priority: 0
			}),
			h5: (t) => ({
				conversion: At$2,
				priority: 0
			}),
			h6: (t) => ({
				conversion: At$2,
				priority: 0
			}),
			p: (t) => {
				const e = t.firstChild;
				return null !== e && Tt$2(e) ? {
					conversion: () => ({ node: null }),
					priority: 3
				} : null;
			},
			span: (t) => Tt$2(t) ? {
				conversion: (t) => ({ node: St$2("h1") }),
				priority: 3
			} : null
		};
	}
	exportDOM(t) {
		const { element: e } = super.exportDOM(t);
		if (ws(e)) {
			this.isEmpty() && e.append(document.createElement("br"));
			const t = this.getFormatType();
			t && (e.style.textAlign = t);
			const n = this.getDirection();
			n && (e.dir = n);
		}
		return { element: e };
	}
	static importJSON(t) {
		return St$2(t.tag).updateFromJSON(t);
	}
	updateFromJSON(t) {
		return super.updateFromJSON(t).setTag(t.tag);
	}
	exportJSON() {
		return {
			...super.exportJSON(),
			tag: this.getTag()
		};
	}
	insertNewAfter(t, e = !0) {
		const n = t ? t.anchor.offset : 0, r = this.getLastDescendant(), o = !r || t && t.anchor.key === r.getKey() && n === r.getTextContentSize() || !t ? ji() : St$2(this.getTag()), i = this.getDirection();
		if (o.setDirection(i), this.insertAfter(o, e), 0 === n && !this.isEmpty() && t) {
			const t = ji();
			t.select(), this.replace(t, !0);
		}
		return o;
	}
	collapseAtStart() {
		const t = this.isEmpty() ? ji() : St$2(this.getTag());
		return this.getChildren().forEach((e) => t.append(e)), this.replace(t), !0;
	}
	extractWithChild() {
		return !0;
	}
};
function Tt$2(t) {
	return "span" === t.nodeName.toLowerCase() && "26pt" === t.style.fontSize;
}
function At$2(t) {
	const e = t.nodeName.toLowerCase();
	let n = null;
	return "h1" !== e && "h2" !== e && "h3" !== e && "h4" !== e && "h5" !== e && "h6" !== e || (n = St$2(e), null !== t.style && (Rs(t, n), n.setFormat(t.style.textAlign))), { node: n };
}
function Ft$2(t) {
	const e = _t$2();
	return null !== t.style && (e.setFormat(t.style.textAlign), Rs(t, e)), { node: e };
}
function St$2(t = "h1") {
	return ms(new Pt$2(t));
}
function It$2(t) {
	return t instanceof Pt$2;
}
//#endregion
//#region node_modules/svelte-lexical/dist/core/Decorator.svelte
function Decorator($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		getAllContexts();
		getEditor();
	});
}
//#endregion
//#region node_modules/svelte-lexical/dist/core/plugins/RichTextPlugin.svelte
function RichTextPlugin($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		getEditor();
		Decorator($$renderer, {});
	});
}
function w$1() {
	return {
		current: null,
		redoStack: [],
		undoStack: []
	};
}
//#endregion
//#region node_modules/svelte-lexical/dist/core/plugins/HistoryPlugin.svelte
function HistoryPlugin($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		getEditor();
		let { externalHistoryState = w$1(), delay = 1e3 } = $$props;
	});
}
//#endregion
//#region node_modules/@lexical/list/LexicalList.prod.mjs
/**
* Copyright (c) Meta Platforms, Inc. and affiliates.
*
* This source code is licensed under the MIT license found in the
* LICENSE file in the root directory of this source tree.
*
*/
function W$3(e, ...t) {
	const n = new URL("https://lexical.dev/docs/error"), r = new URLSearchParams();
	r.append("code", e);
	for (const e of t) r.append("v", e);
	throw n.search = r.toString(), Error(`Minified Lexical error #${e}; visit ${n.toString()} for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`);
}
function J$2(e) {
	let t = 1, n = e.getParent();
	for (; null != n;) {
		if (oe(n)) {
			const e = n.getParent();
			if (de(e)) {
				t++, n = e.getParent();
				continue;
			}
			W$3(40);
		}
		return t;
	}
	return t;
}
function V$3(e) {
	return oe(e) && de(e.getFirstChild());
}
function z$2(e) {
	return se().append(e);
}
function H$1(e, t) {
	e.splice(e.getChildrenSize(), 0, t);
}
function G$3(e, t) {
	const n = e.getLastChild(), r = t.getFirstChild();
	n && r && V$3(n) && V$3(r) && (G$3(n.getFirstChild(), r.getFirstChild()), r.remove());
	const i = t.getChildren();
	i.length > 0 && e.append(...i), t.remove();
}
function Y$3(e) {
	const t = "check" !== e.getListType();
	let n = e.getStart();
	for (const r of e.getChildren()) oe(r) && (r.getValue() !== n && r.setValue(n), t && null != r.getLatest().__checked && r.setChecked(void 0), de(r.getFirstChild()) || n++);
}
function Z$3(e) {
	const t = /* @__PURE__ */ new Set();
	if (V$3(e) || t.has(e.getKey())) return;
	const n = e.getParent(), r = e.getNextSibling(), i = e.getPreviousSibling();
	if (V$3(r) && V$3(i)) {
		const n = i.getFirstChild();
		if (de(n)) {
			n.append(e);
			const i = r.getFirstChild();
			if (de(i)) H$1(n, i.getChildren()), r.remove(), t.add(r.getKey());
		}
	} else if (V$3(r)) {
		const t = r.getFirstChild();
		if (de(t)) {
			const n = t.getFirstChild();
			null !== n && n.insertBefore(e);
		}
	} else if (V$3(i)) {
		const t = i.getFirstChild();
		de(t) && t.append(e);
	} else if (de(n)) {
		const t = se().setTextFormat(e.getTextFormat()).setTextStyle(e.getTextStyle()), s = he(n.getListType()).setTextFormat(n.getTextFormat()).setTextStyle(n.getTextStyle());
		t.append(s), s.append(e), i ? i.insertAfter(t) : r ? r.insertBefore(t) : n.append(t);
	}
}
function ee(e) {
	if (V$3(e)) return;
	const t = e.getParent(), n = t ? t.getParent() : void 0;
	if (de(n ? n.getParent() : void 0) && oe(n) && de(t)) {
		const r = t ? t.getFirstChild() : void 0, i = t ? t.getLastChild() : void 0;
		if (e.is(r)) n.insertBefore(e), t.isEmpty() && n.remove();
		else if (e.is(i)) n.insertAfter(e), t.isEmpty() && n.remove();
		else {
			const r = t.getListType(), i = se(), s = he(r);
			i.append(s), e.getPreviousSiblings().forEach((e) => s.append(e));
			const o = se(), l = he(r);
			o.append(l), H$1(l, e.getNextSiblings()), n.insertBefore(i), n.insertAfter(o), n.replace(e);
		}
	}
}
var ne = class extends Ei {
	__value;
	__checked;
	$config() {
		return this.config("listitem", {
			$transform: (e) => {
				if (null == e.__checked) return;
				const t = e.getParent();
				de(t) && "check" !== t.getListType() && null != e.getChecked() && e.setChecked(void 0);
			},
			extends: Ei,
			importDOM: Ln({ li: () => ({
				conversion: re,
				priority: 0
			}) })
		});
	}
	constructor(e = 1, t = void 0, n) {
		super(n), this.__value = void 0 === e ? 1 : e, this.__checked = t;
	}
	afterCloneFrom(e) {
		super.afterCloneFrom(e), this.__value = e.__value, this.__checked = e.__checked;
	}
	createDOM(e) {
		const t = document.createElement("li");
		return this.updateListItemDOM(null, t, e), t;
	}
	updateListItemDOM(e, t, n) {
		(function(e, t, n) {
			const r = t.getParent();
			!de(r) || "check" !== r.getListType() || de(t.getFirstChild()) ? (e.removeAttribute("role"), e.removeAttribute("tabIndex"), e.removeAttribute("aria-checked")) : (e.setAttribute("role", "checkbox"), e.setAttribute("tabIndex", "-1"), n && t.__checked === n.__checked || e.setAttribute("aria-checked", t.getChecked() ? "true" : "false"));
		})(t, this, e), t.value = this.__value, function(e, t, n) {
			const s = [], o = [], l = t.list, c = l ? l.listitem : void 0;
			let a;
			l && l.nested && (a = l.nested.listitem);
			void 0 !== c && s.push(...Hl(c));
			if (l) {
				const e = n.getParent(), t = de(e) && "check" === e.getListType(), r = n.getChecked();
				t && !r || o.push(l.listitemUnchecked), t && r || o.push(l.listitemChecked), t && s.push(r ? l.listitemChecked : l.listitemUnchecked);
			}
			if (void 0 !== a) {
				const e = Hl(a);
				n.getChildren().some((e) => de(e)) ? s.push(...e) : o.push(...e);
			}
			o.length > 0 && Xl(e, ...o);
			s.length > 0 && Gl(e, ...s);
		}(t, n.theme, this);
		const s = e ? e.__style : "", o = this.__style;
		s !== o && ("" === o ? t.removeAttribute("style") : t.style.cssText = o), function(e, t, n) {
			const r = b$2(t.__textStyle);
			for (const t in r) e.style.setProperty(`--listitem-marker-${t}`, r[t]);
			if (n) for (const t in b$2(n.__textStyle)) t in r || e.style.removeProperty(`--listitem-marker-${t}`);
		}(t, this, e);
	}
	updateDOM(e, t, n) {
		const r = t;
		return this.updateListItemDOM(e, r, n), !1;
	}
	updateFromJSON(e) {
		return super.updateFromJSON(e).setValue(e.value).setChecked(e.checked);
	}
	exportDOM(e) {
		const t = this.createDOM(e._config), n = this.getFormatType();
		n && (t.style.textAlign = n);
		const r = this.getDirection();
		return r && (t.dir = r), { element: t };
	}
	exportJSON() {
		return {
			...super.exportJSON(),
			checked: this.getChecked(),
			value: this.getValue()
		};
	}
	append(...e) {
		for (let t = 0; t < e.length; t++) {
			const n = e[t];
			if (Oi(n) && this.canMergeWith(n)) {
				const e = n.getChildren();
				this.append(...e), n.remove();
			} else super.append(n);
		}
		return this;
	}
	replace(e, t) {
		if (oe(e)) return super.replace(e);
		this.setIndent(0);
		const n = this.getParentOrThrow();
		if (!de(n)) return e;
		if (n.__first === this.getKey()) n.insertBefore(e);
		else if (n.__last === this.getKey()) n.insertAfter(e);
		else {
			const t = he(n.getListType());
			let r = this.getNextSibling();
			for (; r;) {
				const e = r;
				r = r.getNextSibling(), t.append(e);
			}
			n.insertAfter(e), e.insertAfter(t);
		}
		return t && (Oi(e) || W$3(139), this.getChildren().forEach((t) => {
			e.append(t);
		})), this.remove(), 0 === n.getChildrenSize() && n.remove(), e;
	}
	insertAfter(e, t = !0) {
		const n = this.getParentOrThrow();
		if (de(n) || W$3(39), oe(e)) return super.insertAfter(e, t);
		const r = this.getNextSiblings();
		if (n.insertAfter(e, t), 0 !== r.length) {
			const i = he(n.getListType());
			r.forEach((e) => i.append(e)), e.insertAfter(i, t);
		}
		return e;
	}
	remove(e) {
		const t = this.getPreviousSibling(), n = this.getNextSibling();
		super.remove(e), t && n && V$3(t) && V$3(n) && (G$3(t.getFirstChild(), n.getFirstChild()), n.remove());
	}
	insertNewAfter(e, t = !0) {
		const n = se().updateFromJSON(this.exportJSON()).setChecked(!this.getChecked() && void 0);
		return this.insertAfter(n, t), n;
	}
	collapseAtStart(e) {
		const t = ji();
		this.getChildren().forEach((e) => t.append(e));
		const n = this.getParentOrThrow(), r = n.getParentOrThrow(), i = oe(r);
		if (1 === n.getChildrenSize()) if (i) n.remove(), r.select();
		else {
			n.insertBefore(t), n.remove();
			const r = e.anchor, i = e.focus, s = t.getKey();
			"element" === r.type && r.getNode().is(this) && r.set(s, r.offset, "element"), "element" === i.type && i.getNode().is(this) && i.set(s, i.offset, "element");
		}
		else n.insertBefore(t), this.remove();
		return !0;
	}
	getValue() {
		return this.getLatest().__value;
	}
	setValue(e) {
		const t = this.getWritable();
		return t.__value = e, t;
	}
	getChecked() {
		const e = this.getLatest();
		let t;
		const n = this.getParent();
		return de(n) && (t = n.getListType()), "check" === t ? Boolean(e.__checked) : void 0;
	}
	setChecked(e) {
		const t = this.getWritable();
		return t.__checked = e, t;
	}
	toggleChecked() {
		const e = this.getWritable();
		return e.setChecked(!e.__checked);
	}
	getIndent() {
		const e = this.getParent();
		if (null === e || !this.isAttached()) return this.getLatest().__indent;
		let t = e.getParentOrThrow(), n = 0;
		for (; oe(t);) t = t.getParentOrThrow().getParentOrThrow(), n++;
		return n;
	}
	setIndent(e) {
		"number" != typeof e && W$3(117), (e = Math.floor(e)) >= 0 || W$3(199);
		let t = this.getIndent();
		for (; t !== e;) t < e ? (Z$3(this), t++) : (ee(this), t--);
		return this;
	}
	canInsertAfter(e) {
		return oe(e);
	}
	canReplaceWith(e) {
		return oe(e);
	}
	canMergeWith(e) {
		return oe(e) || $i(e);
	}
	extractWithChild(e, t) {
		if (!Nr(t)) return !1;
		const n = t.anchor.getNode(), r = t.focus.getNode();
		return this.isParentOf(n) && this.isParentOf(r) && this.getTextContent().length === t.getTextContent().length;
	}
	isParentRequired() {
		return !0;
	}
	createParentElementNode() {
		return he("bullet");
	}
	canMergeWhenEmpty() {
		return !0;
	}
};
function re(e) {
	if (e.classList.contains("task-list-item")) {
		for (const t of e.children) if ("INPUT" === t.tagName) return ie(t);
	}
	if (e.classList.contains("joplin-checkbox")) {
		for (const t of e.children) if (t.classList.contains("checkbox-wrapper") && t.children.length > 0 && "INPUT" === t.children[0].tagName) return ie(t.children[0]);
	}
	const t = e.getAttribute("aria-checked");
	return { node: se("true" === t || "false" !== t && void 0) };
}
function ie(e) {
	if (!("checkbox" === e.getAttribute("type"))) return { node: null };
	return { node: se(e.hasAttribute("checked")) };
}
function se(e) {
	return ms(new ne(void 0, e));
}
function oe(e) {
	return e instanceof ne;
}
var le = class extends Ei {
	__tag;
	__start;
	__listType;
	$config() {
		return this.config("list", {
			$transform: (e) => {
				(function(e) {
					const t = e.getNextSibling();
					de(t) && e.getListType() === t.getListType() && G$3(e, t);
				})(e), Y$3(e);
			},
			extends: Ei,
			importDOM: Ln({
				ol: () => ({
					conversion: ge,
					priority: 0
				}),
				ul: () => ({
					conversion: ge,
					priority: 0
				})
			})
		});
	}
	constructor(e = "number", t = 1, n) {
		super(n);
		const r = ue[e] || e;
		this.__listType = r, this.__tag = "number" === r ? "ol" : "ul", this.__start = t;
	}
	afterCloneFrom(e) {
		super.afterCloneFrom(e), this.__listType = e.__listType, this.__tag = e.__tag, this.__start = e.__start;
	}
	getTag() {
		return this.getLatest().__tag;
	}
	setListType(e) {
		const t = this.getWritable();
		return t.__listType = e, t.__tag = "number" === e ? "ol" : "ul", t;
	}
	getListType() {
		return this.getLatest().__listType;
	}
	getStart() {
		return this.getLatest().__start;
	}
	setStart(e) {
		const t = this.getWritable();
		return t.__start = e, t;
	}
	createDOM(e, t) {
		const n = this.__tag, r = document.createElement(n);
		return 1 !== this.__start && r.setAttribute("start", String(this.__start)), r.__lexicalListType = this.__listType, ce(r, e.theme, this), r;
	}
	updateDOM(e, t, n) {
		return e.__tag !== this.__tag || e.__listType !== this.__listType || (ce(t, n.theme, this), !1);
	}
	updateFromJSON(e) {
		return super.updateFromJSON(e).setListType(e.listType).setStart(e.start);
	}
	exportDOM(e) {
		const t = this.createDOM(e._config, e);
		return ws(t) && (1 !== this.__start && t.setAttribute("start", String(this.__start)), "check" === this.__listType && t.setAttribute("__lexicalListType", "check")), { element: t };
	}
	exportJSON() {
		return {
			...super.exportJSON(),
			listType: this.getListType(),
			start: this.getStart(),
			tag: this.getTag()
		};
	}
	canBeEmpty() {
		return !1;
	}
	canIndent() {
		return !1;
	}
	splice(e, t, n) {
		let r = n;
		for (let e = 0; e < n.length; e++) {
			const t = n[e];
			oe(t) || (r === n && (r = [...n]), r[e] = se().append(!Oi(t) || de(t) || t.isInline() ? t : gr(t.getTextContent())));
		}
		return super.splice(e, t, r);
	}
	extractWithChild(e) {
		return oe(e);
	}
};
function ce(e, t, n) {
	const s = [], o = [], l = t.list;
	if (void 0 !== l) {
		const e = l[`${n.__tag}Depth`] || [], t = J$2(n) - 1, r = t % e.length, i = e[r], c = l[n.__tag];
		let a;
		const g = l.nested, u = l.checklist;
		if (void 0 !== g && g.list && (a = g.list), void 0 !== c && s.push(c), void 0 !== u && "check" === n.__listType && s.push(u), void 0 !== i) {
			s.push(...Hl(i));
			for (let t = 0; t < e.length; t++) t !== r && o.push(n.__tag + t);
		}
		if (void 0 !== a) {
			const e = Hl(a);
			t > 1 ? s.push(...e) : o.push(...e);
		}
	}
	o.length > 0 && Xl(e, ...o), s.length > 0 && Gl(e, ...s);
}
function ae(e) {
	const t = [];
	for (let n = 0; n < e.length; n++) {
		const r = e[n];
		if (oe(r)) {
			t.push(r);
			const e = r.getChildren();
			e.length > 1 && e.forEach((e) => {
				de(e) && t.push(z$2(e));
			});
		} else t.push(z$2(r));
	}
	return t;
}
function ge(e) {
	const t = e.nodeName.toLowerCase();
	let n = null;
	if ("ol" === t) n = he("number", e.start);
	else "ul" === t && (n = function(e) {
		if ("check" === e.getAttribute("__lexicallisttype") || e.classList.contains("contains-task-list") || "1" === e.getAttribute("data-is-checklist")) return !0;
		for (const t of e.childNodes) if (ws(t) && t.hasAttribute("aria-checked")) return !0;
		return !1;
	}(e) ? he("check") : he("bullet"));
	return {
		after: ae,
		node: n
	};
}
var ue = {
	ol: "number",
	ul: "bullet"
};
function he(e = "number", t = 1) {
	return ms(new le(e, t));
}
function de(e) {
	return e instanceof le;
}
var Se = ne$2("INSERT_UNORDERED_LIST_COMMAND");
var xe = ne$2("INSERT_ORDERED_LIST_COMMAND");
//#endregion
//#region node_modules/svelte-lexical/dist/core/plugins/ListPlugin.svelte
function ListPlugin($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		getEditor();
	});
}
//#endregion
//#region node_modules/svelte-lexical/dist/core/nodeSelectionStore.js
/**
* Ported from lexical/packages/lexical-react/src/useLexicalNodeSelection.ts
*/
function isNodeSelected(editor, key) {
	return editor.getEditorState().read(() => {
		const node = wo(key);
		if (node === null) return false;
		return node.isSelected();
	});
}
/**
* Stores `isSelected` state for a SvelteComponent node.
* Rather than updating the component state directly, it updates the editor node selection and receives updates from the editor.
*/
function createNodeSelectionStore(editor, nodeKey) {
	const { subscribe, set } = writable(false);
	editor.registerUpdateListener(() => {
		set(isNodeSelected(editor, nodeKey));
	});
	return {
		subscribe,
		set: (selected) => {
			editor.update(() => {
				let selection = jr();
				if (!wr(selection)) {
					selection = Br();
					Lo(selection);
				}
				if (wr(selection)) {
					if (selected) selection.add(nodeKey);
					else selection.delete(nodeKey);
				}
			});
		}
	};
}
//#endregion
//#region node_modules/svelte-lexical/dist/core/plugins/HorizontalRuleComponent.svelte
function HorizontalRuleComponent($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		var $$store_subs;
		let { editor, nodeKey, self } = $$props;
		createNodeSelectionStore(editor, nodeKey);
		editor._config.theme.hrSelected;
		if ($$store_subs) unsubscribe_stores($$store_subs);
	});
}
//#endregion
//#region node_modules/svelte-lexical/dist/core/plugins/HorizontalRuleNode.js
var INSERT_HORIZONTAL_RULE_COMMAND = ne$2("INSERT_HORIZONTAL_RULE_COMMAND");
var HorizontalRuleNode = class HorizontalRuleNode extends Ai {
	static getType() {
		return "horizontalrule";
	}
	static clone(node) {
		return new HorizontalRuleNode(node.__key);
	}
	static importJSON(serializedNode) {
		return $createHorizontalRuleNode().updateFromJSON(serializedNode);
	}
	static importDOM() {
		return { hr: () => ({
			conversion: convertHorizontalRuleElement,
			priority: 0
		}) };
	}
	/**
	* It tells `Decorater.svelte` that this component doesn't need rendering during decorator listener call.
	* `this.decorate` should also return null when skipDecorateRender is true
	*/
	static skipDecorateRender = true;
	exportDOM() {
		return { element: document.createElement("hr") };
	}
	createDOM(config, editor) {
		const hr = document.createElement("hr");
		Gl(hr, config.theme.hr);
		mount(HorizontalRuleComponent, {
			target: hr,
			props: {
				nodeKey: this.__key,
				editor,
				self: hr
			}
		});
		return hr;
	}
	getTextContent() {
		return "\n";
	}
	isInline() {
		return false;
	}
	updateDOM() {
		return false;
	}
	/**
	* @returns should return null if not participating in decorator rendering (skipDecorateRender should also be true)
	*/
	decorate() {
		return null;
	}
};
function convertHorizontalRuleElement() {
	return { node: $createHorizontalRuleNode() };
}
function $createHorizontalRuleNode() {
	return ms(new HorizontalRuleNode());
}
function $isHorizontalRuleNode(node) {
	return node instanceof HorizontalRuleNode;
}
//#endregion
//#region node_modules/svelte-lexical/dist/core/plugins/HorizontalRulePlugin.svelte
function HorizontalRulePlugin($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		getEditor();
	});
}
//#endregion
//#region node_modules/svelte-lexical/dist/core/plugins/Image/ImageResizer.svelte
function ImageResizer($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		var $$store_subs;
		let { onResizeStart, onResizeEnd, buttonRef, imageRef, maxWidth, editor, showCaption, setShowCaption, captionsEnabled } = $$props;
		const editorRootElement = editor.getRootElement();
		maxWidth || editorRootElement !== null && editorRootElement.getBoundingClientRect().width - 20;
		editorRootElement !== null && editorRootElement.getBoundingClientRect().height - 20;
		$$renderer.push(`<div>`);
		if (!showCaption && captionsEnabled) $$renderer.push(`<!--[0--><button type="button" class="image-caption-button">Add Caption</button>`);
		else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--> <div class="image-resizer image-resizer-n" role="button" tabindex="-1"></div> <div class="image-resizer image-resizer-ne" role="button" tabindex="-1"></div> <div class="image-resizer image-resizer-e" role="button" tabindex="-1"></div> <div class="image-resizer image-resizer-se" role="button" tabindex="-1"></div> <div class="image-resizer image-resizer-s" role="button" tabindex="-1"></div> <div class="image-resizer image-resizer-sw" role="button" tabindex="-1"></div> <div class="image-resizer image-resizer-w" role="button" tabindex="-1"></div> <div class="image-resizer image-resizer-nw" role="button" tabindex="-1"></div></div>`);
		if ($$store_subs) unsubscribe_stores($$store_subs);
	});
}
//#endregion
//#region node_modules/svelte-lexical/dist/core/NestedComposer.svelte
function NestedComposer($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { initialEditor = void 0, parentEditor, initialTheme = null, children } = $$props;
		function getTransformSetFromKlass(klass) {
			const transform = klass.transform();
			return transform !== null ? /* @__PURE__ */ new Set([transform]) : /* @__PURE__ */ new Set();
		}
		setContext("editor", initialEditor);
		const composerTheme = initialTheme || parentEditor._config.theme;
		if (composerTheme) initialEditor._config.theme = composerTheme;
		initialEditor._parentEditor = parentEditor;
		const parentNodes = initialEditor._nodes = new Map(parentEditor._nodes);
		for (const [type, entry] of parentNodes) initialEditor._nodes.set(type, {
			exportDOM: entry.exportDOM,
			klass: entry.klass,
			replace: entry.replace,
			replaceWithKlass: entry.replaceWithKlass,
			sharedNodeState: ct$2(entry.klass),
			transforms: getTransformSetFromKlass(entry.klass)
		});
		initialEditor._config.namespace = parentEditor._config.namespace;
		initialEditor._editable = parentEditor._editable;
		children?.($$renderer);
		$$renderer.push(`<!---->`);
		bind_props($$props, { initialEditor });
	});
}
//#endregion
//#region node_modules/svelte-lexical/dist/core/ContentEditable.svelte
function ContentEditable($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { ariaActiveDescendantID = void 0, ariaAutoComplete = null, ariaControls = void 0, ariaDescribedBy = void 0, ariaExpanded = void 0, ariaLabel = void 0, ariaLabelledBy = void 0, ariaMultiline = void 0, ariaOwns = void 0, ariaRequired = void 0, autoCapitalize = void 0, className = "ContentEditable__root", id = void 0, role = "textbox", spellCheck = true, style = void 0, tabIndex = void 0, testid = void 0 } = $$props;
		let isEditable = false;
		getEditor();
		$$renderer.push(`<div${attr("aria-activedescendant", void 0)}${attr("aria-autocomplete", "none")}${attr("aria-controls", void 0)}${attr("aria-describedby", ariaDescribedBy)}${attr("aria-expanded", void 0)}${attr("aria-label", ariaLabel)}${attr("aria-labelledby", ariaLabelledBy)}${attr("aria-multiline", ariaMultiline)}${attr("aria-owns", null)}${attr("aria-readonly", true)}${attr("aria-required", ariaRequired)}${attr("autocapitalize", autoCapitalize)}${attr_class(clsx(className))}${attr("contenteditable", isEditable)}${attr("data-testid", testid)}${attr("id", id)}${attr("role", role)}${attr("spellcheck", spellCheck)}${attr_style(style)}${attr("tabindex", tabIndex)}></div>`);
	});
}
//#endregion
//#region node_modules/svelte-lexical/dist/core/plugins/PlaceHolder.svelte
function PlaceHolder($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { className = "Placeholder__root", children } = $$props;
		getEditor();
		$$renderer.push(`<!--[0--><div${attr_class(clsx(className), "svelte-o8kgqf")}>`);
		children?.($$renderer);
		$$renderer.push(`<!----></div>`);
		$$renderer.push(`<!--]-->`);
	});
}
/**
* Prism: Lightweight, robust, elegant syntax highlighting
*
* @license MIT <https://opensource.org/licenses/MIT>
* @author Lea Verou <https://lea.verou.me>
* @namespace
* @public
*/
(/* @__PURE__ */ __commonJSMin(((exports, module) => {
	var Prism = function(_self) {
		var lang = /(?:^|\s)lang(?:uage)?-([\w-]+)(?=\s|$)/i;
		var uniqueId = 0;
		var plainTextGrammar = {};
		var _ = {
			/**
			* By default, Prism will attempt to highlight all code elements (by calling {@link Prism.highlightAll}) on the
			* current page after the page finished loading. This might be a problem if e.g. you wanted to asynchronously load
			* additional languages or plugins yourself.
			*
			* By setting this value to `true`, Prism will not automatically highlight all code elements on the page.
			*
			* You obviously have to change this value before the automatic highlighting started. To do this, you can add an
			* empty Prism object into the global scope before loading the Prism script like this:
			*
			* ```js
			* window.Prism = window.Prism || {};
			* Prism.manual = true;
			* // add a new <script> to load Prism's script
			* ```
			*
			* @default false
			* @type {boolean}
			* @memberof Prism
			* @public
			*/
			manual: _self.Prism && _self.Prism.manual,
			/**
			* By default, if Prism is in a web worker, it assumes that it is in a worker it created itself, so it uses
			* `addEventListener` to communicate with its parent instance. However, if you're using Prism manually in your
			* own worker, you don't want it to do this.
			*
			* By setting this value to `true`, Prism will not add its own listeners to the worker.
			*
			* You obviously have to change this value before Prism executes. To do this, you can add an
			* empty Prism object into the global scope before loading the Prism script like this:
			*
			* ```js
			* window.Prism = window.Prism || {};
			* Prism.disableWorkerMessageHandler = true;
			* // Load Prism's script
			* ```
			*
			* @default false
			* @type {boolean}
			* @memberof Prism
			* @public
			*/
			disableWorkerMessageHandler: _self.Prism && _self.Prism.disableWorkerMessageHandler,
			/**
			* A namespace for utility methods.
			*
			* All function in this namespace that are not explicitly marked as _public_ are for __internal use only__ and may
			* change or disappear at any time.
			*
			* @namespace
			* @memberof Prism
			*/
			util: {
				encode: function encode(tokens) {
					if (tokens instanceof Token) return new Token(tokens.type, encode(tokens.content), tokens.alias);
					else if (Array.isArray(tokens)) return tokens.map(encode);
					else return tokens.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/\u00a0/g, " ");
				},
				/**
				* Returns the name of the type of the given value.
				*
				* @param {any} o
				* @returns {string}
				* @example
				* type(null)      === 'Null'
				* type(undefined) === 'Undefined'
				* type(123)       === 'Number'
				* type('foo')     === 'String'
				* type(true)      === 'Boolean'
				* type([1, 2])    === 'Array'
				* type({})        === 'Object'
				* type(String)    === 'Function'
				* type(/abc+/)    === 'RegExp'
				*/
				type: function(o) {
					return Object.prototype.toString.call(o).slice(8, -1);
				},
				/**
				* Returns a unique number for the given object. Later calls will still return the same number.
				*
				* @param {Object} obj
				* @returns {number}
				*/
				objId: function(obj) {
					if (!obj["__id"]) Object.defineProperty(obj, "__id", { value: ++uniqueId });
					return obj["__id"];
				},
				/**
				* Creates a deep clone of the given object.
				*
				* The main intended use of this function is to clone language definitions.
				*
				* @param {T} o
				* @param {Record<number, any>} [visited]
				* @returns {T}
				* @template T
				*/
				clone: function deepClone(o, visited) {
					visited = visited || {};
					var clone;
					var id;
					switch (_.util.type(o)) {
						case "Object":
							id = _.util.objId(o);
							if (visited[id]) return visited[id];
							clone = {};
							visited[id] = clone;
							for (var key in o) if (o.hasOwnProperty(key)) clone[key] = deepClone(o[key], visited);
							return clone;
						case "Array":
							id = _.util.objId(o);
							if (visited[id]) return visited[id];
							clone = [];
							visited[id] = clone;
							o.forEach(function(v, i) {
								clone[i] = deepClone(v, visited);
							});
							return clone;
						default: return o;
					}
				},
				/**
				* Returns the Prism language of the given element set by a `language-xxxx` or `lang-xxxx` class.
				*
				* If no language is set for the element or the element is `null` or `undefined`, `none` will be returned.
				*
				* @param {Element} element
				* @returns {string}
				*/
				getLanguage: function(element) {
					while (element) {
						var m = lang.exec(element.className);
						if (m) return m[1].toLowerCase();
						element = element.parentElement;
					}
					return "none";
				},
				/**
				* Sets the Prism `language-xxxx` class of the given element.
				*
				* @param {Element} element
				* @param {string} language
				* @returns {void}
				*/
				setLanguage: function(element, language) {
					element.className = element.className.replace(RegExp(lang, "gi"), "");
					element.classList.add("language-" + language);
				},
				/**
				* Returns the script element that is currently executing.
				*
				* This does __not__ work for line script element.
				*
				* @returns {HTMLScriptElement | null}
				*/
				currentScript: function() {
					if (typeof document === "undefined") return null;
					if (document.currentScript && document.currentScript.tagName === "SCRIPT" && true) return document.currentScript;
					try {
						throw new Error();
					} catch (err) {
						var src = (/at [^(\r\n]*\((.*):[^:]+:[^:]+\)$/i.exec(err.stack) || [])[1];
						if (src) {
							var scripts = document.getElementsByTagName("script");
							for (var i in scripts) if (scripts[i].src == src) return scripts[i];
						}
						return null;
					}
				},
				/**
				* Returns whether a given class is active for `element`.
				*
				* The class can be activated if `element` or one of its ancestors has the given class and it can be deactivated
				* if `element` or one of its ancestors has the negated version of the given class. The _negated version_ of the
				* given class is just the given class with a `no-` prefix.
				*
				* Whether the class is active is determined by the closest ancestor of `element` (where `element` itself is
				* closest ancestor) that has the given class or the negated version of it. If neither `element` nor any of its
				* ancestors have the given class or the negated version of it, then the default activation will be returned.
				*
				* In the paradoxical situation where the closest ancestor contains __both__ the given class and the negated
				* version of it, the class is considered active.
				*
				* @param {Element} element
				* @param {string} className
				* @param {boolean} [defaultActivation=false]
				* @returns {boolean}
				*/
				isActive: function(element, className, defaultActivation) {
					var no = "no-" + className;
					while (element) {
						var classList = element.classList;
						if (classList.contains(className)) return true;
						if (classList.contains(no)) return false;
						element = element.parentElement;
					}
					return !!defaultActivation;
				}
			},
			/**
			* This namespace contains all currently loaded languages and the some helper functions to create and modify languages.
			*
			* @namespace
			* @memberof Prism
			* @public
			*/
			languages: {
				/**
				* The grammar for plain, unformatted text.
				*/
				plain: plainTextGrammar,
				plaintext: plainTextGrammar,
				text: plainTextGrammar,
				txt: plainTextGrammar,
				/**
				* Creates a deep copy of the language with the given id and appends the given tokens.
				*
				* If a token in `redef` also appears in the copied language, then the existing token in the copied language
				* will be overwritten at its original position.
				*
				* ## Best practices
				*
				* Since the position of overwriting tokens (token in `redef` that overwrite tokens in the copied language)
				* doesn't matter, they can technically be in any order. However, this can be confusing to others that trying to
				* understand the language definition because, normally, the order of tokens matters in Prism grammars.
				*
				* Therefore, it is encouraged to order overwriting tokens according to the positions of the overwritten tokens.
				* Furthermore, all non-overwriting tokens should be placed after the overwriting ones.
				*
				* @param {string} id The id of the language to extend. This has to be a key in `Prism.languages`.
				* @param {Grammar} redef The new tokens to append.
				* @returns {Grammar} The new language created.
				* @public
				* @example
				* Prism.languages['css-with-colors'] = Prism.languages.extend('css', {
				*     // Prism.languages.css already has a 'comment' token, so this token will overwrite CSS' 'comment' token
				*     // at its original position
				*     'comment': { ... },
				*     // CSS doesn't have a 'color' token, so this token will be appended
				*     'color': /\b(?:red|green|blue)\b/
				* });
				*/
				extend: function(id, redef) {
					var lang = _.util.clone(_.languages[id]);
					for (var key in redef) lang[key] = redef[key];
					return lang;
				},
				/**
				* Inserts tokens _before_ another token in a language definition or any other grammar.
				*
				* ## Usage
				*
				* This helper method makes it easy to modify existing languages. For example, the CSS language definition
				* not only defines CSS highlighting for CSS documents, but also needs to define highlighting for CSS embedded
				* in HTML through `<style>` elements. To do this, it needs to modify `Prism.languages.markup` and add the
				* appropriate tokens. However, `Prism.languages.markup` is a regular JavaScript object literal, so if you do
				* this:
				*
				* ```js
				* Prism.languages.markup.style = {
				*     // token
				* };
				* ```
				*
				* then the `style` token will be added (and processed) at the end. `insertBefore` allows you to insert tokens
				* before existing tokens. For the CSS example above, you would use it like this:
				*
				* ```js
				* Prism.languages.insertBefore('markup', 'cdata', {
				*     'style': {
				*         // token
				*     }
				* });
				* ```
				*
				* ## Special cases
				*
				* If the grammars of `inside` and `insert` have tokens with the same name, the tokens in `inside`'s grammar
				* will be ignored.
				*
				* This behavior can be used to insert tokens after `before`:
				*
				* ```js
				* Prism.languages.insertBefore('markup', 'comment', {
				*     'comment': Prism.languages.markup.comment,
				*     // tokens after 'comment'
				* });
				* ```
				*
				* ## Limitations
				*
				* The main problem `insertBefore` has to solve is iteration order. Since ES2015, the iteration order for object
				* properties is guaranteed to be the insertion order (except for integer keys) but some browsers behave
				* differently when keys are deleted and re-inserted. So `insertBefore` can't be implemented by temporarily
				* deleting properties which is necessary to insert at arbitrary positions.
				*
				* To solve this problem, `insertBefore` doesn't actually insert the given tokens into the target object.
				* Instead, it will create a new object and replace all references to the target object with the new one. This
				* can be done without temporarily deleting properties, so the iteration order is well-defined.
				*
				* However, only references that can be reached from `Prism.languages` or `insert` will be replaced. I.e. if
				* you hold the target object in a variable, then the value of the variable will not change.
				*
				* ```js
				* var oldMarkup = Prism.languages.markup;
				* var newMarkup = Prism.languages.insertBefore('markup', 'comment', { ... });
				*
				* assert(oldMarkup !== Prism.languages.markup);
				* assert(newMarkup === Prism.languages.markup);
				* ```
				*
				* @param {string} inside The property of `root` (e.g. a language id in `Prism.languages`) that contains the
				* object to be modified.
				* @param {string} before The key to insert before.
				* @param {Grammar} insert An object containing the key-value pairs to be inserted.
				* @param {Object<string, any>} [root] The object containing `inside`, i.e. the object that contains the
				* object to be modified.
				*
				* Defaults to `Prism.languages`.
				* @returns {Grammar} The new grammar object.
				* @public
				*/
				insertBefore: function(inside, before, insert, root) {
					root = root || _.languages;
					var grammar = root[inside];
					/** @type {Grammar} */
					var ret = {};
					for (var token in grammar) if (grammar.hasOwnProperty(token)) {
						if (token == before) {
							for (var newToken in insert) if (insert.hasOwnProperty(newToken)) ret[newToken] = insert[newToken];
						}
						if (!insert.hasOwnProperty(token)) ret[token] = grammar[token];
					}
					var old = root[inside];
					root[inside] = ret;
					_.languages.DFS(_.languages, function(key, value) {
						if (value === old && key != inside) this[key] = ret;
					});
					return ret;
				},
				DFS: function DFS(o, callback, type, visited) {
					visited = visited || {};
					var objId = _.util.objId;
					for (var i in o) if (o.hasOwnProperty(i)) {
						callback.call(o, i, o[i], type || i);
						var property = o[i];
						var propertyType = _.util.type(property);
						if (propertyType === "Object" && !visited[objId(property)]) {
							visited[objId(property)] = true;
							DFS(property, callback, null, visited);
						} else if (propertyType === "Array" && !visited[objId(property)]) {
							visited[objId(property)] = true;
							DFS(property, callback, i, visited);
						}
					}
				}
			},
			plugins: {},
			/**
			* This is the most high-level function in Prism’s API.
			* It fetches all the elements that have a `.language-xxxx` class and then calls {@link Prism.highlightElement} on
			* each one of them.
			*
			* This is equivalent to `Prism.highlightAllUnder(document, async, callback)`.
			*
			* @param {boolean} [async=false] Same as in {@link Prism.highlightAllUnder}.
			* @param {HighlightCallback} [callback] Same as in {@link Prism.highlightAllUnder}.
			* @memberof Prism
			* @public
			*/
			highlightAll: function(async, callback) {
				_.highlightAllUnder(document, async, callback);
			},
			/**
			* Fetches all the descendants of `container` that have a `.language-xxxx` class and then calls
			* {@link Prism.highlightElement} on each one of them.
			*
			* The following hooks will be run:
			* 1. `before-highlightall`
			* 2. `before-all-elements-highlight`
			* 3. All hooks of {@link Prism.highlightElement} for each element.
			*
			* @param {ParentNode} container The root element, whose descendants that have a `.language-xxxx` class will be highlighted.
			* @param {boolean} [async=false] Whether each element is to be highlighted asynchronously using Web Workers.
			* @param {HighlightCallback} [callback] An optional callback to be invoked on each element after its highlighting is done.
			* @memberof Prism
			* @public
			*/
			highlightAllUnder: function(container, async, callback) {
				var env = {
					callback,
					container,
					selector: "code[class*=\"language-\"], [class*=\"language-\"] code, code[class*=\"lang-\"], [class*=\"lang-\"] code"
				};
				_.hooks.run("before-highlightall", env);
				env.elements = Array.prototype.slice.apply(env.container.querySelectorAll(env.selector));
				_.hooks.run("before-all-elements-highlight", env);
				for (var i = 0, element; element = env.elements[i++];) _.highlightElement(element, async === true, env.callback);
			},
			/**
			* Highlights the code inside a single element.
			*
			* The following hooks will be run:
			* 1. `before-sanity-check`
			* 2. `before-highlight`
			* 3. All hooks of {@link Prism.highlight}. These hooks will be run by an asynchronous worker if `async` is `true`.
			* 4. `before-insert`
			* 5. `after-highlight`
			* 6. `complete`
			*
			* Some the above hooks will be skipped if the element doesn't contain any text or there is no grammar loaded for
			* the element's language.
			*
			* @param {Element} element The element containing the code.
			* It must have a class of `language-xxxx` to be processed, where `xxxx` is a valid language identifier.
			* @param {boolean} [async=false] Whether the element is to be highlighted asynchronously using Web Workers
			* to improve performance and avoid blocking the UI when highlighting very large chunks of code. This option is
			* [disabled by default](https://prismjs.com/faq.html#why-is-asynchronous-highlighting-disabled-by-default).
			*
			* Note: All language definitions required to highlight the code must be included in the main `prism.js` file for
			* asynchronous highlighting to work. You can build your own bundle on the
			* [Download page](https://prismjs.com/download.html).
			* @param {HighlightCallback} [callback] An optional callback to be invoked after the highlighting is done.
			* Mostly useful when `async` is `true`, since in that case, the highlighting is done asynchronously.
			* @memberof Prism
			* @public
			*/
			highlightElement: function(element, async, callback) {
				var language = _.util.getLanguage(element);
				var grammar = _.languages[language];
				_.util.setLanguage(element, language);
				var parent = element.parentElement;
				if (parent && parent.nodeName.toLowerCase() === "pre") _.util.setLanguage(parent, language);
				var env = {
					element,
					language,
					grammar,
					code: element.textContent
				};
				function insertHighlightedCode(highlightedCode) {
					env.highlightedCode = highlightedCode;
					_.hooks.run("before-insert", env);
					env.element.innerHTML = env.highlightedCode;
					_.hooks.run("after-highlight", env);
					_.hooks.run("complete", env);
					callback && callback.call(env.element);
				}
				_.hooks.run("before-sanity-check", env);
				parent = env.element.parentElement;
				if (parent && parent.nodeName.toLowerCase() === "pre" && !parent.hasAttribute("tabindex")) parent.setAttribute("tabindex", "0");
				if (!env.code) {
					_.hooks.run("complete", env);
					callback && callback.call(env.element);
					return;
				}
				_.hooks.run("before-highlight", env);
				if (!env.grammar) {
					insertHighlightedCode(_.util.encode(env.code));
					return;
				}
				if (async && _self.Worker) {
					var worker = new Worker(_.filename);
					worker.onmessage = function(evt) {
						insertHighlightedCode(evt.data);
					};
					worker.postMessage(JSON.stringify({
						language: env.language,
						code: env.code,
						immediateClose: true
					}));
				} else insertHighlightedCode(_.highlight(env.code, env.grammar, env.language));
			},
			/**
			* Low-level function, only use if you know what you’re doing. It accepts a string of text as input
			* and the language definitions to use, and returns a string with the HTML produced.
			*
			* The following hooks will be run:
			* 1. `before-tokenize`
			* 2. `after-tokenize`
			* 3. `wrap`: On each {@link Token}.
			*
			* @param {string} text A string with the code to be highlighted.
			* @param {Grammar} grammar An object containing the tokens to use.
			*
			* Usually a language definition like `Prism.languages.markup`.
			* @param {string} language The name of the language definition passed to `grammar`.
			* @returns {string} The highlighted HTML.
			* @memberof Prism
			* @public
			* @example
			* Prism.highlight('var foo = true;', Prism.languages.javascript, 'javascript');
			*/
			highlight: function(text, grammar, language) {
				var env = {
					code: text,
					grammar,
					language
				};
				_.hooks.run("before-tokenize", env);
				if (!env.grammar) throw new Error("The language \"" + env.language + "\" has no grammar.");
				env.tokens = _.tokenize(env.code, env.grammar);
				_.hooks.run("after-tokenize", env);
				return Token.stringify(_.util.encode(env.tokens), env.language);
			},
			/**
			* This is the heart of Prism, and the most low-level function you can use. It accepts a string of text as input
			* and the language definitions to use, and returns an array with the tokenized code.
			*
			* When the language definition includes nested tokens, the function is called recursively on each of these tokens.
			*
			* This method could be useful in other contexts as well, as a very crude parser.
			*
			* @param {string} text A string with the code to be highlighted.
			* @param {Grammar} grammar An object containing the tokens to use.
			*
			* Usually a language definition like `Prism.languages.markup`.
			* @returns {TokenStream} An array of strings and tokens, a token stream.
			* @memberof Prism
			* @public
			* @example
			* let code = `var foo = 0;`;
			* let tokens = Prism.tokenize(code, Prism.languages.javascript);
			* tokens.forEach(token => {
			*     if (token instanceof Prism.Token && token.type === 'number') {
			*         console.log(`Found numeric literal: ${token.content}`);
			*     }
			* });
			*/
			tokenize: function(text, grammar) {
				var rest = grammar.rest;
				if (rest) {
					for (var token in rest) grammar[token] = rest[token];
					delete grammar.rest;
				}
				var tokenList = new LinkedList();
				addAfter(tokenList, tokenList.head, text);
				matchGrammar(text, tokenList, grammar, tokenList.head, 0);
				return toArray(tokenList);
			},
			/**
			* @namespace
			* @memberof Prism
			* @public
			*/
			hooks: {
				all: {},
				/**
				* Adds the given callback to the list of callbacks for the given hook.
				*
				* The callback will be invoked when the hook it is registered for is run.
				* Hooks are usually directly run by a highlight function but you can also run hooks yourself.
				*
				* One callback function can be registered to multiple hooks and the same hook multiple times.
				*
				* @param {string} name The name of the hook.
				* @param {HookCallback} callback The callback function which is given environment variables.
				* @public
				*/
				add: function(name, callback) {
					var hooks = _.hooks.all;
					hooks[name] = hooks[name] || [];
					hooks[name].push(callback);
				},
				/**
				* Runs a hook invoking all registered callbacks with the given environment variables.
				*
				* Callbacks will be invoked synchronously and in the order in which they were registered.
				*
				* @param {string} name The name of the hook.
				* @param {Object<string, any>} env The environment variables of the hook passed to all callbacks registered.
				* @public
				*/
				run: function(name, env) {
					var callbacks = _.hooks.all[name];
					if (!callbacks || !callbacks.length) return;
					for (var i = 0, callback; callback = callbacks[i++];) callback(env);
				}
			},
			Token
		};
		_self.Prism = _;
		/**
		* Creates a new token.
		*
		* @param {string} type See {@link Token#type type}
		* @param {string | TokenStream} content See {@link Token#content content}
		* @param {string|string[]} [alias] The alias(es) of the token.
		* @param {string} [matchedStr=""] A copy of the full string this token was created from.
		* @class
		* @global
		* @public
		*/
		function Token(type, content, alias, matchedStr) {
			/**
			* The type of the token.
			*
			* This is usually the key of a pattern in a {@link Grammar}.
			*
			* @type {string}
			* @see GrammarToken
			* @public
			*/
			this.type = type;
			/**
			* The strings or tokens contained by this token.
			*
			* This will be a token stream if the pattern matched also defined an `inside` grammar.
			*
			* @type {string | TokenStream}
			* @public
			*/
			this.content = content;
			/**
			* The alias(es) of the token.
			*
			* @type {string|string[]}
			* @see GrammarToken
			* @public
			*/
			this.alias = alias;
			this.length = (matchedStr || "").length | 0;
		}
		/**
		* A token stream is an array of strings and {@link Token Token} objects.
		*
		* Token streams have to fulfill a few properties that are assumed by most functions (mostly internal ones) that process
		* them.
		*
		* 1. No adjacent strings.
		* 2. No empty strings.
		*
		*    The only exception here is the token stream that only contains the empty string and nothing else.
		*
		* @typedef {Array<string | Token>} TokenStream
		* @global
		* @public
		*/
		/**
		* Converts the given token or token stream to an HTML representation.
		*
		* The following hooks will be run:
		* 1. `wrap`: On each {@link Token}.
		*
		* @param {string | Token | TokenStream} o The token or token stream to be converted.
		* @param {string} language The name of current language.
		* @returns {string} The HTML representation of the token or token stream.
		* @memberof Token
		* @static
		*/
		Token.stringify = function stringify(o, language) {
			if (typeof o == "string") return o;
			if (Array.isArray(o)) {
				var s = "";
				o.forEach(function(e) {
					s += stringify(e, language);
				});
				return s;
			}
			var env = {
				type: o.type,
				content: stringify(o.content, language),
				tag: "span",
				classes: ["token", o.type],
				attributes: {},
				language
			};
			var aliases = o.alias;
			if (aliases) {
				if (Array.isArray(aliases)) Array.prototype.push.apply(env.classes, aliases);
				else env.classes.push(aliases);
			}
			_.hooks.run("wrap", env);
			var attributes = "";
			for (var name in env.attributes) attributes += " " + name + "=\"" + (env.attributes[name] || "").replace(/"/g, "&quot;") + "\"";
			return "<" + env.tag + " class=\"" + env.classes.join(" ") + "\"" + attributes + ">" + env.content + "</" + env.tag + ">";
		};
		/**
		* @param {RegExp} pattern
		* @param {number} pos
		* @param {string} text
		* @param {boolean} lookbehind
		* @returns {RegExpExecArray | null}
		*/
		function matchPattern(pattern, pos, text, lookbehind) {
			pattern.lastIndex = pos;
			var match = pattern.exec(text);
			if (match && lookbehind && match[1]) {
				var lookbehindLength = match[1].length;
				match.index += lookbehindLength;
				match[0] = match[0].slice(lookbehindLength);
			}
			return match;
		}
		/**
		* @param {string} text
		* @param {LinkedList<string | Token>} tokenList
		* @param {any} grammar
		* @param {LinkedListNode<string | Token>} startNode
		* @param {number} startPos
		* @param {RematchOptions} [rematch]
		* @returns {void}
		* @private
		*
		* @typedef RematchOptions
		* @property {string} cause
		* @property {number} reach
		*/
		function matchGrammar(text, tokenList, grammar, startNode, startPos, rematch) {
			for (var token in grammar) {
				if (!grammar.hasOwnProperty(token) || !grammar[token]) continue;
				var patterns = grammar[token];
				patterns = Array.isArray(patterns) ? patterns : [patterns];
				for (var j = 0; j < patterns.length; ++j) {
					if (rematch && rematch.cause == token + "," + j) return;
					var patternObj = patterns[j];
					var inside = patternObj.inside;
					var lookbehind = !!patternObj.lookbehind;
					var greedy = !!patternObj.greedy;
					var alias = patternObj.alias;
					if (greedy && !patternObj.pattern.global) {
						var flags = patternObj.pattern.toString().match(/[imsuy]*$/)[0];
						patternObj.pattern = RegExp(patternObj.pattern.source, flags + "g");
					}
					/** @type {RegExp} */
					var pattern = patternObj.pattern || patternObj;
					for (var currentNode = startNode.next, pos = startPos; currentNode !== tokenList.tail; pos += currentNode.value.length, currentNode = currentNode.next) {
						if (rematch && pos >= rematch.reach) break;
						var str = currentNode.value;
						if (tokenList.length > text.length) return;
						if (str instanceof Token) continue;
						var removeCount = 1;
						var match;
						if (greedy) {
							match = matchPattern(pattern, pos, text, lookbehind);
							if (!match || match.index >= text.length) break;
							var from = match.index;
							var to = match.index + match[0].length;
							var p = pos;
							p += currentNode.value.length;
							while (from >= p) {
								currentNode = currentNode.next;
								p += currentNode.value.length;
							}
							p -= currentNode.value.length;
							pos = p;
							if (currentNode.value instanceof Token) continue;
							for (var k = currentNode; k !== tokenList.tail && (p < to || typeof k.value === "string"); k = k.next) {
								removeCount++;
								p += k.value.length;
							}
							removeCount--;
							str = text.slice(pos, p);
							match.index -= pos;
						} else {
							match = matchPattern(pattern, 0, str, lookbehind);
							if (!match) continue;
						}
						var from = match.index;
						var matchStr = match[0];
						var before = str.slice(0, from);
						var after = str.slice(from + matchStr.length);
						var reach = pos + str.length;
						if (rematch && reach > rematch.reach) rematch.reach = reach;
						var removeFrom = currentNode.prev;
						if (before) {
							removeFrom = addAfter(tokenList, removeFrom, before);
							pos += before.length;
						}
						removeRange(tokenList, removeFrom, removeCount);
						var wrapped = new Token(token, inside ? _.tokenize(matchStr, inside) : matchStr, alias, matchStr);
						currentNode = addAfter(tokenList, removeFrom, wrapped);
						if (after) addAfter(tokenList, currentNode, after);
						if (removeCount > 1) {
							/** @type {RematchOptions} */
							var nestedRematch = {
								cause: token + "," + j,
								reach
							};
							matchGrammar(text, tokenList, grammar, currentNode.prev, pos, nestedRematch);
							if (rematch && nestedRematch.reach > rematch.reach) rematch.reach = nestedRematch.reach;
						}
					}
				}
			}
		}
		/**
		* @typedef LinkedListNode
		* @property {T} value
		* @property {LinkedListNode<T> | null} prev The previous node.
		* @property {LinkedListNode<T> | null} next The next node.
		* @template T
		* @private
		*/
		/**
		* @template T
		* @private
		*/
		function LinkedList() {
			/** @type {LinkedListNode<T>} */
			var head = {
				value: null,
				prev: null,
				next: null
			};
			/** @type {LinkedListNode<T>} */
			var tail = {
				value: null,
				prev: head,
				next: null
			};
			head.next = tail;
			/** @type {LinkedListNode<T>} */
			this.head = head;
			/** @type {LinkedListNode<T>} */
			this.tail = tail;
			this.length = 0;
		}
		/**
		* Adds a new node with the given value to the list.
		*
		* @param {LinkedList<T>} list
		* @param {LinkedListNode<T>} node
		* @param {T} value
		* @returns {LinkedListNode<T>} The added node.
		* @template T
		*/
		function addAfter(list, node, value) {
			var next = node.next;
			var newNode = {
				value,
				prev: node,
				next
			};
			node.next = newNode;
			next.prev = newNode;
			list.length++;
			return newNode;
		}
		/**
		* Removes `count` nodes after the given node. The given node will not be removed.
		*
		* @param {LinkedList<T>} list
		* @param {LinkedListNode<T>} node
		* @param {number} count
		* @template T
		*/
		function removeRange(list, node, count) {
			var next = node.next;
			for (var i = 0; i < count && next !== list.tail; i++) next = next.next;
			node.next = next;
			next.prev = node;
			list.length -= i;
		}
		/**
		* @param {LinkedList<T>} list
		* @returns {T[]}
		* @template T
		*/
		function toArray(list) {
			var array = [];
			var node = list.head.next;
			while (node !== list.tail) {
				array.push(node.value);
				node = node.next;
			}
			return array;
		}
		if (!_self.document) {
			if (!_self.addEventListener) return _;
			if (!_.disableWorkerMessageHandler) _self.addEventListener("message", function(evt) {
				var message = JSON.parse(evt.data);
				var lang = message.language;
				var code = message.code;
				var immediateClose = message.immediateClose;
				_self.postMessage(_.highlight(code, _.languages[lang], lang));
				if (immediateClose) _self.close();
			}, false);
			return _;
		}
		var script = _.util.currentScript();
		if (script) {
			_.filename = script.src;
			if (script.hasAttribute("data-manual")) _.manual = true;
		}
		function highlightAutomaticallyCallback() {
			if (!_.manual) _.highlightAll();
		}
		if (!_.manual) {
			var readyState = document.readyState;
			if (readyState === "loading" || readyState === "interactive" && script && script.defer) document.addEventListener("DOMContentLoaded", highlightAutomaticallyCallback);
			else if (window.requestAnimationFrame) window.requestAnimationFrame(highlightAutomaticallyCallback);
			else window.setTimeout(highlightAutomaticallyCallback, 16);
		}
		return _;
	}(typeof window !== "undefined" ? window : typeof WorkerGlobalScope !== "undefined" && self instanceof WorkerGlobalScope ? self : {});
	if (typeof module !== "undefined" && module.exports) module.exports = Prism;
	if (typeof global !== "undefined") global.Prism = Prism;
	/**
	* The expansion of a simple `RegExp` literal to support additional properties.
	*
	* @typedef GrammarToken
	* @property {RegExp} pattern The regular expression of the token.
	* @property {boolean} [lookbehind=false] If `true`, then the first capturing group of `pattern` will (effectively)
	* behave as a lookbehind group meaning that the captured text will not be part of the matched text of the new token.
	* @property {boolean} [greedy=false] Whether the token is greedy.
	* @property {string|string[]} [alias] An optional alias or list of aliases.
	* @property {Grammar} [inside] The nested grammar of this token.
	*
	* The `inside` grammar will be used to tokenize the text value of each token of this kind.
	*
	* This can be used to make nested and even recursive language definitions.
	*
	* Note: This can cause infinite recursion. Be careful when you embed different languages or even the same language into
	* each another.
	* @global
	* @public
	*/
	/**
	* @typedef Grammar
	* @type {Object<string, RegExp | GrammarToken | Array<RegExp | GrammarToken>>}
	* @property {Grammar} [rest] An optional grammar object that will be appended to this grammar.
	* @global
	* @public
	*/
	/**
	* A function which will invoked after an element was successfully highlighted.
	*
	* @callback HighlightCallback
	* @param {Element} element The element successfully highlighted.
	* @returns {void}
	* @global
	* @public
	*/
	/**
	* @callback HookCallback
	* @param {Object<string, any>} env The environment variables of the hook.
	* @returns {void}
	* @global
	* @public
	*/
	Prism.languages.markup = {
		"comment": {
			pattern: /<!--(?:(?!<!--)[\s\S])*?-->/,
			greedy: true
		},
		"prolog": {
			pattern: /<\?[\s\S]+?\?>/,
			greedy: true
		},
		"doctype": {
			pattern: /<!DOCTYPE(?:[^>"'[\]]|"[^"]*"|'[^']*')+(?:\[(?:[^<"'\]]|"[^"]*"|'[^']*'|<(?!!--)|<!--(?:[^-]|-(?!->))*-->)*\]\s*)?>/i,
			greedy: true,
			inside: {
				"internal-subset": {
					pattern: /(^[^\[]*\[)[\s\S]+(?=\]>$)/,
					lookbehind: true,
					greedy: true,
					inside: null
				},
				"string": {
					pattern: /"[^"]*"|'[^']*'/,
					greedy: true
				},
				"punctuation": /^<!|>$|[[\]]/,
				"doctype-tag": /^DOCTYPE/i,
				"name": /[^\s<>'"]+/
			}
		},
		"cdata": {
			pattern: /<!\[CDATA\[[\s\S]*?\]\]>/i,
			greedy: true
		},
		"tag": {
			pattern: /<\/?(?!\d)[^\s>\/=$<%]+(?:\s(?:\s*[^\s>\/=]+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s'">=]+(?=[\s>]))|(?=[\s/>])))+)?\s*\/?>/,
			greedy: true,
			inside: {
				"tag": {
					pattern: /^<\/?[^\s>\/]+/,
					inside: {
						"punctuation": /^<\/?/,
						"namespace": /^[^\s>\/:]+:/
					}
				},
				"special-attr": [],
				"attr-value": {
					pattern: /=\s*(?:"[^"]*"|'[^']*'|[^\s'">=]+)/,
					inside: { "punctuation": [{
						pattern: /^=/,
						alias: "attr-equals"
					}, {
						pattern: /^(\s*)["']|["']$/,
						lookbehind: true
					}] }
				},
				"punctuation": /\/?>/,
				"attr-name": {
					pattern: /[^\s>\/]+/,
					inside: { "namespace": /^[^\s>\/:]+:/ }
				}
			}
		},
		"entity": [{
			pattern: /&[\da-z]{1,8};/i,
			alias: "named-entity"
		}, /&#x?[\da-f]{1,8};/i]
	};
	Prism.languages.markup["tag"].inside["attr-value"].inside["entity"] = Prism.languages.markup["entity"];
	Prism.languages.markup["doctype"].inside["internal-subset"].inside = Prism.languages.markup;
	Prism.hooks.add("wrap", function(env) {
		if (env.type === "entity") env.attributes["title"] = env.content.replace(/&amp;/, "&");
	});
	Object.defineProperty(Prism.languages.markup.tag, "addInlined", { 
	/**
	* Adds an inlined language to markup.
	*
	* An example of an inlined language is CSS with `<style>` tags.
	*
	* @param {string} tagName The name of the tag that contains the inlined language. This name will be treated as
	* case insensitive.
	* @param {string} lang The language key.
	* @example
	* addInlined('style', 'css');
	*/
value: function addInlined(tagName, lang) {
		var includedCdataInside = {};
		includedCdataInside["language-" + lang] = {
			pattern: /(^<!\[CDATA\[)[\s\S]+?(?=\]\]>$)/i,
			lookbehind: true,
			inside: Prism.languages[lang]
		};
		includedCdataInside["cdata"] = /^<!\[CDATA\[|\]\]>$/i;
		var inside = { "included-cdata": {
			pattern: /<!\[CDATA\[[\s\S]*?\]\]>/i,
			inside: includedCdataInside
		} };
		inside["language-" + lang] = {
			pattern: /[\s\S]+/,
			inside: Prism.languages[lang]
		};
		var def = {};
		def[tagName] = {
			pattern: RegExp(/(<__[^>]*>)(?:<!\[CDATA\[(?:[^\]]|\](?!\]>))*\]\]>|(?!<!\[CDATA\[)[\s\S])*?(?=<\/__>)/.source.replace(/__/g, function() {
				return tagName;
			}), "i"),
			lookbehind: true,
			greedy: true,
			inside
		};
		Prism.languages.insertBefore("markup", "cdata", def);
	} });
	Object.defineProperty(Prism.languages.markup.tag, "addAttribute", { 
	/**
	* Adds an pattern to highlight languages embedded in HTML attributes.
	*
	* An example of an inlined language is CSS with `style` attributes.
	*
	* @param {string} attrName The name of the tag that contains the inlined language. This name will be treated as
	* case insensitive.
	* @param {string} lang The language key.
	* @example
	* addAttribute('style', 'css');
	*/
value: function(attrName, lang) {
		Prism.languages.markup.tag.inside["special-attr"].push({
			pattern: RegExp(/(^|["'\s])/.source + "(?:" + attrName + ")" + /\s*=\s*(?:"[^"]*"|'[^']*'|[^\s'">=]+(?=[\s>]))/.source, "i"),
			lookbehind: true,
			inside: {
				"attr-name": /^[^\s=]+/,
				"attr-value": {
					pattern: /=[\s\S]+/,
					inside: {
						"value": {
							pattern: /(^=\s*(["']|(?!["'])))\S[\s\S]*(?=\2$)/,
							lookbehind: true,
							alias: [lang, "language-" + lang],
							inside: Prism.languages[lang]
						},
						"punctuation": [{
							pattern: /^=/,
							alias: "attr-equals"
						}, /"|'/]
					}
				}
			}
		});
	} });
	Prism.languages.html = Prism.languages.markup;
	Prism.languages.mathml = Prism.languages.markup;
	Prism.languages.svg = Prism.languages.markup;
	Prism.languages.xml = Prism.languages.extend("markup", {});
	Prism.languages.ssml = Prism.languages.xml;
	Prism.languages.atom = Prism.languages.xml;
	Prism.languages.rss = Prism.languages.xml;
	(function(Prism) {
		var string = /(?:"(?:\\(?:\r\n|[\s\S])|[^"\\\r\n])*"|'(?:\\(?:\r\n|[\s\S])|[^'\\\r\n])*')/;
		Prism.languages.css = {
			"comment": /\/\*[\s\S]*?\*\//,
			"atrule": {
				pattern: RegExp("@[\\w-](?:" + /[^;{\s"']|\s+(?!\s)/.source + "|" + string.source + ")*?" + /(?:;|(?=\s*\{))/.source),
				inside: {
					"rule": /^@[\w-]+/,
					"selector-function-argument": {
						pattern: /(\bselector\s*\(\s*(?![\s)]))(?:[^()\s]|\s+(?![\s)])|\((?:[^()]|\([^()]*\))*\))+(?=\s*\))/,
						lookbehind: true,
						alias: "selector"
					},
					"keyword": {
						pattern: /(^|[^\w-])(?:and|not|only|or)(?![\w-])/,
						lookbehind: true
					}
				}
			},
			"url": {
				pattern: RegExp("\\burl\\((?:" + string.source + "|" + /(?:[^\\\r\n()"']|\\[\s\S])*/.source + ")\\)", "i"),
				greedy: true,
				inside: {
					"function": /^url/i,
					"punctuation": /^\(|\)$/,
					"string": {
						pattern: RegExp("^" + string.source + "$"),
						alias: "url"
					}
				}
			},
			"selector": {
				pattern: RegExp("(^|[{}\\s])[^{}\\s](?:[^{};\"'\\s]|\\s+(?![\\s{])|" + string.source + ")*(?=\\s*\\{)"),
				lookbehind: true
			},
			"string": {
				pattern: string,
				greedy: true
			},
			"property": {
				pattern: /(^|[^-\w\xA0-\uFFFF])(?!\s)[-_a-z\xA0-\uFFFF](?:(?!\s)[-\w\xA0-\uFFFF])*(?=\s*:)/i,
				lookbehind: true
			},
			"important": /!important\b/i,
			"function": {
				pattern: /(^|[^-a-z0-9])[-a-z0-9]+(?=\()/i,
				lookbehind: true
			},
			"punctuation": /[(){};:,]/
		};
		Prism.languages.css["atrule"].inside.rest = Prism.languages.css;
		var markup = Prism.languages.markup;
		if (markup) {
			markup.tag.addInlined("style", "css");
			markup.tag.addAttribute("style", "css");
		}
	})(Prism);
	Prism.languages.clike = {
		"comment": [{
			pattern: /(^|[^\\])\/\*[\s\S]*?(?:\*\/|$)/,
			lookbehind: true,
			greedy: true
		}, {
			pattern: /(^|[^\\:])\/\/.*/,
			lookbehind: true,
			greedy: true
		}],
		"string": {
			pattern: /(["'])(?:\\(?:\r\n|[\s\S])|(?!\1)[^\\\r\n])*\1/,
			greedy: true
		},
		"class-name": {
			pattern: /(\b(?:class|extends|implements|instanceof|interface|new|trait)\s+|\bcatch\s+\()[\w.\\]+/i,
			lookbehind: true,
			inside: { "punctuation": /[.\\]/ }
		},
		"keyword": /\b(?:break|catch|continue|do|else|finally|for|function|if|in|instanceof|new|null|return|throw|try|while)\b/,
		"boolean": /\b(?:false|true)\b/,
		"function": /\b\w+(?=\()/,
		"number": /\b0x[\da-f]+\b|(?:\b\d+(?:\.\d*)?|\B\.\d+)(?:e[+-]?\d+)?/i,
		"operator": /[<>]=?|[!=]=?=?|--?|\+\+?|&&?|\|\|?|[?*/~^%]/,
		"punctuation": /[{}[\];(),.:]/
	};
	Prism.languages.javascript = Prism.languages.extend("clike", {
		"class-name": [Prism.languages.clike["class-name"], {
			pattern: /(^|[^$\w\xA0-\uFFFF])(?!\s)[_$A-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*(?=\.(?:constructor|prototype))/,
			lookbehind: true
		}],
		"keyword": [{
			pattern: /((?:^|\})\s*)catch\b/,
			lookbehind: true
		}, {
			pattern: /(^|[^.]|\.\.\.\s*)\b(?:as|assert(?=\s*\{)|async(?=\s*(?:function\b|\(|[$\w\xA0-\uFFFF]|$))|await|break|case|class|const|continue|debugger|default|delete|do|else|enum|export|extends|finally(?=\s*(?:\{|$))|for|from(?=\s*(?:['"]|$))|function|(?:get|set)(?=\s*(?:[#\[$\w\xA0-\uFFFF]|$))|if|implements|import|in|instanceof|interface|let|new|null|of|package|private|protected|public|return|static|super|switch|this|throw|try|typeof|undefined|var|void|while|with|yield)\b/,
			lookbehind: true
		}],
		"function": /#?(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*(?=\s*(?:\.\s*(?:apply|bind|call)\s*)?\()/,
		"number": {
			pattern: RegExp(/(^|[^\w$])/.source + "(?:" + (/NaN|Infinity/.source + "|" + /0[bB][01]+(?:_[01]+)*n?/.source + "|" + /0[oO][0-7]+(?:_[0-7]+)*n?/.source + "|" + /0[xX][\dA-Fa-f]+(?:_[\dA-Fa-f]+)*n?/.source + "|" + /\d+(?:_\d+)*n/.source + "|" + /(?:\d+(?:_\d+)*(?:\.(?:\d+(?:_\d+)*)?)?|\.\d+(?:_\d+)*)(?:[Ee][+-]?\d+(?:_\d+)*)?/.source) + ")" + /(?![\w$])/.source),
			lookbehind: true
		},
		"operator": /--|\+\+|\*\*=?|=>|&&=?|\|\|=?|[!=]==|<<=?|>>>?=?|[-+*/%&|^!=<>]=?|\.{3}|\?\?=?|\?\.?|[~:]/
	});
	Prism.languages.javascript["class-name"][0].pattern = /(\b(?:class|extends|implements|instanceof|interface|new)\s+)[\w.\\]+/;
	Prism.languages.insertBefore("javascript", "keyword", {
		"regex": {
			pattern: RegExp(/((?:^|[^$\w\xA0-\uFFFF."'\])\s]|\b(?:return|yield))\s*)/.source + /\//.source + "(?:" + /(?:\[(?:[^\]\\\r\n]|\\.)*\]|\\.|[^/\\\[\r\n])+\/[dgimyus]{0,7}/.source + "|" + /(?:\[(?:[^[\]\\\r\n]|\\.|\[(?:[^[\]\\\r\n]|\\.|\[(?:[^[\]\\\r\n]|\\.)*\])*\])*\]|\\.|[^/\\\[\r\n])+\/[dgimyus]{0,7}v[dgimyus]{0,7}/.source + ")" + /(?=(?:\s|\/\*(?:[^*]|\*(?!\/))*\*\/)*(?:$|[\r\n,.;:})\]]|\/\/))/.source),
			lookbehind: true,
			greedy: true,
			inside: {
				"regex-source": {
					pattern: /^(\/)[\s\S]+(?=\/[a-z]*$)/,
					lookbehind: true,
					alias: "language-regex",
					inside: Prism.languages.regex
				},
				"regex-delimiter": /^\/|\/$/,
				"regex-flags": /^[a-z]+$/
			}
		},
		"function-variable": {
			pattern: /#?(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*(?=\s*[=:]\s*(?:async\s*)?(?:\bfunction\b|(?:\((?:[^()]|\([^()]*\))*\)|(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*)\s*=>))/,
			alias: "function"
		},
		"parameter": [
			{
				pattern: /(function(?:\s+(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*)?\s*\(\s*)(?!\s)(?:[^()\s]|\s+(?![\s)])|\([^()]*\))+(?=\s*\))/,
				lookbehind: true,
				inside: Prism.languages.javascript
			},
			{
				pattern: /(^|[^$\w\xA0-\uFFFF])(?!\s)[_$a-z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*(?=\s*=>)/i,
				lookbehind: true,
				inside: Prism.languages.javascript
			},
			{
				pattern: /(\(\s*)(?!\s)(?:[^()\s]|\s+(?![\s)])|\([^()]*\))+(?=\s*\)\s*=>)/,
				lookbehind: true,
				inside: Prism.languages.javascript
			},
			{
				pattern: /((?:\b|\s|^)(?!(?:as|async|await|break|case|catch|class|const|continue|debugger|default|delete|do|else|enum|export|extends|finally|for|from|function|get|if|implements|import|in|instanceof|interface|let|new|null|of|package|private|protected|public|return|set|static|super|switch|this|throw|try|typeof|undefined|var|void|while|with|yield)(?![$\w\xA0-\uFFFF]))(?:(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*\s*)\(\s*|\]\s*\(\s*)(?!\s)(?:[^()\s]|\s+(?![\s)])|\([^()]*\))+(?=\s*\)\s*\{)/,
				lookbehind: true,
				inside: Prism.languages.javascript
			}
		],
		"constant": /\b[A-Z](?:[A-Z_]|\dx?)*\b/
	});
	Prism.languages.insertBefore("javascript", "string", {
		"hashbang": {
			pattern: /^#!.*/,
			greedy: true,
			alias: "comment"
		},
		"template-string": {
			pattern: /`(?:\\[\s\S]|\$\{(?:[^{}]|\{(?:[^{}]|\{[^}]*\})*\})+\}|(?!\$\{)[^\\`])*`/,
			greedy: true,
			inside: {
				"template-punctuation": {
					pattern: /^`|`$/,
					alias: "string"
				},
				"interpolation": {
					pattern: /((?:^|[^\\])(?:\\{2})*)\$\{(?:[^{}]|\{(?:[^{}]|\{[^}]*\})*\})+\}/,
					lookbehind: true,
					inside: {
						"interpolation-punctuation": {
							pattern: /^\$\{|\}$/,
							alias: "punctuation"
						},
						rest: Prism.languages.javascript
					}
				},
				"string": /[\s\S]+/
			}
		},
		"string-property": {
			pattern: /((?:^|[,{])[ \t]*)(["'])(?:\\(?:\r\n|[\s\S])|(?!\2)[^\\\r\n])*\2(?=\s*:)/m,
			lookbehind: true,
			greedy: true,
			alias: "property"
		}
	});
	Prism.languages.insertBefore("javascript", "operator", { "literal-property": {
		pattern: /((?:^|[,{])[ \t]*)(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*(?=\s*:)/m,
		lookbehind: true,
		alias: "property"
	} });
	if (Prism.languages.markup) {
		Prism.languages.markup.tag.addInlined("script", "javascript");
		Prism.languages.markup.tag.addAttribute(/on(?:abort|blur|change|click|composition(?:end|start|update)|dblclick|error|focus(?:in|out)?|key(?:down|up)|load|mouse(?:down|enter|leave|move|out|over|up)|reset|resize|scroll|select|slotchange|submit|unload|wheel)/.source, "javascript");
	}
	Prism.languages.js = Prism.languages.javascript;
	(function() {
		if (typeof Prism === "undefined" || typeof document === "undefined") return;
		if (!Element.prototype.matches) Element.prototype.matches = Element.prototype.msMatchesSelector || Element.prototype.webkitMatchesSelector;
		var LOADING_MESSAGE = "Loading…";
		var FAILURE_MESSAGE = function(status, message) {
			return "✖ Error " + status + " while fetching file: " + message;
		};
		var FAILURE_EMPTY_MESSAGE = "✖ Error: File does not exist or is empty";
		var EXTENSIONS = {
			"js": "javascript",
			"py": "python",
			"rb": "ruby",
			"ps1": "powershell",
			"psm1": "powershell",
			"sh": "bash",
			"bat": "batch",
			"h": "c",
			"tex": "latex"
		};
		var STATUS_ATTR = "data-src-status";
		var STATUS_LOADING = "loading";
		var STATUS_LOADED = "loaded";
		var STATUS_FAILED = "failed";
		var SELECTOR = "pre[data-src]:not([" + STATUS_ATTR + "=\"" + STATUS_LOADED + "\"]):not([" + STATUS_ATTR + "=\"" + STATUS_LOADING + "\"])";
		/**
		* Loads the given file.
		*
		* @param {string} src The URL or path of the source file to load.
		* @param {(result: string) => void} success
		* @param {(reason: string) => void} error
		*/
		function loadFile(src, success, error) {
			var xhr = new XMLHttpRequest();
			xhr.open("GET", src, true);
			xhr.onreadystatechange = function() {
				if (xhr.readyState == 4) {
					if (xhr.status < 400 && xhr.responseText) success(xhr.responseText);
					else if (xhr.status >= 400) error(FAILURE_MESSAGE(xhr.status, xhr.statusText));
					else error(FAILURE_EMPTY_MESSAGE);
				}
			};
			xhr.send(null);
		}
		/**
		* Parses the given range.
		*
		* This returns a range with inclusive ends.
		*
		* @param {string | null | undefined} range
		* @returns {[number, number | undefined] | undefined}
		*/
		function parseRange(range) {
			var m = /^\s*(\d+)\s*(?:(,)\s*(?:(\d+)\s*)?)?$/.exec(range || "");
			if (m) {
				var start = Number(m[1]);
				var comma = m[2];
				var end = m[3];
				if (!comma) return [start, start];
				if (!end) return [start, void 0];
				return [start, Number(end)];
			}
		}
		Prism.hooks.add("before-highlightall", function(env) {
			env.selector += ", " + SELECTOR;
		});
		Prism.hooks.add("before-sanity-check", function(env) {
			var pre = env.element;
			if (pre.matches(SELECTOR)) {
				env.code = "";
				pre.setAttribute(STATUS_ATTR, STATUS_LOADING);
				var code = pre.appendChild(document.createElement("CODE"));
				code.textContent = LOADING_MESSAGE;
				var src = pre.getAttribute("data-src");
				var language = env.language;
				if (language === "none") {
					var extension = (/\.(\w+)$/.exec(src) || [, "none"])[1];
					language = EXTENSIONS[extension] || extension;
				}
				Prism.util.setLanguage(code, language);
				Prism.util.setLanguage(pre, language);
				var autoloader = Prism.plugins.autoloader;
				if (autoloader) autoloader.loadLanguages(language);
				loadFile(src, function(text) {
					pre.setAttribute(STATUS_ATTR, STATUS_LOADED);
					var range = parseRange(pre.getAttribute("data-range"));
					if (range) {
						var lines = text.split(/\r\n?|\n/g);
						var start = range[0];
						var end = range[1] == null ? lines.length : range[1];
						if (start < 0) start += lines.length;
						start = Math.max(0, Math.min(start - 1, lines.length));
						if (end < 0) end += lines.length;
						end = Math.max(0, Math.min(end, lines.length));
						text = lines.slice(start, end).join("\n");
						if (!pre.hasAttribute("data-start")) pre.setAttribute("data-start", String(start + 1));
					}
					code.textContent = text;
					Prism.highlightElement(code);
				}, function(error) {
					pre.setAttribute(STATUS_ATTR, STATUS_FAILED);
					code.textContent = error;
				});
			}
		});
		Prism.plugins.fileHighlight = { 
		/**
		* Executes the File Highlight plugin for all matching `pre` elements under the given container.
		*
		* Note: Elements which are already loaded or currently loading will not be touched by this method.
		*
		* @param {ParentNode} [container=document]
		*/
highlight: function highlight(container) {
			var elements = (container || document).querySelectorAll(SELECTOR);
			for (var i = 0, element; element = elements[i++];) Prism.highlightElement(element);
		} };
		var logged = false;
		/** @deprecated Use `Prism.plugins.fileHighlight.highlight` instead. */
		Prism.fileHighlight = function() {
			if (!logged) {
				console.warn("Prism.fileHighlight is deprecated. Use `Prism.plugins.fileHighlight.highlight` instead.");
				logged = true;
			}
			Prism.plugins.fileHighlight.highlight.apply(this, arguments);
		};
	})();
})))();
Prism.languages.clike = {
	"comment": [{
		pattern: /(^|[^\\])\/\*[\s\S]*?(?:\*\/|$)/,
		lookbehind: true,
		greedy: true
	}, {
		pattern: /(^|[^\\:])\/\/.*/,
		lookbehind: true,
		greedy: true
	}],
	"string": {
		pattern: /(["'])(?:\\(?:\r\n|[\s\S])|(?!\1)[^\\\r\n])*\1/,
		greedy: true
	},
	"class-name": {
		pattern: /(\b(?:class|extends|implements|instanceof|interface|new|trait)\s+|\bcatch\s+\()[\w.\\]+/i,
		lookbehind: true,
		inside: { "punctuation": /[.\\]/ }
	},
	"keyword": /\b(?:break|catch|continue|do|else|finally|for|function|if|in|instanceof|new|null|return|throw|try|while)\b/,
	"boolean": /\b(?:false|true)\b/,
	"function": /\b\w+(?=\()/,
	"number": /\b0x[\da-f]+\b|(?:\b\d+(?:\.\d*)?|\B\.\d+)(?:e[+-]?\d+)?/i,
	"operator": /[<>]=?|[!=]=?=?|--?|\+\+?|&&?|\|\|?|[?*/~^%]/,
	"punctuation": /[{}[\];(),.:]/
};
//#endregion
//#region node_modules/prismjs/components/prism-javascript.js
Prism.languages.javascript = Prism.languages.extend("clike", {
	"class-name": [Prism.languages.clike["class-name"], {
		pattern: /(^|[^$\w\xA0-\uFFFF])(?!\s)[_$A-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*(?=\.(?:constructor|prototype))/,
		lookbehind: true
	}],
	"keyword": [{
		pattern: /((?:^|\})\s*)catch\b/,
		lookbehind: true
	}, {
		pattern: /(^|[^.]|\.\.\.\s*)\b(?:as|assert(?=\s*\{)|async(?=\s*(?:function\b|\(|[$\w\xA0-\uFFFF]|$))|await|break|case|class|const|continue|debugger|default|delete|do|else|enum|export|extends|finally(?=\s*(?:\{|$))|for|from(?=\s*(?:['"]|$))|function|(?:get|set)(?=\s*(?:[#\[$\w\xA0-\uFFFF]|$))|if|implements|import|in|instanceof|interface|let|new|null|of|package|private|protected|public|return|static|super|switch|this|throw|try|typeof|undefined|var|void|while|with|yield)\b/,
		lookbehind: true
	}],
	"function": /#?(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*(?=\s*(?:\.\s*(?:apply|bind|call)\s*)?\()/,
	"number": {
		pattern: RegExp(/(^|[^\w$])/.source + "(?:" + (/NaN|Infinity/.source + "|" + /0[bB][01]+(?:_[01]+)*n?/.source + "|" + /0[oO][0-7]+(?:_[0-7]+)*n?/.source + "|" + /0[xX][\dA-Fa-f]+(?:_[\dA-Fa-f]+)*n?/.source + "|" + /\d+(?:_\d+)*n/.source + "|" + /(?:\d+(?:_\d+)*(?:\.(?:\d+(?:_\d+)*)?)?|\.\d+(?:_\d+)*)(?:[Ee][+-]?\d+(?:_\d+)*)?/.source) + ")" + /(?![\w$])/.source),
		lookbehind: true
	},
	"operator": /--|\+\+|\*\*=?|=>|&&=?|\|\|=?|[!=]==|<<=?|>>>?=?|[-+*/%&|^!=<>]=?|\.{3}|\?\?=?|\?\.?|[~:]/
});
Prism.languages.javascript["class-name"][0].pattern = /(\b(?:class|extends|implements|instanceof|interface|new)\s+)[\w.\\]+/;
Prism.languages.insertBefore("javascript", "keyword", {
	"regex": {
		pattern: RegExp(/((?:^|[^$\w\xA0-\uFFFF."'\])\s]|\b(?:return|yield))\s*)/.source + /\//.source + "(?:" + /(?:\[(?:[^\]\\\r\n]|\\.)*\]|\\.|[^/\\\[\r\n])+\/[dgimyus]{0,7}/.source + "|" + /(?:\[(?:[^[\]\\\r\n]|\\.|\[(?:[^[\]\\\r\n]|\\.|\[(?:[^[\]\\\r\n]|\\.)*\])*\])*\]|\\.|[^/\\\[\r\n])+\/[dgimyus]{0,7}v[dgimyus]{0,7}/.source + ")" + /(?=(?:\s|\/\*(?:[^*]|\*(?!\/))*\*\/)*(?:$|[\r\n,.;:})\]]|\/\/))/.source),
		lookbehind: true,
		greedy: true,
		inside: {
			"regex-source": {
				pattern: /^(\/)[\s\S]+(?=\/[a-z]*$)/,
				lookbehind: true,
				alias: "language-regex",
				inside: Prism.languages.regex
			},
			"regex-delimiter": /^\/|\/$/,
			"regex-flags": /^[a-z]+$/
		}
	},
	"function-variable": {
		pattern: /#?(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*(?=\s*[=:]\s*(?:async\s*)?(?:\bfunction\b|(?:\((?:[^()]|\([^()]*\))*\)|(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*)\s*=>))/,
		alias: "function"
	},
	"parameter": [
		{
			pattern: /(function(?:\s+(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*)?\s*\(\s*)(?!\s)(?:[^()\s]|\s+(?![\s)])|\([^()]*\))+(?=\s*\))/,
			lookbehind: true,
			inside: Prism.languages.javascript
		},
		{
			pattern: /(^|[^$\w\xA0-\uFFFF])(?!\s)[_$a-z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*(?=\s*=>)/i,
			lookbehind: true,
			inside: Prism.languages.javascript
		},
		{
			pattern: /(\(\s*)(?!\s)(?:[^()\s]|\s+(?![\s)])|\([^()]*\))+(?=\s*\)\s*=>)/,
			lookbehind: true,
			inside: Prism.languages.javascript
		},
		{
			pattern: /((?:\b|\s|^)(?!(?:as|async|await|break|case|catch|class|const|continue|debugger|default|delete|do|else|enum|export|extends|finally|for|from|function|get|if|implements|import|in|instanceof|interface|let|new|null|of|package|private|protected|public|return|set|static|super|switch|this|throw|try|typeof|undefined|var|void|while|with|yield)(?![$\w\xA0-\uFFFF]))(?:(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*\s*)\(\s*|\]\s*\(\s*)(?!\s)(?:[^()\s]|\s+(?![\s)])|\([^()]*\))+(?=\s*\)\s*\{)/,
			lookbehind: true,
			inside: Prism.languages.javascript
		}
	],
	"constant": /\b[A-Z](?:[A-Z_]|\dx?)*\b/
});
Prism.languages.insertBefore("javascript", "string", {
	"hashbang": {
		pattern: /^#!.*/,
		greedy: true,
		alias: "comment"
	},
	"template-string": {
		pattern: /`(?:\\[\s\S]|\$\{(?:[^{}]|\{(?:[^{}]|\{[^}]*\})*\})+\}|(?!\$\{)[^\\`])*`/,
		greedy: true,
		inside: {
			"template-punctuation": {
				pattern: /^`|`$/,
				alias: "string"
			},
			"interpolation": {
				pattern: /((?:^|[^\\])(?:\\{2})*)\$\{(?:[^{}]|\{(?:[^{}]|\{[^}]*\})*\})+\}/,
				lookbehind: true,
				inside: {
					"interpolation-punctuation": {
						pattern: /^\$\{|\}$/,
						alias: "punctuation"
					},
					rest: Prism.languages.javascript
				}
			},
			"string": /[\s\S]+/
		}
	},
	"string-property": {
		pattern: /((?:^|[,{])[ \t]*)(["'])(?:\\(?:\r\n|[\s\S])|(?!\2)[^\\\r\n])*\2(?=\s*:)/m,
		lookbehind: true,
		greedy: true,
		alias: "property"
	}
});
Prism.languages.insertBefore("javascript", "operator", { "literal-property": {
	pattern: /((?:^|[,{])[ \t]*)(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*(?=\s*:)/m,
	lookbehind: true,
	alias: "property"
} });
if (Prism.languages.markup) {
	Prism.languages.markup.tag.addInlined("script", "javascript");
	Prism.languages.markup.tag.addAttribute(/on(?:abort|blur|change|click|composition(?:end|start|update)|dblclick|error|focus(?:in|out)?|key(?:down|up)|load|mouse(?:down|enter|leave|move|out|over|up)|reset|resize|scroll|select|slotchange|submit|unload|wheel)/.source, "javascript");
}
Prism.languages.js = Prism.languages.javascript;
//#endregion
//#region node_modules/prismjs/components/prism-markup.js
Prism.languages.markup = {
	"comment": {
		pattern: /<!--(?:(?!<!--)[\s\S])*?-->/,
		greedy: true
	},
	"prolog": {
		pattern: /<\?[\s\S]+?\?>/,
		greedy: true
	},
	"doctype": {
		pattern: /<!DOCTYPE(?:[^>"'[\]]|"[^"]*"|'[^']*')+(?:\[(?:[^<"'\]]|"[^"]*"|'[^']*'|<(?!!--)|<!--(?:[^-]|-(?!->))*-->)*\]\s*)?>/i,
		greedy: true,
		inside: {
			"internal-subset": {
				pattern: /(^[^\[]*\[)[\s\S]+(?=\]>$)/,
				lookbehind: true,
				greedy: true,
				inside: null
			},
			"string": {
				pattern: /"[^"]*"|'[^']*'/,
				greedy: true
			},
			"punctuation": /^<!|>$|[[\]]/,
			"doctype-tag": /^DOCTYPE/i,
			"name": /[^\s<>'"]+/
		}
	},
	"cdata": {
		pattern: /<!\[CDATA\[[\s\S]*?\]\]>/i,
		greedy: true
	},
	"tag": {
		pattern: /<\/?(?!\d)[^\s>\/=$<%]+(?:\s(?:\s*[^\s>\/=]+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s'">=]+(?=[\s>]))|(?=[\s/>])))+)?\s*\/?>/,
		greedy: true,
		inside: {
			"tag": {
				pattern: /^<\/?[^\s>\/]+/,
				inside: {
					"punctuation": /^<\/?/,
					"namespace": /^[^\s>\/:]+:/
				}
			},
			"special-attr": [],
			"attr-value": {
				pattern: /=\s*(?:"[^"]*"|'[^']*'|[^\s'">=]+)/,
				inside: { "punctuation": [{
					pattern: /^=/,
					alias: "attr-equals"
				}, {
					pattern: /^(\s*)["']|["']$/,
					lookbehind: true
				}] }
			},
			"punctuation": /\/?>/,
			"attr-name": {
				pattern: /[^\s>\/]+/,
				inside: { "namespace": /^[^\s>\/:]+:/ }
			}
		}
	},
	"entity": [{
		pattern: /&[\da-z]{1,8};/i,
		alias: "named-entity"
	}, /&#x?[\da-f]{1,8};/i]
};
Prism.languages.markup["tag"].inside["attr-value"].inside["entity"] = Prism.languages.markup["entity"];
Prism.languages.markup["doctype"].inside["internal-subset"].inside = Prism.languages.markup;
Prism.hooks.add("wrap", function(env) {
	if (env.type === "entity") env.attributes["title"] = env.content.replace(/&amp;/, "&");
});
Object.defineProperty(Prism.languages.markup.tag, "addInlined", { 
/**
* Adds an inlined language to markup.
*
* An example of an inlined language is CSS with `<style>` tags.
*
* @param {string} tagName The name of the tag that contains the inlined language. This name will be treated as
* case insensitive.
* @param {string} lang The language key.
* @example
* addInlined('style', 'css');
*/
value: function addInlined(tagName, lang) {
	var includedCdataInside = {};
	includedCdataInside["language-" + lang] = {
		pattern: /(^<!\[CDATA\[)[\s\S]+?(?=\]\]>$)/i,
		lookbehind: true,
		inside: Prism.languages[lang]
	};
	includedCdataInside["cdata"] = /^<!\[CDATA\[|\]\]>$/i;
	var inside = { "included-cdata": {
		pattern: /<!\[CDATA\[[\s\S]*?\]\]>/i,
		inside: includedCdataInside
	} };
	inside["language-" + lang] = {
		pattern: /[\s\S]+/,
		inside: Prism.languages[lang]
	};
	var def = {};
	def[tagName] = {
		pattern: RegExp(/(<__[^>]*>)(?:<!\[CDATA\[(?:[^\]]|\](?!\]>))*\]\]>|(?!<!\[CDATA\[)[\s\S])*?(?=<\/__>)/.source.replace(/__/g, function() {
			return tagName;
		}), "i"),
		lookbehind: true,
		greedy: true,
		inside
	};
	Prism.languages.insertBefore("markup", "cdata", def);
} });
Object.defineProperty(Prism.languages.markup.tag, "addAttribute", { 
/**
* Adds an pattern to highlight languages embedded in HTML attributes.
*
* An example of an inlined language is CSS with `style` attributes.
*
* @param {string} attrName The name of the tag that contains the inlined language. This name will be treated as
* case insensitive.
* @param {string} lang The language key.
* @example
* addAttribute('style', 'css');
*/
value: function(attrName, lang) {
	Prism.languages.markup.tag.inside["special-attr"].push({
		pattern: RegExp(/(^|["'\s])/.source + "(?:" + attrName + ")" + /\s*=\s*(?:"[^"]*"|'[^']*'|[^\s'">=]+(?=[\s>]))/.source, "i"),
		lookbehind: true,
		inside: {
			"attr-name": /^[^\s=]+/,
			"attr-value": {
				pattern: /=[\s\S]+/,
				inside: {
					"value": {
						pattern: /(^=\s*(["']|(?!["'])))\S[\s\S]*(?=\2$)/,
						lookbehind: true,
						alias: [lang, "language-" + lang],
						inside: Prism.languages[lang]
					},
					"punctuation": [{
						pattern: /^=/,
						alias: "attr-equals"
					}, /"|'/]
				}
			}
		}
	});
} });
Prism.languages.html = Prism.languages.markup;
Prism.languages.mathml = Prism.languages.markup;
Prism.languages.svg = Prism.languages.markup;
Prism.languages.xml = Prism.languages.extend("markup", {});
Prism.languages.ssml = Prism.languages.xml;
Prism.languages.atom = Prism.languages.xml;
Prism.languages.rss = Prism.languages.xml;
//#endregion
//#region node_modules/prismjs/components/prism-markdown.js
(function(Prism) {
	var inner = /(?:\\.|[^\\\n\r]|(?:\n|\r\n?)(?![\r\n]))/.source;
	/**
	* This function is intended for the creation of the bold or italic pattern.
	*
	* This also adds a lookbehind group to the given pattern to ensure that the pattern is not backslash-escaped.
	*
	* _Note:_ Keep in mind that this adds a capturing group.
	*
	* @param {string} pattern
	* @returns {RegExp}
	*/
	function createInline(pattern) {
		pattern = pattern.replace(/<inner>/g, function() {
			return inner;
		});
		return RegExp(/((?:^|[^\\])(?:\\{2})*)/.source + "(?:" + pattern + ")");
	}
	var tableCell = /(?:\\.|``(?:[^`\r\n]|`(?!`))+``|`[^`\r\n]+`|[^\\|\r\n`])+/.source;
	var tableRow = /\|?__(?:\|__)+\|?(?:(?:\n|\r\n?)|(?![\s\S]))/.source.replace(/__/g, function() {
		return tableCell;
	});
	var tableLine = /\|?[ \t]*:?-{3,}:?[ \t]*(?:\|[ \t]*:?-{3,}:?[ \t]*)+\|?(?:\n|\r\n?)/.source;
	Prism.languages.markdown = Prism.languages.extend("markup", {});
	Prism.languages.insertBefore("markdown", "prolog", {
		"front-matter-block": {
			pattern: /(^(?:\s*[\r\n])?)---(?!.)[\s\S]*?[\r\n]---(?!.)/,
			lookbehind: true,
			greedy: true,
			inside: {
				"punctuation": /^---|---$/,
				"front-matter": {
					pattern: /\S+(?:\s+\S+)*/,
					alias: ["yaml", "language-yaml"],
					inside: Prism.languages.yaml
				}
			}
		},
		"blockquote": {
			pattern: /^>(?:[\t ]*>)*/m,
			alias: "punctuation"
		},
		"table": {
			pattern: RegExp("^" + tableRow + tableLine + "(?:" + tableRow + ")*", "m"),
			inside: {
				"table-data-rows": {
					pattern: RegExp("^(" + tableRow + tableLine + ")(?:" + tableRow + ")*$"),
					lookbehind: true,
					inside: {
						"table-data": {
							pattern: RegExp(tableCell),
							inside: Prism.languages.markdown
						},
						"punctuation": /\|/
					}
				},
				"table-line": {
					pattern: RegExp("^(" + tableRow + ")" + tableLine + "$"),
					lookbehind: true,
					inside: { "punctuation": /\||:?-{3,}:?/ }
				},
				"table-header-row": {
					pattern: RegExp("^" + tableRow + "$"),
					inside: {
						"table-header": {
							pattern: RegExp(tableCell),
							alias: "important",
							inside: Prism.languages.markdown
						},
						"punctuation": /\|/
					}
				}
			}
		},
		"code": [{
			pattern: /((?:^|\n)[ \t]*\n|(?:^|\r\n?)[ \t]*\r\n?)(?: {4}|\t).+(?:(?:\n|\r\n?)(?: {4}|\t).+)*/,
			lookbehind: true,
			alias: "keyword"
		}, {
			pattern: /^```[\s\S]*?^```$/m,
			greedy: true,
			inside: {
				"code-block": {
					pattern: /^(```.*(?:\n|\r\n?))[\s\S]+?(?=(?:\n|\r\n?)^```$)/m,
					lookbehind: true
				},
				"code-language": {
					pattern: /^(```).+/,
					lookbehind: true
				},
				"punctuation": /```/
			}
		}],
		"title": [{
			pattern: /\S.*(?:\n|\r\n?)(?:==+|--+)(?=[ \t]*$)/m,
			alias: "important",
			inside: { punctuation: /==+$|--+$/ }
		}, {
			pattern: /(^\s*)#.+/m,
			lookbehind: true,
			alias: "important",
			inside: { punctuation: /^#+|#+$/ }
		}],
		"hr": {
			pattern: /(^\s*)([*-])(?:[\t ]*\2){2,}(?=\s*$)/m,
			lookbehind: true,
			alias: "punctuation"
		},
		"list": {
			pattern: /(^\s*)(?:[*+-]|\d+\.)(?=[\t ].)/m,
			lookbehind: true,
			alias: "punctuation"
		},
		"url-reference": {
			pattern: /!?\[[^\]]+\]:[\t ]+(?:\S+|<(?:\\.|[^>\\])+>)(?:[\t ]+(?:"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\((?:\\.|[^)\\])*\)))?/,
			inside: {
				"variable": {
					pattern: /^(!?\[)[^\]]+/,
					lookbehind: true
				},
				"string": /(?:"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\((?:\\.|[^)\\])*\))$/,
				"punctuation": /^[\[\]!:]|[<>]/
			},
			alias: "url"
		},
		"bold": {
			pattern: createInline(/\b__(?:(?!_)<inner>|_(?:(?!_)<inner>)+_)+__\b|\*\*(?:(?!\*)<inner>|\*(?:(?!\*)<inner>)+\*)+\*\*/.source),
			lookbehind: true,
			greedy: true,
			inside: {
				"content": {
					pattern: /(^..)[\s\S]+(?=..$)/,
					lookbehind: true,
					inside: {}
				},
				"punctuation": /\*\*|__/
			}
		},
		"italic": {
			pattern: createInline(/\b_(?:(?!_)<inner>|__(?:(?!_)<inner>)+__)+_\b|\*(?:(?!\*)<inner>|\*\*(?:(?!\*)<inner>)+\*\*)+\*/.source),
			lookbehind: true,
			greedy: true,
			inside: {
				"content": {
					pattern: /(^.)[\s\S]+(?=.$)/,
					lookbehind: true,
					inside: {}
				},
				"punctuation": /[*_]/
			}
		},
		"strike": {
			pattern: createInline(/(~~?)(?:(?!~)<inner>)+\2/.source),
			lookbehind: true,
			greedy: true,
			inside: {
				"content": {
					pattern: /(^~~?)[\s\S]+(?=\1$)/,
					lookbehind: true,
					inside: {}
				},
				"punctuation": /~~?/
			}
		},
		"code-snippet": {
			pattern: /(^|[^\\`])(?:``[^`\r\n]+(?:`[^`\r\n]+)*``(?!`)|`[^`\r\n]+`(?!`))/,
			lookbehind: true,
			greedy: true,
			alias: ["code", "keyword"]
		},
		"url": {
			pattern: createInline(/!?\[(?:(?!\])<inner>)+\](?:\([^\s)]+(?:[\t ]+"(?:\\.|[^"\\])*")?\)|[ \t]?\[(?:(?!\])<inner>)+\])/.source),
			lookbehind: true,
			greedy: true,
			inside: {
				"operator": /^!/,
				"content": {
					pattern: /(^\[)[^\]]+(?=\])/,
					lookbehind: true,
					inside: {}
				},
				"variable": {
					pattern: /(^\][ \t]?\[)[^\]]+(?=\]$)/,
					lookbehind: true
				},
				"url": {
					pattern: /(^\]\()[^\s)]+/,
					lookbehind: true
				},
				"string": {
					pattern: /(^[ \t]+)"(?:\\.|[^"\\])*"(?=\)$)/,
					lookbehind: true
				}
			}
		}
	});
	[
		"url",
		"bold",
		"italic",
		"strike"
	].forEach(function(token) {
		[
			"url",
			"bold",
			"italic",
			"strike",
			"code-snippet"
		].forEach(function(inside) {
			if (token !== inside) Prism.languages.markdown[token].inside.content.inside[inside] = Prism.languages.markdown[inside];
		});
	});
	Prism.hooks.add("after-tokenize", function(env) {
		if (env.language !== "markdown" && env.language !== "md") return;
		function walkTokens(tokens) {
			if (!tokens || typeof tokens === "string") return;
			for (var i = 0, l = tokens.length; i < l; i++) {
				var token = tokens[i];
				if (token.type !== "code") {
					walkTokens(token.content);
					continue;
				}
				var codeLang = token.content[1];
				var codeBlock = token.content[3];
				if (codeLang && codeBlock && codeLang.type === "code-language" && codeBlock.type === "code-block" && typeof codeLang.content === "string") {
					var lang = codeLang.content.replace(/\b#/g, "sharp").replace(/\b\+\+/g, "pp");
					lang = (/[a-z][\w-]*/i.exec(lang) || [""])[0].toLowerCase();
					var alias = "language-" + lang;
					if (!codeBlock.alias) codeBlock.alias = [alias];
					else if (typeof codeBlock.alias === "string") codeBlock.alias = [codeBlock.alias, alias];
					else codeBlock.alias.push(alias);
				}
			}
		}
		walkTokens(env.tokens);
	});
	Prism.hooks.add("wrap", function(env) {
		if (env.type !== "code-block") return;
		var codeLang = "";
		for (var i = 0, l = env.classes.length; i < l; i++) {
			var cls = env.classes[i];
			var match = /language-(.+)/.exec(cls);
			if (match) {
				codeLang = match[1];
				break;
			}
		}
		var grammar = Prism.languages[codeLang];
		if (!grammar) {
			if (codeLang && codeLang !== "none" && Prism.plugins.autoloader) {
				var id = "md-" + (/* @__PURE__ */ new Date()).valueOf() + "-" + Math.floor(Math.random() * 0x2386f26fc10000);
				env.attributes["id"] = id;
				Prism.plugins.autoloader.loadLanguages(codeLang, function() {
					var ele = document.getElementById(id);
					if (ele) ele.innerHTML = Prism.highlight(ele.textContent, Prism.languages[codeLang], codeLang);
				});
			}
		} else env.content = Prism.highlight(textContent(env.content), grammar, codeLang);
	});
	var tagPattern = RegExp(Prism.languages.markup.tag.pattern.source, "gi");
	/**
	* A list of known entity names.
	*
	* This will always be incomplete to save space. The current list is the one used by lowdash's unescape function.
	*
	* @see {@link https://github.com/lodash/lodash/blob/2da024c3b4f9947a48517639de7560457cd4ec6c/unescape.js#L2}
	*/
	var KNOWN_ENTITY_NAMES = {
		"amp": "&",
		"lt": "<",
		"gt": ">",
		"quot": "\""
	};
	var fromCodePoint = String.fromCodePoint || String.fromCharCode;
	/**
	* Returns the text content of a given HTML source code string.
	*
	* @param {string} html
	* @returns {string}
	*/
	function textContent(html) {
		var text = html.replace(tagPattern, "");
		text = text.replace(/&(\w{1,8}|#x?[\da-f]{1,8});/gi, function(m, code) {
			code = code.toLowerCase();
			if (code[0] === "#") {
				var value;
				if (code[1] === "x") value = parseInt(code.slice(2), 16);
				else value = Number(code.slice(1));
				return fromCodePoint(value);
			} else {
				var known = KNOWN_ENTITY_NAMES[code];
				if (known) return known;
				return m;
			}
		});
		return text;
	}
	Prism.languages.md = Prism.languages.markdown;
})(Prism);
//#endregion
//#region node_modules/prismjs/components/prism-c.js
Prism.languages.c = Prism.languages.extend("clike", {
	"comment": {
		pattern: /\/\/(?:[^\r\n\\]|\\(?:\r\n?|\n|(?![\r\n])))*|\/\*[\s\S]*?(?:\*\/|$)/,
		greedy: true
	},
	"string": {
		pattern: /"(?:\\(?:\r\n|[\s\S])|[^"\\\r\n])*"/,
		greedy: true
	},
	"class-name": {
		pattern: /(\b(?:enum|struct)\s+(?:__attribute__\s*\(\([\s\S]*?\)\)\s*)?)\w+|\b[a-z]\w*_t\b/,
		lookbehind: true
	},
	"keyword": /\b(?:_Alignas|_Alignof|_Atomic|_Bool|_Complex|_Generic|_Imaginary|_Noreturn|_Static_assert|_Thread_local|__attribute__|asm|auto|break|case|char|const|continue|default|do|double|else|enum|extern|float|for|goto|if|inline|int|long|register|return|short|signed|sizeof|static|struct|switch|typedef|typeof|union|unsigned|void|volatile|while)\b/,
	"function": /\b[a-z_]\w*(?=\s*\()/i,
	"number": /(?:\b0x(?:[\da-f]+(?:\.[\da-f]*)?|\.[\da-f]+)(?:p[+-]?\d+)?|(?:\b\d+(?:\.\d*)?|\B\.\d+)(?:e[+-]?\d+)?)[ful]{0,4}/i,
	"operator": />>=?|<<=?|->|([-+&|:])\1|[?:~]|[-+*/%&|^!=<>]=?/
});
Prism.languages.insertBefore("c", "string", { "char": {
	pattern: /'(?:\\(?:\r\n|[\s\S])|[^'\\\r\n]){0,32}'/,
	greedy: true
} });
Prism.languages.insertBefore("c", "string", { "macro": {
	pattern: /(^[\t ]*)#\s*[a-z](?:[^\r\n\\/]|\/(?!\*)|\/\*(?:[^*]|\*(?!\/))*\*\/|\\(?:\r\n|[\s\S]))*/im,
	lookbehind: true,
	greedy: true,
	alias: "property",
	inside: {
		"string": [{
			pattern: /^(#\s*include\s*)<[^>]+>/,
			lookbehind: true
		}, Prism.languages.c["string"]],
		"char": Prism.languages.c["char"],
		"comment": Prism.languages.c["comment"],
		"macro-name": [{
			pattern: /(^#\s*define\s+)\w+\b(?!\()/i,
			lookbehind: true
		}, {
			pattern: /(^#\s*define\s+)\w+\b(?=\()/i,
			lookbehind: true,
			alias: "function"
		}],
		"directive": {
			pattern: /^(#\s*)[a-z]+/,
			lookbehind: true,
			alias: "keyword"
		},
		"directive-hash": /^#/,
		"punctuation": /##|\\(?=[\r\n])/,
		"expression": {
			pattern: /\S[\s\S]*/,
			inside: Prism.languages.c
		}
	}
} });
Prism.languages.insertBefore("c", "function", { "constant": /\b(?:EOF|NULL|SEEK_CUR|SEEK_END|SEEK_SET|__DATE__|__FILE__|__LINE__|__TIMESTAMP__|__TIME__|__func__|stderr|stdin|stdout)\b/ });
delete Prism.languages.c["boolean"];
//#endregion
//#region node_modules/prismjs/components/prism-css.js
(function(Prism) {
	var string = /(?:"(?:\\(?:\r\n|[\s\S])|[^"\\\r\n])*"|'(?:\\(?:\r\n|[\s\S])|[^'\\\r\n])*')/;
	Prism.languages.css = {
		"comment": /\/\*[\s\S]*?\*\//,
		"atrule": {
			pattern: RegExp("@[\\w-](?:" + /[^;{\s"']|\s+(?!\s)/.source + "|" + string.source + ")*?" + /(?:;|(?=\s*\{))/.source),
			inside: {
				"rule": /^@[\w-]+/,
				"selector-function-argument": {
					pattern: /(\bselector\s*\(\s*(?![\s)]))(?:[^()\s]|\s+(?![\s)])|\((?:[^()]|\([^()]*\))*\))+(?=\s*\))/,
					lookbehind: true,
					alias: "selector"
				},
				"keyword": {
					pattern: /(^|[^\w-])(?:and|not|only|or)(?![\w-])/,
					lookbehind: true
				}
			}
		},
		"url": {
			pattern: RegExp("\\burl\\((?:" + string.source + "|" + /(?:[^\\\r\n()"']|\\[\s\S])*/.source + ")\\)", "i"),
			greedy: true,
			inside: {
				"function": /^url/i,
				"punctuation": /^\(|\)$/,
				"string": {
					pattern: RegExp("^" + string.source + "$"),
					alias: "url"
				}
			}
		},
		"selector": {
			pattern: RegExp("(^|[{}\\s])[^{}\\s](?:[^{};\"'\\s]|\\s+(?![\\s{])|" + string.source + ")*(?=\\s*\\{)"),
			lookbehind: true
		},
		"string": {
			pattern: string,
			greedy: true
		},
		"property": {
			pattern: /(^|[^-\w\xA0-\uFFFF])(?!\s)[-_a-z\xA0-\uFFFF](?:(?!\s)[-\w\xA0-\uFFFF])*(?=\s*:)/i,
			lookbehind: true
		},
		"important": /!important\b/i,
		"function": {
			pattern: /(^|[^-a-z0-9])[-a-z0-9]+(?=\()/i,
			lookbehind: true
		},
		"punctuation": /[(){};:,]/
	};
	Prism.languages.css["atrule"].inside.rest = Prism.languages.css;
	var markup = Prism.languages.markup;
	if (markup) {
		markup.tag.addInlined("style", "css");
		markup.tag.addAttribute("style", "css");
	}
})(Prism);
//#endregion
//#region node_modules/prismjs/components/prism-objectivec.js
Prism.languages.objectivec = Prism.languages.extend("c", {
	"string": {
		pattern: /@?"(?:\\(?:\r\n|[\s\S])|[^"\\\r\n])*"/,
		greedy: true
	},
	"keyword": /\b(?:asm|auto|break|case|char|const|continue|default|do|double|else|enum|extern|float|for|goto|if|in|inline|int|long|register|return|self|short|signed|sizeof|static|struct|super|switch|typedef|typeof|union|unsigned|void|volatile|while)\b|(?:@interface|@end|@implementation|@protocol|@class|@public|@protected|@private|@property|@try|@catch|@finally|@throw|@synthesize|@dynamic|@selector)\b/,
	"operator": /-[->]?|\+\+?|!=?|<<?=?|>>?=?|==?|&&?|\|\|?|[~^%?*\/@]/
});
delete Prism.languages.objectivec["class-name"];
Prism.languages.objc = Prism.languages.objectivec;
//#endregion
//#region node_modules/prismjs/components/prism-sql.js
Prism.languages.sql = {
	"comment": {
		pattern: /(^|[^\\])(?:\/\*[\s\S]*?\*\/|(?:--|\/\/|#).*)/,
		lookbehind: true
	},
	"variable": [{
		pattern: /@(["'`])(?:\\[\s\S]|(?!\1)[^\\])+\1/,
		greedy: true
	}, /@[\w.$]+/],
	"string": {
		pattern: /(^|[^@\\])("|')(?:\\[\s\S]|(?!\2)[^\\]|\2\2)*\2/,
		greedy: true,
		lookbehind: true
	},
	"identifier": {
		pattern: /(^|[^@\\])`(?:\\[\s\S]|[^`\\]|``)*`/,
		greedy: true,
		lookbehind: true,
		inside: { "punctuation": /^`|`$/ }
	},
	"function": /\b(?:AVG|COUNT|FIRST|FORMAT|LAST|LCASE|LEN|MAX|MID|MIN|MOD|NOW|ROUND|SUM|UCASE)(?=\s*\()/i,
	"keyword": /\b(?:ACTION|ADD|AFTER|ALGORITHM|ALL|ALTER|ANALYZE|ANY|APPLY|AS|ASC|AUTHORIZATION|AUTO_INCREMENT|BACKUP|BDB|BEGIN|BERKELEYDB|BIGINT|BINARY|BIT|BLOB|BOOL|BOOLEAN|BREAK|BROWSE|BTREE|BULK|BY|CALL|CASCADED?|CASE|CHAIN|CHAR(?:ACTER|SET)?|CHECK(?:POINT)?|CLOSE|CLUSTERED|COALESCE|COLLATE|COLUMNS?|COMMENT|COMMIT(?:TED)?|COMPUTE|CONNECT|CONSISTENT|CONSTRAINT|CONTAINS(?:TABLE)?|CONTINUE|CONVERT|CREATE|CROSS|CURRENT(?:_DATE|_TIME|_TIMESTAMP|_USER)?|CURSOR|CYCLE|DATA(?:BASES?)?|DATE(?:TIME)?|DAY|DBCC|DEALLOCATE|DEC|DECIMAL|DECLARE|DEFAULT|DEFINER|DELAYED|DELETE|DELIMITERS?|DENY|DESC|DESCRIBE|DETERMINISTIC|DISABLE|DISCARD|DISK|DISTINCT|DISTINCTROW|DISTRIBUTED|DO|DOUBLE|DROP|DUMMY|DUMP(?:FILE)?|DUPLICATE|ELSE(?:IF)?|ENABLE|ENCLOSED|END|ENGINE|ENUM|ERRLVL|ERRORS|ESCAPED?|EXCEPT|EXEC(?:UTE)?|EXISTS|EXIT|EXPLAIN|EXTENDED|FETCH|FIELDS|FILE|FILLFACTOR|FIRST|FIXED|FLOAT|FOLLOWING|FOR(?: EACH ROW)?|FORCE|FOREIGN|FREETEXT(?:TABLE)?|FROM|FULL|FUNCTION|GEOMETRY(?:COLLECTION)?|GLOBAL|GOTO|GRANT|GROUP|HANDLER|HASH|HAVING|HOLDLOCK|HOUR|IDENTITY(?:COL|_INSERT)?|IF|IGNORE|IMPORT|INDEX|INFILE|INNER|INNODB|INOUT|INSERT|INT|INTEGER|INTERSECT|INTERVAL|INTO|INVOKER|ISOLATION|ITERATE|JOIN|KEYS?|KILL|LANGUAGE|LAST|LEAVE|LEFT|LEVEL|LIMIT|LINENO|LINES|LINESTRING|LOAD|LOCAL|LOCK|LONG(?:BLOB|TEXT)|LOOP|MATCH(?:ED)?|MEDIUM(?:BLOB|INT|TEXT)|MERGE|MIDDLEINT|MINUTE|MODE|MODIFIES|MODIFY|MONTH|MULTI(?:LINESTRING|POINT|POLYGON)|NATIONAL|NATURAL|NCHAR|NEXT|NO|NONCLUSTERED|NULLIF|NUMERIC|OFF?|OFFSETS?|ON|OPEN(?:DATASOURCE|QUERY|ROWSET)?|OPTIMIZE|OPTION(?:ALLY)?|ORDER|OUT(?:ER|FILE)?|OVER|PARTIAL|PARTITION|PERCENT|PIVOT|PLAN|POINT|POLYGON|PRECEDING|PRECISION|PREPARE|PREV|PRIMARY|PRINT|PRIVILEGES|PROC(?:EDURE)?|PUBLIC|PURGE|QUICK|RAISERROR|READS?|REAL|RECONFIGURE|REFERENCES|RELEASE|RENAME|REPEAT(?:ABLE)?|REPLACE|REPLICATION|REQUIRE|RESIGNAL|RESTORE|RESTRICT|RETURN(?:ING|S)?|REVOKE|RIGHT|ROLLBACK|ROUTINE|ROW(?:COUNT|GUIDCOL|S)?|RTREE|RULE|SAVE(?:POINT)?|SCHEMA|SECOND|SELECT|SERIAL(?:IZABLE)?|SESSION(?:_USER)?|SET(?:USER)?|SHARE|SHOW|SHUTDOWN|SIMPLE|SMALLINT|SNAPSHOT|SOME|SONAME|SQL|START(?:ING)?|STATISTICS|STATUS|STRIPED|SYSTEM_USER|TABLES?|TABLESPACE|TEMP(?:ORARY|TABLE)?|TERMINATED|TEXT(?:SIZE)?|THEN|TIME(?:STAMP)?|TINY(?:BLOB|INT|TEXT)|TOP?|TRAN(?:SACTIONS?)?|TRIGGER|TRUNCATE|TSEQUAL|TYPES?|UNBOUNDED|UNCOMMITTED|UNDEFINED|UNION|UNIQUE|UNLOCK|UNPIVOT|UNSIGNED|UPDATE(?:TEXT)?|USAGE|USE|USER|USING|VALUES?|VAR(?:BINARY|CHAR|CHARACTER|YING)|VIEW|WAITFOR|WARNINGS|WHEN|WHERE|WHILE|WITH(?: ROLLUP|IN)?|WORK|WRITE(?:TEXT)?|YEAR)\b/i,
	"boolean": /\b(?:FALSE|NULL|TRUE)\b/i,
	"number": /\b0x[\da-f]+\b|\b\d+(?:\.\d*)?|\B\.\d+\b/i,
	"operator": /[-+*\/=%^~]|&&?|\|\|?|!=?|<(?:=>?|<|>)?|>[>=]?|\b(?:AND|BETWEEN|DIV|ILIKE|IN|IS|LIKE|NOT|OR|REGEXP|RLIKE|SOUNDS LIKE|XOR)\b/i,
	"punctuation": /[;[\]()`,.]/
};
//#endregion
//#region node_modules/prismjs/components/prism-powershell.js
(function(Prism) {
	var powershell = Prism.languages.powershell = {
		"comment": [{
			pattern: /(^|[^`])<#[\s\S]*?#>/,
			lookbehind: true
		}, {
			pattern: /(^|[^`])#.*/,
			lookbehind: true
		}],
		"string": [{
			pattern: /"(?:`[\s\S]|[^`"])*"/,
			greedy: true,
			inside: null
		}, {
			pattern: /'(?:[^']|'')*'/,
			greedy: true
		}],
		"namespace": /\[[a-z](?:\[(?:\[[^\]]*\]|[^\[\]])*\]|[^\[\]])*\]/i,
		"boolean": /\$(?:false|true)\b/i,
		"variable": /\$\w+\b/,
		"function": [/\b(?:Add|Approve|Assert|Backup|Block|Checkpoint|Clear|Close|Compare|Complete|Compress|Confirm|Connect|Convert|ConvertFrom|ConvertTo|Copy|Debug|Deny|Disable|Disconnect|Dismount|Edit|Enable|Enter|Exit|Expand|Export|Find|ForEach|Format|Get|Grant|Group|Hide|Import|Initialize|Install|Invoke|Join|Limit|Lock|Measure|Merge|Move|New|Open|Optimize|Out|Ping|Pop|Protect|Publish|Push|Read|Receive|Redo|Register|Remove|Rename|Repair|Request|Reset|Resize|Resolve|Restart|Restore|Resume|Revoke|Save|Search|Select|Send|Set|Show|Skip|Sort|Split|Start|Step|Stop|Submit|Suspend|Switch|Sync|Tee|Test|Trace|Unblock|Undo|Uninstall|Unlock|Unprotect|Unpublish|Unregister|Update|Use|Wait|Watch|Where|Write)-[a-z]+\b/i, /\b(?:ac|cat|chdir|clc|cli|clp|clv|compare|copy|cp|cpi|cpp|cvpa|dbp|del|diff|dir|ebp|echo|epal|epcsv|epsn|erase|fc|fl|ft|fw|gal|gbp|gc|gci|gcs|gdr|gi|gl|gm|gp|gps|group|gsv|gu|gv|gwmi|iex|ii|ipal|ipcsv|ipsn|irm|iwmi|iwr|kill|lp|ls|measure|mi|mount|move|mp|mv|nal|ndr|ni|nv|ogv|popd|ps|pushd|pwd|rbp|rd|rdr|ren|ri|rm|rmdir|rni|rnp|rp|rv|rvpa|rwmi|sal|saps|sasv|sbp|sc|select|set|shcm|si|sl|sleep|sls|sort|sp|spps|spsv|start|sv|swmi|tee|trcm|type|write)\b/i],
		"keyword": /\b(?:Begin|Break|Catch|Class|Continue|Data|Define|Do|DynamicParam|Else|ElseIf|End|Exit|Filter|Finally|For|ForEach|From|Function|If|InlineScript|Parallel|Param|Process|Return|Sequence|Switch|Throw|Trap|Try|Until|Using|Var|While|Workflow)\b/i,
		"operator": {
			pattern: /(^|\W)(?:!|-(?:b?(?:and|x?or)|as|(?:Not)?(?:Contains|In|Like|Match)|eq|ge|gt|is(?:Not)?|Join|le|lt|ne|not|Replace|sh[lr])\b|-[-=]?|\+[+=]?|[*\/%]=?)/i,
			lookbehind: true
		},
		"punctuation": /[|{}[\];(),.]/
	};
	powershell.string[0].inside = {
		"function": {
			pattern: /(^|[^`])\$\((?:\$\([^\r\n()]*\)|(?!\$\()[^\r\n)])*\)/,
			lookbehind: true,
			inside: powershell
		},
		"boolean": powershell.boolean,
		"variable": powershell.variable
	};
})(Prism);
//#endregion
//#region node_modules/prismjs/components/prism-python.js
Prism.languages.python = {
	"comment": {
		pattern: /(^|[^\\])#.*/,
		lookbehind: true,
		greedy: true
	},
	"string-interpolation": {
		pattern: /(?:f|fr|rf)(?:("""|''')[\s\S]*?\1|("|')(?:\\.|(?!\2)[^\\\r\n])*\2)/i,
		greedy: true,
		inside: {
			"interpolation": {
				pattern: /((?:^|[^{])(?:\{\{)*)\{(?!\{)(?:[^{}]|\{(?!\{)(?:[^{}]|\{(?!\{)(?:[^{}])+\})+\})+\}/,
				lookbehind: true,
				inside: {
					"format-spec": {
						pattern: /(:)[^:(){}]+(?=\}$)/,
						lookbehind: true
					},
					"conversion-option": {
						pattern: /![sra](?=[:}]$)/,
						alias: "punctuation"
					},
					rest: null
				}
			},
			"string": /[\s\S]+/
		}
	},
	"triple-quoted-string": {
		pattern: /(?:[rub]|br|rb)?("""|''')[\s\S]*?\1/i,
		greedy: true,
		alias: "string"
	},
	"string": {
		pattern: /(?:[rub]|br|rb)?("|')(?:\\.|(?!\1)[^\\\r\n])*\1/i,
		greedy: true
	},
	"function": {
		pattern: /((?:^|\s)def[ \t]+)[a-zA-Z_]\w*(?=\s*\()/g,
		lookbehind: true
	},
	"class-name": {
		pattern: /(\bclass\s+)\w+/i,
		lookbehind: true
	},
	"decorator": {
		pattern: /(^[\t ]*)@\w+(?:\.\w+)*/m,
		lookbehind: true,
		alias: ["annotation", "punctuation"],
		inside: { "punctuation": /\./ }
	},
	"keyword": /\b(?:_(?=\s*:)|and|as|assert|async|await|break|case|class|continue|def|del|elif|else|except|exec|finally|for|from|global|if|import|in|is|lambda|match|nonlocal|not|or|pass|print|raise|return|try|while|with|yield)\b/,
	"builtin": /\b(?:__import__|abs|all|any|apply|ascii|basestring|bin|bool|buffer|bytearray|bytes|callable|chr|classmethod|cmp|coerce|compile|complex|delattr|dict|dir|divmod|enumerate|eval|execfile|file|filter|float|format|frozenset|getattr|globals|hasattr|hash|help|hex|id|input|int|intern|isinstance|issubclass|iter|len|list|locals|long|map|max|memoryview|min|next|object|oct|open|ord|pow|property|range|raw_input|reduce|reload|repr|reversed|round|set|setattr|slice|sorted|staticmethod|str|sum|super|tuple|type|unichr|unicode|vars|xrange|zip)\b/,
	"boolean": /\b(?:False|None|True)\b/,
	"number": /\b0(?:b(?:_?[01])+|o(?:_?[0-7])+|x(?:_?[a-f0-9])+)\b|(?:\b\d+(?:_\d+)*(?:\.(?:\d+(?:_\d+)*)?)?|\B\.\d+(?:_\d+)*)(?:e[+-]?\d+(?:_\d+)*)?j?(?!\w)/i,
	"operator": /[-+%=]=?|!=|:=|\*\*?=?|\/\/?=?|<[<=>]?|>[=>]?|[&|^~]/,
	"punctuation": /[{}[\];(),.:]/
};
Prism.languages.python["string-interpolation"].inside["interpolation"].inside.rest = Prism.languages.python;
Prism.languages.py = Prism.languages.python;
//#endregion
//#region node_modules/prismjs/components/prism-rust.js
(function(Prism) {
	var multilineComment = /\/\*(?:[^*/]|\*(?!\/)|\/(?!\*)|<self>)*\*\//.source;
	for (var i = 0; i < 2; i++) multilineComment = multilineComment.replace(/<self>/g, function() {
		return multilineComment;
	});
	multilineComment = multilineComment.replace(/<self>/g, function() {
		return /[^\s\S]/.source;
	});
	Prism.languages.rust = {
		"comment": [{
			pattern: RegExp(/(^|[^\\])/.source + multilineComment),
			lookbehind: true,
			greedy: true
		}, {
			pattern: /(^|[^\\:])\/\/.*/,
			lookbehind: true,
			greedy: true
		}],
		"string": {
			pattern: /b?"(?:\\[\s\S]|[^\\"])*"|b?r(#*)"(?:[^"]|"(?!\1))*"\1/,
			greedy: true
		},
		"char": {
			pattern: /b?'(?:\\(?:x[0-7][\da-fA-F]|u\{(?:[\da-fA-F]_*){1,6}\}|.)|[^\\\r\n\t'])'/,
			greedy: true
		},
		"attribute": {
			pattern: /#!?\[(?:[^\[\]"]|"(?:\\[\s\S]|[^\\"])*")*\]/,
			greedy: true,
			alias: "attr-name",
			inside: { "string": null }
		},
		"closure-params": {
			pattern: /([=(,:]\s*|\bmove\s*)\|[^|]*\||\|[^|]*\|(?=\s*(?:\{|->))/,
			lookbehind: true,
			greedy: true,
			inside: {
				"closure-punctuation": {
					pattern: /^\||\|$/,
					alias: "punctuation"
				},
				rest: null
			}
		},
		"lifetime-annotation": {
			pattern: /'\w+/,
			alias: "symbol"
		},
		"fragment-specifier": {
			pattern: /(\$\w+:)[a-z]+/,
			lookbehind: true,
			alias: "punctuation"
		},
		"variable": /\$\w+/,
		"function-definition": {
			pattern: /(\bfn\s+)\w+/,
			lookbehind: true,
			alias: "function"
		},
		"type-definition": {
			pattern: /(\b(?:enum|struct|trait|type|union)\s+)\w+/,
			lookbehind: true,
			alias: "class-name"
		},
		"module-declaration": [{
			pattern: /(\b(?:crate|mod)\s+)[a-z][a-z_\d]*/,
			lookbehind: true,
			alias: "namespace"
		}, {
			pattern: /(\b(?:crate|self|super)\s*)::\s*[a-z][a-z_\d]*\b(?:\s*::(?:\s*[a-z][a-z_\d]*\s*::)*)?/,
			lookbehind: true,
			alias: "namespace",
			inside: { "punctuation": /::/ }
		}],
		"keyword": [/\b(?:Self|abstract|as|async|await|become|box|break|const|continue|crate|do|dyn|else|enum|extern|final|fn|for|if|impl|in|let|loop|macro|match|mod|move|mut|override|priv|pub|ref|return|self|static|struct|super|trait|try|type|typeof|union|unsafe|unsized|use|virtual|where|while|yield)\b/, /\b(?:bool|char|f(?:32|64)|[ui](?:8|16|32|64|128|size)|str)\b/],
		"function": /\b[a-z_]\w*(?=\s*(?:::\s*<|\())/,
		"macro": {
			pattern: /\b\w+!/,
			alias: "property"
		},
		"constant": /\b[A-Z_][A-Z_\d]+\b/,
		"class-name": /\b[A-Z]\w*\b/,
		"namespace": {
			pattern: /(?:\b[a-z][a-z_\d]*\s*::\s*)*\b[a-z][a-z_\d]*\s*::(?!\s*<)/,
			inside: { "punctuation": /::/ }
		},
		"number": /\b(?:0x[\dA-Fa-f](?:_?[\dA-Fa-f])*|0o[0-7](?:_?[0-7])*|0b[01](?:_?[01])*|(?:(?:\d(?:_?\d)*)?\.)?\d(?:_?\d)*(?:[Ee][+-]?\d+)?)(?:_?(?:f32|f64|[iu](?:8|16|32|64|size)?))?\b/,
		"boolean": /\b(?:false|true)\b/,
		"punctuation": /->|\.\.=|\.{1,3}|::|[{}[\];(),:]/,
		"operator": /[-+*\/%!^]=?|=[=>]?|&[&=]?|\|[|=]?|<<?=?|>>?=?|[@?]/
	};
	Prism.languages.rust["closure-params"].inside.rest = Prism.languages.rust;
	Prism.languages.rust["attribute"].inside["string"] = Prism.languages.rust["string"];
})(Prism);
//#endregion
//#region node_modules/prismjs/components/prism-swift.js
Prism.languages.swift = {
	"comment": {
		pattern: /(^|[^\\:])(?:\/\/.*|\/\*(?:[^/*]|\/(?!\*)|\*(?!\/)|\/\*(?:[^*]|\*(?!\/))*\*\/)*\*\/)/,
		lookbehind: true,
		greedy: true
	},
	"string-literal": [{
		pattern: RegExp(/(^|[^"#])/.source + "(?:" + /"(?:\\(?:\((?:[^()]|\([^()]*\))*\)|\r\n|[^(])|[^\\\r\n"])*"/.source + "|" + /"""(?:\\(?:\((?:[^()]|\([^()]*\))*\)|[^(])|[^\\"]|"(?!""))*"""/.source + ")" + /(?!["#])/.source),
		lookbehind: true,
		greedy: true,
		inside: {
			"interpolation": {
				pattern: /(\\\()(?:[^()]|\([^()]*\))*(?=\))/,
				lookbehind: true,
				inside: null
			},
			"interpolation-punctuation": {
				pattern: /^\)|\\\($/,
				alias: "punctuation"
			},
			"punctuation": /\\(?=[\r\n])/,
			"string": /[\s\S]+/
		}
	}, {
		pattern: RegExp(/(^|[^"#])(#+)/.source + "(?:" + /"(?:\\(?:#+\((?:[^()]|\([^()]*\))*\)|\r\n|[^#])|[^\\\r\n])*?"/.source + "|" + /"""(?:\\(?:#+\((?:[^()]|\([^()]*\))*\)|[^#])|[^\\])*?"""/.source + ")\\2"),
		lookbehind: true,
		greedy: true,
		inside: {
			"interpolation": {
				pattern: /(\\#+\()(?:[^()]|\([^()]*\))*(?=\))/,
				lookbehind: true,
				inside: null
			},
			"interpolation-punctuation": {
				pattern: /^\)|\\#+\($/,
				alias: "punctuation"
			},
			"string": /[\s\S]+/
		}
	}],
	"directive": {
		pattern: RegExp(/#/.source + "(?:" + (/(?:elseif|if)\b/.source + "(?:[ 	]*" + /(?:![ \t]*)?(?:\b\w+\b(?:[ \t]*\((?:[^()]|\([^()]*\))*\))?|\((?:[^()]|\([^()]*\))*\))(?:[ \t]*(?:&&|\|\|))?/.source + ")+") + "|" + /(?:else|endif)\b/.source + ")"),
		alias: "property",
		inside: {
			"directive-name": /^#\w+/,
			"boolean": /\b(?:false|true)\b/,
			"number": /\b\d+(?:\.\d+)*\b/,
			"operator": /!|&&|\|\||[<>]=?/,
			"punctuation": /[(),]/
		}
	},
	"literal": {
		pattern: /#(?:colorLiteral|column|dsohandle|file(?:ID|Literal|Path)?|function|imageLiteral|line)\b/,
		alias: "constant"
	},
	"other-directive": {
		pattern: /#\w+\b/,
		alias: "property"
	},
	"attribute": {
		pattern: /@\w+/,
		alias: "atrule"
	},
	"function-definition": {
		pattern: /(\bfunc\s+)\w+/,
		lookbehind: true,
		alias: "function"
	},
	"label": {
		pattern: /\b(break|continue)\s+\w+|\b[a-zA-Z_]\w*(?=\s*:\s*(?:for|repeat|while)\b)/,
		lookbehind: true,
		alias: "important"
	},
	"keyword": /\b(?:Any|Protocol|Self|Type|actor|as|assignment|associatedtype|associativity|async|await|break|case|catch|class|continue|convenience|default|defer|deinit|didSet|do|dynamic|else|enum|extension|fallthrough|fileprivate|final|for|func|get|guard|higherThan|if|import|in|indirect|infix|init|inout|internal|is|isolated|lazy|left|let|lowerThan|mutating|none|nonisolated|nonmutating|open|operator|optional|override|postfix|precedencegroup|prefix|private|protocol|public|repeat|required|rethrows|return|right|safe|self|set|some|static|struct|subscript|super|switch|throw|throws|try|typealias|unowned|unsafe|var|weak|where|while|willSet)\b/,
	"boolean": /\b(?:false|true)\b/,
	"nil": {
		pattern: /\bnil\b/,
		alias: "constant"
	},
	"short-argument": /\$\d+\b/,
	"omit": {
		pattern: /\b_\b/,
		alias: "keyword"
	},
	"number": /\b(?:[\d_]+(?:\.[\de_]+)?|0x[a-f0-9_]+(?:\.[a-f0-9p_]+)?|0b[01_]+|0o[0-7_]+)\b/i,
	"class-name": /\b[A-Z](?:[A-Z_\d]*[a-z]\w*)?\b/,
	"function": /\b[a-z_]\w*(?=\s*\()/i,
	"constant": /\b(?:[A-Z_]{2,}|k[A-Z][A-Za-z_]+)\b/,
	"operator": /[-+*/%=!<>&|^~?]+|\.[.\-+*/%=!<>&|^~?]+/,
	"punctuation": /[{}[\]();,.:\\]/
};
Prism.languages.swift["string-literal"].forEach(function(rule) {
	rule.inside["interpolation"].inside = Prism.languages.swift;
});
//#endregion
//#region node_modules/prismjs/components/prism-typescript.js
(function(Prism) {
	Prism.languages.typescript = Prism.languages.extend("javascript", {
		"class-name": {
			pattern: /(\b(?:class|extends|implements|instanceof|interface|new|type)\s+)(?!keyof\b)(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*(?:\s*<(?:[^<>]|<(?:[^<>]|<[^<>]*>)*>)*>)?/,
			lookbehind: true,
			greedy: true,
			inside: null
		},
		"builtin": /\b(?:Array|Function|Promise|any|boolean|console|never|number|string|symbol|unknown)\b/
	});
	Prism.languages.typescript.keyword.push(/\b(?:abstract|declare|is|keyof|readonly|require)\b/, /\b(?:asserts|infer|interface|module|namespace|type)\b(?=\s*(?:[{_$a-zA-Z\xA0-\uFFFF]|$))/, /\btype\b(?=\s*(?:[\{*]|$))/);
	delete Prism.languages.typescript["parameter"];
	delete Prism.languages.typescript["literal-property"];
	var typeInside = Prism.languages.extend("typescript", {});
	delete typeInside["class-name"];
	Prism.languages.typescript["class-name"].inside = typeInside;
	Prism.languages.insertBefore("typescript", "function", {
		"decorator": {
			pattern: /@[$\w\xA0-\uFFFF]+/,
			inside: {
				"at": {
					pattern: /^@/,
					alias: "operator"
				},
				"function": /^[\s\S]+/
			}
		},
		"generic-function": {
			pattern: /#?(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*\s*<(?:[^<>]|<(?:[^<>]|<[^<>]*>)*>)*>(?=\s*\()/,
			greedy: true,
			inside: {
				"function": /^#?(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*/,
				"generic": {
					pattern: /<[\s\S]+/,
					alias: "class-name",
					inside: typeInside
				}
			}
		}
	});
	Prism.languages.ts = Prism.languages.typescript;
})(Prism);
//#endregion
//#region node_modules/prismjs/components/prism-java.js
(function(Prism) {
	var keywords = /\b(?:abstract|assert|boolean|break|byte|case|catch|char|class|const|continue|default|do|double|else|enum|exports|extends|final|finally|float|for|goto|if|implements|import|instanceof|int|interface|long|module|native|new|non-sealed|null|open|opens|package|permits|private|protected|provides|public|record(?!\s*[(){}[\]<>=%~.:,;?+\-*/&|^])|requires|return|sealed|short|static|strictfp|super|switch|synchronized|this|throw|throws|to|transient|transitive|try|uses|var|void|volatile|while|with|yield)\b/;
	var classNamePrefix = /(?:[a-z]\w*\s*\.\s*)*(?:[A-Z]\w*\s*\.\s*)*/.source;
	var className = {
		pattern: RegExp(/(^|[^\w.])/.source + classNamePrefix + /[A-Z](?:[\d_A-Z]*[a-z]\w*)?\b/.source),
		lookbehind: true,
		inside: {
			"namespace": {
				pattern: /^[a-z]\w*(?:\s*\.\s*[a-z]\w*)*(?:\s*\.)?/,
				inside: { "punctuation": /\./ }
			},
			"punctuation": /\./
		}
	};
	Prism.languages.java = Prism.languages.extend("clike", {
		"string": {
			pattern: /(^|[^\\])"(?:\\.|[^"\\\r\n])*"/,
			lookbehind: true,
			greedy: true
		},
		"class-name": [
			className,
			{
				pattern: RegExp(/(^|[^\w.])/.source + classNamePrefix + /[A-Z]\w*(?=\s+\w+\s*[;,=()]|\s*(?:\[[\s,]*\]\s*)?::\s*new\b)/.source),
				lookbehind: true,
				inside: className.inside
			},
			{
				pattern: RegExp(/(\b(?:class|enum|extends|implements|instanceof|interface|new|record|throws)\s+)/.source + classNamePrefix + /[A-Z]\w*\b/.source),
				lookbehind: true,
				inside: className.inside
			}
		],
		"keyword": keywords,
		"function": [Prism.languages.clike.function, {
			pattern: /(::\s*)[a-z_]\w*/,
			lookbehind: true
		}],
		"number": /\b0b[01][01_]*L?\b|\b0x(?:\.[\da-f_p+-]+|[\da-f_]+(?:\.[\da-f_p+-]+)?)\b|(?:\b\d[\d_]*(?:\.[\d_]*)?|\B\.\d[\d_]*)(?:e[+-]?\d[\d_]*)?[dfl]?/i,
		"operator": {
			pattern: /(^|[^.])(?:<<=?|>>>?=?|->|--|\+\+|&&|\|\||::|[?:~]|[-+*/%&|^!=<>]=?)/m,
			lookbehind: true
		},
		"constant": /\b[A-Z][A-Z_\d]+\b/
	});
	Prism.languages.insertBefore("java", "string", {
		"triple-quoted-string": {
			pattern: /"""[ \t]*[\r\n](?:(?:"|"")?(?:\\.|[^"\\]))*"""/,
			greedy: true,
			alias: "string"
		},
		"char": {
			pattern: /'(?:\\.|[^'\\\r\n]){1,6}'/,
			greedy: true
		}
	});
	Prism.languages.insertBefore("java", "class-name", {
		"annotation": {
			pattern: /(^|[^.])@\w+(?:\s*\.\s*\w+)*/,
			lookbehind: true,
			alias: "punctuation"
		},
		"generics": {
			pattern: /<(?:[\w\s,.?]|&(?!&)|<(?:[\w\s,.?]|&(?!&)|<(?:[\w\s,.?]|&(?!&)|<(?:[\w\s,.?]|&(?!&))*>)*>)*>)*>/,
			inside: {
				"class-name": className,
				"keyword": keywords,
				"punctuation": /[<>(),.:]/,
				"operator": /[?&|]/
			}
		},
		"import": [{
			pattern: RegExp(/(\bimport\s+)/.source + classNamePrefix + /(?:[A-Z]\w*|\*)(?=\s*;)/.source),
			lookbehind: true,
			inside: {
				"namespace": className.inside.namespace,
				"punctuation": /\./,
				"operator": /\*/,
				"class-name": /\w+/
			}
		}, {
			pattern: RegExp(/(\bimport\s+static\s+)/.source + classNamePrefix + /(?:\w+|\*)(?=\s*;)/.source),
			lookbehind: true,
			alias: "static",
			inside: {
				"namespace": className.inside.namespace,
				"static": /\b\w+$/,
				"punctuation": /\./,
				"operator": /\*/,
				"class-name": /\w+/
			}
		}],
		"namespace": {
			pattern: RegExp(/(\b(?:exports|import(?:\s+static)?|module|open|opens|package|provides|requires|to|transitive|uses|with)\s+)(?!<keyword>)[a-z]\w*(?:\.[a-z]\w*)*\.?/.source.replace(/<keyword>/g, function() {
				return keywords.source;
			})),
			lookbehind: true,
			inside: { "punctuation": /\./ }
		}
	});
})(Prism);
//#endregion
//#region node_modules/prismjs/components/prism-cpp.js
(function(Prism) {
	var keyword = /\b(?:alignas|alignof|asm|auto|bool|break|case|catch|char|char16_t|char32_t|char8_t|class|co_await|co_return|co_yield|compl|concept|const|const_cast|consteval|constexpr|constinit|continue|decltype|default|delete|do|double|dynamic_cast|else|enum|explicit|export|extern|final|float|for|friend|goto|if|import|inline|int|int16_t|int32_t|int64_t|int8_t|long|module|mutable|namespace|new|noexcept|nullptr|operator|override|private|protected|public|register|reinterpret_cast|requires|return|short|signed|sizeof|static|static_assert|static_cast|struct|switch|template|this|thread_local|throw|try|typedef|typeid|typename|uint16_t|uint32_t|uint64_t|uint8_t|union|unsigned|using|virtual|void|volatile|wchar_t|while)\b/;
	var modName = /\b(?!<keyword>)\w+(?:\s*\.\s*\w+)*\b/.source.replace(/<keyword>/g, function() {
		return keyword.source;
	});
	Prism.languages.cpp = Prism.languages.extend("c", {
		"class-name": [
			{
				pattern: RegExp(/(\b(?:class|concept|enum|struct|typename)\s+)(?!<keyword>)\w+/.source.replace(/<keyword>/g, function() {
					return keyword.source;
				})),
				lookbehind: true
			},
			/\b[A-Z]\w*(?=\s*::\s*\w+\s*\()/,
			/\b[A-Z_]\w*(?=\s*::\s*~\w+\s*\()/i,
			/\b\w+(?=\s*<(?:[^<>]|<(?:[^<>]|<[^<>]*>)*>)*>\s*::\s*\w+\s*\()/
		],
		"keyword": keyword,
		"number": {
			pattern: /(?:\b0b[01']+|\b0x(?:[\da-f']+(?:\.[\da-f']*)?|\.[\da-f']+)(?:p[+-]?[\d']+)?|(?:\b[\d']+(?:\.[\d']*)?|\B\.[\d']+)(?:e[+-]?[\d']+)?)[ful]{0,4}/i,
			greedy: true
		},
		"operator": />>=?|<<=?|->|--|\+\+|&&|\|\||[?:~]|<=>|[-+*/%&|^!=<>]=?|\b(?:and|and_eq|bitand|bitor|not|not_eq|or|or_eq|xor|xor_eq)\b/,
		"boolean": /\b(?:false|true)\b/
	});
	Prism.languages.insertBefore("cpp", "string", {
		"module": {
			pattern: RegExp(/(\b(?:import|module)\s+)/.source + "(?:" + /"(?:\\(?:\r\n|[\s\S])|[^"\\\r\n])*"|<[^<>\r\n]*>/.source + "|" + /<mod-name>(?:\s*:\s*<mod-name>)?|:\s*<mod-name>/.source.replace(/<mod-name>/g, function() {
				return modName;
			}) + ")"),
			lookbehind: true,
			greedy: true,
			inside: {
				"string": /^[<"][\s\S]+/,
				"operator": /:/,
				"punctuation": /\./
			}
		},
		"raw-string": {
			pattern: /R"([^()\\ ]{0,16})\([\s\S]*?\)\1"/,
			alias: "string",
			greedy: true
		}
	});
	Prism.languages.insertBefore("cpp", "keyword", { "generic-function": {
		pattern: /\b(?!operator\b)[a-z_]\w*\s*<(?:[^<>]|<[^<>]*>)*>(?=\s*\()/i,
		inside: {
			"function": /^\w+/,
			"generic": {
				pattern: /<[\s\S]+/,
				alias: "class-name",
				inside: Prism.languages.cpp
			}
		}
	} });
	Prism.languages.insertBefore("cpp", "operator", { "double-colon": {
		pattern: /::/,
		alias: "punctuation"
	} });
	Prism.languages.insertBefore("cpp", "class-name", { "base-clause": {
		pattern: /(\b(?:class|struct)\s+\w+\s*:\s*)[^;{}"'\s]+(?:\s+[^;{}"'\s]+)*(?=\s*[;{])/,
		lookbehind: true,
		greedy: true,
		inside: Prism.languages.extend("cpp", {})
	} });
	Prism.languages.insertBefore("inside", "double-colon", { "class-name": /\b[a-z_]\w*\b(?!\s*::)/i }, Prism.languages.cpp["base-clause"]);
})(Prism);
//#endregion
//#region node_modules/@lexical/code/LexicalCode.prod.mjs
/**
* Copyright (c) Meta Platforms, Inc. and affiliates.
*
* This source code is licensed under the MIT license found in the
* LICENSE file in the root directory of this source tree.
*
*/
function R$1(e, n) {
	for (const r of e.childNodes) {
		if (ws(r) && r.tagName === n) return !0;
		R$1(r, n);
	}
	return !1;
}
var K$2 = "data-language";
var $$1 = "data-highlight-language";
var W$2 = "data-theme";
var q$2 = class q$2 extends Ei {
	__language;
	__theme;
	__isSyntaxHighlightSupported;
	static getType() {
		return "code";
	}
	static clone(t) {
		return new q$2(t.__language, t.__key);
	}
	constructor(t, e) {
		super(e), this.__language = t || void 0, this.__isSyntaxHighlightSupported = !1, this.__theme = void 0;
	}
	afterCloneFrom(t) {
		super.afterCloneFrom(t), this.__language = t.__language, this.__theme = t.__theme, this.__isSyntaxHighlightSupported = t.__isSyntaxHighlightSupported;
	}
	createDOM(t) {
		const n = document.createElement("code");
		Gl(n, t.theme.code), n.setAttribute("spellcheck", "false");
		const r = this.getLanguage();
		r && (n.setAttribute(K$2, r), this.getIsSyntaxHighlightSupported() && n.setAttribute($$1, r));
		const i = this.getTheme();
		i && n.setAttribute(W$2, i);
		const o = this.getStyle();
		return o && n.setAttribute("style", o), n;
	}
	updateDOM(t, e, n) {
		const r = this.__language, i = t.__language;
		r ? r !== i && e.setAttribute(K$2, r) : i && e.removeAttribute(K$2);
		const o = this.__isSyntaxHighlightSupported;
		t.__isSyntaxHighlightSupported && i ? o && r ? r !== i && e.setAttribute($$1, r) : e.removeAttribute($$1) : o && r && e.setAttribute($$1, r);
		const s = this.__theme, l = t.__theme;
		s ? s !== l && e.setAttribute(W$2, s) : l && e.removeAttribute(W$2);
		const u = this.__style, c = t.__style;
		return u ? u !== c && e.setAttribute("style", u) : c && e.removeAttribute("style"), !1;
	}
	exportDOM(t) {
		const n = document.createElement("pre");
		Gl(n, t._config.theme.code), n.setAttribute("spellcheck", "false");
		const r = this.getLanguage();
		r && (n.setAttribute(K$2, r), this.getIsSyntaxHighlightSupported() && n.setAttribute($$1, r));
		const i = this.getTheme();
		i && n.setAttribute(W$2, i);
		const o = this.getStyle();
		return o && n.setAttribute("style", o), { element: n };
	}
	static importDOM() {
		return {
			code: (t) => null != t.textContent && (/\r?\n/.test(t.textContent) || R$1(t, "BR")) ? {
				conversion: Q$2,
				priority: 1
			} : null,
			div: () => ({
				conversion: G$2,
				priority: 1
			}),
			pre: () => ({
				conversion: Q$2,
				priority: 0
			}),
			table: (t) => tt$3(t) ? {
				conversion: V$2,
				priority: 3
			} : null,
			td: (t) => {
				const e = t, n = e.closest("table");
				return e.classList.contains("js-file-line") || n && tt$3(n) ? {
					conversion: Y$2,
					priority: 3
				} : null;
			},
			tr: (t) => {
				const e = t.closest("table");
				return e && tt$3(e) ? {
					conversion: Y$2,
					priority: 3
				} : null;
			}
		};
	}
	static importJSON(t) {
		return U().updateFromJSON(t);
	}
	updateFromJSON(t) {
		return super.updateFromJSON(t).setLanguage(t.language).setTheme(t.theme);
	}
	exportJSON() {
		return {
			...super.exportJSON(),
			language: this.getLanguage(),
			theme: this.getTheme()
		};
	}
	insertNewAfter(t, e = !0) {
		const n = this.getChildren(), r = n.length;
		if (r >= 2 && "\n" === n[r - 1].getTextContent() && "\n" === n[r - 2].getTextContent() && t.isCollapsed() && t.anchor.key === this.__key && t.anchor.offset === r) {
			n[r - 1].remove(), n[r - 2].remove();
			const t = ji();
			return this.insertAfter(t, e), t;
		}
		const { anchor: i, focus: o } = t, a = (i.isBefore(o) ? i : o).getNode();
		if (_r(a)) {
			let t = st$1(a);
			const e = [];
			for (;;) if (xr(t)) e.push(mr()), t = t.getNextSibling();
			else {
				if (!it$3(t)) break;
				{
					let n = 0;
					const r = t.getTextContent(), i = t.getTextContentSize();
					for (; n < i && " " === r[n];) n++;
					if (0 !== n && e.push(rt$2(" ".repeat(n))), n !== i) break;
					t = t.getNextSibling();
				}
			}
			const n = a.splitText(i.offset)[0], r = 0 === i.offset ? 0 : 1, o = n.getIndexWithinParent() + r, s = a.getParentOrThrow(), l = [Gn(), ...e];
			s.splice(o, 0, l);
			const f = e[e.length - 1];
			f ? f.select() : 0 === i.offset ? n.selectPrevious() : n.getNextSibling().selectNext(0, 0);
		}
		if (X$2(a)) {
			const { offset: e } = t.anchor;
			a.splice(e, 0, [Gn()]), a.select(e + 1, e + 1);
		}
		return null;
	}
	canIndent() {
		return !1;
	}
	collapseAtStart() {
		const t = ji();
		return this.getChildren().forEach((e) => t.append(e)), this.replace(t), !0;
	}
	setLanguage(t) {
		const e = this.getWritable();
		return e.__language = t || void 0, e;
	}
	getLanguage() {
		return this.getLatest().__language;
	}
	setIsSyntaxHighlightSupported(t) {
		const e = this.getWritable();
		return e.__isSyntaxHighlightSupported = t, e;
	}
	getIsSyntaxHighlightSupported() {
		return this.getLatest().__isSyntaxHighlightSupported;
	}
	setTheme(t) {
		const e = this.getWritable();
		return e.__theme = t || void 0, e;
	}
	getTheme() {
		return this.getLatest().__theme;
	}
};
function U(t, e) {
	return $s(q$2).setLanguage(t).setTheme(e);
}
function X$2(t) {
	return t instanceof q$2;
}
function Q$2(t) {
	return { node: U(t.getAttribute(K$2)) };
}
function G$2(t) {
	const e = t, n = Z$2(e);
	return n || function(t) {
		let e = t.parentElement;
		for (; null !== e;) {
			if (Z$2(e)) return !0;
			e = e.parentElement;
		}
		return !1;
	}(e) ? { node: n ? U() : null } : { node: null };
}
function V$2() {
	return { node: U() };
}
function Y$2() {
	return { node: null };
}
function Z$2(t) {
	return null !== t.style.fontFamily.match("monospace");
}
function tt$3(t) {
	return t.classList.contains("js-file-line-container");
}
var et$2 = class et$2 extends or {
	__highlightType;
	constructor(t = "", e, n) {
		super(t, n), this.__highlightType = e;
	}
	static getType() {
		return "code-highlight";
	}
	static clone(t) {
		return new et$2(t.__text, t.__highlightType || void 0, t.__key);
	}
	getHighlightType() {
		return this.getLatest().__highlightType;
	}
	setHighlightType(t) {
		const e = this.getWritable();
		return e.__highlightType = t || void 0, e;
	}
	canHaveFormat() {
		return !1;
	}
	createDOM(t) {
		const n = super.createDOM(t);
		return Gl(n, nt$2(t.theme, this.__highlightType)), n;
	}
	updateDOM(t, r, i) {
		const o = super.updateDOM(t, r, i), s = nt$2(i.theme, t.__highlightType), l = nt$2(i.theme, this.__highlightType);
		return s !== l && (s && Xl(r, s), l && Gl(r, l)), o;
	}
	static importJSON(t) {
		return rt$2().updateFromJSON(t);
	}
	updateFromJSON(t) {
		return super.updateFromJSON(t).setHighlightType(t.highlightType);
	}
	exportJSON() {
		return {
			...super.exportJSON(),
			highlightType: this.getHighlightType()
		};
	}
	setFormat(t) {
		return this;
	}
	isParentRequired() {
		return !0;
	}
	createParentElementNode() {
		return U();
	}
};
function nt$2(t, e) {
	return e && t && t.codeHighlight && t.codeHighlight[e];
}
function rt$2(t = "", e) {
	return ms(new et$2(t, e));
}
function it$3(t) {
	return t instanceof et$2;
}
function ot$2(t, e) {
	let n = t;
	for (let i = ll(t, e); i && (it$3(i.origin) || xr(i.origin)); i = st$3(i)) n = i.origin;
	return n;
}
function st$1(t) {
	return ot$2(t, "previous");
}
(function(t) {
	t.languages.diff = { coord: [
		/^(?:\*{3}|-{3}|\+{3}).*$/m,
		/^@@.*@@$/m,
		/^\d.*$/m
	] };
	var e = {
		"deleted-sign": "-",
		"deleted-arrow": "<",
		"inserted-sign": "+",
		"inserted-arrow": ">",
		unchanged: " ",
		diff: "!"
	};
	Object.keys(e).forEach(function(n) {
		var r = e[n], i = [];
		/^\w+$/.test(n) || i.push(/\w+/.exec(n)[0]), "diff" === n && i.push("bold"), t.languages.diff[n] = {
			pattern: RegExp("^(?:[" + r + "].*(?:\r\n?|\n|(?![\\s\\S])))+", "m"),
			alias: i,
			inside: {
				line: {
					pattern: /(.)(?=[\s\S]).*(?:\r\n?|\n)?/,
					lookbehind: !0
				},
				prefix: {
					pattern: /[\s\S]/,
					alias: /\w+/.exec(n)[0]
				}
			}
		};
	}), Object.defineProperty(t.languages.diff, "PREFIXES", { value: e });
})(Prism);
globalThis.Prism || window.Prism;
//#endregion
//#region node_modules/@lexical/table/LexicalTable.prod.mjs
/**
* Copyright (c) Meta Platforms, Inc. and affiliates.
*
* This source code is licensed under the MIT license found in the
* LICENSE file in the root directory of this source tree.
*
*/
var Re = /^(\d+(?:\.\d+)?)px$/;
var Fe = {
	BOTH: 3,
	COLUMN: 2,
	NO_STATUS: 0,
	ROW: 1
};
var Ae = class Ae extends Ei {
	__colSpan;
	__rowSpan;
	__headerState;
	__width;
	__backgroundColor;
	__verticalAlign;
	static getType() {
		return "tablecell";
	}
	static clone(e) {
		return new Ae(e.__headerState, e.__colSpan, e.__width, e.__key);
	}
	afterCloneFrom(e) {
		super.afterCloneFrom(e), this.__rowSpan = e.__rowSpan, this.__backgroundColor = e.__backgroundColor, this.__verticalAlign = e.__verticalAlign;
	}
	static importDOM() {
		return {
			td: (e) => ({
				conversion: Ke,
				priority: 0
			}),
			th: (e) => ({
				conversion: Ke,
				priority: 0
			})
		};
	}
	static importJSON(e) {
		return ke().updateFromJSON(e);
	}
	updateFromJSON(e) {
		return super.updateFromJSON(e).setHeaderStyles(e.headerState).setColSpan(e.colSpan || 1).setRowSpan(e.rowSpan || 1).setWidth(e.width || void 0).setBackgroundColor(e.backgroundColor || null).setVerticalAlign(e.verticalAlign || void 0);
	}
	constructor(e = Fe.NO_STATUS, t = 1, n, o) {
		super(o), this.__colSpan = t, this.__rowSpan = 1, this.__headerState = e, this.__width = n, this.__backgroundColor = null, this.__verticalAlign = void 0;
	}
	createDOM(t) {
		const n = document.createElement(this.getTag());
		return this.__width && (n.style.width = `${this.__width}px`), this.__colSpan > 1 && (n.colSpan = this.__colSpan), this.__rowSpan > 1 && (n.rowSpan = this.__rowSpan), null !== this.__backgroundColor && (n.style.backgroundColor = this.__backgroundColor), Oe(this.__verticalAlign) && (n.style.verticalAlign = this.__verticalAlign), Gl(n, t.theme.tableCell, this.hasHeader() && t.theme.tableCellHeader), n;
	}
	exportDOM(e) {
		const t = super.exportDOM(e);
		if (ws(t.element)) {
			const e = t.element;
			e.setAttribute("data-temporary-table-cell-lexical-key", this.getKey()), e.style.border = "1px solid black", this.__colSpan > 1 && (e.colSpan = this.__colSpan), this.__rowSpan > 1 && (e.rowSpan = this.__rowSpan), e.style.width = `${this.getWidth() || 75}px`, e.style.verticalAlign = this.getVerticalAlign() || "top", e.style.textAlign = "start", null === this.__backgroundColor && this.hasHeader() && (e.style.backgroundColor = "#f2f3f5");
		}
		return t;
	}
	exportJSON() {
		return {
			...super.exportJSON(),
			...Oe(this.__verticalAlign) && { verticalAlign: this.__verticalAlign },
			backgroundColor: this.getBackgroundColor(),
			colSpan: this.__colSpan,
			headerState: this.__headerState,
			rowSpan: this.__rowSpan,
			width: this.getWidth()
		};
	}
	getColSpan() {
		return this.getLatest().__colSpan;
	}
	setColSpan(e) {
		const t = this.getWritable();
		return t.__colSpan = e, t;
	}
	getRowSpan() {
		return this.getLatest().__rowSpan;
	}
	setRowSpan(e) {
		const t = this.getWritable();
		return t.__rowSpan = e, t;
	}
	getTag() {
		return this.hasHeader() ? "th" : "td";
	}
	setHeaderStyles(e, t = Fe.BOTH) {
		const n = this.getWritable();
		return n.__headerState = e & t | n.__headerState & ~t, n;
	}
	getHeaderStyles() {
		return this.getLatest().__headerState;
	}
	setWidth(e) {
		const t = this.getWritable();
		return t.__width = e, t;
	}
	getWidth() {
		return this.getLatest().__width;
	}
	getBackgroundColor() {
		return this.getLatest().__backgroundColor;
	}
	setBackgroundColor(e) {
		const t = this.getWritable();
		return t.__backgroundColor = e, t;
	}
	getVerticalAlign() {
		return this.getLatest().__verticalAlign;
	}
	setVerticalAlign(e) {
		const t = this.getWritable();
		return t.__verticalAlign = e || void 0, t;
	}
	toggleHeaderStyle(e) {
		const t = this.getWritable();
		return (t.__headerState & e) === e ? t.__headerState -= e : t.__headerState += e, t;
	}
	hasHeaderState(e) {
		return (this.getHeaderStyles() & e) === e;
	}
	hasHeader() {
		return this.getLatest().__headerState !== Fe.NO_STATUS;
	}
	updateDOM(e) {
		return e.__headerState !== this.__headerState || e.__width !== this.__width || e.__colSpan !== this.__colSpan || e.__rowSpan !== this.__rowSpan || e.__backgroundColor !== this.__backgroundColor || e.__verticalAlign !== this.__verticalAlign;
	}
	isShadowRoot() {
		return !0;
	}
	collapseAtStart() {
		return !0;
	}
	canBeEmpty() {
		return !1;
	}
	canIndent() {
		return !1;
	}
};
function Oe(e) {
	return "middle" === e || "bottom" === e;
}
function Ke(e) {
	const t = e, n = e.nodeName.toLowerCase();
	let o;
	Re.test(t.style.width) && (o = parseFloat(t.style.width));
	const r = ke("th" === n ? Fe.ROW : Fe.NO_STATUS, t.colSpan, o);
	r.__rowSpan = t.rowSpan;
	const l = t.style.backgroundColor;
	"" !== l && (r.__backgroundColor = l);
	const s = t.style.verticalAlign;
	Oe(s) && (r.__verticalAlign = s);
	const i = t.style, c = (i && i.textDecoration || "").split(" "), a = "700" === i.fontWeight || "bold" === i.fontWeight, u = c.includes("line-through"), h = "italic" === i.fontStyle, p = c.includes("underline");
	return {
		after: (e) => {
			const t = [];
			let n = null;
			const o = () => {
				if (n) {
					const e = n.getFirstChild();
					Xn(e) && 1 === n.getChildrenSize() && e.remove();
				}
			};
			for (const r of e) gs(r) || _r(r) || Xn(r) ? (_r(r) && (a && r.toggleFormat("bold"), u && r.toggleFormat("strikethrough"), h && r.toggleFormat("italic"), p && r.toggleFormat("underline")), n ? n.append(r) : (n = ji().append(r), t.push(n))) : (t.push(r), o(), n = null);
			return o(), 0 === t.length && t.push(ji()), t;
		},
		node: r
	};
}
function ke(e = Fe.NO_STATUS, t = 1, n) {
	return ms(new Ae(e, t, n));
}
function Ee(e) {
	return e instanceof Ae;
}
var Me = ne$2("INSERT_TABLE_COMMAND");
function $e(e, ...t) {
	const n = new URL("https://lexical.dev/docs/error"), o = new URLSearchParams();
	o.append("code", e);
	for (const e of t) o.append("v", e);
	throw n.search = o.toString(), Error(`Minified Lexical error #${e}; visit ${n.toString()} for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`);
}
var We = class We extends Ei {
	__height;
	static getType() {
		return "tablerow";
	}
	static clone(e) {
		return new We(e.__height, e.__key);
	}
	static importDOM() {
		return { tr: (e) => ({
			conversion: ze,
			priority: 0
		}) };
	}
	static importJSON(e) {
		return He().updateFromJSON(e);
	}
	updateFromJSON(e) {
		return super.updateFromJSON(e).setHeight(e.height);
	}
	constructor(e, t) {
		super(t), this.__height = e;
	}
	exportJSON() {
		const e = this.getHeight();
		return {
			...super.exportJSON(),
			...void 0 === e ? void 0 : { height: e }
		};
	}
	createDOM(t) {
		const n = document.createElement("tr");
		return this.__height && (n.style.height = `${this.__height}px`), Gl(n, t.theme.tableRow), n;
	}
	extractWithChild(e, t, n) {
		return "html" === n;
	}
	isShadowRoot() {
		return !0;
	}
	setHeight(e) {
		const t = this.getWritable();
		return t.__height = e, t;
	}
	getHeight() {
		return this.getLatest().__height;
	}
	updateDOM(e) {
		return e.__height !== this.__height;
	}
	canBeEmpty() {
		return !1;
	}
	canIndent() {
		return !1;
	}
};
function ze(e) {
	const n = e;
	let o;
	return Re.test(n.style.height) && (o = parseFloat(n.style.height)), {
		after: (e) => Bt$2(e, Ee),
		node: He(o)
	};
}
function He(e) {
	return ms(new We(e));
}
function Le(e) {
	return e instanceof We;
}
var Be = "undefined" != typeof window && void 0 !== window.document && void 0 !== window.document.createElement;
var Pe = Be && "documentMode" in document ? document.documentMode : null;
Be && /^(?!.*Seamonkey)(?=.*Firefox).*/i.test(navigator.userAgent);
function Ye(e) {
	const t = Us(e, (e) => Sn(e));
	if (Sn(t)) return t;
	throw new Error("Expected table cell to be inside of table.");
}
Be && "InputEvent" in window && !Pe && new window.InputEvent("input");
var Qe = (e, t) => e === Fe.BOTH || e === t ? t : Fe.NO_STATUS;
function Ze(e = !0) {
	const t = jr();
	Nr(t) || vt$1(t) || $e(188);
	const n = t.anchor.getNode(), o = t.focus.getNode(), [r] = St$1(n), [l, , s] = St$1(o), [, i, c] = Ct$1(s, l, r), { startRow: a } = c, { startRow: u } = i;
	return e ? tt$2(a + r.__rowSpan > u + l.__rowSpan ? r : l, !0) : tt$2(u < a ? l : r, !1);
}
function tt$2(e, t = !0) {
	const [, , n] = St$1(e), [o, r] = Ct$1(n, e, e), l = o[0].length, { startRow: s } = r;
	let i = null;
	if (t) {
		const t = s + e.__rowSpan - 1, r = o[t], c = He();
		for (let e = 0; e < l; e++) {
			const { cell: n, startRow: o } = r[e];
			if (o + n.__rowSpan - 1 <= t) {
				const t = r[e].cell.__headerState, n = Qe(t, Fe.COLUMN);
				c.append(ke(n).append(ji()));
			} else n.setRowSpan(n.__rowSpan + 1);
		}
		const a = n.getChildAtIndex(t);
		Le(a) || $e(256), a.insertAfter(c), i = c;
	} else {
		const e = s, t = o[e], r = He();
		for (let n = 0; n < l; n++) {
			const { cell: o, startRow: l } = t[n];
			if (l === e) {
				const e = t[n].cell.__headerState, o = Qe(e, Fe.COLUMN);
				r.append(ke(o).append(ji()));
			} else o.setRowSpan(o.__rowSpan + 1);
		}
		const c = n.getChildAtIndex(e);
		Le(c) || $e(257), c.insertBefore(r), i = r;
	}
	return i;
}
function ot$1(e = !0) {
	const t = jr();
	Nr(t) || vt$1(t) || $e(188);
	const n = t.anchor.getNode(), o = t.focus.getNode(), [r] = St$1(n), [l, , s] = St$1(o), [, i, c] = Ct$1(s, l, r), { startColumn: a } = c, { startColumn: u } = i;
	return e ? lt$2(a + r.__colSpan > u + l.__colSpan ? r : l, !0) : lt$2(u < a ? l : r, !1);
}
function lt$2(e, t = !0, n = !0) {
	const [, , o] = St$1(e), [r, l] = Ct$1(o, e, e), s = r.length, { startColumn: i } = l, c = t ? i + e.__colSpan - 1 : i - 1, a = o.getFirstChild();
	Le(a) || $e(120);
	let u = null;
	function h(e = Fe.NO_STATUS) {
		const t = ke(e).append(ji());
		return null === u && (u = t), t;
	}
	let d = a;
	e: for (let e = 0; e < s; e++) {
		if (0 !== e) {
			const e = d.getNextSibling();
			Le(e) || $e(121), d = e;
		}
		const t = r[e], n = t[c < 0 ? 0 : c].cell.__headerState, o = Qe(n, Fe.ROW);
		if (c < 0) {
			dt$1(d, h(o));
			continue;
		}
		const { cell: l, startColumn: s, startRow: i } = t[c];
		if (s + l.__colSpan - 1 <= c) {
			let n = l, r = i, s = c;
			for (; r !== e && n.__rowSpan > 1;) {
				if (s -= l.__colSpan, !(s >= 0)) {
					d.append(h(o));
					continue e;
				}
				{
					const { cell: e, startRow: o } = t[s];
					n = e, r = o;
				}
			}
			n.insertAfter(h(o));
		} else l.setColSpan(l.__colSpan + 1);
	}
	null !== u && n && ht$1(u);
	const f = o.getColWidths();
	if (f) {
		const e = [...f], t = c < 0 ? 0 : c, n = e[t];
		e.splice(t, 0, n), o.setColWidths(e);
	}
	return u;
}
function it$2() {
	const e = jr();
	Nr(e) || vt$1(e) || $e(188);
	const [t, n] = e.isBackward() ? [e.focus.getNode(), e.anchor.getNode()] : [e.anchor.getNode(), e.focus.getNode()], [o, , r] = St$1(t), [l] = St$1(n), [s, i, c] = Ct$1(r, o, l), { startRow: a } = i, { startRow: u } = c, h = u + l.__rowSpan - 1;
	if (s.length === h - a + 1) return void r.remove();
	const d = s[0].length, f = s[h + 1], g = r.getChildAtIndex(h + 1);
	for (let e = h; e >= a; e--) {
		for (let t = d - 1; t >= 0; t--) {
			const { cell: n, startRow: o, startColumn: r } = s[e][t];
			if (r === t) {
				if (o < a || o + n.__rowSpan - 1 > h) {
					const e = Math.max(o, a), t = Math.min(n.__rowSpan + o - 1, h), r = e <= t ? t - e + 1 : 0;
					n.setRowSpan(n.__rowSpan - r);
				}
				if (o >= a && o + n.__rowSpan - 1 > h && e === h) {
					null === g && $e(122);
					let o = null;
					for (let n = 0; n < t; n++) {
						const t = f[n], r = t.cell;
						t.startRow === e + 1 && (o = r), r.__colSpan > 1 && (n += r.__colSpan - 1);
					}
					null === o ? dt$1(g, n) : o.insertAfter(n);
				}
			}
		}
		const t = r.getChildAtIndex(e);
		Le(t) || $e(206, String(e)), t.remove();
	}
	if (void 0 !== f) {
		const { cell: e } = f[0];
		ht$1(e);
	} else {
		const { cell: t } = s[a - 1][0];
		ht$1(t);
	}
}
function at$1() {
	const e = jr();
	Nr(e) || vt$1(e) || $e(188);
	const t = e.anchor.getNode(), n = e.focus.getNode(), [o, , r] = St$1(t), [l] = St$1(n), [s, i, c] = Ct$1(r, o, l), { startColumn: a } = i, { startRow: u, startColumn: h } = c, d = Math.min(a, h), f = Math.max(a + o.__colSpan - 1, h + l.__colSpan - 1), g = f - d + 1;
	if (s[0].length === f - d + 1) return r.selectPrevious(), void r.remove();
	const m = s.length;
	for (let e = 0; e < m; e++) for (let t = d; t <= f; t++) {
		const { cell: n, startColumn: o } = s[e][t];
		if (o < d) {
			if (t === d) {
				const e = d - o;
				n.setColSpan(n.__colSpan - Math.min(g, n.__colSpan - e));
			}
		} else if (o + n.__colSpan - 1 > f) {
			if (t === f) {
				const e = f - o + 1;
				n.setColSpan(n.__colSpan - e);
			}
		} else n.remove();
	}
	const p = s[u], C = a > h ? p[a + o.__colSpan] : p[h + l.__colSpan];
	if (void 0 !== C) {
		const { cell: e } = C;
		ht$1(e);
	} else {
		const { cell: t } = h < a ? p[h - 1] : p[a - 1];
		ht$1(t);
	}
	const _ = r.getColWidths();
	if (_) {
		const e = [..._];
		e.splice(d, g), r.setColWidths(e);
	}
}
function ht$1(e) {
	const t = e.getFirstDescendant();
	null == t ? e.selectStart() : t.getParentOrThrow().selectStart();
}
function dt$1(e, t) {
	const n = e.getFirstChild();
	null !== n ? n.insertBefore(t) : e.append(t);
}
function Ct$1(e, t, n) {
	const [o, r, l] = _t$1(e, t, n);
	return null === r && $e(207), null === l && $e(208), [
		o,
		r,
		l
	];
}
function _t$1(e, t, n) {
	const o = [];
	let r = null, l = null;
	function s(e) {
		let t = o[e];
		return void 0 === t && (o[e] = t = []), t;
	}
	const i = e.getChildren();
	for (let e = 0; e < i.length; e++) {
		const o = i[e];
		Le(o) || $e(209);
		const c = s(e);
		for (let a = o.getFirstChild(), u = 0; null != a; a = a.getNextSibling()) {
			for (Ee(a) || $e(147); void 0 !== c[u];) u++;
			const o = {
				cell: a,
				startColumn: u,
				startRow: e
			}, { __rowSpan: h, __colSpan: d } = a;
			for (let t = 0; t < h && !(e + t >= i.length); t++) {
				const n = s(e + t);
				for (let e = 0; e < d; e++) n[u + e] = o;
			}
			null !== t && null === r && t.is(a) && (r = o), null !== n && null === l && n.is(a) && (l = o);
		}
	}
	return [
		o,
		r,
		l
	];
}
function St$1(e) {
	let t;
	if (e instanceof Ae) t = e;
	else if ("__type" in e) {
		const o = Us(e, Ee);
		Ee(o) || $e(148), t = o;
	} else {
		const o = Us(e.getNode(), Ee);
		Ee(o) || $e(148), t = o;
	}
	const o = t.getParent();
	Le(o) || $e(149);
	const r = o.getParent();
	return Sn(r) || $e(210), [
		t,
		o,
		r
	];
}
function wt$1(e, t, n) {
	let o, r = Math.min(t.startColumn, n.startColumn), l = Math.min(t.startRow, n.startRow), s = Math.max(t.startColumn + t.cell.__colSpan - 1, n.startColumn + n.cell.__colSpan - 1), i = Math.max(t.startRow + t.cell.__rowSpan - 1, n.startRow + n.cell.__rowSpan - 1);
	do {
		o = !1;
		for (let t = 0; t < e.length; t++) for (let n = 0; n < e[0].length; n++) {
			const c = e[t][n];
			if (!c) continue;
			const a = c.startColumn + c.cell.__colSpan - 1, u = c.startRow + c.cell.__rowSpan - 1, h = c.startColumn <= s && a >= r, d = c.startRow <= i && u >= l;
			if (h && d) {
				const e = Math.min(r, c.startColumn), t = Math.max(s, a), n = Math.min(l, c.startRow), h = Math.max(i, u);
				e === r && t === s && n === l && h === i || (r = e, s = t, l = n, i = h, o = !0);
			}
		}
	} while (o);
	return {
		maxColumn: s,
		maxRow: i,
		minColumn: r,
		minRow: l
	};
}
function bt$1(e) {
	const [t, , n] = St$1(e), o = n.getChildren(), r = o.length, l = o[0].getChildren().length, s = new Array(r);
	for (let e = 0; e < r; e++) s[e] = new Array(l);
	for (let e = 0; e < r; e++) {
		const n = o[e].getChildren();
		let r = 0;
		for (let o = 0; o < n.length; o++) {
			for (; s[e][r];) r++;
			const l = n[o], i = l.__rowSpan || 1, c = l.__colSpan || 1;
			for (let t = 0; t < i; t++) for (let n = 0; n < c; n++) s[e + t][r + n] = l;
			if (t === l) return {
				colSpan: c,
				columnIndex: r,
				rowIndex: e,
				rowSpan: i
			};
			r += c;
		}
	}
	return null;
}
function yt$1(e) {
	const [[t, o, r, l], [s, i, c, a]] = ["anchor", "focus"].map((t) => {
		const o = e[t].getNode(), r = Us(o, Ee);
		Ee(r) || $e(238, t, o.getKey(), o.getType());
		const l = r.getParent();
		Le(l) || $e(239, t);
		const s = l.getParent();
		return Sn(s) || $e(240, t), [
			o,
			r,
			l,
			s
		];
	});
	return l.is(a) || $e(241), {
		anchorCell: o,
		anchorNode: t,
		anchorRow: r,
		anchorTable: l,
		focusCell: i,
		focusNode: s,
		focusRow: c,
		focusTable: a
	};
}
var Nt$1 = class Nt$1 {
	tableKey;
	anchor;
	focus;
	_cachedNodes;
	dirty;
	constructor(e, t, n) {
		this.anchor = t, this.focus = n, t._selection = this, n._selection = this, this._cachedNodes = null, this.dirty = !1, this.tableKey = e;
	}
	getStartEndPoints() {
		return [this.anchor, this.focus];
	}
	isValid() {
		if ("root" === this.tableKey || "root" === this.anchor.key || "element" !== this.anchor.type || "root" === this.focus.key || "element" !== this.focus.type) return !1;
		const e = wo(this.tableKey), t = wo(this.anchor.key), n = wo(this.focus.key);
		return null !== e && null !== t && null !== n;
	}
	isBackward() {
		return this.focus.isBefore(this.anchor);
	}
	getCachedNodes() {
		return this._cachedNodes;
	}
	setCachedNodes(e) {
		this._cachedNodes = e;
	}
	is(e) {
		return vt$1(e) && this.tableKey === e.tableKey && this.anchor.is(e.anchor) && this.focus.is(e.focus);
	}
	set(e, t, n) {
		this.dirty = this.dirty || e !== this.tableKey || t !== this.anchor.key || n !== this.focus.key, this.tableKey = e, this.anchor.key = t, this.focus.key = n, this._cachedNodes = null;
	}
	clone() {
		return new Nt$1(this.tableKey, Sr(this.anchor.key, this.anchor.offset, this.anchor.type), Sr(this.focus.key, this.focus.offset, this.focus.type));
	}
	isCollapsed() {
		return !1;
	}
	extract() {
		return this.getNodes();
	}
	insertRawText(e) {}
	insertText() {}
	hasFormat(e) {
		let t = 0;
		this.getNodes().filter(Ee).forEach((e) => {
			const n = e.getFirstChild();
			$i(n) && (t |= n.getTextFormat());
		});
		const n = z$4[e];
		return 0 !== (t & n);
	}
	insertNodes(e) {
		const t = this.focus.getNode();
		Oi(t) || $e(151);
		Ct$4(t.select(0, t.getChildrenSize())).insertNodes(e);
	}
	getShape() {
		const { anchorCell: e, focusCell: t } = yt$1(this), n = bt$1(e);
		null === n && $e(153);
		const o = bt$1(t);
		null === o && $e(155);
		const r = Math.min(n.columnIndex, o.columnIndex), l = Math.max(n.columnIndex + n.colSpan - 1, o.columnIndex + o.colSpan - 1), s = Math.min(n.rowIndex, o.rowIndex), i = Math.max(n.rowIndex + n.rowSpan - 1, o.rowIndex + o.rowSpan - 1);
		return {
			fromX: Math.min(r, l),
			fromY: Math.min(s, i),
			toX: Math.max(r, l),
			toY: Math.max(s, i)
		};
	}
	getNodes() {
		if (!this.isValid()) return [];
		const e = this._cachedNodes;
		if (null !== e) return e;
		const { anchorTable: t, anchorCell: n, focusCell: o } = yt$1(this), r = o.getParents()[1];
		if (r !== t) {
			if (t.isParentOf(o)) {
				const e = r.getParent();
				e ?? $e(159), this.set(this.tableKey, o.getKey(), e.getKey());
			} else {
				const e = t.getParent();
				e ?? $e(158), this.set(this.tableKey, e.getKey(), o.getKey());
			}
			return this.getNodes();
		}
		const [l, s, i] = Ct$1(t, n, o), { minColumn: c, maxColumn: a, minRow: u, maxRow: h } = wt$1(l, s, i), d = /* @__PURE__ */ new Map([[t.getKey(), t]]);
		let f = null;
		for (let e = u; e <= h; e++) for (let t = c; t <= a; t++) {
			const { cell: n } = l[e][t], o = n.getParent();
			Le(o) || $e(160), o !== f && (d.set(o.getKey(), o), f = o), d.has(n.getKey()) || Rt$1(n, (e) => {
				d.set(e.getKey(), e);
			});
		}
		const g = Array.from(d.values());
		return ci() || (this._cachedNodes = g), g;
	}
	getTextContent() {
		const e = this.getNodes().filter((e) => Ee(e));
		let t = "";
		for (let n = 0; n < e.length; n++) {
			const o = e[n], r = o.__parent, l = (e[n + 1] || {}).__parent;
			t += o.getTextContent() + (l !== r ? "\n" : "	");
		}
		return t;
	}
};
function vt$1(e) {
	return e instanceof Nt$1;
}
function Rt$1(e, t) {
	const n = [[e]];
	for (let e = n.at(-1); void 0 !== e && n.length > 0; e = n.at(-1)) {
		const o = e.pop();
		void 0 === o ? n.pop() : !1 !== t(o) && Oi(o) && n.push(o.getChildren());
	}
}
var Ot$1 = "__lexicalTableSelection";
function Kt$1(e) {
	return ws(e) && "TABLE" === e.nodeName;
}
function kt$1(e, t) {
	if (!t) return t;
	const n = Kt$1(t) ? t : e.getDOMSlot(t).element;
	return "TABLE" !== n.nodeName && $e(245, t.nodeName), n;
}
function Mt$1(e, t) {
	for (let n = t, o = null; null !== n; n = n.getParent()) {
		if (e.is(n)) return o;
		Ee(n) && (o = n);
	}
	return null;
}
function Lt$1(e) {
	return e[Ot$1] || null;
}
function un(e, t, n) {
	return Mt$1(e, Mo(t, n));
}
function hn(t, n, r) {
	if (!n.theme.tableAlignment) return;
	const l = [], s = [];
	for (const e of ["center", "right"]) {
		const t = n.theme.tableAlignment[e];
		t && (e === r ? s : l).push(t);
	}
	Xl(t, ...l), Gl(t, ...s);
}
var dn = /* @__PURE__ */ new WeakSet();
function fn(e = Ds()) {
	return dn.has(e);
}
var mn = class mn extends Ei {
	__rowStriping;
	__frozenColumnCount;
	__frozenRowCount;
	__colWidths;
	static getType() {
		return "table";
	}
	getColWidths() {
		return this.getLatest().__colWidths;
	}
	setColWidths(e) {
		const t = this.getWritable();
		return t.__colWidths = e, t;
	}
	static clone(e) {
		return new mn(e.__key);
	}
	afterCloneFrom(e) {
		super.afterCloneFrom(e), this.__colWidths = e.__colWidths, this.__rowStriping = e.__rowStriping, this.__frozenColumnCount = e.__frozenColumnCount, this.__frozenRowCount = e.__frozenRowCount;
	}
	static importDOM() {
		return { table: (e) => ({
			conversion: Cn,
			priority: 1
		}) };
	}
	static importJSON(e) {
		return _n().updateFromJSON(e);
	}
	updateFromJSON(e) {
		return super.updateFromJSON(e).setRowStriping(e.rowStriping || !1).setFrozenColumns(e.frozenColumnCount || 0).setFrozenRows(e.frozenRowCount || 0).setColWidths(e.colWidths);
	}
	constructor(e) {
		super(e), this.__rowStriping = !1, this.__frozenColumnCount = 0, this.__frozenRowCount = 0, this.__colWidths = void 0;
	}
	exportJSON() {
		return {
			...super.exportJSON(),
			colWidths: this.getColWidths(),
			frozenColumnCount: this.__frozenColumnCount ? this.__frozenColumnCount : void 0,
			frozenRowCount: this.__frozenRowCount ? this.__frozenRowCount : void 0,
			rowStriping: this.__rowStriping ? this.__rowStriping : void 0
		};
	}
	extractWithChild(e, t, n) {
		return "html" === n;
	}
	getDOMSlot(e) {
		const t = Kt$1(e) ? e : e.querySelector("table");
		return Kt$1(t) || $e(229), super.getDOMSlot(e).withElement(t).withAfter(t.querySelector("colgroup"));
	}
	createDOM(t, n) {
		const o = document.createElement("table");
		this.__style && (o.style.cssText = this.__style);
		const r = document.createElement("colgroup");
		if (o.appendChild(r), Bs(r), Gl(o, t.theme.table), this.updateTableElement(null, o, t), fn(n)) {
			const n = document.createElement("div"), r = t.theme.tableScrollableWrapper;
			return r ? Gl(n, r) : n.style.cssText = "overflow-x: auto;", n.appendChild(o), this.updateTableWrapper(null, n, o, t), n;
		}
		return o;
	}
	updateTableWrapper(t, n, r, l) {
		this.__frozenColumnCount !== (t ? t.__frozenColumnCount : 0) && function(t, n, r, l) {
			l > 0 ? (Gl(t, r.theme.tableFrozenColumn), n.setAttribute("data-lexical-frozen-column", "true")) : (Xl(t, r.theme.tableFrozenColumn), n.removeAttribute("data-lexical-frozen-column"));
		}(n, r, l, this.__frozenColumnCount), this.__frozenRowCount !== (t ? t.__frozenRowCount : 0) && function(t, n, r, l) {
			l > 0 ? (Gl(t, r.theme.tableFrozenRow), n.setAttribute("data-lexical-frozen-row", "true")) : (Xl(t, r.theme.tableFrozenRow), n.removeAttribute("data-lexical-frozen-row"));
		}(n, r, l, this.__frozenRowCount);
	}
	updateTableElement(t, n, r) {
		this.__style !== (t ? t.__style : "") && (n.style.cssText = this.__style), this.__rowStriping !== (!!t && t.__rowStriping) && function(t, n, r) {
			r ? (Gl(t, n.theme.tableRowStriping), t.setAttribute("data-lexical-row-striping", "true")) : (Xl(t, n.theme.tableRowStriping), t.removeAttribute("data-lexical-row-striping"));
		}(n, r, this.__rowStriping), function(e, t, n, o) {
			const r = e.querySelector("colgroup");
			if (!r) return;
			const l = [];
			for (let e = 0; e < n; e++) {
				const t = document.createElement("col"), n = o && o[e];
				n && (t.style.width = `${n}px`), l.push(t);
			}
			r.replaceChildren(...l);
		}(n, 0, this.getColumnCount(), this.getColWidths()), hn(n, r, this.getFormatType());
	}
	updateDOM(e, t, n) {
		const o = this.getDOMSlot(t).element;
		return t === o === fn() || (ws(r = t) && "DIV" === r.nodeName && this.updateTableWrapper(e, t, o, n), this.updateTableElement(e, o, n), !1);
		var r;
	}
	exportDOM(e) {
		const t = super.exportDOM(e), { element: n } = t;
		return {
			after: (n) => {
				if (t.after && (n = t.after(n)), !Kt$1(n) && ws(n) && (n = n.querySelector("table")), !Kt$1(n)) return null;
				hn(n, e._config, this.getFormatType());
				const [o] = _t$1(this, null, null), r = /* @__PURE__ */ new Map();
				for (const e of o) for (const t of e) {
					const e = t.cell.getKey();
					r.has(e) || r.set(e, {
						colSpan: t.cell.getColSpan(),
						startColumn: t.startColumn
					});
				}
				const s = /* @__PURE__ */ new Set();
				for (const e of n.querySelectorAll(":scope > tr > [data-temporary-table-cell-lexical-key]")) {
					const t = e.getAttribute("data-temporary-table-cell-lexical-key");
					if (t) {
						const n = r.get(t);
						if (e.removeAttribute("data-temporary-table-cell-lexical-key"), n) {
							r.delete(t);
							for (let e = 0; e < n.colSpan; e++) s.add(e + n.startColumn);
						}
					}
				}
				const i = n.querySelector(":scope > colgroup");
				if (i) {
					const e = Array.from(n.querySelectorAll(":scope > colgroup > col")).filter((e, t) => s.has(t));
					i.replaceChildren(...e);
				}
				const c = n.querySelectorAll(":scope > tr");
				if (c.length > 0) {
					const e = document.createElement("tbody");
					for (const t of c) e.appendChild(t);
					n.append(e);
				}
				return n;
			},
			element: !Kt$1(n) && ws(n) ? n.querySelector("table") : n
		};
	}
	canBeEmpty() {
		return !1;
	}
	isShadowRoot() {
		return !0;
	}
	getCordsFromCellNode(e, t) {
		const { rows: n, domRows: o } = t;
		for (let t = 0; t < n; t++) {
			const n = o[t];
			if (null != n) for (let o = 0; o < n.length; o++) {
				const r = n[o];
				if (null == r) continue;
				const { elem: l } = r, s = un(this, l);
				if (null !== s && e.is(s)) return {
					x: o,
					y: t
				};
			}
		}
		throw new Error("Cell not found in table.");
	}
	getDOMCellFromCords(e, t, n) {
		const { domRows: o } = n, r = o[t];
		if (null == r) return null;
		const l = r[e < r.length ? e : r.length - 1];
		return null == l ? null : l;
	}
	getDOMCellFromCordsOrThrow(e, t, n) {
		const o = this.getDOMCellFromCords(e, t, n);
		if (!o) throw new Error("Cell not found at cords.");
		return o;
	}
	getCellNodeFromCords(e, t, n) {
		const o = this.getDOMCellFromCords(e, t, n);
		if (null == o) return null;
		const r = Mo(o.elem);
		return Ee(r) ? r : null;
	}
	getCellNodeFromCordsOrThrow(e, t, n) {
		const o = this.getCellNodeFromCords(e, t, n);
		if (!o) throw new Error("Node at cords not TableCellNode.");
		return o;
	}
	getRowStriping() {
		return Boolean(this.getLatest().__rowStriping);
	}
	setRowStriping(e) {
		const t = this.getWritable();
		return t.__rowStriping = e, t;
	}
	setFrozenColumns(e) {
		const t = this.getWritable();
		return t.__frozenColumnCount = e, t;
	}
	getFrozenColumns() {
		return this.getLatest().__frozenColumnCount;
	}
	setFrozenRows(e) {
		const t = this.getWritable();
		return t.__frozenRowCount = e, t;
	}
	getFrozenRows() {
		return this.getLatest().__frozenRowCount;
	}
	canSelectBefore() {
		return !0;
	}
	canIndent() {
		return !1;
	}
	getColumnCount() {
		const e = this.getFirstChild();
		if (!e) return 0;
		let t = 0;
		return e.getChildren().forEach((e) => {
			Ee(e) && (t += e.getColSpan());
		}), t;
	}
};
function Cn(e) {
	const n = _n();
	e.hasAttribute("data-lexical-row-striping") && n.setRowStriping(!0), e.hasAttribute("data-lexical-frozen-column") && n.setFrozenColumns(1), e.hasAttribute("data-lexical-frozen-row") && n.setFrozenRows(1);
	const o = e.querySelector(":scope > colgroup");
	if (o) {
		let e = [];
		for (const t of o.querySelectorAll(":scope > col")) {
			let n = t.style.width || "";
			if (!Re.test(n) && (n = t.getAttribute("width") || "", !/^\d+$/.test(n))) {
				e = void 0;
				break;
			}
			e.push(parseFloat(n));
		}
		e && n.setColWidths(e);
	}
	return {
		after: (e) => Bt$2(e, Le),
		node: n
	};
}
function _n() {
	return ms(new mn());
}
function Sn(e) {
	return e instanceof mn;
}
//#endregion
//#region node_modules/@lexical/link/LexicalLink.prod.mjs
/**
* Copyright (c) Meta Platforms, Inc. and affiliates.
*
* This source code is licensed under the MIT license found in the
* LICENSE file in the root directory of this source tree.
*
*/
var R = /* @__PURE__ */ new Set([
	"http:",
	"https:",
	"mailto:",
	"sms:",
	"tel:"
]);
var N = class N extends Ei {
	__url;
	__target;
	__rel;
	__title;
	static getType() {
		return "link";
	}
	static clone(t) {
		return new N(t.__url, {
			rel: t.__rel,
			target: t.__target,
			title: t.__title
		}, t.__key);
	}
	constructor(t = "", e = {}, n) {
		super(n);
		const { target: r = null, rel: i = null, title: l = null } = e;
		this.__url = t, this.__target = r, this.__rel = i, this.__title = l;
	}
	createDOM(e) {
		const n = document.createElement("a");
		return this.updateLinkDOM(null, n, e), Gl(n, e.theme.link), n;
	}
	updateLinkDOM(t, n, r) {
		if (bs(n)) {
			t && t.__url === this.__url || (n.href = this.sanitizeUrl(this.__url));
			for (const e of [
				"target",
				"rel",
				"title"
			]) {
				const r = `__${e}`, i = this[r];
				t && t[r] === i || (i ? n[e] = i : n.removeAttribute(e));
			}
		}
	}
	updateDOM(t, e, n) {
		return this.updateLinkDOM(t, e, n), !1;
	}
	static importDOM() {
		return { a: (t) => ({
			conversion: y,
			priority: 1
		}) };
	}
	static importJSON(t) {
		return P().updateFromJSON(t);
	}
	updateFromJSON(t) {
		return super.updateFromJSON(t).setURL(t.url).setRel(t.rel || null).setTarget(t.target || null).setTitle(t.title || null);
	}
	sanitizeUrl(t) {
		t = F(t);
		try {
			const e = new URL(F(t));
			if (!R.has(e.protocol)) return "about:blank";
		} catch (e) {
			return t;
		}
		return t;
	}
	exportJSON() {
		return {
			...super.exportJSON(),
			rel: this.getRel(),
			target: this.getTarget(),
			title: this.getTitle(),
			url: this.getURL()
		};
	}
	getURL() {
		return this.getLatest().__url;
	}
	setURL(t) {
		const e = this.getWritable();
		return e.__url = t, e;
	}
	getTarget() {
		return this.getLatest().__target;
	}
	setTarget(t) {
		const e = this.getWritable();
		return e.__target = t, e;
	}
	getRel() {
		return this.getLatest().__rel;
	}
	setRel(t) {
		const e = this.getWritable();
		return e.__rel = t, e;
	}
	getTitle() {
		return this.getLatest().__title;
	}
	setTitle(t) {
		const e = this.getWritable();
		return e.__title = t, e;
	}
	insertNewAfter(t, e = !0) {
		const n = P(this.__url, {
			rel: this.__rel,
			target: this.__target,
			title: this.__title
		});
		return this.insertAfter(n, e), n;
	}
	canInsertTextBefore() {
		return !1;
	}
	canInsertTextAfter() {
		return !1;
	}
	canBeEmpty() {
		return !1;
	}
	isInline() {
		return !0;
	}
	extractWithChild(t, e, n) {
		if (!Nr(e)) return !1;
		const r = e.anchor.getNode(), i = e.focus.getNode();
		return this.isParentOf(r) && this.isParentOf(i) && e.getTextContent().length > 0;
	}
	isEmailURI() {
		return this.__url.startsWith("mailto:");
	}
	isWebSiteURI() {
		return this.__url.startsWith("https://") || this.__url.startsWith("http://");
	}
};
function y(t) {
	let n = null;
	if (bs(t)) {
		const e = t.textContent;
		(null !== e && "" !== e || t.children.length > 0) && (n = P(t.getAttribute("href") || "", {
			rel: t.getAttribute("rel"),
			target: t.getAttribute("target"),
			title: t.getAttribute("title")
		}));
	}
	return { node: n };
}
function P(t = "", e) {
	return ms(new N(t, e));
}
function D$1(t) {
	return t instanceof N;
}
var w = class w extends N {
	__isUnlinked;
	constructor(t = "", e = {}, n) {
		super(t, e, n), this.__isUnlinked = void 0 !== e.isUnlinked && null !== e.isUnlinked && e.isUnlinked;
	}
	static getType() {
		return "autolink";
	}
	static clone(t) {
		return new w(t.__url, {
			isUnlinked: t.__isUnlinked,
			rel: t.__rel,
			target: t.__target,
			title: t.__title
		}, t.__key);
	}
	getIsUnlinked() {
		return this.__isUnlinked;
	}
	setIsUnlinked(t) {
		const e = this.getWritable();
		return e.__isUnlinked = t, e;
	}
	createDOM(t) {
		return this.__isUnlinked ? document.createElement("span") : super.createDOM(t);
	}
	updateDOM(t, e, n) {
		return super.updateDOM(t, e, n) || t.__isUnlinked !== this.__isUnlinked;
	}
	static importJSON(t) {
		return I().updateFromJSON(t);
	}
	updateFromJSON(t) {
		return super.updateFromJSON(t).setIsUnlinked(t.isUnlinked || !1);
	}
	static importDOM() {
		return null;
	}
	exportJSON() {
		return {
			...super.exportJSON(),
			isUnlinked: this.__isUnlinked
		};
	}
	insertNewAfter(t, e = !0) {
		const n = this.getParentOrThrow().insertNewAfter(t, e);
		if (Oi(n)) {
			const t = I(this.__url, {
				isUnlinked: this.__isUnlinked,
				rel: this.__rel,
				target: this.__target,
				title: this.__title
			});
			return n.append(t), t;
		}
		return null;
	}
};
function I(t = "", e) {
	return ms(new w(t, e));
}
function A(t) {
	return t instanceof w;
}
var W$1 = /^\+?[0-9\s()-]{5,}$/;
function F(t) {
	return t.match(/^[a-z][a-z0-9+.-]*:/i) || t.match(/^[/#.]/) ? t : t.includes("@") ? `mailto:${t}` : W$1.test(t) ? `tel:${t}` : `https://${t}`;
}
//#endregion
//#region node_modules/svelte-lexical/dist/core/plugins/link/url.js
/**
* Copyright (c) Meta Platforms, Inc. and affiliates.
*
* This source code is licensed under the MIT license found in the
* LICENSE file in the root directory of this source tree.
*
*/
var SUPPORTED_URL_PROTOCOLS = /* @__PURE__ */ new Set([
	"http:",
	"https:",
	"mailto:",
	"sms:",
	"tel:"
]);
function sanitizeUrl(url) {
	try {
		const parsedUrl = new URL(url);
		if (!SUPPORTED_URL_PROTOCOLS.has(parsedUrl.protocol)) return "about:blank";
	} catch {
		return url;
	}
	return url;
}
new Intl.DateTimeFormat("en-US", {
	dateStyle: "long",
	timeStyle: "short"
});
new Intl.DateTimeFormat("en-US", { dateStyle: "medium" });
new Intl.DateTimeFormat("en-US", {
	month: "short",
	day: "numeric"
});
new Intl.NumberFormat("en-US");
new Intl.NumberFormat("en-US", { notation: "compact" });
//#endregion
//#region node_modules/svelte-lexical/dist/core/plugins/ColumnsLayout/LayoutItemNode.js
function $convertLayoutItemElement() {
	return { node: $createLayoutItemNode() };
}
function $isEmptyLayoutItemNode(node) {
	if (!$isLayoutItemNode(node) || node.getChildrenSize() !== 1) return false;
	const firstChild = node.getFirstChild();
	return $i(firstChild) && firstChild.isEmpty();
}
var LayoutItemNode = class LayoutItemNode extends Ei {
	static getType() {
		return "layout-item";
	}
	static clone(node) {
		return new LayoutItemNode(node.__key);
	}
	createDOM(config) {
		const dom = document.createElement("div");
		dom.setAttribute("data-lexical-layout-item", "true");
		if (typeof config.theme.layoutItem === "string") Gl(dom, config.theme.layoutItem);
		return dom;
	}
	updateDOM() {
		return false;
	}
	collapseAtStart() {
		const parent = this.getParentOrThrow();
		if (this.is(parent.getFirstChild()) && parent.getChildren().every($isEmptyLayoutItemNode)) {
			parent.remove();
			return true;
		}
		return false;
	}
	static importDOM() {
		return { div: (domNode) => {
			if (!domNode.hasAttribute("data-lexical-layout-item")) return null;
			return {
				conversion: $convertLayoutItemElement,
				priority: 2
			};
		} };
	}
	static importJSON(serializedNode) {
		return $createLayoutItemNode().updateFromJSON(serializedNode);
	}
	isShadowRoot() {
		return true;
	}
};
function $createLayoutItemNode() {
	return new LayoutItemNode();
}
function $isLayoutItemNode(node) {
	return node instanceof LayoutItemNode;
}
//#endregion
//#region node_modules/svelte-lexical/dist/core/commands/commands.js
var formatParagraph = (editor) => {
	editor.update(() => {
		const selection = jr();
		if (Nr(selection)) W$5(selection, () => ji());
	});
};
var formatHeading = (editor, blockType, headingSize) => {
	if (blockType !== headingSize) editor.update(() => {
		W$5(jr(), () => St$2(headingSize));
	});
};
var formatBulletList = (editor, blockType) => {
	if (blockType !== "bullet") editor.dispatchCommand(Se, void 0);
	else formatParagraph(editor);
};
var formatNumberedList = (editor, blockType) => {
	if (blockType !== "number") editor.dispatchCommand(xe, void 0);
	else formatParagraph(editor);
};
function FocusEditor(editor, defaultSelection = void 0) {
	editor.focus(() => {
		const activeElement = document.activeElement;
		const rootElement = editor.getRootElement();
		if (rootElement !== null && (activeElement === null || !rootElement.contains(activeElement))) rootElement.focus({ preventScroll: true });
	}, { defaultSelection });
}
function insertTable(editor, columns, rows, includeHeaders = true) {
	editor.dispatchCommand(Me, {
		columns,
		rows,
		includeHeaders
	});
}
//#endregion
//#region node_modules/svelte-lexical/dist/core/plugins/AutoFocusPlugin.svelte
function AutoFocusPlugin($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		getEditor();
	});
}
//#endregion
//#region node_modules/svelte-lexical/dist/core/plugins/Image/ImageComponent.svelte
var imageCache = /* @__PURE__ */ new Set();
function ImageComponent$1($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		var $$store_subs;
		let { src, altText, nodeKey, width, height, maxWidth, resizable, showCaption, caption, captionsEnabled, editor } = $$props;
		let selection = null;
		let imageRef = null;
		let buttonRef = writable(null);
		let isSelected = createNodeSelectionStore(editor, nodeKey);
		let isResizing = false;
		let isEditable = getIsEditable();
		let draggable = derived(() => store_get($$store_subs ??= {}, "$isSelected", isSelected) && wr(selection) && !isResizing);
		let isFocused = derived(() => (store_get($$store_subs ??= {}, "$isSelected", isSelected) || isResizing) && store_get($$store_subs ??= {}, "$isEditable", isEditable));
		let promise = new Promise((resolve, reject) => {
			if (imageCache.has(src)) resolve(null);
			else {
				const img = new Image();
				img.src = src;
				img.onload = () => {
					imageCache.add(src);
					resolve(null);
				};
				img.onerror = () => {
					reject(null);
				};
			}
		});
		const setShowCaption = () => {
			editor.update(() => {
				const node = wo(nodeKey);
				if ($isImageNode(node)) node.setShowCaption(true);
			});
		};
		const onResizeEnd = (nextWidth, nextHeight) => {
			setTimeout(() => {
				isResizing = false;
			}, 200);
			editor.update(() => {
				const node = wo(nodeKey);
				if ($isImageNode(node)) node.setWidthAndHeight(nextWidth, nextHeight);
			});
		};
		const onResizeStart = () => {
			isResizing = true;
		};
		const historyPlugin = getImageHistoryPluginType();
		function isSVG(src2) {
			return src2.toLowerCase().endsWith(".svg");
		}
		const isSVGImage = isSVG(src);
		function calculateDimensions() {
			if (!isSVGImage) return {
				height,
				maxWidth,
				width
			};
			const naturalWidth = 200;
			const naturalHeight = 200;
			let finalWidth = naturalWidth;
			let finalHeight = naturalHeight;
			if (finalWidth > maxWidth) {
				const scale = maxWidth / finalWidth;
				finalWidth = maxWidth;
				finalHeight = Math.round(finalHeight * scale);
			}
			const maxHeight = 500;
			if (finalHeight > maxHeight) {
				const scale = maxHeight / finalHeight;
				finalHeight = maxHeight;
				finalWidth = Math.round(finalWidth * scale);
			}
			return {
				height: finalHeight,
				maxWidth,
				width: finalWidth
			};
		}
		const imageStyle = derived(calculateDimensions);
		$$renderer.push(`<div${attr("draggable", draggable())}>`);
		await_block($$renderer, promise, () => {
			$$renderer.push(`<p>...loading image</p>`);
		}, (_) => {
			$$renderer.push(`<img${attr("src", src)}${attr("alt", altText)}${attr_style(`height:${imageStyle().height === "inherit" ? "inherit" : imageStyle().height + "px"};max-width:${stringify(maxWidth)}px;width:${imageStyle().width === "inherit" ? "inherit" : imageStyle().width + "px"};`)} draggable="false"${attr_class("", void 0, {
				"focused": isFocused(),
				"draggable": isFocused() && wr(selection)
			})} onload="this.__e=event"/>`);
		});
		$$renderer.push(`<!--]--></div> `);
		if (showCaption) {
			$$renderer.push(`<!--[0--><div class="image-caption-container">`);
			NestedComposer($$renderer, {
				initialEditor: caption,
				parentEditor: editor,
				children: ($$renderer) => {
					AutoFocusPlugin($$renderer, {});
					$$renderer.push(`<!----> `);
					if (historyPlugin.componentType) {
						$$renderer.push("<!--[-->");
						historyPlugin.componentType($$renderer, spread_props([historyPlugin.props]));
						$$renderer.push("<!--]-->");
					} else {
						$$renderer.push("<!--[!-->");
						$$renderer.push("<!--]-->");
					}
					$$renderer.push(` `);
					RichTextPlugin($$renderer, {});
					$$renderer.push(`<!----> `);
					ContentEditable($$renderer, { className: "ImageNode__contentEditable" });
					$$renderer.push(`<!----> `);
					PlaceHolder($$renderer, {
						className: "ImageNode__placeholder",
						children: ($$renderer) => {
							$$renderer.push(`<!---->Enter image caption...`);
						},
						$$slots: { default: true }
					});
					$$renderer.push(`<!---->`);
				},
				$$slots: { default: true }
			});
			$$renderer.push(`<!----></div>`);
		} else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--> `);
		if (resizable && wr(selection) && isFocused()) {
			$$renderer.push("<!--[0-->");
			ImageResizer($$renderer, {
				showCaption,
				setShowCaption,
				editor,
				buttonRef,
				imageRef,
				maxWidth,
				onResizeStart,
				onResizeEnd,
				captionsEnabled
			});
		} else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]-->`);
		if ($$store_subs) unsubscribe_stores($$store_subs);
	});
}
//#endregion
//#region node_modules/@lexical/hashtag/LexicalHashtag.prod.mjs
/**
* Copyright (c) Meta Platforms, Inc. and affiliates.
*
* This source code is licensed under the MIT license found in the
* LICENSE file in the root directory of this source tree.
*
*/
var s = class s extends or {
	static getType() {
		return "hashtag";
	}
	static clone(t) {
		return new s(t.__text, t.__key);
	}
	createDOM(t) {
		const n = super.createDOM(t);
		return Gl(n, t.theme.hashtag), n;
	}
	static importJSON(t) {
		return o().updateFromJSON(t);
	}
	canInsertTextBefore() {
		return !1;
	}
	isTextEntity() {
		return !0;
	}
};
function o(t = "") {
	return ms(new s(t));
}
new RegExp(function() {
	const { alpha: t, alphanumeric: e, hashChars: n } = function() {
		const t = String.fromCharCode, e = "A-Za-zªµºÀ-ÖØ-öø-Ɂɐ-ˁˆ-ˑˠ-ˤˮͺΆΈ-ΊΌΎ-ΡΣ-ώϐ-ϵϷ-ҁҊ-ӎӐ-ӹԀ-ԏԱ-Ֆՙա-ևא-תװ-ײء-غـ-يٮ-ٯٱ-ۓەۥ-ۦۮ-ۯۺ-ۼۿܐܒ-ܯݍ-ݭހ-ޥޱऄ-हऽॐक़-ॡॽঅ-ঌএ-ঐও-নপ-রলশ-হঽৎড়-ঢ়য়-ৡৰ-ৱਅ-ਊਏ-ਐਓ-ਨਪ-ਰਲ-ਲ਼ਵ-ਸ਼ਸ-ਹਖ਼-ੜਫ਼ੲ-ੴઅ-ઍએ-ઑઓ-નપ-રલ-ળવ-હઽૐૠ-ૡଅ-ଌଏ-ଐଓ-ନପ-ରଲ-ଳଵ-ହଽଡ଼-ଢ଼ୟ-ୡୱஃஅ-ஊஎ-ஐஒ-கங-சஜஞ-டண-தந-பம-ஹఅ-ఌఎ-ఐఒ-నప-ళవ-హౠ-ౡಅ-ಌಎ-ಐಒ-ನಪ-ಳವ-ಹಽೞೠ-ೡഅ-ഌഎ-ഐഒ-നപ-ഹൠ-ൡඅ-ඖක-නඳ-රලව-ෆก-ะา-ำเ-ๆກ-ຂຄງ-ຈຊຍດ-ທນ-ຟມ-ຣລວສ-ຫອ-ະາ-ຳຽເ-ໄໆໜ-ໝༀཀ-ཇཉ-ཪྈ-ྋက-အဣ-ဧဩ-ဪၐ-ၕႠ-Ⴥა-ჺჼᄀ-ᅙᅟ-ᆢᆨ-ᇹሀ-ቈቊ-ቍቐ-ቖቘቚ-ቝበ-ኈኊ-ኍነ-ኰኲ-ኵኸ-ኾዀዂ-ዅወ-ዖዘ-ጐጒ-ጕጘ-ፚᎀ-ᎏᎠ-Ᏼᐁ-ᙬᙯ-ᙶᚁ-ᚚᚠ-ᛪᜀ-ᜌᜎ-ᜑᜠ-ᜱᝀ-ᝑᝠ-ᝬᝮ-ᝰក-ឳៗៜᠠ-ᡷᢀ-ᢨᤀ-ᤜᥐ-ᥭᥰ-ᥴᦀ-ᦩᧁ-ᧇᨀ-ᨖᴀ-ᶿḀ-ẛẠ-ỹἀ-ἕἘ-Ἕἠ-ὅὈ-Ὅὐ-ὗὙὛὝὟ-ώᾀ-ᾴᾶ-ᾼιῂ-ῄῆ-ῌῐ-ΐῖ-Ίῠ-Ῥῲ-ῴῶ-ῼⁱⁿₐ-ₔℂℇℊ-ℓℕℙ-ℝℤΩℨK-ℭℯ-ℱℳ-ℹℼ-ℿⅅ-ⅉⰀ-Ⱞⰰ-ⱞⲀ-ⳤⴀ-ⴥⴰ-ⵥⵯⶀ-ⶖⶠ-ⶦⶨ-ⶮⶰ-ⶶⶸ-ⶾⷀ-ⷆⷈ-ⷎⷐ-ⷖⷘ-ⷞ々-〆〱-〵〻-〼ぁ-ゖゝ-ゟァ-ヺー-ヿㄅ-ㄬㄱ-ㆎㆠ-ㆷㇰ-ㇿ㐀-䶵一-龻ꀀ-ꒌꠀ-ꠁꠃ-ꠅꠇ-ꠊꠌ-ꠢ가-힣豈-鶴侮-頻並-龎ﬀ-ﬆﬓ-ﬗיִײַ-ﬨשׁ-זּטּ-לּמּנּ-סּףּ-פּצּ-ﮱﯓ-ﴽﵐ-ﶏﶒ-ﷇﷰ-ﷻﹰ-ﹴﹶ-ﻼＡ-Ｚａ-ｚｦ-ﾾￂ-ￇￊ-ￏￒ-ￗￚ-ￜÀ-ÖØ-öø-ÿĀ-ɏɓ-ɔɖ-ɗəɛɣɨɯɲʉʋʻ̀-ͯḀ-ỿЀ-ӿԀ-ԧⷠ-ⷿꙀ-֑ꚟ-ֿׁ-ׂׄ-ׇׅא-תװ-״﬒-ﬨשׁ-זּטּ-לּמּנּ-סּףּ-פּצּ-ﭏؐ-ؚؠ-ٟٮ-ۓە-ۜ۞-۪ۨ-ۯۺ-ۼۿݐ-ݿࢠࢢ-ࢬࣤ-ࣾﭐ-ﮱﯓ-ﴽﵐ-ﶏﶒ-ﷇﷰ-ﷻﹰ-ﹴﹶ-ﻼ‌-‌ก-ฺเ-๎ᄀ-ᇿ㄰-ㆅꥠ-꥿가-힯ힰ-퟿ﾡ-ￜァ-ヺー-ヾｦ-ﾟ０-９Ａ-Ｚａ-ｚぁ-ゖ゙-ゞ㐀-䶿一-鿿" + t(173824) + "-" + t(177983) + t(177984) + "-" + t(178207) + t(194560) + "-" + t(195103) + "〃々〻";
		return {
			alpha: e,
			alphanumeric: e + "̀-ͯ҃-֑҆-ֹֻ-ֽֿׁ-ׂׄ-ׇׅؐ-ًؕ-ٰٞۖ-ۜ۟-ۤۧ-۪ۨ-ܑۭܰ-݊ަ-ްँ-ः़ा-्॑-॔ॢ-ॣঁ-ঃ়া-ৄে-ৈো-্ৗৢ-ৣਁ-ਃ਼ਾ-ੂੇ-ੈੋ-੍ੰ-ੱઁ-ઃ઼ા-ૅે-ૉો-્ૢ-ૣଁ-ଃ଼ା-ୃେ-ୈୋ-୍ୖ-ୗஂா-ூெ-ைொ-்ௗఁ-ఃా-ౄె-ైొ-్ౕ-ౖಂ-ಃ಼ಾ-ೄೆ-ೈೊ-್ೕ-ೖം-ഃാ-ൃെ-ൈൊ-്ൗං-ඃ්ා-ුූෘ-ෟෲ-ෳัิ-ฺ็-๎ັິ-ູົ-ຼ່-ໍ༘-༹༙༵༷༾-༿ཱ-྄྆-྇ྐ-ྗྙ-ྼ࿆ာ-ဲံ-္ၖ-ၙ፟ᜒ-᜔ᜲ-᜴ᝒ-ᝓᝲ-ᝳា-៓៝᠋-᠍ᢩᤠ-ᤫᤰ-᤻ᦰ-ᧀᧈ-ᧉᨗ-ᨛ᷀-᷃⃐-⃥⃜⃡-⃫〪-゙〯-゚ꠂ꠆ꠋꠣ-ꠧﬞ︀-️︠-︣0-9٠-٩۰-۹०-९০-৯੦-੯૦-૯୦-୯௦-௯౦-౯೦-೯൦-൯๐-๙໐-໙༠-༩၀-၉០-៩᠐-᠙᥆-᥏᧐-᧙０-９_",
			hashChars: "#\\uFF03"
		};
	}(), r = "[" + e + "]";
	return "(" + ("^|$|[^&/" + e + "]") + ")(" + ("[" + n + "]") + ")(" + r + "*" + ("[" + t + "]") + r + "*)";
}(), "i");
//#endregion
//#region node_modules/svelte-lexical/dist/core/plugins/KeywordNode.js
/**
* Copyright (c) Syed Umar Anis.
*
* This source code is licensed under the MIT license found in the
* LICENSE file in the root directory of this source tree.
*
*/
var KeywordNode = class KeywordNode extends or {
	static getType() {
		return "keyword";
	}
	static clone(node) {
		return new KeywordNode(node.__text, node.__key);
	}
	static importJSON(serializedNode) {
		return $createKeywordNode().updateFromJSON(serializedNode);
	}
	createDOM(config) {
		const dom = super.createDOM(config);
		dom.style.cursor = "default";
		dom.className = "keyword";
		return dom;
	}
	canInsertTextBefore() {
		return false;
	}
	canInsertTextAfter() {
		return false;
	}
	isTextEntity() {
		return true;
	}
};
function $createKeywordNode(keyword = "") {
	return ms(new KeywordNode(keyword));
}
//#endregion
//#region node_modules/svelte-lexical/dist/core/plugins/Image/ImageNode.js
function isGoogleDocCheckboxImg(img) {
	return img.parentElement != null && img.parentElement.tagName === "LI" && img.previousSibling === null && img.getAttribute("aria-roledescription") === "checkbox";
}
function convertImageElement(domNode) {
	const img = domNode;
	if (img.src.startsWith("file:///") || isGoogleDocCheckboxImg(img)) return null;
	const { alt: altText, src, width, height } = img;
	return { node: $createImageNode$1({
		altText,
		height,
		src,
		width
	}) };
}
var ImageNode$1 = class ImageNode$1 extends Ai {
	__src;
	__altText;
	__width;
	__height;
	__maxWidth;
	__showCaption;
	__caption;
	__captionsEnabled;
	static getType() {
		return "image";
	}
	static clone(node) {
		return new ImageNode$1(node.__src, node.__altText, node.__maxWidth, node.__width, node.__height, node.__showCaption, node.__caption, node.__captionsEnabled, node.__key);
	}
	static importJSON(serializedNode) {
		const { altText, height, width, maxWidth, src, showCaption } = serializedNode;
		return $createImageNode$1({
			altText,
			height,
			maxWidth,
			showCaption,
			src,
			width
		}).updateFromJSON(serializedNode);
	}
	updateFromJSON(serializedNode) {
		const node = super.updateFromJSON(serializedNode);
		const { caption } = serializedNode;
		const nestedEditor = node.__caption;
		const editorState = nestedEditor.parseEditorState(caption.editorState);
		if (!editorState.isEmpty()) nestedEditor.setEditorState(editorState);
		return node;
	}
	exportDOM() {
		const element = document.createElement("img");
		element.setAttribute("src", this.__src);
		element.setAttribute("alt", this.__altText);
		element.setAttribute("width", this.__width.toString());
		element.setAttribute("height", this.__height.toString());
		return { element };
	}
	static importDOM() {
		return { img: (node) => ({
			conversion: convertImageElement,
			priority: 0
		}) };
	}
	constructor(src, altText, maxWidth, width, height, showCaption, caption, captionsEnabled, key) {
		super(key);
		this.__src = src;
		this.__altText = altText;
		this.__maxWidth = maxWidth;
		this.__width = width || "inherit";
		this.__height = height || "inherit";
		this.__showCaption = showCaption || false;
		this.__caption = caption || Qi({
			namespace: "Playground/ImageNodeCaption",
			nodes: [
				Di,
				or,
				qn,
				Wi,
				N,
				s,
				KeywordNode
			]
		});
		this.__captionsEnabled = captionsEnabled || captionsEnabled === void 0;
	}
	exportJSON() {
		return {
			...super.exportJSON(),
			altText: this.getAltText(),
			caption: this.__caption.toJSON(),
			height: this.__height === "inherit" ? 0 : this.__height,
			maxWidth: this.__maxWidth,
			showCaption: this.__showCaption,
			src: this.getSrc(),
			width: this.__width === "inherit" ? 0 : this.__width
		};
	}
	setWidthAndHeight(width, height) {
		const writable = this.getWritable();
		writable.__width = width;
		writable.__height = height;
	}
	setShowCaption(showCaption) {
		const writable = this.getWritable();
		writable.__showCaption = showCaption;
	}
	createDOM(config) {
		const span = document.createElement("span");
		const className = config.theme.image;
		if (className !== void 0) span.className = className;
		return span;
	}
	updateDOM() {
		return false;
	}
	getSrc() {
		return this.__src;
	}
	getAltText() {
		return this.__altText;
	}
	decorate(editor, config) {
		return {
			componentClass: ImageComponent$1,
			updateProps: (props) => {
				props.src = this.__src;
				props.altText = this.__altText;
				props.width = this.__width;
				props.height = this.__height;
				props.maxWidth = this.__maxWidth;
				props.nodeKey = this.__key;
				props.showCaption = this.__showCaption;
				props.caption = this.__caption;
				props.captionsEnabled = this.__captionsEnabled;
				props.resizable = true;
				props.editor = editor;
			}
		};
	}
};
function $createImageNode$1({ altText, height, maxWidth = 500, captionsEnabled, src, width, showCaption, caption, key }) {
	return ms(new ImageNode$1(src, altText, maxWidth, width, height, showCaption, caption, captionsEnabled, key));
}
function $isImageNode(node) {
	return node instanceof ImageNode$1;
}
//#endregion
//#region node_modules/svelte-lexical/dist/core/plugins/collaboration/CollaborationContext.js
/**
* Copyright (c) Syed Umar Anis.
*
* This source code is licensed under the MIT license found in the
* LICENSE file in the root directory of this source tree.
*
*/
var entries = [
	["Cat", "rgb(125, 50, 0)"],
	["Dog", "rgb(100, 0, 0)"],
	["Rabbit", "rgb(150, 0, 0)"],
	["Frog", "rgb(200, 0, 0)"],
	["Fox", "rgb(200, 75, 0)"],
	["Hedgehog", "rgb(0, 75, 0)"],
	["Pigeon", "rgb(0, 125, 0)"],
	["Squirrel", "rgb(75, 100, 0)"],
	["Bear", "rgb(125, 100, 0)"],
	["Tiger", "rgb(0, 0, 150)"],
	["Leopard", "rgb(0, 0, 200)"],
	["Zebra", "rgb(0, 0, 250)"],
	["Wolf", "rgb(0, 100, 150)"],
	["Owl", "rgb(0, 100, 100)"],
	["Gull", "rgb(100, 0, 100)"],
	["Squid", "rgb(150, 0, 150)"]
];
var randomEntry = entries[Math.floor(Math.random() * entries.length)];
randomEntry[1], randomEntry[0];
//#endregion
//#region node_modules/svelte-lexical/dist/core/plugins/AutoLink/AutoLinkPluginCore.svelte
function AutoLinkPluginCore($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		getEditor();
		let { matchers, onChange = void 0 } = $$props;
	});
}
//#endregion
//#region node_modules/svelte-lexical/dist/core/plugins/AutoLink/AutoLinkPlugin.svelte
function AutoLinkPlugin($$renderer, $$props) {
	const { attributes } = $$props;
	function createLinkMatcherWithRegExp(regExp, urlTransformer = (text) => text) {
		return (text) => {
			const match = regExp.exec(text);
			if (match === null) return null;
			return {
				index: match.index,
				length: match[0].length,
				text: match[0],
				url: urlTransformer(match[0]),
				attributes
			};
		};
	}
	AutoLinkPluginCore($$renderer, { matchers: [createLinkMatcherWithRegExp(/((https?:\/\/(www\.)?)|(www\.))[-a-zA-Z0-9@:%._+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()@:%_+.~#?&//=]*)(?<![-.+():%])/, (text) => {
		return text.startsWith("http") ? text : `https://${text}`;
	}), createLinkMatcherWithRegExp(/(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))/, (text) => {
		return `mailto:${text}`;
	})] });
	bind_props($$props, { createLinkMatcherWithRegExp });
}
//#endregion
//#region node_modules/svelte-lexical/dist/core/plugins/link/LinkPlugin.svelte
function LinkPlugin($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { validateUrl = void 0, attributes = {} } = $$props;
		getEditor();
	});
}
//#endregion
//#region node_modules/svelte-lexical/dist/core/plugins/link/FloatingLinkEditor.svelte
function FloatingLinkEditor($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let linkUrl = "";
		let editedLinkUrl = "";
		let { editor, isLink, anchorElem, isEditMode = false } = $$props;
		$$renderer.push(`<div class="link-editor">`);
		if (isLink) {
			$$renderer.push("<!--[0-->");
			if (isEditMode) $$renderer.push(`<!--[0--><input class="link-input"${attr("value", editedLinkUrl)}/> <div><div class="link-cancel" role="button"${attr("tabindex", 0)}></div> <div class="link-confirm" role="button"${attr("tabindex", 0)}></div></div>`);
			else $$renderer.push(`<!--[-1--><div class="link-view"><a${attr("href", sanitizeUrl(linkUrl))} target="_blank" rel="noopener noreferrer">${escape_html(linkUrl)}</a>  <div class="link-edit" role="button"${attr("tabindex", 0)}></div> <div class="link-trash" role="button"${attr("tabindex", 0)}></div></div>`);
			$$renderer.push(`<!--]-->`);
		} else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--></div>`);
		bind_props($$props, { isEditMode });
	});
}
//#endregion
//#region node_modules/svelte-lexical/dist/core/plugins/link/FloatingLinkEditorPlugin.svelte
function FloatingLinkEditorPlugin($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const editor = getEditor();
		let { anchorElem = document.body } = $$props;
		let activeEditor = editor;
		let isLink = false;
		let isEditMode = false;
		let $$settled = true;
		let $$inner_renderer;
		function $$render_inner($$renderer) {
			FloatingLinkEditor($$renderer, {
				editor: activeEditor,
				isLink,
				anchorElem,
				get isEditMode() {
					return isEditMode;
				},
				set isEditMode($$value) {
					isEditMode = $$value;
					$$settled = false;
				}
			});
		}
		do {
			$$settled = true;
			$$inner_renderer = $$renderer.copy();
			$$render_inner($$inner_renderer);
		} while (!$$settled);
		$$renderer.subsume($$inner_renderer);
	});
}
//#endregion
//#region node_modules/svelte-lexical/dist/core/plugins/ColumnsLayout/LayoutContainerNode.js
function $convertLayoutContainerElement(domNode) {
	const templateColumns = window.getComputedStyle(domNode).getPropertyValue("grid-template-columns");
	if (templateColumns) return { node: $createLayoutContainerNode(templateColumns) };
	return null;
}
var LayoutContainerNode = class LayoutContainerNode extends Ei {
	__templateColumns;
	constructor(templateColumns, key) {
		super(key);
		this.__templateColumns = templateColumns;
	}
	static getType() {
		return "layout-container";
	}
	static clone(node) {
		return new LayoutContainerNode(node.__templateColumns, node.__key);
	}
	createDOM(config) {
		const dom = document.createElement("div");
		dom.style.gridTemplateColumns = this.__templateColumns;
		if (typeof config.theme.layoutContainer === "string") Gl(dom, config.theme.layoutContainer);
		return dom;
	}
	exportDOM() {
		const element = document.createElement("div");
		element.style.gridTemplateColumns = this.__templateColumns;
		element.setAttribute("data-lexical-layout-container", "true");
		return { element };
	}
	updateDOM(prevNode, dom) {
		if (prevNode.__templateColumns !== this.__templateColumns) dom.style.gridTemplateColumns = this.__templateColumns;
		return false;
	}
	static importDOM() {
		return { div: (domNode) => {
			if (!domNode.hasAttribute("data-lexical-layout-container")) return null;
			return {
				conversion: $convertLayoutContainerElement,
				priority: 2
			};
		} };
	}
	static importJSON(json) {
		return $createLayoutContainerNode().updateFromJSON(json);
	}
	updateFromJSON(serializedNode) {
		return super.updateFromJSON(serializedNode).setTemplateColumns(serializedNode.templateColumns);
	}
	isShadowRoot() {
		return true;
	}
	canBeEmpty() {
		return false;
	}
	exportJSON() {
		return {
			...super.exportJSON(),
			templateColumns: this.__templateColumns
		};
	}
	getTemplateColumns() {
		return this.getLatest().__templateColumns;
	}
	setTemplateColumns(templateColumns) {
		const self = this.getWritable();
		self.__templateColumns = templateColumns;
		return self;
	}
};
function $createLayoutContainerNode(templateColumns = "") {
	return new LayoutContainerNode(templateColumns);
}
//#endregion
//#region node_modules/svelte-lexical/dist/core/plugins/ColumnsLayout/ColumnLayoutPlugin.svelte
function ColumnLayoutPlugin($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		getEditor();
	});
}
//#endregion
//#region node_modules/svelte-lexical/dist/core/plugins/Table/TablePlugin.svelte
function TablePlugin($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { hasCellMerge = true, hasCellBackgroundColor = true, hasTabHandler = true, hasHorizontalScroll = false } = $$props;
		getEditor();
	});
}
//#endregion
//#region node_modules/svelte-lexical/dist/components/generic/portal/Portal.svelte
function Portal($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { target = globalThis.document?.body, children, portalRef = void 0 } = $$props;
		onDestroy(() => {
			if (portalRef?.parentNode) portalRef.parentNode?.removeChild(portalRef);
		});
		$$renderer.push(`<div>`);
		children?.($$renderer);
		$$renderer.push(`<!----></div>`);
		bind_props($$props, { portalRef });
	});
}
//#endregion
//#region node_modules/svelte-lexical/dist/components/generic/dropdown/utils.js
var registerItemSymbol = Symbol();
function getRegisterItemFunc() {
	return getContext(registerItemSymbol);
}
function setRegisterItemFunc(registerItem) {
	setContext(registerItemSymbol, registerItem);
}
//#endregion
//#region node_modules/svelte-lexical/dist/components/generic/dropdown/DropDownItems.svelte
function DropDownItems($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { onClose, dropDownRef = void 0, children } = $$props;
		let items = [];
		function registerItem(itemRef) {
			items.push(itemRef);
		}
		setRegisterItemFunc(registerItem);
		$$renderer.push(`<div class="dropdown svelte-lexical">`);
		children?.($$renderer);
		$$renderer.push(`<!----></div>`);
		bind_props($$props, { dropDownRef });
	});
}
//#endregion
//#region node_modules/svelte-lexical/dist/components/generic/dropdown/DropDown.svelte
function DropDown($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { disabled = false, buttonAriaLabel = void 0, buttonClassName, buttonIconClassName = void 0, buttonLabel = void 0, stopCloseOnClickSelf = false, title = void 0, children, target = void 0 } = $$props;
		let dropDownRef = void 0;
		let showDropDown = false;
		function handleClose() {
			showDropDown = false;
		}
		let $$settled = true;
		let $$inner_renderer;
		function $$render_inner($$renderer) {
			$$renderer.push(`<button type="button"${attr("disabled", disabled, true)}${attr("aria-label", buttonAriaLabel || buttonLabel)}${attr_class(clsx(buttonClassName))}${attr("title", title)}>`);
			if (buttonIconClassName) $$renderer.push(`<!--[0--><span${attr_class(clsx(buttonIconClassName))}></span>`);
			else $$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--]--> `);
			if (buttonLabel) $$renderer.push(`<!--[0--><span class="text dropdown-button-text">${escape_html(buttonLabel)}</span>`);
			else $$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--]--> <i class="chevron-down"></i></button> `);
			if (showDropDown) {
				$$renderer.push("<!--[0-->");
				Portal($$renderer, {
					target,
					children: ($$renderer) => {
						DropDownItems($$renderer, {
							onClose: handleClose,
							get dropDownRef() {
								return dropDownRef;
							},
							set dropDownRef($$value) {
								dropDownRef = $$value;
								$$settled = false;
							},
							children: ($$renderer) => {
								children?.($$renderer);
								$$renderer.push(`<!---->`);
							},
							$$slots: { default: true }
						});
					},
					$$slots: { default: true }
				});
			} else $$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--]-->`);
		}
		do {
			$$settled = true;
			$$inner_renderer = $$renderer.copy();
			$$render_inner($$inner_renderer);
		} while (!$$settled);
		$$renderer.subsume($$inner_renderer);
	});
}
//#endregion
//#region node_modules/svelte-lexical/dist/components/generic/dropdown/DropDownItem.svelte
function DropDownItem($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { class: className, title = void 0, ariaLabel = void 0, onclick, children } = $$props;
		if (getRegisterItemFunc() === null) throw new Error("DropDownItem must be used within a DropDown");
		$$renderer.push(`<button${attr_class(clsx(className))}${attr("title", title)} type="button"${attr("aria-label", ariaLabel)}>`);
		children?.($$renderer);
		$$renderer.push(`<!----></button>`);
	});
}
//#endregion
//#region node_modules/svelte-lexical/dist/components/generic/button/CloseCircleButton.svelte
function CloseCircleButton($$renderer, $$props) {
	let { onclick } = $$props;
	$$renderer.push(`<svg id="close" viewBox="0 0 12 12" class="svelte-b9foul"><circle cx="6" cy="6" r="6"></circle><line x1="3" y1="3" x2="9" y2="9" class="svelte-b9foul"></line><line x1="9" y1="3" x2="3" y2="9" class="svelte-b9foul"></line></svg>`);
}
//#endregion
//#region node_modules/svelte-lexical/dist/components/generic/dialog/ModalDialog.svelte
function ModalDialog($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { showModal = void 0, stopPropagation = true, onclick, children } = $$props;
		if (showModal) {
			$$renderer.push(`<!--[0--><dialog class="svelte-6cxtnw"><div class="svelte-6cxtnw">`);
			children?.($$renderer);
			$$renderer.push(`<!----></div></dialog>`);
		} else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]-->`);
		bind_props($$props, { showModal });
	});
}
writable(false);
//#endregion
//#region node_modules/svelte-lexical/dist/components/toolbar/shortcuts.js
/**
* Copyright (c) Meta Platforms, Inc. and affiliates.
*
* This source code is licensed under the MIT license found in the
* LICENSE file in the root directory of this source tree.
*
*/
var SHORTCUTS = Object.freeze({
	NORMAL: Z$5 ? "⌘+Opt+0" : "Ctrl+Alt+0",
	HEADING1: Z$5 ? "⌘+Opt+1" : "Ctrl+Alt+1",
	HEADING2: Z$5 ? "⌘+Opt+2" : "Ctrl+Alt+2",
	HEADING3: Z$5 ? "⌘+Opt+3" : "Ctrl+Alt+3",
	NUMBERED_LIST: Z$5 ? "⌘+Shift+7" : "Ctrl+Shift+7",
	BULLET_LIST: Z$5 ? "⌘+Shift+8" : "Ctrl+Shift+8",
	CHECK_LIST: Z$5 ? "⌘+Shift+9" : "Ctrl+Shift+9",
	CODE_BLOCK: Z$5 ? "⌘+Opt+C" : "Ctrl+Alt+C",
	QUOTE: Z$5 ? "⌃+Shift+Q" : "Ctrl+Shift+Q",
	ADD_COMMENT: Z$5 ? "⌘+Opt+M" : "Ctrl+Alt+M",
	INCREASE_FONT_SIZE: Z$5 ? "⌘+Shift+." : "Ctrl+Shift+.",
	DECREASE_FONT_SIZE: Z$5 ? "⌘+Shift+," : "Ctrl+Shift+,",
	INSERT_CODE_BLOCK: Z$5 ? "⌘+Shift+C" : "Ctrl+Shift+C",
	STRIKETHROUGH: Z$5 ? "⌘+Shift+X" : "Ctrl+Shift+X",
	LOWERCASE: Z$5 ? "⌃+Shift+1" : "Ctrl+Shift+1",
	UPPERCASE: Z$5 ? "⌃+Shift+2" : "Ctrl+Shift+2",
	CAPITALIZE: Z$5 ? "⌃+Shift+3" : "Ctrl+Shift+3",
	CENTER_ALIGN: Z$5 ? "⌘+Shift+E" : "Ctrl+Shift+E",
	JUSTIFY_ALIGN: Z$5 ? "⌘+Shift+J" : "Ctrl+Shift+J",
	LEFT_ALIGN: Z$5 ? "⌘+Shift+L" : "Ctrl+Shift+L",
	RIGHT_ALIGN: Z$5 ? "⌘+Shift+R" : "Ctrl+Shift+R",
	SUBSCRIPT: Z$5 ? "⌘+," : "Ctrl+,",
	SUPERSCRIPT: Z$5 ? "⌘+." : "Ctrl+.",
	INDENT: Z$5 ? "⌘+]" : "Ctrl+]",
	OUTDENT: Z$5 ? "⌘+[" : "Ctrl+[",
	CLEAR_FORMATTING: Z$5 ? "⌘+\\" : "Ctrl+\\",
	REDO: Z$5 ? "⌘+Shift+Z" : "Ctrl+Y",
	UNDO: Z$5 ? "⌘+Z" : "Ctrl+Z",
	BOLD: Z$5 ? "⌘+B" : "Ctrl+B",
	ITALIC: Z$5 ? "⌘+I" : "Ctrl+I",
	UNDERLINE: Z$5 ? "⌘+U" : "Ctrl+U",
	INSERT_LINK: Z$5 ? "⌘+K" : "Ctrl+K"
});
//#endregion
//#region node_modules/svelte-lexical/dist/core/plugins/OnChangePlugin.svelte
function OnChangePlugin($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { ignoreHistoryMergeTagChange = true, ignoreSelectionChange = false, onChange } = $$props;
		getEditor();
	});
}
//#endregion
//#region node_modules/@lexical/markdown/LexicalMarkdown.prod.mjs
/**
* Copyright (c) Meta Platforms, Inc. and affiliates.
*
* This source code is licensed under the MIT license found in the
* LICENSE file in the root directory of this source tree.
*
*/
function z(t, e) {
	const n = {};
	for (const o of t) {
		const t = e(o);
		t && (n[t] ? n[t].push(o) : n[t] = [o]);
	}
	return n;
}
function O(t) {
	const e = z(t, (t) => t.type);
	return {
		element: e.element || [],
		multilineElement: e["multiline-element"] || [],
		textFormat: e["text-format"] || [],
		textMatch: e["text-match"] || []
	};
}
var W = /[ \t\n\r\f]/;
var D = /[!"#$%&'()*+,\-./:;<=>?@[\]^_`{|}~]/;
var q = /^\s{0,3}$/;
function G(n) {
	if (!$i(n)) return !1;
	const o = n.getFirstChild();
	return null == o || 1 === n.getChildrenSize() && _r(o) && q.test(o.getTextContent());
}
function H(t, e, n, s) {
	for (const o of e) {
		if (!o.export) continue;
		const e = o.export(t, (t) => J(t, n, s));
		if (null != e) return e;
	}
	return Oi(t) ? J(t, n, s) : Pi(t) ? t.getTextContent() : null;
}
function J(t, n, i, c, l) {
	const a = [], f = t.getChildren();
	c || (c = []), l || (l = []);
	t: for (const t of f) {
		for (const e of i) {
			if (!e.export) continue;
			const o = e.export(t, (t) => J(t, n, i, c, [...l, ...c]), (t, e) => K(t, e, n, c, l));
			if (null != o) {
				a.push(o);
				continue t;
			}
		}
		Xn(t) ? a.push("\n") : _r(t) ? a.push(K(t, t.getTextContent(), n, c, l)) : Oi(t) ? a.push(J(t, n, i, c, l)) : Pi(t) && a.push(t.getTextContent());
	}
	return a.join("");
}
function K(t, e, n, o, r) {
	let s = 0 === t.getFormat() ? e : function(t) {
		return t.replace(/^\s+|\s+$/g, (t) => [...t].map((t) => "&#" + t.codePointAt(0) + ";").join(""));
	}(e);
	t.hasFormat("code") || (s = s.replace(/([*_`~\\])/g, "\\$1"));
	let i = "", c = "", l = "";
	const a = Q(t, !0), f = Q(t, !1), g = /* @__PURE__ */ new Set();
	for (const e of n) {
		const n = e.format[0], r = e.tag;
		V(t, n) && !g.has(n) && (g.add(n), V(a, n) && o.find((t) => t.tag === r) || (o.push({
			format: n,
			tag: r
		}), i += r));
	}
	for (let e = 0; e < o.length; e++) {
		const n = V(t, o[e].format), s = V(f, o[e].format);
		if (n && s) continue;
		const i = [...o];
		for (; i.length > e;) {
			const t = i.pop();
			r && t && r.find((e) => e.tag === t.tag) || (t && "string" == typeof t.tag && (n ? s || (l += t.tag) : c += t.tag), o.pop());
		}
		break;
	}
	return s = i + s + l, c + s;
}
function Q(t, n) {
	const o = n ? t.getPreviousSibling() : t.getNextSibling();
	return _r(o) ? o : null;
}
function V(t, n) {
	return _r(t) && t.hasFormat(n);
}
function X(t, e) {
	const n = t.getTextContent(), o = e.fullMatchRegExpByTag["`"], r = e.transformersByTag["`"], s = [];
	let i = null;
	if (o && r) {
		const t = new RegExp(o.source, "g"), e = Array.from(n.matchAll(t));
		for (const t of e) {
			const e = t.index, n = e + t[0].length;
			i || (i = {
				content: t[2],
				endIndex: n,
				startIndex: e,
				tag: "`"
			}), s.push({
				end: n,
				start: e
			});
		}
	}
	const c = function(t, e, n = []) {
		const o = [], r = new Set(Object.keys(e.transformersByTag).filter((t) => "`" !== t[0]).map((t) => t[0])), s = (e) => {
			let n = 0;
			for (let o = e - 1; o >= 0 && "\\" === t[o]; o--) n++;
			return n % 2 == 1;
		}, i = (t) => n.some((e) => t >= e.start && t < e.end);
		let c = 0;
		for (; c < t.length;) {
			const e = t[c];
			if (!r.has(e) || s(c) || i(c)) {
				c++;
				continue;
			}
			let n = 1;
			for (; c + n < t.length && t[c + n] === e;) n++;
			const l = Y(e, t, c, n, !0), a = Y(e, t, c, n, !1);
			(l || a) && o.push({
				active: !0,
				canClose: a,
				canOpen: l,
				char: e,
				index: c,
				length: n,
				originalLength: n
			}), c += n;
		}
		return o;
	}(n, e, s), l = c.length > 0 ? function(t, e, n) {
		const o = {};
		let r = 0, s = null;
		for (; r < e.length;) {
			const i = e[r];
			if (!i.active || !i.canClose || 0 === i.length) {
				r++;
				continue;
			}
			const c = `${i.char}${i.canOpen}`, l = o[c] ?? -1;
			let a = !1;
			for (let o = r - 1; o > l; o--) {
				const c = e[o];
				if (!c.active || !c.canOpen || 0 === c.length || c.char !== i.char) continue;
				if (c.canClose || i.canOpen) {
					if ((c.originalLength + i.originalLength) % 3 == 0 && c.originalLength % 3 != 0 && i.originalLength % 3 != 0) continue;
				}
				const l = Math.min(c.length, i.length), f = Object.keys(n.transformersByTag).filter((t) => t[0] === c.char && t.length <= l).sort((t, e) => e.length - t.length)[0];
				if (!f) continue;
				a = !0;
				const g = f.length, u = {
					content: t.slice(c.index + c.length, i.index),
					endIndex: i.index + g,
					startIndex: c.index + (c.length - g),
					tag: f
				};
				(!s || u.startIndex < s.startIndex || u.startIndex === s.startIndex && u.endIndex > s.endIndex) && (s = u);
				for (let t = o + 1; t < r; t++) e[t].active = !1;
				c.length -= g, i.length -= g, c.active = c.length > 0, i.length > 0 ? i.index += g : (i.active = !1, r++);
				break;
			}
			a || (o[c] = r - 1, i.canOpen || (i.active = !1), r++);
		}
		return s;
	}(n, c, e) : null;
	let a = null, f = null;
	if (i && l ? l.startIndex <= i.startIndex && l.endIndex >= i.endIndex ? (a = l, f = e.transformersByTag[l.tag]) : (a = i, f = r) : i ? (a = i, f = r) : l && (a = l, f = e.transformersByTag[l.tag]), !a || !f) return null;
	const g = [
		n.slice(a.startIndex, a.endIndex),
		a.tag,
		a.content
	];
	return g.index = a.startIndex, g.input = n, {
		endIndex: a.endIndex,
		match: g,
		startIndex: a.startIndex,
		transformer: f
	};
}
function Y(t, e, n, o, r) {
	if (!Z(e, n, o, r)) return !1;
	if ("*" === t) return !0;
	if ("_" === t) {
		if (!Z(e, n, o, !r)) return !0;
		const t = r ? e[n - 1] : e[n + o];
		return void 0 !== t && D.test(t);
	}
	return !0;
}
function Z(t, e, n, o) {
	const r = t[e - 1], s = t[e + n], [i, c] = o ? [s, r] : [r, s];
	return void 0 !== i && !W.test(i) && (!D.test(i) || void 0 === c || W.test(c) || D.test(c));
}
function tt(t) {
	return _r(t) && !t.hasFormat("code");
}
function et(t, e, n) {
	let o = X(t, e), r = function(t, e) {
		const n = t;
		let o, r, s, i;
		for (const t of e) {
			if (!t.replace || !t.importRegExp) continue;
			const e = n.getTextContent().match(t.importRegExp);
			if (!e) continue;
			const c = e.index || 0, l = t.getEndIndex ? t.getEndIndex(n, e) : c + e[0].length;
			!1 !== l && (void 0 === o || void 0 === r || c < o && (l > r || l <= o)) && (o = c, r = l, s = t, i = e);
		}
		return void 0 === o || void 0 === r || void 0 === s || void 0 === i ? null : {
			endIndex: r,
			match: i,
			startIndex: o,
			transformer: s
		};
	}(t, n);
	if (o && r && (o.startIndex <= r.startIndex && o.endIndex >= r.endIndex || r.startIndex > o.endIndex ? r = null : o = null), o) {
		const r = function(t, e, n, o, r) {
			const s = t.getTextContent();
			let i, c, l;
			if (r[0] === s ? i = t : 0 === e ? [i, c] = t.splitText(n) : [l, i, c] = t.splitText(e, n), i.setTextContent(r[2]), o) for (const t of o.format) i.hasFormat(t) || i.toggleFormat(t);
			return {
				nodeAfter: c,
				nodeBefore: l,
				transformedNode: i
			};
		}(t, o.startIndex, o.endIndex, o.transformer, o.match);
		tt(r.nodeAfter) && et(r.nodeAfter, e, n), tt(r.nodeBefore) && et(r.nodeBefore, e, n), tt(r.transformedNode) && et(r.transformedNode, e, n);
	} else if (r) {
		const o = function(t, e, n, o, r) {
			let s, i, c;
			return 0 === e ? [s, i] = t.splitText(n) : [c, s, i] = t.splitText(e, n), o.replace ? {
				nodeAfter: i,
				nodeBefore: c,
				transformedNode: o.replace(s, r) || void 0
			} : null;
		}(t, r.startIndex, r.endIndex, r.transformer, r.match);
		if (!o) return;
		tt(o.nodeAfter) && et(o.nodeAfter, e, n), tt(o.nodeBefore) && et(o.nodeBefore, e, n), tt(o.transformedNode) && et(o.transformedNode, e, n);
	}
	const s = t.getTextContent().replace(/\\([*_`~\\])/g, "$1").replace(/&#(\d+);/g, (t, e) => String.fromCodePoint(e));
	t.setTextContent(s);
}
function nt(t, e = !1) {
	const o = O(t), r = function(t) {
		const e = {}, n = {}, o = [], r = "(?<![\\\\])";
		for (const r of t) {
			const { tag: t } = r;
			e[t] = r;
			const s = t.replace(/(\*|\^|\+)/g, "\\$1");
			o.push(s), 1 === t.length ? n[t] = "`" === t ? /* @__PURE__ */ new RegExp("(?<![\\\\`])(`)((?:\\\\`|[^`])+?)(`)(?!`)") : new RegExp(`(?<![\\\\${s}])(${s})((\\\\${s})?.*?[^${s}\\s](\\\\${s})?)((?<!\\\\)|(?<=\\\\\\\\))(${s})(?![\\\\${s}])`) : n[t] = new RegExp(`(?<!\\\\)(${s})((\\\\${s})?.*?[^\\s](\\\\${s})?)((?<!\\\\)|(?<=\\\\\\\\))(${s})(?!\\\\)`);
		}
		return {
			fullMatchRegExpByTag: n,
			openTagsRegExp: new RegExp(`${r}(${o.join("|")})`, "g"),
			transformersByTag: e
		};
	}(o.textFormat);
	return (t, s) => {
		const c = t.split("\n"), l = c.length, a = s || Do();
		a.clear();
		for (let t = 0; t < l; t++) {
			const n = c[t], [s, i] = ot(c, t, o.multilineElement, a);
			s ? t = i : rt(n, a, o.element, r, o.textMatch, e);
		}
		const f = a.getChildren();
		for (const t of f) !e && G(t) && a.getChildrenSize() > 1 && t.remove();
		null !== jr() && a.selectStart();
	};
}
function ot(t, e, n, o) {
	for (const r of n) {
		const { handleImportAfterStartMatch: n, regExpEnd: s, regExpStart: i, replace: c } = r, l = t[e].match(i);
		if (!l) continue;
		if (n) {
			const s = n({
				lines: t,
				rootNode: o,
				startLineIndex: e,
				startMatch: l,
				transformer: r
			});
			if (null === s) continue;
			if (s) return s;
		}
		const a = "object" == typeof s && "regExp" in s ? s.regExp : s, f = s && "object" == typeof s && "optional" in s ? s.optional : !s;
		let g = e;
		const u = t.length;
		for (; g < u;) {
			const n = a ? t[g].match(a) : null;
			if (!n && (!f || f && g < u - 1)) {
				g++;
				continue;
			}
			if (n && e === g && n.index === l.index) {
				g++;
				continue;
			}
			const r = [];
			if (n && e === g) r.push(t[e].slice(l[0].length, -n[0].length));
			else for (let o = e; o <= g; o++) if (o === e) {
				const e = t[o].slice(l[0].length);
				r.push(e);
			} else if (o === g && n) {
				const e = t[o].slice(0, -n[0].length);
				r.push(e);
			} else r.push(t[o]);
			if (!1 !== c(o, null, l, n, r, !0)) return [!0, g];
			break;
		}
	}
	return [!1, e];
}
function rt(e, n, o, r, s, i) {
	const f = gr(e), g = ji();
	g.append(f), n.append(g);
	for (const { regExp: t, replace: n } of o) {
		const o = e.match(t);
		if (o && (f.setTextContent(e.slice(o[0].length)), !1 !== n(g, [f], o, !0))) break;
	}
	if (et(f, r, s), g.isAttached() && e.length > 0) {
		const e = g.getPreviousSibling();
		if (!i && ($i(e) || Ot$2(e) || de(e))) {
			let t = e;
			if (de(e)) {
				const n = e.getLastDescendant();
				t = null == n ? null : Us(n, oe);
			}
			null != t && t.getTextContentSize() > 0 && (t.splice(t.getChildrenSize(), 0, [Gn(), ...g.getChildren()]), g.remove());
		}
	}
}
var it = /^(\s*)(\d{1,})\.\s/;
var ct = /^(\s*)[-*+]\s/;
var lt = /^(\s*)(?:[-*+]\s)?\s?(\[(\s|x)?\])\s/i;
var at = /^(#{1,6})\s/;
var ft = /^>\s/;
var gt = /^[ \t]*```([\w-]+)?/;
var ut = /[ \t]*```$/;
var pt = /^[ \t]*```[^`]+(?:(?:`{1,2}|`{4,})[^`]+)*```(?:[^`]|$)/;
var dt = /^(?:\|)(.+)(?:\|)\s?$/;
var ht = /^(\| ?:?-*:? ?)+\|\s?$/;
var xt = /^<[a-z_][\w-]*(?:\s[^<>]*)?\/?>/i;
var mt = /^<\/[a-z_][\w-]*\s*>/i;
var Tt = (t) => new RegExp(`(?:${t.source})$`, t.flags);
var Ct = it$5("mdListMarker", { parse: (t) => "string" == typeof t && /^[-*+]$/.test(t) ? t : "-" });
var yt = (t) => (e, n, o, r) => {
	const s = t(o);
	s.append(...n), e.replace(s), r || s.select(0, 0);
};
var Et = (t) => (e, n, o, r) => {
	const s = e.getPreviousSibling(), i = e.getNextSibling(), c = se("check" === t ? "x" === o[3] : void 0), l = o[0].trim()[0], a = "bullet" !== t && "check" !== t || l !== Ct.parse(l) ? void 0 : l;
	if (de(i) && i.getListType() === t) {
		a && lt$3(i, Ct, a);
		const t = i.getFirstChild();
		null !== t ? t.insertBefore(c) : i.append(c), e.remove();
	} else if (de(s) && s.getListType() === t) a && lt$3(s, Ct, a), s.append(c), e.remove();
	else {
		const n = he(t, "number" === t ? Number(o[2]) : void 0);
		a && lt$3(n, Ct, a), n.append(c), e.replace(n);
	}
	c.append(...n), r || c.select(0, 0);
	const f = function(t) {
		const e = t.match(/\t/g), n = t.match(/ /g);
		let o = 0;
		return e && (o += e.length), n && (o += Math.floor(n.length / 4)), o;
	}(o[1]);
	f && c.setIndent(f);
};
var vt = (t, e, n) => {
	const o = [], r = t.getChildren();
	let s = 0;
	for (const i of r) if (oe(i)) {
		if (1 === i.getChildrenSize()) {
			const t = i.getFirstChild();
			if (de(t)) {
				o.push(vt(t, e, n + 1));
				continue;
			}
		}
		const r = " ".repeat(4 * n), c = t.getListType(), l = ot$4(t, Ct), a = "number" === c ? `${t.getStart() + s}. ` : "check" === c ? `${l} [${i.getChecked() ? "x" : " "}] ` : l + " ";
		o.push(r + a + e(i)), s++;
	}
	return o.join("\n");
};
var $t = {
	dependencies: [Pt$2],
	export: (t, e) => {
		if (!It$2(t)) return null;
		const n = Number(t.getTag().slice(1));
		return "#".repeat(n) + " " + e(t);
	},
	regExp: at,
	replace: yt((t) => {
		return St$2("h" + t[1].length);
	}),
	type: "element"
};
var It = {
	dependencies: [Et$2],
	export: (t, e) => {
		if (!Ot$2(t)) return null;
		const n = e(t).split("\n"), o = [];
		for (const t of n) o.push("> " + t);
		return o.join("\n");
	},
	regExp: ft,
	replace: (t, e, n, o) => {
		if (o) {
			const n = t.getPreviousSibling();
			if (Ot$2(n)) return n.splice(n.getChildrenSize(), 0, [Gn(), ...e]), void t.remove();
		}
		const r = _t$2();
		r.append(...e), t.replace(r), o || r.select(0, 0);
	},
	type: "element"
};
var bt = {
	dependencies: [q$2],
	export: (t) => {
		if (!X$2(t)) return null;
		const e = t.getTextContent();
		return "```" + (t.getLanguage() || "") + (e ? "\n" + e : "") + "\n```";
	},
	regExpEnd: {
		optional: !0,
		regExp: ut
	},
	regExpStart: gt,
	replace: (t, e, n, o, r, s) => {
		let i, l;
		if (!e && r) {
			if (1 === r.length) o ? (i = U(), l = n[1] + r[0]) : (i = U(n[1]), l = r[0].startsWith(" ") ? r[0].slice(1) : r[0]);
			else {
				if (i = U(n[1]), 0 === r[0].trim().length) for (; r.length > 0 && !r[0].length;) r.shift();
				else r[0] = r[0].startsWith(" ") ? r[0].slice(1) : r[0];
				for (; r.length > 0 && !r[r.length - 1].length;) r.pop();
				l = r.join("\n");
			}
			const e = gr(l);
			i.append(e), t.append(i);
		} else e && yt((t) => U(t ? t[1] : void 0))(t, e, n, s);
	},
	type: "multiline-element"
};
var St = {
	dependencies: [le, ne],
	export: (t, e) => de(t) ? vt(t, e, 0) : null,
	regExp: ct,
	replace: Et("bullet"),
	type: "element"
};
var Ft = {
	dependencies: [le, ne],
	export: (t, e) => de(t) ? vt(t, e, 0) : null,
	regExp: lt,
	replace: Et("check"),
	type: "element"
};
var wt = {
	dependencies: [le, ne],
	export: (t, e) => de(t) ? vt(t, e, 0) : null,
	regExp: it,
	replace: Et("number"),
	type: "element"
};
var Lt = {
	format: ["code"],
	tag: "`",
	type: "text-format"
};
var kt = {
	format: ["highlight"],
	tag: "==",
	type: "text-format"
};
var Nt = {
	format: ["bold", "italic"],
	tag: "***",
	type: "text-format"
};
var _t = {
	format: ["bold", "italic"],
	intraword: !1,
	tag: "___",
	type: "text-format"
};
var Bt = {
	format: ["bold"],
	tag: "**",
	type: "text-format"
};
var Rt = {
	format: ["bold"],
	intraword: !1,
	tag: "__",
	type: "text-format"
};
var jt = {
	format: ["strikethrough"],
	tag: "~~",
	type: "text-format"
};
var Mt = {
	format: ["italic"],
	tag: "*",
	type: "text-format"
};
var At = {
	format: ["italic"],
	intraword: !1,
	tag: "_",
	type: "text-format"
};
var Pt = {
	dependencies: [N],
	export: (t, e, n) => {
		if (!D$1(t) || A(t)) return null;
		const o = t.getTitle(), r = e(t);
		return o ? `[${r}](${t.getURL()} "${o}")` : `[${r}](${t.getURL()})`;
	},
	importRegExp: /(?:\[(.+?)\])(?:\((?:([^()\s]+)(?:\s"((?:[^"]*\\")*[^"]*)"\s*)?)\))/,
	regExp: /(?:\[(.+?)\])(?:\((?:([^()\s]+)(?:\s"((?:[^"]*\\")*[^"]*)"\s*)?)\))$/,
	replace: (t, e) => {
		const [, n, o, r] = e, s = P(o, { title: r }), i = n.split("[").length - 1, l = n.split("]").length - 1;
		let a = n, f = "";
		if (i < l) return;
		if (i > l) {
			const t = n.split("[");
			f = "[" + t[0], a = t.slice(1).join("[");
		}
		const g = gr(a);
		return g.setFormat(t.getFormat()), s.append(g), t.replace(s), f && s.insertBefore(gr(f)), g;
	},
	trigger: ")",
	type: "text-match"
};
var zt = [
	$t,
	It,
	St,
	wt
];
var Ot = [bt];
var Ut = [
	Lt,
	Nt,
	_t,
	Bt,
	Rt,
	kt,
	Mt,
	At,
	jt
];
var Wt = [Pt];
var Dt = [
	...zt,
	...Ot,
	...Ut,
	...Wt
];
function Jt(t, e = Dt, n, o = !1, r = !1) {
	const s = o ? t : function(t, e = !1) {
		const n = t.split("\n");
		let o = !1;
		const r = [];
		for (let t = 0; t < n.length; t++) {
			const s = n[t].trimEnd(), i = r[r.length - 1];
			pt.test(s) ? r.push(s) : gt.test(s) || ut.test(s) ? (o = !o, r.push(s)) : o || "" === s || "" === i || !i || at.test(i) || at.test(s) || ft.test(s) || it.test(s) || ct.test(s) || lt.test(s) || dt.test(s) || ht.test(s) || !e || xt.test(s) || mt.test(s) || Tt(mt).test(i) || Tt(xt).test(i) || ut.test(i) ? r.push(s) : r[r.length - 1] = i + " " + s.trimStart();
		}
		return r.join("\n");
	}(t, r);
	return nt(e, o)(s, n);
}
function Kt(t = Dt, e, o = !1) {
	return function(t, e = !1) {
		const o = O(t), r = [...o.multilineElement, ...o.element], s = !e, i = o.textFormat.filter((t) => 1 === t.format.length).sort((t, e) => Number(t.format.includes("code")) - Number(e.format.includes("code")));
		return (t) => {
			const e = [], c = (t || Do()).getChildren();
			for (let t = 0; t < c.length; t++) {
				const n = c[t], l = H(n, r, i, o.textMatch);
				null != l && e.push(s && t > 0 && !G(n) && !G(c[t - 1]) ? "\n".concat(l) : l);
			}
			return e.join("\n");
		};
	}(t, o)(e);
}
//#endregion
//#region node_modules/svelte-lexical/dist/core/plugins/MarkdownShortcut/transformers.js
var HR = {
	dependencies: [HorizontalRuleNode],
	export: (node) => {
		return $isHorizontalRuleNode(node) ? "***" : null;
	},
	regExp: /^(---|\*\*\*|___)\s?$/,
	replace: (parentNode, _1, _2, isImport) => {
		const line = $createHorizontalRuleNode();
		if (isImport || parentNode.getNextSibling() != null) parentNode.replace(line);
		else parentNode.insertBefore(line);
		line.selectNext();
	},
	type: "element"
};
var IMAGE = {
	dependencies: [ImageNode$1],
	export: (node) => {
		if (!$isImageNode(node)) return null;
		return `![${node.getAltText()}](${node.getSrc()})`;
	},
	importRegExp: /!(?:\[([^[]*)\])(?:\(([^(]+)\))/,
	regExp: /!(?:\[([^[]*)\])(?:\(([^(]+)\))$/,
	replace: (textNode, match) => {
		const [, altText, src] = match;
		const imageNode = $createImageNode$1({
			altText,
			maxWidth: 800,
			src
		});
		textNode.replace(imageNode);
	},
	trigger: ")",
	type: "text-match"
};
var TABLE_ROW_REG_EXP = /^(?:\|)(.+)(?:\|)\s?$/;
var TABLE_ROW_DIVIDER_REG_EXP = /^(\| ?:?-*:? ?)+\|\s?$/;
var TABLE = {
	dependencies: [
		mn,
		We,
		Ae
	],
	export: (node) => {
		if (!Sn(node)) return null;
		const output = [];
		for (const row of node.getChildren()) {
			const rowOutput = [];
			if (!Le(row)) continue;
			let isHeaderRow = false;
			for (const cell of row.getChildren()) if (Ee(cell)) {
				rowOutput.push(Kt(ALL_TRANSFORMERS, cell).replace(/\n/g, "\\n").trim());
				if (cell.__headerState === Fe.ROW) isHeaderRow = true;
			}
			output.push(`| ${rowOutput.join(" | ")} |`);
			if (isHeaderRow) output.push(`| ${rowOutput.map((_) => "---").join(" | ")} |`);
		}
		return output.join("\n");
	},
	regExp: TABLE_ROW_REG_EXP,
	replace: (parentNode, _1, match) => {
		if (TABLE_ROW_DIVIDER_REG_EXP.test(match[0])) {
			const table = parentNode.getPreviousSibling();
			if (!table || !Sn(table)) return;
			const rows = table.getChildren();
			const lastRow = rows[rows.length - 1];
			if (!lastRow || !Le(lastRow)) return;
			lastRow.getChildren().forEach((cell) => {
				if (!Ee(cell)) return;
				cell.setHeaderStyles(Fe.ROW, Fe.ROW);
			});
			parentNode.remove();
			return;
		}
		const matchCells = mapToTableCells(match[0]);
		if (matchCells == null) return;
		const rows = [matchCells];
		let sibling = parentNode.getPreviousSibling();
		let maxCells = matchCells.length;
		while (sibling) {
			if (!$i(sibling)) break;
			if (sibling.getChildrenSize() !== 1) break;
			const firstChild = sibling.getFirstChild();
			if (!_r(firstChild)) break;
			const cells = mapToTableCells(firstChild.getTextContent());
			if (cells == null) break;
			maxCells = Math.max(maxCells, cells.length);
			rows.unshift(cells);
			const previousSibling = sibling.getPreviousSibling();
			sibling.remove();
			sibling = previousSibling;
		}
		const table = _n();
		for (const cells of rows) {
			const tableRow = He();
			table.append(tableRow);
			for (let i = 0; i < maxCells; i++) tableRow.append(i < cells.length ? cells[i] : $createTableCell(""));
		}
		const previousSibling = parentNode.getPreviousSibling();
		if (Sn(previousSibling) && getTableColumnsSize(previousSibling) === maxCells) {
			previousSibling.append(...table.getChildren());
			parentNode.remove();
		} else parentNode.replace(table);
		table.selectEnd();
	},
	type: "element"
};
function getTableColumnsSize(table) {
	const row = table.getFirstChild();
	return Le(row) ? row.getChildrenSize() : 0;
}
var $createTableCell = (textContent) => {
	textContent = textContent.replace(/\\n/g, "\n");
	const cell = ke(Fe.NO_STATUS);
	Jt(textContent, ALL_TRANSFORMERS, cell);
	return cell;
};
var mapToTableCells = (textContent) => {
	const match = textContent.match(TABLE_ROW_REG_EXP);
	if (!match || !match[1]) return null;
	return match[1].split("|").map((text) => $createTableCell(text));
};
var ALL_TRANSFORMERS = [
	TABLE,
	HR,
	IMAGE,
	Ft,
	Pt,
	bt,
	...[
		$t,
		It,
		St,
		wt
	],
	...Ut
];
//#endregion
//#region node_modules/svelte-lexical/dist/components/toolbar/ToolbarData.js
var blockTypeToBlockName = {
	bullet: "Bulleted List",
	check: "Check List",
	code: "Code Block",
	h1: "Heading 1",
	h2: "Heading 2",
	h3: "Heading 3",
	h4: "Heading 4",
	h5: "Heading 5",
	h6: "Heading 6",
	number: "Numbered List",
	paragraph: "Normal",
	quote: "Quote"
};
//#endregion
//#region node_modules/svelte-lexical/dist/components/toolbar/BlockFormatDropDown/BlockFormatDropDown.svelte
function BlockFormatDropDown($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		var $$store_subs;
		let { children } = $$props;
		const blockType = getContext("blockType");
		const isEditable = getIsEditable();
		DropDown($$renderer, {
			disabled: !store_get($$store_subs ??= {}, "$isEditable", isEditable),
			buttonClassName: "toolbar-item block-controls",
			buttonIconClassName: "icon block-type " + store_get($$store_subs ??= {}, "$blockType", blockType),
			buttonLabel: blockTypeToBlockName[store_get($$store_subs ??= {}, "$blockType", blockType)],
			buttonAriaLabel: "Formatting options for text style",
			children: ($$renderer) => {
				children?.($$renderer);
				$$renderer.push(`<!---->`);
			},
			$$slots: { default: true }
		});
		if ($$store_subs) unsubscribe_stores($$store_subs);
	});
}
//#endregion
//#region node_modules/svelte-lexical/dist/components/toolbar/BoldButton.svelte
function BoldButton($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		var $$store_subs;
		getActiveEditor();
		const isEditable = getIsEditable();
		const isBold = getBold();
		$$renderer.push(`<button${attr("disabled", !store_get($$store_subs ??= {}, "$isEditable", isEditable), true)}${attr_class("toolbar-item spaced " + (store_get($$store_subs ??= {}, "$isBold", isBold) ? "active" : ""))}${attr("title", `Bold (${SHORTCUTS.BOLD})`)} type="button"${attr("aria-label", `Format text as bold. Shortcut: ${SHORTCUTS.BOLD}`)}><i class="format bold"></i></button>`);
		if ($$store_subs) unsubscribe_stores($$store_subs);
	});
}
//#endregion
//#region node_modules/svelte-lexical/dist/components/toolbar/Divider.svelte
function Divider($$renderer) {
	$$renderer.push(`<div class="divider"></div>`);
}
//#endregion
//#region node_modules/svelte-lexical/dist/components/toolbar/ItalicButton.svelte
function ItalicButton($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		var $$store_subs;
		getActiveEditor();
		const isEditable = getIsEditable();
		const isItalic = getContext("isItalic");
		$$renderer.push(`<button${attr("disabled", !store_get($$store_subs ??= {}, "$isEditable", isEditable), true)}${attr_class("toolbar-item spaced " + (store_get($$store_subs ??= {}, "$isItalic", isItalic) ? "active" : ""))}${attr("title", `Italic (${SHORTCUTS.ITALIC})`)} type="button"${attr("aria-label", `Format text as italics. Shortcut: ${SHORTCUTS.ITALIC}`)}><i class="format italic"></i></button>`);
		if ($$store_subs) unsubscribe_stores($$store_subs);
	});
}
//#endregion
//#region node_modules/svelte-lexical/dist/components/toolbar/UnderlineButton.svelte
function UnderlineButton($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		var $$store_subs;
		getActiveEditor();
		const isEditable = getIsEditable();
		const isUnderline = getContext("isUnderline");
		$$renderer.push(`<button${attr("disabled", !store_get($$store_subs ??= {}, "$isEditable", isEditable), true)}${attr_class("toolbar-item spaced " + (store_get($$store_subs ??= {}, "$isUnderline", isUnderline) ? "active" : ""))}${attr("title", `Underline (${SHORTCUTS.UNDERLINE})`)} type="button"${attr("aria-label", `Format text to underlined. Shortcut: ${SHORTCUTS.UNDERLINE}`)}><i class="format underline"></i></button>`);
		if ($$store_subs) unsubscribe_stores($$store_subs);
	});
}
//#endregion
//#region node_modules/svelte-lexical/dist/components/toolbar/StrikethroughButton.svelte
function StrikethroughButton($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		var $$store_subs;
		getActiveEditor();
		const isEditable = getIsEditable();
		const isStrikethrough = getContext("isStrikethrough");
		$$renderer.push(`<button${attr("disabled", !store_get($$store_subs ??= {}, "$isEditable", isEditable), true)}${attr_class("toolbar-item spaced " + (store_get($$store_subs ??= {}, "$isStrikethrough", isStrikethrough) ? "active" : ""))}${attr("title", `Strikethrough (${SHORTCUTS.STRIKETHROUGH})`)} type="button" aria-label="Format text with a strikethrough"><i class="format strikethrough"></i></button>`);
		if ($$store_subs) unsubscribe_stores($$store_subs);
	});
}
//#endregion
//#region node_modules/svelte-lexical/dist/components/toolbar/FormatCodeButton.svelte
function FormatCodeButton($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		var $$store_subs;
		const isEditable = getIsEditable();
		getActiveEditor();
		const isCode = getContext("isCode");
		$$renderer.push(`<button${attr("disabled", !store_get($$store_subs ??= {}, "$isEditable", isEditable), true)}${attr_class("toolbar-item spaced " + (store_get($$store_subs ??= {}, "$isCode", isCode) ? "active" : ""))}${attr("title", `Insert code block (${SHORTCUTS.CODE_BLOCK})`)} type="button" aria-label="Insert code block"><i class="format code"></i></button>`);
		if ($$store_subs) unsubscribe_stores($$store_subs);
	});
}
//#endregion
//#region node_modules/svelte-lexical/dist/components/toolbar/DropDownAlign.svelte
function DropDownAlign($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		var $$store_subs;
		const activeEditor = getActiveEditor();
		const isRTL = getContext("isRTL");
		const isEditable = getIsEditable();
		DropDown($$renderer, {
			disabled: !store_get($$store_subs ??= {}, "$isEditable", isEditable),
			buttonLabel: "Align",
			buttonIconClassName: "icon left-align",
			buttonClassName: "toolbar-item spaced alignment",
			buttonAriaLabel: "Formatting options for text alignment",
			children: ($$renderer) => {
				DropDownItem($$renderer, {
					onclick: () => {
						store_get($$store_subs ??= {}, "$activeEditor", activeEditor).dispatchCommand(ze$1, "left");
					},
					class: "item wide",
					children: ($$renderer) => {
						$$renderer.push(`<div class="icon-text-container"><i class="icon left-align"></i> <span class="text">Left Align</span></div> <span class="shortcut">${escape_html(SHORTCUTS.LEFT_ALIGN)}</span>`);
					},
					$$slots: { default: true }
				});
				$$renderer.push(`<!----> `);
				DropDownItem($$renderer, {
					onclick: () => {
						store_get($$store_subs ??= {}, "$activeEditor", activeEditor).dispatchCommand(ze$1, "center");
					},
					class: "item wide",
					children: ($$renderer) => {
						$$renderer.push(`<div class="icon-text-container"><i class="icon center-align"></i> <span class="text">Center Align</span></div> <span class="shortcut">${escape_html(SHORTCUTS.CENTER_ALIGN)}</span>`);
					},
					$$slots: { default: true }
				});
				$$renderer.push(`<!----> `);
				DropDownItem($$renderer, {
					onclick: () => {
						store_get($$store_subs ??= {}, "$activeEditor", activeEditor).dispatchCommand(ze$1, "right");
					},
					class: "item wide",
					children: ($$renderer) => {
						$$renderer.push(`<div class="icon-text-container"><i class="icon right-align"></i> <span class="text">Right Align</span></div> <span class="shortcut">${escape_html(SHORTCUTS.RIGHT_ALIGN)}</span>`);
					},
					$$slots: { default: true }
				});
				$$renderer.push(`<!----> `);
				DropDownItem($$renderer, {
					onclick: () => {
						store_get($$store_subs ??= {}, "$activeEditor", activeEditor).dispatchCommand(ze$1, "justify");
					},
					class: "item wide",
					children: ($$renderer) => {
						$$renderer.push(`<div class="icon-text-container"><i class="icon justify-align"></i> <span class="text">Justify Align</span></div> <span class="shortcut">${escape_html(SHORTCUTS.JUSTIFY_ALIGN)}</span>`);
					},
					$$slots: { default: true }
				});
				$$renderer.push(`<!----> `);
				Divider($$renderer, {});
				$$renderer.push(`<!----> `);
				DropDownItem($$renderer, {
					onclick: () => {
						store_get($$store_subs ??= {}, "$activeEditor", activeEditor).dispatchCommand(Ie$1, void 0);
					},
					class: "item wide",
					children: ($$renderer) => {
						$$renderer.push(`<div class="icon-text-container"><i${attr_class("icon " + (store_get($$store_subs ??= {}, "$isRTL", isRTL) ? "indent" : "outdent"))}></i> <span class="text">Outdent</span></div> <span class="shortcut">${escape_html(SHORTCUTS.OUTDENT)}</span>`);
					},
					$$slots: { default: true }
				});
				$$renderer.push(`<!----> `);
				DropDownItem($$renderer, {
					onclick: () => {
						store_get($$store_subs ??= {}, "$activeEditor", activeEditor).dispatchCommand(Le$2, void 0);
					},
					class: "item wide",
					children: ($$renderer) => {
						$$renderer.push(`<div class="icon-text-container"><i${attr_class("icon " + (store_get($$store_subs ??= {}, "$isRTL", isRTL) ? "outdent" : "indent"))}></i> <span class="text">Indent</span></div> <span class="shortcut">${escape_html(SHORTCUTS.INDENT)}</span>`);
					},
					$$slots: { default: true }
				});
				$$renderer.push(`<!---->`);
			},
			$$slots: { default: true }
		});
		if ($$store_subs) unsubscribe_stores($$store_subs);
	});
}
//#endregion
//#region node_modules/svelte-lexical/dist/components/toolbar/InsertDropDown/InsertDropDown.svelte
function InsertDropDown($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		var $$store_subs;
		let { children } = $$props;
		const isEditable = getIsEditable();
		DropDown($$renderer, {
			disabled: !store_get($$store_subs ??= {}, "$isEditable", isEditable),
			buttonClassName: "toolbar-item spaced",
			buttonLabel: "Insert",
			buttonAriaLabel: "Insert specialized editor node",
			buttonIconClassName: "icon plus",
			children: ($$renderer) => {
				children?.($$renderer);
				$$renderer.push(`<!---->`);
			},
			$$slots: { default: true }
		});
		if ($$store_subs) unsubscribe_stores($$store_subs);
	});
}
//#endregion
//#region node_modules/svelte-lexical/dist/components/toolbar/FontFamilyDropDown.svelte
function FontFamilyDropDown($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		var $$store_subs;
		const FONT_FAMILY_OPTIONS = [
			["Arial", "Arial"],
			["Courier New", "Courier New"],
			["Georgia", "Georgia"],
			["Times New Roman", "Times New Roman"],
			["Trebuchet MS", "Trebuchet MS"],
			["Verdana", "Verdana"]
		];
		const activeEditor = getActiveEditor();
		const value = getContext("fontFamily");
		const style = "font-family";
		const isEditable = getIsEditable();
		const handleClick = (option) => {
			store_get($$store_subs ??= {}, "$activeEditor", activeEditor).update(() => {
				const selection = jr();
				if (selection !== null) U$2(selection, { [style]: option });
			});
		};
		DropDown($$renderer, {
			disabled: !store_get($$store_subs ??= {}, "$isEditable", isEditable),
			buttonClassName: "toolbar-item " + style,
			buttonLabel: store_get($$store_subs ??= {}, "$value", value),
			buttonIconClassName: "icon block-type font-family",
			buttonAriaLabel: "Formatting options for font family",
			children: ($$renderer) => {
				$$renderer.push(`<!--[-->`);
				const each_array = ensure_array_like(FONT_FAMILY_OPTIONS);
				for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
					let [option, text] = each_array[$$index];
					DropDownItem($$renderer, {
						class: `item ${store_get($$store_subs ??= {}, "$value", value) === option ? "active dropdown-item-active" : ""}`,
						onclick: () => handleClick(option),
						children: ($$renderer) => {
							$$renderer.push(`<span class="text">${escape_html(text)}</span>`);
						},
						$$slots: { default: true }
					});
				}
				$$renderer.push(`<!--]-->`);
			},
			$$slots: { default: true }
		});
		if ($$store_subs) unsubscribe_stores($$store_subs);
	});
}
//#endregion
//#region node_modules/svelte-lexical/dist/components/toolbar/FontSizeDropDown.svelte
function FontSizeDropDown($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		var $$store_subs;
		const FONT_SIZE_OPTIONS = [
			["10px", "10px"],
			["11px", "11px"],
			["12px", "12px"],
			["13px", "13px"],
			["14px", "14px"],
			["15px", "15px"],
			["16px", "16px"],
			["17px", "17px"],
			["18px", "18px"],
			["19px", "19px"],
			["20px", "20px"]
		];
		const editor = getEditor();
		const value = getContext("fontSize");
		const style = "font-size";
		const isEditable = getIsEditable();
		const handleClick = (option) => {
			editor.update(() => {
				const selection = jr();
				if (Nr(selection)) U$2(selection, { [style]: option });
			});
		};
		DropDown($$renderer, {
			disabled: !store_get($$store_subs ??= {}, "$isEditable", isEditable),
			buttonClassName: "toolbar-item " + style,
			buttonLabel: store_get($$store_subs ??= {}, "$value", value),
			buttonIconClassName: "",
			buttonAriaLabel: "Formatting options for font size",
			children: ($$renderer) => {
				$$renderer.push(`<!--[-->`);
				const each_array = ensure_array_like(FONT_SIZE_OPTIONS);
				for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
					let [option, text] = each_array[$$index];
					DropDownItem($$renderer, {
						class: `item ${store_get($$store_subs ??= {}, "$value", value) === option ? "active dropdown-item-active" : ""} 'fontsize-item'`,
						onclick: () => handleClick(option),
						children: ($$renderer) => {
							$$renderer.push(`<span class="text">${escape_html(text)}</span>`);
						},
						$$slots: { default: true }
					});
				}
				$$renderer.push(`<!--]-->`);
			},
			$$slots: { default: true }
		});
		if ($$store_subs) unsubscribe_stores($$store_subs);
	});
}
//#endregion
//#region node_modules/svelte-lexical/dist/components/toolbar/BlockFormatDropDown/ParagraphDropDownItem.svelte
function ParagraphDropDownItem($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		var $$store_subs;
		const blockType = getContext("blockType");
		const editor = getEditor();
		DropDownItem($$renderer, {
			class: "item wide " + (store_get($$store_subs ??= {}, "$blockType", blockType) === "paragraph" ? "active dropdown-item-active" : ""),
			onclick: () => formatParagraph(editor),
			children: ($$renderer) => {
				$$renderer.push(`<div class="icon-text-container"><i class="icon paragraph"></i> <span class="text">Normal</span></div> <span class="shortcut">${escape_html(SHORTCUTS.NORMAL)}</span>`);
			},
			$$slots: { default: true }
		});
		if ($$store_subs) unsubscribe_stores($$store_subs);
	});
}
//#endregion
//#region node_modules/svelte-lexical/dist/components/toolbar/BlockFormatDropDown/HeadingDropDownItem.svelte
function HeadingDropDownItem($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		var $$store_subs;
		let { headingSize } = $$props;
		const blockType = getContext("blockType");
		const editor = getEditor();
		DropDownItem($$renderer, {
			class: "item wide " + (store_get($$store_subs ??= {}, "$blockType", blockType) === headingSize ? "active dropdown-item-active" : ""),
			onclick: () => formatHeading(editor, store_get($$store_subs ??= {}, "$blockType", blockType), headingSize),
			children: ($$renderer) => {
				$$renderer.push(`<div class="icon-text-container"><i${attr_class(`icon ${stringify(headingSize)}`)}></i> <span class="text">Heading ${escape_html(headingSize.charAt(1))}</span></div> <span class="shortcut">${escape_html(SHORTCUTS[`HEADING${headingSize.charAt(1)}`])}</span>`);
			},
			$$slots: { default: true }
		});
		if ($$store_subs) unsubscribe_stores($$store_subs);
	});
}
//#endregion
//#region node_modules/svelte-lexical/dist/components/toolbar/BlockFormatDropDown/BulletDropDrownItem.svelte
function BulletDropDrownItem($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		var $$store_subs;
		const blockType = getContext("blockType");
		const editor = getEditor();
		DropDownItem($$renderer, {
			class: "item wide " + (store_get($$store_subs ??= {}, "$blockType", blockType) === "bullet" ? "active dropdown-item-active" : ""),
			onclick: () => formatBulletList(editor, store_get($$store_subs ??= {}, "$blockType", blockType)),
			children: ($$renderer) => {
				$$renderer.push(`<div class="icon-text-container"><i class="icon bullet-list"></i> <span class="text">Bullet List</span></div> <span class="shortcut">${escape_html(SHORTCUTS.BULLET_LIST)}</span>`);
			},
			$$slots: { default: true }
		});
		if ($$store_subs) unsubscribe_stores($$store_subs);
	});
}
//#endregion
//#region node_modules/svelte-lexical/dist/components/toolbar/BlockFormatDropDown/NumberDropDrownItem.svelte
function NumberDropDrownItem($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		var $$store_subs;
		const blockType = getContext("blockType");
		const editor = getEditor();
		DropDownItem($$renderer, {
			class: "item wide " + (store_get($$store_subs ??= {}, "$blockType", blockType) === "number" ? "active dropdown-item-active" : ""),
			onclick: () => formatNumberedList(editor, store_get($$store_subs ??= {}, "$blockType", blockType)),
			children: ($$renderer) => {
				$$renderer.push(`<div class="icon-text-container"><i class="icon numbered-list"></i> <span class="text">Numbered List</span></div> <span class="shortcut">${escape_html(SHORTCUTS.NUMBERED_LIST)}</span>`);
			},
			$$slots: { default: true }
		});
		if ($$store_subs) unsubscribe_stores($$store_subs);
	});
}
//#endregion
//#region node_modules/svelte-lexical/dist/components/toolbar/StateStoreRichTextUpdator.svelte
function StateStoreRichTextUpdator($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		var $$store_subs;
		getEditor();
		getActiveEditor();
		getContext("isBold");
		getContext("isItalic");
		getContext("isUnderline");
		getContext("isStrikethrough");
		getContext("isSubscript");
		getContext("isSuperscript");
		getContext("isCode");
		getContext("blockType");
		getContext("selectedElementKey");
		getContext("isRTL");
		getContext("codeLanguage");
		getContext("codeTheme");
		getContext("fontSize");
		getContext("fontFamily");
		getContext("fontColor");
		getContext("bgColor");
		getContext("isLink");
		getContext("isImageCaption");
		if ($$store_subs) unsubscribe_stores($$store_subs);
	});
}
//#endregion
//#region node_modules/svelte-lexical/dist/components/toolbar/InsertDropDown/InsertHRDropDownItem.svelte
function InsertHRDropDownItem($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		var $$store_subs;
		const activeEditor = getActiveEditor();
		DropDownItem($$renderer, {
			onclick: () => {
				store_get($$store_subs ??= {}, "$activeEditor", activeEditor).dispatchCommand(INSERT_HORIZONTAL_RULE_COMMAND, void 0);
			},
			class: "item",
			children: ($$renderer) => {
				$$renderer.push(`<i class="icon horizontal-rule"></i> <span class="text">Horizontal Rule</span>`);
			},
			$$slots: { default: true }
		});
		if ($$store_subs) unsubscribe_stores($$store_subs);
	});
}
//#endregion
//#region node_modules/svelte-lexical/dist/components/toolbar/InsertLink.svelte
function InsertLink_1($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		var $$store_subs;
		getActiveEditor();
		const isEditable = getIsEditable();
		const isLink = getContext("isLink");
		$$renderer.push(`<button${attr("disabled", !store_get($$store_subs ??= {}, "$isEditable", isEditable), true)}${attr_class("toolbar-item spaced " + (store_get($$store_subs ??= {}, "$isLink", isLink) ? "active" : ""))} aria-label="Insert link"${attr("title", `Insert link (${SHORTCUTS.INSERT_LINK})`)} type="button"><i class="format link"></i></button>`);
		if ($$store_subs) unsubscribe_stores($$store_subs);
	});
}
//#endregion
//#region node_modules/svelte-lexical/dist/components/toolbar/InsertDropDown/InsertColumnLayoutDropDownItem.svelte
function InsertColumnLayoutDropDownItem($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		DropDownItem($$renderer, {
			onclick: getEditor().extensions.openInsertColumnsDialog,
			class: "item",
			children: ($$renderer) => {
				$$renderer.push(`<i class="icon columns"></i> <span class="text">Columns Layout</span>`);
			},
			$$slots: { default: true }
		});
	});
}
//#endregion
//#region node_modules/svelte-lexical/dist/components/toolbar/dialogs/InsertColumnsDialog.svelte
function InsertColumnsDialog($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		var $$store_subs;
		const editor = getEditor();
		getActiveEditor();
		let showModal = false;
		function open() {
			showModal = true;
		}
		async function close() {
			showModal = false;
			await /* @__PURE__ */ tick();
			FocusEditor(editor);
		}
		const LAYOUTS = [
			{
				label: "2 columns (equal width)",
				value: "1fr 1fr"
			},
			{
				label: "2 columns (25% - 75%)",
				value: "1fr 3fr"
			},
			{
				label: "3 columns (equal width)",
				value: "1fr 1fr 1fr"
			},
			{
				label: "3 columns (25% - 50% - 25%)",
				value: "1fr 2fr 1fr"
			},
			{
				label: "4 columns (equal width)",
				value: "1fr 1fr 1fr 1fr"
			}
		];
		let currentLabel = LAYOUTS[0].label;
		LAYOUTS[0].value;
		const handleClick = (label, value) => {
			currentLabel = label;
		};
		let modalDiv = null;
		editor.extensions.openInsertColumnsDialog = open;
		let $$settled = true;
		let $$inner_renderer;
		function $$render_inner($$renderer) {
			ModalDialog($$renderer, {
				stopPropagation: false,
				get showModal() {
					return showModal;
				},
				set showModal($$value) {
					showModal = $$value;
					$$settled = false;
				},
				children: ($$renderer) => {
					CloseCircleButton($$renderer, { onclick: close });
					$$renderer.push(`<!----> <div class="modal svelte-defezq"><h2 class="Modal__title">Insert Columns Layout</h2> <div class="Modal__content">`);
					DropDown($$renderer, {
						buttonClassName: "toolbar-item dialog-dropdown",
						buttonLabel: currentLabel,
						buttonAriaLabel: "Insert specialized editor node",
						buttonIconClassName: "",
						target: modalDiv,
						children: ($$renderer) => {
							$$renderer.push(`<!--[-->`);
							const each_array = ensure_array_like(LAYOUTS);
							for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
								let layout = each_array[$$index];
								DropDownItem($$renderer, {
									class: `item ${currentLabel === layout.label ? "active dropdown-item-active" : ""}`,
									onclick: () => {
										handleClick(layout.label, layout.value);
									},
									children: ($$renderer) => {
										$$renderer.push(`<span class="text">${escape_html(layout.label)}</span>`);
									},
									$$slots: { default: true }
								});
							}
							$$renderer.push(`<!--]-->`);
						},
						$$slots: { default: true }
					});
					$$renderer.push(`<!----> <div class="DialogActions"><button type="button" data-test-id="image-modal-file-upload-btn" class="Button__root">Insert</button></div></div></div>`);
				},
				$$slots: { default: true }
			});
		}
		do {
			$$settled = true;
			$$inner_renderer = $$renderer.copy();
			$$render_inner($$inner_renderer);
		} while (!$$settled);
		$$renderer.subsume($$inner_renderer);
		if ($$store_subs) unsubscribe_stores($$store_subs);
		bind_props($$props, { open });
	});
}
//#endregion
//#region node_modules/svelte-lexical/dist/core/initializeEditor.js
var HISTORY_MERGE_OPTIONS = { tag: Wn };
function initializeEditor(editor, initialEditorState) {
	if (initialEditorState === null) return;
	else if (initialEditorState === void 0) editor.update(() => {
		const root = Do();
		if (root.isEmpty()) {
			const paragraph = ji();
			root.append(paragraph);
			const activeElement = Q$5 ? document.activeElement : null;
			if (jr() !== null || activeElement !== null && activeElement === editor.getRootElement()) paragraph.select();
		}
	}, HISTORY_MERGE_OPTIONS);
	else if (initialEditorState !== null) switch (typeof initialEditorState) {
		case "string": {
			const parsedEditorState = editor.parseEditorState(initialEditorState);
			editor.setEditorState(parsedEditorState, HISTORY_MERGE_OPTIONS);
			break;
		}
		case "object":
			editor.setEditorState(initialEditorState, HISTORY_MERGE_OPTIONS);
			break;
		case "function": editor.update(() => {
			if (Do().isEmpty()) initialEditorState(editor);
		}, HISTORY_MERGE_OPTIONS);
	}
}
//#endregion
//#region node_modules/svelte-lexical/dist/core/editorExtensions.js
function initializeExtensions(editor) {
	editor.extensions = {};
}
//#endregion
//#region node_modules/svelte-lexical/dist/core/Composer.svelte
function Composer($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		var $$store_subs;
		let { initialConfig, children } = $$props;
		const { theme, namespace, nodes, onError, editorState: initialEditorState, editable, html } = initialConfig;
		const editor = Qi({
			editable,
			html,
			namespace,
			nodes,
			onError: (error) => onError(error, editor),
			theme
		});
		initializeEditor(editor, initialEditorState);
		initializeExtensions(editor);
		setEditor(editor);
		const isEditable = writable(editable !== void 0 ? editable : true);
		setContext("isEditable", isEditable);
		const historyState = w$1();
		setHistoryStateContext(historyState);
		createSharedEditorContext();
		function getEditor() {
			return editor;
		}
		function getHistoryState() {
			return historyState;
		}
		children?.($$renderer);
		$$renderer.push(`<!---->`);
		if ($$store_subs) unsubscribe_stores($$store_subs);
		bind_props($$props, {
			getEditor,
			getHistoryState
		});
	});
}
//#endregion
//#region src/lib/components/textEditor/linkButton/ButtonLinkComponent.svelte
function ButtonLinkComponent($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { $$slots, $$events, ...props } = $$props;
		const editor = getEditor();
		let open = false;
		let url = derived(() => props.url);
		let text = derived(() => props.text);
		function save() {
			editor.update(() => {
				const node = wo(props.key);
				if (node) node.setData(url(), text());
			});
			open = false;
		}
		let $$settled = true;
		let $$inner_renderer;
		function $$render_inner($$renderer) {
			if (!editor.isEditable()) {
				$$renderer.push("<!--[0-->");
				Button($$renderer, {
					href: props.url,
					target: "_blank",
					children: ($$renderer) => {
						$$renderer.push(`<!---->${escape_html(props.text)}`);
					},
					$$slots: { default: true }
				});
			} else {
				$$renderer.push("<!--[-1-->");
				if (Popover) {
					$$renderer.push("<!--[-->");
					Popover($$renderer, {
						get open() {
							return open;
						},
						set open($$value) {
							open = $$value;
							$$settled = false;
						},
						children: ($$renderer) => {
							{
								function child($$renderer, { props: cProps }) {
									Button($$renderer, spread_props([
										{ variant: "outline" },
										cProps,
										{
											target: "_blank",
											children: ($$renderer) => {
												$$renderer.push(`<!---->${escape_html(props.text)}`);
											},
											$$slots: { default: true }
										}
									]));
								}
								if (Popover_trigger) {
									$$renderer.push("<!--[-->");
									Popover_trigger($$renderer, {
										child,
										$$slots: { child: true }
									});
									$$renderer.push("<!--]-->");
								} else {
									$$renderer.push("<!--[!-->");
									$$renderer.push("<!--]-->");
								}
							}
							$$renderer.push(` `);
							if (Popover_content) {
								$$renderer.push("<!--[-->");
								Popover_content($$renderer, {
									children: ($$renderer) => {
										if (Field) {
											$$renderer.push("<!--[-->");
											Field($$renderer, {
												class: "my-2",
												children: ($$renderer) => {
													if (Field_label) {
														$$renderer.push("<!--[-->");
														Field_label($$renderer, {
															for: "name",
															children: ($$renderer) => {
																$$renderer.push(`<!---->Button Text`);
															},
															$$slots: { default: true }
														});
														$$renderer.push("<!--]-->");
													} else {
														$$renderer.push("<!--[!-->");
														$$renderer.push("<!--]-->");
													}
													$$renderer.push(` `);
													Input($$renderer, {
														id: "name",
														type: "text",
														get value() {
															return text();
														},
														set value($$value) {
															text($$value);
															$$settled = false;
														}
													});
													$$renderer.push(`<!---->`);
												},
												$$slots: { default: true }
											});
											$$renderer.push("<!--]-->");
										} else {
											$$renderer.push("<!--[!-->");
											$$renderer.push("<!--]-->");
										}
										$$renderer.push(` `);
										if (Field) {
											$$renderer.push("<!--[-->");
											Field($$renderer, {
												class: "my-2",
												children: ($$renderer) => {
													if (Field_label) {
														$$renderer.push("<!--[-->");
														Field_label($$renderer, {
															for: "name",
															children: ($$renderer) => {
																$$renderer.push(`<!---->Url`);
															},
															$$slots: { default: true }
														});
														$$renderer.push("<!--]-->");
													} else {
														$$renderer.push("<!--[!-->");
														$$renderer.push("<!--]-->");
													}
													$$renderer.push(` `);
													Input($$renderer, {
														id: "name",
														type: "text",
														get value() {
															return url();
														},
														set value($$value) {
															url($$value);
															$$settled = false;
														}
													});
													$$renderer.push(`<!---->`);
												},
												$$slots: { default: true }
											});
											$$renderer.push("<!--]-->");
										} else {
											$$renderer.push("<!--[!-->");
											$$renderer.push("<!--]-->");
										}
										$$renderer.push(` `);
										Button($$renderer, {
											onclick: save,
											children: ($$renderer) => {
												$$renderer.push(`<!---->Save`);
											},
											$$slots: { default: true }
										});
										$$renderer.push(`<!---->`);
									},
									$$slots: { default: true }
								});
								$$renderer.push("<!--]-->");
							} else {
								$$renderer.push("<!--[!-->");
								$$renderer.push("<!--]-->");
							}
						},
						$$slots: { default: true }
					});
					$$renderer.push("<!--]-->");
				} else {
					$$renderer.push("<!--[!-->");
					$$renderer.push("<!--]-->");
				}
			}
			$$renderer.push(`<!--]-->`);
		}
		do {
			$$settled = true;
			$$inner_renderer = $$renderer.copy();
			$$render_inner($$inner_renderer);
		} while (!$$settled);
		$$renderer.subsume($$inner_renderer);
	});
}
//#endregion
//#region src/lib/components/textEditor/linkButton/ButtonLinkNode.ts
function $createButtonLinkNode(url, text) {
	return new ButtonLinkNode(url, text);
}
var ButtonLinkNode = class ButtonLinkNode extends Ai {
	__url;
	__text;
	static getType() {
		return "button-link";
	}
	static clone(node) {
		return new ButtonLinkNode(node.__url, node.__text, node.__key);
	}
	constructor(url, text, key) {
		super(key);
		this.__url = url;
		this.__text = text;
	}
	createDOM() {
		return document.createElement("span");
	}
	updateDOM() {
		return false;
	}
	exportDOM() {
		const wrapper = document.createElement("span");
		const link = document.createElement("a");
		link.href = this.__url;
		link.target = "_blank";
		link.rel = "noopener noreferrer";
		link.textContent = this.__text;
		link.className = cn$3("mx-2", buttonVariants({ variant: "outline" }));
		wrapper.appendChild(link);
		return { element: wrapper };
	}
	static importDOM() {
		return {};
	}
	static importJSON(serializedNode) {
		return $createButtonLinkNode(serializedNode.url, serializedNode.text).updateFromJSON(serializedNode);
	}
	exportJSON() {
		return {
			...super.exportJSON(),
			url: this.__url,
			text: this.__text
		};
	}
	setData(url, text) {
		const writable = this.getWritable();
		writable.__url = url;
		writable.__text = text;
	}
	decorate() {
		return {
			componentClass: ButtonLinkComponent,
			updateProps: (props) => {
				props.text = this.__text;
				props.url = this.__url;
				props.key = this.__key;
			}
		};
	}
};
//#endregion
//#region src/lib/components/textEditor/image/ImageComponent.svelte
function ImageComponent($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { $$slots, $$events, ...props } = $$props;
		const editor = getEditor();
		let open = false;
		let url = derived(() => props.url);
		let caption = derived(() => props.caption);
		let wrapMode = derived(() => props.wrapMode);
		let size = derived(() => props.size);
		function save() {
			editor.update(() => {
				const node = wo(props.key);
				if (node) node.setData(url(), caption(), wrapMode(), size());
			});
			open = false;
		}
		let imageRef = null;
		let $$settled = true;
		let $$inner_renderer;
		function $$render_inner($$renderer) {
			$$renderer.push(`<img${attr("src", props.url)}${attr("alt", props.caption)}${attr_class(clsx(cn$2("m-2", {
				"left-image": wrapMode() === "left",
				"inline-image": wrapMode() === "inline",
				"right-image": wrapMode() === "right"
			})), "svelte-z5bdq9")}${attr_style(`width: ${size().width}px; height: ${size().height}px;`)} draggable="false" onerror="this.__e=event"/> `);
			if (editor.isEditable()) $$renderer.push(`<!--[0--><button class="resize-handle svelte-z5bdq9" aria-label="Resize image"></button>`);
			else $$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--]--> `);
			if (Popover) {
				$$renderer.push("<!--[-->");
				Popover($$renderer, {
					get open() {
						return open;
					},
					set open($$value) {
						open = $$value;
						$$settled = false;
					},
					children: ($$renderer) => {
						if (Popover_trigger) {
							$$renderer.push("<!--[-->");
							Popover_trigger($$renderer, { disabled: !editor.isEditable() });
							$$renderer.push("<!--]-->");
						} else {
							$$renderer.push("<!--[!-->");
							$$renderer.push("<!--]-->");
						}
						$$renderer.push(` `);
						if (Popover_content) {
							$$renderer.push("<!--[-->");
							Popover_content($$renderer, {
								customAnchor: imageRef,
								side: "right",
								children: ($$renderer) => {
									if (Field) {
										$$renderer.push("<!--[-->");
										Field($$renderer, {
											class: "my-2",
											children: ($$renderer) => {
												if (Field_label) {
													$$renderer.push("<!--[-->");
													Field_label($$renderer, {
														for: "name",
														children: ($$renderer) => {
															$$renderer.push(`<!---->Caption`);
														},
														$$slots: { default: true }
													});
													$$renderer.push("<!--]-->");
												} else {
													$$renderer.push("<!--[!-->");
													$$renderer.push("<!--]-->");
												}
												$$renderer.push(` `);
												Input($$renderer, {
													id: "name",
													type: "text",
													get value() {
														return caption();
													},
													set value($$value) {
														caption($$value);
														$$settled = false;
													}
												});
												$$renderer.push(`<!---->`);
											},
											$$slots: { default: true }
										});
										$$renderer.push("<!--]-->");
									} else {
										$$renderer.push("<!--[!-->");
										$$renderer.push("<!--]-->");
									}
									$$renderer.push(` `);
									if (Field) {
										$$renderer.push("<!--[-->");
										Field($$renderer, {
											class: "my-2",
											children: ($$renderer) => {
												if (Field_label) {
													$$renderer.push("<!--[-->");
													Field_label($$renderer, {
														for: "name",
														children: ($$renderer) => {
															$$renderer.push(`<!---->Url`);
														},
														$$slots: { default: true }
													});
													$$renderer.push("<!--]-->");
												} else {
													$$renderer.push("<!--[!-->");
													$$renderer.push("<!--]-->");
												}
												$$renderer.push(` `);
												Input($$renderer, {
													id: "name",
													type: "text",
													get value() {
														return url();
													},
													set value($$value) {
														url($$value);
														$$settled = false;
													}
												});
												$$renderer.push(`<!---->`);
											},
											$$slots: { default: true }
										});
										$$renderer.push("<!--]-->");
									} else {
										$$renderer.push("<!--[!-->");
										$$renderer.push("<!--]-->");
									}
									$$renderer.push(` `);
									if (Field) {
										$$renderer.push("<!--[-->");
										Field($$renderer, {
											class: "my-2",
											children: ($$renderer) => {
												if (Field_label) {
													$$renderer.push("<!--[-->");
													Field_label($$renderer, {
														for: "name",
														children: ($$renderer) => {
															$$renderer.push(`<!---->Float mode`);
														},
														$$slots: { default: true }
													});
													$$renderer.push("<!--]-->");
												} else {
													$$renderer.push("<!--[!-->");
													$$renderer.push("<!--]-->");
												}
												$$renderer.push(` `);
												if (Radio_group) {
													$$renderer.push("<!--[-->");
													Radio_group($$renderer, {
														get value() {
															return wrapMode();
														},
														set value($$value) {
															wrapMode($$value);
															$$settled = false;
														},
														children: ($$renderer) => {
															$$renderer.push(`<div class="flex items-center space-x-2">`);
															if (Radio_group_item) {
																$$renderer.push("<!--[-->");
																Radio_group_item($$renderer, {
																	value: "left",
																	id: "r1"
																});
																$$renderer.push("<!--]-->");
															} else {
																$$renderer.push("<!--[!-->");
																$$renderer.push("<!--]-->");
															}
															$$renderer.push(` `);
															Label($$renderer, {
																for: "r1",
																children: ($$renderer) => {
																	$$renderer.push(`<!---->Left`);
																},
																$$slots: { default: true }
															});
															$$renderer.push(`<!----></div> <div class="flex items-center space-x-2">`);
															if (Radio_group_item) {
																$$renderer.push("<!--[-->");
																Radio_group_item($$renderer, {
																	value: "inline",
																	id: "r2"
																});
																$$renderer.push("<!--]-->");
															} else {
																$$renderer.push("<!--[!-->");
																$$renderer.push("<!--]-->");
															}
															$$renderer.push(` `);
															Label($$renderer, {
																for: "r2",
																children: ($$renderer) => {
																	$$renderer.push(`<!---->Inline`);
																},
																$$slots: { default: true }
															});
															$$renderer.push(`<!----></div> <div class="flex items-center space-x-2">`);
															if (Radio_group_item) {
																$$renderer.push("<!--[-->");
																Radio_group_item($$renderer, {
																	value: "right",
																	id: "r3"
																});
																$$renderer.push("<!--]-->");
															} else {
																$$renderer.push("<!--[!-->");
																$$renderer.push("<!--]-->");
															}
															$$renderer.push(` `);
															Label($$renderer, {
																for: "r3",
																children: ($$renderer) => {
																	$$renderer.push(`<!---->Right`);
																},
																$$slots: { default: true }
															});
															$$renderer.push(`<!----></div>`);
														},
														$$slots: { default: true }
													});
													$$renderer.push("<!--]-->");
												} else {
													$$renderer.push("<!--[!-->");
													$$renderer.push("<!--]-->");
												}
											},
											$$slots: { default: true }
										});
										$$renderer.push("<!--]-->");
									} else {
										$$renderer.push("<!--[!-->");
										$$renderer.push("<!--]-->");
									}
									$$renderer.push(` `);
									Button($$renderer, {
										onclick: save,
										children: ($$renderer) => {
											$$renderer.push(`<!---->Save`);
										},
										$$slots: { default: true }
									});
									$$renderer.push(`<!---->`);
								},
								$$slots: { default: true }
							});
							$$renderer.push("<!--]-->");
						} else {
							$$renderer.push("<!--[!-->");
							$$renderer.push("<!--]-->");
						}
					},
					$$slots: { default: true }
				});
				$$renderer.push("<!--]-->");
			} else {
				$$renderer.push("<!--[!-->");
				$$renderer.push("<!--]-->");
			}
		}
		do {
			$$settled = true;
			$$inner_renderer = $$renderer.copy();
			$$render_inner($$inner_renderer);
		} while (!$$settled);
		$$renderer.subsume($$inner_renderer);
	});
}
//#endregion
//#region src/lib/components/textEditor/image/ImageNode.ts
function $createImageNode(url, text, wrapMode, size) {
	return new ImageNode(url, text, wrapMode, size);
}
var ImageNode = class ImageNode extends Ai {
	__url;
	__caption;
	__wrapMode;
	__size;
	static getType() {
		return "image-node";
	}
	static clone(node) {
		return new ImageNode(node.__url, node.__caption, node.__wrapMode, node.__size, node.__key);
	}
	constructor(url, text, wrapMode, size, key) {
		super(key);
		this.__url = url;
		this.__caption = text;
		this.__wrapMode = wrapMode;
		this.__size = size;
	}
	createDOM() {
		const span = document.createElement("span");
		span.style.display = "inline-flex";
		span.style.position = "relative";
		return span;
	}
	updateDOM() {
		return false;
	}
	static importJSON(serializedNode) {
		return $createImageNode(serializedNode.url, serializedNode.caption, serializedNode.wrapMode, serializedNode.size).updateFromJSON(serializedNode);
	}
	exportDOM() {
		const span = document.createElement("span");
		span.style.display = "inline-flex";
		span.style.position = "relative";
		const img = document.createElement("img");
		img.src = this.__url;
		img.alt = this.__caption;
		img.width = this.__size.width;
		img.height = this.__size.height;
		img.style.width = `${this.__size.width}px`;
		img.style.height = `${this.__size.height}px`;
		img.draggable = false;
		img.classList.add("m-2");
		switch (this.__wrapMode) {
			case "left":
				img.classList.add("left-image");
				break;
			case "inline":
				img.classList.add("inline-image");
				break;
			case "right": img.classList.add("right-image");
		}
		span.append(img);
		return { element: span };
	}
	static importDOM() {
		return { img: (node) => {
			console.log(node.tagName);
			if (node.tagName === "IMG") return {
				conversion: (element) => {
					const img = element;
					let wrapMode = "inline";
					if (img.classList.contains("left-image")) wrapMode = "left";
					if (img.classList.contains("right-image")) wrapMode = "right";
					const size = {
						width: img.width,
						height: img.height
					};
					return { node: $createImageNode(img.src, img.alt, wrapMode, size) };
				},
				priority: 1
			};
			return null;
		} };
	}
	exportJSON() {
		return {
			...super.exportJSON(),
			url: this.__url,
			caption: this.__caption,
			wrapMode: this.__wrapMode,
			size: this.__size
		};
	}
	setData(url, text, wrapMode, size) {
		const writable = this.getWritable();
		writable.__url = url;
		writable.__caption = text;
		writable.__wrapMode = wrapMode;
		writable.__size = size;
	}
	decorate() {
		return {
			componentClass: ImageComponent,
			updateProps: (props) => {
				props.caption = this.__caption;
				props.url = this.__url;
				props.wrapMode = this.__wrapMode;
				props.size = this.__size;
				props.key = this.__key;
			}
		};
	}
};
//#endregion
//#region src/lib/components/textEditor/columnLayout/ColumnLayoutNode.ts
var ColumnLayoutNode = class ColumnLayoutNode extends Ei {
	__columns;
	static getType() {
		return "column-layout";
	}
	static clone(node) {
		return new ColumnLayoutNode(node.__columns, node.__key);
	}
	static importJSON(serializedNode) {
		return new ColumnLayoutNode(serializedNode.columns);
	}
	constructor(columns = 2, key) {
		super(key);
		this.__columns = Math.max(1, Math.floor(columns));
	}
	exportJSON() {
		return {
			...super.exportJSON(),
			type: "column-layout",
			version: 1,
			columns: this.__columns
		};
	}
	getColumns() {
		return this.getLatest().__columns;
	}
	setColumns(columns) {
		this.getWritable().__columns = Math.max(1, Math.floor(columns));
		return this;
	}
	createDOM() {
		const dom = document.createElement("div");
		dom.className = "column-layout border";
		console.log(this.__columns);
		dom.style.setProperty("--column-layout-columns", String(this.__columns));
		return dom;
	}
	static importDOM() {
		return { div: (node) => {
			console.log(node.style.getPropertyValue("column-count"));
			if (node.tagName === "DIV" && node.style.getPropertyValue("column-count")) return {
				conversion: (element) => {
					return { node: $createColumnLayoutNode(Number(element.style.getPropertyValue("column-count") || 1)) };
				},
				priority: 4
			};
			return null;
		} };
	}
	exportDOM() {
		const dom = document.createElement("div");
		dom.className = "column-layout";
		console.log(this.__columns);
		dom.style.setProperty("--column-layout-columns", String(this.__columns));
		return { element: dom };
	}
	updateDOM(prevNode, dom) {
		if (prevNode.__columns !== this.__columns) dom.style.setProperty("--column-layout-columns", String(this.__columns));
		return false;
	}
	isInline() {
		return true;
	}
};
function $createColumnLayoutNode(columns = 2) {
	const node = new ColumnLayoutNode(columns);
	console.log("in");
	node.append(ji());
	return node;
}
//#endregion
export { ListPlugin as $, FloatingLinkEditorPlugin as A, St$1 as B, Divider as C, TablePlugin as D, OnChangePlugin as E, N as F, it$2 as G, Ye as H, w as I, ot$1 as J, kt$1 as K, Ae as L, AutoLinkPlugin as M, insertTable as N, ColumnLayoutPlugin as O, LayoutItemNode as P, HorizontalRuleNode as Q, Ee as R, ItalicButton as S, BlockFormatDropDown as T, Ze as U, We as V, at$1 as W, ContentEditable as X, vt$1 as Y, HorizontalRulePlugin as Z, InsertDropDown as _, Composer as a, getActiveEditor as at, StrikethroughButton as b, InsertLink_1 as c, g$2 as ct, NumberDropDrownItem as d, Nr as dt, le as et, BulletDropDrownItem as f, Qi as ft, FontFamilyDropDown as g, FontSizeDropDown as h, jr as ht, ButtonLinkNode as i, Pt$2 as it, LinkPlugin as j, LayoutContainerNode as k, InsertHRDropDownItem as l, U$2 as lt, ParagraphDropDownItem as m, Xr as mt, ColumnLayoutNode as n, HistoryPlugin as nt, InsertColumnsDialog as o, getEditor as ot, HeadingDropDownItem as p, Rn$1 as pt, mn as q, ImageNode as r, RichTextPlugin as rt, InsertColumnLayoutDropDownItem as s, Jt$3 as st, $createColumnLayoutNode as t, ne as tt, StateStoreRichTextUpdator as u, Lo as ut, DropDownAlign as v, BoldButton as w, UnderlineButton as x, FormatCodeButton as y, Lt$1 as z };

//# sourceMappingURL=ColumnLayoutNode.js.map