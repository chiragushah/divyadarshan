// Writes the English source content as one JSON file per item into i18n-src/en/, for translators.
import { writeFileSync, mkdirSync } from 'fs'
import { FESTIVALS } from '../../lib/data/festivals'
import { PRASAD_RECIPES } from '../../lib/data/prasad'
import { KULDEVI } from '../../lib/data/kuldevi'
const out = (dir: string, id: string, o: unknown) => { mkdirSync(`i18n-src/en/${dir}`, { recursive: true }); writeFileSync(`i18n-src/en/${dir}/${id}.json`, JSON.stringify(o, null, 1)) }
FESTIVALS.forEach(f => out('festivals', f.slug, f))
// A dish is split into its header and one file per regional version, so each file is a manageable size.
PRASAD_RECIPES.forEach(r => { const { variants, ...dish } = r; out(`recipes/${r.id}`, '_dish', dish); variants.forEach(v => out(`recipes/${r.id}`, v.id, v)) })
KULDEVI.forEach(k => out('kuldevi', k.slug, k))
console.log(FESTIVALS.length, 'festivals', PRASAD_RECIPES.length, 'recipes', KULDEVI.length, 'kuldevi')

// Smaller prasad reference tables
import { FESTIVAL_PRASAD } from '../../lib/data/prasad/festivalPrasad'
import { TEMPLE_PRASAD } from '../../lib/data/prasad/templePrasad'
import { SHLOKAS } from '../../lib/data/prasad/shlokas'
import { INGREDIENT_GLOSSARY } from '../../lib/data/prasad/glossary'
Object.entries(FESTIVAL_PRASAD).forEach(([slug, fp]) => out('festival-prasad', slug, fp))
out('prasad-misc', 'temple-prasad', TEMPLE_PRASAD)
out('prasad-misc', 'shlokas', SHLOKAS)
out('prasad-misc', 'glossary', INGREDIENT_GLOSSARY.map(({ match, ...g }) => g))

// Origin, temple and nutrition/fasting notes, one file per dish
import { DISH_INFO, VARIANT_INFO } from '../../lib/data/prasad/enrichment.data'
PRASAD_RECIPES.forEach(r => {
  const variants: Record<string, unknown> = {}
  r.variants.forEach(v => { const vi = VARIANT_INFO[`${r.id}/${v.id}`]; if (vi) variants[v.id] = vi })
  if (DISH_INFO[r.id] || Object.keys(variants).length) out('enrichment', r.id, { info: DISH_INFO[r.id] ?? null, variants })
})
