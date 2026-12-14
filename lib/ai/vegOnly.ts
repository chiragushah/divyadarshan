// The platform recommends vegetarian food only. The planner is told so, and this is the safety net:
// it removes any meat, fish or egg suggestion that still slips through, item by item, and keeps the rest
// of the line (the time, the place, the veg food). A line that tells people NOT to bring non-vegetarian
// food (a temple rule) is kept as it is.
const EN = 'non[-\\s]?veg(?:etarian)?|chicken|mutton|lamb|fish|prawns?|shrimps?|crabs?|seafood|meat|beef|pork|eggs?|omelettes?|omelets?|kebabs?|bacon|ham|sausages?|salami|tuna|squid|lobster|keema|gosht|murg|anda|machhi|machli|gelatin|lard'
const HI = 'अंडा|अंडे|अण्डा|मटन|चिकन|मछली|मांस|माँस|गोश्त|नॉन[-\\s]?वेज|झींगा|केकड़ा'
const NONVEG = new RegExp(`(?:\\b(?:${EN})\\b|(?:${HI}))`, 'i')
// Only a clear temple/venue rule counts as a prohibition. A stray "not" or "no" elsewhere does not save a line.
const RULE = /(?:no|not|never)\s+(?:allowed|permitted|served|sold|available)|(?:prohibited|forbidden|banned|strictly\s+(?:no|veg))|(?:no|without|avoid|don'?t (?:bring|carry|eat)|do not (?:bring|carry|eat))\s+(?:any\s+)?(?:non[-\s]?veg|meat|fish|egg|alcohol)|नहीं\s+(?:है|हैं|ले|लाएँ|लाएं)|वर्जित|मना/i

function cleanBody(body: string): string {
  const parts = body.split(/(,\s*|;\s*|\s+and\s+|\s+with\s+|\s+&\s+)/)
  const kept: string[] = []
  for (let i = 0; i < parts.length; i += 2) {
    const piece = parts[i]; const sep = parts[i + 1] || ''
    if (NONVEG.test(piece)) continue
    kept.push(piece + sep)
  }
  return kept.join('').replace(/[\s,;]+$/, '').replace(/\(\s*\)/g, '').trim()
}

export function vegOnly(text: string): string {
  const out: string[] = []
  for (const line of String(text).split('\n')) {
    if (!NONVEG.test(line) || RULE.test(line)) { out.push(line); continue }
    // Keep a leading time or label ("- **9:00 AM** – ", "Breakfast: ") and clean only what follows it.
    const m = line.match(/^(\s*(?:[-*•]\s*)?(?:\*\*[^*]{1,40}\*\*)\s*(?:[–—:-]\s*)?|\s*(?:[-*•]\s*)?[^:*|]{0,40}:\s*)(.*)$/)
    const head = m ? m[1] : '', body = m ? m[2] : line
    const cleaned = cleanBody(body)
    if (cleaned) out.push(head + cleaned)
    else if (m && /\*\*/.test(head) && /\d/.test(head)) out.push(head + 'Local vegetarian meal')   // keep the timeline slot
    // otherwise the whole line was about non-veg food: leave it out
  }
  return out.join('\n').replace(/\n{3,}/g, '\n\n')
}
