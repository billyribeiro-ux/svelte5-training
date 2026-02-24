<!--
  Navbar.svelte
  Responsive navigation bar demonstrating:
  - $state for menu toggle
  - $derived for computed nav state
  - Class arrays (Svelte 5.16+) for conditional styling
  - @attach directive for click-outside behavior
  - Snippets for reusable nav link rendering
  - viewport reactive module import
-->
<script lang="ts">
	import { viewport } from '$lib/utils/viewport.svelte';
	import { DiamondsFourIcon } from 'phosphor-svelte';

	interface Props {
		siteName?: string;
	}

	let { siteName = 'Acme Corp' }: Props = $props();

	let mobileMenuOpen = $state(false);
	let navbarSolid = $derived(viewport.isScrolled);

	const navLinks: Array<{ href: string; label: string }> = [
		{ href: '#features', label: 'Features' },
		{ href: '#stats', label: 'Stats' },
		{ href: '#testimonials', label: 'Testimonials' },
		{ href: '#cta', label: 'Get Started' }
	];

	function closeMobileMenu(): void {
		mobileMenuOpen = false;
	}

	function clickOutside(node: HTMLElement) {
		function handleClick(event: MouseEvent) {
			if (!node.contains(event.target as Node)) {
				closeMobileMenu();
			}
		}

		document.addEventListener('click', handleClick, true);

		return () => {
			document.removeEventListener('click', handleClick, true);
		};
	}
</script>

{#snippet navLink(link: { href: string; label: string })}
	<a
		href={link.href}
		class="nav__link"
		onclick={closeMobileMenu}
	>
		{link.label}
	</a>
{/snippet}

<header
	class={[
		'navbar',
		navbarSolid && 'navbar--solid',
		mobileMenuOpen && 'navbar--menu-open'
	]}
	{@attach clickOutside}
>
	<div class="navbar__container">
		<a href="/" class="navbar__brand">
			<DiamondsFourIcon size={24} weight="fill" class="navbar__logo" aria-hidden="true" />
			<span class="navbar__name">{siteName}</span>
		</a>

		<nav class="navbar__nav" aria-label="Main navigation">
			{#each navLinks as link (link.href)}
				{@render navLink(link)}
			{/each}
		</nav>

		<button
			class="navbar__toggle"
			aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
			aria-expanded={mobileMenuOpen}
			onclick={() => (mobileMenuOpen = !mobileMenuOpen)}
		>
			<span class={['navbar__hamburger', mobileMenuOpen && 'navbar__hamburger--open']}></span>
		</button>

		{#if mobileMenuOpen}
			<nav class="navbar__mobile-nav" aria-label="Mobile navigation">
				{#each navLinks as link (link.href)}
					{@render navLink(link)}
				{/each}
			</nav>
		{/if}
	</div>
</header>

<style>
	.navbar {
		position: fixed;
		top: 0;
		left: 0;
		right: 0;
		z-index: 50;
		height: 4rem;
		display: flex;
		align-items: center;
		transition: background-color 0.3s ease, box-shadow 0.3s ease, backdrop-filter 0.3s ease;
	}

	/* Solid state uses the page background at 85% opacity for the frosted glass effect.
	 * This reads from --color-bg so it adapts if you change the global background. */
	.navbar--solid {
		background: color-mix(in srgb, var(--color-bg) 85%, transparent);
		backdrop-filter: blur(12px);
		box-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
	}

	.navbar__container {
		max-width: 1280px;
		width: 100%;
		margin: 0 auto;
		padding: 0 clamp(1.5rem, 5vw, 3rem);
		display: flex;
		align-items: center;
		justify-content: space-between;
		position: relative;
	}

	.navbar__brand {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		text-decoration: none;
		color: var(--color-text-primary);
		font-weight: 700;
		font-size: 1.25rem;
	}

	/* Navbar logo icon uses the global accent color. */
	:global(.navbar__logo) {
		color: var(--color-accent);
		font-size: 1.5rem;
	}

	.navbar__nav {
		display: none;
		gap: 2rem;
	}

	@media (min-width: 768px) {
		.navbar__nav {
			display: flex;
		}
	}

	.nav__link {
		color: var(--color-text-muted);
		text-decoration: none;
		font-size: 0.9rem;
		font-weight: 500;
		letter-spacing: 0.02em;
		transition: color 0.2s ease;
	}

	.nav__link:hover {
		color: var(--color-text-body);
	}

	.navbar__toggle {
		display: flex;
		align-items: center;
		justify-content: center;
		width: 2.5rem;
		height: 2.5rem;
		background: none;
		border: 1px solid color-mix(in srgb, var(--color-text-muted) 30%, transparent);
		border-radius: 0.5rem;
		cursor: pointer;
	}

	@media (min-width: 768px) {
		.navbar__toggle {
			display: none;
		}
	}

	.navbar__hamburger {
		display: block;
		width: 1.25rem;
		height: 2px;
		background: var(--color-text-body);
		position: relative;
		transition: background 0.2s ease;
	}

	.navbar__hamburger::before,
	.navbar__hamburger::after {
		content: '';
		position: absolute;
		left: 0;
		width: 100%;
		height: 2px;
		background: var(--color-text-body);
		transition: transform 0.2s ease;
	}

	.navbar__hamburger::before {
		top: -6px;
	}

	.navbar__hamburger::after {
		top: 6px;
	}

	.navbar__hamburger--open {
		background: transparent;
	}

	.navbar__hamburger--open::before {
		transform: translateY(6px) rotate(45deg);
	}

	.navbar__hamburger--open::after {
		transform: translateY(-6px) rotate(-45deg);
	}

	/* Mobile nav dropdown uses page bg at 95% for a frosted glass effect.
	 * Automatically adapts if you change --color-bg. */
	.navbar__mobile-nav {
		position: absolute;
		top: 100%;
		left: clamp(0.75rem, 3vw, 1.5rem);
		right: clamp(0.75rem, 3vw, 1.5rem);
		background: color-mix(in srgb, var(--color-bg) 95%, transparent);
		backdrop-filter: blur(16px);
		border: 1px solid color-mix(in srgb, var(--color-text-muted) 10%, transparent);
		border-radius: 0.75rem;
		padding: 1rem;
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
		margin-top: 0.5rem;
	}

	.navbar__mobile-nav .nav__link {
		padding: 0.75rem 1rem;
		border-radius: 0.5rem;
		display: block;
	}

	.navbar__mobile-nav .nav__link:hover {
		background: color-mix(in srgb, var(--color-accent) 10%, transparent);
	}
</style>