# AGENTS.md — Hallmark

TanStack Start monorepo (React 19, TypeScript 6, Vite 8, Nitro, Tailwind v4, Biome).

## Commands

All commands require `bun --bun` prefix (Bun is the package manager, not npm/pnpm/yarn):

| Command | Script |
|---|---|
| dev server (port 3000) | `bun --bun run dev` |
| production build | `bun --bun run build` |
| test (Vitest, all suites) | `bun --bun run test` |
| lint | `bun --bun run lint` |
| format | `bun --bun run format` |
| lint + format (check) | `bun --bun run check` |
| regen route tree | `bun --bun run generate-routes` |
| add a shadcn component | `bun --bun x shadcn@latest add button` |

## UI Components

Prefer components from `src/components/ui/`. These are shadcn/ui components built on **Base UI** (not Radix). Add new ones with `bun --bun x shadcn@latest add <component-name>`. Import them from `@/components/ui/<name>` or `#/components/ui/<name>`.

## Architecture

- **Entrypoints**: `src/router.tsx` (router creation), `src/routes/__root.tsx` (root layout shell), `src/routes/index.tsx` (home page). No `index.html` — TanStack Start/Vite generates it.
- **Routing**: File-based in `src/routes/`. After adding/changing routes, run `generate-routes` to update `src/routeTree.gen.ts`. **Never edit `src/routeTree.gen.ts` manually** — it's auto-generated and excluded from Biome checks.
- **Server functions**: Co-located with routes via `createServerFn` or route `server` property. No separate server directory.
- **Server adapter**: Nitro (nightly, `npm:nitro-nightly@latest`). Build output in `dist/`.

## Tooling

- **Lint/Format**: Biome only (no ESLint, no Prettier). Config in `biome.json`. Ignores `routeTree.gen.ts` and `styles.css`.
- **CSS**: Tailwind v4 — use `@import "tailwindcss"` (not v3 `@tailwind` directives).
- **React Compiler**: Enabled via `babel-plugin-react-compiler`. No manual `useMemo`/`useCallback` needed in most cases.
- **Vitest**: No separate config file — reads `vite.config.ts` by convention. Test libs: `@testing-library/react`, `jsdom`.

## Imports

Path aliases `#/*` → `./src/*` and `@/*` → `./src/*` (defined in both `tsconfig.json` `paths` and `package.json` `imports`). Either alias works.

## CSS Conventions

- **Global styles** go in `src/styles.css` (Tailwind imports, `@theme`, `@layer base`, CSS variables).
- **Component styles** should use Tailwind utility classes directly in JSX. Avoid adding custom CSS classes to components — if a custom style is unavoidable, define it as a CSS variable in `src/styles.css` and reference that variable via a Tailwind utility class (e.g. `bg-my-var`). Do not add unscoped class-based styles in component files.

## Constraints

- No CI/CD workflows exist.
- No demo files were scaffolded (`includeExamples: false` in `.cta.json`).
- No database or migration tooling configured.

## Available skills

Load via `skill` tool when the task matches. Skills are installed at `~/.agents/skills/` and `~/.claude/skills/`.

### hallmark

Anti-AI-slop design for greenfield pages, audits, redesigns, and design extraction from URLs/screenshots. Invoke with `hallmark audit <target>`, `hallmark redesign <target>`, or `hallmark study <URL|image>`. Default behaviour (no verb) follows the Design flow.

### gsap-core

Core GSAP API — `gsap.to()`, `from()`, `fromTo()`, easing, stagger, matchMedia. Use for basic JS animation needs.

### gsap-timeline

Sequencing — `gsap.timeline()`, position parameter, nesting, playback. Use for multi-step choreographed animation.

### gsap-scrolltrigger

Scroll-driven animation — pinning, scrub, triggers, parallax. Use for scroll-linked effects.

### gsap-react

GSAP + React — `useGSAP` hook, refs, `gsap.context()`, cleanup. Use when animating inside React components. This project uses React; prefer `gsap-react` over `gsap-frameworks`.

### gsap-plugins

GSAP plugin registration — ScrollToPlugin, ScrollSmoother, Flip, Draggable, SplitText, CustomEase, etc. Use for plugin-specific features.

### gsap-frameworks

GSAP with Vue, Svelte, other non-React frameworks. Less relevant here (this is React) — use `gsap-react` instead.

### gsap-performance

Optimizing GSAP animations — prefer transforms, avoid layout thrashing, will-change, batching. Use when diagnosing jank or aiming for 60fps.

### gsap-utils

`gsap.utils` helpers — clamp, mapRange, random, snap, toArray, wrap, pipe. Use for math/utility needs in animation code.

### 12-principles-of-animation

Audit animation code against Disney's 12 principles adapted for web. Use when reviewing motion, implementing animations, or checking animation quality. Outputs file:line findings.

### animation-vocabulary

Reverse-lookup glossary that turns a vague description of a web animation or motion effect into its exact term. Use when the user asks "what's it called when…" without knowing the name.

### apple-design

Apple's approach to interface design and fluid, physical motion — gesture-driven UI, spring animations, drag/swipe/sheet interactions, momentum, interruptible transitions, translucent materials, reduced-motion. Use when building or reviewing gesture-driven or Apple-style interfaces.

### attention-architect

Audits and designs the overall story arc, informational hierarchy, and visual pacing of website landing pages. Use when a user wants to structure a page, plan its scroll narrative, or review how it guides attention.

### copy-auditor

Audits and refines website landing page copywriting for structural hierarchy, message relevance, and cognitive friction. Use when evaluating, rewriting, or drafting homepage or landing page copy.

### design-taste-frontend

Anti-slop frontend skill for landing pages, portfolios, and redesigns. Reads the brief, infers the right design direction, and ships interfaces that do not look templated. Real design systems when applicable, audit-first on redesigns, strict pre-flight check.

### editorial-designer

Audits and designs the visual rhythm, layout spacing, whitespace, and text compression of landing pages to mimic high-end interactive magazines and prevent reader fatigue. Use when reviewing page layout density, scannability, and scroll pacing.

### emil-design-eng

Encodes Emil Kowalski's philosophy on UI polish, component design, animation decisions, and the invisible details that make software feel great. Use for top-tier microinteraction and motion craft.

### fixing-motion-performance

Audit and fix animation performance issues — layout thrashing, compositor properties, scroll-linked motion, blur effects. Use when animations stutter, transitions jank, or reviewing animation performance.

### frontend-design

Guidance for distinctive, intentional visual design when building new UI or reshaping an existing one. Helps with aesthetic direction, typography, and avoiding templated defaults.

### high-end-visual-design

Teaches the AI to design like a high-end agency. Defines exact fonts, spacing, shadows, card structures, and animations that make a website feel expensive. Blocks common defaults that make AI designs look generic.

### image-to-code

Elite website image-to-code skill. Generates design images first, deeply analyses them, then implements the website to match. Prefers large, readable, section-specific images over tiny compressed boards.

### improve-animations

Survey a codebase's animation and motion code as a senior motion advisor, then produce a prioritised audit and self-contained implementation plans. Read-only on source code — it plans improvements, does not apply them.

### interaction-design

Design and implement microinteractions, motion design, transitions, and user feedback patterns. Use when adding polish to UI interactions, implementing loading states, or creating delightful user experiences.

### redesign-existing-projects

Upgrades existing websites and apps to premium quality. Audits current design, identifies generic AI patterns, and applies high-end design standards without breaking functionality.

### review-animations

Reviews animation and motion code against a high craft bar derived from Emil Kowalski's design engineering philosophy. Default to flagging; approval is earned.

### text-to-lottie

Create, edit, or fix Lottie/Bodymovin JSON animations for the local Skia Skottie player. Use for text-to-Lottie, SVG/logo/type animation, loaders/icons, state feedback, UI microinteractions, scene/camera motion, visual effects.

### to-spring-or-not-to-spring

Audit animation code for correct timing function selection. Use when reviewing motion implementations, debugging animations that feel wrong, or choosing between springs and easing. Outputs file:line findings.

### transitions-dev

Production-ready CSS transitions for web apps. Use when implementing notification badges, dropdowns, modals, panel reveals, page transitions, card resizes, number pop-ins, text swaps, icon swaps, success checks, avatar group hovers, or error state shakes.

### visual-auditor

Audits website key visuals, hero graphics, and interactive media against the Abstract-Literal / Relevant-Irrelevant Relevancy Plot. Use when evaluating, critiquing, or planning creative direction for landing page assets.
