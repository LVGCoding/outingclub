import { a as bind_props } from "./server2.js";
import { n as Input } from "./label.js";
import parsePhoneNumber from "libphonenumber-js";
//#region src/lib/components/PhoneNumberInput.svelte
function PhoneNumberInput($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { value = void 0, onchange } = $$props;
		Input($$renderer, {
			value,
			onchange: (e) => {
				console.log("in");
				const phoneNumber = parsePhoneNumber(e.currentTarget.value, { defaultCallingCode: "US" });
				value = phoneNumber?.formatInternational();
				console.log(phoneNumber?.formatInternational());
				if (onchange) onchange(e);
			}
		});
		bind_props($$props, { value });
	});
}
//#endregion
export { PhoneNumberInput as t };

//# sourceMappingURL=PhoneNumberInput.js.map