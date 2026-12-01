// Common regional names for ingredients that recur in prasad recipes.
// Romanised everyday names; spellings vary from family to family and book to book.
export interface GlossaryEntry { key: string; english: string; match: RegExp; names: [string, string][] }

export const INGREDIENT_GLOSSARY: GlossaryEntry[] = [
  { key: 'chhena', english: 'Fresh milk curd (unpressed paneer)', match: /\bchhen[a]|\bchhana\b|\bchenna\b/i, names: [['West Bengal, Bangladesh', 'chhana'], ['Odisha', 'chhena'], ['Assam', 'sana'], ['Hindi belt', 'chhena']] },
  { key: 'jaggery', english: 'Jaggery', match: /\bjaggery\b|\bgur\b|\bgud\b/i, names: [['Hindi, Punjabi', 'gur'], ['Bengali, Assamese', 'gur'], ['Marathi', 'gul'], ['Gujarati', 'gol'], ['Odia', 'guda'], ['Tamil', 'vellam'], ['Telugu', 'bellam'], ['Kannada', 'bella'], ['Malayalam', 'sharkkara']] },
  { key: 'ghee', english: 'Ghee (clarified butter)', match: /\bghee\b/i, names: [['Hindi, Gujarati', 'ghee'], ['Bengali', 'ghi'], ['Marathi', 'tup'], ['Odia', 'ghia'], ['Assamese', 'ghiu'], ['Tamil', 'nei'], ['Telugu', 'neyyi'], ['Kannada', 'tuppa'], ['Malayalam', 'neyyu']] },
  { key: 'coconut', english: 'Coconut', match: /\bcoconut\b/i, names: [['Hindi', 'nariyal'], ['Bengali', 'narkel'], ['Assamese', 'narikol'], ['Marathi', 'naral'], ['Gujarati', 'nariyel'], ['Odia', 'nadia'], ['Tamil', 'thengai'], ['Telugu', 'kobbari'], ['Kannada', 'tengina kayi'], ['Malayalam', 'thenga']] },
  { key: 'khoa', english: 'Milk solids (reduced milk)', match: /\bkho[ay]a?\b|\bmawa\b|\bmava\b/i, names: [['Hindi', 'khoya or mawa'], ['Bengali', 'khoa or kheer'], ['Marathi', 'khava'], ['Gujarati', 'mavo'], ['Tamil', 'palkova'], ['Telugu', 'kova'], ['Kannada', 'khova']] },
  { key: 'curd', english: 'Curd (yoghurt)', match: /\bcurd\b|\byog(h)?urt\b|\bdahi\b/i, names: [['Hindi, Marathi, Gujarati, Odia', 'dahi'], ['Bengali, Assamese', 'doi'], ['Tamil', 'thayir'], ['Telugu', 'perugu'], ['Kannada', 'mosaru'], ['Malayalam', 'thairu']] },
  { key: 'poha', english: 'Flattened (beaten) rice', match: /flattened rice|beaten rice|\bpoha\b|\baval\b|\bchira\b|\bchura\b|\bfov\b/i, names: [['Hindi', 'poha or chura'], ['Marathi', 'pohe'], ['Gujarati', 'pauva'], ['Bengali', 'chire'], ['Assamese', 'sira'], ['Odia', 'chuda'], ['Konkani', 'fov'], ['Tamil, Malayalam', 'aval'], ['Telugu', 'atukulu'], ['Kannada', 'avalakki']] },
  { key: 'sesame', english: 'Sesame seeds', match: /\bsesame\b|\btil\b/i, names: [['Hindi, Marathi, Bengali', 'til'], ['Gujarati', 'tal'], ['Odia', 'rasi'], ['Tamil, Malayalam', 'ellu'], ['Telugu', 'nuvvulu'], ['Kannada', 'ellu']] },
  { key: 'semolina', english: 'Semolina', match: /\bsemolina\b|\bsuji\b|\bsooji\b|\brava\b/i, names: [['Hindi, Bengali', 'suji'], ['Marathi, Kannada, Tamil, Telugu', 'rava'], ['Gujarati', 'ravo'], ['Malayalam', 'rava']] },
  { key: 'besan', english: 'Gram flour', match: /gram flour|\bbesan\b/i, names: [['Hindi, Marathi, Gujarati, Bengali', 'besan'], ['Tamil', 'kadalai maavu'], ['Telugu', 'senaga pindi'], ['Kannada', 'kadale hittu'], ['Malayalam', 'kadala podi']] },
  { key: 'moong', english: 'Split green gram (moong dal)', match: /\bmoong\b|\bmung\b|green gram/i, names: [['Hindi', 'moong dal'], ['Bengali, Marathi, Gujarati', 'mug dal'], ['Tamil', 'pasi paruppu'], ['Telugu', 'pesara pappu'], ['Kannada', 'hesaru bele'], ['Malayalam', 'cherupayar parippu']] },
  { key: 'chana', english: 'Split Bengal gram (chana dal)', match: /chana dal|bengal gram|\bchholar\b/i, names: [['Hindi, Gujarati', 'chana dal'], ['Bengali', 'chholar dal'], ['Marathi', 'harbara dal'], ['Tamil', 'kadalai paruppu'], ['Telugu', 'senaga pappu'], ['Kannada', 'kadale bele']] },
  { key: 'cardamom', english: 'Green cardamom', match: /\bcardamom\b/i, names: [['Hindi, Gujarati', 'elaichi'], ['Bengali', 'elach'], ['Marathi', 'velchi'], ['Odia', 'alaicha'], ['Tamil', 'elakkai'], ['Telugu', 'yalakulu'], ['Kannada', 'yelakki'], ['Malayalam', 'elakka']] },
  { key: 'rice', english: 'Rice', match: /\brice\b/i, names: [['Hindi', 'chawal'], ['Bengali', 'chal'], ['Assamese', 'saul'], ['Marathi', 'tandul'], ['Gujarati', 'chokha'], ['Odia', 'chaula'], ['Tamil', 'arisi'], ['Telugu', 'biyyam'], ['Kannada', 'akki'], ['Malayalam', 'ari']] },
]

/** Glossary entries whose ingredient appears in the given ingredient text (rice only when nothing more specific matched it). */
export function glossaryFor(text: string): GlossaryEntry[] {
  const hits = INGREDIENT_GLOSSARY.filter(g => g.match.test(text))
  return hits.filter(g => g.key !== 'rice' || !hits.some(h => h.key === 'poha') || /\brice\b(?! flour)/i.test(text.replace(/(flattened|beaten) rice/gi, ''))).slice(0, 8)
}
