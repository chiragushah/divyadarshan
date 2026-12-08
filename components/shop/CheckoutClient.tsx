'use client'
import { useEffect, useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import { Minus, Plus, Trash2, Sparkles, Lock, CheckCircle2, Loader2, ShoppingBasket } from 'lucide-react'
import { useSession } from 'next-auth/react'
import { useT } from '@/lib/i18n/client'
import { rupees, maxRedeemablePoints, pointsValuePaise, SHIPPING_PAISE, FREE_SHIPPING_FROM_PAISE, MIN_REDEEM_POINTS, MAX_REDEEM_PCT, PHONE_RE, PINCODE_RE, STATES, EARN_PER_RUPEES } from '@/lib/shop/config'
import { useCart, setQty, removeLine, clearCart } from './cart'
import { C, Field, Section, inputStyle } from './ui'

declare global { interface Window { Razorpay?: any } }
const ADDR_KEY = 'dd_ship_to_v1'
type Ship = { name: string; phone: string; line1: string; line2: string; landmark: string; city: string; state: string; pincode: string }
const EMPTY: Ship = { name: '', phone: '', line1: '', line2: '', landmark: '', city: '', state: '', pincode: '' }

function loadRazorpay(): Promise<boolean> {
  return new Promise(res => {
    if (window.Razorpay) return res(true)
    const s = document.createElement('script'); s.src = 'https://checkout.razorpay.com/v1/checkout.js'
    s.onload = () => res(true); s.onerror = () => res(false); document.body.appendChild(s)
  })
}

export default function CheckoutClient() {
  const t = useT()
  const { data: session } = useSession()
  const lines = useCart()
  const [ship, setShip] = useState<Ship>(EMPTY)
  const [gift, setGift] = useState({ is_gift: false, message: '' })
  const [note, setNote] = useState('')
  const [usePoints, setUsePoints] = useState(0)
  const [agree, setAgree] = useState(false)
  const [info, setInfo] = useState<{ balance: number; mode: 'razorpay' | 'demo' | 'off' } | null>(null)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [busy, setBusy] = useState(false)
  const [done, setDone] = useState<{ earned: number; demo: boolean } | null>(null)
  const [serverError, setServerError] = useState('')
  const formRef = useRef<HTMLFormElement>(null)

  useEffect(() => {
    try { const s = JSON.parse(localStorage.getItem(ADDR_KEY) || 'null'); if (s) setShip({ ...EMPTY, ...s }) } catch {}
    fetch('/api/shop/checkout').then(r => r.json()).then(j => { if (!j.error) setInfo(j) }).catch(() => {})
  }, [])
  useEffect(() => { if (session?.user?.name && !ship.name) setShip(s => ({ ...s, name: session.user!.name || '' })) }, [session]) // eslint-disable-line

  // Totals, worked out the same way as on the server
  const groups = useMemo(() => {
    const m = new Map<string, typeof lines>()
    for (const l of lines) m.set(l.vendor_name, [...(m.get(l.vendor_name) || []), l])
    return Array.from(m.entries()).map(([seller, ls]) => { const items = ls.reduce((s, l) => s + l.price_paise * l.qty, 0); return { seller, lines: ls, items, shipping: items >= FREE_SHIPPING_FROM_PAISE ? 0 : SHIPPING_PAISE } })
  }, [lines])
  const itemsPaise = groups.reduce((s, g) => s + g.items, 0)
  const shippingPaise = groups.reduce((s, g) => s + g.shipping, 0)
  const eligible = lines.filter(l => l.karma_eligible).reduce((s, l) => s + l.price_paise * l.qty, 0)
  const maxPts = info ? maxRedeemablePoints(eligible, info.balance) : 0
  const pts = usePoints >= MIN_REDEEM_POINTS ? Math.min(usePoints, maxPts) : 0
  const discount = pointsValuePaise(pts)
  const total = itemsPaise + shippingPaise - discount
  const earn = Math.floor((total - shippingPaise) / 100 / EARN_PER_RUPEES)
  useEffect(() => { if (usePoints > maxPts) setUsePoints(maxPts >= MIN_REDEEM_POINTS ? maxPts : 0) }, [maxPts]) // eslint-disable-line

  const set = (k: keyof Ship) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => { setShip(s => ({ ...s, [k]: e.target.value })); setErrors(er => ({ ...er, [k]: '' })) }

  function validate() {
    const e: Record<string, string> = {}
    if (ship.name.trim().length < 2) e.name = t('Enter the full name of the person receiving the parcel.')
    if (!PHONE_RE.test(ship.phone.replace(/\D/g, '').replace(/^91(?=\d{10}$)/, ''))) e.phone = t('Enter a 10-digit Indian mobile number.')
    if (ship.line1.trim().length < 5) e.line1 = t('Enter the house number and street.')
    if (ship.city.trim().length < 2) e.city = t('Enter the city or town.')
    if (!ship.state) e.state = t('Choose the state.')
    if (!PINCODE_RE.test(ship.pincode.trim())) e.pincode = t('Enter a valid 6-digit PIN code.')
    if (gift.is_gift && gift.message.length > 200) e.gift = t('Keep the gift message under 200 characters.')
    if (usePoints && usePoints < MIN_REDEEM_POINTS) e.points = t('Use at least {n} points, or none.', { n: MIN_REDEEM_POINTS })
    if (!agree) e.agree = t('Please confirm to continue.')
    return e
  }

  async function pay(ev: React.FormEvent) {
    ev.preventDefault(); setServerError('')
    const e = validate(); setErrors(e)
    if (Object.keys(e).length) { setTimeout(() => formRef.current?.querySelector('[role=alert]')?.closest('label')?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 50); return }
    setBusy(true)
    try { localStorage.setItem(ADDR_KEY, JSON.stringify(ship)) } catch {}
    const r = await fetch('/api/shop/checkout', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ items: lines.map(l => ({ slug: l.slug, qty: l.qty })), ship_to: ship, gift, delivery_note: note, use_points: pts }) })
    const j = await r.json().catch(() => ({}))
    if (!r.ok) { setBusy(false); setServerError(j.error || t('Something went wrong. Please try again.')); if (j.errors) setErrors(j.errors); return }
    const verify = async (body: any) => {
      const v = await fetch('/api/shop/checkout/verify', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ checkout_id: j.checkout_id, ...body }) })
      const vj = await v.json().catch(() => ({}))
      setBusy(false)
      if (!v.ok) { setServerError(vj.error || t('We could not confirm the payment.')); return }
      clearCart(); setDone({ earned: vj.earned || 0, demo: !!vj.demo }); window.scrollTo({ top: 0, behavior: 'smooth' })
    }
    if (j.mode === 'demo') return verify({})
    if (!(await loadRazorpay())) { setBusy(false); setServerError(t('The payment window could not load. Check your connection and try again.')); return }
    const rz = new window.Razorpay({
      key: j.razorpay.key, order_id: j.razorpay.order_id, amount: j.razorpay.amount, currency: 'INR', name: 'DivyaDarshanam', description: t('Pooja Store order'),
      prefill: { name: ship.name, email: j.razorpay.email, contact: ship.phone }, theme: { color: C.crimson },
      handler: (resp: any) => verify(resp),
      modal: { ondismiss: () => { setBusy(false); fetch('/api/shop/checkout/cancel', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ checkout_id: j.checkout_id }) }) } },
    })
    rz.on('payment.failed', () => setServerError(t('The payment did not go through. You can try again; no money was taken.')))
    rz.open()
  }

  if (done) return (
    <div className="max-w-2xl mx-auto px-6 py-12" style={{ textAlign: 'center' }}>
      <CheckCircle2 size={48} color={C.green} />
      <h1 className="font-serif" style={{ fontSize: 30, fontWeight: 600, marginTop: 10 }}>{t('Order placed')}</h1>
      <p style={{ fontSize: 15, color: C.muted, marginTop: 8 }}>{t('Thank you. The seller will pack your order and you can follow it under My orders.')}</p>
      {done.earned > 0 && <p style={{ marginTop: 10, color: '#8A5A00', fontWeight: 700 }}>{t('You earned {n} karma points.', { n: done.earned })}</p>}
      {done.demo && <p style={{ marginTop: 10, fontSize: 13, color: C.muted2 }}>{t('Test mode: no money was charged.')}</p>}
      <div style={{ display: 'flex', gap: 10, justifyContent: 'center', marginTop: 18 }}>
        <Link href="/shop/orders" className="btn btn-primary">{t('My orders')}</Link>
        <Link href="/shop" className="btn btn-ghost">{t('Keep shopping')}</Link>
      </div>
    </div>
  )

  if (!lines.length) return (
    <div className="max-w-2xl mx-auto px-6 py-12" style={{ textAlign: 'center' }}>
      <ShoppingBasket size={40} color={C.saffron} />
      <h1 className="font-serif" style={{ fontSize: 28, fontWeight: 600, marginTop: 10 }}>{t('Your basket is empty')}</h1>
      <Link href="/shop" className="btn btn-primary" style={{ marginTop: 16, display: 'inline-block' }}>{t('Go to the Pooja Store')}</Link>
    </div>
  )

  const stepBtn = { width: 30, height: 30, borderRadius: 7, border: '1px solid #00000022', background: 'white', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }
  return (
    <form ref={formRef} onSubmit={pay} noValidate className="max-w-5xl mx-auto px-6 py-8" style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: 0 }}>
      <h1 className="font-serif" style={{ fontSize: 30, fontWeight: 600, marginBottom: 6 }}>{t('Basket and checkout')}</h1>
      {info?.mode === 'off' && <p role="status" style={{ background: '#FDECEA', color: '#8B1A1A', padding: '9px 12px', borderRadius: 10, fontSize: 13.5, marginBottom: 14 }}>{t('Online payment is not switched on yet. Please check back soon.')}</p>}
      {info?.mode === 'demo' && <p style={{ background: '#FFF6E0', color: '#8A5A00', padding: '9px 12px', borderRadius: 10, fontSize: 13.5, marginBottom: 14 }}>{t('Payments are in test mode: you can place orders, but no money is charged.')}</p>}

      <Section n={1} title={t('Your basket')} sub={t('Each seller packs and ships their own items.')} done={lines.length > 0}>
        <div style={{ gridColumn: '1 / -1', display: 'grid', gap: 14 }}>
          {groups.map(g => (
            <div key={g.seller} style={{ border: `1px solid ${C.border}`, borderRadius: 12, padding: 12 }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: C.muted, marginBottom: 8 }}>{t('From {seller}', { seller: g.seller })} · {g.shipping ? t('Delivery {p}', { p: rupees(g.shipping) }) : t('Free delivery')}</div>
              {g.lines.map(l => (
                <div key={l.slug} style={{ display: 'grid', gridTemplateColumns: '56px 1fr auto', gap: 12, alignItems: 'center', padding: '8px 0', borderTop: `1px solid ${C.bg2}` }}>
                  <div style={{ width: 56, height: 56, borderRadius: 8, background: `${C.bg2} center / cover`, backgroundImage: l.image ? `url("${l.image}")` : undefined }} />
                  <div>
                    <Link href={`/shop/${l.slug}`} style={{ fontWeight: 600, color: C.ink, textDecoration: 'none' }}>{l.title}</Link>
                    <div style={{ fontSize: 13, color: C.muted }}>{rupees(l.price_paise)}</div>
                    <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, marginTop: 4 }}>
                      <button type="button" style={stepBtn} onClick={() => setQty(l.slug, l.qty - 1)} aria-label={t('Fewer')}><Minus size={13} /></button>
                      <span style={{ minWidth: 18, textAlign: 'center', fontWeight: 700 }}>{l.qty}</span>
                      <button type="button" style={stepBtn} onClick={() => setQty(l.slug, l.qty + 1)} aria-label={t('More')}><Plus size={13} /></button>
                      <button type="button" onClick={() => removeLine(l.slug)} aria-label={t('Remove')} style={{ ...stepBtn, border: 'none', color: '#9B1C1C' }}><Trash2 size={15} /></button>
                    </div>
                  </div>
                  <strong>{rupees(l.price_paise * l.qty)}</strong>
                </div>
              ))}
              {g.shipping > 0 && <div style={{ fontSize: 12.5, color: C.green, marginTop: 4 }}>{t('Add {p} more from this seller for free delivery.', { p: rupees(FREE_SHIPPING_FROM_PAISE - g.items) })}</div>}
            </div>
          ))}
        </div>
      </Section>

      <Section n={2} title={t('Who receives the parcel')} done={!!ship.name && PHONE_RE.test(ship.phone)}>
        <Field label={t('Full name')} required error={errors.name}><input style={inputStyle(!!errors.name)} value={ship.name} onChange={set('name')} autoComplete="name" /></Field>
        <Field label={t('Mobile number')} required error={errors.phone} hint={t('The courier will call this number.')}><input style={inputStyle(!!errors.phone)} value={ship.phone} onChange={set('phone')} inputMode="tel" autoComplete="tel-national" maxLength={14} placeholder="98XXXXXXXX" /></Field>
        <Field label={t('Email')} hint={t('Order updates go here.')}><input style={{ ...inputStyle(), background: C.bg2 }} value={session?.user?.email || ''} readOnly /></Field>
      </Section>

      <Section n={3} title={t('Delivery address')} done={PINCODE_RE.test(ship.pincode) && !!ship.state && ship.line1.length >= 5}>
        <Field label={t('House / flat, building, street')} required error={errors.line1} wide><input style={inputStyle(!!errors.line1)} value={ship.line1} onChange={set('line1')} autoComplete="address-line1" /></Field>
        <Field label={t('Area, locality')} wide><input style={inputStyle()} value={ship.line2} onChange={set('line2')} autoComplete="address-line2" /></Field>
        <Field label={t('Landmark')} hint={t('Optional, helps the courier.')}><input style={inputStyle()} value={ship.landmark} onChange={set('landmark')} /></Field>
        <Field label={t('City or town')} required error={errors.city}><input style={inputStyle(!!errors.city)} value={ship.city} onChange={set('city')} autoComplete="address-level2" /></Field>
        <Field label={t('State')} required error={errors.state}>
          <select style={inputStyle(!!errors.state)} value={ship.state} onChange={set('state')} autoComplete="address-level1"><option value="">{t('Choose…')}</option>{STATES.map(s => <option key={s} value={s}>{t(s)}</option>)}</select>
        </Field>
        <Field label={t('PIN code')} required error={errors.pincode}><input style={inputStyle(!!errors.pincode)} value={ship.pincode} onChange={set('pincode')} inputMode="numeric" maxLength={6} autoComplete="postal-code" /></Field>
      </Section>

      <Section n={4} title={t('Gift and delivery notes')} sub={t('Optional')}>
        <label style={{ display: 'flex', gap: 8, alignItems: 'center', fontSize: 14, gridColumn: '1 / -1' }}><input type="checkbox" checked={gift.is_gift} onChange={e => setGift(g => ({ ...g, is_gift: e.target.checked }))} /> {t('This is a gift (prices are not shown on the packing slip)')}</label>
        {gift.is_gift && <Field label={t('Gift message')} error={errors.gift} hint={t('{n}/200', { n: gift.message.length })} wide><textarea style={{ ...inputStyle(!!errors.gift), minHeight: 70 }} maxLength={200} value={gift.message} onChange={e => setGift(g => ({ ...g, message: e.target.value }))} /></Field>}
        <Field label={t('Note for the seller')} hint={t('For example: please deliver before Navratri, or call before coming.')} wide><textarea style={{ ...inputStyle(), minHeight: 60 }} maxLength={300} value={note} onChange={e => setNote(e.target.value)} /></Field>
      </Section>

      <Section n={5} title={t('Use your karma points')} sub={t('100 points = ₹10, for up to {p}% of the items.', { p: MAX_REDEEM_PCT })}>
        <div style={{ gridColumn: '1 / -1' }}>
          {!info ? <Loader2 size={18} style={{ animation: 'spin 1s linear infinite' }} /> : maxPts < MIN_REDEEM_POINTS ? (
            <p style={{ fontSize: 14, color: C.muted }}>{t('You have {n} points. You can use them once you have {min} or more.', { n: info.balance, min: MIN_REDEEM_POINTS })} <Link href="/karma" style={{ color: C.crimson, fontWeight: 600 }}>{t('Ways to earn')}</Link></p>
          ) : (
            <>
              <p style={{ fontSize: 14, marginBottom: 8 }}><Sparkles size={15} color={C.gold} style={{ verticalAlign: -2 }} /> {t('You have {n} points. You can use up to {max} on this order.', { n: info.balance, max: maxPts })}</p>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
                <input type="range" min={0} max={maxPts} step={10} value={pts} onChange={e => setUsePoints(Number(e.target.value))} aria-label={t('Points to use')} style={{ flex: 1, minWidth: 200, accentColor: C.crimson }} />
                <input type="number" min={0} max={maxPts} step={10} value={usePoints} onChange={e => { setUsePoints(Math.max(0, Math.min(maxPts, Number(e.target.value) || 0))); setErrors(er => ({ ...er, points: '' })) }} style={{ ...inputStyle(!!errors.points), width: 110 }} aria-label={t('Points to use')} />
                <button type="button" onClick={() => setUsePoints(maxPts)} style={{ fontSize: 13, color: C.crimson, background: 'none', border: 'none', cursor: 'pointer', fontWeight: 700 }}>{t('Use the most')}</button>
              </div>
              {errors.points && <p role="alert" style={{ color: '#C62828', fontSize: 12.5, marginTop: 4 }}>{errors.points}</p>}
              {pts > 0 && <p style={{ fontSize: 13.5, color: C.green, marginTop: 6, fontWeight: 600 }}>{t('{n} points take {p} off.', { n: pts, p: rupees(discount) })}</p>}
            </>
          )}
        </div>
      </Section>

      <Section n={6} title={t('Review and pay')}>
        <div style={{ gridColumn: '1 / -1', maxWidth: 420, display: 'grid', gap: 6, fontSize: 14.5 }}>
          <Row k={t('Items')} v={rupees(itemsPaise)} />
          <Row k={t('Delivery')} v={shippingPaise ? rupees(shippingPaise) : t('Free')} />
          {discount > 0 && <Row k={t('Karma points ({n})', { n: pts })} v={'− ' + rupees(discount)} green />}
          <div style={{ borderTop: `1px solid ${C.border}`, paddingTop: 6 }}><Row k={t('To pay')} v={rupees(total)} bold /></div>
          {earn > 0 && <p style={{ fontSize: 12.5, color: '#8A5A00' }}>{t('You will earn {n} karma points on this order.', { n: earn })}</p>}
          <label style={{ display: 'flex', gap: 8, alignItems: 'flex-start', fontSize: 13.5, marginTop: 8 }}>
            <input type="checkbox" checked={agree} onChange={e => { setAgree(e.target.checked); setErrors(er => ({ ...er, agree: '' })) }} style={{ marginTop: 3 }} />
            <span>{t('I understand these items are sold and shipped by independent sellers. If a seller cannot ship, my money and points are returned.')}</span>
          </label>
          {errors.agree && <span role="alert" style={{ color: '#C62828', fontSize: 12.5 }}>{errors.agree}</span>}
          {serverError && <p role="alert" style={{ background: '#FDECEC', color: '#9B1C1C', padding: '8px 11px', borderRadius: 8, fontSize: 13.5 }}>{serverError}</p>}
          <button type="submit" disabled={busy || info?.mode === 'off'} style={{ marginTop: 8, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8, padding: '13px 0', borderRadius: 10, border: 'none', background: C.crimson, color: 'white', fontWeight: 700, fontSize: 16, cursor: busy ? 'wait' : 'pointer', opacity: info?.mode === 'off' ? .5 : 1 }}>
            {busy ? <Loader2 size={18} style={{ animation: 'spin 1s linear infinite' }} /> : <Lock size={16} />} {info?.mode === 'demo' ? t('Place order (test mode)') : t('Pay {p}', { p: rupees(total) })}
          </button>
        </div>
      </Section>
    </form>
  )
}

function Row({ k, v, bold, green }: { k: string; v: string; bold?: boolean; green?: boolean }) {
  return <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: bold ? 800 : 400, fontSize: bold ? 17 : undefined, color: green ? '#166534' : undefined }}><span>{k}</span><span>{v}</span></div>
}
