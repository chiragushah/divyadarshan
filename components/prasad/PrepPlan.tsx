import Link from 'next/link'
import { CalendarClock, ShoppingBasket, Moon, Sun, Flame } from 'lucide-react'
import { getRecipe, getVariant, recipeHref } from '@/lib/data/prasad'
import { baseServings } from '@/lib/prasad/scale'
import { getT, getLang } from '@/lib/i18n/server'
import { fmtDate } from '@/lib/i18n'
import { recipeL } from '@/lib/i18n/content'
import { lineAt } from './i18n'

// Server component: turns the festival's recipes into a countdown plan.
const PERISHABLE = /\b(milk|curd|yogurt|buttermilk|paneer|khoa|mawa|cream|butter|banana|mango|coconut|lemon|lime|leaf|leaves|tulsi|mint|coriander|curry|pumpkin|potato|carrot|radish|jackfruit|pomegranate|fruit|flower|petal|cucumber|tomato|chilli|chillies|ginger|neem|bilva|durva|dub)\b/i
const OVERNIGHT = /\b(soak|overnight|night before|ferment|set the curd|set curd|sprout|marinat|dry[- ]roast|cool completely|rest(ed)? for)\b/i

interface Entry { dish: string; variant?: string }

export default function PrepPlan({ festivalName, slug, accent, entries, date, approx }: {
  festivalName: string; slug: string; accent: string; entries: Entry[]; date: Date | null; approx: boolean
}) {
  const t = getT()
  const lang = getLang()
  // festivalName is passed in by the festival page (already in the reader's language).
  const rows = entries
    .map(e => {
      const r = getRecipe(e.dish); if (!r) return null
      const v = getVariant(r, e.variant)
      const rl = recipeL(r, lang)
      return { r, v, rl, vl: rl.variants.find(x => x.id === v.id) || v }
    })
    .filter((x): x is NonNullable<typeof x> => !!x)
  if (!rows.length) return null

  const fmt = (offset: number) => {
    if (!date) return ''
    const d = new Date(date.getTime() - offset * 86400000)
    return fmtDate(d, lang, { weekday: 'short', day: 'numeric', month: 'short' })
  }

  const dry: { who: string; items: string[] }[] = []
  const fresh: { who: string; items: string[] }[] = []
  const eve: { who: string; items: string[] }[] = []
  for (const { v, rl, vl } of rows) {
    const who = `${rl.name} · ${vl.region.split(' (')[0]}`
    // Sort on the English line, show the reader's-language line at the same position.
    const names = v.ingredients.flatMap((g, gi) => g.items.map((i, k) => ({ en: i.split(' — ')[0], shown: (lineAt(vl.ingredients, gi, k) ?? i).split(' — ')[0] })))
    dry.push({ who, items: names.filter(n => !PERISHABLE.test(n.en)).map(n => n.shown) })
    fresh.push({ who, items: names.filter(n => PERISHABLE.test(n.en)).map(n => n.shown) })
    eve.push({ who, items: (v.mise || []).map((m, k) => ({ en: m.split(' — ')[0], shown: ((vl.mise || [])[k] ?? m).split(' — ')[0] })).filter(m => OVERNIGHT.test(m.en)).map(m => m.shown) })
  }
  const dayOrder = [...rows].sort((a, b) => minutes(b.v.cook) - minutes(a.v.cook))

  const stage = (icon: React.ReactNode, when: string, offset: number, title: string, body: React.ReactNode) => (
    <div style={{ display: 'flex', gap: 14 }}>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <div style={{ width: 38, height: 38, borderRadius: '50%', background: accent, color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>{icon}</div>
        <div style={{ flex: 1, width: 2, background: `${accent}33`, marginTop: 4 }} />
      </div>
      <div style={{ flex: 1, paddingBottom: 22, minWidth: 0 }}>
        <div style={{ fontSize: 12, fontWeight: 700, color: accent, letterSpacing: '.08em', textTransform: 'uppercase' }}>{when}{date && offset >= 0 ? ` · ${fmt(offset)}` : ''}</div>
        <div className="font-serif" style={{ fontSize: 18, fontWeight: 600, margin: '2px 0 8px' }}>{title}</div>
        {body}
      </div>
    </div>
  )

  const lists = (src: { who: string; items: string[] }[]) => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
      {src.filter(s => s.items.length).map(s => (
        <details key={s.who} style={{ background: 'var(--ivory2)', border: '1px solid var(--ivory3)', borderRadius: 10, padding: '8px 12px' }}>
          <summary style={{ cursor: 'pointer', fontSize: 14, fontWeight: 600 }}>{s.who} <span style={{ color: 'var(--muted)', fontWeight: 400 }}>({s.items.length === 1 ? t('1 item') : t('{n} items', { n: s.items.length })})</span></summary>
          <ul style={{ margin: '8px 0 2px', paddingLeft: 18, fontSize: 13.5, color: 'var(--ink2)', lineHeight: 1.6 }}>{s.items.map((i, k) => <li key={k}>{i}</li>)}</ul>
        </details>
      ))}
    </div>
  )

  const eveItems = eve.filter(e => e.items.length)

  return (
    <section style={{ marginBottom: 32 }}>
      <h2 className="font-serif" style={{ fontSize: 24, fontWeight: 600, marginBottom: 6, display: 'flex', alignItems: 'center', gap: 10 }}>
        <CalendarClock size={22} style={{ color: accent }} />
        <span style={{ borderBottom: `3px solid ${accent}`, paddingBottom: 2 }}>{t('Prep plan — what to do and when')}</span>
      </h2>
      <p style={{ fontSize: 13.5, color: 'var(--muted)', lineHeight: 1.65, margin: '8px 0 18px' }}>
        {!date ? t('A countdown for cooking the prasad above for {festival}. Tap a recipe to see its items.', { festival: festivalName })
          : approx ? t('A countdown for cooking the prasad above for {festival} ({date}, approximate — confirm locally). Tap a recipe to see its items.', { festival: festivalName, date: fmtDate(date, lang) })
          : t('A countdown for cooking the prasad above for {festival} ({date}). Tap a recipe to see its items.', { festival: festivalName, date: fmtDate(date, lang) })}
      </p>
      <div className="card card-p">
        {stage(<ShoppingBasket size={18} />, t('A week before'), 7, t('Buy the dry goods and pantry items'), lists(dry))}
        {stage(<ShoppingBasket size={18} />, t('Two days before'), 2, t('Buy the fresh and perishable items'), lists(fresh))}
        {stage(<Moon size={18} />, t('The night before'), 1, eveItems.length ? t('Soak, set and prepare') : t('Lay out and measure'),
          eveItems.length ? lists(eve) : <p style={{ fontSize: 14, color: 'var(--ink2)', lineHeight: 1.7, margin: 0 }}>{t('None of these recipes needs overnight soaking. Wash and dry the vessels, measure out the dry ingredients, and keep the puja items ready.')}</p>)}
        {stage(<Sun size={18} />, t('Morning of the festival'), 0, t('Cook in this order — longest first'), (
          <ol style={{ margin: 0, paddingLeft: 20, fontSize: 14, color: 'var(--ink2)', lineHeight: 1.75 }}>
            {dayOrder.map(({ r, v, rl, vl }) => (
              <li key={r.id + v.id}>
                <Link href={recipeHref(r.id, v.id, slug)} style={{ color: accent, fontWeight: 700, textDecoration: 'none' }}>{rl.name} · {vl.region.split(' (')[0]}</Link>
                <span style={{ color: 'var(--muted)' }}> — {t('prep {prep}, cook {cook} (serves {n} as written)', { prep: vl.prep, cook: vl.cook, n: baseServings(v.serves) })}</span>
              </li>
            ))}
          </ol>
        ))}
        <div style={{ display: 'flex', gap: 14 }}>
          <div style={{ width: 38, height: 38, borderRadius: '50%', background: accent, color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}><Flame size={18} /></div>
          <div>
            <div style={{ fontSize: 12, fontWeight: 700, color: accent, letterSpacing: '.08em', textTransform: 'uppercase' }}>{t('At the time of puja')}</div>
            <div className="font-serif" style={{ fontSize: 18, fontWeight: 600, margin: '2px 0 4px' }}>{t('Offer, then share')}</div>
            <p style={{ fontSize: 14, color: 'var(--ink2)', lineHeight: 1.7, margin: 0 }}>{t('Each recipe page gives the offering steps and the verses to say. Keep prasad covered until it is offered, and share it only after.')}</p>
          </div>
        </div>
      </div>
    </section>
  )
}

function minutes(s: string): number {
  const h = s.match(/(\d+(?:\.\d+)?)\s*(?:h|hour|hr)/i)
  const m = s.match(/(\d+)\s*(?:min|m\b)/i)
  return (h ? parseFloat(h[1]) * 60 : 0) + (m ? parseInt(m[1], 10) : 0) || parseInt(s, 10) || 0
}
