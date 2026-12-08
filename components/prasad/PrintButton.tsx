'use client'
import { Printer } from 'lucide-react'
import { useT } from '@/lib/i18n/client'

export default function PrintButton() {
  const t = useT()
  return (
    <button className="btn btn-primary no-print" onClick={() => window.print()} style={{ display: 'inline-flex', gap: 7, alignItems: 'center' }}>
      <Printer size={16} /> {t('Print or save as PDF')}
    </button>
  )
}
