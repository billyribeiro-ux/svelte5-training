/**
 * viewport.svelte.ts
 * Shared reactive viewport state using Svelte 5 .svelte.ts module pattern.
 * Demonstrates cross-module reactive state with $state and $derived.
 */
import { innerWidth, scrollY } from 'svelte/reactivity/window';

class ViewportState {
	/** Reactive breakpoint derived from window.innerWidth */
	get breakpoint(): 'mobile' | 'tablet' | 'desktop' | 'wide' {
		const w = innerWidth.current;
		if (!w) return 'desktop'; // SSR fallback
		if (w < 768) return 'mobile';
		if (w < 1024) return 'tablet';
		if (w < 1440) return 'desktop';
		return 'wide';
	}

	get isMobile(): boolean {
		return this.breakpoint === 'mobile';
	}

	get isTablet(): boolean {
		return this.breakpoint === 'tablet';
	}

	get scrollProgress(): number {
		if (typeof document === 'undefined') return 0;
		const y = scrollY.current ?? 0;
		const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
		if (docHeight <= 0) return 0;
		return Math.min(y / docHeight, 1);
	}

	get isScrolled(): boolean {
		return (scrollY.current ?? 0) > 50;
	}
}

export const viewport = new ViewportState();
