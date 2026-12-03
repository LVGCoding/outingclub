import { t as auth } from "../../../chunks/auth.js";
import { i as redirect, n as fail } from "../../../chunks/exports.js";
import { I as APIError } from "../../../chunks/factory.js";
//#region src/routes/login/+page.server.ts
var load = async (event) => {
	if (event.locals.user) return redirect(302, "/");
};
var actions = {
	signInEmail: async (event) => {
		const formData = await event.request.formData();
		const email = formData.get("email")?.toString() ?? "";
		const password = formData.get("password")?.toString() ?? "";
		try {
			await auth.api.signInEmail({ body: {
				email,
				password,
				callbackURL: "/auth/verification-success"
			} });
		} catch (error) {
			if (error instanceof APIError) return fail(400, {
				message: error.message || "Signin failed",
				form: "login"
			});
			return fail(500, {
				message: "Unexpected error",
				form: "login"
			});
		}
		const cookie = event.cookies.get("loggedInKorok");
		if (cookie) {
			event.cookies.delete("loggedInKorok", { path: "/" });
			return redirect(302, `/find?id=${cookie}`);
		} else return redirect(302, "/");
	},
	signUpEmail: async (event) => {
		const formData = await event.request.formData();
		const email = formData.get("email-reg")?.toString() ?? "";
		const password = formData.get("password-reg")?.toString() ?? "";
		const confpassword = formData.get("confirm-password-reg")?.toString() ?? "";
		const phoneNumber = formData.get("phone-reg")?.toString() ?? "";
		const firstName = formData.get("first-name-reg")?.toString() ?? "";
		const lastName = formData.get("last-name-reg")?.toString() ?? "";
		const yearJoined = formData.get("year-joined-reg")?.toString() ?? "";
		const emergencyName = formData.get("name-reg-emergency")?.toString() ?? "";
		const emergencyPhone = formData.get("phone-reg-emergency")?.toString() ?? "";
		if (firstName.length < 1) return fail(400, {
			message: "First name must be at least 1 character",
			form: "register"
		});
		if (lastName.length < 1) return fail(400, {
			message: "Last name must be at least 1 character",
			form: "register"
		});
		if (password.length < 8) return fail(400, {
			message: "Password must be at least 8 characters",
			form: "register"
		});
		if (password !== confpassword) return fail(400, {
			message: "Passwords do not match",
			form: "register"
		});
		try {
			await auth.api.signUpEmail({ body: {
				email,
				password,
				name: `${firstName} ${lastName}`,
				callbackURL: "/auth/verification-success",
				phoneNumber,
				yearJoined: Number(yearJoined),
				lastLogin: /* @__PURE__ */ new Date(),
				emergencyContact: emergencyName,
				emergencyContactNumber: emergencyPhone
			} });
		} catch (error) {
			if (error instanceof APIError) return fail(400, {
				message: error.message || "Registration failed",
				form: "register"
			});
			console.log(error);
			return fail(500, {
				message: "Unexpected error",
				form: "register"
			});
		}
		const cookie = event.cookies.get("loggedInKorok");
		if (cookie) {
			event.cookies.delete("loggedInKorok", { path: "/" });
			return redirect(302, `/find?id=${cookie}`);
		} else return redirect(302, "/");
	},
	signOut: async (event) => {
		await auth.api.signOut({ headers: event.request.headers });
		return redirect(302, "/login");
	}
};
//#endregion
export { actions, load };

//# sourceMappingURL=_page.server.ts.js.map