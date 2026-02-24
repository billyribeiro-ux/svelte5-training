<!--
  Features.svelte
  Features grid demonstrating:
  - @attach directive for intersection observer
  - $state.raw for static feature data (performance optimization)
  - Snippets for reusable feature card rendering
  - Class objects (Svelte 5.16+) for conditional visibility
  - $props.id() for unique accessible IDs
-->
<script lang="ts">
	import type { Attachment } from 'svelte/attachments';
	import type { Component } from 'svelte';
	import {
		LightningIcon,
		LockIcon,
		ChartBarIcon,
		ArrowsClockwiseIcon,
		TargetIcon,
		RocketLaunchIcon
	} from 'phosphor-svelte';

	interface Feature {
		icon: Component;
		title: string;
		description: string;
	}

	const features = $state.raw<Feature[]>([
		{
			icon: LightningIcon,
			title: 'Lightning Performance',
			description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam euismod, nisi vel consectetur interdum.'
		},
		{
			icon: LockIcon,
			title: 'Enterprise Security',
			description: 'Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam.'
		},
		{
			icon: ChartBarIcon,
			title: 'Real-Time Analytics',
			description: 'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla.'
		},
		{
			icon: ArrowsClockwiseIcon,
			title: 'Seamless Integration',
			description: 'Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim.'
		},
		{
			icon: TargetIcon,
			title: 'Precision Targeting',
			description: 'Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam.'
		},
		{
			icon: RocketLaunchIcon,
			title: 'Auto-Scaling',
			description: 'Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit sed consequuntur.'
		}
	]);

	let visibleCards = $state<Set<number>>(new Set());

	const uid = $props.id();

	function observeIntersection(index: number): Attachment {
		return (node: Element) => {
			const observer = new IntersectionObserver(
				([entry]) => {
					if (entry.isIntersecting) {
						visibleCards = new Set([...visibleCards, index]);
						observer.unobserve(node);
					}
				},
				{ threshold: 0.2 }
			);

			observer.observe(node);

			return () => observer.disconnect();
		};
	}
</script>

{#snippet featureCard(feature: Feature, index: number)}
	<article
		class={['feature-card', { 'feature-card--visible': visibleCards.has(index) }]}
		style:transition-delay="{index * 100}ms"
		{@attach observeIntersection(index)}
		aria-labelledby="{uid}-feature-{index}"
	>
		<div class="feature-card__icon" aria-hidden="true"><feature.icon size={32} weight="duotone" /></div>
		<h3 class="feature-card__title" id="{uid}-feature-{index}">{feature.title}</h3>
		<p class="feature-card__desc">{feature.description}</p>
	</article>
{/snippet}

<section class="features" id="features">
	<div class="features__container">
		<div class="features__header">
			<span class="features__label">Features</span>
			<h2 class="features__title">Everything you need to ship faster</h2>
			<p class="features__sub">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore.</p>
		</div>

		<div class="features__grid">
			{#each features as feature, i (feature.title)}
				{@render featureCard(feature, i)}
			{/each}
		</div>
	</div>
</section>

<style>
	.features {
		padding: 2rem clamp(1.5rem, 5vw, 3rem) clamp(5rem, 10vw, 8rem);
		position: relative;
	}

	.features__container {
		max-width: 1280px;
		width: 100%;
		margin: 0 auto;
	}

	.features__header {
		text-align: center;
		margin-bottom: clamp(2.5rem, 5vw, 4rem);
	}

	/* Section label uses the accent color. Override --section-accent to change. */
	.features__label {
		display: inline-block;
		font-size: 0.8rem;
		font-weight: 600;
		text-transform: uppercase;
		letter-spacing: 0.1em;
		color: var(--section-accent, var(--color-accent));
		margin-bottom: 0.75rem;
	}

	.features__title {
		font-size: clamp(1.75rem, 4vw, 2.75rem);
		font-weight: 800;
		color: var(--section-text-primary, var(--color-text-primary));
		letter-spacing: -0.02em;
		margin-bottom: 1rem;
	}

	.features__sub {
		color: var(--section-text-muted, var(--color-text-muted));
		font-size: 1.05rem;
		max-width: 560px;
		margin: 0 auto;
		line-height: 1.6;
	}

	.features__grid {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 1.5rem;
	}

	@media (max-width: 1024px) {
		.features__grid {
			grid-template-columns: repeat(2, 1fr);
		}
	}

	@media (max-width: 640px) {
		.features__grid {
			grid-template-columns: 1fr;
		}
	}

	/* Card uses elevated bg and default border. Both are overridable per-section. */
	.feature-card {
		background: var(--section-bg-elevated, var(--color-bg-elevated));
		border: 1px solid var(--section-border, var(--color-border));
		border-radius: 1rem;
		padding: clamp(1.5rem, 3vw, 2rem);
		opacity: 0;
		transform: translateY(30px);
		transition: opacity 0.6s ease, transform 0.6s ease, background 0.2s ease, border-color 0.2s ease;
	}

	.feature-card--visible {
		opacity: 1;
		transform: translateY(0);
	}

	/* Card hover brightens the bg slightly and tints the border with the accent. */
	.feature-card:hover {
		background: color-mix(in srgb, var(--section-text-primary, var(--color-text-primary)) 6%, transparent);
		border-color: var(--section-border-accent, var(--color-border-accent));
	}

	.feature-card__icon {
		font-size: 2rem;
		margin-bottom: 1rem;
	}

	.feature-card__title {
		font-size: 1.15rem;
		font-weight: 700;
		color: var(--section-text-primary, var(--color-text-primary));
		margin-bottom: 0.5rem;
	}

	.feature-card__desc {
		color: var(--section-text-muted, var(--color-text-muted));
		font-size: 0.9rem;
		line-height: 1.65;
	}
</style>