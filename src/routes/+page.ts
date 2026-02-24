/**
 * +page.ts
 * Page-specific load function demonstrating:
 * - PageLoad type from generated $types
 * - Accessing parent layout data via dependency tracking
 * - Returning page-specific data merged with layout data
 */
import type { PageLoad } from './$types';

export const load: PageLoad = () => {
	return {
		hero: {
			headline: 'Build something extraordinary',
			subheadline:
				'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam.'
		}
	};
};