<!--
  Testimonials.svelte
  Testimonial carousel demonstrating:
  - $bindable for parent-controlled active index
  - $state for internal carousel management
  - $effect for auto-rotation with proper teardown
  - $derived.by for computed carousel position
  - Snippet for reusable testimonial card
  - Class objects for active state styling
-->
<script lang="ts">
	import { ArrowLeftIcon, ArrowRightIcon } from 'phosphor-svelte';

	interface Testimonial {
		quote: string;
		author: string;
		role: string;
		company: string;
	}

	interface Props {
		activeIndex?: number;
	}

	let { activeIndex = $bindable(0) }: Props = $props();

	const testimonials = $state.raw<Testimonial[]>([
		{
			quote: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent commodo cursus magna, vel scelerisque nisl consectetur et.',
			author: 'Sarah Chen',
			role: 'CTO',
			company: 'TechForward Inc.'
		},
		{
			quote: 'Donec ullamcorper nulla non metus auctor fringilla. Vestibulum id ligula porta felis euismod semper. Duis mollis est non commodo luctus.',
			author: 'Marcus Rivera',
			role: 'VP Engineering',
			company: 'Scale Systems'
		},
		{
			quote: 'Maecenas faucibus mollis interdum. Cras justo odio, dapibus ut facilisis in, egestas eget quam. Aenean lacinia bibendum nulla.',
			author: 'Yuki Tanaka',
			role: 'Lead Developer',
			company: 'DataPulse'
		}
	]);

	let paused = $state(false);

	// Auto-rotation with teardown
	$effect(() => {
		if (paused) return;

		const interval = setInterval(() => {
			activeIndex = (activeIndex + 1) % testimonials.length;
		}, 5000);

		return () => clearInterval(interval);
	});

	function goTo(index: number): void {
		activeIndex = index;
	}

	function next(): void {
		activeIndex = (activeIndex + 1) % testimonials.length;
	}

	function prev(): void {
		activeIndex = (activeIndex - 1 + testimonials.length) % testimonials.length;
	}
</script>

{#snippet testimonialCard(testimonial: Testimonial, isActive: boolean)}
	<blockquote class={['testimonial', { 'testimonial--active': isActive }]}>
		<p class="testimonial__quote">"{testimonial.quote}"</p>
		<footer class="testimonial__footer">
			<div class="testimonial__avatar" aria-hidden="true">
				{testimonial.author[0]}
			</div>
			<div class="testimonial__info">
				<cite class="testimonial__author">{testimonial.author}</cite>
				<span class="testimonial__role">{testimonial.role}, {testimonial.company}</span>
			</div>
		</footer>
	</blockquote>
{/snippet}

<section
	class="testimonials"
	id="testimonials"
	aria-label="Testimonials carousel"
	onmouseenter={() => (paused = true)}
	onmouseleave={() => (paused = false)}
>
	<div class="testimonials__container">
		<div class="testimonials__header">
			<span class="testimonials__label">Testimonials</span>
			<h2 class="testimonials__title">Loved by developers</h2>
		</div>

		<div class="testimonials__carousel" role="region" aria-label="Customer testimonials">
			<div class="testimonials__track" style:transform="translateX({-activeIndex * 100}%)">
				{#each testimonials as testimonial, i (testimonial.author)}
					{@render testimonialCard(testimonial, i === activeIndex)}
				{/each}
			</div>

			<div class="testimonials__controls">
				<button class="testimonials__arrow" onclick={prev} aria-label="Previous testimonial">
					<ArrowLeftIcon size={18} weight="bold" />
				</button>

				<div class="testimonials__dots">
					{#each testimonials as _, i}
						<button
							class={['testimonials__dot', { 'testimonials__dot--active': i === activeIndex }]}
							onclick={() => goTo(i)}
							aria-label="Go to testimonial {i + 1}"
							aria-current={i === activeIndex ? 'true' : undefined}
						></button>
					{/each}
				</div>

				<button class="testimonials__arrow" onclick={next} aria-label="Next testimonial">
					<ArrowRightIcon size={18} weight="bold" />
				</button>
			</div>
		</div>
	</div>
</section>

<style>
	.testimonials {
		padding: clamp(5rem, 10vw, 8rem) clamp(1.5rem, 5vw, 3rem);
	}

	.testimonials__container {
		max-width: 860px;
		width: 100%;
		margin: 0 auto;
	}

	.testimonials__header {
		text-align: center;
		margin-bottom: clamp(2.5rem, 5vw, 4rem);
	}

	/* Section label uses accent color. Override --section-accent to change. */
	.testimonials__label {
		display: inline-block;
		font-size: 0.8rem;
		font-weight: 600;
		text-transform: uppercase;
		letter-spacing: 0.1em;
		color: var(--section-accent, var(--color-accent));
		margin-bottom: 0.75rem;
	}

	.testimonials__title {
		font-size: clamp(1.75rem, 4vw, 2.75rem);
		font-weight: 800;
		color: var(--section-text-primary, var(--color-text-primary));
		letter-spacing: -0.02em;
	}

	.testimonials__carousel {
		overflow: hidden;
		border-radius: 1rem;
	}

	.testimonials__track {
		display: flex;
		transition: transform 0.5s cubic-bezier(0.4, 0, 0.2, 1);
	}

	/* Testimonial card uses elevated bg and default border. Both are overridable. */
	.testimonial {
		min-width: 100%;
		padding: clamp(1.75rem, 4vw, 2.5rem);
		background: var(--section-bg-elevated, var(--color-bg-elevated));
		border: 1px solid var(--section-border, var(--color-border));
		border-radius: 1rem;
		margin: 0;
		opacity: 0.4;
		transition: opacity 0.5s ease;
	}

	.testimonial--active {
		opacity: 1;
	}

	.testimonial__quote {
		font-size: clamp(0.95rem, 2vw, 1.15rem);
		color: var(--section-text-body, var(--color-text-body));
		line-height: 1.7;
		margin-bottom: 1.5rem;
		font-style: italic;
	}

	.testimonial__footer {
		display: flex;
		align-items: center;
		gap: 1rem;
	}

	/* Avatar gradient uses accent-dark → accent. Override both to retheme. */
	.testimonial__avatar {
		width: clamp(2.5rem, 5vw, 3rem);
		height: clamp(2.5rem, 5vw, 3rem);
		border-radius: 50%;
		background: linear-gradient(135deg, var(--section-accent-dark, var(--color-accent-dark)), var(--section-accent, var(--color-accent)));
		display: flex;
		align-items: center;
		justify-content: center;
		color: #fff;
		font-weight: 700;
		font-size: 1.1rem;
		flex-shrink: 0;
	}

	.testimonial__info {
		display: flex;
		flex-direction: column;
	}

	.testimonial__author {
		color: var(--section-text-primary, var(--color-text-primary));
		font-weight: 600;
		font-style: normal;
		font-size: 0.95rem;
	}

	.testimonial__role {
		color: var(--section-text-faint, var(--color-text-faint));
		font-size: 0.85rem;
	}

	.testimonials__controls {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 1rem;
		margin-top: 2rem;
	}

	/* Arrow buttons use elevated bg. On hover, they tint with the accent color. */
	.testimonials__arrow {
		width: 2.5rem;
		height: 2.5rem;
		border-radius: 50%;
		background: var(--section-bg-elevated, var(--color-bg-elevated));
		border: 1px solid color-mix(in srgb, var(--section-text-muted, var(--color-text-muted)) 15%, transparent);
		color: var(--section-text-body, var(--color-text-body));
		font-size: 1rem;
		cursor: pointer;
		transition: all 0.2s ease;
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.testimonials__arrow:hover {
		background: color-mix(in srgb, var(--section-accent, var(--color-accent)) 15%, transparent);
		border-color: color-mix(in srgb, var(--section-accent, var(--color-accent)) 30%, transparent);
	}

	.testimonials__dots {
		display: flex;
		gap: 0.5rem;
	}

	/* Dots: inactive uses muted at 30% opacity, active uses accent. */
	.testimonials__dot {
		width: 8px;
		height: 8px;
		border-radius: 50%;
		background: color-mix(in srgb, var(--section-text-muted, var(--color-text-muted)) 30%, transparent);
		border: none;
		cursor: pointer;
		transition: all 0.3s ease;
		padding: 0;
	}

	/* Active dot stretches into a pill and uses the section accent color. */
	.testimonials__dot--active {
		background: var(--section-accent, var(--color-accent));
		width: 24px;
		border-radius: 4px;
	}
</style>