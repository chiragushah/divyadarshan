'use client'
// Small building blocks shared by the store, the seller portal and the admin marketplace tab.
import type { ReactNode, CSSProperties } from 'react'

export const C = { crimson: '#8B1A1A', saffron: '#C0570A', gold: '#D4A017', green: '#166534', blue: '#1D4E89', purple: '#6B3FA0', teal: '#0F766E', ink: '#1A0A00', muted: '#6B5B4E', muted2: '#A89B8C', border: '#E8E0D4', bg2: '#F8F4EE' }
export const PALETTE = [C.crimson, C.saffron, C.gold, C.blue, C.green, C.purple, C.teal, '#9A3412']

export const inputStyle = (bad?: boolean): CSSProperties => ({ width: '100%', padding: '9px 11px', borderRadius: 8, border: `1.5px solid ${bad ? '#C62828' : '#00000022'}`, fontSize: 14, background: 'white', fontFamily: 'inherit' })

export function Field({ label, hint, error, required, children, wide }: { label: string; hint?: string; error?: string; required?: boolean; children: ReactNode; wide?: boolean }) {
  return (
    <label style={{ display: 'grid', gap: 5, gridColumn: wide ? '1 / -1' : undefined, fontSize: 13 }}>
      <span style={{ fontWeight: 600, color: C.ink }}>{label}{required && <span style={{ color: '#C62828' }} aria-hidden> *</span>}</span>
      {children}
      {error ? <span role="alert" style={{ color: '#C62828', fontSize: 12.5 }}>{error}</span> : hint ? <span style={{ color: C.muted2, fontSize: 12 }}>{hint}</span> : null}
    </label>
  )
}

export function Section({ n, title, sub, children, done }: { n?: number; title: string; sub?: string; children: ReactNode; done?: boolean }) {
  return (
    <section style={{ background: 'white', border: `1px solid ${C.border}`, borderRadius: 14, padding: 20, marginBottom: 16 }}>
      <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start', marginBottom: 14 }}>
        {n != null && <span aria-hidden style={{ flexShrink: 0, width: 28, height: 28, borderRadius: '50%', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 13, background: done ? C.green : C.crimson, color: 'white' }}>{done ? '✓' : n}</span>}
        <div><h2 style={{ fontSize: 17, fontWeight: 700, color: C.ink, margin: 0 }}>{title}</h2>{sub && <p style={{ fontSize: 13, color: C.muted, margin: '3px 0 0' }}>{sub}</p>}</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 14 }}>{children}</div>
    </section>
  )
}

export function Pill({ children, tone = 'muted' }: { children: ReactNode; tone?: 'muted' | 'green' | 'red' | 'amber' | 'blue' }) {
  const t = { muted: ['#F3EFE9', C.muted], green: ['#E8F5EC', C.green], red: ['#FDECEC', '#9B1C1C'], amber: ['#FFF6E0', '#8A5A00'], blue: ['#E8F0FA', C.blue] }[tone]
  return <span style={{ display: 'inline-block', fontSize: 11.5, fontWeight: 700, padding: '2px 9px', borderRadius: 100, background: t[0], color: t[1], whiteSpace: 'nowrap' }}>{children}</span>
}

export const statusTone = (s: string) => (({ paid: 'blue', packed: 'amber', shipped: 'amber', delivered: 'green', cancelled: 'red', live: 'green', approved: 'green', pending: 'amber', rejected: 'red', suspended: 'red', paused: 'muted', draft: 'muted' } as any)[s] || 'muted')
