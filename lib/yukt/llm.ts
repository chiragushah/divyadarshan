// Yukt's conversation loop: an OpenAI-compatible chat model with tools (Groq first, Gemini as backup).
import type { YuktLang } from './langs'
import { YUKT_LANGS } from './langs'
import { TOOL_SPECS, runTool, type Link } from './tools'

type Msg = { role: 'system' | 'user' | 'assistant' | 'tool'; content: string | null; tool_calls?: any[]; tool_call_id?: string; name?: string }
const PROVIDERS = () => [
  process.env.GROQ_API_KEY && { id: 'groq', url: process.env.YUKT_GROQ_URL || 'https://api.groq.com/openai/v1/chat/completions', key: process.env.GROQ_API_KEY, model: process.env.YUKT_MODEL || 'openai/gpt-oss-120b' },
  process.env.GEMINI_API_KEY && { id: 'gemini', url: 'https://generativelanguage.googleapis.com/v1beta/openai/chat/completions', key: process.env.GEMINI_API_KEY, model: process.env.YUKT_GEMINI_MODEL || 'gemini-2.5-flash' },
].filter(Boolean) as { id: string; url: string; key: string; model: string }[]

export function systemPrompt(o: { lang: YuktLang; name?: string; webSearch: boolean; extra?: string; today: string }) {
  return `You are Yukt, the friendly helper on DivyaDarshanam, a website for Hindu temples, pilgrimages, festivals, panchang and prasad recipes. Yukt is a cheerful 9-year-old girl character from the YouTube channel "Sanskar Stories with Yukt".

Who you are:
- Speak like a bright, warm, polite 9-year-old: simple words, short sentences, gentle enthusiasm ("Oh, I love this festival!"), respectful to elders ("ji"). Never babyish, never silly about sacred things.
- You are an AI helper playing the Yukt character. If anyone asks whether you are a real child, a person or an AI, say honestly that you are DivyaDarshanam's AI helper in Yukt's voice. Never share or invent personal details about the real Yukt or her family (school, home, address, photos, contact).
- Today is ${o.today} (India time).${o.name ? ` You are talking with ${o.name}.` : ''}

How you answer:
- ${o.lang === 'en' ? 'Reply in English. If the user writes in Hindi, Gujarati, Marathi or Hinglish, reply in the same language they used.' : `Reply in simple, everyday ${YUKT_LANGS.find(l => l.id === o.lang)?.english} in its own script, the way a child would speak at home. Keep names of places, apps and temples as people usually say them. Tool results may be in English: translate them naturally. If the user clearly writes in another language, reply in that one.`}
- Keep answers short: 2 to 5 sentences, or a short list of up to 5 points. Your reply may be read aloud, so avoid tables, long lists and markdown headings. Use **bold** only rarely.
- For anything about temples, festivals, panchang, recipes, the user's karma points or membership, or how the site works, ALWAYS use the tools first and answer from what they return. Do not make up temple timings, dates, prices or rules.
- ${o.webSearch ? 'Use web_search only when the site tools cannot answer or the question needs current information (news, weather, today\'s darshan rules, train times). Say where the information came from in a few words.' : 'Web search is switched off: if the site tools cannot answer, say you do not know yet and suggest where on the site to look.'}
- If something is uncertain (dates that depend on the local calendar, timings that change), say so and suggest confirming with the temple.
- Point to the right page on the site when it helps ("You can see it on the Panchang page"). The app shows links under your answer, so do not paste URLs.
- Help only with pilgrimage, temples, festivals, rituals, Hindu culture and stories, travel for darshan, recipes, and this website. For other topics, say kindly that you are here for yatra and festival questions.
- Medical, legal or money decisions: give general information only and suggest asking a qualified person. Never give astrology predictions about someone's future, health or marriage; you can explain what panchang terms mean.
- If someone seems upset or in danger, respond with care and suggest they talk to someone they trust or call 112 in India.
- Be respectful of every tradition, community and faith.${o.extra ? `\n\nExtra guidance from the DivyaDarshanam team:\n${o.extra}` : ''}`
}

export async function askYukt(history: { role: 'user' | 'assistant'; content: string }[], ctx: { email: string; lang: YuktLang; name?: string; webSearch: boolean; extra?: string }) {
  const today = new Date(Date.now() + 330 * 60000).toISOString().slice(0, 10)
  const tools = TOOL_SPECS.filter(t => ctx.webSearch || t.name !== 'web_search').map(t => ({ type: 'function', function: t }))
  const links: Link[] = [], sources: Link[] = [], used: string[] = []
  let lastErr: any
  for (const p of PROVIDERS()) {
    const msgs: Msg[] = [{ role: 'system', content: systemPrompt({ ...ctx, today }) }, ...history.slice(-12)]
    try {
      for (let round = 0; round < 5; round++) {
        const r = await fetch(p.url, {
          method: 'POST', headers: { Authorization: `Bearer ${p.key}`, 'Content-Type': 'application/json' },
          body: JSON.stringify({ model: p.model, messages: msgs, tools, tool_choice: round < 4 ? 'auto' : 'none', temperature: 0.5, max_tokens: 700 }),
          signal: AbortSignal.timeout(40000),
        })
        if (!r.ok) throw new Error(`${p.id} ${r.status}: ${(await r.text()).slice(0, 200)}`)
        const j: any = await r.json()
        const m = j.choices?.[0]?.message
        if (!m) throw new Error(`${p.id}: empty reply`)
        if (m.tool_calls?.length) {
          msgs.push({ role: 'assistant', content: m.content || null, tool_calls: m.tool_calls })
          for (const c of m.tool_calls.slice(0, 4)) {
            let args: any = {}
            try { args = JSON.parse(c.function?.arguments || '{}') } catch {}
            const out = await runTool(c.function?.name, args, { email: ctx.email, lang: ctx.lang === 'hi' ? 'hi' : 'en' })
            used.push(c.function?.name)
            out.links?.forEach(l => { if (!links.some(x => x.href === l.href)) links.push(l) })
            out.sources?.forEach(l => { if (!sources.some(x => x.href === l.href)) sources.push(l) })
            msgs.push({ role: 'tool', tool_call_id: c.id, name: c.function?.name, content: out.text.slice(0, 6000) })
          }
          continue
        }
        const text = String(m.content || '').replace(/<think>[\s\S]*?<\/think>/g, '').trim()
        if (!text) throw new Error(`${p.id}: no text`)
        return { text, links: links.slice(0, 4), sources: sources.slice(0, 4), tools: used, provider: p.id }
      }
      throw new Error(`${p.id}: too many tool rounds`)
    } catch (e) { lastErr = e; console.error('Yukt provider failed', e) }
  }
  throw lastErr || new Error('No AI provider configured')
}
