import { Schema, model, models } from 'mongoose'

// Each pilgrim's invite code, and one row per person who joined through it.
const ReferralCodeSchema = new Schema({
  email: { type: String, required: true, unique: true, lowercase: true },
  code:  { type: String, required: true, unique: true, uppercase: true },
}, { timestamps: true })

const ReferralSchema = new Schema({
  code:           { type: String, required: true, uppercase: true, index: true },
  referrer_email: { type: String, required: true, lowercase: true, index: true },
  referee_email:  { type: String, required: true, lowercase: true, unique: true },   // a person can be referred once
  rewarded:       { type: Boolean, default: false },      // the referrer got the join reward (monthly limit applies)
  member_reward:  { type: Boolean, default: false },      // the referrer got the reward for the friend becoming a member
}, { timestamps: true })

export const ReferralCode: any = models.ReferralCode || model('ReferralCode', ReferralCodeSchema)
export const Referral: any = models.Referral || model('Referral', ReferralSchema)
