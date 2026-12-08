// Booking and shopping partners. Every outbound link goes through /go/<partner>, which records the click and,
// when a partnership is live (Admin → Partners), adds our affiliate tracking. Prices never change for the user.

export type PartnerCat = 'flights' | 'trains' | 'buses' | 'hotels' | 'groceries'
export type Ctx = { from?: string; to?: string; q?: string }
export interface Partner { id: string; name: string; cat: PartnerCat; url: (c: Ctx) => string }

const e = encodeURIComponent
export const PARTNERS: Partner[] = [
  { id: 'makemytrip-flights', name: 'MakeMyTrip', cat: 'flights', url: () => 'https://www.makemytrip.com/flights/' },
  { id: 'ixigo-flights',      name: 'ixigo',      cat: 'flights', url: () => 'https://www.ixigo.com/flights' },
  { id: 'cleartrip-flights',  name: 'Cleartrip',  cat: 'flights', url: () => 'https://www.cleartrip.com/flights' },
  { id: 'irctc',              name: 'IRCTC',      cat: 'trains',  url: () => 'https://www.irctc.co.in/nget/train-search' },
  { id: 'ixigo-trains',       name: 'ixigo',      cat: 'trains',  url: () => 'https://www.ixigo.com/trains' },
  { id: 'redbus',             name: 'redBus',     cat: 'buses',   url: () => 'https://www.redbus.in/' },
  { id: 'abhibus',            name: 'AbhiBus',    cat: 'buses',   url: () => 'https://www.abhibus.com/' },
  { id: 'booking',            name: 'Booking.com', cat: 'hotels', url: c => `https://www.booking.com/searchresults.html?ss=${e((c.to || '') + ', India')}` },
  { id: 'makemytrip-hotels',  name: 'MakeMyTrip', cat: 'hotels',  url: () => 'https://www.makemytrip.com/hotels/' },
  { id: 'agoda',              name: 'Agoda',      cat: 'hotels',  url: () => 'https://www.agoda.com/' },
  { id: 'blinkit',            name: 'Blinkit',    cat: 'groceries', url: c => `https://blinkit.com/s/?q=${e(c.q || '')}` },
  { id: 'bigbasket',          name: 'BigBasket',  cat: 'groceries', url: c => `https://www.bigbasket.com/ps/?q=${e(c.q || '')}` },
  { id: 'zepto',              name: 'Zepto',      cat: 'groceries', url: c => `https://www.zeptonow.com/search?query=${e(c.q || '')}` },
  { id: 'instamart',          name: 'Swiggy Instamart', cat: 'groceries', url: c => `https://www.swiggy.com/instamart/search?query=${e(c.q || '')}` },
  { id: 'amazon',             name: 'Amazon',     cat: 'groceries', url: c => `https://www.amazon.in/s?k=${e(c.q || '')}` },
  { id: 'jiomart',            name: 'JioMart',    cat: 'groceries', url: c => `https://www.jiomart.com/search/${e(c.q || '')}` },
]
export const partnerById = (id: string) => PARTNERS.find(p => p.id === id)
export const CAT_LABEL: Record<PartnerCat, string> = { flights: 'Flights', trains: 'Trains', buses: 'Buses', hotels: 'Hotels', groceries: 'Groceries' }

/** Where on the site a link was shown. */
export const SOURCES = ['plan', 'temple', 'puja-plan', 'recipe'] as const
export type Source = typeof SOURCES[number]

/** The tracked link to put in an <a href>. */
export function goLink(id: string, src: Source, c: Ctx = {}) {
  const p = new URLSearchParams({ src })
  if (c.from) p.set('from', c.from.slice(0, 80))
  if (c.to) p.set('to', c.to.slice(0, 80))
  if (c.q) p.set('q', c.q.slice(0, 80))
  return `/go/${id}?${p.toString()}`
}

/** Applies a live partnership's tracking to the partner's own address.
 *  link_template wraps it (an affiliate network deeplink, with {url} for the encoded address);
 *  url_param adds a parameter such as "tag=divyadarsha-21". */
export function withTracking(url: string, deal?: { link_template?: string; url_param?: string } | null) {
  if (!deal) return url
  if (deal.link_template && deal.link_template.includes('{url}')) return deal.link_template.replace('{url}', encodeURIComponent(url))
  if (deal.url_param && /^[\w.-]+=[\w.%-]+$/.test(deal.url_param)) return url + (url.includes('?') ? '&' : '?') + deal.url_param
  return url
}

export const DEAL_STAGES = ['prospect', 'applied', 'approved', 'live', 'paused'] as const
export type DealStage = typeof DEAL_STAGES[number]
export const DEAL_STAGE_LABEL: Record<DealStage, string> = { prospect: 'Prospect', applied: 'Applied', approved: 'Approved', live: 'Live (earning)', paused: 'Paused' }
