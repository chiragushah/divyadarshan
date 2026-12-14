'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { MapPin, LocateFixed, Search, Loader2 } from 'lucide-react'
import { CITIES } from '@/lib/cityCoords'
import { INDIA_STATES, START_COUNTRIES } from '@/lib/places'
import { useT } from '@/lib/i18n/client'

export default function CircuitBuilderForm({ initialCity = '', initialRadius = 200 }:
  { initialCity?: string; initialRadius?: number }) {
  const t = useT()
  const router = useRouter()
  const [city, setCity] = useState(initialCity)
  const [radius, setRadius] = useState(initialRadius)
  const [locating, setLocating] = useState(false)
  const [error, setError] = useState('')
  const [state, setState] = useState('')
  const [country, setCountry] = useState('India')
  const [busy, setBusy] = useState(false)
  const [errs, setErrs] = useState<{ city?: string; state?: string }>({})

  function go(lat: number, lng: number, place: string) {
    router.push(`/circuits/builder?lat=${lat.toFixed(4)}&lng=${lng.toFixed(4)}&radius=${radius}&place=${encodeURIComponent(place)}`)
  }

  async function submitCity() {
    setError('')
    const e: { city?: string; state?: string } = {}
    if (city.trim().length < 2) e.city = t('Enter your town or village')
    if (country === 'India' && !state) e.state = t('Pick your state')
    setErrs(e)
    if (e.city || e.state) return
    setBusy(true)
    try {
      const r = await fetch(`/api/geocode?${new URLSearchParams({ place: city.trim(), state, country })}`)
      const j = await r.json()
      if (!r.ok) { setError(r.status === 404 ? t('We could not find that place. Check the spelling and state, or use your location.') : t('The place lookup is busy. Please try again.')); return }
      go(j.lat, j.lng, j.approx ? `${state || country} (${t('centre of state')})` : city.trim())
    } catch { setError(t('The place lookup is busy. Please try again.')) } finally { setBusy(false) }
  }

  function useLocation() {
    setError('')
    if (!('geolocation' in navigator)) { setError(t('Location is not available on this device.')); return }
    setLocating(true)
    navigator.geolocation.getCurrentPosition(
      pos => { setLocating(false); go(pos.coords.latitude, pos.coords.longitude, 'My location') },
      () => { setLocating(false); setError(t('Could not get your location — try typing a city instead.')) },
      { enableHighAccuracy: false, timeout: 8000 },
    )
  }

  return (
    <div className="card" style={{ padding: 18 }}>
      <label style={{ fontSize: 13, fontWeight: 700, color: 'var(--ink)', display: 'block', marginBottom: 8 }}>{t('Where are you starting from?')}</label>
      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flex: 1, minWidth: 220, border: '1.5px solid var(--border)', borderRadius: 10, padding: '0 12px', background: 'white' }}>
          <MapPin size={16} style={{ color: 'var(--muted2)', flexShrink: 0 }} />
          <input
            list="dd-cities" value={city}
            onChange={e => { setCity(e.target.value); setErrs(x => ({ ...x, city: undefined })) }}
            onKeyDown={e => { if (e.key === 'Enter') submitCity() }}
            placeholder={t('Town, city or village — Pune, Pandharpur, Salasar…')}
            style={{ border: 'none', outline: 'none', flex: 1, padding: '11px 0', fontSize: 14, background: 'transparent' }} />
          <datalist id="dd-cities">
            {CITIES.map(c => <option key={c.name} value={c.name} />)}
          </datalist>
        </div>
        <button onClick={useLocation} disabled={locating}
          style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '11px 14px', borderRadius: 10, fontSize: 13, fontWeight: 600, border: '1.5px solid var(--border)', background: 'white', color: 'var(--ink)', cursor: 'pointer', whiteSpace: 'nowrap' }}>
          {locating ? <Loader2 size={15} className="animate-spin" /> : <LocateFixed size={15} />} {t('Use my location')}
        </button>
      </div>

      {errs.city && <p role="alert" style={{ color: '#B91C1C', fontSize: 12.5, marginTop: 6 }}>{errs.city}</p>}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 10, marginTop: 12 }}>
        <div>
          <label style={{ fontSize: 13, fontWeight: 700, color: 'var(--ink)', display: 'block', marginBottom: 6 }}>{country === 'India' ? t('State') : t('State or region (optional)')}</label>
          {country === 'India'
            ? <select value={state} onChange={e => { setState(e.target.value); setErrs(x => ({ ...x, state: undefined })) }} style={{ width: '100%', border: `1.5px solid ${errs.state ? '#B91C1C' : 'var(--border)'}`, borderRadius: 10, padding: '11px 10px', fontSize: 14, background: 'white' }}>
                <option value="">{t('Select your state…')}</option>
                {INDIA_STATES.map(s => <option key={s} value={s}>{t(s)}</option>)}
              </select>
            : <input value={state} onChange={e => setState(e.target.value.slice(0, 60))} style={{ width: '100%', border: '1.5px solid var(--border)', borderRadius: 10, padding: '11px 10px', fontSize: 14 }} />}
          {errs.state && <p role="alert" style={{ color: '#B91C1C', fontSize: 12.5, marginTop: 4 }}>{errs.state}</p>}
        </div>
        <div>
          <label style={{ fontSize: 13, fontWeight: 700, color: 'var(--ink)', display: 'block', marginBottom: 6 }}>{t('Country')}</label>
          <select value={country} onChange={e => { setCountry(e.target.value); if (e.target.value !== 'India') setState('') }} style={{ width: '100%', border: '1.5px solid var(--border)', borderRadius: 10, padding: '11px 10px', fontSize: 14, background: 'white' }}>
            {START_COUNTRIES.map(c => <option key={c} value={c}>{t(c)}</option>)}
          </select>
        </div>
      </div>

      <div style={{ marginTop: 16 }}>
        <label style={{ fontSize: 13, fontWeight: 700, color: 'var(--ink)', display: 'block', marginBottom: 8 }}>{t('How far will you travel?')}</label>
        <div style={{ display: 'flex', gap: 8 }}>
          {[100, 200, 300].map(r => (
            <button key={r} onClick={() => setRadius(r)}
              style={{
                flex: 1, padding: '10px 0', borderRadius: 10, fontSize: 14, fontWeight: 700, cursor: 'pointer',
                border: `1.5px solid ${radius === r ? 'var(--crimson)' : 'var(--border)'}`,
                background: radius === r ? 'var(--crimson)' : 'white',
                color: radius === r ? 'white' : 'var(--ink2)',
              }}>
              {t('{n} km', { n: r })}
            </button>
          ))}
        </div>
      </div>

      <button onClick={submitCity} disabled={busy}
        style={{ marginTop: 16, width: '100%', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8, padding: '12px 0', borderRadius: 10, fontSize: 15, fontWeight: 700, border: 'none', background: 'var(--crimson)', color: 'white', cursor: 'pointer' }}>
        {busy ? <Loader2 size={16} className="animate-spin" /> : <Search size={16} />} {t('Build my circuit')}
      </button>

      {error && <p style={{ fontSize: 13, color: '#B42318', marginTop: 10, marginBottom: 0 }}>{error}</p>}
    </div>
  )
}
