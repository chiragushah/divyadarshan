// Message builders for sharing the panchang (WhatsApp-style formatting: *bold*, _italic_).
import { type PanchangDay, fmtTime, fmtEnd, tithiLabel } from './engine'
import { buildPlan, bestSlots, abhijitClear, dayCautions, type PlanSlot } from './plan'
import { VARA_FOCUS } from './guidance'

const DOT: Record<PlanSlot['rating'], string> = { Excellent: '🟢', Good: '🟡', Neutral: '⚪', 'Avoid new starts': '🔴' }

const dateLong = (key: string) => new Date(key + 'T12:00:00Z').toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })

/** Short, designed morning message: the day at a glance, best slots, what to avoid. */
export function buildDigest(p: PanchangDay, link?: string): string {
  const tl = tithiLabel(p.tithiAtSunrise)
  const plan = buildPlan(p)
  const best = bestSlots(plan, 3, p)
  const abh = abhijitClear(p)
  const cautions = dayCautions(p)
  const n = p.nakshatras[0]
  const lines: string[] = [
    '🕉️ *DivyaDarshanam Panchang*',
    `📅 *${dateLong(p.dateKey)}* · ${p.location.name}`,
    `_${p.lunar.masaAmanta} (amanta) · ${tl.paksha} paksha_`,
    '',
    `🌅 ${fmtTime(p.sunrise)}   🌇 ${fmtTime(p.sunset)}`,
    `🌙 *Tithi:* ${tl.paksha} ${tl.name} till ${fmtEnd(p.tithis[0].end, p.dateKey)}`,
    `⭐ *Nakshatra:* ${n.name} till ${fmtEnd(n.end, p.dateKey)}`,
    `🔱 *Yoga:* ${p.yogas[0].name}   *Karana:* ${p.karanas[0].name}`,
  ]
  if (p.flags.length) lines.push(`🪔 *${p.flags.join(' · ')}*`)
  if (cautions.length) { lines.push('', '🔶 *Cautions for the day*'); for (const c of cautions) lines.push(`• ${c}`) }
  if (abh || best.length) lines.push('', '✅ *Favourable windows (general)*')
  if (abh) lines.push(`• Abhijit Muhurat: ${fmtTime(abh.start)} – ${fmtTime(abh.end)}${abh.trimmed ? ' _(the part clear of Rahu Kaal and Yamaganda)_' : ''}`)
  for (const b of best) lines.push(`• ${fmtTime(b.start)} – ${fmtEnd(b.end, p.dateKey)}: ${b.hora} hora, ${b.choghadiya}`)
  lines.push('', '⚠️ *Better not to begin new work*')
  lines.push(`• Rahu Kaal: ${fmtTime(p.rahuKaal.start)} – ${fmtTime(p.rahuKaal.end)}`)
  lines.push(`• Yamaganda: ${fmtTime(p.yamaganda.start)} – ${fmtTime(p.yamaganda.end)}`)
  lines.push('', `🙏 _${p.vara}: ${VARA_FOCUS[p.vara].text}_`)
  lines.push('', '_Guidance only; confirm major muhurats with your priest._')
  if (link) lines.push('', `Hour-by-hour guide: ${link}`)
  return lines.join('\n')
}

/** Hour-by-hour list for the daytime, one line per hora, with a traffic-light dot. */
export function buildHourly(p: PanchangDay, link?: string): string {
  const plan = buildPlan(p).filter(s => !s.night)
  const lines: string[] = [`🕉️ *Hour by hour · ${dateLong(p.dateKey)}* · ${p.location.name}`, '']
  for (const s of plan) {
    const tag = s.cautions.length ? ` _(${s.cautions.join(', ')})_` : s.bonus.length ? ` _(${s.bonus[0]})_` : ''
    lines.push(`${DOT[s.rating]} ${fmtTime(s.start)} – ${fmtEnd(s.end, p.dateKey)}  *${s.hora}* · ${s.choghadiya}  ${s.cautions.includes('Rahu Kaal') ? 'Routine work, puja and japa' : s.goodFor[0]}${tag}`)
  }
  lines.push('', '🟢 excellent  🟡 good  ⚪ neutral  🔴 avoid new starts')
  if (link) lines.push('', `Full day with night hours: ${link}`)
  return lines.join('\n')
}

/** Alert text for the moment a muhurat begins (used for opt-in alerts). */
export function buildAlert(p: PanchangDay, slot: PlanSlot): string {
  const g = slot.goodFor.slice(0, 3).join(', ')
  return [
    `🕉️ *${slot.rating === 'Avoid new starts' ? 'Heads up' : slot.hora + ' hora begins'}* · ${fmtTime(slot.start)} – ${fmtEnd(slot.end, p.dateKey)}`,
    `${DOT[slot.rating]} ${slot.rating}${slot.cautions.length ? ' · ' + slot.cautions.join(', ') : ''}${slot.bonus.length ? ' · ' + slot.bonus.join(', ') : ''}`,
    `Good for: ${g}`,
    slot.avoid.length ? `Avoid: ${slot.avoid.slice(0, 2).join(', ')}` : '',
  ].filter(Boolean).join('\n')
}
