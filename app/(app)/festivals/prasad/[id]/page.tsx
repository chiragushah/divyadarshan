import type { Metadata } from 'next'
import { GroceryChips, Disclosure } from '@/components/partners/PartnerLinks'
import { buildShoppingList } from '@/lib/prasad/merge'
import { searchTerm, buyable } from '@/lib/prasad/shop'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ChefHat, Clock, Users, Flame, Lightbulb, MapPin, Scale, BookOpen, Wrench, ListChecks, AlertTriangle, Shuffle, Archive, UtensilsCrossed, Eye, Landmark, Leaf } from 'lucide-react'
import { FESTIVALS, getFestival } from '@/lib/data/festivals'
import { PRASAD_RECIPES, getRecipe, getVariant, festivalsFor, recipeHref } from '@/lib/data/prasad'
import { prasadImage } from '@/lib/data/prasad/images'
import { dietFor, DIET_LABEL, type DietTag } from '@/lib/data/prasad/diet'
import { glossaryFor } from '@/lib/data/prasad/glossary'
import MadeThisButton from '@/components/karma/MadeThisButton'
import { shlokasFor } from '@/lib/data/prasad/shlokas'
import { dishInfo, variantInfo } from '@/lib/data/prasad/enrichment'
import { dishInfoL, variantInfoL } from '@/lib/i18n/content'
import { baseServings } from '@/lib/prasad/scale'
import RecipeKit from '@/components/prasad/RecipeKit'
import BasketLink from '@/components/prasad/BasketLink'
import ShlokaCard from '@/components/prasad/ShlokaCard'
import FamilyVersions from '@/components/prasad/FamilyVersions'
import { getT, getLang } from '@/lib/i18n/server'
import { recipeL, festivalL } from '@/lib/i18n/content'
import { variantLabelL } from '@/components/prasad/i18n'

interface Props {
  params: { id: string }
  searchParams: { v?: string; from?: string }
}

export function generateStaticParams() {
  return PRASAD_RECIPES.map(r => ({ id: r.id }))
}

export function generateMetadata({ params, searchParams }: Props): Metadata {
  const t = getT()
  const r0 = getRecipe(params.id)
  if (!r0) return { title: t('Prasad recipe — DivyaDarshanam') }
  const r = recipeL(r0, getLang())
  const v = r.variants.find(x => x.id === getVariant(r0, searchParams.v).id) || getVariant(r, searchParams.v)
  const regions = r.variants.map(x => x.region).slice(0, 3).join(', ')
  const title = searchParams.v ? t('{title} ({region}) — prasad recipe | DivyaDarshanam', { title: v.title, region: v.region }) : t('{name} recipe — made differently by state and tradition | DivyaDarshanam', { name: r.name })
  const description = searchParams.v ? `${v.intro.slice(0, 190)}` : `${r.summary} ${r.variants.length > 3 ? t('Full recipes for {regions} and more.', { regions }) : t('Full recipes for {regions}.', { regions })}`
  return { title, description, openGraph: { title, description, type: 'article', siteName: 'DivyaDarshanam' } }
}

export default function PrasadRecipePage({ params, searchParams }: Props) {
  const t = getT()
  const lang = getLang()
  const recipe = getRecipe(params.id)
  if (!recipe) notFound()

  const variant = getVariant(recipe, searchParams.v)
  // Display copies in the reader's language; ids, diet tags, scaling and links stay on the English objects.
  const rl = recipeL(recipe, lang)
  const vl = rl.variants.find(x => x.id === variant.id) || variant
  const vL = (id: string) => rl.variants.find(x => x.id === id) || recipe.variants.find(x => x.id === id)!
  const labelOf = (v: (typeof recipe.variants)[number]) => variantLabelL(recipe.id, recipe.variants, v, vL(v.id), t)
  const fromFestival = searchParams.from ? getFestival(searchParams.from) : undefined
  const fromFestivalL = festivalL(fromFestival, lang)
  const accent = fromFestival?.accent || '#8B1A1A'

  const offeredAt = festivalsFor(recipe.id)
    .map(x => ({ f: FESTIVALS.find(f => f.slug === x.festival), variant: x.variant }))
    .filter((x): x is { f: (typeof FESTIVALS)[number]; variant: string | undefined } => !!x.f)

  // One row per festival (a festival may reference several variants of the dish).
  const seen = new Set<string>()
  const festivalRows = offeredAt.filter(x => (seen.has(x.f.slug) ? false : (seen.add(x.f.slug), true)))

  const groups = offeredAt.map(x => x.f.deityGroup)
  const shlokas = shlokasFor(groups, fromFestival?.deityGroup)
  const tags = dietFor(recipe.id, variant.id)
  // Diet across every regional version of this dish, so nobody assumes one version's tag applies to all.
  const dietRows = recipe.variants.map(v => ({ id: v.id, region: labelOf(v), title: vL(v.id).title, tags: dietFor(recipe.id, v.id) }))
  const DIET_ORDER: DietTag[] = ['vegan', 'jain', 'vrat', 'no-onion-garlic']
  const mixed = DIET_ORDER.filter(t => dietRows.some(r => r.tags.includes(t)) && dietRows.some(r => !r.tags.includes(t)))
  const veganOthers = dietRows.filter(r => r.id !== variant.id && r.tags.includes('vegan'))
  const glossary = glossaryFor(variant.ingredients as any)
  const info = dishInfoL(recipe.id, dishInfo(recipe.id), lang)
  const vinfo = variantInfoL(recipe.id, variant.id, variantInfo(recipe.id, variant.id), lang)
  const steps = vl.method.map(st => (typeof st === 'string' ? { title: '', text: st } : st))

  const backHref = fromFestival ? `/festivals/${fromFestival.slug}` : '/festivals/prasad'
  const backLabel = fromFestivalL ? fromFestivalL.name : t('All prasad recipes')

  return (
    <div>
      {/* Header */}
      <div style={{ background: `linear-gradient(135deg, ${accent} 0%, ${accent}d9 100%)`, color: 'white' }}>
        <div className="max-w-5xl mx-auto" style={{ padding: '28px 24px 44px' }}>
          <Link href={backHref} style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: 'rgba(255,255,255,0.9)', textDecoration: 'none', fontSize: 13, fontWeight: 600, marginBottom: 18 }}>
            <ArrowLeft size={15} /> {backLabel}
          </Link>
          <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: '.12em', textTransform: 'uppercase', opacity: 0.9 }}>
            {t('Prasad recipe')} · {t(recipe.category)}
          </div>
          <h1 className="font-serif" style={{ fontSize: 'clamp(30px, 5vw, 46px)', fontWeight: 600, lineHeight: 1.1, marginTop: 6, color: 'white' }}>
            {rl.name}
          </h1>
          {rl.alsoCalled && <p style={{ fontSize: 15, opacity: 0.9, marginTop: 6, fontStyle: 'italic' }}>{rl.alsoCalled}</p>}
          <p style={{ fontSize: 16, maxWidth: 700, lineHeight: 1.7, marginTop: 14, color: 'rgba(255,255,255,0.94)' }}>{rl.summary}</p>
          <div style={{ marginTop: 16 }}><BasketLink light /></div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-8">
        {prasadImage(recipe.id) && (
          <figure style={{ margin: '0 auto 24px', maxWidth: 760 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={prasadImage(recipe.id)!} alt={t('{name} (illustrative image)', { name: rl.name })} style={{ width: '100%', aspectRatio: '4 / 3', objectFit: 'cover', borderRadius: 14, display: 'block', boxShadow: '0 8px 28px rgba(0,0,0,0.18)' }} />
            <figcaption style={{ fontSize: 12, color: 'var(--muted2)', marginTop: 6 }}>{t('Illustrative image, not a photograph of a specific temple offering.')}</figcaption>
          </figure>
        )}

        {/* Why it differs */}
        <div className="card card-p" style={{ marginTop: prasadImage(recipe.id) ? 0 : -26, marginBottom: 24 }}>
          <h2 className="font-serif" style={{ fontSize: 20, fontWeight: 600, marginBottom: 8 }}>{t('Why this prasad is made differently')}</h2>
          <p style={{ fontSize: 15, color: 'var(--ink2)', lineHeight: 1.8, margin: 0 }}>{rl.meaning}</p>
        </div>

        {/* Where it comes from */}
        {info && (
          <div className="card card-p" style={{ marginBottom: 24 }}>
            <h2 className="font-serif" style={{ fontSize: 20, fontWeight: 600, marginBottom: 8 }}>{t('Where this prasad comes from')}</h2>
            {info.origin.split('\n\n').map((para, i) => (
              <p key={i} style={{ fontSize: 15, color: 'var(--ink2)', lineHeight: 1.8, margin: '0 0 10px' }}>{para}</p>
            ))}
            {info.temples && info.temples.length > 0 && (
              <div style={{ marginTop: 14 }}>
                <div className="section-title" style={{ marginBottom: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
                  <Landmark size={14} style={{ color: accent }} /> {t('Temples and places known for it')}
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 10 }}>
                  {info.temples.map((t, i) => (
                    <div key={i} style={{ border: '1px solid var(--ivory3)', borderRadius: 10, padding: '10px 14px', background: 'var(--ivory2)' }}>
                      <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--ink)' }}>{t.name}</div>
                      <div style={{ fontSize: 12.5, color: accent, fontWeight: 600, margin: '1px 0 4px' }}>{t.place}</div>
                      <div style={{ fontSize: 13.5, color: 'var(--ink2)', lineHeight: 1.6 }}>{t.note}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Variant picker */}
        <div style={{ marginBottom: 22 }}>
          <div className="section-title" style={{ marginBottom: 10 }}>
            {recipe.variants.length === 1 ? t('Choose your state or tradition (1 version)') : t('Choose your state or tradition ({n} versions)', { n: recipe.variants.length })}
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }} role="tablist" aria-label={t('Regional versions')}>
            {recipe.variants.map(v => {
              const active = v.id === variant.id
              return (
                <Link
                  key={v.id}
                  href={recipeHref(recipe.id, v.id, fromFestival?.slug)}
                  scroll={false}
                  role="tab"
                  aria-selected={active}
                  style={{
                    textDecoration: 'none',
                    padding: '9px 16px',
                    borderRadius: 100,
                    fontSize: 13.5,
                    fontWeight: 600,
                    border: `1.5px solid ${active ? accent : 'var(--ivory3)'}`,
                    background: active ? accent : 'white',
                    color: active ? 'white' : 'var(--ink2)',
                  }}
                >
                  {labelOf(v)}
                </Link>
              )
            })}
          </div>
        </div>

        {/* The recipe */}
        <article className="card card-p" style={{ marginBottom: 28 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', marginBottom: 6 }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: 12, fontWeight: 700, color: accent, background: `${accent}12`, border: `1px solid ${accent}33`, borderRadius: 100, padding: '3px 11px' }}>
              <MapPin size={12} /> {vl.region}
            </span>
            <span style={{ fontSize: 12.5, color: 'var(--muted)' }}>{vl.culture}</span>
          </div>
          {tags.length > 0 && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 8 }}>
              {tags.map(tag => (
                <span key={tag} style={{ fontSize: 11.5, fontWeight: 700, color: '#166534', background: '#16653412', border: '1px solid #16653433', borderRadius: 100, padding: '2px 9px' }}>{t(DIET_LABEL[tag])}</span>
              ))}
            </div>
          )}
          {!tags.includes('vegan') && veganOthers.length > 0 && (
            <p style={{ fontSize: 13.5, lineHeight: 1.6, margin: '0 0 8px', color: '#8A4B08', background: '#FFF8EC', border: '1px solid #E7C9A0', borderRadius: 10, padding: '8px 12px' }}>
              {veganOthers.length === 1 ? t('This version is not vegan. Vegan version of this dish:') : t('This version is not vegan. Vegan versions of this dish:')}{' '}
              {veganOthers.map((r, i) => (
                <span key={r.id}>{i > 0 ? ', ' : ''}<Link href={`/festivals/prasad/${recipe.id}?v=${r.id}`} style={{ color: '#166534', fontWeight: 700 }}>{r.title} ({r.region})</Link></span>
              ))}.
            </p>
          )}
          {tags.includes('vegan') && dietRows.length > 1 && dietRows.some(r => !r.tags.includes('vegan')) && (
            <p style={{ fontSize: 13.5, lineHeight: 1.6, margin: '0 0 8px', color: '#166534', background: '#16653410', border: '1px solid #16653433', borderRadius: 10, padding: '8px 12px' }}>
              {dietRows.filter(r => r.tags.includes('vegan')).length === 1 ? t('This is the only vegan version of this dish.') : dietRows.filter(r => !r.tags.includes('vegan')).length === 1 ? t('Vegan as written. 1 other version is not.') : t('Vegan as written. {n} other versions are not.', { n: dietRows.filter(r => !r.tags.includes('vegan')).length })}
            </p>
          )}
          <h2 className="font-serif" style={{ fontSize: 'clamp(24px, 4vw, 30px)', fontWeight: 600, marginBottom: 10 }}>{vl.title}</h2>
          <p style={{ fontSize: 15.5, color: 'var(--ink2)', lineHeight: 1.8, marginBottom: 20 }}>{vl.intro}</p>

          {vl.story && (
            <div style={{ marginBottom: 24 }}>
              <h3 className="font-serif" style={{ fontSize: 20, fontWeight: 600, marginBottom: 10, display: 'flex', alignItems: 'center', gap: 8 }}>
                <BookOpen size={18} style={{ color: accent }} /> {t('About this version')}
              </h3>
              {vl.story.split('\n\n').map((para, i) => (
                <p key={i} style={{ fontSize: 15, color: 'var(--ink2)', lineHeight: 1.8, margin: '0 0 12px' }}>{para}</p>
              ))}
            </div>
          )}

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 12, marginBottom: 26 }}>
            <Meta icon={<Users size={16} />} label={t('Serves')} value={vl.serves} accent={accent} />
            <Meta icon={<Clock size={16} />} label={t('Prep')} value={vl.prep} accent={accent} />
            <Meta icon={<ChefHat size={16} />} label={t('Cook')} value={vl.cook} accent={accent} />
          </div>

          {vl.equipment && vl.equipment.length > 0 && (
            <div style={{ marginBottom: 26 }}>
              <h3 className="font-serif" style={{ fontSize: 20, fontWeight: 600, marginBottom: 10, display: 'flex', alignItems: 'center', gap: 8 }}>
                <Wrench size={18} style={{ color: accent }} /> {t('Equipment')}
              </h3>
              <NoteList items={vl.equipment} accent={accent} />
            </div>
          )}

          <RecipeKit
            dish={recipe.id}
            variantId={variant.id}
            title={`${recipe.name} · ${variant.region.split(' (')[0]}`}
            region={variant.region}
            accent={accent}
            serves={vl.serves}
            baseServes={baseServings(variant.serves)}
            ingredients={variant.ingredients}
            mise={vl.mise || []}
            steps={steps}
            offering={vl.offering}
            ritual={vl.ritual || []}
            display={vl === variant ? undefined : { title: `${rl.name} · ${vl.region.split(' (')[0]}`, region: vl.region, ingredients: vl.ingredients }}
          />

          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap', margin: '18px 0 4px' }}>
            <MadeThisButton dish={recipe.id} variant={variant.id} accent={accent} />
            <span style={{ fontSize: 13, color: 'var(--muted)' }}>{t('Made it for a puja or festival? Mark it to earn karma points.')}</span>
          </div>

          {(() => {
            const items = buildShoppingList([{ key: recipe.id, dish: recipe.id, variant: variant.id, title: recipe.name, region: variant.region, baseServes: baseServings(variant.serves), servings: baseServings(variant.serves), lines: variant.ingredients.flatMap((g: any) => g.items) }]).filter(l => buyable(l.name))
            if (!items.length) return null
            return (
              <details className="card card-p" style={{ margin: '14px 0' }}>
                <summary style={{ cursor: 'pointer', fontWeight: 700, fontSize: 15.5 }}>{t('Order the ingredients ({n} items)', { n: items.length })}</summary>
                <div style={{ marginTop: 10 }}>
                  {items.map(l => (
                    <div key={l.name} style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap', padding: '7px 0', borderTop: '1px solid #00000010' }}>
                      <span style={{ minWidth: 150, fontSize: 14, textTransform: 'capitalize', fontWeight: 600 }}>{l.name}</span>
                      <GroceryChips q={searchTerm(l.name)} src="recipe" />
                    </div>
                  ))}
                  <Disclosure />
                </div>
              </details>
            )
          })()}

          {glossary.length > 0 && (
            <div style={{ margin: '22px 0 4px' }}>
              <h3 className="font-serif" style={{ fontSize: 20, fontWeight: 600, marginBottom: 6 }}>{t('What the ingredients are called in other regions')}</h3>
              <p style={{ fontSize: 13, color: 'var(--muted)', margin: '0 0 10px', lineHeight: 1.55 }}>{t('Everyday names, written as they sound. Spellings vary between families and regions.')}</p>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 10 }}>
                {glossary.map(g => (
                  <div key={g.key} style={{ border: '1px solid var(--ivory3)', borderRadius: 12, padding: '10px 12px' }}>
                    <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 4 }}>{t(g.english)}</div>
                    <div style={{ fontSize: 13.5, lineHeight: 1.65, color: 'var(--ink2)' }}>
                      {g.names.map(([where, name], i) => <span key={where}>{i > 0 ? ' · ' : ''}<em>{t(name)}</em> <span style={{ color: 'var(--muted2)' }}>({t(where)})</span></span>)}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {mixed.length > 0 && (
            <div style={{ margin: '22px 0 4px' }}>
              <h3 className="font-serif" style={{ fontSize: 20, fontWeight: 600, marginBottom: 6 }}>{t('Diet across the versions of this dish')}</h3>
              <p style={{ fontSize: 13, color: 'var(--muted)', margin: '0 0 10px', lineHeight: 1.55 }}>{t('A tag applies only to the version it is shown against, as that recipe is written.')}</p>
              <div style={{ overflowX: 'auto' }}>
                <table style={{ borderCollapse: 'collapse', fontSize: 13.5, minWidth: 420 }}>
                  <thead>
                    <tr style={{ textAlign: 'left', color: 'var(--muted2)', fontSize: 12 }}>
                      <th style={{ padding: '6px 12px 6px 0', fontWeight: 600 }}>{t('Version')}</th>
                      {DIET_ORDER.map(tag => <th key={tag} style={{ padding: '6px 10px', fontWeight: 600 }}>{t(DIET_LABEL[tag].split(' (')[0])}</th>)}
                    </tr>
                  </thead>
                  <tbody>
                    {dietRows.map(r => (
                      <tr key={r.id} style={{ borderTop: '1px solid #00000012', fontWeight: r.id === variant.id ? 700 : 400 }}>
                        <td style={{ padding: '7px 12px 7px 0' }}><Link href={`/festivals/prasad/${recipe.id}?v=${r.id}`} style={{ color: 'inherit', textDecoration: 'none' }}>{r.title} <span style={{ color: 'var(--muted2)', fontWeight: 400 }}>({r.region})</span></Link></td>
                        {DIET_ORDER.map(tag => <td key={tag} style={{ padding: '7px 10px', color: r.tags.includes(tag) ? '#166534' : 'var(--muted2)' }}>{r.tags.includes(tag) ? t('Yes') : t('No')}</td>)}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {vl.mise && vl.mise.length > 0 && (
            <div style={{ marginBottom: 28 }}>
              <h3 className="font-serif" style={{ fontSize: 20, fontWeight: 600, marginBottom: 10, display: 'flex', alignItems: 'center', gap: 8 }}>
                <ListChecks size={18} style={{ color: accent }} /> {t('Before you start')}
              </h3>
              <NoteList items={vl.mise} accent={accent} />
            </div>
          )}

          <h3 className="font-serif" style={{ fontSize: 20, fontWeight: 600, marginBottom: 12, display: 'flex', alignItems: 'center', gap: 8 }}>
            <ChefHat size={18} style={{ color: accent }} /> {t('Method')}
          </h3>
          <ol style={{ listStyle: 'none', margin: '0 0 28px', padding: 0 }}>
            {vl.method.map((st, i) => {
              const d = typeof st === 'string' ? { title: '', text: st, why: undefined, cue: undefined } : st
              return (
                <li key={i} style={{ display: 'flex', gap: 14, paddingBottom: i < vl.method.length - 1 ? 20 : 0 }}>
                  <div style={{ flexShrink: 0, width: 30, height: 30, borderRadius: '50%', background: accent, color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 700 }}>{i + 1}</div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    {d.title && <div style={{ fontSize: 15.5, fontWeight: 700, color: 'var(--ink)', marginBottom: 4, paddingTop: 3 }}>{d.title}</div>}
                    <div style={{ fontSize: 14.5, color: 'var(--ink2)', lineHeight: 1.75, paddingTop: d.title ? 0 : 3 }}>{d.text}</div>
                    {d.why && (
                      <div style={{ fontSize: 13.5, color: 'var(--muted)', lineHeight: 1.65, marginTop: 8 }}>
                        <strong style={{ color: 'var(--ink2)' }}>{t('Why:')} </strong>{d.why}
                      </div>
                    )}
                    {d.cue && (
                      <div style={{ display: 'flex', gap: 8, alignItems: 'flex-start', fontSize: 13.5, color: 'var(--ink2)', lineHeight: 1.6, marginTop: 8, background: `${accent}0d`, borderRadius: 8, padding: '8px 12px' }}>
                        <Eye size={15} style={{ color: accent, flexShrink: 0, marginTop: 2 }} />
                        <span><strong>{t('You’ll know it’s right when:')} </strong>{d.cue}</span>
                      </div>
                    )}
                  </div>
                </li>
              )
            })}
          </ol>

          <div style={{ background: `${accent}0d`, borderLeft: `4px solid ${accent}`, borderRadius: 10, padding: '14px 18px', marginBottom: 22 }}>
            <div className="section-title" style={{ marginBottom: 5, display: 'flex', alignItems: 'center', gap: 6 }}>
              <Flame size={14} style={{ color: accent }} /> {t('How it is offered')}
            </div>
            <p style={{ fontSize: 14.5, color: 'var(--ink2)', lineHeight: 1.75, margin: 0 }}>{vl.offering}</p>
            {vl.ritual && vl.ritual.length > 0 && (
              <ol style={{ margin: '12px 0 0', paddingLeft: 20, display: 'flex', flexDirection: 'column', gap: 7 }}>
                {vl.ritual.map((r, i) => (
                  <li key={i} style={{ fontSize: 14, color: 'var(--ink2)', lineHeight: 1.7 }}>{r}</li>
                ))}
              </ol>
            )}
          </div>

          {shlokas && <ShlokaCard set={shlokas} accent={accent} deityLabel={fromFestivalL ? fromFestivalL.deity.split(/[;(]/)[0].trim() : undefined} />}

          {(vl.serving || vl.storage) && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 14, marginBottom: 24 }}>
              {vl.serving && (
                <div style={{ background: 'var(--ivory2)', border: '1px solid var(--ivory3)', borderRadius: 12, padding: 16 }}>
                  <div className="section-title" style={{ marginBottom: 6, display: 'flex', alignItems: 'center', gap: 6 }}><UtensilsCrossed size={14} style={{ color: accent }} /> {t('Serving')}</div>
                  <p style={{ fontSize: 14, color: 'var(--ink2)', lineHeight: 1.7, margin: 0 }}>{vl.serving}</p>
                </div>
              )}
              {vl.storage && (
                <div style={{ background: 'var(--ivory2)', border: '1px solid var(--ivory3)', borderRadius: 12, padding: 16 }}>
                  <div className="section-title" style={{ marginBottom: 6, display: 'flex', alignItems: 'center', gap: 6 }}><Archive size={14} style={{ color: accent }} /> {t('Storage')}</div>
                  <p style={{ fontSize: 14, color: 'var(--ink2)', lineHeight: 1.7, margin: 0 }}>{vl.storage}</p>
                </div>
              )}
            </div>
          )}

          {vinfo && (vinfo.nutrition || vinfo.fasting || vinfo.jain || vinfo.diabetic || (vinfo.allergens && vinfo.allergens.length > 0)) && (
            <div style={{ marginBottom: 24 }}>
              <h3 className="font-serif" style={{ fontSize: 20, fontWeight: 600, marginBottom: 10, display: 'flex', alignItems: 'center', gap: 8 }}>
                <Leaf size={18} style={{ color: accent }} /> {t('Nutrition & fasting')}
              </h3>
              {vinfo.nutrition && (
                <div style={{ marginBottom: 12 }}>
                  <div style={{ fontSize: 13, color: 'var(--muted)', marginBottom: 8 }}>{t('Approximate values for {portion}', { portion: vinfo.nutrition.portion })}</div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(110px, 1fr))', gap: 10 }}>
                    {[
                      [t('Energy'), t('{n} kcal', { n: vinfo.nutrition.kcal })],
                      [t('Carbohydrate'), t('{n} g', { n: vinfo.nutrition.carbs_g })],
                      [t('Protein'), t('{n} g', { n: vinfo.nutrition.protein_g })],
                      [t('Fat'), t('{n} g', { n: vinfo.nutrition.fat_g })],
                      ...(vinfo.nutrition.sugar_g !== undefined ? [[t('Sugar'), t('{n} g', { n: vinfo.nutrition.sugar_g })]] : []),
                    ].map(([k, v]) => (
                      <div key={k} style={{ background: 'var(--ivory2)', border: '1px solid var(--ivory3)', borderRadius: 10, padding: '9px 12px' }}>
                        <div style={{ fontSize: 11.5, color: 'var(--muted)', fontWeight: 600 }}>{k}</div>
                        <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--ink)' }}>{v}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {vinfo.allergens && vinfo.allergens.length > 0 && (
                  <div style={{ fontSize: 14, color: 'var(--ink2)', lineHeight: 1.65 }}><strong>{t('Contains:')} </strong>{vinfo.allergens.map(a => t(a)).join(', ')}</div>
                )}
                {vinfo.fasting && <div style={{ fontSize: 14, color: 'var(--ink2)', lineHeight: 1.65 }}><strong>{t('For a fast (vrat):')} </strong>{vinfo.fasting}</div>}
                {vinfo.jain && <div style={{ fontSize: 14, color: 'var(--ink2)', lineHeight: 1.65 }}><strong>{t('Jain households:')} </strong>{vinfo.jain}</div>}
                {vinfo.diabetic && <div style={{ fontSize: 14, color: 'var(--ink2)', lineHeight: 1.65 }}><strong>{t('Watching sugar:')} </strong>{vinfo.diabetic}</div>}
              </div>
              <p style={{ fontSize: 12, color: 'var(--muted2)', lineHeight: 1.55, margin: '10px 0 0' }}>
                {t('Estimates from the ingredients as written; they change with your quantities and brands. Not medical advice. Please ask your doctor or dietitian if you manage a health condition.')}
              </p>
            </div>
          )}

          {vl.troubleshooting && vl.troubleshooting.length > 0 && (
            <div style={{ marginBottom: 24 }}>
              <h3 className="font-serif" style={{ fontSize: 20, fontWeight: 600, marginBottom: 10, display: 'flex', alignItems: 'center', gap: 8 }}>
                <AlertTriangle size={18} style={{ color: accent }} /> {t('If something goes wrong')}
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {vl.troubleshooting.map((ts, i) => (
                  <div key={i} style={{ border: '1px solid var(--ivory3)', borderRadius: 10, padding: '11px 14px' }}>
                    <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--ink)', marginBottom: 3 }}>{ts.problem}</div>
                    <div style={{ fontSize: 13.5, color: 'var(--ink2)', lineHeight: 1.65 }}>{ts.fix}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {vl.variations && vl.variations.length > 0 && (
            <div style={{ marginBottom: 24 }}>
              <h3 className="font-serif" style={{ fontSize: 20, fontWeight: 600, marginBottom: 10, display: 'flex', alignItems: 'center', gap: 8 }}>
                <Shuffle size={18} style={{ color: accent }} /> {t('Variations & substitutions')}
              </h3>
              <NoteList items={vl.variations} accent={accent} />
            </div>
          )}

          {vl.tips.length > 0 && (
            <div>
              <div className="section-title" style={{ marginBottom: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
                <Lightbulb size={14} style={{ color: accent }} /> {t('Cook’s notes')}
              </div>
              <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 8 }}>
                {vl.tips.map((tip, i) => (
                  <li key={i} style={{ display: 'flex', gap: 10, fontSize: 14, color: 'var(--ink2)', lineHeight: 1.65 }}>
                    <span style={{ color: accent, fontWeight: 800, flexShrink: 0 }}>›</span>
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {vl.seeAlso && vl.seeAlso.length > 0 && (
            <div style={{ marginTop: 24, paddingTop: 20, borderTop: '1px solid var(--ivory3)' }}>
              <div className="section-title" style={{ marginBottom: 10 }}>{t('Recipes for the dishes in this offering')}</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {vl.seeAlso.map((s, i) => (
                  <Link
                    key={i}
                    href={recipeHref(s.dish, s.variant, fromFestival?.slug)}
                    style={{ textDecoration: 'none', padding: '7px 14px', borderRadius: 10, fontSize: 13.5, fontWeight: 600, color: accent, background: `${accent}12`, border: `1px solid ${accent}33` }}
                  >
                    {s.label}
                  </Link>
                ))}
              </div>
            </div>
          )}
          <FamilyVersions dish={recipe.id} variantId={variant.id} variantTitle={vl.title} accent={accent} />
        </article>

        {/* Compare */}
        {recipe.variants.length > 1 && (
          <div className="card card-p" style={{ marginBottom: 28 }}>
            <h2 className="font-serif" style={{ fontSize: 22, fontWeight: 600, marginBottom: 6 }}>
              <span style={{ borderBottom: `3px solid ${accent}`, paddingBottom: 2 }}>{t('How the versions differ')}</span>
            </h2>
            <p style={{ fontSize: 13.5, color: 'var(--muted)', margin: '10px 0 16px' }}>{t('Tap a row to open that version.')}</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {recipe.variants.map(v => (
                <Link
                  key={v.id}
                  href={recipeHref(recipe.id, v.id, fromFestival?.slug)}
                  scroll={false}
                  style={{
                    textDecoration: 'none',
                    display: 'grid',
                    gridTemplateColumns: 'minmax(150px, 220px) 1fr',
                    gap: 14,
                    padding: '12px 14px',
                    borderRadius: 12,
                    border: `1.5px solid ${v.id === variant.id ? accent : 'var(--ivory3)'}`,
                    background: v.id === variant.id ? `${accent}0a` : 'var(--ivory2)',
                  }}
                >
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 700, color: accent }}>{labelOf(v)}</div>
                    <div style={{ fontSize: 12.5, color: 'var(--muted)', marginTop: 2 }}>{vL(v.id).title}</div>
                  </div>
                  <div style={{ fontSize: 13.5, color: 'var(--ink2)', lineHeight: 1.6 }}>{vL(v.id).differs || firstSentence(vL(v.id).intro)}</div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Where it is offered */}
        {festivalRows.length > 0 && (
          <div className="card card-p" style={{ marginBottom: 28 }}>
            <h2 className="font-serif" style={{ fontSize: 22, fontWeight: 600, marginBottom: 14 }}>
              <span style={{ borderBottom: `3px solid ${accent}`, paddingBottom: 2 }}>{t('Festivals where it is offered')}</span>
            </h2>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {festivalRows.map(({ f }) => (
                <Link
                  key={f.slug}
                  href={`/festivals/${f.slug}`}
                  style={{ textDecoration: 'none', padding: '8px 14px', borderRadius: 10, fontSize: 13.5, fontWeight: 600, color: 'var(--ink2)', background: 'white', border: `1.5px solid ${f.accent}55` }}
                >
                  {festivalL(f, lang).name}
                </Link>
              ))}
            </div>
          </div>
        )}

        <p style={{ fontSize: 12.5, color: 'var(--muted2)', lineHeight: 1.6, marginBottom: 20 }}>
          {t('Quantities are for home kitchens and are a starting point — temple and family recipes vary, and many are passed down by taste rather than measure. Please follow your own family’s or temple’s custom, and check ingredients for allergies.')}
        </p>

        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          <Link href="/festivals/prasad" className="btn btn-secondary">{t('All prasad recipes')}</Link>
          <Link href="/festivals" className="btn btn-primary">{t('All festivals')}</Link>
        </div>
      </div>
    </div>
  )
}

// First sentence of an intro, for the compare table (English ". " or Hindi "। ").
function firstSentence(s: string): string {
  const m = s.match(/^.*?[.।](?=\s|$)/)
  return m ? m[0] : s
}

function NoteList({ items, accent, dense }: { items: string[]; accent: string; dense?: boolean }) {
  return (
    <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: dense ? 9 : 8 }}>
      {items.map((it, i) => {
        const k = it.indexOf(' — ')
        const main = k > -1 ? it.slice(0, k) : it
        const note = k > -1 ? it.slice(k + 3) : ''
        return (
          <li key={i} style={{ display: 'flex', gap: 9, fontSize: 14, color: 'var(--ink2)', lineHeight: 1.6 }}>
            <span aria-hidden style={{ width: 5, height: 5, borderRadius: '50%', background: accent, flexShrink: 0, marginTop: 9 }} />
            <span>
              <span style={{ color: 'var(--ink)' }}>{main}</span>
              {note && <span style={{ display: 'block', fontSize: 13, color: 'var(--muted)', lineHeight: 1.55, marginTop: 1 }}>{note}</span>}
            </span>
          </li>
        )
      })}
    </ul>
  )
}

function Meta({ icon, label, value, accent }: { icon: React.ReactNode; label: string; value: string; accent: string }) {
  return (
    <div style={{ background: 'var(--ivory2)', border: '1px solid var(--ivory3)', borderRadius: 12, padding: '12px 14px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: accent, fontSize: 11.5, fontWeight: 700, letterSpacing: '.08em', textTransform: 'uppercase', marginBottom: 4 }}>
        {icon} {label}
      </div>
      <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--ink)', lineHeight: 1.4 }}>{value}</div>
    </div>
  )
}
