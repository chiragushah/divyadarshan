'use client'
import { useState } from 'react'
import Link from 'next/link'
import { Minus, Plus, ShoppingBasket } from 'lucide-react'
import toast from 'react-hot-toast'
import { useT } from '@/lib/i18n/client'
import { addToCart, useCart, type CartLine } from './cart'
import { C } from './ui'

export default function AddToBasket({ item, stock }: { item: Omit<CartLine, 'qty'>; stock: number }) {
  const t = useT()
  const [qty, setQty] = useState(1)
  const cart = useCart()
  const have = cart.find(l => l.slug === item.slug)?.qty ?? 0
  const max = Math.max(0, Math.min(20, stock) - have)
  const btn = { width: 34, height: 34, borderRadius: 8, border: '1px solid #00000022', background: 'white', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }
  return (
    <div style={{ marginTop: 16 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }} role="group" aria-label={t('Quantity')}>
          <button style={btn} onClick={() => setQty(q => Math.max(1, q - 1))} aria-label={t('Fewer')}><Minus size={15} /></button>
          <strong style={{ minWidth: 22, textAlign: 'center' }}>{qty}</strong>
          <button style={btn} onClick={() => setQty(q => Math.min(max || 1, q + 1))} aria-label={t('More')}><Plus size={15} /></button>
        </div>
        <button disabled={!max} onClick={() => { addToCart(item, Math.min(qty, max)); toast.success(t('Added to your basket')) }}
          style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '11px 20px', borderRadius: 10, border: 'none', background: max ? C.crimson : '#ccc', color: 'white', fontWeight: 700, fontSize: 15, cursor: max ? 'pointer' : 'not-allowed' }}>
          <ShoppingBasket size={17} /> {max ? t('Add to basket') : t('Out of stock')}
        </button>
        {have > 0 && <Link href="/shop/cart" style={{ fontSize: 14, color: C.crimson, fontWeight: 700 }}>{t('In your basket: {n} · Check out', { n: have })}</Link>}
      </div>
      {stock > 0 && stock <= 5 && <p style={{ fontSize: 12.5, color: '#9B1C1C', marginTop: 6 }}>{t('Only {n} left', { n: stock })}</p>}
    </div>
  )
}
