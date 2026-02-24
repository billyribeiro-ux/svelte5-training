<!--
  CTA.svelte
  Call-to-action section demonstrating:
  - $state for form handling
  - $derived for form validation
  - Transition (scale) on success state
  - Class arrays for form state styling
-->
<script lang="ts">
	import { scale } from 'svelte/transition';
	import { CheckCircleIcon } from 'phosphor-svelte';

	let email = $state('');
	let submitted = $state(false);
	let focused = $state(false);

	let isValidEmail = $derived(
		email.length > 0 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
	);

	function handleSubmit(e: SubmitEvent): void {
		e.preventDefault();
		if (!isValidEmail) return;
		submitted = true;
	}
</script>

<section class="cta" id="cta">
	<div class="cta__container">
		<div class="cta__glow" aria-hidden="true"></div>

		<div class="cta__content">
			<h2 class="cta__title">Ready to get started?</h2>
			<p class="cta__sub">
				Lorem ipsum dolor sit amet, consectetur adipiscing elit. Join thousands of teams already building with us.
			</p>

			{#if submitted}
				<div class="cta__success" in:scale={{ duration: 400, start: 0.9 }}>
					<span class="cta__success-icon"><CheckCircleIcon size={28} weight="fill" /></span>
					<p class="cta__success-text">You're on the list. We'll be in touch soon.</p>
				</div>
			{:else}
				<form class="cta__form" onsubmit={handleSubmit}>
					<div class={['cta__input-wrap', focused && 'cta__input-wrap--focused']}>
						<input
							type="email"
							class="cta__input"
							placeholder="Enter your email"
							bind:value={email}
							onfocus={() => (focused = true)}
							onblur={() => (focused = false)}
							required
							aria-label="Email address"
						/>
						<button
							type="submit"
							class={['cta__submit', { 'cta__submit--ready': isValidEmail }]}
							disabled={!isValidEmail}
						>
							Get Early Access
						</button>
					</div>
					<p class="cta__disclaimer">
						No credit card required. Free tier available forever.
					</p>
				</form>
			{/if}
		</div>
	</div>
</section>

<style>
	.cta {
		padding: clamp(5rem, 10vw, 8rem) clamp(1.5rem, 5vw, 3rem);
		position: relative;
	}

	.cta__container {
		max-width: 720px;
		width: 100%;
		margin: 0 auto;
		position: relative;
		text-align: center;
	}

	/* Ambient glow behind the CTA form. Uses accent at 10% opacity.
	 * Override --section-accent to change the glow color. */
	.cta__glow {
		position: absolute;
		top: 50%;
		left: 50%;
		transform: translate(-50%, -50%);
		width: 400px;
		height: 400px;
		background: radial-gradient(circle, color-mix(in srgb, var(--section-accent, var(--color-accent)) 10%, transparent) 0%, transparent 70%);
		pointer-events: none;
	}

	.cta__content {
		position: relative;
		z-index: 1;
	}

	.cta__title {
		font-size: clamp(1.75rem, 4vw, 2.75rem);
		font-weight: 800;
		color: var(--section-text-primary, var(--color-text-primary));
		letter-spacing: -0.02em;
		margin-bottom: 1rem;
	}

	.cta__sub {
		color: var(--section-text-muted, var(--color-text-muted));
		font-size: 1.05rem;
		line-height: 1.6;
		margin-bottom: 2.5rem;
		max-width: 520px;
		margin-left: auto;
		margin-right: auto;
	}

	.cta__form {
		max-width: 480px;
		margin: 0 auto;
	}

	/* Input wrapper uses elevated bg and a slightly stronger border than cards.
	 * Override --section-bg-elevated and --section-border to retheme. */
	.cta__input-wrap {
		display: flex;
		background: var(--section-bg-elevated, var(--color-bg-elevated));
		border: 1px solid color-mix(in srgb, var(--section-text-muted, var(--color-text-muted)) 15%, transparent);
		border-radius: 0.75rem;
		overflow: hidden;
		transition: border-color 0.2s ease;
	}

	@media (max-width: 480px) {
		.cta__input-wrap {
			flex-direction: column;
		}

		.cta__submit {
			border-radius: 0;
		}
	}

	/* Focused state tints the border with the accent color. */
	.cta__input-wrap--focused {
		border-color: color-mix(in srgb, var(--section-accent, var(--color-accent)) 40%, transparent);
	}

	.cta__input {
		flex: 1;
		padding: 0.85rem 1rem;
		background: transparent;
		border: none;
		outline: none;
		color: var(--section-text-body, var(--color-text-body));
		font-size: 0.95rem;
	}

	.cta__input::placeholder {
		color: var(--section-text-faint, var(--color-text-faint));
	}

	/* Submit button: disabled state uses accent at 30%, ready state uses full gradient.
	 * Override --section-accent / --section-accent-dark to change button color. */
	.cta__submit {
		padding: 0.85rem 1.5rem;
		background: color-mix(in srgb, var(--section-accent, var(--color-accent)) 30%, transparent);
		border: none;
		color: rgba(255, 255, 255, 0.5);
		font-weight: 600;
		font-size: 0.9rem;
		cursor: not-allowed;
		transition: all 0.2s ease;
		white-space: nowrap;
	}

	.cta__submit--ready {
		background: linear-gradient(135deg, var(--section-accent-dark, var(--color-accent-dark)), var(--section-accent, var(--color-accent)));
		color: #fff;
		cursor: pointer;
	}

	.cta__submit--ready:hover {
		filter: brightness(1.1);
	}

	.cta__disclaimer {
		color: var(--section-text-faint, var(--color-text-faint));
		font-size: 0.8rem;
		margin-top: 0.75rem;
	}

	/* Success state uses the global --color-success token.
	 * This is intentionally NOT section-scoped — success green is a semantic constant. */
	.cta__success {
		background: color-mix(in srgb, var(--color-success) 10%, transparent);
		border: 1px solid color-mix(in srgb, var(--color-success) 20%, transparent);
		border-radius: 0.75rem;
		padding: 2rem;
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 0.75rem;
	}

	.cta__success-icon {
		width: 3rem;
		height: 3rem;
		border-radius: 50%;
		background: color-mix(in srgb, var(--color-success) 20%, transparent);
		display: flex;
		align-items: center;
		justify-content: center;
		color: var(--color-success);
		font-size: 1.25rem;
		font-weight: 700;
	}

	.cta__success-text {
		color: var(--section-text-muted, var(--color-text-muted));
		font-size: 0.95rem;
	}
</style>