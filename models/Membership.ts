import { Schema, model, models } from 'mongoose'

// One record per member (by email). Each paid or granted year adds a period; expires_at is the latest end.
const PeriodSchema = new Schema({
  from: Date, to: Date,
  source: { type: String, enum: ['purchase', 'gift', 'referral', 'admin'], default: 'purchase' },
  order_id: { type: String, default: '' },
  paid_paise: { type: Number, default: 0 },
  note: { type: String, default: '' },
}, { _id: false })

const MembershipSchema = new Schema({
  email:       { type: String, required: true, unique: true, lowercase: true },
  name:        { type: String, default: '' },
  phone:       { type: String, default: '' },
  city:        { type: String, default: '' },
  state:       { type: String, default: '' },
  since:       { type: Date, default: Date.now },
  expires_at:  { type: Date, required: true, index: true },
  periods:     { type: [PeriodSchema], default: [] },
  total_paid_paise: { type: Number, default: 0 },
  follow_up:   { type: String, enum: ['due', 'contacted', 'renewed', 'lapsed'], default: 'due' },   // admin renewals board
  follow_note: { type: String, default: '' },
  reminded_at: { type: Date },
}, { timestamps: true })

// A checkout for one membership year (for yourself or as a gift). Paid through Razorpay, or test mode.
const MembershipOrderSchema = new Schema({
  buyer_email:  { type: String, required: true, lowercase: true, index: true },
  member_email: { type: String, required: true, lowercase: true },
  gift:         { type: Boolean, default: false },
  gift_message: { type: String, default: '' },
  name: String, phone: String, city: String, state: String,
  price_paise:  { type: Number, required: true },
  karma_points: { type: Number, default: 0 },
  karma_paise:  { type: Number, default: 0 },
  total_paise:  { type: Number, required: true },
  method:       { type: String, enum: ['razorpay', 'demo'], default: 'razorpay' },
  status:       { type: String, enum: ['created', 'paid', 'failed', 'cancelled'], default: 'created', index: true },
  razorpay_order_id: { type: String, default: '' },
  razorpay_payment_id: { type: String, default: '' },
  paid_at:      { type: Date },
}, { timestamps: true })

export const Membership: any = models.Membership || model('Membership', MembershipSchema)
export const MembershipOrder: any = models.MembershipOrder || model('MembershipOrder', MembershipOrderSchema)
