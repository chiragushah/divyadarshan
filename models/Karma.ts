import mongoose from 'mongoose'

// One row per point award. The unique index makes each (person, action, ref) count only once,
// so refreshing a page or repeating an action never earns twice.
const KarmaEventSchema = new mongoose.Schema({
  user_email: { type: String, required: true, lowercase: true, index: true },
  action:     { type: String, required: true },
  ref:        { type: String, required: true },   // what it was for: a date, a temple slug, a recipe…
  points:     { type: Number, required: true },
  label:      { type: String, default: '' },      // shown in the activity list
  day:        { type: String, required: true },   // YYYY-MM-DD in IST, for daily caps and streaks
}, { timestamps: true })

KarmaEventSchema.index({ user_email: 1, action: 1, ref: 1 }, { unique: true })
KarmaEventSchema.index({ user_email: 1, day: 1 })
KarmaEventSchema.index({ createdAt: -1 })

export const KarmaEvent: any = mongoose.models.KarmaEvent || mongoose.model('KarmaEvent', KarmaEventSchema)
