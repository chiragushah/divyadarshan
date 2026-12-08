import { Schema, model, models, Model } from 'mongoose'
import { CATEGORIES, ORDER_STATUSES, VENDOR_STATUSES, PRODUCT_STATUSES, DEFAULT_COMMISSION_PCT } from '@/lib/shop/config'

// ── Seller (vendor) ────────────────────────────────────────────────────────
const VendorSchema = new Schema({
  user_email:    { type: String, required: true, lowercase: true, unique: true },
  business_name: { type: String, required: true, trim: true },
  slug:          { type: String, required: true, unique: true },
  owner_name:    { type: String, required: true, trim: true },
  phone:         { type: String, required: true },
  email:         { type: String, required: true, lowercase: true },
  business_type: { type: String, enum: ['shop', 'temple_store', 'manufacturer', 'artisan', 'trust'], default: 'shop' },
  gstin:         { type: String, default: '' },
  years_in_business: { type: Number, default: 0 },
  address:       { line1: String, line2: String, city: String, state: String, pincode: String },
  ships_to:      { type: String, enum: ['all_india', 'state', 'city'], default: 'all_india' },
  dispatch_days: { type: Number, default: 2 },
  categories:    [{ type: String, enum: CATEGORIES }],
  about:         { type: String, default: '' },
  temple_link:   { type: String, default: '' },   // temple slug for a temple's own store
  status:        { type: String, enum: VENDOR_STATUSES, default: 'pending', index: true },
  commission_pct:{ type: Number, default: DEFAULT_COMMISSION_PCT },
  review_note:   { type: String, default: '' },
  agreed_terms_at: { type: Date },
}, { timestamps: true })

// ── Product ────────────────────────────────────────────────────────────────
const ProductSchema = new Schema({
  vendor_id:   { type: Schema.Types.ObjectId, ref: 'ShopVendor', required: true, index: true },
  vendor_name: { type: String, default: '' },
  title:       { type: String, required: true, trim: true },
  title_hi:    { type: String, default: '' },
  slug:        { type: String, required: true, unique: true },
  category:    { type: String, enum: CATEGORIES, required: true, index: true },
  short:       { type: String, default: '' },             // one line for cards
  description: { type: String, default: '' },
  description_hi: { type: String, default: '' },
  contents:    [String],                                   // what is in the box
  images:      [String],
  price_paise: { type: Number, required: true, min: 100 },
  mrp_paise:   { type: Number, default: 0 },
  stock:       { type: Number, default: 0, min: 0 },
  weight_g:    { type: Number, default: 0 },
  festivals:   [String],                                   // festival slugs
  deities:     [String],
  tags:        [String],
  karma_eligible: { type: Boolean, default: true },
  status:      { type: String, enum: PRODUCT_STATUSES, default: 'pending', index: true },
  review_note: { type: String, default: '' },
  approved_at: { type: Date },                             // cleared when the name, text or photos change
  sold:        { type: Number, default: 0 },
}, { timestamps: true })
ProductSchema.index({ title: 'text', short: 'text', tags: 'text' })

// ── Checkout: one payment that may cover parcels from several sellers ─────
const CheckoutSchema = new Schema({
  user_email:  { type: String, required: true, lowercase: true, index: true },
  order_ids:   [{ type: Schema.Types.ObjectId, ref: 'ShopOrder' }],
  items_paise: Number, shipping_paise: Number, karma_points: { type: Number, default: 0 }, karma_paise: { type: Number, default: 0 },
  total_paise: Number,
  method:      { type: String, enum: ['razorpay', 'demo'], default: 'razorpay' },
  razorpay_order_id: { type: String, index: true },
  razorpay_payment_id: String,
  status:      { type: String, enum: ['created', 'paid', 'failed', 'cancelled'], default: 'created', index: true },
}, { timestamps: true })

// ── Order: one seller's parcel ───────────────────────────────────────────
const OrderSchema = new Schema({
  number:      { type: String, required: true, unique: true },   // DD-2612-AB12
  checkout_id: { type: Schema.Types.ObjectId, ref: 'ShopCheckout', index: true },
  user_email:  { type: String, required: true, lowercase: true, index: true },
  vendor_id:   { type: Schema.Types.ObjectId, ref: 'ShopVendor', required: true, index: true },
  vendor_name: String,
  items: [{ product_id: Schema.Types.ObjectId, slug: String, title: String, image: String, category: String, price_paise: Number, qty: Number }],
  items_paise: Number, shipping_paise: Number,
  karma_points: { type: Number, default: 0 }, karma_paise: { type: Number, default: 0 },   // share of the karma discount (paid by DivyaDarshanam)
  total_paise: Number,                                                                   // what the buyer paid for this parcel
  commission_pct: Number, commission_paise: Number,
  vendor_payout_paise: Number,                                                           // items + shipping − commission
  ship_to: { name: String, phone: String, line1: String, line2: String, landmark: String, city: String, state: String, pincode: String },
  delivery_note: String,
  gift: { is_gift: Boolean, message: String },
  status: { type: String, enum: ORDER_STATUSES, default: 'placed', index: true },
  tracking: { courier: String, awb: String, url: String },
  history: [{ status: String, at: Date, by: String, note: String }],
  demo: { type: Boolean, default: false },
}, { timestamps: true })
OrderSchema.index({ vendor_id: 1, status: 1, createdAt: -1 })

export const ShopVendor:   Model<any> = models.ShopVendor   || model('ShopVendor', VendorSchema)
export const ShopProduct:  Model<any> = models.ShopProduct  || model('ShopProduct', ProductSchema)
export const ShopCheckout: Model<any> = models.ShopCheckout || model('ShopCheckout', CheckoutSchema)
export const ShopOrder:    Model<any> = models.ShopOrder    || model('ShopOrder', OrderSchema)
