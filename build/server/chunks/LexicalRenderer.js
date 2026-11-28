import { b as html } from "./server2.js";
//#region src/lib/components/textEditor/LexicalRenderer.svelte
function LexicalRenderer($$renderer, $$props) {
	let { content } = $$props;
	$$renderer.push(`<div class="editorStyle editor-shell svelte-lexical text-foreground! svelte-p19aay">${html(content)}</div>`);
}
//#endregion
export { LexicalRenderer as t };

//# sourceMappingURL=LexicalRenderer.js.map