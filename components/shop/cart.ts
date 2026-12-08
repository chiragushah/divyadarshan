'use client'
// Pooja Store basket, kept in this browser (localStorage). Prices are re-checked on the server at checkout.
import { useEffect, useState } from 'react'

export interface CartLine { slug: string; qty: number; title: string; image: string; price_paise: number; vendor_name: string; karma_eligible: boolean }
const KEY = 'dd_cart_v1'
const EVT = 'dd-cart'

export function readCart(): CartLine[] {
  try { const v = JSON.parse(localStorage.getItem(KEY) || '[]'); return Array.isArray(v) ? v : [] } catch { return [] }
}
export function writeCart(lines: CartLine[]) {
  try { localStorage.setItem(KEY, JSON.stringify(lines)) } catch {}
  window.dispatchEvent(new Event(EVT))
}
export function addToCart(line: Omit<CartLine, 'qty'>, qty = 1) {
  const lines = readCart()
  const ex = lines.find(l => l.slug === line.slug)
  if (ex) ex.qty = Math.min(20, ex.qty + qty); else lines.push({ ...line, qty: Math.min(20, qty) })
  writeCart(lines)
}
export function setQty(slug: string, qty: number) {
  writeCart(readCart().map(l => (l.slug === slug ? { ...l, qty: Math.max(1, Math.min(20, qty)) } : l)))
}
export function removeLine(slug: string) { writeCart(readCart().filter(l => l.slug !== slug)) }
export function clearCart() { writeCart([]) }

export function useCart() {
  const [lines, setLines] = useState<CartLine[]>([])
  useEffect(() => {
    const sync = () => setLines(readCart())
    sync()
    window.addEventListener(EVT, sync); window.addEventListener('storage', sync)
    return () => { window.removeEventListener(EVT, sync); window.removeEventListener('storage', sync) }
  }, [])
  return lines
}
