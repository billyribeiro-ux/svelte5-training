<!--
  +layout.svelte
  Root layout demonstrating:
  - $props with LayoutProps typing (SvelteKit 2.16+)
  - <svelte:head> for global SEO meta tags
  - <svelte:boundary> for top-level error handling with failed snippet
  - {@render children()} replacing deprecated <slot />
  - Global CSS reset and design tokens via scoped styles
  - ScrollProgress and Navbar as persistent layout elements
-->
<script lang="ts">
	import type { LayoutProps } from './$types';
	import ScrollProgress from '$lib/components/ScrollProgress.svelte';
	import Navbar from '$lib/components/Navbar.svelte';

	let { data, children }: LayoutProps = $props();
</script>

<svelte:head>
	<title>{data.siteName}</title>
	<meta name="description" content={data.siteDescription} />
	<meta name="viewport" content="width=device-width, initial-scale=1" />
	<meta charset="utf-8" />
	<link rel="preconnect" href="https://fonts.googleapis.com" />
	<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous" />
	<link
		href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;800&family=Sofia+Sans:wght@400;500;600;700&display=swap"
		rel="stylesheet"
	/>
</svelte:head>

<ScrollProgress />
<Navbar siteName={data.siteName} />

<svelte:boundary>
	{@render children()}

	{#snippet failed(error, reset)}
		<div class="error-boundary">
			<h2 class="error-boundary__title">Something went wrong</h2>
			<p class="error-boundary__message">
				{error instanceof Error ? error.message : 'An unexpected error occurred.'}
			</p>
			<button class="error-boundary__btn" onclick={reset}>Try again</button>
		</div>
	{/snippet}
</svelte:boundary>

<style>
	/*
	 * =====================================================================
	 * DESIGN TOKEN SYSTEM — CSS Custom Properties
	 * =====================================================================
	 *
	 * HOW IT WORKS:
	 * 1. :root defines the GLOBAL default palette — these are your site-wide
	 *    colors. Every component reads from these variables.
	 *
	 * 2. Each section component uses a LOCAL --section-* variable that
	 *    falls back to the global token, e.g.:
	 *      background: var(--section-bg, var(--color-bg));
	 *
	 * 3. To give ONE section a unique color, just set --section-* on that
	 *    section's wrapper in +page.svelte (or via a style prop). E.g.:
	 *
	 *      <Features --section-bg="#1a1a2e" --section-accent="oklch(70% 0.2 150)" />
	 *
	 *    This overrides ONLY that section — everything else stays default.
	 *
	 * 4. To change the ENTIRE site palette, just update the :root values
	 *    below. Every component will inherit the new colors automatically.
	 *
	 * TOKEN NAMING CONVENTION:
	 *   --color-bg            → page/section background
	 *   --color-bg-elevated   → cards, modals, elevated surfaces
	 *   --color-bg-subtle     → very faint tinted backgrounds (stats row, etc.)
	 *   --color-text-primary  → headings, high-emphasis text
	 *   --color-text-body     → body paragraphs, default text
	 *   --color-text-muted    → secondary labels, metadata, captions
	 *   --color-text-faint    → placeholder text, disabled states
	 *   --color-accent        → primary brand/accent color (buttons, highlights)
	 *   --color-accent-light  → lighter variant of accent (hover states, badges)
	 *   --color-accent-dark   → darker variant of accent (gradient start)
	 *   --color-border        → default border color (cards, dividers)
	 *   --color-border-accent → accent-tinted borders (hover, focus rings)
	 *   --color-success       → success states (form confirmations, etc.)
	 *
	 * SECTION-LEVEL OVERRIDE TOKENS (set on each <section> root element):
	 *   --section-bg           → section background (falls back to --color-bg)
	 *   --section-bg-elevated  → card/surface bg within the section
	 *   --section-bg-subtle    → very faint tinted bg within the section
	 *   --section-text-primary → heading color within the section
	 *   --section-text-body    → body text color within the section
	 *   --section-text-muted   → muted text within the section
	 *   --section-text-faint   → faint text within the section
	 *   --section-accent       → accent/brand color within the section
	 *   --section-accent-light → lighter accent within the section
	 *   --section-accent-dark  → darker accent within the section
	 *   --section-border       → border color within the section
	 *   --section-border-accent→ accent border within the section
	 *
	 * EXAMPLE — Making the Features section green-themed:
	 *   In +page.svelte, pass CSS custom properties as component props:
	 *
	 *     <Features
	 *       --section-accent="#22c55e"
	 *       --section-accent-light="#4ade80"
	 *       --section-accent-dark="#16a34a"
	 *       --section-bg-subtle="rgba(34, 197, 94, 0.03)"
	 *       --section-border-accent="rgba(34, 197, 94, 0.2)"
	 *     />
	 *
	 *   Svelte automatically applies these as inline style properties on the
	 *   component's root element, which cascade into all child elements.
	 *
	 * EXAMPLE — Making the Stats section blue-themed:
	 *
	 *     <Stats
	 *       --section-accent="#3b82f6"
	 *       --section-accent-light="#60a5fa"
	 *       --section-accent-dark="#2563eb"
	 *       --section-bg-subtle="rgba(59, 130, 246, 0.03)"
	 *     />
	 *
	 * =====================================================================
	 */
	:global(:root) {
		/* ── Background Tokens ─────────────────────────────────────────────
		 * These control the base background colors of the page and surfaces.
		 * --color-bg:           The main page background (darkest layer).
		 * --color-bg-elevated:  Cards, popups, modals — slightly lighter than bg.
		 *                       Uses a semi-transparent white so it works on any bg.
		 * --color-bg-subtle:    Very faint tinted backgrounds for alternating sections
		 *                       (e.g. Stats). Uses accent color at ~3% opacity.
		 */
		--color-bg: #0a0a14;
		--color-bg-elevated: rgba(241, 245, 249, 0.03);
		--color-bg-subtle: rgba(139, 92, 246, 0.03);

		/* ── Text Tokens ───────────────────────────────────────────────────
		 * Four-level text hierarchy from brightest to dimmest:
		 * --color-text-primary: Headings, hero text, stat values — highest contrast.
		 * --color-text-body:    Default body text — comfortable reading contrast.
		 * --color-text-muted:   Subheadings, descriptions, secondary info.
		 * --color-text-faint:   Placeholders, disclaimers, disabled labels.
		 */
		--color-text-primary: #f1f5f9;
		--color-text-body: #e2e8f0;
		--color-text-muted: #94a3b8;
		--color-text-faint: #64748b;

		/* ── Accent / Brand Tokens ─────────────────────────────────────────
		 * The accent color is used for buttons, links, highlights, gradients.
		 * Three shades allow for gradient construction:
		 *   background: linear-gradient(135deg, var(--color-accent-dark), var(--color-accent));
		 *
		 * --color-accent:       The primary brand color (purple #8b5cf6).
		 * --color-accent-light: Lighter variant for badges, soft backgrounds (#c4b5fd).
		 * --color-accent-dark:  Darker variant for gradient start points (#6366f1).
		 * --color-accent-extra: Third gradient stop, optional highlight (#a855f7).
		 */
		--color-accent: #8b5cf6;
		--color-accent-light: #c4b5fd;
		--color-accent-dark: #6366f1;
		--color-accent-extra: #a855f7;

		/* ── Border Tokens ─────────────────────────────────────────────────
		 * --color-border:        Default subtle border for cards and dividers.
		 * --color-border-accent: Accent-tinted border for hover/focus states.
		 */
		--color-border: rgba(148, 163, 184, 0.08);
		--color-border-accent: rgba(139, 92, 246, 0.2);

		/* ── Semantic Tokens ───────────────────────────────────────────────
		 * --color-success: Used for success confirmations (CTA form, checkmarks).
		 */
		--color-success: #22c55e;
	}

	:global(*) {
		margin: 0;
		padding: 0;
		box-sizing: border-box;
	}

	:global(html) {
		scroll-behavior: smooth;
	}

	:global(body) {
		font-family: 'Sofia Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
		background: var(--color-bg);
		color: var(--color-text-body);
		-webkit-font-smoothing: antialiased;
		-moz-osx-font-smoothing: grayscale;
		overflow-x: hidden;
	}

	:global(h1, h2, h3, h4, h5, h6) {
		font-family: 'Montserrat', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
	}

	:global(a) {
		color: inherit;
	}

	:global(button) {
		font-family: inherit;
	}

	.error-boundary {
		min-height: 60vh;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		padding: 2rem;
		text-align: center;
	}

	.error-boundary__title {
		font-size: 2rem;
		font-weight: 800;
		color: var(--color-text-primary);
		margin-bottom: 1rem;
	}

	.error-boundary__message {
		color: var(--color-text-muted);
		font-size: 1rem;
		margin-bottom: 2rem;
		max-width: 400px;
	}

	.error-boundary__btn {
		padding: 0.75rem 1.5rem;
		background: linear-gradient(135deg, var(--color-accent-dark), var(--color-accent));
		color: #fff;
		border: none;
		border-radius: 0.5rem;
		font-weight: 600;
		cursor: pointer;
		font-size: 0.9rem;
	}

	.error-boundary__btn:hover {
		filter: brightness(1.1);
	}
</style>