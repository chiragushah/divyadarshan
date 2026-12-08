'use client'
import Link from 'next/link'
import { Crown } from 'lucide-react'
import { useT } from '@/lib/i18n/client'

/** Shown where a member benefit is needed: the reason, and a link to join. */
export default function UpgradeNote({ message, compact }: { message?: string; compact?: boolean }) {
  const t = useT()
  return (
    <div role="note" style={{ display: 'flex', gap: 10, alignItems: compact ? 'center' : 'flex-start', flexWrap: 'wrap', background: '#FFF8E7', border: '1px solid #F0DDA8', color: '#5C4200', borderRadius: 12, padding: compact ? '8px 12px' : '12px 14px', fontSize: 14, lineHeight: 1.55 }}>
      <Crown size={18} color="#B7791F" style={{ flexShrink: 0, marginTop: compact ? 0 : 2 }} />
      <span style={{ flex: 1, minWidth: 200 }}>{message || t('This is a member benefit.')}</span>
      <Link href="/membership" style={{ fontWeight: 700, color: '#8B1A1A', whiteSpace: 'nowrap' }}>{t('Become a member, ₹499 a year')}</Link>
    </div>
  )
}
