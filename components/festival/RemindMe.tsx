'use client'
import { useEffect, useState } from 'react'
import { Bell, BellRing, X } from 'lucide-react'
import toast from 'react-hot-toast'
import { useT } from '@/lib/i18n/client'

const OPTIONS = [
  { d: 0, l: 'On the day' }, { d: 1, l: '1 day before' }, { d: 3, l: '3 days before' }, { d: 7, l: '1 week before' }, { d: 14, l: '2 weeks before' },
]

// Shared across every RemindMe on a page, so a list of festivals makes one request.
let cache: Promise<Record<string, number>> | null = null
function mine() {
  cache ??= fetch('/api/festival-reminders').then(r => r.json()).then(j => Object.fromEntries((j.reminders || []).map((r: any) => [r.slug, r.days]))).catch(() => ({}))
  return cache
}

export default function RemindMe({ slug, name, compact }: { slug: string; name: string; compact?: boolean }) {
  const t = useT()
  const when = (d: number) => {
    const o = OPTIONS.find(x => x.d === d)
    return o ? t(o.l).toLowerCase() : t('{n} days before', { n: d })
  }
  const [days, setDays] = useState<number | null>(null)
  const [open, setOpen] = useState(false)
  const [busy, setBusy] = useState(false)
  useEffect(() => { mine().then(m => setDays(slug in m ? m[slug] : null)) }, [slug])

  async function save(d: number | null) {
    setBusy(true)
    const r = await fetch('/api/festival-reminders', { method: d == null ? 'DELETE' : 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ slug, days: d }) })
    setBusy(false); setOpen(false)
    if (!r.ok) {
      const j = await r.json().catch(() => ({}))
      if (j.upgrade) toast.error(<span>{j.error} <a href="/membership" style={{ fontWeight: 700, color: '#8B1A1A' }}>{t('Become a member')}</a></span>, { duration: 7000 })
      else toast.error(j.error || t('Could not save the reminder'))
      return
    }
    setDays(d); cache = null
    toast.success(d == null ? t('Reminder for {name} removed', { name })
      : d === 0 ? t('We will email you on the day of {name}', { name })
        : t('We will email you {when} {name}', { when: when(d), name }))
  }

  const btn: React.CSSProperties = {
    display: 'inline-flex', alignItems: 'center', gap: 6, cursor: 'pointer', whiteSpace: 'nowrap',
    padding: compact ? '5px 11px' : '8px 14px', borderRadius: 8, fontSize: compact ? 12 : 13, fontWeight: 600,
    border: '1.5px solid var(--crimson)', background: days != null ? 'var(--crimson)' : 'white', color: days != null ? 'white' : 'var(--crimson)',
  }
  return (
    <span style={{ position: 'relative', display: 'inline-block' }}>
      <button style={btn} onClick={() => setOpen(o => !o)} disabled={busy} aria-expanded={open}>
        {days != null ? <><BellRing size={14} /> {t('Email {when}', { when: when(days) })}</> : <><Bell size={14} /> {t('Email me a reminder')}</>}
      </button>
      {open && (
        <span role="menu" style={{ position: 'absolute', zIndex: 30, top: '110%', right: 0, background: 'white', border: '1px solid var(--ivory3)', borderRadius: 10, boxShadow: '0 8px 24px rgba(0,0,0,.12)', padding: 6, minWidth: 180, display: 'flex', flexDirection: 'column' }}>
          {OPTIONS.map(o => (
            <button key={o.d} role="menuitem" onClick={() => save(o.d)} style={{ textAlign: 'left', padding: '8px 10px', border: 'none', borderRadius: 6, cursor: 'pointer', fontSize: 13, background: days === o.d ? 'var(--sandstone)' : 'transparent', color: 'var(--ink)', fontWeight: days === o.d ? 700 : 500 }}>{t(o.l)}</button>
          ))}
          {days != null && <button role="menuitem" onClick={() => save(null)} style={{ textAlign: 'left', padding: '8px 10px', border: 'none', borderTop: '1px solid var(--ivory3)', cursor: 'pointer', fontSize: 13, background: 'transparent', color: 'var(--muted)', display: 'flex', alignItems: 'center', gap: 6 }}><X size={13} /> {t('Remove reminder')}</button>}
        </span>
      )}
    </span>
  )
}
