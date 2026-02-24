<!--
  Stats.svelte
  Animated statistics section demonstrating:
  - Tween class for smooth number animations
  - @attach for triggering animation on intersection
  - $derived.by for complex computed values
  - {@const} for inline calculations
-->
<script lang="ts">
	import { Tween } from 'svelte/motion';
	import { cubicOut } from 'svelte/easing';
	import type { Attachment } from 'svelte/attachments';

	interface Stat {
		value: number;
		suffix: string;
		label: string;
	}

	const stats: Stat[] = [
		{ value: 10000, suffix: '+', label: 'Active Users' },
		{ value: 99.9, suffix: '%', label: 'Uptime SLA' },
		{ value: 150, suffix: 'ms', label: 'Avg Response' },
		{ value: 50, suffix: 'M+', label: 'API Calls/Day' }
	];

	const tweens = stats.map(
		() => new Tween(0, { duration: 2000, easing: cubicOut })
	);

	let triggered = $state(false);

	function formatNumber(n: number, stat: Stat): string {
		if (stat.value >= 1000 && Number.isInteger(stat.value)) {
			return Math.round(n).toLocaleString();
		}
		if (!Number.isInteger(stat.value)) {
			return n.toFixed(1);
		}
		return Math.round(n).toString();
	}

	function triggerOnView(): Attachment {
		return (node: Element) => {
			const observer = new IntersectionObserver(
				([entry]) => {
					if (entry.isIntersecting && !triggered) {
						triggered = true;
						stats.forEach((stat, i) => {
							tweens[i].target = stat.value;
						});
						observer.disconnect();
					}
				},
				{ threshold: 0.3 }
			);

			observer.observe(node);
			return () => observer.disconnect();
		};
	}
</script>

<section class="stats" id="stats" {@attach triggerOnView()}>
	<div class="stats__container">
		<div class="stats__header">
			<span class="stats__label">By the Numbers</span>
			<h2 class="stats__title">Trusted by teams worldwide</h2>
		</div>

		<div class="stats__grid">
			{#each stats as stat, i (stat.label)}
				{@const displayValue = formatNumber(tweens[i].current, stat)}
				<div class="stats__item">
					<div class="stats__value">
						{displayValue}<span class="stats__suffix">{stat.suffix}</span>
					</div>
					<div class="stats__item-label">{stat.label}</div>
				</div>
			{/each}
		</div>
	</div>
</section>

<style>
	/* Stats section uses a subtle tinted background to visually separate it.
	 * Override --section-bg-subtle to change the tint color.
	 * Override --section-border to change the top/bottom divider lines. */
	.stats {
		padding: clamp(5rem, 10vw, 8rem) clamp(1.5rem, 5vw, 3rem);
		background: var(--section-bg-subtle, var(--color-bg-subtle));
		border-top: 1px solid var(--section-border, var(--color-border));
		border-bottom: 1px solid var(--section-border, var(--color-border));
	}

	.stats__container {
		max-width: 1280px;
		width: 100%;
		margin: 0 auto;
	}

	.stats__header {
		text-align: center;
		margin-bottom: clamp(2.5rem, 5vw, 4rem);
	}

	/* Section label uses accent color. Override --section-accent to change. */
	.stats__label {
		display: inline-block;
		font-size: 0.8rem;
		font-weight: 600;
		text-transform: uppercase;
		letter-spacing: 0.1em;
		color: var(--section-accent, var(--color-accent));
		margin-bottom: 0.75rem;
	}

	.stats__title {
		font-size: clamp(1.75rem, 4vw, 2.75rem);
		font-weight: 800;
		color: var(--section-text-primary, var(--color-text-primary));
		letter-spacing: -0.02em;
	}

	.stats__grid {
		display: grid;
		grid-template-columns: repeat(4, 1fr);
		gap: 2rem;
		text-align: center;
	}

	@media (max-width: 768px) {
		.stats__grid {
			grid-template-columns: repeat(2, 1fr);
		}
	}

	@media (max-width: 480px) {
		.stats__grid {
			grid-template-columns: repeat(2, 1fr);
			gap: 1.5rem;
		}
	}

	.stats__item {
		padding: clamp(0.75rem, 2vw, 1.5rem);
	}

	.stats__value {
		font-size: clamp(2.5rem, 5vw, 3.5rem);
		font-weight: 800;
		color: var(--section-text-primary, var(--color-text-primary));
		letter-spacing: -0.03em;
		line-height: 1;
		margin-bottom: 0.5rem;
	}

	/* Suffix (%, ms, +) uses accent color to add visual pop to the numbers. */
	.stats__suffix {
		color: var(--section-accent, var(--color-accent));
		font-size: 0.65em;
	}

	.stats__item-label {
		color: var(--section-text-faint, var(--color-text-faint));
		font-size: 0.9rem;
		font-weight: 500;
		letter-spacing: 0.02em;
	}
</style>