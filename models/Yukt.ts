import { Schema, model, models } from 'mongoose'

// One question and answer, kept 90 days so the team can check Yukt's answers.
const YuktLogSchema = new Schema({
  email:     { type: String, lowercase: true, index: true },
  q:         { type: String, required: true },
  a:         String,
  tools:     [String],
  lang:      { type: String, default: 'en' },
  voice:     { type: Boolean, default: false },   // asked by speaking
  ms:        Number,
  provider:  String,
  ok:        { type: Boolean, default: true },
  day:       { type: String, index: true },
  rating:    { type: Number, default: 0 },          // 1 helpful, -1 not helpful
  feedback:  String,
  review:    { type: String, default: '' },         // '' | new | reviewing | fixed | wont_fix
  review_note: String,
  createdAt: { type: Date, default: Date.now, expires: 60 * 60 * 24 * 90 },
})

// Settings the team can change from the admin portal (one document).
const YuktSettingsSchema = new Schema({
  key:            { type: String, default: 'main', unique: true },
  enabled:        { type: Boolean, default: true },
  greeting_en:    String,
  greeting_hi:    String,
  free_daily:     { type: Number, default: 20 },
  member_daily:   { type: Number, default: 150 },
  web_search:     { type: Boolean, default: true },
  voice_pitch:    { type: Number, default: 1.45 },
  voice_rate:     { type: Number, default: 1.02 },
  cloud_voice:    { type: Boolean, default: true },   // use the cloned voice when the voice service is set up
  speak_free_daily:   { type: Number, default: 6 },
  speak_member_daily: { type: Number, default: 60 },
  extra_rules:    String,
  updated_by:     String,
}, { timestamps: true })

// Counts spoken answers per person per day (cloned voice costs money per clip).
const YuktSpeakSchema = new Schema({ email: { type: String, index: true }, day: { type: String, index: true }, n: { type: Number, default: 0 }, createdAt: { type: Date, default: Date.now, expires: 60 * 60 * 24 * 3 } })
YuktSpeakSchema.index({ email: 1, day: 1 }, { unique: true })
export const YuktSpeak: any = models.YuktSpeak || model('YuktSpeak', YuktSpeakSchema)
export const YuktLog: any = models.YuktLog || model('YuktLog', YuktLogSchema)
export const YuktSettings: any = models.YuktSettings || model('YuktSettings', YuktSettingsSchema)

export const YUKT_DEFAULTS = {
  enabled: true,
  greeting_en: 'Namaste! I am Yukt. Ask me about any temple, festival, today’s panchang, a prasad recipe, or your karma points. You can type, or tap the mic and speak.',
  greeting_hi: 'नमस्ते! मैं युक्त हूँ। किसी भी मंदिर, पर्व, आज के पंचांग, प्रसाद की विधि या अपने कर्म अंकों के बारे में पूछिए। लिखकर पूछें, या माइक दबाकर बोलें।',
  free_daily: 20, member_daily: 150, web_search: true, voice_pitch: 1.45, voice_rate: 1.02, cloud_voice: true, speak_free_daily: 6, speak_member_daily: 60, extra_rules: '',
}
export async function yuktSettings() {
  const s = await YuktSettings.findOne({ key: 'main' }).lean().catch(() => null)
  return { ...YUKT_DEFAULTS, ...(s || {}) }
}
