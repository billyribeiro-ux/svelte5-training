<!--
  +error.svelte
  SvelteKit error page demonstrating:
  - $app/state module for reactive page state (SvelteKit 2.12+)
  - Accessing page.status and page.error
  - Runes-compatible reactivity (no $: syntax)
-->
<script lang="ts">
	import { page } from '$app/state';
</script>

<svelte:head>
	<title>Error {page.status}</title>
</svelte:head>

<div class="error-page">
	<h1 class="error-page__code">{page.status}</h1>
	<p class="error-page__message">{page.error?.message ?? 'Page not found'}</p>
	<a href="/" class="error-page__link">Return home</a>
</div>

<style>
	.error-page {
		min-height: 80svh;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		text-align: center;
		padding: 2rem clamp(1.5rem, 5vw, 3rem);
	}

	/* Error code gradient uses accent-dark → accent. Inherits from :root. */
	.error-page__code {
		font-size: clamp(4rem, 15vw, 8rem);
		font-weight: 800;
		background: linear-gradient(135deg, var(--color-accent-dark), var(--color-accent));
		-webkit-background-clip: text;
		-webkit-text-fill-color: transparent;
		background-clip: text;
		line-height: 1;
		margin-bottom: 1rem;
	}

	.error-page__message {
		color: var(--color-text-muted);
		font-size: clamp(1rem, 2.5vw, 1.25rem);
		margin-bottom: 2rem;
		max-width: 480px;
	}

	.error-page__link {
		display: inline-flex;
		padding: 0.75rem 2rem;
		min-height: 2.75rem;
		background: var(--color-bg-elevated);
		border: 1px solid color-mix(in srgb, var(--color-text-muted) 20%, transparent);
		border-radius: 0.5rem;
		color: var(--color-text-body);
		text-decoration: none;
		font-weight: 600;
		font-size: 0.9rem;
		transition: all 0.2s ease;
	}

	.error-page__link:hover {
		background: color-mix(in srgb, var(--color-accent) 10%, transparent);
		border-color: color-mix(in srgb, var(--color-accent) 30%, transparent);
	}
</style>
