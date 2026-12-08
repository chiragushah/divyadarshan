// Checks every Hindi file in i18n-src/hi against its English source: same shape, same numbers, and the
// machine-used fields (ids, slugs, links, categories...) left exactly as they were. Usage: tsx scripts/i18n/check.ts [festivals|recipes|kuldevi|temples]
import { readFileSync, readdirSync, existsSync, statSync } from 'fs'
import { join } from 'path'

export const KEEP = new Set(['id', 'slug', 'temple_slug', 'q', 'category', 'deityGroup', 'season', 'months', 'accent', 'emoji', 'image', 'kind',
  'confidence', 'related', 'url', 'dish', 'variant', 'lat', 'lng', 'image_url', 'blob_image_url', '_h', 'key', 'devanagari', 'iast', 'listen'])
const DEVA = /[ऀ-ॿ]/

function cmp(en: any, hi: any, path: string, errs: string[], stats: { str: number; deva: number }) {
  const key = path.split('.').pop()!.replace(/\[\d+\]$/, '')
  if (Array.isArray(en)) {
    if (!Array.isArray(hi)) return errs.push(`${path}: should be a list`)
    if (en.length !== hi.length) return errs.push(`${path}: ${en.length} items in English, ${hi.length} in Hindi`)
    en.forEach((x, i) => cmp(x, hi[i], `${path}[${i}]`, errs, stats)); return
  }
  if (en && typeof en === 'object') {
    if (!hi || typeof hi !== 'object') return errs.push(`${path}: should be an object`)
    for (const k of Object.keys(en)) { if (!(k in hi)) errs.push(`${path}.${k}: missing`); else cmp(en[k], hi[k], `${path}.${k}`, errs, stats) }
    for (const k of Object.keys(hi)) if (!(k in en)) errs.push(`${path}.${k}: not in English`)
    return
  }
  if (typeof en === 'string') {
    if (typeof hi !== 'string') return errs.push(`${path}: should be text`)
    if (KEEP.has(key) || /^(sources\[\d+\]\.title)$/.test(path.split('.').slice(-2).join('.'))) { if (en !== hi) errs.push(`${path}: must stay "${en}"`); return }
    if (/^https?:\/\//.test(en) || /^\//.test(en)) { if (en !== hi) errs.push(`${path}: link must not change`); return }
    stats.str++
    if (DEVA.test(hi) || !/[a-z]{3}/i.test(en)) stats.deva++
    else errs.push(`${path}: not translated ("${en.slice(0, 50)}")`)
    // placeholders and em-dash notes must survive
    if (en.includes(' — ') && !hi.includes(' — ')) errs.push(`${path}: keep the " — " before the note`)
    return
  }
  if (en !== hi) errs.push(`${path}: value must stay ${JSON.stringify(en)}`)
}

const files = (d: string): string[] => !existsSync(d) ? [] : readdirSync(d).flatMap(f => statSync(join(d, f)).isDirectory() ? files(join(d, f)) : f.endsWith('.json') ? [join(d, f)] : [])

export function checkFile(hiPath: string): string[] {
  const enPath = hiPath.replace('/hi/', '/en/')
  const errs: string[] = []
  let en: any, hi: any
  try { hi = JSON.parse(readFileSync(hiPath, 'utf8')) } catch (e: any) { return [`not valid JSON: ${e.message}`] }
  try { en = JSON.parse(readFileSync(enPath, 'utf8')) } catch { return [`no English source at ${enPath}`] }
  const stats = { str: 0, deva: 0 }
  cmp(en, hi, '', errs, stats)
  return errs
}

if (require.main === module) {
  const kinds = process.argv.slice(2)
  const all = (kinds.length ? kinds : ['festivals', 'recipes', 'kuldevi', 'temples']).flatMap(k => files(`i18n-src/hi/${k}`))
  let bad = 0
  for (const f of all) { const e = checkFile(f); if (e.length) { bad++; console.log(`✗ ${f}\n   ${e.slice(0, 12).join('\n   ')}${e.length > 12 ? `\n   …and ${e.length - 12} more` : ''}`) } }
  console.log(`${all.length - bad}/${all.length} Hindi files pass`)
  process.exit(bad ? 1 : 0)
}
