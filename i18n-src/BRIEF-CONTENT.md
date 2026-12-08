# Brief: translating DivyaDarshanam's reference content into Hindi

Repo: /home/claude/divyadarshan. You are one of several translators working in parallel. Only create the Hindi files assigned to you. Do not edit any other file. Do not run git commands.

Read first: `i18n-src/HINDI_STYLE.md`. Follow it exactly: simple, natural, warm Hindi that families read at home; every fact, number, time and condition kept; nothing added.

## The files
- English sources: `i18n-src/en/<kind>/…json` (one festival, one recipe part, one kuldevi entry, or a batch of temples per file).
- You write the Hindi file at the same path with `/en/` replaced by `/hi/`, e.g. `i18n-src/en/festivals/diwali.json` → `i18n-src/hi/festivals/diwali.json`. Create folders as needed.
- The Hindi file must be the same JSON with the same keys in the same structure, every list the same length in the same order. Only the text values change. Translate every string meant for readers, including short ones (regions, labels, headings, notes, names written in Devanagari).
- Leave unchanged (the checker enforces this): `id`, `slug`, `temple_slug`, `q`, `category`, `deityGroup`, `season`, `months`, `accent`, `emoji`, `image`, `kind`, `confidence`, `related`, `url`, `dish`, `variant`, `lat`, `lng`, any link (text starting with http or /), source titles inside `sources`, numbers and true/false.
- Keep every " — " exactly where it is (the site splits an item from its note on it), and keep \n line breaks, emojis and symbols.
- In recipes, an ingredient line looks like "1 cup (150 g) rice flour — note". Translate it as "1 कप (150 ग्राम) चावल का आटा — नोट", same numbers, same " — ".

## How to work
- Large files: write the output with a short script (Python or Node) that loads the English JSON, replaces values from your translation, and writes the Hindi JSON with `ensure_ascii=False` / UTF-8. Or write the JSON directly with the Write tool. Either is fine; the result must be valid JSON.
- Translate the text yourself. Do not call any online translation service.
- After each file run the checker and fix everything it reports:
  `cd /home/claude/divyadarshan && ./node_modules/.bin/tsx scripts/i18n/check.ts <kind>` (it checks all files of that kind; look for yours). A file that fails is not used on the site.
- Then read your Hindi once as a reader would and fix anything stiff, literal or unclear.

## When you are done
Reply briefly: files written, checker result for them, and any place where the English was unclear or seemed wrong (quote it), so a human can check.
