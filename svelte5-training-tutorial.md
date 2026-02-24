# Building a Modern Landing Page with Svelte 5 & SvelteKit

## A Complete Step-by-Step Tutorial — From Zero to Production

---

> **What we're building:** A dark-themed, animated SaaS landing page featuring a parallax hero with a typewriter effect, an animated features grid, tween-driven stats counters, a testimonial carousel, an email CTA form, and a full footer — all powered by Svelte 5 runes, SvelteKit routing, TypeScript, and a custom CSS design-token theming system.

> **Who this is for:** You should be comfortable with HTML, CSS, and basic JavaScript. No prior Svelte experience is required — we'll explain every single concept as we go.

> **What you'll learn:**
> - Svelte 5 runes (`$state`, `$derived`, `$effect`, `$props`, `$bindable`)
> - SvelteKit file-based routing and load functions
> - Snippets, class arrays, the `@attach` directive
> - Spring and Tween animations from `svelte/motion`
> - Reactive modules with `.svelte.ts` files
> - TypeScript interfaces and generated types
> - CSS custom properties for a per-section theming system
> - Responsive design with `clamp()`, media queries, and fluid typography
> - Accessibility best practices (ARIA labels, semantic HTML, keyboard support)

---

# Chapter 1 — Prerequisites & Environment Setup

Before we write a single line of code, let's make sure our machine is ready.

## 1.1 What You Need Installed

We need two things:

1. **Node.js** (version 20 or later) — this is the JavaScript runtime that powers our dev server and build tools.
2. **pnpm** — a fast, disk-efficient package manager. We'll use this instead of `npm` or `yarn`.

Let's check if you have them. Open your **Terminal** app (on macOS you can press `Cmd + Space`, type "Terminal", and hit Enter).

Now type:

```bash
node --version
```

You should see something like `v20.x.x` or `v22.x.x`. If you get "command not found", head to [nodejs.org](https://nodejs.org) and install the LTS version.

Next, check for pnpm:

```bash
pnpm --version
```

If pnpm isn't installed, install it globally with:

```bash
npm install -g pnpm
```

Great. Now we're ready to create our project.

## 1.2 Creating Our Project Folder

We're going to create our project on the Desktop inside a folder. Let's navigate there:

```bash
cd ~/Desktop
```

Now let's create a parent folder to keep things organized. I like to keep my projects grouped:

```bash
mkdir -p rtp-home
cd rtp-home
```

We're now inside `~/Desktop/rtp-home/`. This is where our SvelteKit project will live.

---

# Chapter 2 — Scaffolding the SvelteKit Project

## 2.1 Running the Create Command

Now we are going to scaffold a brand new SvelteKit project. SvelteKit provides an official CLI tool called `sv` (previously `create-svelte`). Let's run it:

```bash
npx sv create svelte5-training
```

This command downloads and runs the `sv` scaffolding tool, which will ask us a series of questions. Let me walk you through **exactly** what to choose:

### Question 1: Which template would you like?

```
◆  Which template would you like?
│  ○ minimal
│  ● SvelteKit demo
│  ○ library
```

Choose **SvelteKit minimal** or **SvelteKit demo** — for our purposes, we'll start with the demo template and then replace all the files with our own. The demo gives us a good starting structure.

### Question 2: Add type checking with TypeScript?

```
◆  Add type checking with TypeScript?
│  ● Yes, using TypeScript syntax
│  ○ Yes, using JavaScript with JSDoc comments
│  ○ No
```

Choose **Yes, using TypeScript syntax**. TypeScript gives us type safety, better autocomplete, and catches bugs before they reach the browser. Every file we write will use TypeScript.

### Question 3: What would you like to add to your project?

This is where we select our tooling. Select ALL of the following:

```
◆  What would you like to add to your project?
│  ◻ prettier (code formatting)          ← ✅ Check this
│  ◻ eslint (code linting)               ← ✅ Check this
│  ◻ vitest (unit testing)               ← ✅ Check this
│  ◻ playwright (browser testing)        ← ✅ Check this
│  ◻ mdsvex (svelte in markdown)         ← ✅ Check this
```

Here's what each one does:

- **Prettier** — Automatically formats our code so it looks consistent. No more arguing about tabs vs spaces (we'll use tabs, by the way).
- **ESLint** — Catches potential bugs and enforces coding standards. It integrates with Svelte to understand `.svelte` files.
- **Vitest** — Our unit testing framework. It's built on top of Vite (our build tool), so it's blazing fast.
- **Playwright** — For browser-based testing. We can write tests that actually render our Svelte components in a real browser.
- **mdsvex** — Lets us write Svelte components inside Markdown files. This is useful for blog posts or documentation pages.

### Question 4: Which package manager?

```
◆  Which package manager do you want to install dependencies with?
│  ○ npm
│  ● pnpm
│  ○ yarn
│  ○ bun
```

Choose **pnpm**. It's faster and uses less disk space than npm because it symlinks packages instead of copying them.

### Question 5: Deployment adapter

```
◆  Which adapter would you like to use?
│  ○ auto
│  ● Vercel
│  ○ Netlify
│  ○ Cloudflare
│  ○ Node
│  ○ static
```

Choose **Vercel**. This configures SvelteKit to deploy to Vercel's platform. Even if you deploy elsewhere later, the adapter is easy to swap.

## 2.2 After Scaffolding

Once the CLI finishes, it will have created a folder called `svelte5-training` with all the starter files. Let's move into it:

```bash
cd svelte5-training
```

And let's open it in our code editor. If you use VS Code:

```bash
code .
```

Let's also make sure all dependencies are installed:

```bash
pnpm install
```

This reads the `package.json` file and installs everything into the `node_modules/` folder. You'll see a `pnpm-lock.yaml` file appear — this locks the exact versions of every dependency so that anyone who clones our project gets the same versions.

## 2.3 Installing Additional Dependencies

We need two icon libraries for our project. Let's install them:

```bash
pnpm add phosphor-svelte @iconify/svelte
```

- **phosphor-svelte** — A beautiful, flexible icon library with 6,000+ icons. We'll use specific icons like `ArrowRightIcon`, `LightningIcon`, `DiamondsFourIcon`, etc.
- **@iconify/svelte** — A universal icon framework that gives us access to 150,000+ icons from multiple icon sets.

---

# Chapter 3 — Understanding the Generated Config Files

Before we start building components, let's understand every configuration file in our project. These files tell our tools how to behave. I'll show you each file and explain every line.

## 3.1 package.json

This is the heart of any Node.js project. It defines our project's metadata, scripts, and dependencies.

**File: `package.json`**

```json
{
	"name": "svelte5-training",
	"private": true,
	"version": "0.0.1",
	"type": "module",
	"scripts": {
		"dev": "vite dev",
		"build": "vite build",
		"preview": "vite preview",
		"prepare": "svelte-kit sync || echo ''",
		"check": "svelte-kit sync && svelte-check --tsconfig ./tsconfig.json",
		"check:watch": "svelte-kit sync && svelte-check --tsconfig ./tsconfig.json --watch",
		"lint": "prettier --check . && eslint .",
		"format": "prettier --write .",
		"test:unit": "vitest",
		"test": "npm run test:unit -- --run"
	},
	"devDependencies": {
		"@eslint/compat": "^2.0.2",
		"@eslint/js": "^9.39.2",
		"@sveltejs/adapter-vercel": "^6.3.1",
		"@sveltejs/kit": "^2.50.2",
		"@sveltejs/vite-plugin-svelte": "^6.2.4",
		"@types/node": "^22",
		"@vitest/browser-playwright": "^4.0.18",
		"eslint": "^9.39.2",
		"eslint-config-prettier": "^10.1.8",
		"eslint-plugin-svelte": "^3.14.0",
		"globals": "^17.3.0",
		"mdsvex": "^0.12.6",
		"playwright": "^1.58.1",
		"prettier": "^3.8.1",
		"prettier-plugin-svelte": "^3.4.1",
		"svelte": "^5.51.0",
		"svelte-check": "^4.3.6",
		"typescript": "^5.9.3",
		"typescript-eslint": "^8.54.0",
		"vite": "^7.3.1",
		"vite-plugin-devtools-json": "^1.0.0",
		"vitest": "^4.0.18",
		"vitest-browser-svelte": "^2.0.2"
	},
	"dependencies": {
		"@iconify/svelte": "^5.2.1",
		"phosphor-svelte": "^3.1.0"
	}
}
```

Let's break this down:

- **`"name": "svelte5-training"`** — The name of our project. Used by package managers internally.
- **`"private": true`** — Prevents accidentally publishing this to npm. A safety net.
- **`"version": "0.0.1"`** — Our project's version. We start at 0.0.1 since this is fresh.
- **`"type": "module"`** — Tells Node.js to use ES modules (`import`/`export`) instead of CommonJS (`require`). SvelteKit requires this.

**The Scripts section** — commands we run with `pnpm <script-name>`:

- **`"dev"`** — Starts our dev server with hot module replacement (HMR). Changes appear instantly in the browser.
- **`"build"`** — Creates an optimized production build (bundles, minifies, tree-shakes).
- **`"preview"`** — Serves the production build locally for testing before deployment.
- **`"prepare"`** — Generates TypeScript types for SvelteKit's routing system.
- **`"check"`** — Runs `svelte-check`, a TypeScript type checker for Svelte files.
- **`"lint"`** — Runs Prettier (formatting check) and ESLint (code quality check).
- **`"format"`** — Auto-formats all files using Prettier.
- **`"test:unit"`** — Runs Vitest in watch mode.
- **`"test"`** — Runs all tests once and exits (for CI/CD).

**devDependencies** — Tools needed during development but NOT in the production bundle:

- **`@sveltejs/adapter-vercel`** — Tells SvelteKit how to output files for Vercel.
- **`@sveltejs/kit`** — The SvelteKit framework (routing, SSR, load functions).
- **`svelte`** — The Svelte 5 compiler that transforms `.svelte` files into JavaScript.
- **`vite`** — Our build tool, fast because it uses native ES modules in dev.
- **`vitest`** / **`playwright`** — Testing stack.
- **`eslint`** / **`prettier`** — Code quality and formatting.

**dependencies** — Libraries that ship with production code:

- **`phosphor-svelte`** — Our primary icon library.
- **`@iconify/svelte`** — Secondary universal icon framework.

## 3.2 svelte.config.js

The main configuration file for SvelteKit.

**File: `svelte.config.js`**

```javascript
import { mdsvex } from 'mdsvex';
import adapter from '@sveltejs/adapter-vercel';

/** @type {import('@sveltejs/kit').Config} */
const config = {
	kit: { adapter: adapter() },
	preprocess: [mdsvex()],
	extensions: ['.svelte', '.svx']
};

export default config;
```

- **`import { mdsvex } from 'mdsvex'`** — The mdsvex preprocessor lets us write Svelte inside Markdown (`.svx` files).
- **`import adapter from '@sveltejs/adapter-vercel'`** — The Vercel adapter packages our app for Vercel deployment.
- **`kit: { adapter: adapter() }`** — Registers the adapter. Swap for `adapter-netlify`, `adapter-node`, etc. to change deployment target.
- **`preprocess: [mdsvex()]`** — Preprocessors run BEFORE Svelte compilation.
- **`extensions: ['.svelte', '.svx']`** — Both file types are treated as Svelte components.

## 3.3 vite.config.ts

Vite handles the dev server, HMR, and production builds.

**File: `vite.config.ts`**

```typescript
import devtoolsJson from 'vite-plugin-devtools-json';
import { defineConfig } from 'vitest/config';
import { playwright } from '@vitest/browser-playwright';
import { sveltekit } from '@sveltejs/kit/vite';

export default defineConfig({
	plugins: [sveltekit(), devtoolsJson()],
	test: {
		expect: { requireAssertions: true },
		projects: [
			{
				extends: './vite.config.ts',
				test: {
					name: 'client',
					browser: {
						enabled: true,
						provider: playwright(),
						instances: [{ browser: 'chromium', headless: true }]
					},
					include: ['src/**/*.svelte.{test,spec}.{js,ts}'],
					exclude: ['src/lib/server/**']
				}
			},
			{
				extends: './vite.config.ts',
				test: {
					name: 'server',
					environment: 'node',
					include: ['src/**/*.{test,spec}.{js,ts}'],
					exclude: ['src/**/*.svelte.{test,spec}.{js,ts}']
				}
			}
		]
	}
});
```

- **`plugins: [sveltekit(), devtoolsJson()]`** — `sveltekit()` integrates SvelteKit with Vite. `devtoolsJson()` generates metadata for Chrome DevTools.
- **Two test projects:**
  - **`client`** — Component tests run in headless Chromium via Playwright. Files: `*.svelte.{test,spec}.*`
  - **`server`** — Unit tests run in Node.js. Files: `*.{test,spec}.*` (excluding svelte tests).
- **`requireAssertions: true`** — Every test must have at least one `expect()`. Prevents empty passing tests.

## 3.4 tsconfig.json

Configures TypeScript behavior.

**File: `tsconfig.json`**

```json
{
	"extends": "./.svelte-kit/tsconfig.json",
	"compilerOptions": {
		"rewriteRelativeImportExtensions": true,
		"allowJs": true,
		"checkJs": true,
		"esModuleInterop": true,
		"forceConsistentCasingInFileNames": true,
		"resolveJsonModule": true,
		"skipLibCheck": true,
		"sourceMap": true,
		"strict": true,
		"moduleResolution": "bundler"
	}
}
```

- **`"extends": "./.svelte-kit/tsconfig.json"`** — Inherits SvelteKit's auto-generated config (includes the `$lib` path alias).
- **`"strict": true`** — Enables ALL strict checks. Gold standard for catching bugs.
- **`"moduleResolution": "bundler"`** — Modern resolution strategy that Vite expects.
- **`"sourceMap": true`** — Enables debugging original TypeScript in browser DevTools.
- **`"forceConsistentCasingInFileNames": true`** — Prevents casing bugs (critical on macOS where filesystem is case-insensitive).

## 3.5 eslint.config.js

ESLint configuration using the modern "flat config" format.

**File: `eslint.config.js`**

```javascript
import prettier from 'eslint-config-prettier';
import path from 'node:path';
import { includeIgnoreFile } from '@eslint/compat';
import js from '@eslint/js';
import svelte from 'eslint-plugin-svelte';
import { defineConfig } from 'eslint/config';
import globals from 'globals';
import ts from 'typescript-eslint';
import svelteConfig from './svelte.config.js';

const gitignorePath = path.resolve(import.meta.dirname, '.gitignore');

export default defineConfig(
	includeIgnoreFile(gitignorePath),
	js.configs.recommended,
	...ts.configs.recommended,
	...svelte.configs.recommended,
	prettier,
	...svelte.configs.prettier,
	{
		languageOptions: { globals: { ...globals.browser, ...globals.node } },
		rules: { 'no-undef': 'off' }
	},
	{
		files: ['**/*.svelte', '**/*.svelte.ts', '**/*.svelte.js'],
		languageOptions: {
			parserOptions: {
				projectService: true,
				extraFileExtensions: ['.svelte'],
				parser: ts.parser,
				svelteConfig
			}
		}
	}
);
```

- **`includeIgnoreFile(gitignorePath)`** — Respects `.gitignore` so ESLint skips `node_modules/`, `.svelte-kit/`, etc.
- **`'no-undef': 'off'`** — Disabled because TypeScript handles undefined variable detection.
- **The Svelte parser config** — Tells ESLint how to parse `.svelte` files using the TypeScript parser.

## 3.6 .prettierrc

**File: `.prettierrc`**

```json
{
	"useTabs": true,
	"singleQuote": true,
	"trailingComma": "none",
	"printWidth": 100,
	"plugins": ["prettier-plugin-svelte"],
	"overrides": [{ "files": "*.svelte", "options": { "parser": "svelte" } }]
}
```

- **Tabs** for indentation (more accessible — users configure display width).
- **Single quotes** for strings.
- **No trailing commas**.
- **100-character line width**.
- **Svelte plugin** so Prettier formats `.svelte` files correctly.

## 3.7 Other Config Files

**`.prettierignore`** — Skips lock files and the `static/` directory:

```
# Package Managers
package-lock.json
pnpm-lock.yaml
yarn.lock
bun.lock
bun.lockb

# Miscellaneous
/static/
```

**`.npmrc`** — Enforces Node.js engine version:

```
engine-strict=true
```

**`pnpm-workspace.yaml`** — Only allows `esbuild` to run post-install scripts (security):

```yaml
onlyBuiltDependencies:
  - esbuild
```

**`.gitignore`** — Standard exclusions:

```
node_modules
.output
.vercel
/.svelte-kit
/build
.DS_Store
.env
.env.*
!.env.example
!.env.test
vite.config.js.timestamp-*
vite.config.ts.timestamp-*
```

## 3.8 app.html

The HTML shell that wraps our entire application.

**File: `src/app.html`**

```html
<!doctype html>
<html lang="en">
	<head>
		<meta charset="utf-8" />
		<meta name="viewport" content="width=device-width, initial-scale=1" />
		%sveltekit.head%
	</head>
	<body data-sveltekit-preload-data="hover">
		<div style="display: contents">%sveltekit.body%</div>
	</body>
</html>
```

- **`%sveltekit.head%`** — SvelteKit replaces this with everything from `<svelte:head>` tags in our components (title, meta tags, stylesheets).
- **`%sveltekit.body%`** — SvelteKit replaces this with the rendered HTML of our page.
- **`data-sveltekit-preload-data="hover"`** — When a user hovers over a link, SvelteKit preloads that page's data in the background. By the time they click, the page loads instantly.
- **`display: contents`** — Makes the wrapper `<div>` invisible to the layout engine. It's there for hydration but doesn't affect visual layout.

## 3.9 app.d.ts

TypeScript declaration file defining global types for our SvelteKit app.

**File: `src/app.d.ts`**

```typescript
// See https://svelte.dev/docs/kit/types#app.d.ts
// for information about these interfaces
declare global {
	namespace App {
		// interface Error {}
		// interface Locals {}
		// interface PageData {}
		// interface PageState {}
		// interface Platform {}
	}
}

export {};
```

This is where you'd define custom types for:
- **`Error`** — Custom error shape returned by your app.
- **`Locals`** — Data attached to each request (like the current user from auth).
- **`PageData`** — Shared data shape available on every page.
- **`PageState`** — State stored in the browser's history API.
- **`Platform`** — Platform-specific context (e.g., Cloudflare Workers bindings).

The `export {}` at the bottom makes this a proper ES module.

---

# Chapter 4 — The Utility Layer

Before we build any visual components, we're going to create shared utilities that multiple components will import.

## 4.1 The Library Index

SvelteKit gives us a special `$lib` alias that points to `src/lib/`. Anything in this folder can be imported using `$lib/...` instead of messy relative paths like `../../lib/...`.

**File: `src/lib/index.ts`**

```typescript
// place files you want to import through the `$lib` alias in this folder.
```

This is mostly a placeholder. As your project grows, you could re-export utilities from here for cleaner imports.

## 4.2 The Viewport Reactive Module

Now we are going to create our first truly interesting file. This is a **reactive module** — a pattern unique to Svelte 5 that lets us share reactive state across our entire application.

First, create the folder:

```bash
mkdir -p src/lib/utils
```

Now let's create our viewport utility:

**File: `src/lib/utils/viewport.svelte.ts`**

```typescript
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
```

This file deserves a thorough explanation because it showcases several Svelte 5 concepts at once:

### The `.svelte.ts` File Extension

Notice the file is named `viewport.svelte.ts` — not just `viewport.ts`. The `.svelte.ts` extension tells the Svelte compiler to process this file. This means **runes** (`$state`, `$derived`, `$effect`) work inside it, even though it's not a `.svelte` component. This is called the **reactive module pattern**.

Without the `.svelte` in the extension, the reactive primitives from Svelte would not work.

### Reactive Window Primitives

```typescript
import { innerWidth, scrollY } from 'svelte/reactivity/window';
```

Svelte 5 provides reactive wrappers for browser APIs. `innerWidth` and `scrollY` are reactive objects — when the window resizes or scrolls, their `.current` property automatically updates, and any code that reads it re-runs.

In Svelte 4, you'd need `<svelte:window bind:innerWidth>` in a component. Now you can access these values from ANY file.

### The ViewportState Class

We use a class with **getter properties**. In Svelte 5's reactivity system, getters are reactive by default inside `.svelte.ts` files. When `innerWidth.current` changes, any getter that reads it automatically re-evaluates.

- **`get breakpoint()`** — Returns the current screen size category. The `if (!w) return 'desktop'` handles SSR where `window` doesn't exist.
- **`get isMobile()`** / **`get isTablet()`** — Convenience booleans derived from `breakpoint`.
- **`get scrollProgress()`** — How far down the page the user has scrolled, as `0` (top) to `1` (bottom). Drives our scroll progress bar.
- **`get isScrolled()`** — `true` when scrolled > 50px. Our navbar uses this to toggle its solid background.

### The Singleton Export

```typescript
export const viewport = new ViewportState();
```

We create a **single instance** and export it. Every component that imports `viewport` gets the SAME object. State is shared — `viewport.isMobile` returns the same reactive value everywhere.

---

# Chapter 5 — The Root Layout

Now we are going to create the root layout. In SvelteKit, a **layout** wraps every page. It's where we put elements that persist across page navigations — like the navbar, scroll progress bar, global styles, and meta tags.

## 5.1 The Layout Load Function

Before the layout component, we need a **load function** that provides data to it. Load functions run BEFORE the component renders.

**File: `src/routes/+layout.ts`**

```typescript
/**
 * +layout.ts
 * Root layout load function demonstrating:
 * - Universal load function (runs on server + client)
 * - TypeScript with SvelteKit generated types
 * - Returning shared layout data accessible by all child pages
 */
import type { LayoutLoad } from './$types';

export const load: LayoutLoad = () => {
	return {
		siteName: 'Acme Corp',
		siteDescription: 'Lorem ipsum dolor sit amet — Build extraordinary products with our next-generation platform.'
	};
};
```

- **`import type { LayoutLoad } from './$types'`** — SvelteKit auto-generates types for every route. You never write these manually.
- **`export const load: LayoutLoad`** — A **universal load function** (`.ts`, not `.server.ts`). "Universal" means it runs on the server during SSR AND on the client during navigation. For server-only logic (database queries), use `+layout.server.ts`.
- **The return value** — Becomes available as `data` in `+layout.svelte`. Because this is the ROOT layout, this data is available to EVERY page.

## 5.2 The Layout Component

This is the largest and most important file — it defines global styles, the design token system, and error handling.

**File: `src/routes/+layout.svelte`**

```svelte
<!--
  +layout.svelte
  Root layout demonstrating:
  - $props with LayoutProps typing (SvelteKit 2.16+)
  - <svelte:head> for global SEO meta tags
  - <svelte:boundary> for top-level error handling with failed snippet
  - {@render children()} replacing deprecated <slot />
  - Global CSS reset and design tokens via scoped styles
  - ScrollProgress and Navbar as persistent layout elements
-->
<script lang="ts">
	import type { LayoutProps } from './$types';
	import ScrollProgress from '$lib/components/ScrollProgress.svelte';
	import Navbar from '$lib/components/Navbar.svelte';

	let { data, children }: LayoutProps = $props();
</script>

<svelte:head>
	<title>{data.siteName}</title>
	<meta name="description" content={data.siteDescription} />
	<meta name="viewport" content="width=device-width, initial-scale=1" />
	<meta charset="utf-8" />
	<link rel="preconnect" href="https://fonts.googleapis.com" />
	<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous" />
	<link
		href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;800&family=Sofia+Sans:wght@400;500;600;700&display=swap"
		rel="stylesheet"
	/>
</svelte:head>

<ScrollProgress />
<Navbar siteName={data.siteName} />

<svelte:boundary>
	{@render children()}

	{#snippet failed(error, reset)}
		<div class="error-boundary">
			<h2 class="error-boundary__title">Something went wrong</h2>
			<p class="error-boundary__message">
				{error instanceof Error ? error.message : 'An unexpected error occurred.'}
			</p>
			<button class="error-boundary__btn" onclick={reset}>Try again</button>
		</div>
	{/snippet}
</svelte:boundary>

<style>
	/*
	 * =====================================================================
	 * DESIGN TOKEN SYSTEM — CSS Custom Properties
	 * =====================================================================
	 *
	 * HOW IT WORKS:
	 * 1. :root defines the GLOBAL default palette — these are your site-wide
	 *    colors. Every component reads from these variables.
	 *
	 * 2. Each section component uses a LOCAL --section-* variable that
	 *    falls back to the global token, e.g.:
	 *      background: var(--section-bg, var(--color-bg));
	 *
	 * 3. To give ONE section a unique color, just set --section-* on that
	 *    section's wrapper in +page.svelte (or via a style prop). E.g.:
	 *
	 *      <Features --section-bg="#1a1a2e" --section-accent="oklch(70% 0.2 150)" />
	 *
	 *    This overrides ONLY that section — everything else stays default.
	 *
	 * 4. To change the ENTIRE site palette, just update the :root values
	 *    below. Every component will inherit the new colors automatically.
	 *
	 * TOKEN NAMING CONVENTION:
	 *   --color-bg            → page/section background
	 *   --color-bg-elevated   → cards, modals, elevated surfaces
	 *   --color-bg-subtle     → very faint tinted backgrounds (stats row, etc.)
	 *   --color-text-primary  → headings, high-emphasis text
	 *   --color-text-body     → body paragraphs, default text
	 *   --color-text-muted    → secondary labels, metadata, captions
	 *   --color-text-faint    → placeholder text, disabled states
	 *   --color-accent        → primary brand/accent color (buttons, highlights)
	 *   --color-accent-light  → lighter variant of accent (hover states, badges)
	 *   --color-accent-dark   → darker variant of accent (gradient start)
	 *   --color-border        → default border color (cards, dividers)
	 *   --color-border-accent → accent-tinted borders (hover, focus rings)
	 *   --color-success       → success states (form confirmations, etc.)
	 *
	 * SECTION-LEVEL OVERRIDE TOKENS (set on each <section> root element):
	 *   --section-bg, --section-bg-elevated, --section-bg-subtle,
	 *   --section-text-primary, --section-text-body, --section-text-muted,
	 *   --section-text-faint, --section-accent, --section-accent-light,
	 *   --section-accent-dark, --section-border, --section-border-accent
	 *
	 * EXAMPLE — Making the Features section green-themed:
	 *     <Features
	 *       --section-accent="#22c55e"
	 *       --section-accent-light="#4ade80"
	 *       --section-accent-dark="#16a34a"
	 *       --section-bg-subtle="rgba(34, 197, 94, 0.03)"
	 *       --section-border-accent="rgba(34, 197, 94, 0.2)"
	 *     />
	 * =====================================================================
	 */
	:global(:root) {
		/* ── Background Tokens ─────────────────────────────────────────────
		 * --color-bg:           The main page background (darkest layer).
		 * --color-bg-elevated:  Cards, popups — slightly lighter than bg.
		 * --color-bg-subtle:    Very faint tinted bg for alternating sections.
		 */
		--color-bg: #0a0a14;
		--color-bg-elevated: rgba(241, 245, 249, 0.03);
		--color-bg-subtle: rgba(139, 92, 246, 0.03);

		/* ── Text Tokens ───────────────────────────────────────────────────
		 * Four-level text hierarchy from brightest to dimmest:
		 * --color-text-primary: Headings, hero text — highest contrast.
		 * --color-text-body:    Default body text — comfortable reading.
		 * --color-text-muted:   Subheadings, descriptions.
		 * --color-text-faint:   Placeholders, disclaimers, disabled labels.
		 */
		--color-text-primary: #f1f5f9;
		--color-text-body: #e2e8f0;
		--color-text-muted: #94a3b8;
		--color-text-faint: #64748b;

		/* ── Accent / Brand Tokens ─────────────────────────────────────────
		 * --color-accent:       Primary brand color (purple #8b5cf6).
		 * --color-accent-light: Lighter variant for badges (#c4b5fd).
		 * --color-accent-dark:  Darker variant for gradient start (#6366f1).
		 * --color-accent-extra: Third gradient stop (#a855f7).
		 */
		--color-accent: #8b5cf6;
		--color-accent-light: #c4b5fd;
		--color-accent-dark: #6366f1;
		--color-accent-extra: #a855f7;

		/* ── Border Tokens ─────────────────────────────────────────────────
		 * --color-border:        Subtle border for cards and dividers.
		 * --color-border-accent: Accent-tinted border for hover/focus.
		 */
		--color-border: rgba(148, 163, 184, 0.08);
		--color-border-accent: rgba(139, 92, 246, 0.2);

		/* ── Semantic Tokens ───────────────────────────────────────────────
		 * --color-success: Success confirmations (CTA form, checkmarks).
		 */
		--color-success: #22c55e;
	}

	:global(*) {
		margin: 0;
		padding: 0;
		box-sizing: border-box;
	}

	:global(html) {
		scroll-behavior: smooth;
	}

	:global(body) {
		font-family: 'Sofia Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
		background: var(--color-bg);
		color: var(--color-text-body);
		-webkit-font-smoothing: antialiased;
		-moz-osx-font-smoothing: grayscale;
		overflow-x: hidden;
	}

	:global(h1, h2, h3, h4, h5, h6) {
		font-family: 'Montserrat', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
	}

	:global(a) {
		color: inherit;
	}

	:global(button) {
		font-family: inherit;
	}

	.error-boundary {
		min-height: 60vh;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		padding: 2rem;
		text-align: center;
	}

	.error-boundary__title {
		font-size: 2rem;
		font-weight: 800;
		color: var(--color-text-primary);
		margin-bottom: 1rem;
	}

	.error-boundary__message {
		color: var(--color-text-muted);
		font-size: 1rem;
		margin-bottom: 2rem;
		max-width: 400px;
	}

	.error-boundary__btn {
		padding: 0.75rem 1.5rem;
		background: linear-gradient(135deg, var(--color-accent-dark), var(--color-accent));
		color: #fff;
		border: none;
		border-radius: 0.5rem;
		font-weight: 600;
		cursor: pointer;
		font-size: 0.9rem;
	}

	.error-boundary__btn:hover {
		filter: brightness(1.1);
	}
</style>
```

Let's examine every section of this file:

### The Script Block

```typescript
import type { LayoutProps } from './$types';
```

`LayoutProps` is a SvelteKit-generated type (SvelteKit 2.16+) that gives us the correctly-typed `data` prop (from our load function) AND the `children` snippet.

```typescript
let { data, children }: LayoutProps = $props();
```

The Svelte 5 way to declare props using `$props()`. We destructure:
- **`data`** — The object from `+layout.ts` (contains `siteName`, `siteDescription`).
- **`children`** — A snippet representing the child page's content. In Svelte 4, you'd use `<slot />`. In Svelte 5, children is a renderable snippet.

### The Head Block

`<svelte:head>` injects into the document's `<head>`. We load **two Google Font families**:
- **Montserrat** (400–800) — For headings. Geometric sans-serif, authoritative and modern.
- **Sofia Sans** (400–700) — For body text. Humanist sans-serif, extremely readable at small sizes.

The `rel="preconnect"` links establish connections to Google's servers early, reducing latency.

### The Persistent Components

```svelte
<ScrollProgress />
<Navbar siteName={data.siteName} />
```

Rendered OUTSIDE page content, so they persist across navigations.

### The Error Boundary

`<svelte:boundary>` catches runtime errors in child content:
- **`{@render children()}`** — Renders the current page. Replaces the old `<slot />` from Svelte 4.
- **`{#snippet failed(error, reset)}`** — Shows a friendly error message with a "Try again" button that calls `reset` to re-render.

### The Design Token System

The `:global(:root)` block defines our entire color palette as CSS custom properties. Every component uses the two-tier pattern:

```css
color: var(--section-accent, var(--color-accent));
```

This reads: "Use `--section-accent` if defined, otherwise fall back to `--color-accent` from `:root`."

- **To change the whole site's accent**: Edit `--color-accent` in `:root`.
- **To change ONE section's accent**: Pass `--section-accent="#22c55e"` as a prop.

### The Global Reset

The `:global()` wrapper makes styles apply to the ENTIRE document (Svelte normally scopes CSS to the component):
- Universal reset removes default margins/padding.
- `box-sizing: border-box` includes padding in element widths.
- `scroll-behavior: smooth` enables smooth anchor scrolling.
- Body sets Sofia Sans as default font with dark background.
- All headings use Montserrat.

---

# Chapter 6 — The Scroll Progress Bar

Now we are going to build our first visual component. It's a thin progress bar at the very top of the page that shows how far the user has scrolled.

Let's create the components folder first:

```bash
mkdir -p src/lib/components
```

**File: `src/lib/components/ScrollProgress.svelte`**

```svelte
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
```

Let's walk through every concept in this component:

### The Tween Class

```typescript
import { Tween } from 'svelte/motion';
```

`Tween` is a Svelte 5 class that smoothly interpolates between values. In Svelte 4, you'd use `tweened()` — a function that returned a store. In Svelte 5, it's a proper class with a cleaner API:

```typescript
const progress = new Tween(0, {
	duration: 200,
	easing: cubicOut
});
```

- The first argument (`0`) is the initial value.
- `duration: 200` — The animation takes 200 milliseconds.
- `easing: cubicOut` — The animation decelerates as it reaches its target (eases out). This makes the bar feel responsive rather than robotic.

### The $effect Rune

```typescript
$effect(() => {
	progress.target = viewport.scrollProgress;
});
```

`$effect` runs code whenever its **dependencies** change. Svelte 5 automatically tracks which reactive values you read inside and re-runs when any change.

Here, we read `viewport.scrollProgress` (which reads `scrollY.current`). Every time the user scrolls: `scrollY.current` changes → `viewport.scrollProgress` recalculates → `$effect` re-runs → `progress.target` updates → `Tween` smoothly animates `progress.current` toward the new value.

This is a **reactive pipeline**: scroll event → reactive primitive → derived computation → tween animation → DOM update.

### The style: Directive

```svelte
<div class="scroll-progress__bar" style:width="{progress.current * 100}%"></div>
```

`style:width` is Svelte's shorthand for setting a single CSS property inline. It's equivalent to `style="width: {progress.current * 100}%"` but more readable and type-safe.

### Accessibility

```svelte
<div
	role="progressbar"
	aria-valuenow={Math.round(progress.current * 100)}
	aria-valuemin={0}
	aria-valuemax={100}
	aria-label="Page scroll progress"
>
```

Screen readers can't see visual progress bars, so we use ARIA attributes:
- **`role="progressbar"`** — Tells assistive technology this is a progress indicator.
- **`aria-valuenow`** — The current value (0–100).
- **`aria-valuemin`** / **`aria-valuemax`** — The range.
- **`aria-label`** — A human-readable description.

### The CSS

- **`position: fixed; top: 0; z-index: 100`** — Sticks to the top of the viewport, above everything.
- **`will-change: width`** — Tells the browser the width will animate frequently, enabling GPU compositing optimizations.
- **Three-stop gradient** using our accent tokens — changing the tokens changes the bar color automatically.

---

# Chapter 7 — The Navbar

Now we are going to build the navigation bar. This is one of the most complex components because it handles responsive behavior, scroll state, mobile menus, and accessibility.

**File: `src/lib/components/Navbar.svelte`**

```svelte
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

	:global(.navbar__logo) {
		color: var(--color-accent);
		font-size: 1.5rem;
	}

	.navbar__nav {
		display: none;
		gap: 2rem;
	}

	@media (min-width: 768px) {
		.navbar__nav { display: flex; }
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
		.navbar__toggle { display: none; }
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

	.navbar__hamburger::before { top: -6px; }
	.navbar__hamburger::after { top: 6px; }

	.navbar__hamburger--open { background: transparent; }
	.navbar__hamburger--open::before { transform: translateY(6px) rotate(45deg); }
	.navbar__hamburger--open::after { transform: translateY(-6px) rotate(-45deg); }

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
```

This component introduces several Svelte 5 concepts. Let's go through them:

### $state — Reactive Mutable State

```typescript
let mobileMenuOpen = $state(false);
```

`$state` creates a reactive variable. When `mobileMenuOpen` changes, every part of the template that reads it automatically updates. In Svelte 4, this would just be `let mobileMenuOpen = false` — but in Svelte 5, `$state` makes the reactivity explicit.

### $derived — Computed Values

```typescript
let navbarSolid = $derived(viewport.isScrolled);
```

`$derived` creates a value that automatically recalculates when its dependencies change. `navbarSolid` becomes `true` when the user scrolls > 50px, causing the navbar to gain a solid frosted-glass background.

### Class Arrays (Svelte 5.16+)

```svelte
class={[
	'navbar',
	navbarSolid && 'navbar--solid',
	mobileMenuOpen && 'navbar--menu-open'
]}
```

You can pass an array to `class`. Falsy values are filtered out. When `navbarSolid` is `false`, `'navbar--solid'` becomes `false` and is excluded. This replaces the old `class:navbar--solid={navbarSolid}` directive syntax.

### The @attach Directive

```svelte
{@attach clickOutside}
```

`@attach` attaches behavior to a DOM element. Our `clickOutside` function:
1. Receives the DOM node.
2. Adds a click listener to the entire document.
3. Checks if the click was OUTSIDE the node.
4. If so, closes the mobile menu.
5. Returns a cleanup function that removes the listener on destroy.

This pattern is called an **attachment** (previously "action" in Svelte 4). The `@attach` syntax is the Svelte 5 replacement.

### Snippets

```svelte
{#snippet navLink(link: { href: string; label: string })}
	<a href={link.href} class="nav__link" onclick={closeMobileMenu}>
		{link.label}
	</a>
{/snippet}
```

Snippets are reusable chunks of markup. We define `navLink` once and render it with `{@render navLink(link)}` in both the desktop nav AND mobile nav, avoiding duplication.

### The Hamburger Animation (Pure CSS)

The hamburger menu uses CSS pseudo-elements (`::before` and `::after`) for the three lines. When open:
- The middle line becomes transparent.
- The top line rotates 45° down.
- The bottom line rotates -45° up.
- Result: an ✕ close icon — no JavaScript animation needed.

### Frosted Glass Effect

```css
.navbar--solid {
	background: color-mix(in srgb, var(--color-bg) 85%, transparent);
	backdrop-filter: blur(12px);
}
```

`color-mix()` creates a semi-transparent version of our background color. `backdrop-filter: blur(12px)` blurs everything behind the navbar, creating a frosted glass effect. The 85% opacity lets the blur show through while keeping the navbar readable.

### Accessibility Highlights

- **`aria-label="Main navigation"`** / **`aria-label="Mobile navigation"`** — Identifies nav landmarks.
- **`aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}`** — Dynamic label for the toggle button.
- **`aria-expanded={mobileMenuOpen}`** — Tells screen readers if the menu is open.
- **`aria-hidden="true"` on the icon** — Decorative icons are hidden from assistive technology.

---

# Chapter 8 — The Hero Section

Now we are going to build the hero — the very first thing users see when they land on our page. This is the most animation-heavy component in our project, featuring a parallax background, a typewriter effect, entrance transitions, and a pulsing badge.

**File: `src/lib/components/Hero.svelte`**

```svelte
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

	let {
		headline = 'Build something extraordinary',
		subheadline = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam.'
	}: Props = $props();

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
					that's <span class="hero__rotating-word">{displayedText}</span
					><span class="hero__cursor">|</span>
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

	.hero__gradient {
		position: absolute;
		inset: 0;
		background:
			radial-gradient(ellipse 60% 50% at 50% 0%,
				color-mix(in srgb, var(--section-accent-dark, var(--color-accent-dark)) 15%, transparent) 0%,
				transparent 60%),
			radial-gradient(ellipse 40% 40% at 70% 20%,
				color-mix(in srgb, var(--section-accent, var(--color-accent)) 10%, transparent) 0%,
				transparent 50%);
	}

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

	.hero__typed { display: inline; }

	.hero__rotating-word {
		background: linear-gradient(135deg,
			var(--section-accent, var(--color-accent)),
			var(--section-accent-dark, var(--color-accent-dark)),
			var(--section-accent-extra, var(--color-accent-extra)));
		-webkit-background-clip: text;
		-webkit-text-fill-color: transparent;
		background-clip: text;
	}

	.hero__cursor {
		color: var(--section-accent, var(--color-accent));
		animation: blink 1s step-end infinite;
		font-weight: 300;
	}

	@keyframes blink { 50% { opacity: 0; } }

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

	.hero__btn--primary {
		background: linear-gradient(135deg,
			var(--section-accent-dark, var(--color-accent-dark)),
			var(--section-accent, var(--color-accent)));
		color: #fff;
		box-shadow: 0 4px 20px color-mix(in srgb,
			var(--section-accent-dark, var(--color-accent-dark)) 30%, transparent);
	}

	.hero__btn--primary:hover {
		box-shadow: 0 6px 30px color-mix(in srgb,
			var(--section-accent-dark, var(--color-accent-dark)) 50%, transparent);
		transform: translateY(-1px);
	}

	.hero__btn--secondary {
		background: var(--section-bg-elevated, var(--color-bg-elevated));
		color: var(--section-text-body, var(--color-text-body));
		border: 1px solid color-mix(in srgb,
			var(--section-text-muted, var(--color-text-muted)) 20%, transparent);
	}

	.hero__btn--secondary:hover {
		background: color-mix(in srgb,
			var(--section-text-primary, var(--color-text-primary)) 10%, transparent);
		border-color: color-mix(in srgb,
			var(--section-text-muted, var(--color-text-muted)) 40%, transparent);
	}

	:global(.hero__btn-arrow) {
		transition: transform 0.2s ease;
	}

	.hero__btn--primary:hover :global(.hero__btn-arrow) {
		transform: translateX(3px);
	}
</style>
```

This is a complex component — let's break it down piece by piece.

### The Spring Class (Parallax)

```typescript
import { Spring } from 'svelte/motion';

const parallax = new Spring(0, { stiffness: 0.03, damping: 0.8 });
```

`Spring` simulates a physical spring. Unlike `Tween` (fixed duration), `Spring` uses physics — it can overshoot, bounce, and settle naturally.

- **`stiffness: 0.03`** — How fast it chases the target. Low = slow, floaty. Perfect for parallax.
- **`damping: 0.8`** — How quickly oscillation dies. High = less bouncing.

```typescript
$effect(() => {
	parallax.target = (scrollY.current ?? 0) * 0.3;
});
```

Every scroll event updates `parallax.target` to 30% of scroll position. The Spring smoothly animates `parallax.current` toward this target — creating buttery parallax on the background grid.

### The Typewriter Effect

This is a great example of `$effect` with proper **teardown**:

```typescript
$effect(() => {
	const word = currentWord;      // ← dependency: re-runs when word changes
	let timer: ReturnType<typeof setTimeout>;

	function type() {
		if (!isDeleting) {
			if (displayedText.length < word.length) {
				displayedText = word.slice(0, displayedText.length + 1);
				timer = setTimeout(type, 80);   // type one char every 80ms
			} else {
				timer = setTimeout(() => {
					isDeleting = true;
					type();
				}, 2000);                        // pause 2s when complete
			}
		} else {
			if (displayedText.length > 0) {
				displayedText = displayedText.slice(0, -1);
				timer = setTimeout(type, 40);   // delete faster (40ms)
			} else {
				isDeleting = false;
				wordIndex = (wordIndex + 1) % rotatingWords.length;
			}
		}
	}

	type();

	return () => clearTimeout(timer);   // ← TEARDOWN
});
```

The flow: type "innovative" → pause 2s → delete → type "scalable" → ...

The **teardown function** (`return () => clearTimeout(timer)`) is critical. When the effect re-runs (because `currentWord` changed) or when the component is destroyed, Svelte calls this to clean up. Without it, we'd have memory leaks and ghost timers running forever.

### Svelte Transitions

```svelte
{#if visible}
	<div class="hero__badge" in:fly={{ y: -20, duration: 600, delay: 200 }}>
	<h1 in:fly={{ y: 30, duration: 800, delay: 400, easing: cubicOut }}>
	<p in:fade={{ duration: 600, delay: 700 }}>
	<div in:fly={{ y: 20, duration: 600, delay: 900 }}>
{/if}
```

- **`in:fly`** — Slides the element in. `y: -20` = from above; `y: 30` = from below.
- **`in:fade`** — Fades from opacity 0 to 1.
- **`delay`** — Staggers the animations: badge (200ms) → headline (400ms) → subtext (700ms) → buttons (900ms).

The `visible` state is `false` initially and set to `true` in a mount-time `$effect`, which triggers all entrance animations.

### The Background Layers

The hero has two background layers that move with parallax:

1. **`hero__gradient`** — Two radial gradients using our accent colors at low opacity (15% and 10%). Creates an ambient glow.
2. **`hero__grid`** — A CSS grid pattern made with `linear-gradient`. Uses `mask-image: radial-gradient(...)` to fade the grid at the edges.

### The Rotating Word Gradient

```css
.hero__rotating-word {
	background: linear-gradient(135deg, ...);
	-webkit-background-clip: text;
	-webkit-text-fill-color: transparent;
	background-clip: text;
}
```

`background-clip: text` clips the gradient to the text shape, making the typed word appear in a colorful gradient. This is a widely-supported technique for gradient text.

### Responsive Mobile Buttons

```css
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
```

On mobile (< 480px), buttons stack vertically and stretch to full width (capped at 280px). The `justify-content: center` keeps the icon and text centered within each button.

---

# Chapter 9 — The Features Grid

Now we are going to build the features section — a responsive grid of cards that animate into view as the user scrolls down. This component showcases some of the most powerful new Svelte 5 patterns.

**File: `src/lib/components/Features.svelte`**

```svelte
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
		<div class="feature-card__icon" aria-hidden="true">
			<feature.icon size={32} weight="duotone" />
		</div>
		<h3 class="feature-card__title" id="{uid}-feature-{index}">{feature.title}</h3>
		<p class="feature-card__desc">{feature.description}</p>
	</article>
{/snippet}

<section class="features" id="features">
	<div class="features__container">
		<div class="features__header">
			<span class="features__label">Features</span>
			<h2 class="features__title">Everything you need to ship faster</h2>
			<p class="features__sub">
				Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore.
			</p>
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
		.features__grid { grid-template-columns: repeat(2, 1fr); }
	}

	@media (max-width: 640px) {
		.features__grid { grid-template-columns: 1fr; }
	}

	.feature-card {
		background: var(--section-bg-elevated, var(--color-bg-elevated));
		border: 1px solid var(--section-border, var(--color-border));
		border-radius: 1rem;
		padding: clamp(1.5rem, 3vw, 2rem);
		opacity: 0;
		transform: translateY(30px);
		transition: opacity 0.6s ease, transform 0.6s ease,
			background 0.2s ease, border-color 0.2s ease;
	}

	.feature-card--visible {
		opacity: 1;
		transform: translateY(0);
	}

	.feature-card:hover {
		background: color-mix(in srgb,
			var(--section-text-primary, var(--color-text-primary)) 6%, transparent);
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
```

This component introduces several important new concepts:

### $state.raw — Non-Deep Reactive State

```typescript
const features = $state.raw<Feature[]>([...]);
```

`$state.raw` is a performance optimization. Regular `$state` makes the object **deeply reactive** — every nested property becomes reactive. For data that never changes (like our feature list), that's wasteful. `$state.raw` makes only the top-level variable reactive (reassignment triggers updates), but the internal properties are NOT tracked. Since we never modify individual features, this is perfect.

### The Attachment Type and IntersectionObserver

```typescript
import type { Attachment } from 'svelte/attachments';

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
```

This is a **factory function** that returns an `Attachment`. Each card gets its own observer:

1. When 20% of the card is visible (`threshold: 0.2`), it adds the card's index to `visibleCards`.
2. It immediately unobserves (the animation should only happen once).
3. The cleanup function disconnects the observer on component destroy.

We create a new `Set` instead of mutating because `$state` tracks by reference — `visibleCards.add(index)` wouldn't trigger a re-render since the Set reference doesn't change. But `visibleCards = new Set([...visibleCards, index])` creates a new Set, which DOES trigger reactivity.

### $props.id() — Unique Accessible IDs

```typescript
const uid = $props.id();
```

`$props.id()` generates a unique ID prefix for this component instance. We use it to create `aria-labelledby` connections:

```svelte
<article aria-labelledby="{uid}-feature-{index}">
	<h3 id="{uid}-feature-{index}">{feature.title}</h3>
</article>
```

This ensures that if two `<Features />` components are on the same page, their IDs don't collide. Screen readers use `aria-labelledby` to announce what each article is about.

### Class Objects (Svelte 5.16+)

```svelte
class={['feature-card', { 'feature-card--visible': visibleCards.has(index) }]}
```

You can mix strings and objects in the class array. The object `{ 'feature-card--visible': visibleCards.has(index) }` adds the class only when the condition is truthy. This is similar to the `classnames` library in React, but built into Svelte.

### Dynamic Component Rendering

```svelte
<feature.icon size={32} weight="duotone" />
```

Since `feature.icon` is a Svelte `Component` type, we can render it directly as a tag. This is how we dynamically render different icons for each feature card without a switch statement.

### Staggered Animation

```svelte
style:transition-delay="{index * 100}ms"
```

Each card gets a progressively longer delay (0ms, 100ms, 200ms...). Combined with the intersection observer triggering `feature-card--visible`, this creates a beautiful cascade effect where cards appear one after another.

### Responsive Grid

```css
.features__grid {
	display: grid;
	grid-template-columns: repeat(3, 1fr);
	gap: 1.5rem;
}

@media (max-width: 1024px) {
	.features__grid { grid-template-columns: repeat(2, 1fr); }
}

@media (max-width: 640px) {
	.features__grid { grid-template-columns: 1fr; }
}
```

The grid adapts: 3 columns on desktop → 2 on tablet → 1 on mobile. CSS Grid handles the layout without any JavaScript.

---

# Chapter 10 — The Stats Section

Now we are going to build the statistics section — four animated counters that count up when they scroll into view. This component demonstrates the `Tween` class in a more advanced way than the scroll progress bar.

**File: `src/lib/components/Stats.svelte`**

```svelte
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
		.stats__grid { grid-template-columns: repeat(2, 1fr); }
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
```

### An Array of Tweens

```typescript
const tweens = stats.map(
	() => new Tween(0, { duration: 2000, easing: cubicOut })
);
```

We create one `Tween` per stat, all starting at `0`. When triggered, each tween animates from 0 to its target value over 2 seconds with a cubic ease-out.

### The Trigger Mechanism

```typescript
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
```

When 30% of the section is visible, we set every tween's target simultaneously. The `triggered` flag ensures this only happens once.

### The {@const} Tag

```svelte
{#each stats as stat, i (stat.label)}
	{@const displayValue = formatNumber(tweens[i].current, stat)}
	<div class="stats__item">
		<div class="stats__value">{displayValue}...</div>
	</div>
{/each}
```

`{@const}` creates a local constant INSIDE a template block. It's like a mini `let` that exists only within the `{#each}` iteration. This keeps our template readable — instead of inlining `formatNumber(tweens[i].current, stat)` everywhere, we assign it once.

### Number Formatting

```typescript
function formatNumber(n: number, stat: Stat): string {
	if (stat.value >= 1000 && Number.isInteger(stat.value)) {
		return Math.round(n).toLocaleString();   // "10,000"
	}
	if (!Number.isInteger(stat.value)) {
		return n.toFixed(1);                      // "99.9"
	}
	return Math.round(n).toString();              // "150"
}
```

The format adapts to the data:
- Large integers get comma separators via `toLocaleString()`.
- Decimals keep one decimal place via `toFixed(1)`.
- Small integers just get rounded.

### The Subtle Background

```css
.stats {
	background: var(--section-bg-subtle, var(--color-bg-subtle));
	border-top: 1px solid var(--section-border, var(--color-border));
	border-bottom: 1px solid var(--section-border, var(--color-border));
}
```

The stats section uses `--color-bg-subtle` (accent at ~3% opacity) to visually separate it from adjacent sections. The borders add a subtle divider line.

---

# Chapter 11 — The Testimonials Carousel

Now we are going to build a testimonial carousel with auto-rotation, manual controls, and parent-child state binding.

**File: `src/lib/components/Testimonials.svelte`**

```svelte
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

	.testimonials__carousel { overflow: hidden; border-radius: 1rem; }

	.testimonials__track {
		display: flex;
		transition: transform 0.5s cubic-bezier(0.4, 0, 0.2, 1);
	}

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

	.testimonial--active { opacity: 1; }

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

	.testimonial__avatar {
		width: clamp(2.5rem, 5vw, 3rem);
		height: clamp(2.5rem, 5vw, 3rem);
		border-radius: 50%;
		background: linear-gradient(135deg,
			var(--section-accent-dark, var(--color-accent-dark)),
			var(--section-accent, var(--color-accent)));
		display: flex;
		align-items: center;
		justify-content: center;
		color: #fff;
		font-weight: 700;
		font-size: 1.1rem;
		flex-shrink: 0;
	}

	.testimonial__info { display: flex; flex-direction: column; }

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

	.testimonials__arrow {
		width: 2.5rem;
		height: 2.5rem;
		border-radius: 50%;
		background: var(--section-bg-elevated, var(--color-bg-elevated));
		border: 1px solid color-mix(in srgb,
			var(--section-text-muted, var(--color-text-muted)) 15%, transparent);
		color: var(--section-text-body, var(--color-text-body));
		font-size: 1rem;
		cursor: pointer;
		transition: all 0.2s ease;
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.testimonials__arrow:hover {
		background: color-mix(in srgb,
			var(--section-accent, var(--color-accent)) 15%, transparent);
		border-color: color-mix(in srgb,
			var(--section-accent, var(--color-accent)) 30%, transparent);
	}

	.testimonials__dots { display: flex; gap: 0.5rem; }

	.testimonials__dot {
		width: 8px;
		height: 8px;
		border-radius: 50%;
		background: color-mix(in srgb,
			var(--section-text-muted, var(--color-text-muted)) 30%, transparent);
		border: none;
		cursor: pointer;
		transition: all 0.3s ease;
		padding: 0;
	}

	.testimonials__dot--active {
		background: var(--section-accent, var(--color-accent));
		width: 24px;
		border-radius: 4px;
	}
</style>
```

### $bindable — Two-Way Binding from Parent

```typescript
let { activeIndex = $bindable(0) }: Props = $props();
```

`$bindable` is a Svelte 5 rune that declares a prop as **bindable**. The parent can use `bind:activeIndex` to create a two-way binding:

```svelte
<!-- In +page.svelte -->
<Testimonials bind:activeIndex={testimonialIndex} />
```

When the carousel changes `activeIndex` (via auto-rotation or manual clicks), the parent's `testimonialIndex` updates too. And if the parent changes `testimonialIndex`, the carousel responds. This is **two-way data flow**.

The `= 0` provides a default value when no binding is provided.

### Auto-Rotation with $effect Teardown

```typescript
$effect(() => {
	if (paused) return;

	const interval = setInterval(() => {
		activeIndex = (activeIndex + 1) % testimonials.length;
	}, 5000);

	return () => clearInterval(interval);
});
```

This effect creates a 5-second interval that advances to the next testimonial. Key details:

- **Early return when paused** — When `paused` is `true`, we skip setting up the interval entirely. The effect re-runs when `paused` changes (because it reads `paused`).
- **Teardown** — `return () => clearInterval(interval)` cleans up the old interval whenever the effect re-runs.
- **Pause on hover** — `onmouseenter={() => (paused = true)}` / `onmouseleave={() => (paused = false)}` on the section element. When the user hovers, `paused` becomes `true` → effect re-runs → no interval is created → carousel stops.

### The Carousel Sliding Mechanism

```svelte
<div class="testimonials__track" style:transform="translateX({-activeIndex * 100}%)">
```

All testimonials are laid out in a horizontal flex row. Each takes `min-width: 100%`. We shift the entire track by `-activeIndex * 100%`:
- Index 0 → `translateX(0%)` — first card visible.
- Index 1 → `translateX(-100%)` — second card visible.
- Index 2 → `translateX(-200%)` — third card visible.

The CSS `transition: transform 0.5s cubic-bezier(0.4, 0, 0.2, 1)` makes this slide smoothly.

### The Active Dot Animation

```css
.testimonials__dot--active {
	background: var(--section-accent, var(--color-accent));
	width: 24px;
	border-radius: 4px;
}
```

The active dot morphs from a circle (8px wide, 50% border-radius) to a pill (24px wide, 4px border-radius). The `transition: all 0.3s ease` animates both width and border-radius simultaneously.

---

# Chapter 12 — The Call-to-Action

Now we are going to build the CTA (Call-to-Action) section — an email signup form with validation, a disabled/ready button state, and a success animation.

**File: `src/lib/components/Cta.svelte`**

```svelte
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
				Lorem ipsum dolor sit amet, consectetur adipiscing elit.
				Join thousands of teams already building with us.
			</p>

			{#if submitted}
				<div class="cta__success" in:scale={{ duration: 400, start: 0.9 }}>
					<span class="cta__success-icon">
						<CheckCircleIcon size={28} weight="fill" />
					</span>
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

	.cta__glow {
		position: absolute;
		top: 50%;
		left: 50%;
		transform: translate(-50%, -50%);
		width: 400px;
		height: 400px;
		background: radial-gradient(circle,
			color-mix(in srgb, var(--section-accent, var(--color-accent)) 10%, transparent) 0%,
			transparent 70%);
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

	.cta__input-wrap {
		display: flex;
		background: var(--section-bg-elevated, var(--color-bg-elevated));
		border: 1px solid color-mix(in srgb,
			var(--section-text-muted, var(--color-text-muted)) 15%, transparent);
		border-radius: 0.75rem;
		overflow: hidden;
		transition: border-color 0.2s ease;
	}

	@media (max-width: 480px) {
		.cta__input-wrap { flex-direction: column; }
		.cta__submit { border-radius: 0; }
	}

	.cta__input-wrap--focused {
		border-color: color-mix(in srgb,
			var(--section-accent, var(--color-accent)) 40%, transparent);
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

	.cta__submit {
		padding: 0.85rem 1.5rem;
		background: color-mix(in srgb,
			var(--section-accent, var(--color-accent)) 30%, transparent);
		border: none;
		color: rgba(255, 255, 255, 0.5);
		font-weight: 600;
		font-size: 0.9rem;
		cursor: not-allowed;
		transition: all 0.2s ease;
		white-space: nowrap;
	}

	.cta__submit--ready {
		background: linear-gradient(135deg,
			var(--section-accent-dark, var(--color-accent-dark)),
			var(--section-accent, var(--color-accent)));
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
```

### Form Handling with $state and $derived

```typescript
let email = $state('');
let submitted = $state(false);
let focused = $state(false);

let isValidEmail = $derived(
	email.length > 0 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
);
```

This is a clean pattern for form validation:
- `email` is bound to the input with `bind:value={email}`.
- `isValidEmail` is a **derived** value that automatically recalculates whenever `email` changes. The regex checks for a basic email pattern.
- `submitted` toggles between the form and success state.
- `focused` tracks whether the input is focused (for border highlighting).

### The bind:value Directive

```svelte
<input bind:value={email} ... />
```

`bind:value` creates a two-way binding between the input's value and our `$state` variable. As the user types, `email` updates automatically, which triggers `isValidEmail` to recalculate, which updates the button's disabled state — all reactively.

### Conditional Button Styling

```svelte
<button
	class={['cta__submit', { 'cta__submit--ready': isValidEmail }]}
	disabled={!isValidEmail}
>
```

When the email is invalid, the button is disabled and shows a faded appearance. When valid, `cta__submit--ready` applies the full gradient background and `cursor: pointer`. The transition between states is smooth thanks to `transition: all 0.2s ease`.

### The scale Transition

```svelte
{#if submitted}
	<div class="cta__success" in:scale={{ duration: 400, start: 0.9 }}>
```

`in:scale` animates the element from a smaller size (`start: 0.9` = 90% scale) to full size. Combined with an opacity fade, this creates a subtle "pop" effect when the success message appears.

### The Ambient Glow

```css
.cta__glow {
	background: radial-gradient(circle,
		color-mix(in srgb, var(--section-accent, var(--color-accent)) 10%, transparent) 0%,
		transparent 70%);
	pointer-events: none;
}
```

A large (400×400px) radial gradient centered behind the form creates an ambient glow effect. `pointer-events: none` ensures it doesn't interfere with clicking the form.

---

# Chapter 13 — The Footer

Now we are going to build the footer — the last section of our page. It features the brand logo, organized link columns, and a copyright notice.

**File: `src/lib/components/Footer.svelte`**

```svelte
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
				<p class="footer__tagline">
					Lorem ipsum dolor sit amet, consectetur adipiscing elit.
					Building the future of development.
				</p>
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
		.footer__links { grid-template-columns: repeat(2, 1fr); }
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
```

### Dynamic Default Props

```typescript
let { siteName = 'Acme Corp', year = new Date().getFullYear() }: Props = $props();
```

The `year` prop defaults to the current year via `new Date().getFullYear()`. This means the copyright notice automatically updates every year without us changing any code.

### Snippet for Link Columns

```svelte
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
```

We define a snippet that renders one link column. Then we loop over `linkGroups` and render it for each group:

```svelte
{#each linkGroups as group (group.title)}
	{@render linkColumn(group)}
{/each}
```

The `(group.title)` is a **keyed block** — Svelte uses the key to efficiently update the DOM when items change order. Without a key, Svelte would destroy and recreate elements unnecessarily.

### The :global() Workaround for Third-Party Components

```css
:global(.footer__logo) {
	color: var(--section-accent, var(--color-accent));
}
```

The `DiamondsFourIcon` component from `phosphor-svelte` renders its own internal markup. We pass `class="footer__logo"` to it, but since Svelte scopes CSS, our `.footer__logo` style wouldn't match the icon's internal element. `:global()` removes scoping for this specific rule, allowing it to target the class wherever it appears in the DOM.

### Responsive Two-Layout Footer

The footer uses a two-column grid (brand on left, links on right) that stacks on mobile:

```css
.footer__top {
	display: grid;
	grid-template-columns: 1.5fr 2fr;
}

@media (max-width: 768px) {
	.footer__top {
		grid-template-columns: 1fr;
	}
}
```

The `1.5fr 2fr` ratio gives the brand column slightly less space than the links, creating a balanced layout.

---

# Chapter 14 — The Page & Error Pages

Now we are going to create the actual pages that users will see. In SvelteKit, pages are files inside `src/routes/` that follow a naming convention: `+page.svelte` for the template, `+page.ts` for the data loading.

## 14.1 The Page Load Function

First, let's create the load function that provides data to our homepage.

**File: `src/routes/+page.ts`**

```typescript
/**
 * +page.ts
 * Page-specific load function demonstrating:
 * - PageLoad type from generated $types
 * - Accessing parent layout data via dependency tracking
 * - Returning page-specific data merged with layout data
 */
import type { PageLoad } from './$types';

export const load: PageLoad = () => {
	return {
		hero: {
			headline: 'Build something extraordinary',
			subheadline:
				'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam.'
		}
	};
};
```

This is similar to the layout load function but scoped to this specific page:

- **`PageLoad`** from `'./$types'` — SvelteKit generates this type for us. It knows the return type of the parent layout's load function, so `data` in our page component will have BOTH the layout data (`siteName`, `siteDescription`) AND the page data (`hero`).
- We return a `hero` object with the headline and subheadline text. In a real app, this data might come from a CMS API or database.

## 14.2 The Homepage Component

**File: `src/routes/+page.svelte`**

```svelte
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
```

Let's examine what's happening here:

### PageProps and Data Merging

```typescript
import type { PageProps } from './$types';

let { data }: PageProps = $props();
```

`PageProps` automatically includes the merged data from BOTH the layout load function AND the page load function. So `data` contains:
- `data.siteName` — from `+layout.ts`
- `data.siteDescription` — from `+layout.ts`
- `data.hero.headline` — from `+page.ts`
- `data.hero.subheadline` — from `+page.ts`

This is SvelteKit's **data inheritance** — child pages automatically receive all parent layout data.

### Page-Specific Head Tags

```svelte
<svelte:head>
	<title>Home — {data.siteName}</title>
	<meta property="og:title" content="{data.siteName} — {data.hero.headline}" />
	<meta property="og:description" content={data.hero.subheadline} />
</svelte:head>
```

This OVERRIDES the `<title>` set in `+layout.svelte`. The last `<title>` wins. We also add Open Graph meta tags for social media sharing.

### Component Composition

The `<main>` element simply composes all our section components in order. This is the beauty of component-based architecture — each section is self-contained with its own state, styles, and logic. The page just arranges them.

### Cross-Component Communication with bind:

```svelte
let testimonialIndex = $state(0);
...
<Testimonials bind:activeIndex={testimonialIndex} />
```

We create a `$state` variable in the page and bind it to the `Testimonials` component's `activeIndex` prop. Because `activeIndex` was declared with `$bindable()` inside Testimonials, changes flow BOTH ways:
- When the carousel auto-rotates, `testimonialIndex` updates in the page.
- If we had a button in the page that changed `testimonialIndex`, the carousel would jump to that slide.

This pattern is useful when you need multiple components to share state — for example, a "jump to testimonial" button in the hero section.

## 14.3 The Error Page

SvelteKit automatically shows `+error.svelte` when a page throws an error or returns an error status code.

**File: `src/routes/+error.svelte`**

```svelte
<!--
  +error.svelte
  SvelteKit error page demonstrating:
  - $app/state module for reactive page state (SvelteKit 2.12+)
  - Accessing page.status and page.error
  - Runes-compatible reactivity (no $: syntax)
-->
<script lang="ts">
	import { page } from '$app/state';
</script>

<svelte:head>
	<title>Error {page.status}</title>
</svelte:head>

<div class="error-page">
	<h1 class="error-page__code">{page.status}</h1>
	<p class="error-page__message">{page.error?.message ?? 'Page not found'}</p>
	<a href="/" class="error-page__link">Return home</a>
</div>

<style>
	.error-page {
		min-height: 80svh;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		text-align: center;
		padding: 2rem clamp(1.5rem, 5vw, 3rem);
	}

	.error-page__code {
		font-size: clamp(4rem, 15vw, 8rem);
		font-weight: 800;
		background: linear-gradient(135deg, var(--color-accent-dark), var(--color-accent));
		-webkit-background-clip: text;
		-webkit-text-fill-color: transparent;
		background-clip: text;
		line-height: 1;
		margin-bottom: 1rem;
	}

	.error-page__message {
		color: var(--color-text-muted);
		font-size: clamp(1rem, 2.5vw, 1.25rem);
		margin-bottom: 2rem;
		max-width: 480px;
	}

	.error-page__link {
		display: inline-flex;
		padding: 0.75rem 2rem;
		min-height: 2.75rem;
		background: var(--color-bg-elevated);
		border: 1px solid color-mix(in srgb, var(--color-text-muted) 20%, transparent);
		border-radius: 0.5rem;
		color: var(--color-text-body);
		text-decoration: none;
		font-weight: 600;
		font-size: 0.9rem;
		transition: all 0.2s ease;
	}

	.error-page__link:hover {
		background: color-mix(in srgb, var(--color-accent) 10%, transparent);
		border-color: color-mix(in srgb, var(--color-accent) 30%, transparent);
	}
</style>
```

### The $app/state Module

```typescript
import { page } from '$app/state';
```

`$app/state` is the Svelte 5 / SvelteKit 2.12+ way to access page state. In older versions, you'd use `$app/stores` with `$page`. The new `page` object is directly reactive — you access properties like `page.status` and `page.error` without any store subscription syntax.

- **`page.status`** — The HTTP status code (404, 500, etc.).
- **`page.error`** — The error object with a `message` property.
- **`page.error?.message ?? 'Page not found'`** — Optional chaining with a fallback. If `error` is null or has no message, we show "Page not found".

### The svh Unit

```css
.error-page {
	min-height: 80svh;
}
```

`svh` stands for "small viewport height". Unlike `vh`, which can cause layout issues on mobile Safari (where the address bar changes the viewport height), `svh` uses the smallest possible viewport height. This prevents the content from being hidden behind mobile browser UI elements.

---

# Chapter 15 — Testing

We also have a couple of test files in our project. Let's look at them.

## 15.1 The Unit Test

**File: `src/demo.spec.ts`**

```typescript
import { describe, expect, it } from 'vitest';

describe('sum test', () => {
	it('1 + 2 should be 3', () => {
		expect(1 + 2).toBe(3);
	});
});
```

This is a simple Vitest unit test demonstrating the basic structure:
- **`describe`** — Groups related tests together.
- **`it`** — Defines a single test case.
- **`expect(...).toBe(...)`** — An assertion that checks the result.

This runs in the "server" test project (Node.js environment) because its filename matches `*.spec.ts` but NOT `*.svelte.spec.ts`.

## 15.2 The Component Test

**File: `src/routes/page.svelte.spec.ts`**

```typescript
import { page } from 'vitest/browser';
import { describe, expect, it } from 'vitest';
import { render } from 'vitest-browser-svelte';
import Page from './+page.svelte';

describe('/+page.svelte', () => {
	it('should render h1', async () => {
		render(Page);

		const heading = page.getByRole('heading', { level: 1 });
		await expect.element(heading).toBeInTheDocument();
	});
});
```

This runs in the "client" test project (browser via Playwright) because its filename matches `*.svelte.spec.ts`:

- **`render(Page)`** — Renders the `+page.svelte` component in a real browser.
- **`page.getByRole('heading', { level: 1 })`** — Queries the DOM for an `<h1>` element using accessibility-friendly selectors (Testing Library style).
- **`await expect.element(heading).toBeInTheDocument()`** — Asserts the heading exists in the rendered DOM.

---

# Chapter 16 — Running & Verifying

Let's make sure everything works!

## 16.1 Starting the Dev Server

```bash
pnpm dev
```

This starts the Vite development server. You'll see output like:

```
  VITE v7.3.1  ready in 500 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

Open `http://localhost:5173/` in your browser. You should see:
- The scroll progress bar at the top
- The navbar with "Acme Corp" branding
- The hero section with the typewriter effect cycling through words
- The features grid (cards animate in as you scroll)
- The stats section (numbers count up as it enters the viewport)
- The testimonial carousel (auto-rotates every 5 seconds, pauses on hover)
- The CTA email form (button activates when a valid email is entered)
- The footer with link columns

## 16.2 Type Checking

```bash
pnpm run check
```

This runs `svelte-check`, which type-checks all `.svelte` and `.ts` files. You should see:

```
svelte-check found 0 errors, 0 warnings, and 0 hints
```

If you see errors, carefully read the message — it'll tell you exactly which file and line has the issue.

## 16.3 Running Tests

```bash
pnpm test
```

This runs all unit tests (in Node.js) and component tests (in headless Chromium). Both tests should pass:

```
✓ src/demo.spec.ts > sum test > 1 + 2 should be 3
✓ src/routes/page.svelte.spec.ts > /+page.svelte > should render h1

Test Files  2 passed (2)
Tests       2 passed (2)
```

## 16.4 Linting & Formatting

```bash
pnpm run lint
```

Checks that all files follow our ESLint rules and Prettier formatting.

```bash
pnpm run format
```

Automatically fixes any formatting issues.

## 16.5 Building for Production

```bash
pnpm run build
```

Creates an optimized production build. With the Vercel adapter, the output goes to `.vercel/output/`. You can preview it locally:

```bash
pnpm run preview
```

This serves the built files on `http://localhost:4173/`.

---

# Chapter 17 — The Design Token Theming System (Deep Dive)

Now that you've seen every component, let's revisit the theming system and understand how to customize it.

## 17.1 The Architecture

Our theming follows a **two-tier CSS custom property** pattern:

```
:root                     →  GLOBAL defaults (--color-*)
  ↓ inherited by
Each <section> element    →  LOCAL overrides (--section-*)
  ↓ consumed by
Component CSS rules       →  var(--section-*, var(--color-*))
```

Every color in every component is written as:

```css
color: var(--section-accent, var(--color-accent));
```

This CSS expression means:
1. First, look for `--section-accent` on this element or any ancestor.
2. If it's not set, fall back to `--color-accent` (which is always defined on `:root`).

## 17.2 Changing the Entire Site Theme

To change the whole site's color palette, edit the `:root` variables in `+layout.svelte`:

```css
:global(:root) {
	/* Change from purple to blue theme */
	--color-accent: #3b82f6;
	--color-accent-light: #93c5fd;
	--color-accent-dark: #1d4ed8;
	--color-accent-extra: #60a5fa;
	--color-border-accent: rgba(59, 130, 246, 0.2);
	--color-bg-subtle: rgba(59, 130, 246, 0.03);
}
```

Every component will automatically pick up the new colors. No component code needs to change.

## 17.3 Theming One Section

To make the Features section green while keeping everything else purple, pass CSS custom properties as component props in `+page.svelte`:

```svelte
<Features
	--section-accent="#22c55e"
	--section-accent-light="#4ade80"
	--section-accent-dark="#16a34a"
	--section-bg-subtle="rgba(34, 197, 94, 0.03)"
	--section-border-accent="rgba(34, 197, 94, 0.2)"
/>
```

Svelte automatically applies these as `style="--section-accent: #22c55e; ..."` on the component's root `<section>` element. CSS custom properties cascade down to all child elements within that section.

## 17.4 Token Reference

| Token | Default | Purpose |
|-------|---------|---------|
| `--color-bg` | `#0a0a14` | Page background |
| `--color-bg-elevated` | `rgba(241,245,249,0.03)` | Card/surface backgrounds |
| `--color-bg-subtle` | `rgba(139,92,246,0.03)` | Alternating section tint |
| `--color-text-primary` | `#f1f5f9` | Headings, hero text |
| `--color-text-body` | `#e2e8f0` | Body paragraphs |
| `--color-text-muted` | `#94a3b8` | Subheadings, descriptions |
| `--color-text-faint` | `#64748b` | Placeholders, disclaimers |
| `--color-accent` | `#8b5cf6` | Primary brand color |
| `--color-accent-light` | `#c4b5fd` | Light accent (badges) |
| `--color-accent-dark` | `#6366f1` | Dark accent (gradient start) |
| `--color-accent-extra` | `#a855f7` | Third gradient stop |
| `--color-border` | `rgba(148,163,184,0.08)` | Default card borders |
| `--color-border-accent` | `rgba(139,92,246,0.2)` | Hover/focus borders |
| `--color-success` | `#22c55e` | Success states |

---

# Chapter 18 — Appendix: Complete File Tree

Here's the final directory structure of our complete project:

```
svelte5-training/
├── .gitignore
├── .npmrc
├── .prettierignore
├── .prettierrc
├── eslint.config.js
├── package.json
├── pnpm-lock.yaml
├── pnpm-workspace.yaml
├── svelte.config.js
├── tsconfig.json
├── vite.config.ts
├── static/
│   └── robots.txt
├── src/
│   ├── app.d.ts
│   ├── app.html
│   ├── demo.spec.ts
│   ├── lib/
│   │   ├── index.ts
│   │   ├── assets/
│   │   │   └── favicon.svg
│   │   ├── components/
│   │   │   ├── Cta.svelte
│   │   │   ├── Features.svelte
│   │   │   ├── Footer.svelte
│   │   │   ├── Hero.svelte
│   │   │   ├── Navbar.svelte
│   │   │   ├── ScrollProgress.svelte
│   │   │   ├── Stats.svelte
│   │   │   └── Testimonials.svelte
│   │   └── utils/
│   │       └── viewport.svelte.ts
│   └── routes/
│       ├── +error.svelte
│       ├── +layout.svelte
│       ├── +layout.ts
│       ├── +page.svelte
│       ├── +page.ts
│       └── page.svelte.spec.ts
```

**Total source files: 20**
**Components: 8** (Hero, Features, Stats, Testimonials, CTA, Footer, Navbar, ScrollProgress)
**Routes: 5** (+layout.ts, +layout.svelte, +page.ts, +page.svelte, +error.svelte)
**Config files: 8** (package.json, svelte.config.js, vite.config.ts, tsconfig.json, eslint.config.js, .prettierrc, .npmrc, pnpm-workspace.yaml)

---

# Svelte 5 Features Cheat Sheet

Here's a quick reference of every Svelte 5 feature we used, organized by category:

## Runes (Reactive Primitives)

| Rune | Where Used | Purpose |
|------|-----------|---------|
| `$state` | Hero, Navbar, CTA, Testimonials, Features, Stats | Mutable reactive state |
| `$state.raw` | Features, Testimonials, Footer | Non-deep reactive state (perf optimization) |
| `$derived` | Navbar, Hero, CTA | Computed values that auto-recalculate |
| `$effect` | Hero, ScrollProgress, Testimonials | Side effects with auto-tracked deps |
| `$props` | All components | Declare component props |
| `$props.id()` | Features | Generate unique accessible IDs |
| `$bindable` | Testimonials | Declare bindable props for two-way binding |

## Template Syntax

| Feature | Where Used | Purpose |
|---------|-----------|---------|
| `{#snippet ...}` | Navbar, Features, Testimonials, Footer | Reusable markup blocks |
| `{@render ...}` | Navbar, Features, Testimonials, Footer | Render a snippet |
| `{@attach ...}` | Navbar, Features, Stats | Attach behavior to DOM elements |
| `{@const ...}` | Stats | Inline constant in template blocks |
| `class={[...]}` | Navbar, Features, Testimonials, CTA | Class arrays with conditional values |
| `class={{ ... }}` | Features, Testimonials, CTA | Class objects (conditional by key) |
| `style:prop` | ScrollProgress, Hero, Testimonials, Features | Inline style property shorthand |
| `bind:value` | CTA | Two-way input binding |
| `bind:activeIndex` | Page → Testimonials | Two-way component binding |
| `in:fly` / `in:fade` / `in:scale` | Hero, CTA | Entrance transitions |

## Motion & Animation

| Class | Where Used | Purpose |
|-------|-----------|---------|
| `new Tween(...)` | ScrollProgress, Stats | Smooth value interpolation (fixed duration) |
| `new Spring(...)` | Hero | Physics-based value interpolation |

## SvelteKit Features

| Feature | Where Used | Purpose |
|---------|-----------|---------|
| `+layout.ts` / `+page.ts` | Routes | Load functions for data |
| `LayoutProps` / `PageProps` | Layout, Page | Generated prop types |
| `$app/state` → `page` | Error page | Reactive page state |
| `<svelte:head>` | Layout, Page, Error | Inject into document head |
| `<svelte:boundary>` | Layout | Error boundary with recovery |
| `{@render children()}` | Layout | Render child page content |
| `$lib` alias | All components | Clean imports from `src/lib/` |

## Reactive Modules

| Pattern | Where Used | Purpose |
|---------|-----------|---------|
| `.svelte.ts` extension | viewport.svelte.ts | Enable runes in non-component files |
| `svelte/reactivity/window` | viewport.svelte.ts, Hero | Reactive window properties |
| Singleton class export | viewport.svelte.ts | Shared reactive state across components |

---

**Congratulations!** You've built a complete, production-ready SvelteKit application from scratch. Every file, every line of code, and every concept has been explained. You now have a solid foundation in Svelte 5, SvelteKit, TypeScript, and modern CSS practices.

To continue learning:
- Try changing the `:root` color tokens and watch the whole site update.
- Add a new section (e.g., a pricing table) by creating a new component in `src/lib/components/`.
- Create a new route by adding a `src/routes/about/+page.svelte` file.
- Experiment with the `@attach` directive by creating new attachment functions.
- Try the mdsvex integration by creating a `src/routes/blog/+page.svx` file.

Happy building! 🚀
