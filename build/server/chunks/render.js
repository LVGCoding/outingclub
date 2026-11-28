import { F as N, I as w, L as Ae, P as LayoutItemNode, V as We, ct as g, et as le, ft as Qi, i as ButtonLinkNode, it as Pt, k as LayoutContainerNode, n as ColumnLayoutNode, q as mn, r as ImageNode, st as Jt, tt as ne } from "./ColumnLayoutNode.js";
import { JSDOM } from "jsdom";
//#region src/lib/components/textEditor/render.ts
var nodes = [
	le,
	ne,
	Pt,
	N,
	w,
	mn,
	We,
	Ae,
	Jt,
	LayoutContainerNode,
	LayoutItemNode,
	ButtonLinkNode,
	ImageNode,
	ColumnLayoutNode
];
var sharedDom;
function getDom() {
	sharedDom ??= new JSDOM("<!DOCTYPE html><html><body></body></html>");
	return sharedDom;
}
function renderLexical(content) {
	if (!content) return "";
	const dom = getDom();
	const previousWindow = globalThis.window;
	const previousDocument = globalThis.document;
	globalThis.window = dom.window;
	globalThis.document = dom.window.document;
	try {
		const editor = Qi({
			namespace: "lexical-ssr",
			nodes,
			editable: false,
			onError(error) {
				throw error;
			}
		});
		const editorState = editor.parseEditorState(content);
		editor.setEditorState(editorState);
		return editorState.read(() => {
			return g(editor, null);
		});
	} finally {
		globalThis.window = previousWindow;
		globalThis.document = previousDocument;
	}
}
//#endregion
export { renderLexical as t };

//# sourceMappingURL=render.js.map