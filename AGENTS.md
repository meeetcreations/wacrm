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

## Where things live
- Landing page (`/`): static files in `public/landing/`, served by the rewrite in `next.config.ts`.
- Blog: public pages in `src/app/blog/`, editor in `src/app/(dashboard)/admin/blog/`, table `blog_posts`. Posts are written in the admin editor, not in code.
