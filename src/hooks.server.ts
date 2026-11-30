import { building } from '$app/env';
import { auth } from '#lib/server/auth';
import { svelteKitHandler } from 'better-auth/svelte-kit';
import { sequence, type Handle } from '@sveltejs/kit/hooks';
import { handleUploads } from '#lib/server/uploads';

const handleBetterAuth: Handle = async ({ event, resolve }) => {
	// Public Drive files (images/PDFs) don't need the visitor's session.
	if (event.url.pathname.startsWith('/drive/')) {
		return resolve(event);
	}

	const session = await auth.api.getSession({ headers: event.request.headers });

	if (session) {
		event.locals.session = session.session;
		event.locals.user = session.user;
	}

	return svelteKitHandler({ event, resolve, auth, building });
};

// Uploads run first so serving an image doesn't trigger a session lookup.
export const handle: Handle = sequence(handleUploads, handleBetterAuth);
