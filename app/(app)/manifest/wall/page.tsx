import SankalpWall from '@/components/manifest/SankalpWall'
import { getT } from '@/lib/i18n/server'

export function generateMetadata() { const t = getT(); return { title: t('Sankalp wall'), description: t('Intentions that pilgrims have chosen to share. Add a prayer for someone else’s Sankalp.') } }

export default function WallPage() {
  const t = getT()
  return (
    <div className="page-wrap" style={{ maxWidth: 980, margin: '0 auto', padding: '32px 16px 64px' }}>
      <h1 className="font-serif" style={{ fontSize: 'clamp(28px, 5vw, 40px)', fontWeight: 600, marginBottom: 6 }}>{t('Sankalp wall')}</h1>
      <p style={{ color: 'var(--muted)', fontSize: 15, lineHeight: 1.6, maxWidth: 640, marginBottom: 22 }}>{t('Intentions that pilgrims have chosen to share, with or without their name. Add a prayer for someone else’s Sankalp; private Sankalpas never appear here.')}</p>
      <SankalpWall />
    </div>
  )
}
