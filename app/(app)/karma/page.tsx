import KarmaClient from '@/components/karma/KarmaClient'
import { KARMA_ACTIONS, LEVELS, DAILY_CAP } from '@/lib/karma'
import { getT } from '@/lib/i18n/server'

export function generateMetadata() {
  const t = getT()
  return { title: t('Karma Points'), description: t('Track your daily practice: panchang, temple visits, prasad, sankalp and more.') }
}

export default function KarmaPage() {
  const t = getT()
  const ways = Object.entries(KARMA_ACTIONS).map(([k, v]) => ({ key: k, how: v.how, points: v.points }))
  return (
    <div className="page-wrap" style={{ maxWidth: 980, margin: '0 auto', padding: '32px 16px 64px' }}>
      <h1 className="font-serif" style={{ fontSize: 'clamp(30px, 5vw, 40px)', fontWeight: 600, marginBottom: 6 }}>{t('Karma Points')}</h1>
      <p style={{ color: 'var(--muted)', fontSize: 15, lineHeight: 1.6, maxWidth: 640, marginBottom: 24 }}>
        {t('Earn points for the good habits you build here: checking the panchang, visiting temples, making prasad and keeping your sankalp. Your points are private to you.')}
      </p>
      <KarmaClient ways={ways} levels={LEVELS} dailyCap={DAILY_CAP} />
    </div>
  )
}
