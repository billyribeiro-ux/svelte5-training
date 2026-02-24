/**
 * +layout.ts
 * Root layout load function demonstrating:
 * - Universal load function (runs on server + client)
 * - TypeScript with SvelteKit generated types
 * - Returning shared layout data accessible by all child pages
 */
import type { LayoutLoad } from './$types';

export const load: LayoutLoad = () => {
	return {
		siteName: 'Acme Corp',
		siteDescription: 'Lorem ipsum dolor sit amet — Build extraordinary products with our next-generation platform.'
	};
};