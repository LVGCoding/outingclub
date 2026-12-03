import { fail, redirect } from '@sveltejs/kit';
import type { Actions } from './$types';
import type { PageServerLoad } from './$types';
import { auth } from '#lib/server/auth';
import { APIError } from 'better-auth/api';

export const load: PageServerLoad = async (event) => {
	if (event.locals.user) {
		return redirect(302, '/');
	}
};

export const actions: Actions = {
	signInEmail: async (event) => {
		const formData = await event.request.formData();
		const email = formData.get('email')?.toString() ?? '';
		const password = formData.get('password')?.toString() ?? '';

		try {
			await auth.api.signInEmail({
				body: {
					email,
					password,
					callbackURL: '/auth/verification-success'
				}
			});
		} catch (error) {
			if (error instanceof APIError) {
				return fail(400, { message: error.message || 'Signin failed', form: 'login' as const });
			}
			return fail(500, { message: 'Unexpected error', form: 'login' as const });
		}

		const cookie = event.cookies.get('loggedInKorok');
		if (cookie) {
			event.cookies.delete('loggedInKorok', { path: '/' });
			return redirect(302, `/find?id=${cookie}`);
		} else {
			return redirect(302, '/');
		}
	},
	signUpEmail: async (event) => {
		const formData = await event.request.formData();
		const email = formData.get('email-reg')?.toString() ?? '';
		const password = formData.get('password-reg')?.toString() ?? '';
		const confpassword = formData.get('confirm-password-reg')?.toString() ?? '';

		const phoneNumber = formData.get('phone-reg')?.toString() ?? '';
		const firstName = formData.get('first-name-reg')?.toString() ?? '';
		const lastName = formData.get('last-name-reg')?.toString() ?? '';
		const yearJoined = formData.get('year-joined-reg')?.toString() ?? '';
		const emergencyName = formData.get('name-reg-emergency')?.toString() ?? '';
		const emergencyPhone = formData.get('phone-reg-emergency')?.toString() ?? '';
		if (firstName.length < 1) {
			return fail(400, {
				message: 'First name must be at least 1 character',
				form: 'register' as const
			});
		}
		if (lastName.length < 1) {
			return fail(400, {
				message: 'Last name must be at least 1 character',
				form: 'register' as const
			});
		}
		if (password.length < 8) {
			return fail(400, {
				message: 'Password must be at least 8 characters',
				form: 'register' as const
			});
		}
		if (password !== confpassword) {
			return fail(400, { message: 'Passwords do not match', form: 'register' as const });
		}

		try {
			await auth.api.signUpEmail({
				body: {
					email,
					password,
					name: `${firstName} ${lastName}`,
					callbackURL: '/auth/verification-success',
					phoneNumber: phoneNumber,
					yearJoined: Number(yearJoined),
					lastLogin: new Date(),
					emergencyContact: emergencyName,
					emergencyContactNumber: emergencyPhone
				}
			});
		} catch (error) {
			if (error instanceof APIError) {
				return fail(400, {
					message: error.message || 'Registration failed',
					form: 'register' as const
				});
			}
			console.log(error);
			return fail(500, { message: 'Unexpected error', form: 'register' as const });
		}
		const cookie = event.cookies.get('loggedInKorok');
		if (cookie) {
			event.cookies.delete('loggedInKorok', { path: '/' });
			return redirect(302, `/find?id=${cookie}`);
		} else {
			return redirect(302, '/');
		}
	},
	signOut: async (event) => {
		await auth.api.signOut({
			headers: event.request.headers
		});
		return redirect(302, '/login');
	}
};
