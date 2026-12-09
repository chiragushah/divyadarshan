import type { Metadata } from 'next'
import YuktChat from '@/components/yukt/YuktChat'

export const metadata: Metadata = { title: 'Ask Yukt | DivyaDarshanam', robots: { index: false } }

export default function YuktPage() {
  return (
    <div style={{ maxWidth: 820, margin: '0 auto', padding: '16px 12px' }}>
      <div style={{ height: 'calc(100vh - 140px)', minHeight: 480, borderRadius: 20, overflow: 'hidden', border: '1px solid #F0E2CF', boxShadow: '0 10px 40px #7A2E0E14' }}>
        <YuktChat />
      </div>
    </div>
  )
}
