import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, MapPin, CalendarDays, BookOpen, Landmark, ScrollText, Map as MapIcon, Shirt, UtensilsCrossed, Flame, Music, Lightbulb, Sparkles, ChefHat, Clock } from 'lucide-react'
import { FESTIVALS, getFestival, templeHref } from '@/lib/data/festivals'
import { getRecipe, getVariant, entriesForFestival, recipeHref } from '@/lib/data/prasad'
import { nextOccurrence } from '@/lib/festivalDates'
import { baseServings } from '@/lib/prasad/scale'
import { isoOf } from '@/lib/prasad/festivalOptions'
import { dietFor, DIET_LABEL } from '@/lib/data/prasad/diet'
import FestivalPanchang from '@/components/panchang/FestivalPanchang'
import PrepPlan from '@/components/prasad/PrepPlan'
import ReminderBox from '@/components/prasad/ReminderBox'
import BasketLink from '@/components/prasad/BasketLink'
import connectDB from '@/lib/mongodb/connect'
import { Temple } from '@/models'
import KarmaPing from '@/components/karma/KarmaPing'
import RemindMe from '@/components/festival/RemindMe'
import { festivalPrasadL } from '@/lib/i18n/content'
import AddToCalendar from '@/components/festival/AddToCalendar'
import { getT, getLang } from '@/lib/i18n/server'
import { fmtDate } from '@/lib/i18n'
import { festivalL, recipeL } from '@/lib/i18n/content'

export const dynamic = 'force-dynamic'

interface Props { params: { slug: string } }

function resolveImg(url?: string): string {
  if (!url) return ''
  if (url.includes('wikimedia.org') || url.includes('wikipedia.org')) {
    return `/api/image-proxy?url=${encodeURIComponent(url)}`
  }
  return url
}

async function leadTempleImage(f: { temples: { slug?: string }[] }): Promise<string> {
  const slug = f.temples.find(t => t.slug)?.slug
  if (!slug) return ''
  try {
    await connectDB()
    const t: any = await Temple.findOne({ slug }).select('image_url blob_image_url').lean()
    return t ? resolveImg(t.blob_image_url || t.image_url) : ''
  } catch {
    return ''
  }
}

export function generateStaticParams() {
  return FESTIVALS.map(f => ({ slug: f.slug }))
}

export function generateMetadata({ params }: Props): Metadata {
  const t = getT()
  const f = festivalL(getFestival(params.slug), getLang())
  if (!f) return { title: t('Festival — DivyaDarshanam') }
  return {
    title: t('{name} — Significance, Rituals, Food, Dance & Temples | DivyaDarshanam', { name: f.name }),
    description: f.significance.slice(0, 160),
  }
}

export default async function FestivalDetailPage({ params }: Props) {
  const f = getFestival(params.slug)
  if (!f) notFound()
  const lang = getLang()
  const t = getT()
  // Display text comes from the localized copy; dates, links and logic use the English object.
  const fl = festivalL(f, lang)
  // Prefer a real festival image when we have one; else fall back to the lead temple's photo.
  const heroImage = f.image || await leadTempleImage(f)

  const facts: { label: string; value: string }[] = [
    { label: t('Deity worshipped'), value: fl.deity },
    { label: t('When'), value: fl.whenText },
    { label: t('Hindu calendar'), value: fl.calendarBasis },
    { label: t('Duration'), value: fl.duration },
    { label: t('Celebrated in'), value: fl.regionText },
  ]

  const hasDates = f.dates2026 || f.dates2027 || f.dates2028

  // Prasad recipes for this festival (cooked prasad -> full recipe page; the rest -> short offering notes)
  const prasadPlanEn = entriesForFestival(f.slug)
  // Hindi intro/notes/titles for display; the English list drives which recipes are shown.
  const prasadPlanL = prasadPlanEn ? festivalPrasadL(f.slug, prasadPlanEn, lang) : undefined
  const prasadPlan = prasadPlanEn && prasadPlanL ? { ...prasadPlanEn, intro: prasadPlanL.intro } : prasadPlanEn
  const noteOf = (i: number) => (prasadPlanL?.entries?.[i] as any)?.note
  const recipeCards = (prasadPlan?.entries || []).flatMap((e, i) => {
    if (e.kind !== 'recipe') return []
    const r = getRecipe(e.dish)
    if (!r) return []
    const v = getVariant(r, e.variant)
    const rl = recipeL(r, lang)
    const vl = rl.variants.find(x => x.id === v.id) || v
    return [{ r, v, rl, vl, note: noteOf(i) ?? e.note }]
  })
  const occ = nextOccurrence(f)
  const festOpt = occ ? [{ slug: f.slug, name: f.name, iso: isoOf(occ.date), display: occ.display, approx: occ.approx }] : [{ slug: f.slug, name: f.name, iso: '', display: f.whenText.split('(')[0].trim(), approx: true }]
  const seenKeys = new Set<string>()
  const reminderItems = recipeCards.flatMap(({ r, v, rl, vl }) => {
    const key = `${r.id}/${v.id}`
    if (seenKeys.has(key)) return []
    seenKeys.add(key)
    return [{ key, dish: r.id, variant: v.id, title: `${rl.name} (${vl.region.split(' (')[0]})`, region: v.region, baseServes: baseServings(v.serves), servings: baseServings(v.serves), lines: v.ingredients.flatMap(g => g.items.map(i => i.split(' — ')[0])) }]
  })
  const offeringNotes = (prasadPlan?.entries || []).flatMap((e, i) => (e.kind === 'offering' ? [{ ...e, ...((prasadPlanL?.entries?.[i] as any) || {}) }] : []))

  return (
    <div>
      {/* Hero */}
      <div style={{ position: 'relative', overflow: 'hidden', color: 'white', background: `linear-gradient(135deg, ${f.accent} 0%, ${f.accent}cc 100%)` }}>
        {heroImage && (
          <>
            <img src={heroImage} alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
            <div style={{ position: 'absolute', inset: 0, background: `linear-gradient(135deg, ${f.accent}f0 0%, ${f.accent}b0 42%, rgba(0,0,0,0.6) 100%)` }} />
          </>
        )}
        <div className="max-w-5xl mx-auto" style={{ position: 'relative', padding: '28px 24px 48px' }}>
          <Link href="/festivals" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: 'rgba(255,255,255,0.9)', textDecoration: 'none', fontSize: 13, fontWeight: 600, marginBottom: 20 }}>
            <ArrowLeft size={15} /> {t('All festivals')}
          </Link>
          <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: '.12em', textTransform: 'uppercase', opacity: 0.9, marginTop: 8 }}>
            {t(f.season)} · {t(f.deityGroup)}
          </div>
          <h1 className="font-serif" style={{ fontSize: 'clamp(30px, 5vw, 46px)', fontWeight: 600, lineHeight: 1.1, marginTop: 4, color: 'white' }}>{fl.name}</h1>
          {fl.alsoKnown && <p style={{ fontSize: 15, opacity: 0.9, marginTop: 6, fontStyle: 'italic' }}>{fl.alsoKnown}</p>}
          {fl.greeting && (
            <div style={{ marginTop: 16, display: 'inline-block', background: 'rgba(255,255,255,0.18)', border: '1px solid rgba(255,255,255,0.3)', padding: '8px 16px', borderRadius: 100, fontSize: 15, fontWeight: 600 }}>
              {fl.greeting}
            </div>
          )}
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-8">
        {/* Quick facts */}
        <div className="card card-p" style={{ marginTop: -36, marginBottom: 20 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 18 }}>
            {facts.map(fact => (
              <div key={fact.label}>
                <div className="section-title" style={{ marginBottom: 4 }}>{fact.label}</div>
                <div style={{ fontSize: 14, color: 'var(--ink)', fontWeight: 500, lineHeight: 1.45 }}>{fact.value}</div>
              </div>
            ))}
          </div>
          {occ && (
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 10, marginTop: 16, paddingTop: 16, borderTop: '1px solid var(--ivory3)' }}>
              <span style={{ fontSize: 13.5, color: 'var(--muted)', marginRight: 'auto' }}>
                {t('Next:')} <strong style={{ color: 'var(--ink)' }}>{lang === 'hi' ? fmtDate(occ.date, lang) : occ.display}</strong> ({occ.daysAway === 0 ? t('today') : occ.daysAway === 1 ? t('tomorrow') : t('in {n} days', { n: occ.daysAway })}){occ.approx ? `, ${t('approximate')}` : ''}
              </span>
              <RemindMe slug={f.slug} name={fl.name} />
              <AddToCalendar title={`${fl.name} — DivyaDarshanam`} dateISO={occ.date.toISOString()} description={fl.significance.slice(0, 180)} url={`https://divyadarshanam.org/festivals/${f.slug}`} />
            </div>
          )}
          {fl.deityNote && (
            <p style={{ fontSize: 13.5, color: 'var(--muted)', marginTop: 16, paddingTop: 16, borderTop: '1px solid var(--ivory3)', lineHeight: 1.65 }}>
              {fl.deityNote}
            </p>
          )}
        </div>

        {/* Dates 2026 / 2027 / 2028 */}
        {hasDates && (
          <div className="card card-p" style={{ marginBottom: 28, background: 'var(--ivory2)', borderLeft: `4px solid ${f.accent}` }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
              <CalendarDays size={18} style={{ color: f.accent }} />
              <h2 className="font-serif" style={{ fontSize: 18, fontWeight: 600 }}>{t('When it falls')}</h2>
            </div>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              {f.dates2026 && (
                <div style={{ background: 'white', border: '1.5px solid var(--ivory3)', borderRadius: 12, padding: '12px 18px', minWidth: 160 }}>
                  <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '.1em', textTransform: 'uppercase', color: 'var(--muted2)' }}>2026</div>
                  <div style={{ fontSize: 16, fontWeight: 700, color: f.accent, marginTop: 2 }}>{fl.dates2026 || f.dates2026}</div>
                </div>
              )}
              {f.dates2027 && (
                <div style={{ background: 'white', border: '1.5px solid var(--ivory3)', borderRadius: 12, padding: '12px 18px', minWidth: 160 }}>
                  <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '.1em', textTransform: 'uppercase', color: 'var(--muted2)' }}>2027</div>
                  <div style={{ fontSize: 16, fontWeight: 700, color: f.accent, marginTop: 2 }}>{fl.dates2027 || f.dates2027}</div>
                </div>
              )}
              {f.dates2028 && (
                <div style={{ background: 'white', border: '1.5px solid var(--ivory3)', borderRadius: 12, padding: '12px 18px', minWidth: 160 }}>
                  <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '.1em', textTransform: 'uppercase', color: 'var(--muted2)' }}>2028</div>
                  <div style={{ fontSize: 16, fontWeight: 700, color: f.accent, marginTop: 2 }}>{fl.dates2028 || f.dates2028}</div>
                </div>
              )}
            </div>
            {fl.dateNote && <p style={{ fontSize: 12.5, color: 'var(--muted)', marginTop: 12, lineHeight: 1.6 }}>{fl.dateNote}</p>}
          </div>
        )}

        <KarmaPing action="festival_read" refKey={f.slug} delayMs={15000} />
        {occ && <FestivalPanchang y={occ.date.getFullYear()} m={occ.date.getMonth() + 1} d={occ.date.getDate()} accent={f.accent} approx={occ.approx} />}

        {/* Significance */}
        <Section title={t('Significance — why we celebrate')} accent={f.accent}>
          <p style={{ fontSize: 15.5, color: 'var(--ink2)', lineHeight: 1.8 }}>{fl.significance}</p>
        </Section>

        {/* Mythology */}
        {fl.mythology && (
          <Section title={t('The legend behind it')} accent={f.accent} icon={<BookOpen size={20} />}>
            <p style={{ fontSize: 15, color: 'var(--ink2)', lineHeight: 1.8 }}>{fl.mythology}</p>
          </Section>
        )}

        {/* History */}
        {fl.history && (
          <Section title={t('Origin & history')} accent={f.accent} icon={<Landmark size={20} />}>
            <p style={{ fontSize: 15, color: 'var(--ink2)', lineHeight: 1.8 }}>{fl.history}</p>
          </Section>
        )}

        {/* Rituals — step-by-step when available, else fallback list */}
        {fl.ritualSteps && fl.ritualSteps.length > 0 ? (
          <Section title={t('How to observe it — step by step')} accent={f.accent} icon={<ScrollText size={20} />}>
            <ol style={{ listStyle: 'none', margin: 0, padding: 0, counterReset: 'step' }}>
              {fl.ritualSteps.map((s, i) => (
                <li key={i} style={{ display: 'flex', gap: 14, paddingBottom: i < fl.ritualSteps!.length - 1 ? 16 : 0 }}>
                  <div style={{ flexShrink: 0, width: 28, height: 28, borderRadius: '50%', background: f.accent, color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 700 }}>{i + 1}</div>
                  <div style={{ flex: 1 }}>
                    {s.when && (
                      <span style={{ display: 'inline-block', fontSize: 11, fontWeight: 700, color: f.accent, background: `${f.accent}12`, border: `1px solid ${f.accent}33`, borderRadius: 100, padding: '2px 9px', marginBottom: 5 }}>{s.when}</span>
                    )}
                    <div style={{ fontSize: 14.5, color: 'var(--ink2)', lineHeight: 1.65 }}>{s.step}</div>
                  </div>
                </li>
              ))}
            </ol>
          </Section>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: 18, marginBottom: 28 }}>
            <ListCard title={t('How it should be celebrated')} subtitle={t('The traditional / prescribed way')} items={fl.howToCelebrate} accent={f.accent} icon={<ScrollText size={20} />} />
            <ListCard title={t('How it is celebrated')} subtitle={t('Living customs, region by region')} items={fl.howCelebrated} accent={f.accent} icon={<Sparkles size={20} />} />
          </div>
        )}

        {/* Regional variations (enriched) */}
        {fl.regional && fl.regional.length > 0 && (
          <Section title={t('How different regions celebrate')} accent={f.accent} icon={<MapIcon size={20} />}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 14 }}>
              {fl.regional.map((r, i) => (
                <div key={i} style={{ background: 'var(--ivory2)', borderRadius: 12, padding: 16, border: '1px solid var(--ivory3)' }}>
                  <div style={{ fontSize: 14.5, fontWeight: 700, color: f.accent, marginBottom: 5 }}>{r.region}</div>
                  <div style={{ fontSize: 13.5, color: 'var(--ink2)', lineHeight: 1.6 }}>{r.note}</div>
                </div>
              ))}
            </div>
          </Section>
        )}

        {/* Attire — state/region-wise when available, else simple tags */}
        {fl.attireByRegion && fl.attireByRegion.length > 0 ? (
          <Section title={t('What to wear — state by state')} accent={f.accent} icon={<Shirt size={20} />}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 14 }}>
              {fl.attireByRegion.map((a, i) => (
                <div key={i} style={{ background: 'var(--ivory2)', borderRadius: 12, padding: 16, border: '1px solid var(--ivory3)' }}>
                  <div style={{ fontSize: 14.5, fontWeight: 700, color: f.accent, marginBottom: 5 }}>{a.region}</div>
                  <div style={{ fontSize: 13.5, color: 'var(--ink2)', lineHeight: 1.6 }}>{a.note}</div>
                </div>
              ))}
            </div>
          </Section>
        ) : fl.attire && fl.attire.length > 0 ? (
          <Section title={t('What to wear')} accent={f.accent} icon={<Shirt size={20} />}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {fl.attire.map((a, i) => (
                <span key={i} style={{ background: `${f.accent}12`, color: 'var(--ink2)', border: `1px solid ${f.accent}33`, padding: '8px 14px', borderRadius: 10, fontSize: 13.5, lineHeight: 1.4 }}>{a}</span>
              ))}
            </div>
          </Section>
        ) : null}

        {/* Food & Prasad — state-wise when available, else the two-up tag cards */}
        {(fl.foodByRegion && fl.foodByRegion.length > 0) || (fl.prasadByRegion && fl.prasadByRegion.length > 0) ? (
          <>
            {fl.foodByRegion && fl.foodByRegion.length > 0 ? (
              <Section title={t('Festive food — state by state')} accent={f.accent} icon={<UtensilsCrossed size={20} />}>
                <RegionGrid items={fl.foodByRegion} accent={f.accent} />
              </Section>
            ) : (
              <Section title={t('Festive food')} accent={f.accent} icon={<UtensilsCrossed size={20} />}>
                <TagRow items={fl.food} accent={f.accent} />
              </Section>
            )}
            {fl.prasadByRegion && fl.prasadByRegion.length > 0 ? (
              <Section title={t('Prasad & offerings — state by state')} accent={f.accent} icon={<Flame size={20} />}>
                <RegionGrid items={fl.prasadByRegion} accent={f.accent} />
              </Section>
            ) : (
              <Section title={t('Prasad & offerings')} accent={f.accent} icon={<Flame size={20} />}>
                <TagRow items={fl.prasad} accent={f.accent} />
              </Section>
            )}
          </>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: 18, marginBottom: 28 }}>
            <TagCard title={t('Festive food')} subtitle={t('What is cooked & eaten')} items={fl.food} accent={f.accent} icon={<UtensilsCrossed size={20} />} />
            <TagCard title={t('Prasad & offerings')} subtitle={t('What is offered to the deity')} items={fl.prasad} accent={f.accent} icon={<Flame size={20} />} />
          </div>
        )}

        {/* Prasad recipes — detailed, state / culture-wise */}
        {prasadPlan && (recipeCards.length > 0 || offeringNotes.length > 0) && (
          <Section title={t('Prasad recipes — cook it as it is offered')} accent={f.accent} icon={<ChefHat size={20} />}>
            <p style={{ fontSize: 14.5, color: 'var(--ink2)', lineHeight: 1.7, margin: '0 0 16px' }}>
              {prasadPlan.intro || t('The same prasad is cooked differently in every state and community. Each recipe below opens a full page with ingredients, method and how it is offered — with the other regional versions one tap away.')}
            </p>
            {recipeCards.length > 0 && (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(270px, 1fr))', gap: 14, marginBottom: offeringNotes.length ? 22 : 0 }}>
                {recipeCards.map(({ r, v, vl, note }, i) => (
                  <Link
                    key={`${r.id}-${v.id}-${i}`}
                    href={recipeHref(r.id, v.id, f.slug)}
                    className="card"
                    style={{ textDecoration: 'none', padding: 16, display: 'flex', flexDirection: 'column', gap: 6, borderTop: `3px solid ${f.accent}` }}
                  >
                    <span style={{ alignSelf: 'flex-start', fontSize: 11.5, fontWeight: 700, color: f.accent, background: `${f.accent}12`, border: `1px solid ${f.accent}33`, borderRadius: 100, padding: '2px 10px' }}>
                      {vl.region}
                    </span>
                    <span className="font-serif" style={{ fontSize: 18, fontWeight: 600, color: 'var(--ink)', lineHeight: 1.25 }}>{vl.title}</span>
                    {note && <span style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.5 }}>{note}</span>}
                    <span style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12.5, color: 'var(--muted)', marginTop: 2 }}>
                      <Clock size={13} /> {vl.prep}{v.cook !== 'None' ? ` + ${vl.cook}` : ''}
                      {r.variants.length > 1 && <span> · {t('{n} regional versions', { n: r.variants.length })}</span>}
                    </span>
                    {dietFor(r.id, v.id).length > 0 && (
                      <span style={{ display: 'flex', flexWrap: 'wrap', gap: 4, marginTop: 2 }}>
                        {dietFor(r.id, v.id).map(tag => <span key={tag} style={{ fontSize: 10.5, fontWeight: 700, color: '#166534', background: '#16653412', border: '1px solid #16653433', borderRadius: 100, padding: '1px 7px' }}>{t(DIET_LABEL[tag])}</span>)}
                      </span>
                    )}
                    <span style={{ fontSize: 12.5, color: 'var(--crimson)', fontWeight: 600, marginTop: 2 }}>{t('Full recipe →')}</span>
                  </Link>
                ))}
              </div>
            )}
            {offeringNotes.length > 0 && (
              <div>
                <div className="section-title" style={{ marginBottom: 10 }}>{t('Offerings that need no cooking')}</div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(270px, 1fr))', gap: 12 }}>
                  {offeringNotes.map((o, i) => (
                    <div key={i} style={{ background: 'var(--ivory2)', border: '1px solid var(--ivory3)', borderRadius: 12, padding: 14 }}>
                      <div style={{ fontSize: 14, fontWeight: 700, color: f.accent, marginBottom: 4 }}>{o.title}</div>
                      <div style={{ fontSize: 13.5, color: 'var(--ink2)', lineHeight: 1.6 }}>{o.note}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}
            <div style={{ marginTop: 18, display: 'flex', gap: 16, alignItems: 'center', flexWrap: 'wrap' }}>
              <Link href="/festivals/prasad" style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--crimson)', textDecoration: 'none' }}>{t('Browse the whole prasad recipe book →')}</Link>
              <BasketLink />
            </div>
          </Section>
        )}

        {/* Prep calendar + reminders */}
        {recipeCards.length > 0 && (
          <>
            <PrepPlan
              festivalName={f.name}
              slug={f.slug}
              accent={f.accent}
              entries={recipeCards.map(({ r, v }) => ({ dish: r.id, variant: v.id }))}
              date={occ ? occ.date : null}
              approx={occ ? occ.approx : true}
            />
            <div style={{ marginBottom: 32 }}>
              <ReminderBox festivals={festOpt} items={reminderItems} fixedSlug={f.slug} selectable accent={f.accent} />
            </div>
          </>
        )}

        {/* Dance */}
        <Section title={t('Dance & performing arts')} accent={f.accent} icon={<Music size={20} />}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 14 }}>
            {fl.dance.map((d, i) => (
              <div key={i} style={{ background: 'var(--ivory2)', borderRadius: 12, padding: 16, border: '1px solid var(--ivory3)' }}>
                <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--ink)', marginBottom: 4 }}>{d.name}</div>
                <div style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.6 }}>{d.note}</div>
              </div>
            ))}
          </div>
        </Section>

        {/* Temples to visit */}
        <Section title={t('Temples to visit for this festival')} accent={f.accent} icon={<Landmark size={20} />}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 14 }}>
            {f.temples.map((tp, i) => {
              const tl = fl.temples[i] || tp
              return (
              <Link key={i} href={templeHref(tp)} className="card" style={{ textDecoration: 'none', padding: 16, display: 'flex', flexDirection: 'column', gap: 6 }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
                  <MapPin size={16} style={{ color: f.accent, flexShrink: 0, marginTop: 2 }} />
                  <span style={{ fontSize: 15, fontWeight: 700, color: 'var(--ink)', lineHeight: 1.35 }}>{tl.name}</span>
                </div>
                {tl.place && <div style={{ fontSize: 13, color: 'var(--muted)', paddingLeft: 24 }}>{tl.place}</div>}
                <span style={{ fontSize: 12, color: 'var(--crimson)', fontWeight: 600, paddingLeft: 24, marginTop: 2 }}>
                  {tp.slug ? t('View temple →') : t('Find on DivyaDarshanam →')}
                </span>
              </Link>
              )
            })}
          </div>
        </Section>

        {/* Tip */}
        {fl.tip && (
          <div className="card card-p" style={{ background: 'var(--ivory2)', borderLeft: `4px solid ${f.accent}`, marginBottom: 28 }}>
            <div className="section-title" style={{ marginBottom: 6, display: 'flex', alignItems: 'center', gap: 6 }}><Lightbulb size={14} style={{ color: f.accent }} /> {t('Insider tip')}</div>
            <p style={{ fontSize: 14.5, color: 'var(--ink2)', lineHeight: 1.7, margin: 0 }}>{fl.tip}</p>
          </div>
        )}

        {/* Footer nav */}
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 8 }}>
          <Link href="/festivals" className="btn btn-secondary">{t('← All festivals')}</Link>
          <Link href="/explore" className="btn btn-primary">{t('Explore temples')}</Link>
          <Link href="/plan/calendar" className="btn btn-ghost">{t('Festival calendar')}</Link>
        </div>
      </div>
    </div>
  )
}

function Section({ title, children, accent, icon }: { title: string; children: React.ReactNode; accent: string; icon?: React.ReactNode }) {
  return (
    <div className="card card-p" style={{ marginBottom: 28 }}>
      <h2 className="font-serif" style={{ fontSize: 22, fontWeight: 600, marginBottom: 16, display: 'flex', alignItems: 'center', gap: 10 }}>
        {icon && <span style={{ display: 'inline-flex', color: accent, flexShrink: 0 }}>{icon}</span>}
        <span style={{ borderBottom: `3px solid ${accent}`, paddingBottom: 2 }}>{title}</span>
      </h2>
      {children}
    </div>
  )
}

function RegionGrid({ items, accent }: { items: { region: string; note: string }[]; accent: string }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 14 }}>
      {items.map((r, i) => (
        <div key={i} style={{ background: 'var(--ivory2)', borderRadius: 12, padding: 16, border: '1px solid var(--ivory3)' }}>
          <div style={{ fontSize: 14.5, fontWeight: 700, color: accent, marginBottom: 5 }}>{r.region}</div>
          <div style={{ fontSize: 13.5, color: 'var(--ink2)', lineHeight: 1.6 }}>{r.note}</div>
        </div>
      ))}
    </div>
  )
}

function TagRow({ items, accent }: { items: string[]; accent: string }) {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
      {items.map((it, i) => (
        <span key={i} style={{ background: `${accent}12`, color: 'var(--ink2)', border: `1px solid ${accent}33`, padding: '7px 12px', borderRadius: 10, fontSize: 13, lineHeight: 1.4 }}>{it}</span>
      ))}
    </div>
  )
}

function ListCard({ title, subtitle, items, accent, icon }: { title: string; subtitle: string; items: string[]; accent: string; icon?: React.ReactNode }) {
  return (
    <div className="card card-p">
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
        {icon && <span style={{ display: 'inline-flex', color: accent, flexShrink: 0 }}>{icon}</span>}
        <h3 className="font-serif" style={{ fontSize: 18, fontWeight: 600 }}>{title}</h3>
      </div>
      <div className="section-title" style={{ marginBottom: 14 }}>{subtitle}</div>
      <ul style={{ display: 'flex', flexDirection: 'column', gap: 10, listStyle: 'none', margin: 0, padding: 0 }}>
        {items.map((it, i) => (
          <li key={i} style={{ display: 'flex', gap: 10, fontSize: 14, color: 'var(--ink2)', lineHeight: 1.6 }}>
            <span style={{ color: accent, fontWeight: 800, flexShrink: 0 }}>›</span>
            <span>{it}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

function TagCard({ title, subtitle, items, accent, icon }: { title: string; subtitle: string; items: string[]; accent: string; icon?: React.ReactNode }) {
  return (
    <div className="card card-p">
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
        {icon && <span style={{ display: 'inline-flex', color: accent, flexShrink: 0 }}>{icon}</span>}
        <h3 className="font-serif" style={{ fontSize: 18, fontWeight: 600 }}>{title}</h3>
      </div>
      <div className="section-title" style={{ marginBottom: 14 }}>{subtitle}</div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
        {items.map((it, i) => (
          <span key={i} style={{
            background: `${accent}12`, color: 'var(--ink2)', border: `1px solid ${accent}33`,
            padding: '7px 12px', borderRadius: 10, fontSize: 13, lineHeight: 1.4,
          }}>{it}</span>
        ))}
      </div>
    </div>
  )
}
