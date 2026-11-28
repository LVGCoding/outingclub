/**
 * Card sidebar colors, taken from the old outing.org site so every card on the
 * new site uses the same small palette.
 */
export const CARD_COLORS = [
	{ name: 'Green', value: '#007700' },
	{ name: 'Blue', value: '#3366dd' },
	{ name: 'Light blue', value: '#5599dd' },
	{ name: 'Brown', value: '#a52a2a' },
	{ name: 'Orange', value: '#dd5500' }
] as const;

export type CardColor = (typeof CARD_COLORS)[number]['value'];

export const DEFAULT_CARD_COLOR: CardColor = '#007700';
/** Sidebar for PDF cards (the old site's "large section" blue). */
export const PDF_CARD_COLOR: CardColor = '#3366dd';
/** Sidebar for bio cards (the old site's ".bio" blue). */
export const BIO_CARD_COLOR: CardColor = '#5599dd';

function parseHex(color: string): [number, number, number] | null {
	const hex = color.trim().replace(/^#/, '');
	if (/^[0-9a-f]{3}$/i.test(hex)) {
		return [0, 1, 2].map((i) => parseInt(hex[i] + hex[i], 16)) as [number, number, number];
	}
	if (/^[0-9a-f]{6}$/i.test(hex)) {
		return [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16)) as [number, number, number];
	}
	return null;
}

/**
 * Map any stored color (older cards used a free color picker) to the closest
 * palette color, so existing pages match without migrating saved content.
 */
export function cardColor(color: string | undefined | null): CardColor {
	if (!color) return DEFAULT_CARD_COLOR;
	const exact = CARD_COLORS.find((c) => c.value === color.toLowerCase());
	if (exact) return exact.value;

	const rgb = parseHex(color);
	if (!rgb) return DEFAULT_CARD_COLOR;

	let best: CardColor = DEFAULT_CARD_COLOR;
	let bestDistance = Infinity;
	for (const c of CARD_COLORS) {
		const [r, g, b] = parseHex(c.value)!;
		// "Redmean" weighted distance: a cheap approximation of perceived color difference.
		const rMean = (rgb[0] + r) / 2;
		const dr = rgb[0] - r;
		const dg = rgb[1] - g;
		const db = rgb[2] - b;
		const distance =
			(2 + rMean / 256) * dr * dr + 4 * dg * dg + (2 + (255 - rMean) / 256) * db * db;
		if (distance < bestDistance) {
			bestDistance = distance;
			best = c.value;
		}
	}
	return best;
}
