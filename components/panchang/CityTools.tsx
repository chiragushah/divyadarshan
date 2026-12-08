'use client'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { LocateFixed, Loader2 } from 'lucide-react'
import { CITIES } from '@/lib/cityCoords'
import { useT } from '@/lib/i18n/client'

const COOKIE = 'dd_city'
export function readCityCookie(): string | undefined {
  if (typeof document === 'undefined') return undefined
  const m = document.cookie.match(/(?:^|;\s*)dd_city=([^;]+)/)
  return m ? decodeURIComponent(m[1]) : undefined
}
function nearest(lat: number, lng: number) {
  const r = Math.PI / 180
  let best = CITIES[0], bd = Infinity
  for (const c of CITIES) {
    const x = (c.lng - lng) * Math.cos(((c.lat + lat) / 2) * r), y = c.lat - lat
    const dd = x * x + y * y
    if (dd < bd) { bd = dd; best = c }
  }
  return best.name
}

/** Remembers the city shown, so the next visit (and the home page) opens on it. */
export function RememberCity({ city }: { city: string }) {
  useEffect(() => { try { document.cookie = `${COOKIE}=${encodeURIComponent(city)}; path=/; max-age=31536000; samesite=lax` } catch {} }, [city])
  return null
}

/** Finds the listed city closest to the reader and opens the panchang for it. */
export function UseMyLocation({ base, date }: { base: string; date?: string }) {
  const t = useT()
  const router = useRouter()
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState('')
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
      <button type="button" className="btn btn-ghost" disabled={busy} style={{ padding: '6px 12px', fontSize: 13.5, display: 'inline-flex', gap: 6, alignItems: 'center' }}
        onClick={() => {
          if (!('geolocation' in navigator)) { setErr(t('Location is off. Choose your city from the list.')); return }
          setBusy(true); setErr('')
          navigator.geolocation.getCurrentPosition(
            pos => { const c = nearest(pos.coords.latitude, pos.coords.longitude); router.push(`${base}?${date ? `date=${date}&` : ''}city=${encodeURIComponent(c)}`); setBusy(false) },
            () => { setBusy(false); setErr(t('Location is off. Choose your city from the list.')) },
            { timeout: 10000, maximumAge: 600000 })
        }}>
        {busy ? <Loader2 size={15} className="animate-spin" /> : <LocateFixed size={15} />} {t('Use my location')}
      </button>
      {err && <span role="alert" style={{ fontSize: 13, color: '#C62828' }}>{err}</span>}
    </span>
  )
}
