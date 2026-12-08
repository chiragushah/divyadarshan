import Link from 'next/link'
import { KULDEVI } from '@/lib/data/kuldevi'
import KuldeviFinder from '@/components/kuldevi/KuldeviFinder'
import KuldeviIndexClient from '@/components/kuldevi/KuldeviIndexClient'
import { getT, getLang } from '@/lib/i18n/server'
import { kuldeviL } from '@/lib/i18n/content'

export function generateMetadata() {
  const t = getT()
  return {
    title: t('Kuldevi Directory — find your family deity | DivyaDarshanam'),
    description: t('Trace your kuldevi or kuldevta: temples, communities and traditions, each labelled with how well it is sourced. Families can add what only they know.'),
  }
}

export default function KuldeviPage() {
  const t = getT()
  const lang = getLang()
  return (
    <div>
      <div style={{ background: 'linear-gradient(135deg, #8B1A1A 0%, #C0570A 100%)', color: 'white' }}>
        <div className="max-w-6xl mx-auto" style={{ padding: '34px 24px 46px' }}>
          <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: '.12em', textTransform: 'uppercase', opacity: 0.9 }}>{t('Kuldevi directory')}</div>
          <h1 className="font-serif" style={{ fontSize: 'clamp(30px, 5vw, 44px)', fontWeight: 600, lineHeight: 1.1, marginTop: 6, color: 'white' }}>{t('Find your family’s deity')}</h1>
          <p style={{ fontSize: 16, maxWidth: 720, lineHeight: 1.7, marginTop: 14, color: 'rgba(255,255,255,0.93)' }}>
            {t('A kuldevi follows the family — its gotra, lineage and ancestral village — not just the community. So every entry here shows where its information comes from and how sure we are, and families can add what only they know.')}
          </p>
          <Link href="/kuldevi/submit" className="btn" style={{ marginTop: 18, background: 'white', color: 'var(--crimson)', fontWeight: 700, display: 'inline-block' }}>{t('Add your family’s kuldevi')}</Link>
        </div>
      </div>
      <div className="max-w-6xl mx-auto" style={{ padding: '26px 24px 60px' }}>
        <KuldeviFinder communities={Array.from(new Set(KULDEVI.flatMap(k => k.communities.map(c => c.split(' (')[0]))))} />
        <KuldeviIndexClient curated={KULDEVI} localized={KULDEVI.map(k => kuldeviL(k, lang))} />
      </div>
    </div>
  )
}
