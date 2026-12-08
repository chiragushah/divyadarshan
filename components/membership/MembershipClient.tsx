'use client'
import { useEffect, useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import { Check, Crown, Gift, Loader2, Lock, Minus } from 'lucide-react'
import { useT, useLang } from '@/lib/i18n/client'
import { fmtDate } from '@/lib/i18n'
import { Field, Section, inputStyle, C } from '@/components/shop/ui'
import { PHONE_RE, STATES } from '@/lib/shop/config'
import { PERKS, MEMBERSHIP_PRICE_PAISE, MEMBERSHIP_MIN_POINTS, maxMembershipPoints } from '@/lib/membership'
import { refreshMembership, type MembershipStatus } from '@/components/membership/useMembership'

declare global { interface Window { Razorpay?: any } }
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const rs = (paise: number) => '₹' + Math.round(paise / 100).toLocaleString('en-IN')
function loadRazorpay(): Promise<boolean> {
  return new Promise(res => {
    if (window.Razorpay) return res(true)
    const s = document.createElement('script'); s.src = 'https://checkout.razorpay.com/v1/checkout.js'
    s.onload = () => res(true); s.onerror = () => res(false); document.body.appendChild(s)
  })
}

export default function MembershipClient() {
  const t = useT()
  const lang = useLang()
  const [st, setSt] = useState<MembershipStatus | null>(null)
  const [f, setF] = useState({ gift: false, gift_email: '', gift_message: '', name: '', phone: '', city: '', state: '', agree: false })
  const [pts, setPts] = useState(0)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [serverError, setServerError] = useState('')
  const [busy, setBusy] = useState(false)
  const [done, setDone] = useState<{ gift: boolean; email: string; demo: boolean } | null>(null)
  const formRef = useRef<HTMLFormElement>(null)
  const set = (k: keyof typeof f, v: any) => setF(x => ({ ...x, [k]: v }))

  const load = () => fetch('/api/membership').then(r => r.json()).then(setSt).catch(() => setSt(null))
  useEffect(() => { load() }, [])
  const maxPts = useMemo(() => maxMembershipPoints(st?.balance || 0), [st])
  const total = MEMBERSHIP_PRICE_PAISE - pts * 10

  function validate() {
    const e: Record<string, string> = {}
    if (f.gift && !EMAIL_RE.test(f.gift_email.trim())) e.gift_email = t('Enter the email address of the person you are gifting to.')
    if (f.gift_message.length > 200) e.gift_message = t('Keep the gift message under 200 characters.')
    if (f.name.trim().length < 2) e.name = t('Enter your full name.')
    if (!PHONE_RE.test(f.phone.trim())) e.phone = t('Enter a 10-digit Indian mobile number.')
    if (f.city.trim().length < 2) e.city = t('Enter your city or town.')
    if (!f.state) e.state = t('Choose your state.')
    if (pts && pts < MEMBERSHIP_MIN_POINTS) e.points = t('Use at least {n} points, or none.', { n: MEMBERSHIP_MIN_POINTS })
    if (!f.agree) e.agree = t('Please confirm to continue.')
    return e
  }

  async function pay(ev: React.FormEvent) {
    ev.preventDefault(); setServerError('')
    const e = validate(); setErrors(e)
    if (Object.keys(e).length) { setTimeout(() => formRef.current?.querySelector('[role=alert]')?.closest('label')?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 50); return }
    setBusy(true)
    const r = await fetch('/api/membership', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...f, use_points: pts }) })
    const j = await r.json().catch(() => ({}))
    if (!r.ok) { setBusy(false); setServerError(j.error || t('Something went wrong. Please try again.')); if (j.errors) setErrors(j.errors); return }
    const verify = async (body: any) => {
      const v = await fetch('/api/membership/verify', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ order_id: j.order_id, ...body }) })
      const vj = await v.json().catch(() => ({}))
      setBusy(false)
      if (!v.ok) { setServerError(vj.error || t('We could not confirm the payment.')); return }
      refreshMembership(); setDone({ gift: !!vj.gift, email: vj.member_email, demo: !!vj.demo }); load(); window.scrollTo({ top: 0, behavior: 'smooth' })
    }
    if (j.mode === 'demo') return verify({})
    if (!(await loadRazorpay())) { setBusy(false); setServerError(t('The payment window could not load. Check your connection and try again.')); return }
    const rz = new window.Razorpay({
      key: j.razorpay.key, order_id: j.razorpay.order_id, amount: j.razorpay.amount, currency: 'INR', name: 'DivyaDarshanam', description: t('Membership, 1 year'),
      prefill: { name: j.razorpay.name, email: j.razorpay.email, contact: j.razorpay.phone }, theme: { color: C.crimson },
      handler: (resp: any) => verify(resp),
      modal: { ondismiss: () => setBusy(false) },
    })
    rz.on('payment.failed', () => { setBusy(false); setServerError(t('The payment did not go through. You can try again; no money was taken.')) })
    rz.open()
  }

  const until = st?.expires_at ? fmtDate(new Date(st.expires_at), lang, { day: 'numeric', month: 'long', year: 'numeric' }) : ''
  return (
    <div style={{ maxWidth: 980, margin: '0 auto', padding: '32px 16px 72px' }}>
      <p style={{ fontSize: 13, fontWeight: 700, color: C.saffron }}>{t('Membership')}</p>
      <h1 className="font-serif" style={{ fontSize: 'clamp(30px, 5vw, 42px)', fontWeight: 600, lineHeight: 1.15, margin: '4px 0 8px' }}>{t('Plan every yatra without limits')}</h1>
      <p style={{ fontSize: 16, color: C.muted, maxWidth: 640, lineHeight: 1.6 }}>{t('Signing up stays free. Members pay ₹499 a year for the extras below, and help keep the temple guide free for every pilgrim.')}</p>

      {done && (
        <div className="card card-p" style={{ marginTop: 20, border: '1.5px solid #8FD19E', background: '#F1FBF3' }}>
          <h2 className="font-serif" style={{ fontSize: 24, fontWeight: 600, display: 'flex', gap: 8, alignItems: 'center' }}><Check color="#166534" /> {done.gift ? t('Your gift is on its way') : t('Welcome, member')}</h2>
          <p style={{ fontSize: 15, marginTop: 6 }}>{done.gift ? t('{email} has a year of membership. We have emailed them; they can use it by signing in with that address.', { email: done.email }) : t('Your membership is active. Everything below is now open to you.')}</p>
          {done.demo && <p style={{ fontSize: 13, color: C.muted2, marginTop: 6 }}>{t('Test mode: no money was charged.')}</p>}
        </div>
      )}

      {st?.active && !done && (
        <div className="card card-p" style={{ marginTop: 20, display: 'flex', gap: 14, alignItems: 'center', flexWrap: 'wrap', border: '1.5px solid #F2C46B', background: '#FFFBF0' }}>
          <Crown size={28} color="#B7791F" />
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 700, fontSize: 17 }}>{t('You are a member')}</div>
            <div style={{ fontSize: 14, color: C.muted }}>{t('Active until {date}. Renewing adds another year from that date.', { date: until })}</div>
          </div>
        </div>
      )}

      {/* What you get */}
      <div className="card" style={{ marginTop: 22, padding: 0, overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14.5 }}>
          <thead><tr style={{ background: C.bg2 }}>
            <th style={{ textAlign: 'left', padding: '12px 16px', width: '50%' }}>{t('Free account')}</th>
            <th style={{ textAlign: 'left', padding: '12px 16px', color: C.crimson }}><Crown size={15} style={{ display: 'inline', verticalAlign: '-2px' }} /> {t('Member, ₹499 a year')}</th>
          </tr></thead>
          <tbody>
            {PERKS.map(p => (
              <tr key={p.key} style={{ borderTop: `1px solid ${C.border}` }}>
                <td style={{ padding: '11px 16px', color: p.free === '—' ? C.muted2 : 'inherit' }}>{p.free === '—' ? <Minus size={15} /> : t(p.free)}</td>
                <td style={{ padding: '11px 16px', fontWeight: 600 }}><Check size={15} color="#166534" style={{ display: 'inline', verticalAlign: '-2px', marginRight: 6 }} />{t(p.member)}</td>
              </tr>
            ))}
            <tr style={{ borderTop: `1px solid ${C.border}` }}>
              <td style={{ padding: '11px 16px' }}>{t('Temple guide, festivals, panchang, prasad recipes, Sankalp, Kuldevi and karma points')}</td>
              <td style={{ padding: '11px 16px' }}>{t('All of these too')}</td>
            </tr>
          </tbody>
        </table>
      </div>
      {st && !st.gating && <p style={{ fontSize: 13, color: C.muted2, marginTop: 8 }}>{t('Until membership goes on sale, every signed-in pilgrim can use all of these.')}</p>}

      {/* Checkout */}
      {st?.signedIn === false ? (
        <p style={{ marginTop: 24 }}><Link href="/auth/signin?callbackUrl=/membership" className="btn btn-primary">{t('Sign in to become a member')}</Link></p>
      ) : st?.mode === 'off' ? (
        <div className="card card-p" style={{ marginTop: 24, display: 'flex', gap: 10, alignItems: 'center' }}><Lock size={18} color={C.muted} /> {t('Membership is not on sale yet. Please check back soon.')}</div>
      ) : st && (
        <form ref={formRef} onSubmit={pay} noValidate style={{ marginTop: 28, display: 'grid', gap: 16 }}>
          <h2 className="font-serif" style={{ fontSize: 26, fontWeight: 600 }}>{st.active ? t('Renew or gift a membership') : t('Become a member')}</h2>
          {st.mode === 'demo' && <p style={{ background: '#FFF6E0', color: '#8A5A00', padding: '9px 12px', borderRadius: 10, fontSize: 13.5 }}>{t('Payments are in test mode: you can complete this form, but no money is charged.')}</p>}

          <Section n={1} title={t('Who is it for?')} done={!f.gift || EMAIL_RE.test(f.gift_email)}>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 10 }}>
              {[false, true].map(g => (
                <button key={String(g)} type="button" onClick={() => set('gift', g)} aria-pressed={f.gift === g}
                  style={{ padding: '10px 14px', borderRadius: 10, border: `1.5px solid ${f.gift === g ? C.crimson : C.border}`, background: f.gift === g ? '#FFF5F5' : 'white', fontWeight: 600, display: 'inline-flex', gap: 8, alignItems: 'center', cursor: 'pointer' }}>
                  {g ? <><Gift size={16} /> {t('A gift for someone else')}</> : <><Crown size={16} /> {t('For me')}</>}
                </button>
              ))}
            </div>
            {f.gift && (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 12, alignItems: 'start' }}>
                <Field label={t('Their email address')} required error={errors.gift_email} hint={t('They use the membership by signing in with this address. Parents and grandparents too.')}>
                  <input type="email" value={f.gift_email} onChange={e => set('gift_email', e.target.value)} style={inputStyle(!!errors.gift_email)} />
                </Field>
                <Field label={t('Gift message')} error={errors.gift_message} hint={`${f.gift_message.length}/200`}>
                  <input value={f.gift_message} maxLength={200} onChange={e => set('gift_message', e.target.value)} style={inputStyle(!!errors.gift_message)} placeholder={t('For your next yatra, with love')} />
                </Field>
              </div>
            )}
          </Section>

          <Section n={2} title={t('Your details')} sub={t('For the receipt and if we need to reach you about your membership.')} done={f.name.trim().length >= 2 && PHONE_RE.test(f.phone)}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 12, alignItems: 'start' }}>
              <Field label={t('Full name')} required error={errors.name}><input value={f.name} onChange={e => set('name', e.target.value)} style={inputStyle(!!errors.name)} autoComplete="name" /></Field>
              <Field label={t('Mobile number')} required error={errors.phone} hint={t('10 digits, no +91')}><input inputMode="numeric" value={f.phone} onChange={e => set('phone', e.target.value.replace(/\D/g, '').slice(0, 10))} style={inputStyle(!!errors.phone)} autoComplete="tel-national" /></Field>
            </div>
          </Section>

          <Section n={3} title={t('Where you live')} sub={t('Helps us plan local yatras and temple partnerships.')} done={f.city.trim().length >= 2 && !!f.state}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 12, alignItems: 'start' }}>
              <Field label={t('City or town')} required error={errors.city}><input value={f.city} onChange={e => set('city', e.target.value)} style={inputStyle(!!errors.city)} autoComplete="address-level2" /></Field>
              <Field label={t('State')} required error={errors.state}>
                <select value={f.state} onChange={e => set('state', e.target.value)} style={inputStyle(!!errors.state)}><option value="">{t('Choose…')}</option>{STATES.map(s => <option key={s} value={s}>{t(s)}</option>)}</select>
              </Field>
            </div>
          </Section>

          <Section n={4} title={t('Use your karma points')} sub={t('100 points = ₹10, for up to 20% of the price.')} done>
            {maxPts ? (
              <Field label={t('Points to use')} error={errors.points} hint={t('You have {n} points. You can use up to {max} here.', { n: st.balance, max: maxPts })}>
                <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                  <input type="range" min={0} max={maxPts} step={10} value={pts} onChange={e => setPts(Number(e.target.value))} style={{ flex: 1 }} aria-label={t('Points to use')} />
                  <strong style={{ minWidth: 110 }}>{t('{n} points', { n: pts })} (−{rs(pts * 10)})</strong>
                </div>
              </Field>
            ) : <p style={{ fontSize: 14, color: C.muted }}>{t('You have {n} points. You can use them once you have {min} or more.', { n: st.balance, min: MEMBERSHIP_MIN_POINTS })}</p>}
          </Section>

          <Section n={5} title={t('Review and pay')} done={f.agree}>
            <div style={{ display: 'grid', gap: 6, fontSize: 15, maxWidth: 420 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>{t('Membership, 1 year')}</span><span>{rs(MEMBERSHIP_PRICE_PAISE)}</span></div>
              {pts > 0 && <div style={{ display: 'flex', justifyContent: 'space-between', color: '#8A5A00' }}><span>{t('{n} points used', { n: pts })}</span><span>−{rs(pts * 10)}</span></div>}
              <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: 17, borderTop: `1px solid ${C.border}`, paddingTop: 6 }}><span>{t('To pay')}</span><span>{rs(total)}</span></div>
            </div>
            <label style={{ display: 'flex', gap: 8, alignItems: 'flex-start', fontSize: 14, marginTop: 12 }}>
              <input type="checkbox" checked={f.agree} onChange={e => set('agree', e.target.checked)} style={{ marginTop: 3 }} />
              <span>{t('I understand this is a one-year membership that does not renew by itself; we will remind you before it ends. I agree to the')} <Link href="/terms" style={{ color: C.crimson }}>{t('Terms of Use')}</Link>.</span>
            </label>
            {errors.agree && <p role="alert" style={{ color: '#C62828', fontSize: 13, marginTop: 4 }}>{errors.agree}</p>}
            {serverError && <p role="alert" style={{ color: '#C62828', fontSize: 14, marginTop: 8 }}>{serverError}</p>}
            <button type="submit" disabled={busy} className="btn btn-primary" style={{ marginTop: 12, minWidth: 220, display: 'inline-flex', gap: 8, alignItems: 'center', justifyContent: 'center' }}>
              {busy ? <Loader2 size={17} className="animate-spin" /> : <Crown size={17} />} {st.mode === 'demo' ? t('Join (test mode)') : t('Pay {p}', { p: rs(total) })}
            </button>
          </Section>
        </form>
      )}
      <p style={{ marginTop: 26, fontSize: 14 }}><Link href="/invite" style={{ color: C.crimson, fontWeight: 600 }}>{t('Invite friends and earn points')}</Link> · <Link href="/challenges" style={{ color: C.crimson, fontWeight: 600 }}>{t('Festival challenges')}</Link></p>
    </div>
  )
}
