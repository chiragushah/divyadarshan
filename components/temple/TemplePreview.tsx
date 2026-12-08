import Link from 'next/link'
import { CalendarDays, Lock, MapPin, Navigation, Star } from 'lucide-react'
import { getT } from '@/lib/i18n/server'
import ShareTemple from '@/components/temple/ShareTemple'

/** First few sentences of a description, cut at a sentence end. */
function excerpt(s: string, max = 420) {
  const text = String(s || '').replace(/\s+/g, ' ').trim()
  if (text.length <= max) return text
  const cut = text.slice(0, max)
  const end = Math.max(cut.lastIndexOf('. '), cut.lastIndexOf('। '))
  return (end > 120 ? cut.slice(0, end + 1) : cut.replace(/\s+\S*$/, '') + '…')
}

/** Public preview of a temple page for signed-out visitors and link previews; the full page needs a free account. */
export default function TemplePreview({ t, slug, imageUrl, imageCredit, sources }: { t: any; slug: string; imageUrl?: string; imageCredit?: string; sources?: string[] }) {
  const tr = getT()
  const back = `/temple/${slug}`
  const img = imageUrl ? (imageUrl.includes('wikimedia') ? `/api/image-proxy?url=${encodeURIComponent(imageUrl)}` : imageUrl) : null
  const perks = [
    { icon: <Navigation size={18} />, text: tr('How to reach, timings and what to carry') },
    { icon: <MapPin size={18} />, text: tr('Temples nearby and a ready-made circuit with a map route') },
    { icon: <CalendarDays size={18} />, text: tr('Festivals, prasad and the best time to visit') },
    { icon: <Star size={18} />, text: tr('Pilgrim reviews, your yatra journal and karma points') },
  ]
  return (
    <div style={{ maxWidth: 820, margin: '0 auto', padding: '28px 16px 64px' }}>
      <div className="rounded-2xl overflow-hidden mb-5 aspect-video flex items-center justify-center relative" style={{ background: 'linear-gradient(135deg, var(--crimson), var(--crim-lt))' }}>
        {img ? <img src={img} alt={t.name} className="w-full h-full object-cover" /> : <span className="text-8xl font-serif font-bold" style={{ color: 'rgba(255,255,255,.15)' }}>{String(t.name || '').charAt(0)}</span>}
        {img && imageCredit && <span className="absolute bottom-2 right-2" style={{ fontSize: 10, color: '#fff', background: 'rgba(0,0,0,.55)', padding: '2px 8px', borderRadius: 6 }}>{imageCredit}</span>}
      </div>
      <h1 className="font-serif text-4xl font-medium mb-2">{t.name}</h1>
      <p className="text-sm mb-4" style={{ color: 'var(--muted2)' }}>{t.deity} · {t.city}, {t.state}</p>
      <p className="text-base leading-relaxed mb-3" style={{ color: 'var(--muted)' }}>{excerpt(t.description || t.extended_description)}</p>
      {Array.isArray(sources) && sources.length > 0 && (
        <p className="text-xs mb-4" style={{ color: 'var(--muted2)' }}>
          {tr('Sources:')}{' '}
          {sources.slice(0, 3).map((u, i) => { let h = u; try { h = new URL(u).hostname.replace(/^www\./, '') } catch {} ; return <span key={u}>{i > 0 && ' · '}<a href={u} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'underline' }}>{h}</a></span> })}
        </p>
      )}
      <div className="mb-6"><ShareTemple slug={slug} name={t.name} city={t.city} /></div>

      <section className="card card-p" style={{ border: '1.5px solid #F2C46B', background: '#FFFBF0' }}>
        <h2 className="font-serif" style={{ fontSize: 22, fontWeight: 600, marginBottom: 6, display: 'flex', alignItems: 'center', gap: 8 }}><Lock size={18} color="#8A5A00" /> {tr('See the full temple guide')}</h2>
        <p style={{ fontSize: 14, color: 'var(--muted)', marginBottom: 12 }}>{tr('Create a free account to open the rest of this page:')}</p>
        <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 16px', display: 'grid', gap: 8 }}>
          {perks.map((p, i) => <li key={i} style={{ display: 'flex', gap: 10, alignItems: 'center', fontSize: 14.5 }}><span style={{ color: 'var(--crimson)' }}>{p.icon}</span>{p.text}</li>)}
        </ul>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <Link href={`/auth/signup?callbackUrl=${encodeURIComponent(back)}`} className="btn btn-primary">{tr('Create free account')}</Link>
          <Link href={`/auth/signin?callbackUrl=${encodeURIComponent(back)}`} className="btn btn-ghost">{tr('Sign in')}</Link>
        </div>
        <p style={{ fontSize: 12, color: 'var(--muted2)', marginTop: 10 }}>{tr('Free for pilgrims. No payment needed.')}</p>
      </section>
    </div>
  )
}
