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
