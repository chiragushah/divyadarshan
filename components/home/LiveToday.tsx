'use client'
import { useEffect, useState } from 'react'

interface Today { city: string; date: string; month: string; paksha: string; tithi: string; nakshatra: string; sunrise: string; sunset: string; abhijit: string | null; rahu: string; best: string | null; flags: string[] }

export function useToday(city = 'Mumbai') {
  const [t, setT] = useState<Today | null>(null)
  useEffect(() => {
    let off = false
    fetch(`/api/panchang/today?city=${encodeURIComponent(city)}`).then(r => (r.ok ? r.json() : null)).then(j => { if (!off && j && !j.error) setT(j) }).catch(() => {})
    return () => { off = true }
  }, [city])
  return t
}

const Cell = ({ label, value, tone }: { label: string; value: string; tone?: string }) => (
  <div style={{ minWidth: 0 }}>
    <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '.08em', textTransform: 'uppercase', color: tone || '#A89B8C', marginBottom: 3 }}>{label}</div>
    <div style={{ fontSize: 14.5, fontWeight: 600, color: '#3D2B1F', lineHeight: 1.35 }}>{value}</div>
  </div>
)

/** Compact live card used on the splash and the home page. Renders nothing until data arrives (no layout jump on failure). */
export default function LiveToday({ variant = 'home' }: { variant?: 'splash' | 'home' }) {
  const t = useToday()
  if (!t) return null
  const compact = variant === 'splash'
  return (
    <div style={{ width: '100%', maxWidth: compact ? 560 : 920, margin: '0 auto', textAlign: 'left', background: 'linear-gradient(180deg,#FFFBF5,#FFF3E6)', border: '1.5px solid #FFD4B8', borderRadius: 20, padding: compact ? '16px 20px' : '24px 28px', boxShadow: '0 10px 30px rgba(139,26,26,0.08)' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', justifyContent: 'space-between', gap: '4px 16px', marginBottom: 12 }}>
        <div>
          <div style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: compact ? 19 : 24, fontWeight: 700, color: '#8B1A1A' }}>{t.date}</div>
          <div style={{ fontSize: 13, color: '#C0570A', fontWeight: 600 }}>{t.month} · {t.paksha} paksha{t.flags.length ? ` · ${t.flags.join(' · ')}` : ''}</div>
        </div>
        <div style={{ fontSize: 12, color: '#A89B8C' }}>Today in {t.city}</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(150px,1fr))', gap: '12px 18px' }}>
        <Cell label="Tithi" value={t.tithi} />
        <Cell label="Nakshatra" value={t.nakshatra} />
        <Cell label={t.abhijit ? 'Abhijit Muhurat' : 'Sunrise'} value={t.abhijit ?? t.sunrise} tone="#166534" />
        <Cell label="Rahu Kaal (avoid)" value={t.rahu} tone="#8B1A1A" />
        {!compact && t.best && <Cell label="Best hour" value={t.best} tone="#166534" />}
        {!compact && <Cell label="Sunrise · Sunset" value={`${t.sunrise} · ${t.sunset}`} />}
      </div>
    </div>
  )
}
