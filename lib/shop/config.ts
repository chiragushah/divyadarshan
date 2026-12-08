// Pooja Store (marketplace) rules in one place. Shared by server and browser code.

export const CATEGORIES = [
  'Puja samagri', 'Puja thali & kits', 'Idols & murtis', 'Diyas & lamps', 'Incense & dhoop',
  'Flowers & garlands', 'Prasad & sweets', 'Malas & rudraksha', 'Books & pothi', 'Puja clothing',
] as const
export type Category = typeof CATEGORIES[number]

/** Karma at checkout: 100 points = ₹10, for at most 20% of the items' value. */
export const PAISE_PER_POINT = 10
export const MAX_REDEEM_PCT = 20
export const MIN_REDEEM_POINTS = 100

/** Points earned on a paid order: 1 for every ₹10 spent (after the karma discount), at most 200 per order. */
export const EARN_PER_RUPEES = 10
export const EARN_CAP_PER_ORDER = 200

/** Delivery: ₹50 per seller's parcel, free when that seller's items come to ₹499 or more. */
export const SHIPPING_PAISE = 5000
export const FREE_SHIPPING_FROM_PAISE = 49900

export const DEFAULT_COMMISSION_PCT = 12

export const ORDER_STATUSES = ['placed', 'paid', 'packed', 'shipped', 'delivered', 'cancelled'] as const
export type OrderStatus = typeof ORDER_STATUSES[number]
/** Board columns for sellers and admin; 'placed' (payment not finished) is not a working column. */
export const BOARD_COLUMNS: OrderStatus[] = ['paid', 'packed', 'shipped', 'delivered']
export const STATUS_LABEL: Record<OrderStatus, string> = {
  placed: 'Awaiting payment', paid: 'New order', packed: 'Packed', shipped: 'Shipped', delivered: 'Delivered', cancelled: 'Cancelled',
}
/** Which moves a seller may make. Admin may also cancel. */
export const NEXT_STATUS: Record<OrderStatus, OrderStatus[]> = {
  placed: [], paid: ['packed', 'cancelled'], packed: ['shipped', 'paid'], shipped: ['delivered'], delivered: [], cancelled: [],
}

export const VENDOR_STATUSES = ['pending', 'approved', 'rejected', 'suspended'] as const
export const PRODUCT_STATUSES = ['draft', 'pending', 'live', 'rejected', 'paused'] as const

export const rupees = (paise: number) => '₹' + (Math.round(paise) / 100).toLocaleString('en-IN', { minimumFractionDigits: paise % 100 ? 2 : 0, maximumFractionDigits: 2 })
export const pointsValuePaise = (points: number) => points * PAISE_PER_POINT

/** Most points usable on an order with this items value, given the person's balance. */
export function maxRedeemablePoints(itemsPaise: number, balance: number) {
  const byCap = Math.floor((itemsPaise * MAX_REDEEM_PCT) / 100 / PAISE_PER_POINT)
  return Math.max(0, Math.min(byCap, balance))
}

export const PHONE_RE = /^[6-9]\d{9}$/
export const PINCODE_RE = /^[1-9]\d{5}$/
export const GSTIN_RE = /^\d{2}[A-Z]{5}\d{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/

export const slugify = (s: string) => s.toLowerCase().normalize('NFKD').replace(/[^\w\s-]/g, '').trim().replace(/[\s_]+/g, '-').replace(/-+/g, '-').slice(0, 70)

export const STATES = ['Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh', 'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka', 'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal', 'Andaman & Nicobar Islands', 'Chandigarh', 'Dadra & Nagar Haveli and Daman & Diu', 'Delhi', 'Jammu & Kashmir', 'Ladakh', 'Lakshadweep', 'Puducherry']
