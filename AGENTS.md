<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

# Project instructions

## Overview

This is Roman Farooq's multilingual portfolio, built with Next.js App Router, React, strict TypeScript, and Tailwind CSS v4. Read `README.md` for setup, implemented features, and customization details. Treat the current code as the source of truth and preserve the Next.js-generated blocks above.

## Structure

- `src/app/[locale]/page.tsx` composes the page sections; `layout.tsx` provides localization, document direction, font, metadata, and analytics.
- `src/sections/` contains Navbar, Hero, About, Experience, Education, Contact, and Footer.
- `src/components/` contains reusable UI, timeline components, animations, 3D models, the globe, and the email template. Icons, logos, and social SVGs have their own subdirectories and barrel exports.
- `src/constants/index.ts` stores experience, education, skills, and social records. Translated descriptions are referenced by keys.
- `src/messages/*.json` stores localized content. `src/i18n/` provides routing, message loading, and locale-aware navigation; `src/proxy.ts` handles locale routing.
- `src/actions/email.ts` implements contact email delivery. `src/env.ts` validates environment variables, and `src/lib/schema.ts` defines the shared contact form schema.
- `src/lib/` also contains shared utilities and 3D scene transforms. `src/styles/globals.css` defines theme tokens and shared animation styles.
- `public/` contains images, GLB models, and local Draco decoders. Search metadata routes and app icons live in `src/app/`.

## Code conventions

- Use the `@/` alias for imports from `src`. Follow existing named component exports, PascalCase component filenames, and explicit TypeScript prop/event types.
- Preserve server/client boundaries. Use `getTranslations` and `getLocale` in server components, and their hook equivalents in client components. Add client boundaries only where required.
- Keep website copy in translation files and structured content in existing constants. Keep translation keys aligned across all supported locales.
- Use helpers from `src/i18n/navigation.ts` for locale-aware application routes. Preserve semantic anchors and their valid destinations.
- English is the default locale. Arabic and Urdu use RTL layouts; use logical spacing/position utilities and check direction-sensitive changes.
- Use Tailwind utilities and existing theme tokens. Combine conditional classes with `cn` from `src/lib/utils.ts`.
- Prettier uses double quotes, semicolons, no trailing commas, and Tailwind class sorting. Format only files relevant to the task.
- Reuse existing components and SVG conventions before introducing new dependencies or abstractions.
- Preserve accessible headings, labels, alt text, keyboard interaction, expanded states, and text contrast.
- Clean up observers, animation frames, event listeners, and timers introduced by effects. Consider rendering and download costs when changing animated components.
- Inspect current files and the working-tree diff before editing. Preserve unrelated user changes. Keep README documentation aligned with implemented behavior.

## Setup and validation

- Use npm with the committed `package-lock.json`; install dependencies with `npm ci`.
- Set `RESEND_API_KEY` in an ignored environment file or deployment environment. Next config imports environment validation, so the variable is required for normal development and builds. Never expose real secrets in documentation or logs.
- `npm run dev` starts development; `npm run build` creates production output; `npm run start` serves it.
- Use `npm run lint`, `npx tsc --noEmit`, and checks appropriate to the change. For documentation-only changes, check formatting and file references.
- `npm run check` modifies files through Prettier and ESLint fixes; it is not a read-only test command. No automated test suite is currently configured.
- For UI changes, verify the relevant desktop/mobile layouts and an RTL locale when applicable. Assess performance against production output, and distinguish local checks from deployed results.
- Do not send real contact emails as a routine validation step.
- Read the relevant locally installed Next.js documentation before changing framework-specific behavior, as directed by the generated instructions above.
