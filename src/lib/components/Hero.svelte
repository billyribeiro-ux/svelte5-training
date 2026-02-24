<!--
  Hero.svelte
  Hero section demonstrating:
  - Spring class from svelte/motion for smooth parallax
  - $state / $derived for reactive text rotation
  - $effect for typewriter animation with teardown
  - $props with TypeScript interface
  - Transitions (fly, fade) on conditional blocks
  - <svelte:window> for scroll-based parallax
-->
<script lang="ts">
	import { Spring } from 'svelte/motion';
	import { fly, fade } from 'svelte/transition';
	import { cubicOut } from 'svelte/easing';
	import { ArrowRightIcon } from 'phosphor-svelte';
	import { scrollY } from 'svelte/reactivity/window';

	interface Props {
		headline?: string;
		subheadline?: string;
	}

	let { headline = 'Build something extraordinary', subheadline = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam.' }: Props = $props();

	const rotatingWords = ['innovative', 'scalable', 'performant', 'beautiful', 'accessible'];
	let wordIndex = $state(0);
	let displayedText = $state('');
	let isDeleting = $state(false);
	let visible = $state(false);

	let currentWord = $derived(rotatingWords[wordIndex]);

	// Parallax offset driven by Spring
	const parallax = new Spring(0, { stiffness: 0.03, damping: 0.8 });

	$effect(() => {
		parallax.target = (scrollY.current ?? 0) * 0.3;
	});

	// Typewriter effect with proper teardown
	$effect(() => {
		const word = currentWord;
		let timer: ReturnType<typeof setTimeout>;

		function type() {
			if (!isDeleting) {
				if (displayedText.length < word.length) {
					displayedText = word.slice(0, displayedText.length + 1);
					timer = setTimeout(type, 80);
				} else {
					timer = setTimeout(() => {
						isDeleting = true;
						type();
					}, 2000);
				}
			} else {
				if (displayedText.length > 0) {
					displayedText = displayedText.slice(0, -1);
					timer = setTimeout(type, 40);
				} else {
					isDeleting = false;
					wordIndex = (wordIndex + 1) % rotatingWords.length;
				}
			}
		}

		type();

		return () => clearTimeout(timer);
	});

	// Mark visible after mount for entrance animations
	$effect(() => {
		visible = true;
	});
</script>

<section class="hero" id="hero">
	<div class="hero__bg" style:transform="translateY({parallax.current}px)">
		<div class="hero__gradient"></div>
		<div class="hero__grid"></div>
	</div>

	<div class="hero__content">
		{#if visible}
			<div class="hero__badge" in:fly={{ y: -20, duration: 600, delay: 200 }}>
				<span class="hero__badge-dot"></span>
				Now in public beta
			</div>

			<h1 class="hero__headline" in:fly={{ y: 30, duration: 800, delay: 400, easing: cubicOut }}>
				{headline}
				<br />
				<span class="hero__typed">
					that's <span class="hero__rotating-word">{displayedText}</span><span class="hero__cursor">|</span>
				</span>
			</h1>

			<p class="hero__sub" in:fade={{ duration: 600, delay: 700 }}>
				{subheadline}
			</p>

			<div class="hero__actions" in:fly={{ y: 20, duration: 600, delay: 900 }}>
				<a href="#cta" class="hero__btn hero__btn--primary">
					Start Building
					<ArrowRightIcon size={18} weight="bold" class="hero__btn-arrow" aria-hidden="true" />
				</a>
				<a href="#features" class="hero__btn hero__btn--secondary">
					Explore Features
				</a>
			</div>
		{/if}
	</div>
</section>

<style>
	.hero {
		position: relative;
		display: flex;
		align-items: center;
		justify-content: center;
		overflow: hidden;
		padding: 6rem clamp(1.5rem, 5vw, 3rem) 2rem;
	}

	.hero__bg {
		position: absolute;
		inset: -10%;
		z-index: 0;
		will-change: transform;
	}

	/* Hero gradient uses accent-dark and accent at low opacity for the ambient glow.
	 * Override --section-accent-dark / --section-accent to change the glow color. */
	.hero__gradient {
		position: absolute;
		inset: 0;
		background:
			radial-gradient(ellipse 60% 50% at 50% 0%, color-mix(in srgb, var(--section-accent-dark, var(--color-accent-dark)) 15%, transparent) 0%, transparent 60%),
			radial-gradient(ellipse 40% 40% at 70% 20%, color-mix(in srgb, var(--section-accent, var(--color-accent)) 10%, transparent) 0%, transparent 50%);
	}

	/* Grid overlay uses the border token at very low opacity for the fine lines. */
	.hero__grid {
		position: absolute;
		inset: 0;
		background-image:
			linear-gradient(var(--section-border, var(--color-border)) 1px, transparent 1px),
			linear-gradient(90deg, var(--section-border, var(--color-border)) 1px, transparent 1px);
		background-size: 60px 60px;
		mask-image: radial-gradient(ellipse at center, black 30%, transparent 70%);
	}

	.hero__content {
		position: relative;
		z-index: 1;
		max-width: 820px;
		width: 100%;
		text-align: center;
	}

	/* Badge uses accent at low opacity for bg/border, accent-light for text.
	 * Override --section-accent and --section-accent-light to retheme. */
	.hero__badge {
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
		padding: 0.4rem 1rem;
		background: color-mix(in srgb, var(--section-accent, var(--color-accent)) 10%, transparent);
		border: 1px solid color-mix(in srgb, var(--section-accent, var(--color-accent)) 25%, transparent);
		border-radius: 999px;
		font-size: 0.8rem;
		color: var(--section-accent-light, var(--color-accent-light));
		margin-bottom: 2rem;
		letter-spacing: 0.03em;
	}

	/* Badge dot uses the success token (green by default). */
	.hero__badge-dot {
		width: 6px;
		height: 6px;
		border-radius: 50%;
		background: var(--color-success);
		animation: pulse 2s ease-in-out infinite;
	}

	@keyframes pulse {
		0%, 100% { opacity: 1; }
		50% { opacity: 0.4; }
	}

	.hero__headline {
		font-size: clamp(2.5rem, 6vw, 4.5rem);
		font-weight: 800;
		line-height: 1.1;
		color: var(--section-text-primary, var(--color-text-primary));
		letter-spacing: -0.03em;
		margin-bottom: 1.5rem;
	}

	.hero__typed {
		display: inline;
	}

	/* Rotating word gradient uses all three accent shades.
	 * Override --section-accent, --section-accent-dark, --section-accent-extra. */
	.hero__rotating-word {
		background: linear-gradient(135deg, var(--section-accent, var(--color-accent)), var(--section-accent-dark, var(--color-accent-dark)), var(--section-accent-extra, var(--color-accent-extra)));
		-webkit-background-clip: text;
		-webkit-text-fill-color: transparent;
		background-clip: text;
	}

	.hero__cursor {
		color: var(--section-accent, var(--color-accent));
		animation: blink 1s step-end infinite;
		font-weight: 300;
	}

	@keyframes blink {
		50% { opacity: 0; }
	}

	.hero__sub {
		font-size: clamp(1rem, 1.5vw, 1.125rem);
		color: var(--section-text-muted, var(--color-text-muted));
		line-height: 1.75;
		max-width: 580px;
		margin: 0 auto 2.5rem;
	}

	.hero__actions {
		display: flex;
		gap: 0.75rem;
		justify-content: center;
		flex-wrap: wrap;
	}

	@media (max-width: 480px) {
		.hero__actions {
			flex-direction: column;
			align-items: center;
			width: 100%;
		}

		.hero__btn {
			width: 100%;
			max-width: 280px;
			justify-content: center;
		}
	}

	.hero__btn {
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
		padding: 0.85rem 1.75rem;
		border-radius: 0.75rem;
		font-size: 0.95rem;
		font-weight: 600;
		text-decoration: none;
		transition: all 0.2s ease;
		cursor: pointer;
	}

	/* Primary button gradient: accent-dark → accent. Shadow uses accent-dark.
	 * Override --section-accent-dark / --section-accent to change button color. */
	.hero__btn--primary {
		background: linear-gradient(135deg, var(--section-accent-dark, var(--color-accent-dark)), var(--section-accent, var(--color-accent)));
		color: #fff;
		box-shadow: 0 4px 20px color-mix(in srgb, var(--section-accent-dark, var(--color-accent-dark)) 30%, transparent);
	}

	.hero__btn--primary:hover {
		box-shadow: 0 6px 30px color-mix(in srgb, var(--section-accent-dark, var(--color-accent-dark)) 50%, transparent);
		transform: translateY(-1px);
	}

	.hero__btn--secondary {
		background: var(--section-bg-elevated, var(--color-bg-elevated));
		color: var(--section-text-body, var(--color-text-body));
		border: 1px solid color-mix(in srgb, var(--section-text-muted, var(--color-text-muted)) 20%, transparent);
	}

	.hero__btn--secondary:hover {
		background: color-mix(in srgb, var(--section-text-primary, var(--color-text-primary)) 10%, transparent);
		border-color: color-mix(in srgb, var(--section-text-muted, var(--color-text-muted)) 40%, transparent);
	}

	:global(.hero__btn-arrow) {
		transition: transform 0.2s ease;
	}

	.hero__btn--primary:hover :global(.hero__btn-arrow) {
		transform: translateX(3px);
	}
</style>