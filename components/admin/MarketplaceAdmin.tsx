'use client'
// Admin portal → Marketplace: approve sellers and products, run the order board, and see the marketplace dashboard.
import { useEffect, useMemo, useState } from 'react'
import { Loader2, Check, X, ExternalLink } from 'lucide-react'
import toast from 'react-hot-toast'
import { rupees, CATEGORIES } from '@/lib/shop/config'
import { C, Pill, statusTone, inputStyle } from '@/components/shop/ui'
import OrderBoard from '@/components/shop/OrderBoard'
import SalesDashboard from '@/components/shop/SalesDashboard'

const patch = async (body: any) => { const r = await fetch('/api/admin/shop', { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }); const j = await r.json().catch(() => ({})); return { ok: r.ok, ...j } }

export default function MarketplaceAdmin() {
  const [d, setD] = useState<any | null>(null)
  const [tab, setTab] = useState<'dashboard' | 'sellers' | 'products' | 'orders'>('dashboard')
  const [sellerFilter, setSellerFilter] = useState('')
  const load = () => fetch('/api/admin/shop').then(r => r.json()).then(setD).catch(() => setD({ vendors: [], products: [], orders: [] }))
  useEffect(() => { load() }, [])
  const ordersWithCat = useMemo(() => {
    if (!d) return []
    const cat = new Map<string, string>(d.products.map((p: any) => [String(p._id), p.category]))
    return d.orders.map((o: any) => ({ ...o, items: o.items.map((i: any) => ({ ...i, category: i.category || cat.get(String(i.product_id)) })) }))
  }, [d])
  if (!d) return <Loader2 size={20} style={{ animation: 'spin 1s linear infinite' }} />
  const pendingV = d.vendors.filter((v: any) => v.status === 'pending').length
  const pendingP = d.products.filter((p: any) => p.status === 'pending').length
  const toShip = d.orders.filter((o: any) => o.status === 'paid' || o.status === 'packed').length
  const tabs = [['dashboard', 'Dashboard'], ['sellers', `Sellers${pendingV ? ` (${pendingV} to review)` : ''}`], ['products', `Products${pendingP ? ` (${pendingP} to review)` : ''}`], ['orders', `Orders${toShip ? ` (${toShip} to ship)` : ''}`]] as const
  return (
    <div>
      {d.payments === 'demo' && <p style={{ background: '#FFF6E0', color: '#8A5A00', padding: '9px 12px', borderRadius: 10, fontSize: 13.5, marginBottom: 12 }}>Payments are in test mode: add RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET in Vercel to take real payments.</p>}
      <div style={{ display: 'flex', gap: 6, marginBottom: 16, flexWrap: 'wrap' }}>
        {tabs.map(([k, l]) => <button key={k} onClick={() => setTab(k)} style={{ padding: '8px 14px', borderRadius: 8, fontSize: 13, fontWeight: 600, cursor: 'pointer', border: `1px solid ${tab === k ? C.crimson : C.border}`, background: tab === k ? C.crimson : 'white', color: tab === k ? 'white' : C.muted }}>{l}</button>)}
      </div>
      {tab === 'dashboard' && <SalesDashboard orders={ordersWithCat} variant="admin" />}
      {tab === 'sellers' && <Sellers vendors={d.vendors} products={d.products} orders={d.orders} reload={load} />}
      {tab === 'products' && <Products products={d.products} reload={load} />}
      {tab === 'orders' && (
        <div>
          <select value={sellerFilter} onChange={e => setSellerFilter(e.target.value)} style={{ ...inputStyle(), maxWidth: 280, marginBottom: 12 }}>
            <option value="">All sellers</option>{d.vendors.map((v: any) => <option key={v._id} value={v.business_name}>{v.business_name}</option>)}
          </select>
          <OrderBoard admin showSeller orders={d.orders.filter((o: any) => !sellerFilter || o.vendor_name === sellerFilter)} onMove={async m => { const r = await patch({ kind: 'order', id: m.id, status: m.status, note: m.note }); if (r.ok) { toast.success('Order updated'); load() } return r }} />
        </div>
      )}
    </div>
  )
}

function Sellers({ vendors, products, orders, reload }: { vendors: any[]; products: any[]; orders: any[]; reload: () => void }) {
  const [open, setOpen] = useState<any | null>(null)
  const [note, setNote] = useState(''), [comm, setComm] = useState('')
  const [filter, setFilter] = useState('pending')
  const list = vendors.filter(v => filter === 'all' || v.status === filter)
  async function act(status?: string) {
    const r = await patch({ kind: 'vendor', id: open._id, ...(status ? { status } : {}), review_note: note, ...(comm !== '' ? { commission_pct: Number(comm) } : {}) })
    if (!r.ok) return toast.error(r.error || 'Could not save')
    toast.success('Saved'); setOpen(null); reload()
  }
  return (
    <div style={{ display: 'grid', gridTemplateColumns: open ? 'minmax(0,1fr) minmax(320px, 420px)' : '1fr', gap: 16 }}>
      <div>
        <div style={{ display: 'flex', gap: 6, marginBottom: 10 }}>{['pending', 'approved', 'rejected', 'suspended', 'all'].map(s => <button key={s} onClick={() => setFilter(s)} style={{ padding: '5px 11px', borderRadius: 100, fontSize: 12.5, border: `1px solid ${filter === s ? C.crimson : C.border}`, background: filter === s ? C.crimson : 'white', color: filter === s ? 'white' : C.muted, cursor: 'pointer' }}>{s} ({s === 'all' ? vendors.length : vendors.filter(v => v.status === s).length})</button>)}</div>
        <div style={{ background: 'white', border: `1px solid ${C.border}`, borderRadius: 12, overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
            <thead><tr style={{ textAlign: 'left', color: C.muted2, fontSize: 12 }}>{['Seller', 'Type', 'City', 'Products', 'Sales', 'Commission', 'Status'].map(h => <th key={h} style={{ padding: '9px 10px', borderBottom: `1px solid ${C.border}` }}>{h}</th>)}</tr></thead>
            <tbody>{list.map(v => {
              const sales = orders.filter(o => String(o.vendor_id) === String(v._id) && o.status !== 'cancelled').reduce((s, o) => s + o.items_paise, 0)
              return (
                <tr key={v._id} onClick={() => { setOpen(v); setNote(v.review_note || ''); setComm(String(v.commission_pct ?? '')) }} style={{ cursor: 'pointer', background: open?._id === v._id ? '#FFF6E0' : undefined, borderBottom: `1px solid ${C.bg2}` }}>
                  <td style={{ padding: '8px 10px' }}><strong>{v.business_name}</strong><br /><span style={{ color: C.muted2 }}>{v.owner_name} · {v.user_email}</span></td>
                  <td style={{ padding: '8px 10px' }}>{v.business_type}</td>
                  <td style={{ padding: '8px 10px' }}>{v.address?.city}, {v.address?.state}</td>
                  <td style={{ padding: '8px 10px' }}>{products.filter(p => String(p.vendor_id) === String(v._id)).length}</td>
                  <td style={{ padding: '8px 10px' }}>{rupees(sales)}</td>
                  <td style={{ padding: '8px 10px' }}>{v.commission_pct}%</td>
                  <td style={{ padding: '8px 10px' }}><Pill tone={statusTone(v.status)}>{v.status}</Pill></td>
                </tr>
              )
            })}{!list.length && <tr><td colSpan={7} style={{ padding: 16, color: C.muted2 }}>No sellers here.</td></tr>}</tbody>
          </table>
        </div>
      </div>
      {open && (
        <aside style={{ background: 'white', border: `1px solid ${C.border}`, borderRadius: 12, padding: 16, fontSize: 13.5, display: 'grid', gap: 8, alignSelf: 'start', position: 'sticky', top: 90 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}><strong style={{ fontSize: 16 }}>{open.business_name}</strong><button onClick={() => setOpen(null)} style={{ background: 'none', border: 'none', cursor: 'pointer' }} aria-label="Close"><X size={16} /></button></div>
          <div>{open.owner_name} · {open.phone} · {open.email}</div>
          <div style={{ color: C.muted }}>{[open.address?.line1, open.address?.line2, open.address?.city, open.address?.state, open.address?.pincode].filter(Boolean).join(', ')}</div>
          <div>Type: {open.business_type} · {open.years_in_business || 0} years{open.gstin ? ` · GSTIN ${open.gstin}` : ' · no GSTIN'}</div>
          <div>Sells: {(open.categories || []).join(', ')}</div>
          <div>Ships: {open.ships_to} · in {open.dispatch_days} days{open.temple_link ? <> · temple: <a href={`/temple/${open.temple_link}`} target="_blank" rel="noreferrer" style={{ color: C.crimson }}>{open.temple_link} <ExternalLink size={11} /></a></> : null}</div>
          <p style={{ background: C.bg2, padding: 8, borderRadius: 8 }}>{open.about}</p>
          <label style={{ display: 'grid', gap: 4 }}>Commission %<input style={inputStyle()} type="number" min={0} max={40} value={comm} onChange={e => setComm(e.target.value)} /></label>
          <label style={{ display: 'grid', gap: 4 }}>Note to the seller (required to reject)<textarea style={{ ...inputStyle(), minHeight: 60 }} value={note} onChange={e => setNote(e.target.value)} /></label>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {open.status !== 'approved' && <button className="btn btn-primary" onClick={() => act('approved')}><Check size={14} /> Approve</button>}
            {open.status === 'pending' && <button className="btn btn-ghost" onClick={() => act('rejected')}>Reject</button>}
            {open.status === 'approved' && <button className="btn btn-ghost" onClick={() => act('suspended')}>Suspend</button>}
            <button className="btn btn-ghost" onClick={() => act()}>Save</button>
          </div>
        </aside>
      )}
    </div>
  )
}

function Products({ products, reload }: { products: any[]; reload: () => void }) {
  const [filter, setFilter] = useState('pending'), [cat, setCat] = useState('')
  const [reason, setReason] = useState<Record<string, string>>({})
  const list = products.filter(p => (filter === 'all' || p.status === filter) && (!cat || p.category === cat))
  async function act(p: any, status: string) {
    const r = await patch({ kind: 'product', id: p._id, status, review_note: reason[p._id] || '' })
    if (!r.ok) return toast.error(r.error || 'Could not save')
    toast.success(status === 'live' ? 'Approved: now live' : 'Saved'); reload()
  }
  return (
    <div>
      <div style={{ display: 'flex', gap: 6, marginBottom: 10, flexWrap: 'wrap', alignItems: 'center' }}>
        {['pending', 'live', 'rejected', 'paused', 'draft', 'all'].map(s => <button key={s} onClick={() => setFilter(s)} style={{ padding: '5px 11px', borderRadius: 100, fontSize: 12.5, border: `1px solid ${filter === s ? C.crimson : C.border}`, background: filter === s ? C.crimson : 'white', color: filter === s ? 'white' : C.muted, cursor: 'pointer' }}>{s} ({s === 'all' ? products.length : products.filter(p => p.status === s).length})</button>)}
        <select value={cat} onChange={e => setCat(e.target.value)} style={{ ...inputStyle(), maxWidth: 220, padding: '5px 8px' }}><option value="">All categories</option>{CATEGORIES.map(c => <option key={c}>{c}</option>)}</select>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 12 }}>
        {list.map(p => (
          <div key={p._id} style={{ background: 'white', border: `1px solid ${C.border}`, borderRadius: 12, padding: 12, display: 'grid', gap: 6, fontSize: 13 }}>
            <div style={{ display: 'flex', gap: 10 }}>
              <span style={{ width: 72, height: 72, borderRadius: 8, flexShrink: 0, background: `${C.bg2} center / cover`, backgroundImage: p.images?.[0] ? `url("${p.images[0]}")` : undefined }} />
              <div><strong>{p.title}</strong><div style={{ color: C.muted2 }}>{p.vendor_name} · {p.category}</div><div>{rupees(p.price_paise)}{p.mrp_paise ? <s style={{ color: C.muted2, marginLeft: 6 }}>{rupees(p.mrp_paise)}</s> : null} · stock {p.stock} · {p.images?.length || 0} photos</div><Pill tone={statusTone(p.status)}>{p.status}</Pill></div>
            </div>
            <p style={{ color: C.muted, maxHeight: 80, overflow: 'auto' }}>{p.short}<br />{p.description}</p>
            {p.status === 'pending' && <>
              <input style={inputStyle()} placeholder="Reason, if rejecting" value={reason[p._id] || ''} onChange={e => setReason(r => ({ ...r, [p._id]: e.target.value }))} />
              <div style={{ display: 'flex', gap: 8 }}><button className="btn btn-primary" onClick={() => act(p, 'live')}><Check size={14} /> Approve</button><button className="btn btn-ghost" onClick={() => act(p, 'rejected')}>Reject</button></div>
            </>}
            {p.status === 'live' && <div style={{ display: 'flex', gap: 8 }}><a className="btn btn-ghost" href={`/shop/${p.slug}`} target="_blank" rel="noreferrer">View</a><button className="btn btn-ghost" onClick={() => act(p, 'paused')}>Take down</button></div>}
          </div>
        ))}
        {!list.length && <p style={{ color: C.muted2 }}>Nothing here.</p>}
      </div>
    </div>
  )
}
