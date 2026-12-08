import { Schema, model, models, Document, Types } from 'mongoose'

export interface ISankalp extends Document {
  user_id?: Types.ObjectId
  user_email?: string
  user_name?: string
  intention: string
  deity: string
  category: string
  timeline: string
  temple_slug?: string
  temple_name?: string
  gratitude_yatra: boolean
  privacy: 'private' | 'anonymous' | 'public'
  status: 'active' | 'fulfilled' | 'released'
  fulfilled_note?: string
  fulfilled_at?: Date
  prayers?: number
  reports?: number
  hidden?: boolean
  createdAt: Date
}

const SankalpSchema = new Schema<ISankalp>({
  user_id:        { type: Schema.Types.ObjectId, ref: 'User' },
  user_email:     { type: String, default: '' },
  user_name:      { type: String, default: 'Anonymous Pilgrim' },
  intention:      { type: String, required: true },
  deity:          { type: String, required: true },
  category:       { type: String, default: '' },
  timeline:       { type: String, default: '' },
  temple_slug:    { type: String, default: '' },
  temple_name:    { type: String, default: '' },
  gratitude_yatra:{ type: Boolean, default: false },
  privacy:        { type: String, enum: ['private','anonymous','public'], default: 'private' },
  status:         { type: String, enum: ['active','fulfilled','released'], default: 'active' },
  fulfilled_note: { type: String, default: '' },
  fulfilled_at:   { type: Date },
  prayers:        { type: Number, default: 0 },   // "I prayed for this" taps on the Sankalp wall
  reports:        { type: Number, default: 0 },   // reports from readers; hidden from the wall at 3
  hidden:         { type: Boolean, default: false },
}, { timestamps: true })

export const Sankalp = models.Sankalp || model<ISankalp>('Sankalp', SankalpSchema)
