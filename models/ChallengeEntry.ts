import { Schema, model, models } from 'mongoose'

// A pilgrim who joined a festival challenge, and whether its reward has been given.
const ChallengeEntrySchema = new Schema({
  email:      { type: String, required: true, lowercase: true },
  challenge:  { type: String, required: true },
  completed_at: { type: Date },
  reward:     { type: Number, default: 0 },
}, { timestamps: true })
ChallengeEntrySchema.index({ email: 1, challenge: 1 }, { unique: true })

export const ChallengeEntry: any = models.ChallengeEntry || model('ChallengeEntry', ChallengeEntrySchema)
