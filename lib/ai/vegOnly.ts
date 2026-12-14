// The platform recommends vegetarian food only. The planner is told so, and this is the safety net:
// it removes any meat, fish or egg suggestion that still slips through. A line that tells people NOT to bring
// non-vegetarian food (temple rules) is kept.
const NONVEG = /\b(non[-\s]?veg(?:etarian)?|chicken|mutton|lamb|fish|prawns?|shrimp|crab|seafood|meat|beef|pork|egg|eggs|omelette|kebab|biryani with (?:chicken|mutton)|bacon|ham)\b/i
const PROHIBIT = /\b(no|not|never|avoid|prohibit(?:ed)?|forbidden|banned|without|don't|do not|strictly)\b/i

export function vegOnly(text: string): string {
  const out: string[] = []
  for (const line of String(text).split('\n')) {
    if (!NONVEG.test(line) || PROHIBIT.test(line)) { out.push(line); continue }
    // Drop only the non-veg items from a list of foods, keep the rest of the line.
    const m = line.match(/^(\s*(?:[-*•]\s*)?(?:\*\*)?[^:*]{0,40}:(?:\*\*)?\s*)(.*)$/)
    const head = m ? m[1] : '', body = m ? m[2] : line
    const kept = body.replace(/\([^)]*\)/g, x => (NONVEG.test(x) ? '' : x)).split(/,\s*|;\s*/).filter(p => p.trim() && !NONVEG.test(p))
    if (m && kept.length) out.push(head + kept.join(', ').replace(/[\s,;]+$/, ''))
    // otherwise the whole line was about non-veg food: leave it out
  }
  return out.join('\n').replace(/\n{3,}/g, '\n\n')
}
