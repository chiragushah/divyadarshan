// Common regional names for ingredients that recur in prasad recipes.
// Romanised everyday names, reviewed region by region (Dec 2026); spellings still vary from family to family.
export interface GlossaryEntry { key: string; english: string; match: RegExp; names: [string, string][] }

export const INGREDIENT_GLOSSARY: GlossaryEntry[] = [
  { key: 'chhena', english: 'Fresh milk curd (unpressed paneer)', match: /\bchhen[a]|\bchhana\b|\bchenna\b/i, names: [['West Bengal, Bangladesh', 'chhana'], ['Odisha', 'chhena'], ['Assam', 'sana'], ['Hindi belt', 'chhena']] },
  { key: 'jaggery', english: 'Jaggery', match: /\bjaggery\b|\bgur\b|\bgud\b/i, names: [['Hindi, Punjabi', 'gur or gud'], ['Bengali, Assamese', 'gur'], ['Marathi', 'gul'], ['Gujarati', 'gol'], ['Konkani', 'godd'], ['Odia', 'guda'], ['Tamil', 'vellam'], ['Telugu', 'bellam'], ['Kannada', 'bella'], ['Malayalam', 'sharkkara']] },
  { key: 'ghee', english: 'Ghee (clarified butter)', match: /\bghee\b/i, names: [['Hindi, Gujarati', 'ghee'], ['Punjabi', 'gheo'], ['Bengali', 'ghi'], ['Marathi, Konkani', 'tup'], ['Odia', 'ghia'], ['Assamese', 'ghiu'], ['Tamil', 'nei'], ['Telugu', 'neyyi'], ['Kannada', 'tuppa'], ['Malayalam', 'neyyu']] },
  { key: 'coconut', english: 'Coconut', match: /\bcoconut\b(?! oil| milk)/i, names: [['Hindi', 'nariyal'], ['Bengali', 'narkel'], ['Assamese', 'narikol'], ['Marathi', 'naral'], ['Konkani', 'narl'], ['Gujarati', 'nariyel or naliyer'], ['Odia', 'nadia'], ['Tamil', 'thengai'], ['Telugu', 'kobbari'], ['Kannada', 'tengina kayi'], ['Malayalam', 'thenga']] },
  { key: 'khoa', english: 'Milk solids (reduced milk)', match: /\bkho[ay]a?\b|\bmawa\b|\bmava\b/i, names: [['Hindi', 'khoya or mawa'], ['Punjabi', 'khoa'], ['Bengali', 'khoa, or kheer (reduced milk, not rice pudding)'], ['Marathi', 'khava'], ['Gujarati', 'mavo'], ['Odia', 'khua'], ['Tamil', 'kova'], ['Telugu', 'kova'], ['Kannada', 'khova']] },
  { key: 'curd', english: 'Curd (yoghurt)', match: /\bcurd\b|\byog(h)?urt\b|\bdahi\b/i, names: [['Hindi, Marathi, Gujarati, Odia', 'dahi'], ['Punjabi', 'dahin'], ['Bengali, Assamese', 'doi'], ['Konkani', 'dhai'], ['Tamil', 'thayir'], ['Telugu', 'perugu'], ['Kannada', 'mosaru'], ['Malayalam', 'thairu']] },
  { key: 'poha', english: 'Flattened (beaten) rice', match: /flattened rice|beaten rice|flat rice|\bpoha\b|\bpohe\b|\baval\b|\bchira\b|\bchura\b|\bfov\b/i, names: [['Hindi', 'poha, chura or chiwda'], ['Marathi', 'pohe'], ['Gujarati', 'pauva'], ['Bengali', 'chire'], ['Assamese', 'sira'], ['Odia', 'chuda'], ['Konkani', 'fov'], ['Tamil, Malayalam', 'aval'], ['Telugu', 'atukulu'], ['Kannada', 'avalakki']] },
  { key: 'sesame', english: 'Sesame seeds', match: /\bsesame\b(?! oil| \(gingelly\))|\btil\b/i, names: [['Hindi, Punjabi, Marathi, Bengali, Assamese', 'til'], ['Gujarati', 'tal'], ['Odia', 'rasi'], ['Tamil, Malayalam, Kannada', 'ellu'], ['Telugu', 'nuvvulu']] },
  { key: 'semolina', english: 'Semolina', match: /\bsemolina\b|\bsuji\b|\bsooji\b|(?<!godhuma )\brava\b/i, names: [['Hindi, Bengali, Odia', 'suji'], ['Marathi, Malayalam', 'rava'], ['Gujarati', 'ravo'], ['Konkani', 'rovo'], ['Tamil', 'ravai'], ['Telugu', 'ravva'], ['Kannada', 'rave']] },
  { key: 'besan', english: 'Gram flour', match: /gram flour|\bbesan\b/i, names: [['Hindi, Marathi, Bengali', 'besan'], ['Punjabi', 'vesan'], ['Gujarati', 'chana no lot'], ['Tamil', 'kadalai maavu'], ['Telugu', 'senaga pindi'], ['Kannada', 'kadale hittu'], ['Malayalam', 'kadalamaavu']] },
  { key: 'moong', english: 'Split green gram (moong dal)', match: /\bmoong\b|\bmung\b|green gram/i, names: [['Hindi', 'dhuli moong dal'], ['Bengali, Marathi', 'mug dal'], ['Gujarati', 'mag ni dal'], ['Odia', 'muga dali'], ['Tamil', 'pasi paruppu'], ['Telugu', 'pesara pappu'], ['Kannada', 'hesaru bele'], ['Malayalam', 'cherupayar parippu']] },
  { key: 'chana', english: 'Split Bengal gram (chana dal)', match: /(?<!roasted )chana dal|bengal gram|\bchholar\b/i, names: [['Hindi, Gujarati', 'chana dal'], ['Bengali', 'chholar dal'], ['Odia', 'buta dali'], ['Marathi', 'harbhara dal'], ['Tamil', 'kadalai paruppu'], ['Telugu', 'senaga pappu'], ['Kannada', 'kadale bele']] },
  { key: 'cardamom', english: 'Green cardamom', match: /\bcardamom\b/i, names: [['Hindi', 'chhoti elaichi'], ['Gujarati', 'elchi'], ['Bengali', 'elach'], ['Marathi', 'velchi'], ['Odia', 'aleicha'], ['Tamil', 'elakkai'], ['Telugu', 'yalakulu'], ['Kannada', 'yelakki'], ['Malayalam', 'elakka']] },
  { key: 'rice', english: 'Rice', match: /\brice\b/i, names: [['Hindi', 'chawal'], ['Punjabi', 'chaul'], ['Bengali', 'chal'], ['Assamese', 'saul'], ['Marathi', 'tandul'], ['Gujarati', 'chokha'], ['Odia', 'chaula'], ['Tamil', 'arisi'], ['Telugu', 'biyyam'], ['Kannada', 'akki'], ['Malayalam', 'ari']] },
]

type Ingredients = (string | { group?: string; items: string[] })[]

/**
 * Glossary entries for the ingredients a recipe actually uses. Only the ingredient itself is read
 * (the text before " — "), so a note such as "the size of a rice grain" or "or use jaggery" does not count.
 */
export function glossaryFor(ingredients: Ingredients): GlossaryEntry[] {
  const items = ingredients.flatMap(g => (typeof g === 'string' ? [g] : g.items)).map(i => i.split(' — ')[0])
  const text = items.join(' | ')
  // "rice" must be the grain itself, not flattened rice or rice flour.
  const riceText = text.replace(/(flattened|beaten|flat|puffed) rice/gi, '').replace(/rice flour/gi, '')
  return INGREDIENT_GLOSSARY.filter(g => (g.key === 'rice' ? /\brice\b/i.test(riceText) : g.match.test(text))).slice(0, 8)
}
