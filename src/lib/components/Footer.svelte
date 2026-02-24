<!--
  Footer.svelte
  Site footer demonstrating:
  - $props with typed interface for customizable content
  - Snippets for reusable link group rendering
  - {#each} with keyed blocks
  - Scoped styles with BEM naming
-->
<script lang="ts">
	import { DiamondsFourIcon } from 'phosphor-svelte';

	interface LinkGroup {
		title: string;
		links: Array<{ label: string; href: string }>;
	}

	interface Props {
		siteName?: string;
		year?: number;
	}

	let { siteName = 'Acme Corp', year = new Date().getFullYear() }: Props = $props();

	const linkGroups = $state.raw<LinkGroup[]>([
		{
			title: 'Product',
			links: [
				{ label: 'Features', href: '#features' },
				{ label: 'Pricing', href: '#' },
				{ label: 'Changelog', href: '#' },
				{ label: 'Documentation', href: '#' }
			]
		},
		{
			title: 'Company',
			links: [
				{ label: 'About', href: '#' },
				{ label: 'Blog', href: '#' },
				{ label: 'Careers', href: '#' },
				{ label: 'Contact', href: '#' }
			]
		},
		{
			title: 'Legal',
			links: [
				{ label: 'Privacy', href: '#' },
				{ label: 'Terms', href: '#' },
				{ label: 'Security', href: '#' }
			]
		}
	]);
</script>

{#snippet linkColumn(group: LinkGroup)}
	<div class="footer__group">
		<h3 class="footer__group-title">{group.title}</h3>
		<ul class="footer__list">
			{#each group.links as link (link.label)}
				<li><a href={link.href} class="footer__link">{link.label}</a></li>
			{/each}
		</ul>
	</div>
{/snippet}

<footer class="footer">
	<div class="footer__container">
		<div class="footer__top">
			<div class="footer__brand">
				<DiamondsFourIcon size={24} weight="fill" class="footer__logo" aria-hidden="true" />
				<span class="footer__name">{siteName}</span>
				<p class="footer__tagline">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Building the future of development.</p>
			</div>

			<div class="footer__links">
				{#each linkGroups as group (group.title)}
					{@render linkColumn(group)}
				{/each}
			</div>
		</div>

		<div class="footer__bottom">
			<p class="footer__copyright">© {year} {siteName}. All rights reserved.</p>
		</div>
	</div>
</footer>

<style>
	/* Footer uses a subtle border-top to separate from content above.
	 * Override --section-border to change the divider color. */
	.footer {
		padding: clamp(4rem, 8vw, 6rem) clamp(1.5rem, 5vw, 3rem) clamp(2rem, 4vw, 3rem);
		border-top: 1px solid var(--section-border, var(--color-border));
	}

	.footer__container {
		max-width: 1280px;
		width: 100%;
		margin: 0 auto;
	}

	.footer__top {
		display: grid;
		grid-template-columns: 1.5fr 2fr;
		gap: clamp(2rem, 5vw, 4rem);
		margin-bottom: clamp(2rem, 4vw, 3rem);
	}

	@media (max-width: 768px) {
		.footer__top {
			grid-template-columns: 1fr;
			gap: 2.5rem;
		}
	}

	.footer__brand {
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
	}

	/* Logo icon uses the accent color. Override --section-accent to change. */
	:global(.footer__logo) {
		color: var(--section-accent, var(--color-accent));
		font-size: 1.5rem;
	}

	.footer__name {
		font-size: 1.15rem;
		font-weight: 700;
		color: var(--section-text-primary, var(--color-text-primary));
	}

	.footer__tagline {
		color: var(--section-text-faint, var(--color-text-faint));
		font-size: 0.9rem;
		line-height: 1.6;
		max-width: 280px;
	}

	.footer__links {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 2rem;
	}

	@media (max-width: 640px) {
		.footer__links {
			grid-template-columns: repeat(2, 1fr);
		}
	}

	.footer__group-title {
		font-size: 0.8rem;
		font-weight: 600;
		text-transform: uppercase;
		letter-spacing: 0.08em;
		color: var(--section-text-muted, var(--color-text-muted));
		margin-bottom: 1rem;
	}

	.footer__list {
		list-style: none;
		padding: 0;
		margin: 0;
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
	}

	.footer__link {
		color: var(--section-text-faint, var(--color-text-faint));
		text-decoration: none;
		font-size: 0.9rem;
		transition: color 0.2s ease;
	}

	.footer__link:hover {
		color: var(--section-text-body, var(--color-text-body));
	}

	.footer__bottom {
		padding-top: 2rem;
		border-top: 1px solid var(--section-border, var(--color-border));
	}

	.footer__copyright {
		color: var(--section-text-faint, var(--color-text-faint));
		font-size: 0.8rem;
		text-align: center;
	}
</style>