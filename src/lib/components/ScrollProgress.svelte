<!--
  ScrollProgress.svelte
  A fixed scroll progress bar using Svelte 5's Tween class from svelte/motion
  and reactive viewport state from the shared .svelte.ts module.
-->
<script lang="ts">
	import { Tween } from 'svelte/motion';
	import { cubicOut } from 'svelte/easing';
	import { viewport } from '$lib/utils/viewport.svelte';

	const progress = new Tween(0, {
		duration: 200,
		easing: cubicOut
	});

	$effect(() => {
		progress.target = viewport.scrollProgress;
	});
</script>

<div
	class="scroll-progress"
	role="progressbar"
	aria-valuenow={Math.round(progress.current * 100)}
	aria-valuemin={0}
	aria-valuemax={100}
	aria-label="Page scroll progress"
>
	<div class="scroll-progress__bar" style:width="{progress.current * 100}%"></div>
</div>

<style>
	.scroll-progress {
		position: fixed;
		top: 0;
		left: 0;
		width: 100%;
		height: 3px;
		z-index: 100;
		background: transparent;
	}

	/* Progress bar gradient uses the three accent shades: dark → base → extra.
	 * These inherit from :root so changing the global accent changes the bar too. */
	.scroll-progress__bar {
		height: 100%;
		background: linear-gradient(90deg, var(--color-accent-dark), var(--color-accent), var(--color-accent-extra));
		will-change: width;
	}
</style>