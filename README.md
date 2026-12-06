# Roman Farooq — Portfolio

A multilingual portfolio showcasing my software engineering experience, education, and interests in embedded systems, space technology, and Earth observation. Built with Next.js, React, and TypeScript, with an interactive 3D hero and a responsive layout.

**[View live portfolio](https://romanfarooq.vercel.app)**

## Features

- **Interactive hero:** animated astronaut and International Space Station models, layered parallax backgrounds, and rotating headline text.
- **About section:** introduction, Meta Front-End Developer certificate, an interactive globe centered on Lahore, and an orbiting technology stack.
- **Experience and education:** shared timeline components with localized dates and descriptions.
- **14 languages:** localized content, navigation, and metadata, with right-to-left layouts for Arabic and Urdu.
- **Contact form:** client and server validation, email delivery through Resend, and submission feedback.
- **Search and sharing metadata:** localized canonical links, language alternates, Open Graph and Twitter cards, sitemap, and robots configuration.
- **Responsive navigation:** desktop links and an animated mobile menu, with smooth section scrolling.

## Built with

| Area              | Technology                                      |
| ----------------- | ----------------------------------------------- |
| Application       | Next.js App Router, React, TypeScript           |
| Styling           | Tailwind CSS v4, Funnel Display via `next/font` |
| Animation         | Motion                                          |
| 3D graphics       | Three.js, React Three Fiber, Drei               |
| Globe             | COBE                                            |
| Localization      | next-intl                                       |
| Language selector | Radix UI Select                                 |
| Form validation   | React Hook Form, Zod                            |
| Email             | Resend, React Email                             |
| Analytics         | Vercel Analytics                                |
| Code quality      | ESLint, Prettier                                |

The technologies displayed in the portfolio's skills section describe my broader toolkit; they are not all dependencies of this website.

## Run locally

Use a Node.js release supported by the Next.js version in `package.json`, with npm installed.

1. Clone the repository and open its directory.
2. Install dependencies:

   ```bash
   npm ci
   ```

3. Create `.env.local` in the project root:

   ```dotenv
   RESEND_API_KEY=your_resend_api_key
   ```

   Environment variables are validated in `src/env.ts`, which is imported by the Next.js configuration. Set this variable before running the development server or building the project. Keep real keys out of version control.

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open [localhost:3000/en](http://localhost:3000/en). Visiting `/` uses the configured locale detection, with English as the default locale.

## Commands

| Command                  | Purpose                                                           |
| ------------------------ | ----------------------------------------------------------------- |
| `npm run dev`            | Start the development server.                                     |
| `npm run build`          | Create a production build.                                        |
| `npm run start`          | Serve the production build.                                       |
| `npm run lint`           | Run ESLint.                                                       |
| `npm run lint:fix`       | Run ESLint and apply automatic fixes.                             |
| `npx prettier --check .` | Check formatting without changing files.                          |
| `npm run format:write`   | Format the project with Prettier.                                 |
| `npm run check`          | Format files and apply ESLint fixes; this command modifies files. |
| `npx tsc --noEmit`       | Check TypeScript types.                                           |

To preview production locally, run `npm run build` followed by `npm run start`. The repository currently has no automated test suite configured.

## Project structure

```text
public/
├── assets/images/       # WebP artwork, backgrounds, and organization logos
├── draco/               # Local Draco model decoders
└── models/              # Astronaut and space-station GLB models
src/
├── actions/email.ts     # Contact form server action
├── app/
│   ├── [locale]/        # Localized page, root layout, and metadata
│   ├── manifest.ts      # Web app manifest
│   ├── robots.ts
│   └── sitemap.ts
├── components/          # UI, timelines, animations, 3D models, email template
│   ├── icons/
│   ├── logos/
│   └── socials/
├── constants/           # Experience, education, skills, and social records
├── i18n/                # Routing, request configuration, navigation helpers
├── lib/                 # Shared utilities, validation, and scene transforms
├── messages/            # Translation JSON files
├── sections/            # Navbar, Hero, About, Experience, Education, Contact, Footer
├── styles/globals.css   # Tailwind theme and shared animation styles
├── env.ts               # Environment validation
├── global.d.ts          # Shared locale types
└── proxy.ts             # Locale routing middleware
```

The page is composed in `src/app/[locale]/page.tsx`. Imports use the `@/` alias for `src/`.

## Customize the content

| Change                                                      | Files                                                                                      |
| ----------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| Introduction, descriptions, labels, and translated metadata | `src/messages/*.json`                                                                      |
| Experience and education records, dates, logos, and links   | `src/constants/index.ts`, with matching message keys                                       |
| Skills and social profiles                                  | `src/constants/index.ts`                                                                   |
| About artwork and certificate link                          | `src/sections/About.tsx`                                                                   |
| Hero model positions, rotation, scale, and RTL transforms   | `src/lib/scene.ts`                                                                         |
| Hero models and loading behavior                            | `src/sections/Hero.tsx`, `src/components/Astronaut.tsx`, `src/components/SpaceStation.tsx` |
| Colors and shared animation styles                          | `src/styles/globals.css`                                                                   |
| Email sender and recipient                                  | `src/actions/email.ts`                                                                     |
| Copy-email button address                                   | `src/components/CopyEmailButton.tsx`                                                       |
| Site URL, social metadata, and preview image                | `src/app/[locale]/layout.tsx`                                                              |
| Sitemap and robots URLs                                     | `src/app/sitemap.ts`, `src/app/robots.ts`                                                  |
| App name and icons                                          | `src/app/manifest.ts` and icon files in `src/app/`                                         |

Experience and education dates use `YYYY-MM` strings. A `null` end date marks a current role. Record IDs and translation keys connect the constants to their localized descriptions.

### Localization

Supported languages are English, German, French, Spanish, Italian, Dutch, Swedish, Finnish, Czech, Chinese, Japanese, Korean, Arabic, and Urdu.

Locale configuration lives in `src/i18n/routing.ts`; translations live in `src/messages/<locale>.json`. Keep message keys aligned across languages. When adding a locale, update the locale list, labels, path mappings, and translation file, plus RTL configuration if needed. The layout generates locale parameters and sets the document language and direction.

Use the helpers in `src/i18n/navigation.ts` for locale-aware application links. Section navigation retains real fragment `href` destinations for crawlability while JavaScript handles scrolling without changing the URL.

### Contact email

The contact form uses a shared translated Zod schema on the client and server. Valid submissions are passed to a Next.js server action, rendered with `src/components/ContactEmail.tsx`, and sent through Resend.

Set `RESEND_API_KEY` and configure the sender and recipient in `src/actions/email.ts` for your Resend account. The current sender uses `onboarding@resend.dev`; production use with your own sender requires the corresponding Resend domain setup. Update the copy-email button and metadata contact address when adapting the portfolio for another person.

## Deployment

The portfolio is hosted on Vercel. To deploy your own instance:

1. Import the repository into Vercel as a Next.js project.
2. Add `RESEND_API_KEY` to the relevant deployment environments.
3. Deploy using the project's `npm run build` command.
4. Update the canonical domain in the layout, sitemap, and robots configuration when using a different URL.
5. Check locale routes, mobile and RTL layouts, model loading, and contact delivery on the deployed site.

The contact server action and email delivery require a server-capable Next.js deployment. Run performance checks against a production build rather than the development server.

## Assets

Images are stored in `public/assets/images/`, and the hero models are stored in `public/models/`. The About workspace image was selected from [this Pinterest pin](https://in.pinterest.com/pin/1142014418039832389/).

Third-party photographs, models, and brand logos retain their respective ownership. Confirm their source licenses and attribution requirements before redistributing or reusing them.
