// Splits a temple text export ({temples:[…]}) into i18n-src/en/temples/batch-NN.json files of about 60 KB, keyed by slug.
import { readFileSync, writeFileSync, mkdirSync } from 'fs'
import { TEMPLE_TEXT_FIELDS, textHash } from '../../lib/i18n/templeFields'
const rows = JSON.parse(readFileSync(process.argv[2], 'utf8')).temples as any[]
mkdirSync('i18n-src/en/temples', { recursive: true })
let batch: Record<string, any> = {}, size = 0, n = 0
const flush = () => { if (!Object.keys(batch).length) return; writeFileSync(`i18n-src/en/temples/batch-${String(++n).padStart(2, '0')}.json`, JSON.stringify(batch, null, 1)); batch = {}; size = 0 }
for (const t of rows.sort((a, b) => a.slug.localeCompare(b.slug))) {
  const o: any = { _h: textHash(t) }
  for (const f of TEMPLE_TEXT_FIELDS) { const v = t[f]; if (v == null || v === '' || (Array.isArray(v) && !v.length) || (typeof v === 'object' && !Array.isArray(v) && !Object.keys(v).length)) continue; o[f] = v }
  const s = JSON.stringify(o).length
  if (size + s > 60000) flush()
  batch[t.slug] = o; size += s
}
flush()
console.log(rows.length, 'temples in', n, 'batches')
