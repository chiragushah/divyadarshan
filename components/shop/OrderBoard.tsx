'use client'
// Drag-and-drop order board. Dragging a card to another column changes the order's status (when that move is allowed).
import { useState } from 'react'
import { X } from 'lucide-react'
import toast from 'react-hot-toast'
import { useT, useLang } from '@/lib/i18n/client'
import { fmtDate } from '@/lib/i18n'
import { BOARD_COLUMNS, NEXT_STATUS, STATUS_LABEL, rupees, type OrderStatus } from '@/lib/shop/config'
import { C, Field, inputStyle } from './ui'

export interface BoardOrder { _id: string; number: string; status: OrderStatus; items: { title: string; qty: number }[]; total_paise: number; items_paise: number; ship_to: { name: string; city: string; state: string; pincode: string; phone?: string; line1?: string; line2?: string; landmark?: string }; createdAt: string; vendor_name?: string; delivery_note?: string; gift?: { is_gift: boolean; message: string }; demo?: boolean }
type Move = { id: string; status: OrderStatus; tracking?: { courier: string; awb: string; url: string }; note?: string }

export default function OrderBoard({ orders, onMove, admin, showSeller }: { orders: BoardOrder[]; onMove: (m: Move) => Promise<{ ok: boolean; error?: string; errors?: Record<string, string> }>; admin?: boolean; showSeller?: boolean }) {
  const t = useT(), lang = useLang()
  const [drag, setDrag] = useState<string | null>(null)
  const [over, setOver] = useState<string | null>(null)
  const [dialog, setDialog] = useState<null | { order: BoardOrder; to: OrderStatus }>(null)
  const [form, setForm] = useState({ courier: '', awb: '', url: '', note: '' })
  const [errs, setErrs] = useState<Record<string, string>>({})
  const [open, setOpen] = useState<BoardOrder | null>(null)

  const allowed = (o: BoardOrder, to: OrderStatus) => NEXT_STATUS[o.status]?.includes(to) || (admin && to === 'cancelled' && !['delivered', 'cancelled'].includes(o.status))
  async function request(o: BoardOrder, to: OrderStatus) {
    if (o.status === to) return
    if (!allowed(o, to)) { toast.error(t('An order cannot move from "{a}" to "{b}".', { a: t(STATUS_LABEL[o.status]), b: t(STATUS_LABEL[to]) })); return }
    if (to === 'shipped' || to === 'cancelled') { setForm({ courier: '', awb: '', url: '', note: '' }); setErrs({}); setDialog({ order: o, to }); return }
    const r = await onMove({ id: o._id, status: to })
    if (!r.ok) toast.error(r.error || t('Could not update the order.'))
  }
  async function confirm() {
    if (!dialog) return
    const e: Record<string, string> = {}
    if (dialog.to === 'shipped') { if (form.courier.trim().length < 2) e.courier = t('Required'); if (form.awb.trim().length < 4) e.awb = t('Required'); if (form.url && !/^https?:\/\//.test(form.url)) e.url = t('Enter a full link starting with https://') }
    if (dialog.to === 'cancelled' && form.note.trim().length < 5) e.note = t('Tell the buyer why the order is cancelled.')
    setErrs(e); if (Object.keys(e).length) return
    const r = await onMove({ id: dialog.order._id, status: dialog.to, tracking: dialog.to === 'shipped' ? { courier: form.courier, awb: form.awb, url: form.url } : undefined, note: form.note })
    if (r.ok) setDialog(null); else { setErrs(r.errors || {}); toast.error(r.error || t('Could not update the order.')) }
  }

  const cols: OrderStatus[] = [...BOARD_COLUMNS, 'cancelled']
  return (
    <>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, minmax(220px, 1fr))', gap: 12, overflowX: 'auto', paddingBottom: 8 }}>
        {cols.map(col => {
          const list = orders.filter(o => o.status === col)
          const canDrop = drag ? (() => { const o = orders.find(x => x._id === drag); return !!o && o.status !== col && !!allowed(o, col) })() : false
          return (
            <div key={col} onDragOver={e => { if (canDrop) { e.preventDefault(); setOver(col) } }} onDragLeave={() => setOver(null)}
              onDrop={e => { e.preventDefault(); setOver(null); const o = orders.find(x => x._id === drag); setDrag(null); if (o) request(o, col) }}
              style={{ background: over === col ? '#FFF6E0' : C.bg2, border: `2px dashed ${canDrop ? C.saffron : 'transparent'}`, borderRadius: 12, padding: 10, minHeight: 260 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, fontWeight: 700, marginBottom: 8, color: col === 'cancelled' ? '#9B1C1C' : C.ink }}>
                <span>{t(STATUS_LABEL[col])}</span><span style={{ color: C.muted2 }}>{list.length}</span>
              </div>
              {list.slice(0, 60).map(o => (
                <div key={o._id} draggable={!['delivered', 'cancelled'].includes(o.status)} onDragStart={() => setDrag(o._id)} onDragEnd={() => { setDrag(null); setOver(null) }}
                  onClick={() => setOpen(o)} role="button" tabIndex={0} onKeyDown={e => e.key === 'Enter' && setOpen(o)}
                  style={{ background: 'white', border: `1px solid ${C.border}`, borderRadius: 10, padding: 10, marginBottom: 8, cursor: 'grab', boxShadow: drag === o._id ? '0 6px 18px rgba(0,0,0,.15)' : 'none', opacity: drag === o._id ? .6 : 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12.5 }}><strong>{o.number}</strong><span style={{ color: C.muted2 }}>{fmtDate(new Date(o.createdAt), lang, { day: 'numeric', month: 'short' })}</span></div>
                  {showSeller && <div style={{ fontSize: 12, color: C.saffron, fontWeight: 600 }}>{o.vendor_name}</div>}
                  <div style={{ fontSize: 12.5, color: C.muted, marginTop: 4 }}>{o.items.map(i => `${i.title} × ${i.qty}`).join(', ').slice(0, 90)}</div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12.5, marginTop: 6 }}><span>{o.ship_to?.city}, {o.ship_to?.pincode}</span><strong>{rupees(o.total_paise)}</strong></div>
                  {o.demo && <div style={{ fontSize: 11, color: C.muted2 }}>{t('Test order')}</div>}
                </div>
              ))}
            </div>
          )
        })}
      </div>
      <p style={{ fontSize: 12.5, color: C.muted2, marginTop: 6 }}>{t('Drag a card to the next column to update it. Click a card for the full address.')}</p>

      {(dialog || open) && (
        <div role="dialog" aria-modal="true" style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,.4)', zIndex: 80, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16 }} onClick={() => { setDialog(null); setOpen(null) }}>
          <div onClick={e => e.stopPropagation()} style={{ background: 'white', borderRadius: 14, padding: 20, width: '100%', maxWidth: 480, maxHeight: '90vh', overflowY: 'auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
              <h3 style={{ fontSize: 17, fontWeight: 700 }}>{dialog ? (dialog.to === 'shipped' ? t('Mark {n} as shipped', { n: dialog.order.number }) : t('Cancel {n}', { n: dialog.order.number })) : open!.number}</h3>
              <button onClick={() => { setDialog(null); setOpen(null) }} aria-label={t('Close')} style={{ background: 'none', border: 'none', cursor: 'pointer' }}><X size={18} /></button>
            </div>
            {dialog ? (
              <div style={{ display: 'grid', gap: 12 }}>
                {dialog.to === 'shipped' ? <>
                  <Field label={t('Courier')} required error={errs.courier}><input style={inputStyle(!!errs.courier)} value={form.courier} onChange={e => setForm(f => ({ ...f, courier: e.target.value }))} placeholder="India Post, Delhivery, DTDC…" /></Field>
                  <Field label={t('Tracking number (AWB)')} required error={errs.awb}><input style={inputStyle(!!errs.awb)} value={form.awb} onChange={e => setForm(f => ({ ...f, awb: e.target.value }))} /></Field>
                  <Field label={t('Tracking link')} error={errs.url} hint={t('Optional')}><input style={inputStyle(!!errs.url)} value={form.url} onChange={e => setForm(f => ({ ...f, url: e.target.value }))} placeholder="https://" /></Field>
                </> : <>
                  <p style={{ fontSize: 13.5, color: C.muted }}>{t('The buyer gets their money and karma points back. This cannot be undone.')}</p>
                  <Field label={t('Reason (shown to the buyer)')} required error={errs.note}><textarea style={{ ...inputStyle(!!errs.note), minHeight: 70 }} value={form.note} onChange={e => setForm(f => ({ ...f, note: e.target.value }))} /></Field>
                </>}
                <button onClick={confirm} className="btn btn-primary" style={{ background: dialog.to === 'cancelled' ? '#9B1C1C' : undefined }}>{dialog.to === 'shipped' ? t('Mark shipped') : t('Cancel order')}</button>
              </div>
            ) : open && (
              <div style={{ fontSize: 14, display: 'grid', gap: 8 }}>
                <div><strong>{open.ship_to.name}</strong>{open.ship_to.phone ? ` · ${open.ship_to.phone}` : ''}</div>
                <div style={{ color: C.muted }}>{[open.ship_to.line1, open.ship_to.line2, open.ship_to.landmark, `${open.ship_to.city}, ${open.ship_to.state} ${open.ship_to.pincode}`].filter(Boolean).join(', ')}</div>
                <ul style={{ paddingLeft: 18 }}>{open.items.map((i, k) => <li key={k}>{i.title} × {i.qty}</li>)}</ul>
                {open.gift?.is_gift && <div style={{ background: '#FFF6E0', padding: 8, borderRadius: 8 }}>{t('Gift')}: {open.gift.message || '—'} <em>({t('do not put prices in the parcel')})</em></div>}
                {open.delivery_note && <div style={{ background: C.bg2, padding: 8, borderRadius: 8 }}>{t('Note')}: {open.delivery_note}</div>}
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 6 }}>
                  {[...(NEXT_STATUS[open.status] || []), ...(admin && !['delivered', 'cancelled'].includes(open.status) && !NEXT_STATUS[open.status]?.includes('cancelled') ? ['cancelled' as OrderStatus] : [])].map(s => (
                    <button key={s} className="btn btn-ghost" onClick={() => { const o = open; setOpen(null); request(o, s) }}>{t('Move to: {s}', { s: t(STATUS_LABEL[s]) })}</button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  )
}
