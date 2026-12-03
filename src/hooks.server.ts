import { building } from '$app/env';
import { ORIGIN } from '$app/env/private';
import { auth } from '#lib/server/auth';
import { svelteKitHandler } from 'better-auth/svelte-kit';
import { sequence, type Handle } from '@sveltejs/kit/hooks';
import { handleUploads } from '#lib/server/uploads';

// Send www.outing.org (or any other host alias) to the canonical ORIGIN. SvelteKit rejects form
// posts and remote-function calls whose Origin header doesn't match ORIGIN with a 403, so pages
// must only ever be used from that one address. adapter-node rewrites event.url to ORIGIN, so the
// real host has to be read from the request headers.
const handleCanonicalHost: Handle = async ({ event, resolve }) => {
	const headers = event.request.headers;
	const host = (headers.get('x-forwarded-host') ?? headers.get('host') ?? '')
		.split(',')[0]
		.trim()
		.toLowerCase();
	const canonical = new URL(ORIGIN);

	if (host.startsWith('www.') && host.slice(4) === canonical.host) {
		return new Response(null, {
			status: 308,
			headers: { location: new URL(event.url.pathname + event.url.search, canonical).href }
		});
	}
	return resolve(event);
};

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

// Uploads run before auth so serving an image doesn't trigger a session lookup.
export const handle: Handle = sequence(handleCanonicalHost, handleUploads, handleBetterAuth);
