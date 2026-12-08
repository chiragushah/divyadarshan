import { computePrep, type PrepInput } from '@/lib/templePrep'
import { Flower2, Shirt, Backpack, Ban, ListChecks, Info } from 'lucide-react'
import { getT } from '@/lib/i18n/server'
import type { TFn } from '@/lib/i18n'

function Block({ icon, title, children }: { icon: React.ReactNode; title: string; children: React.ReactNode }) {
  return (
    <div className="card" style={{ padding: 14 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 8, color: 'var(--ink)', fontWeight: 700, fontSize: 13 }}>
        <span style={{ color: 'var(--saffron)', display: 'flex' }}>{icon}</span> {title}
      </div>
      {children}
    </div>
  )
}

function List({ items, t }: { items: string[]; t: TFn }) {
  return (
    <ul style={{ margin: 0, paddingLeft: 18, fontSize: 13, color: 'var(--muted)', lineHeight: 1.6 }}>
      {items.map((s, i) => <li key={i} style={{ marginBottom: 5 }}>{t(s)}</li>)}
    </ul>
  )
}

export default function KnowBeforeYouGo({ temple }: { temple: PrepInput }) {
  // Logic runs on the English deity/state; the sentences are translated as they are shown.
  // dress_code may already be in the reader's language (from templeL); t() leaves unknown text unchanged.
  const p = computePrep(temple)
  const t = getT()

  return (
    <div className="mb-8">
      <h2 className="font-serif text-2xl font-medium mb-1">{t('Know Before You Go')}</h2>
      <p className="text-sm mb-4" style={{ color: 'var(--muted2)' }}>
        {t('What to offer, what to wear, what to carry — and the darshan etiquette')}
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 12 }}>
        <Block icon={<Flower2 size={16} />} title={t('Customary offerings')}>
          <List items={p.offerings} t={t} />
          {p.offeringNote && (
            <p style={{ fontSize: 12, color: 'var(--muted2)', marginTop: 8, marginBottom: 0, fontStyle: 'italic' }}>{t(p.offeringNote)}</p>
          )}
        </Block>

        <Block icon={<Shirt size={16} />} title={t('Dress code')}>
          <p style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.6, margin: 0 }}>{t(p.dress)}</p>
        </Block>

        <Block icon={<Backpack size={16} />} title={t('What to carry')}>
          <List items={p.carry} t={t} />
        </Block>

        <Block icon={<Ban size={16} />} title={t('What to avoid')}>
          <List items={p.avoid} t={t} />
        </Block>

        <Block icon={<ListChecks size={16} />} title={t('Darshan etiquette')}>
          <List items={p.etiquette} t={t} />
        </Block>
      </div>

      <p style={{ fontSize: 11, color: 'var(--muted2)', lineHeight: 1.55, marginTop: 10 }}>
        <Info size={12} style={{ verticalAlign: '-1px', marginRight: 4 }} />
        {t('General guidance based on the deity and temple customs. Individual temples may have their own rules — always follow the signage and the priests on site.')}
      </p>
    </div>
  )
}
