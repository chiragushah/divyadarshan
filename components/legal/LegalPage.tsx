import Link from 'next/link'
import { getLang, getT } from '@/lib/i18n/server'
import { LEGAL_UPDATED, type LegalSection } from '@/lib/legal'

export default function LegalPage({ doc, other }: { doc: Record<'en' | 'hi', { title: string; intro: string; sections: LegalSection[] }>; other: { href: string; label: string } }) {
  const lang = getLang()
  const t = getT()
  const d = doc[lang] ?? doc.en
  return (
    <main style={{ maxWidth: 760, margin: '0 auto', padding: '40px 18px 72px', color: 'var(--ink, #1A0A00)' }}>
      <Link href="/" style={{ fontSize: 13, color: 'var(--muted2, #A89B8C)', textDecoration: 'none' }}>← {t('Back to Home')}</Link>
      <h1 className="font-serif" style={{ fontSize: 'clamp(28px, 5vw, 38px)', fontWeight: 600, margin: '18px 0 6px' }}>{d.title}</h1>
      <p style={{ fontSize: 13, color: 'var(--muted2, #A89B8C)', marginBottom: 22 }}>{t('Last updated: {date}', { date: LEGAL_UPDATED[lang] ?? LEGAL_UPDATED.en })}</p>
      <p style={{ fontSize: 16, lineHeight: 1.75, marginBottom: 28 }}>{d.intro}</p>
      {d.sections.map((s, i) => (
        <section key={i} style={{ marginBottom: 26 }}>
          <h2 className="font-serif" style={{ fontSize: 21, fontWeight: 600, marginBottom: 8, color: 'var(--crimson, #8B1A1A)' }}>{s.h}</h2>
          {s.p.map((p, j) => <p key={j} style={{ fontSize: 15, lineHeight: 1.75, marginBottom: 10, color: 'var(--muted, #4A3B2E)' }}>{p}</p>)}
        </section>
      ))}
      <p style={{ marginTop: 32, fontSize: 14 }}><Link href={other.href} style={{ color: 'var(--crimson, #8B1A1A)', fontWeight: 600 }}>{other.label}</Link></p>
    </main>
  )
}
