import { Schema, model, models } from 'mongoose'

// One row per click on a booking or shopping partner link (no personal data beyond the signed-in email, if any).
const PartnerClickSchema = new Schema({
  partner: { type: String, required: true, index: true },
  cat:     { type: String, required: true, index: true },
  src:     { type: String, required: true },
  to:      String,
  q:       String,
  email:   { type: String, lowercase: true },
  day:     { type: String, index: true },       // YYYY-MM-DD in IST
  tracked: { type: Boolean, default: false },   // an affiliate code was added
}, { timestamps: true })

// A partnership being set up or running, and what it has earned.
const PartnerDealSchema = new Schema({
  partner:        { type: String, required: true, unique: true },
  stage:          { type: String, default: 'prospect' },
  network:        String,                        // e.g. Cuelinks, vCommission, Admitad, direct
  commission_type:{ type: String, default: 'percent' },   // percent | per_order
  commission:     Number,                        // % or ₹ per order
  cookie_days:    Number,
  link_template:  String,
  url_param:      String,
  contact_name:   String,
  contact_email:  String,
  contact_phone:  String,
  notes:          String,
  earnings:       [{ month: String, amount_paise: Number, orders: Number, _id: false }],
  history:        [{ at: Date, by: String, stage: String, note: String, _id: false }],
}, { timestamps: true })

export const PartnerClick: any = models.PartnerClick || model('PartnerClick', PartnerClickSchema)
export const PartnerDeal: any = models.PartnerDeal || model('PartnerDeal', PartnerDealSchema)
