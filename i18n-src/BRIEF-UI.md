# Brief: translating the site's screens into Hindi

Repo: /home/claude/divyadarshan (Next.js 14 App Router, TypeScript). You are one of several translators working in parallel on different files. Only edit the files assigned to you and your own dictionary file(s). Do not run git commands (no commit, no push, no checkout, no stash). Do not start a dev server.

Read first: `i18n-src/HINDI_STYLE.md` (how the Hindi must read), `lib/i18n/index.ts`, `lib/i18n/server.ts`, `lib/i18n/client.tsx`, `lib/i18n/content/index.ts`, and `components/nav/Navbar.tsx` + `lib/i18n/hi/common.ts` as a finished example.

## How it works
- English text is the key. Wrap every reader-visible English string in `t('…')` and add the Hindi to your dictionary file `lib/i18n/hi/<area>.ts` as `'English text': 'हिंदी',`. Anything you miss simply shows in English, but the goal is that a Hindi reader sees no English sentences on your pages.
- Client components (`'use client'` at top): `import { useT, useLang } from '@/lib/i18n/client'` then `const t = useT()` inside the component (hooks rules apply: call at the top of the component, never in a module-level constant).
- Server components and route handlers: `import { getT, getLang } from '@/lib/i18n/server'` then `const t = getT()`. Also use it in `generateMetadata` (turn a static `export const metadata` into `export function generateMetadata() { const t = getT(); return { title: t('…'), description: t('…') } }` if it has English text).
- A file with no `'use client'` that is imported by a client component runs on the client: give it `'use client'` + `useT()`, or pass `t` in as a prop. Never call `getT()` (it reads cookies) from code that can run in the browser, and never call `useT()` from a server component.
- Module-level constants (arrays of labels, options, steps) keep English; translate where they are rendered: `{t(item.label)}`. Keep values used as ids, URL params, database values, enum codes and comparisons in English: translate only the label shown.
- Variables: `t('{n} temples found', { n: count })` with the dictionary entry `'{n} temples found': '{n} मंदिर मिले'`. Never build sentences by concatenating translated fragments; put the whole sentence (with placeholders) in one key so Hindi word order can differ. Plurals: write separate keys if English differs ('1 day' / '{n} days').
- Also translate: placeholders, `aria-label`, `title`, `alt`, button text, toasts (`toast.success(t('…'))`), confirm/empty/error messages, `<option>` labels, table headers, email-free API error messages in the API routes listed for your area (use `getT()` in the route).
- Do not translate: brand name in the logo, URLs, code, CSS, console logs, analytics names, admin pages, values sent to the database or APIs, and content that comes from data files or the database (that is handled separately, see below).
- Dates: replace `toLocaleDateString('en-IN', …)` used for display with `fmtDate(date, lang, opts)` from `@/lib/i18n` (or pass `lang === 'hi' ? 'hi-IN' : 'en-IN'`). Keep digits Western.
- Content from data files and the database is translated by other people into separate files. Your job is only to route display through the helpers in `lib/i18n/content/index.ts` where your pages show it: `festivalL(f, lang)`, `recipeL(r, lang)`, `kuldeviL(k, lang)`, `templeL(t, lang)`. Use the localized object only for what is displayed; keep logic (filters, dates, diet tags, ids, links, search) on the English object. Example: `const f = getFestival(slug); const fl = festivalL(f, lang)` then render `fl.name`, `fl.significance`, but compute dates from `f`.
- Use the dictionary for short fixed labels that live in data (e.g. a category name like 'Sweet', a season 'Winter', a deity group): render `t(r.category)` and add the Hindi.
- Keep layouts working with longer Hindi text: no fixed widths that would clip, keep `whiteSpace: 'nowrap'` only on short labels.

## When you are done
1. `cd /home/claude/divyadarshan && ./node_modules/.bin/tsc --noEmit 2>&1 | grep -E "<your files or dictionary paths>"` must show no errors in files you touched (the repo has ~205 old errors elsewhere; ignore those, but do not add any). Also `./node_modules/.bin/tsc --noEmit | grep -c "error TS"` must not be higher than 205.
2. Make sure your dictionary file is valid TypeScript and has no duplicate keys (`node -e` or a quick script).
3. Reply with: files changed, number of dictionary entries, anything you could not translate and why, and any bug you noticed. Keep the reply short.
