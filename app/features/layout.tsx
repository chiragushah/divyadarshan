import type { Metadata } from 'next'
export const metadata: Metadata = {
  title: 'All features and karma points | DivyaDarshanam',
  description: 'Everything DivyaDarshanam does: temple guide, AI yatra planner, panchang, festivals, prasad recipes, Sankalp, Kuldevi, and how karma points and membership work.',
  alternates: { canonical: '/features' },
}
export default function L({ children }: { children: React.ReactNode }) { return children }
