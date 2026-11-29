// Thin client for the official WhatsApp Business Cloud API (Meta).
// Env: WHATSAPP_TOKEN (permanent system-user token), WHATSAPP_PHONE_ID, WHATSAPP_API_VERSION (default v21.0),
//      WHATSAPP_TEMPLATE_DIGEST, WHATSAPP_TEMPLATE_ALERT, WHATSAPP_TEMPLATE_LANG (default en)
// With no credentials set it runs in dry-run mode: nothing is sent, the message is only returned.

export const waConfigured = () => !!(process.env.WHATSAPP_TOKEN && process.env.WHATSAPP_PHONE_ID)

export interface WaResult { ok: boolean; dryRun?: boolean; id?: string; error?: string }

/** Template params must be single-line: no newlines, tabs, or 4+ spaces. */
const clean = (s: string) => String(s).replace(/[\r\n\t]+/g, ' ').replace(/ {2,}/g, ' ').trim().slice(0, 200) || '-'

export function normalisePhone(raw: string, defaultCc = '91'): string | null {
  let d = String(raw || '').replace(/[^\d]/g, '')
  if (d.length === 10) d = defaultCc + d
  else if (d.length === 11 && d.startsWith('0')) d = defaultCc + d.slice(1)
  return /^\d{11,15}$/.test(d) ? d : null
}

export async function sendTemplate(to: string, template: string, params: string[]): Promise<WaResult> {
  const body = {
    messaging_product: 'whatsapp',
    to,
    type: 'template',
    template: {
      name: template,
      language: { code: process.env.WHATSAPP_TEMPLATE_LANG || 'en' },
      components: [{ type: 'body', parameters: params.map(p => ({ type: 'text', text: clean(p) })) }],
    },
  }
  if (!waConfigured()) { console.log('[whatsapp dry-run]', JSON.stringify(body)); return { ok: true, dryRun: true } }
  try {
    const r = await fetch(`https://graph.facebook.com/${process.env.WHATSAPP_API_VERSION || 'v21.0'}/${process.env.WHATSAPP_PHONE_ID}/messages`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${process.env.WHATSAPP_TOKEN}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    })
    const j: any = await r.json().catch(() => ({}))
    if (!r.ok) return { ok: false, error: j?.error?.message || `HTTP ${r.status}` }
    return { ok: true, id: j?.messages?.[0]?.id }
  } catch (e: any) { return { ok: false, error: e?.message || 'network error' } }
}
