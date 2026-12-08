import { Schema, model, models, Model } from 'mongoose'

// "Remind me" on a festival: one row per person per festival. last_sent_for holds the date (YYYY-MM-DD) last emailed for.
const FestivalReminderSchema = new Schema({
  user_email:    { type: String, required: true, lowercase: true, index: true },
  user_id:       String,
  festival_slug: { type: String, required: true },
  days_before:   { type: Number, default: 1, min: 0, max: 30 },
  last_sent_for: { type: String, default: '' },
}, { timestamps: true })
FestivalReminderSchema.index({ user_email: 1, festival_slug: 1 }, { unique: true })

export const FestivalReminder: Model<any> = models.FestivalReminder || model('FestivalReminder', FestivalReminderSchema)
