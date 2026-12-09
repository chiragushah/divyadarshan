// Server side of Yukt's cloned voice. The key and voice id live only in Vercel settings.
import { YuktSpeak } from '@/models/Yukt'
import { istDay } from '@/lib/karma'

export const cloudVoiceReady = () => !!(process.env.ELEVENLABS_API_KEY && process.env.YUKT_VOICE_ID)

export async function speakAllowance(email: string, member: boolean, s: any) {
  const limit = member ? s.speak_member_daily : s.speak_free_daily
  const row = await YuktSpeak.findOne({ email, day: istDay() }).lean().catch(() => null)
  return { limit, used: row?.n || 0, left: Math.max(0, limit - (row?.n || 0)) }
}

/** Plain text for the voice: no markdown, no links, short. */
export function speechText(t: string) {
  return String(t).replace(/\*\*(.+?)\*\*/g, '$1').replace(/https?:\/\/\S+/g, '').replace(/^\s*[-•*]\s+/gm, '').replace(/[#_`]/g, '').replace(/\s+\n/g, '\n').trim().slice(0, 700)
}

export async function synthesise(text: string): Promise<{ ok: true; audio: ArrayBuffer } | { ok: false; status: number }> {
  const r = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${encodeURIComponent(process.env.YUKT_VOICE_ID!)}?output_format=mp3_44100_64`, {
    method: 'POST',
    headers: { 'xi-api-key': process.env.ELEVENLABS_API_KEY!, 'Content-Type': 'application/json', Accept: 'audio/mpeg' },
    body: JSON.stringify({ text, model_id: process.env.YUKT_VOICE_MODEL || 'eleven_v3' }),
    signal: AbortSignal.timeout(30000),
  })
  if (!r.ok) { console.error('Yukt voice failed', r.status, (await r.text()).slice(0, 200)); return { ok: false, status: r.status } }
  return { ok: true, audio: await r.arrayBuffer() }
}
