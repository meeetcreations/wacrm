<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Working rules for every AI tool (Claude, Muse, others)

Live site: crm.meeetcreations.com, deployed from the `main` branch.

## Before any change
1. Pull the latest `main`. Never work from an old copy.
2. Create a new branch for the task, for example `claude/dashboard-design` or `muse/inbox-fix`.
3. Read the files you are about to change. Keep what the other tool built unless the owner asks to replace it.

## While working
- Change only what the task needs. No unrelated rewrites, renames or reformatting.
- A design task changes design only: layout, styles, markup. Do not change API routes, auth, `src/middleware.ts`, database queries, or WhatsApp and Supabase code.
- Database: never edit an old file in `supabase/migrations`. Add a new numbered file, and tell the owner before it is run.
- Never commit `.env` files, keys or tokens. This repository is public.
- Do not add or upgrade packages unless the task needs it, and say so.

## Before handing over
1. Run `npm run typecheck`, `npm run lint`, `npm test` and `npm run build`. Report anything that fails.
2. Never force-push. Never push straight to `main`.
3. Tell the owner which files changed and what to check on the site.
4. The owner reviews and merges.

## One task at a time
Do not let two tools change the same files in parallel. Merge or drop the first branch before starting the next.

## Design system (landing page and dashboard share one look)
Every new screen or design change must follow this, whichever tool makes it.
- Colours: black `#0C0B09`, ivory `#FAF8F3`, gold `#C9A24B`, gold metal gradient `#C9A24B → #E3C77E → #C9A24B`. No other accent colours. Green, amber and red are only for status.
- Use the theme variables (`bg-background`, `bg-card`, `text-primary`, `border-border`). Do not hard-code colours in components. Variables are in `src/app/globals.css`.
- Font: Mona Sans. Headings: `font-display font-black uppercase`.
- Black panels: add `brand-ink` (black colours inside it) and, for the large hero panel, `ink-grid`.
- Cards: use the `Card` component or the `glass-card` class.
- Light (ivory) is the default mode. Every screen must also work in dark mode.
- Sign-in screens (`src/app/(auth)/`) are always dark with an amber `#FFB400` button (`auth-night` class). This is the one exception to the gold above.
- Logo: `public/logo.png` on black only. Do not redraw, recolour or replace it.
- Header height stays 3.5rem (`h-14`); the inbox layout depends on it.
- Do not add a second UI library, icon set or theme file. Icons are `lucide-react`.

## Where things live
- Landing page (`/`): static files in `public/landing/`, served by the rewrite in `next.config.ts`.
- Blog: public pages in `src/app/blog/`, editor in `src/app/(dashboard)/admin/blog/`, table `blog_posts`. Posts are written in the admin editor, not in code.
