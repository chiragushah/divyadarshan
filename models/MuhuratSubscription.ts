import { Schema, model, models } from 'mongoose'

// One row per phone number that opted in to WhatsApp muhurat messages.
const S = new Schema({
  user_email: { type: String, required: true, lowercase: true, index: true },
  phone:      { type: String, required: true, unique: true },   // E.164 digits, e.g. 919833172357
  city:       { type: String, default: 'Mumbai' },
  digest:     { type: Boolean, default: true },                 // morning summary
  alerts:     { type: Boolean, default: false },                // "muhurat starting now"
  active:     { type: Boolean, default: true },
  consent_at: { type: Date, default: Date.now },
  last_digest_date: { type: String, default: '' },              // YYYY-MM-DD (IST)
  sent_alert_keys:  { type: [String], default: [] },            // de-duplication, trimmed per day
  last_error: { type: String, default: '' },
}, { timestamps: true })

export const MuhuratSubscription: any = models.MuhuratSubscription || model("MuhuratSubscription", S)
