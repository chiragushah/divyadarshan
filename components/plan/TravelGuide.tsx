'use client'
import { Plane, TrainFront } from 'lucide-react'
import { useT } from '@/lib/i18n/client'

// Fixed, checked booking facts (not written by the AI). Sources: IRCTC rules as reported in 2026 business press, and adanione.com (Adani Rewards).
const card = (accent: string, bg: string, border: string) => ({ border: `1.5px solid ${border}`, borderLeft: `4px solid ${accent}`, borderRadius: 10, background: bg, padding: '14px 18px', marginTop: 16 } as const)

export default function TravelGuide({ mode }: { mode: string }) {
  const t = useT()
  const train = mode === 'Train' || mode === 'Mixed', flight = mode === 'Flight' || mode === 'Mixed'
  if (!train && !flight) return null
  const li = (s: string) => <li key={s} style={{ fontSize: 14, lineHeight: 1.65, marginBottom: 6 }}>{s}</li>
  return (
    <div>
      {train && (
        <div style={card('#1D4ED8', '#F0F7FF', '#BFDBFE')}>
          <div style={{ fontWeight: 700, color: '#1E3A8A', marginBottom: 8, display: 'flex', gap: 6, alignItems: 'center' }}><TrainFront size={15} /> {t('Booking your train')}</div>
          <ul style={{ paddingLeft: 18, color: '#1E3A5F' }}>
            {[
              t('Reservations open 60 days before the journey date, not counting the travel day. Booking for a date generally opens at 8:00 AM on IRCTC.'),
              t('Busy pilgrimage dates fill within minutes of opening, so set a reminder for 8:00 AM, 60 days before.'),
              t('Tatkal opens one day before departure (counted from the train\'s starting station): 10:00 AM for AC classes and 11:00 AM for non-AC classes. A seat is not guaranteed.'),
              t('Link and verify your Aadhaar on IRCTC before booking day. Booking on the opening day and online Tatkal need Aadhaar verification.'),
              t('Platform numbers are set by the railway and often change, so check the station board, NTES or the IRCTC app on the day.'),
              t('Rules change from time to time. Confirm on the IRCTC app or website before you book.'),
            ].map(li)}
          </ul>
        </div>
      )}
      {flight && (
        <div style={card('#0F766E', '#F0FDFA', '#99F6E4')}>
          <div style={{ fontWeight: 700, color: '#115E59', marginBottom: 8, display: 'flex', gap: 6, alignItems: 'center' }}><Plane size={15} /> {t('Flying from an Adani airport? Use the Adani One app')}</div>
          <ul style={{ paddingLeft: 18, color: '#134E4A' }}>
            {[
              t('Adani One is the app for Adani-run airports. It covers lounge booking, parking, duty free, food orders and flight status, with the services varying by airport.'),
              t('Adani Rewards is a membership based on what you spend at the airport in a year, not a points balance. Classic is the default, Silver starts at ₹3,000 of spend and Gold at ₹15,000.'),
              t('Silver gets 1 lounge visit a year and 5% off at airport outlets (up to ₹5,000 a year). Gold gets 4 lounge visits a year and 10% off (up to ₹10,000 a year). Check the app for how each benefit is given.'),
              t('Food, shopping, duty free, lounge, parking and cabs at the airport count towards your spend. Flight tickets and hotel bookings do not. Offline purchases count only when you give your mobile number or Rewards QR.'),
              t('Lounges are available at participating airports only, so check the app for your airport.'),
              t('Fast Track Security is a paid add-on and also a Silver and Gold benefit, at Mumbai, Navi Mumbai, Ahmedabad, Jaipur, Lucknow, Mangaluru, Guwahati and Thiruvananthapuram.'),
              t('Tiers and benefits can change. Check the app for the current offer.'),
            ].map(li)}
          </ul>
        </div>
      )}
    </div>
  )
}
