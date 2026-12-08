'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Loader2, Store, Clock, XCircle, Plus, Pencil, Pause, Play, Trash2, Upload, ImageOff } from 'lucide-react'
import toast from 'react-hot-toast'
import { useT } from '@/lib/i18n/client'
import { CATEGORIES, STATES, rupees, PHONE_RE, PINCODE_RE, GSTIN_RE, MAX_REDEEM_PCT } from '@/lib/shop/config'
import { C, Field, Section, Pill, inputStyle, statusTone } from './ui'
import OrderBoard from './OrderBoard'
import SalesDashboard from './SalesDashboard'

type Fest = { slug: string; name: string }
const api = async (url: string, method: string, body?: unknown) => {
  const r = await fetch(url, { method, headers: { 'Content-Type': 'application/json' }, body: body ? JSON.stringify(body) : undefined })
  const j = await r.json().catch(() => ({}))
  return { ok: r.ok, ...j }
}

export default function VendorPortal({ festivals }: { festivals: Fest[] }) {
  const t = useT()
  const [vendor, setVendor] = useState<any | undefined>(undefined)
  const [tab, setTab] = useState<'dashboard' | 'products' | 'orders' | 'profile'>('dashboard')
  const [editing, setEditing] = useState(false)
  useEffect(() => { fetch('/api/shop/vendor').then(r => r.json()).then(j => setVendor(j.vendor ?? null)).catch(() => setVendor(null)) }, [])

  if (vendor === undefined) return <div style={{ padding: 40, textAlign: 'center' }}><Loader2 size={22} style={{ animation: 'spin 1s linear infinite' }} /></div>
  if (!vendor || editing) return <VendorForm initial={vendor} onSaved={v => { setVendor(v); setEditing(false); window.scrollTo({ top: 0 }) }} onCancel={vendor ? () => setEditing(false) : undefined} />

  const tabs = [['dashboard', t('Dashboard')], ['orders', t('Orders')], ['products', t('Products')], ['profile', t('Shop profile')]] as const
  return (
    <div className="max-w-6xl mx-auto px-6 py-8">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12, flexWrap: 'wrap', marginBottom: 14 }}>
        <div>
          <div style={{ fontSize: 13, color: C.muted2, fontWeight: 600 }}>{t('Seller portal')}</div>
          <h1 className="font-serif" style={{ fontSize: 30, fontWeight: 600, display: 'flex', gap: 10, alignItems: 'center' }}><Store size={24} color={C.saffron} /> {vendor.business_name}</h1>
        </div>
        <Pill tone={statusTone(vendor.status)}>{t({ pending: 'Waiting for approval', approved: 'Approved', rejected: 'Not approved', suspended: 'Suspended' }[vendor.status as string] || vendor.status)}</Pill>
      </div>
      {vendor.status === 'pending' && <p style={{ background: '#FFF6E0', color: '#8A5A00', padding: '10px 12px', borderRadius: 10, fontSize: 14, marginBottom: 14, display: 'flex', gap: 8 }}><Clock size={17} /> {t('We are checking your application, usually within 2 working days. You can add products now; they go live once you are approved.')}</p>}
      {vendor.status === 'rejected' && <p style={{ background: '#FDECEC', color: '#9B1C1C', padding: '10px 12px', borderRadius: 10, fontSize: 14, marginBottom: 14, display: 'flex', gap: 8 }}><XCircle size={17} /> {t('Your application was not approved: {why}. Update your details and it will be checked again.', { why: vendor.review_note || '—' })}</p>}
      {vendor.status === 'suspended' && <p style={{ background: '#FDECEC', color: '#9B1C1C', padding: '10px 12px', borderRadius: 10, fontSize: 14, marginBottom: 14 }}>{t('Your shop is suspended and hidden from the store. Please contact us.')}</p>}
      <div role="tablist" style={{ display: 'flex', gap: 6, borderBottom: `1px solid ${C.border}`, marginBottom: 18, overflowX: 'auto' }}>
        {tabs.map(([k, l]) => <button key={k} role="tab" aria-selected={tab === k} onClick={() => setTab(k)} style={{ padding: '10px 14px', border: 'none', background: 'none', cursor: 'pointer', fontWeight: 600, fontSize: 14, color: tab === k ? C.crimson : C.muted, borderBottom: `2px solid ${tab === k ? C.crimson : 'transparent'}`, whiteSpace: 'nowrap' }}>{l}</button>)}
      </div>
      {tab === 'dashboard' && <VendorDashboard />}
      {tab === 'orders' && <VendorOrders />}
      {tab === 'products' && <VendorProducts festivals={festivals} />}
      {tab === 'profile' && (
        <div className="card card-p" style={{ fontSize: 14, display: 'grid', gap: 6 }}>
          <div><strong>{vendor.owner_name}</strong> · {vendor.phone} · {vendor.email}</div>
          <div style={{ color: C.muted }}>{[vendor.address?.line1, vendor.address?.line2, vendor.address?.city, t(vendor.address?.state || ''), vendor.address?.pincode].filter(Boolean).join(', ')}</div>
          <div>{t('Categories')}: {(vendor.categories || []).map((c: string) => t(c)).join(', ')}</div>
          <div>{t('Commission')}: {vendor.commission_pct}% · {t('Ships in {n} days', { n: vendor.dispatch_days })}{vendor.gstin ? ` · GSTIN ${vendor.gstin}` : ''}</div>
          <p style={{ color: C.muted, marginTop: 4 }}>{vendor.about}</p>
          <div><button className="btn btn-ghost" onClick={() => setEditing(true)}><Pencil size={14} /> {t('Edit shop details')}</button></div>
        </div>
      )}
    </div>
  )
}

// ── Seller application / profile form ───────────────────────────────────
function VendorForm({ initial, onSaved, onCancel }: { initial: any; onSaved: (v: any) => void; onCancel?: () => void }) {
  const t = useT()
  const [f, setF] = useState<any>(() => ({
    business_name: '', owner_name: '', phone: '', email: '', business_type: '', gstin: '', years_in_business: '',
    address: { line1: '', line2: '', city: '', state: '', pincode: '' }, ships_to: 'all_india', dispatch_days: 2, categories: [] as string[], about: '', temple_link: '', agree_terms: !!initial, ...(initial || {}),
  }))
  const [e, setE] = useState<Record<string, string>>({})
  const [busy, setBusy] = useState(false)
  const set = (k: string, v: any) => { setF((p: any) => k.startsWith('address.') ? { ...p, address: { ...p.address, [k.slice(8)]: v } } : { ...p, [k]: v }); setE(x => ({ ...x, [k]: '' })) }
  const inp = (k: string, props: any = {}) => { const v = k.startsWith('address.') ? f.address[k.slice(8)] : f[k]; return <input style={inputStyle(!!e[k])} value={v ?? ''} onChange={ev => set(k, ev.target.value)} {...props} /> }

  function check() {
    const x: Record<string, string> = {}
    if (f.business_name.trim().length < 3) x.business_name = t('Enter your shop or organisation name (at least 3 letters).')
    if (f.owner_name.trim().length < 3) x.owner_name = t('Enter the name of the person responsible.')
    if (!PHONE_RE.test(String(f.phone).replace(/\D/g, '').replace(/^91(?=\d{10}$)/, ''))) x.phone = t('Enter a 10-digit Indian mobile number.')
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email)) x.email = t('Enter a valid email address.')
    if (!f.business_type) x.business_type = t('Choose what kind of seller you are.')
    if (f.gstin && !GSTIN_RE.test(f.gstin.toUpperCase())) x.gstin = t('This GSTIN does not look right. It has 15 characters, e.g. 27ABCDE1234F1Z5.')
    if (f.address.line1.trim().length < 5) x['address.line1'] = t('Enter the shop or pickup address.')
    if (f.address.city.trim().length < 2) x['address.city'] = t('Enter the city or town.')
    if (!f.address.state) x['address.state'] = t('Choose the state.')
    if (!PINCODE_RE.test(f.address.pincode)) x['address.pincode'] = t('Enter a valid 6-digit PIN code.')
    if (!f.categories.length) x.categories = t('Choose at least one category you will sell.')
    if (f.about.trim().length < 40) x.about = t('Tell buyers about your shop in at least 40 characters.')
    if (!f.agree_terms) x.agree_terms = t('Please accept the seller terms.')
    return x
  }
  async function submit(ev: React.FormEvent) {
    ev.preventDefault()
    const x = check(); setE(x)
    if (Object.keys(x).length) { toast.error(t('Please fix the highlighted fields.')); return }
    setBusy(true)
    const r = await api('/api/shop/vendor', initial ? 'PATCH' : 'POST', f)
    setBusy(false)
    if (!r.ok) { setE(r.errors || {}); toast.error(r.error || t('Something went wrong. Please try again.')); return }
    toast.success(initial ? t('Saved') : t('Application sent. We will review it soon.'))
    onSaved(r.vendor)
  }
  const TYPES = [['shop', t('Puja samagri shop')], ['temple_store', t('Temple or trust store')], ['manufacturer', t('Maker or manufacturer')], ['artisan', t('Artisan or craftsperson')], ['trust', t('NGO or charitable trust')]]
  return (
    <form onSubmit={submit} noValidate className="max-w-4xl mx-auto px-6 py-8">
      <h1 className="font-serif" style={{ fontSize: 30, fontWeight: 600 }}>{initial ? t('Edit shop details') : t('Sell on DivyaDarshanam')}</h1>
      {!initial && <p style={{ color: C.muted, fontSize: 15, margin: '6px 0 18px', lineHeight: 1.6 }}>{t('Reach families planning their pujas and festivals. You list your items, pack and ship them; we bring buyers and handle payments. Commission is 12% of the item price, and buyers can pay up to {p}% with karma points, which DivyaDarshanam covers, not you.', { p: MAX_REDEEM_PCT })}</p>}

      <Section n={1} title={t('About your business')}>
        <Field label={t('Shop or organisation name')} required error={e.business_name}>{inp('business_name', { maxLength: 100 })}</Field>
        <Field label={t('What kind of seller are you?')} required error={e.business_type}>
          <select style={inputStyle(!!e.business_type)} value={f.business_type} onChange={ev => set('business_type', ev.target.value)}><option value="">{t('Choose…')}</option>{TYPES.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select>
        </Field>
        <Field label={t('Years in business')}>{inp('years_in_business', { type: 'number', min: 0, max: 150 })}</Field>
        <Field label={t('GSTIN')} error={e.gstin} hint={t('Optional. Needed only if you are GST-registered.')}>{inp('gstin', { maxLength: 15, style: { ...inputStyle(!!e.gstin), textTransform: 'uppercase' } })}</Field>
      </Section>

      <Section n={2} title={t('Contact person')} sub={t('We use these only to reach you about your shop and orders.')}>
        <Field label={t('Full name')} required error={e.owner_name}>{inp('owner_name', { maxLength: 80, autoComplete: 'name' })}</Field>
        <Field label={t('Mobile number')} required error={e.phone}>{inp('phone', { inputMode: 'tel', maxLength: 14 })}</Field>
        <Field label={t('Email')} required error={e.email} hint={t('New order alerts go here.')}>{inp('email', { type: 'email', maxLength: 120 })}</Field>
      </Section>

      <Section n={3} title={t('Pickup address')} sub={t('Where couriers collect your parcels.')}>
        <Field label={t('Shop number, building, street')} required error={e['address.line1']} wide>{inp('address.line1', { maxLength: 150 })}</Field>
        <Field label={t('Area, locality')} wide>{inp('address.line2', { maxLength: 150 })}</Field>
        <Field label={t('City or town')} required error={e['address.city']}>{inp('address.city', { maxLength: 60 })}</Field>
        <Field label={t('State')} required error={e['address.state']}>
          <select style={inputStyle(!!e['address.state'])} value={f.address.state} onChange={ev => set('address.state', ev.target.value)}><option value="">{t('Choose…')}</option>{STATES.map(s => <option key={s} value={s}>{t(s)}</option>)}</select>
        </Field>
        <Field label={t('PIN code')} required error={e['address.pincode']}>{inp('address.pincode', { inputMode: 'numeric', maxLength: 6 })}</Field>
      </Section>

      <Section n={4} title={t('What you sell')}>
        <Field label={t('Categories')} required error={e.categories} wide>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {CATEGORIES.map(c => { const on = f.categories.includes(c); return <button type="button" key={c} onClick={() => set('categories', on ? f.categories.filter((x: string) => x !== c) : [...f.categories, c])} aria-pressed={on} style={{ padding: '7px 12px', borderRadius: 100, fontSize: 13, cursor: 'pointer', border: `1.5px solid ${on ? C.crimson : '#00000022'}`, background: on ? C.crimson : 'white', color: on ? 'white' : C.ink }}>{t(c)}</button> })}
          </div>
        </Field>
        <Field label={t('About your shop')} required error={e.about} hint={t('{n}/1500. Shown to buyers: your story, what makes your items special, how you source them.', { n: f.about.length })} wide>
          <textarea style={{ ...inputStyle(!!e.about), minHeight: 110 }} maxLength={1500} value={f.about} onChange={ev => set('about', ev.target.value)} />
        </Field>
        <Field label={t('Temple you are linked to')} hint={t('Optional. For temple and trust stores, the temple page address, e.g. siddhivinayak-temple.')}>{inp('temple_link', { maxLength: 100 })}</Field>
      </Section>

      <Section n={5} title={t('Shipping')}>
        <Field label={t('You can ship to')}>
          <select style={inputStyle()} value={f.ships_to} onChange={ev => set('ships_to', ev.target.value)}><option value="all_india">{t('All of India')}</option><option value="state">{t('My state only')}</option><option value="city">{t('My city only')}</option></select>
        </Field>
        <Field label={t('Days to pack and hand over')} hint={t('1 to 10 working days.')}>{inp('dispatch_days', { type: 'number', min: 1, max: 10 })}</Field>
      </Section>

      <Section n={6} title={t('Seller terms')}>
        <div style={{ gridColumn: '1 / -1', fontSize: 13.5, color: C.muted, lineHeight: 1.7 }}>
          <ul style={{ paddingLeft: 18 }}>
            <li>{t('I sell only genuine items, described honestly, with real photos.')}</li>
            <li>{t('I pack and hand over orders within the days I promise, and add the tracking number.')}</li>
            <li>{t('DivyaDarshanam keeps a commission (12% unless agreed otherwise) and pays out the rest after delivery.')}</li>
            <li>{t('Items made with animal products (other than milk and ghee) or anything illegal are not allowed.')}</li>
          </ul>
          <label style={{ display: 'flex', gap: 8, alignItems: 'center', marginTop: 8, color: C.ink, fontWeight: 600 }}><input type="checkbox" checked={!!f.agree_terms} onChange={ev => set('agree_terms', ev.target.checked)} /> {t('I agree to the seller terms.')}</label>
          {e.agree_terms && <span role="alert" style={{ color: '#C62828', fontSize: 12.5 }}>{e.agree_terms}</span>}
        </div>
      </Section>
      <div style={{ display: 'flex', gap: 10 }}>
        <button type="submit" className="btn btn-primary" disabled={busy}>{busy ? <Loader2 size={16} style={{ animation: 'spin 1s linear infinite' }} /> : null} {initial ? t('Save') : t('Send application')}</button>
        {onCancel && <button type="button" className="btn btn-ghost" onClick={onCancel}>{t('Cancel')}</button>}
      </div>
    </form>
  )
}

// ── Dashboard and orders ───────────────────────────────────────────────
function useVendorOrders() {
  const [orders, setOrders] = useState<any[] | null>(null)
  const load = () => fetch('/api/shop/vendor/orders').then(r => r.json()).then(j => setOrders(j.orders || [])).catch(() => setOrders([]))
  useEffect(() => { load() }, [])
  return { orders, load, setOrders }
}
function VendorDashboard() {
  const { orders } = useVendorOrders()
  return orders ? <SalesDashboard orders={orders} variant="seller" /> : <Loader2 size={20} style={{ animation: 'spin 1s linear infinite' }} />
}
function VendorOrders() {
  const t = useT()
  const { orders, load, setOrders } = useVendorOrders()
  if (!orders) return <Loader2 size={20} style={{ animation: 'spin 1s linear infinite' }} />
  return <OrderBoard orders={orders} onMove={async m => {
    const prev = orders
    setOrders(orders.map(o => (o._id === m.id ? { ...o, status: m.status } : o)))   // move the card at once
    const r = await api('/api/shop/vendor/orders', 'PATCH', m)
    if (!r.ok) setOrders(prev); else { toast.success(t('Order updated')); load() }
    return r
  }} />
}

// ── Products ─────────────────────────────────────────────────────────────
function VendorProducts({ festivals }: { festivals: Fest[] }) {
  const t = useT()
  const [items, setItems] = useState<any[] | null>(null)
  const [edit, setEdit] = useState<any | null>(null)
  const load = () => fetch('/api/shop/vendor/products').then(r => r.json()).then(j => setItems(j.products || [])).catch(() => setItems([]))
  useEffect(() => { load() }, [])
  if (edit) return <ProductForm initial={edit === 'new' ? null : edit} festivals={festivals} onDone={() => { setEdit(null); load() }} />
  if (!items) return <Loader2 size={20} style={{ animation: 'spin 1s linear infinite' }} />
  const act = async (p: any, action: 'pause' | 'resume' | 'delete') => {
    if (action === 'delete' && !confirmDelete(t)) return
    const r = action === 'delete' ? await api('/api/shop/vendor/products', 'DELETE', { _id: p._id }) : await api('/api/shop/vendor/products', 'PATCH', { _id: p._id, action })
    if (!r.ok) toast.error(r.error || t('Something went wrong. Please try again.')); load()
  }
  const label: Record<string, string> = { draft: t('Draft'), pending: t('In review'), live: t('Live'), rejected: t('Needs changes'), paused: t('Paused') }
  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12, gap: 10, flexWrap: 'wrap' }}>
        <span style={{ fontSize: 13.5, color: C.muted }}>{t('{n} products', { n: items.length })} · {t('{n} live', { n: items.filter(p => p.status === 'live').length })}</span>
        <button className="btn btn-primary" onClick={() => setEdit('new')}><Plus size={15} /> {t('Add a product')}</button>
      </div>
      {items.length === 0 ? <div className="card card-p" style={{ textAlign: 'center', color: C.muted }}>{t('Add your first product. It goes live after a quick check by our team.')}</div> : (
        <div style={{ overflowX: 'auto', background: 'white', border: `1px solid ${C.border}`, borderRadius: 12 }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13.5 }}>
            <thead><tr style={{ textAlign: 'left', color: C.muted2, fontSize: 12 }}>{[t('Product'), t('Price'), t('Stock'), t('Sold'), t('Status'), ''].map((h, i) => <th key={i} style={{ padding: '10px 12px', borderBottom: `1px solid ${C.border}` }}>{h}</th>)}</tr></thead>
            <tbody>{items.map(p => (
              <tr key={p._id} style={{ borderBottom: `1px solid ${C.bg2}` }}>
                <td style={{ padding: '8px 12px', display: 'flex', gap: 10, alignItems: 'center', minWidth: 240 }}>
                  <span style={{ width: 40, height: 40, borderRadius: 8, background: `${C.bg2} center / cover`, backgroundImage: p.images?.[0] ? `url("${p.images[0]}")` : undefined, flexShrink: 0 }} />
                  <span><strong>{p.title}</strong><br /><span style={{ color: C.muted2, fontSize: 12 }}>{t(p.category)}</span>{p.status === 'rejected' && p.review_note && <><br /><span style={{ color: '#9B1C1C', fontSize: 12 }}>{p.review_note}</span></>}</span>
                </td>
                <td style={{ padding: '8px 12px' }}>{rupees(p.price_paise)}</td>
                <td style={{ padding: '8px 12px', color: p.stock <= 3 ? '#9B1C1C' : undefined, fontWeight: p.stock <= 3 ? 700 : 400 }}>{p.stock}</td>
                <td style={{ padding: '8px 12px' }}>{p.sold || 0}</td>
                <td style={{ padding: '8px 12px' }}><Pill tone={statusTone(p.status)}>{label[p.status] || p.status}</Pill></td>
                <td style={{ padding: '8px 12px', whiteSpace: 'nowrap' }}>
                  <button title={t('Edit')} aria-label={t('Edit')} onClick={() => setEdit(p)} style={iconBtn}><Pencil size={15} /></button>
                  {p.status === 'paused' ? <button title={t('Show in store')} aria-label={t('Show in store')} onClick={() => act(p, 'resume')} style={iconBtn}><Play size={15} /></button>
                    : ['live', 'pending'].includes(p.status) && <button title={t('Pause')} aria-label={t('Pause')} onClick={() => act(p, 'pause')} style={iconBtn}><Pause size={15} /></button>}
                  <button title={t('Delete')} aria-label={t('Delete')} onClick={() => act(p, 'delete')} style={{ ...iconBtn, color: '#9B1C1C' }}><Trash2 size={15} /></button>
                </td>
              </tr>
            ))}</tbody>
          </table>
        </div>
      )}
    </div>
  )
}
const iconBtn = { background: 'none', border: 'none', cursor: 'pointer', padding: 6, color: C.muted } as const
const confirmDelete = (t: (s: string) => string) => typeof window !== 'undefined' && window.confirm(t('Delete this product? Products that have already sold are paused instead.'))

function ProductForm({ initial, festivals, onDone }: { initial: any | null; festivals: Fest[]; onDone: () => void }) {
  const t = useT()
  const [f, setF] = useState<any>(() => initial ? {
    ...initial, price: initial.price_paise / 100, mrp: initial.mrp_paise ? initial.mrp_paise / 100 : '', contents: (initial.contents || []).join('\n'), tags: (initial.tags || []).join(', '), deities: (initial.deities || []).join(', '),
  } : { title: '', title_hi: '', category: '', short: '', description: '', description_hi: '', contents: '', images: [], price: '', mrp: '', stock: '', weight_g: '', festivals: [], deities: '', tags: '', karma_eligible: true })
  const [e, setE] = useState<Record<string, string>>({})
  const [busy, setBusy] = useState(false), [uploading, setUploading] = useState(false)
  const [url, setUrl] = useState('')
  const set = (k: string, v: any) => { setF((p: any) => ({ ...p, [k]: v })); setE(x => ({ ...x, [k]: '' })) }
  const inp = (k: string, props: any = {}) => <input style={inputStyle(!!e[k])} value={f[k] ?? ''} onChange={ev => set(k, ev.target.value)} {...props} />

  async function upload(file: File) {
    if (f.images.length >= 6) return toast.error(t('Up to 6 photos.'))
    setUploading(true)
    const fd = new FormData(); fd.append('file', file)
    const r = await fetch('/api/shop/upload', { method: 'POST', body: fd }); const j = await r.json().catch(() => ({}))
    setUploading(false)
    if (!r.ok) return toast.error(j.error || t('Upload failed.'))
    set('images', [...f.images, j.url])
  }
  function check() {
    const x: Record<string, string> = {}
    if (String(f.title).trim().length < 4) x.title = t('Enter a product name (at least 4 letters).')
    if (!f.category) x.category = t('Choose a category.')
    if (String(f.short).trim().length < 10) x.short = t('Write a one-line summary (at least 10 letters).')
    if (String(f.description).trim().length < 40) x.description = t('Describe the product in at least 40 characters: what it is, size, material, how it is used.')
    if (!(Number(f.price) >= 1)) x.price = t('Enter a price of at least ₹1.')
    if (f.mrp && Number(f.mrp) < Number(f.price)) x.mrp = t('MRP cannot be lower than the selling price.')
    if (!(Number(f.stock) >= 0) || f.stock === '') x.stock = t('Enter how many you have (0 or more).')
    if (!(Number(f.weight_g) > 0)) x.weight_g = t('Enter the packed weight in grams (needed for delivery).')
    if (!f.images.length) x.images = t('Add at least one photo.')
    return x
  }
  async function save(draft: boolean) {
    const x = draft ? {} : check(); setE(x)
    if (Object.keys(x).length) { toast.error(t('Please fix the highlighted fields.')); return }
    setBusy(true)
    const body = { ...f, draft, contents: String(f.contents).split('\n'), festivals: f.festivals }
    const r = await api('/api/shop/vendor/products', initial ? 'PATCH' : 'POST', body)
    setBusy(false)
    if (!r.ok) { setE(r.errors || {}); toast.error(r.error || t('Something went wrong. Please try again.')); return }
    toast.success(draft ? t('Saved as draft') : r.reReview ? t('Saved. The changes go live after a quick check.') : t('Saved. It goes live after a quick check.'))
    onDone()
  }
  return (
    <form onSubmit={ev => { ev.preventDefault(); save(false) }} noValidate>
      <h2 className="font-serif" style={{ fontSize: 24, fontWeight: 600, marginBottom: 12 }}>{initial ? t('Edit product') : t('Add a product')}</h2>
      <Section n={1} title={t('Basics')}>
        <Field label={t('Product name')} required error={e.title} hint={t('e.g. Brass Diya Set of 5, Handmade Cotton Wicks (500)')}>{inp('title', { maxLength: 120 })}</Field>
        <Field label={t('Name in Hindi')} hint={t('Optional. Shown to Hindi readers.')}>{inp('title_hi', { maxLength: 120 })}</Field>
        <Field label={t('Category')} required error={e.category}>
          <select style={inputStyle(!!e.category)} value={f.category} onChange={ev => set('category', ev.target.value)}><option value="">{t('Choose…')}</option>{CATEGORIES.map(c => <option key={c} value={c}>{t(c)}</option>)}</select>
        </Field>
        <Field label={t('One-line summary')} required error={e.short} hint={t('{n}/160. Shown on the product card.', { n: String(f.short).length })} wide>{inp('short', { maxLength: 160 })}</Field>
      </Section>
      <Section n={2} title={t('Description')}>
        <Field label={t('Description')} required error={e.description} hint={t('What it is, size, material, how and when it is used.')} wide><textarea style={{ ...inputStyle(!!e.description), minHeight: 120 }} maxLength={4000} value={f.description} onChange={ev => set('description', ev.target.value)} /></Field>
        <Field label={t('Description in Hindi')} hint={t('Optional.')} wide><textarea style={{ ...inputStyle(), minHeight: 80 }} maxLength={4000} value={f.description_hi} onChange={ev => set('description_hi', ev.target.value)} /></Field>
        <Field label={t('What is in the box')} hint={t('One item per line, e.g. 1 brass thali (8 inch).')} wide><textarea style={{ ...inputStyle(), minHeight: 80 }} value={f.contents} onChange={ev => set('contents', ev.target.value)} /></Field>
      </Section>
      <Section n={3} title={t('Photos')} sub={t('Up to 6. Clear, real photos on a plain background sell best.')}>
        <div style={{ gridColumn: '1 / -1' }}>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            {f.images.map((u: string, i: number) => (
              <div key={u} style={{ position: 'relative', width: 96, height: 96, borderRadius: 10, background: `${C.bg2} center / cover url("${u}")`, border: `1px solid ${C.border}` }}>
                <button type="button" onClick={() => set('images', f.images.filter((x: string) => x !== u))} aria-label={t('Remove photo')} style={{ position: 'absolute', top: 4, right: 4, background: 'white', border: 'none', borderRadius: '50%', width: 22, height: 22, cursor: 'pointer' }}>×</button>
                {i === 0 && <span style={{ position: 'absolute', bottom: 4, left: 4, fontSize: 10.5, background: C.crimson, color: 'white', padding: '1px 6px', borderRadius: 6 }}>{t('Main')}</span>}
              </div>
            ))}
            {!f.images.length && <div style={{ width: 96, height: 96, borderRadius: 10, border: `1.5px dashed ${e.images ? '#C62828' : C.border}`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: C.muted2 }}><ImageOff size={22} /></div>}
          </div>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 10, alignItems: 'center' }}>
            <label className="btn btn-ghost" style={{ cursor: 'pointer' }}>{uploading ? <Loader2 size={15} style={{ animation: 'spin 1s linear infinite' }} /> : <Upload size={15} />} {t('Upload a photo')}
              <input type="file" accept="image/jpeg,image/png,image/webp" hidden onChange={ev => { const file = ev.target.files?.[0]; if (file) upload(file); ev.target.value = '' }} /></label>
            <input style={{ ...inputStyle(), maxWidth: 320 }} placeholder={t('…or paste a photo link (https://)')} value={url} onChange={ev => setUrl(ev.target.value)} />
            <button type="button" className="btn btn-ghost" onClick={() => { if (!/^https:\/\//.test(url)) return toast.error(t('Enter a full link starting with https://')); set('images', [...f.images, url].slice(0, 6)); setUrl('') }}>{t('Add link')}</button>
          </div>
          {e.images && <p role="alert" style={{ color: '#C62828', fontSize: 12.5, marginTop: 4 }}>{e.images}</p>}
        </div>
      </Section>
      <Section n={4} title={t('Price and stock')}>
        <Field label={t('Selling price (₹)')} required error={e.price}>{inp('price', { type: 'number', min: 1, step: '0.01', inputMode: 'decimal' })}</Field>
        <Field label={t('MRP (₹)')} error={e.mrp} hint={t('Optional. Shows the discount.')}>{inp('mrp', { type: 'number', min: 1, step: '0.01', inputMode: 'decimal' })}</Field>
        <Field label={t('Stock')} required error={e.stock} hint={t('Items you can ship now.')}>{inp('stock', { type: 'number', min: 0, inputMode: 'numeric' })}</Field>
        <Field label={t('Packed weight (grams)')} required error={e.weight_g}>{inp('weight_g', { type: 'number', min: 1, inputMode: 'numeric' })}</Field>
        <label style={{ display: 'flex', gap: 8, alignItems: 'center', fontSize: 13.5, gridColumn: '1 / -1' }}><input type="checkbox" checked={f.karma_eligible !== false} onChange={ev => set('karma_eligible', ev.target.checked)} /> {t('Buyers may use karma points on this item (DivyaDarshanam pays the discount, not you).')}</label>
      </Section>
      <Section n={5} title={t('Festivals and deities')} sub={t('Helps families find your item when they shop for a festival.')}>
        <Field label={t('Festivals')} wide>
          <select multiple size={6} style={{ ...inputStyle(), height: 'auto' }} value={f.festivals} onChange={ev => set('festivals', Array.from(ev.target.selectedOptions).map(o => o.value))}>
            {festivals.map(x => <option key={x.slug} value={x.slug}>{x.name}</option>)}
          </select>
        </Field>
        <Field label={t('Deities')} hint={t('Comma separated, e.g. Ganesha, Lakshmi')}>{inp('deities')}</Field>
        <Field label={t('Search words')} hint={t('Comma separated, e.g. diya, brass, deepak')}>{inp('tags')}</Field>
      </Section>
      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
        <button type="submit" className="btn btn-primary" disabled={busy}>{t('Submit for review')}</button>
        <button type="button" className="btn btn-ghost" disabled={busy} onClick={() => save(true)}>{t('Save as draft')}</button>
        <button type="button" className="btn btn-ghost" onClick={onDone}>{t('Cancel')}</button>
      </div>
    </form>
  )
}
