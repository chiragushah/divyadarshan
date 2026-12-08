import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { TIER_INFO, CORROBORATION_MIN, EVIDENCE_TYPES } from '@/lib/kuldeviTrust'
import { getT } from '@/lib/i18n/server'

export function generateMetadata() {
  const t = getT()
  return {
    title: t('How we verify kuldevi information | DivyaDarshanam'),
    description: t('The three levels of trust used in the Kuldevi directory, what counts as evidence, and how to report a mistake.'),
  }
}

export default function HowWeVerify() {
  const t = getT()
  return (
    <div className="max-w-3xl mx-auto" style={{ padding: '28px 24px 60px' }}>
      <Link href="/kuldevi" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: 'var(--crimson)', textDecoration: 'none', fontSize: 13, fontWeight: 600, marginBottom: 14 }}><ArrowLeft size={15} /> {t('Kuldevi directory')}</Link>
      <h1 className="font-serif" style={{ fontSize: 32, fontWeight: 600, marginBottom: 8 }}>{t('How we verify')}</h1>
      <p style={{ fontSize: 15.5, lineHeight: 1.8, color: 'var(--ink2)' }}>
        {t('A kuldevi is not decided by community alone — it follows a family’s gotra, lineage and ancestral village. Other websites show a single answer with no source. We do the opposite: every answer says how sure we are, and why.')}
      </p>

      <h2 className="font-serif" style={{ fontSize: 22, fontWeight: 600, margin: '24px 0 10px' }}>{t('Three levels of trust')}</h2>
      {(['verified', 'corroborated', 'reported'] as const).map(tier => (
        <div key={tier} style={{ borderLeft: `5px solid ${TIER_INFO[tier].color}`, background: 'var(--ivory2)', borderRadius: 10, padding: '12px 16px', marginBottom: 10 }}>
          <strong style={{ color: TIER_INFO[tier].color, fontSize: 16 }}>{t(TIER_INFO[tier].label)}</strong>
          <p style={{ fontSize: 14.5, lineHeight: 1.7, margin: '4px 0 0', color: 'var(--ink2)' }}>{t(TIER_INFO[tier].rule)}</p>
        </div>
      ))}

      <h2 className="font-serif" style={{ fontSize: 22, fontWeight: 600, margin: '24px 0 10px' }}>{t('What counts as evidence')}</h2>
      <ul style={{ fontSize: 14.5, lineHeight: 1.9, paddingLeft: 20, color: 'var(--ink2)' }}>
        {EVIDENCE_TYPES.map(e => <li key={e.id}>{t(e.label)}</li>)}
      </ul>
      <p style={{ fontSize: 14.5, lineHeight: 1.8, color: 'var(--ink2)' }}>
        {t('A verified entry always shows its evidence type, the named source (the trust, the book, or the elder and role), what was confirmed, and the date. An entry cannot be marked verified without them. A website, a social-media post or a single family’s word is never enough on its own.')}
      </p>

      <h2 className="font-serif" style={{ fontSize: 22, fontWeight: 600, margin: '24px 0 10px' }}>{t('Rules we follow')}</h2>
      <ul style={{ fontSize: 14.5, lineHeight: 1.9, paddingLeft: 20, color: 'var(--ink2)' }}>
        <li>{t('“Corroborated” counts **different** families, never repeat posts from the same account ({n} needed).', { n: CORROBORATION_MIN }).split('**').map((p, i) => i % 2 ? <strong key={i}>{p}</strong> : p)}</li>
        <li>{t('If we do not have enough information, we say “not enough information yet” instead of guessing.')}</li>
        <li>{t('We do not copy other websites’ tables. Their sources are not shown, so we cannot check them.')}</li>
        <li>{t('Your gotra and surname searches are not saved to your account. Families’ names and contact details are never shown.')}</li>
        <li>{t('An entry that turns out to be wrong is withdrawn, with the reason recorded.')}</li>
      </ul>

      <h2 className="font-serif" style={{ fontSize: 22, fontWeight: 600, margin: '24px 0 10px' }}>{t('Found a mistake?')}</h2>
      <p style={{ fontSize: 14.5, lineHeight: 1.8, color: 'var(--ink2)' }}>
        {t('Every result has a “Something wrong? Tell us” link. Tell us what your family knows, and we check it. Always confirm with your family elders or priest before any ritual decision — this directory is a way to find leads and records, not a substitute for them.')}
      </p>
      <Link href="/kuldevi/submit" className="btn btn-primary" style={{ marginTop: 10, display: 'inline-block' }}>{t('Add your family’s kuldevi')}</Link>
    </div>
  )
}
