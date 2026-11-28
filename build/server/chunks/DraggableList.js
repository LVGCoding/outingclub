import { a as bind_props, c as ensure_array_like } from "./server2.js";
import "./index-server2.js";
import { n as cn } from "./utils.js";
//#region src/lib/components/draggableList/DraggableList.svelte
function DraggableList($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { items = void 0, card, updated: onChange, handelOffest = 0, width = 100 } = $$props;
		let dragIndex = null;
		let dragItem = null;
		let disabled = false;
		let hoverItemIndex = null;
		let startDragIndex = null;
		let draggable = false;
		let yPos = 300;
		if (dragIndex !== null && dragItem) {
			$$renderer.push("<!--[0-->");
			card($$renderer, {
				item: dragItem,
				index: dragIndex,
				handelProps: { class: "cursor-grab" },
				cardProps: {
					style: `top:${yPos}px; pointer-events: none; width:${width}px;`,
					class: `fixed`
				}
			});
			$$renderer.push(`<!---->`);
		} else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--> <!--[-->`);
		const each_array = ensure_array_like(items);
		for (let i = 0, $$length = each_array.length; i < $$length; i++) {
			let item = each_array[i];
			card($$renderer, {
				item: items[i],
				index: i,
				handelProps: {
					onmousedown: () => {
						if (disabled) return;
						draggable = true;
					},
					onmouseup: () => {
						draggable = false;
					},
					class: "cursor-grab"
				},
				cardProps: {
					ondragstart: (e) => {
						e.stopPropagation();
						startDragIndex = i;
						dragIndex = i;
						yPos = e.clientY + window.scrollY + handelOffest;
						dragItem = item;
					},
					ondragover: (e) => {
						e.stopPropagation();
						hoverItemIndex = i;
					},
					ondrag: (e) => {
						e.stopPropagation();
						yPos = e.clientY + window.scrollY + handelOffest;
					},
					ondragend: async (e) => {
						e.stopPropagation();
						draggable = false;
						dragIndex = null;
						hoverItemIndex = null;
						dragItem = null;
						startDragIndex = null;
						if (onChange) {
							const toUpdate = [];
							for (let i = Math.min(hoverItemIndex ?? 0, startDragIndex ?? 0); i < items.length; i++) toUpdate.push({
								id: items[i].id,
								order: i
							});
							disabled = true;
							await onChange(toUpdate);
							disabled = false;
						}
					},
					draggable: draggable ? "true" : "false",
					class: cn("select-none", dragIndex === i ? "opacity-0" : "")
				}
			});
			$$renderer.push(`<!---->`);
		}
		$$renderer.push(`<!--]-->`);
		bind_props($$props, { items });
	});
}
//#endregion
export { DraggableList as t };

//# sourceMappingURL=DraggableList.js.map