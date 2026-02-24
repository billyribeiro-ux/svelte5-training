<!--
  +page.svelte
  Homepage demonstrating:
  - PageProps type from SvelteKit generated $types (2.16+)
  - Composing components with passed data from load functions
  - <svelte:head> for page-specific SEO overrides
  - $state for component communication (testimonial index)
-->
<script lang="ts">
	import type { PageProps } from './$types';
	import Hero from '$lib/components/Hero.svelte';
	import Features from '$lib/components/Features.svelte';
	import Stats from '$lib/components/Stats.svelte';
	import Testimonials from '$lib/components/Testimonials.svelte';
	import CTA from '$lib/components/Cta.svelte';
	import Footer from '$lib/components/Footer.svelte';

	let { data }: PageProps = $props();

	let testimonialIndex = $state(0);
</script>

<svelte:head>
	<title>Home — {data.siteName}</title>
	<meta property="og:title" content="{data.siteName} — {data.hero.headline}" />
	<meta property="og:description" content={data.hero.subheadline} />
</svelte:head>

<main>
	<Hero
		headline={data.hero.headline}
		subheadline={data.hero.subheadline}
	/>

	<Features />

	<Stats />

	<Testimonials bind:activeIndex={testimonialIndex} />

	<CTA />

	<Footer siteName={data.siteName} />
</main>