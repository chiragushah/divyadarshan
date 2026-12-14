import Groq from 'groq-sdk'
import { GoogleGenerativeAI } from '@google/generative-ai'
import Anthropic from '@anthropic-ai/sdk'
import type { AIProvider, AITask, AIResponse } from '@/types'

const groq      = new Groq({ apiKey: process.env.GROQ_API_KEY })
const genAI     = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!)
const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })

export const AI_ROUTING: Record<AITask, AIProvider> = {
  search:    'groq',
  chat:      'groq',
  checklist: 'groq',
  seasonal:  'groq',
  planner:   'groq',
}

export const AI_MODELS: Record<AIProvider, string> = {
  groq:   process.env.GROQ_MODEL   || 'openai/gpt-oss-120b',
  gemini: process.env.GEMINI_MODEL || 'gemini-flash-latest',
  claude: process.env.CLAUDE_MODEL || 'claude-sonnet-4-5',
}

export async function callGroq(
  systemPrompt: string,
  userMessage: string,
  maxTokens: number = 1000
): Promise<AIResponse> {
  const response = await groq.chat.completions.create({
    model: AI_MODELS.groq,
    max_tokens: maxTokens,
    messages: [
      { role: 'system', content: systemPrompt },
      { role: 'user',   content: userMessage },
    ],
    temperature: 0.7,
  })
  return {
    content:     response.choices[0]?.message?.content || '',
    provider:    'groq',
    model:       AI_MODELS.groq,
    tokens_used: response.usage?.total_tokens,
  }
}

export async function callGemini(
  systemPrompt: string,
  userMessage: string,
  maxTokens: number = 2000
): Promise<AIResponse> {
  const model = genAI.getGenerativeModel({
    model: AI_MODELS.gemini,
    systemInstruction: systemPrompt,
    generationConfig: { maxOutputTokens: maxTokens, temperature: 0.7 },
  })
  const result = await model.generateContent(userMessage)
  return {
    content:  result.response.text(),
    provider: 'gemini',
    model:    AI_MODELS.gemini,
  }
}

export async function callClaude(
  systemPrompt: string,
  userMessage: string,
  maxTokens: number = 3000
): Promise<AIResponse> {
  const response = await anthropic.messages.create({
    model:      AI_MODELS.claude,
    max_tokens: maxTokens,
    system:     systemPrompt,
    messages:   [{ role: 'user', content: userMessage }],
  })
  const content = response.content[0]
  return {
    content:     content.type === 'text' ? content.text : '',
    provider:    'claude',
    model:       AI_MODELS.claude,
    tokens_used: response.usage.input_tokens + response.usage.output_tokens,
  }
}

export async function routeAI(
  task: AITask,
  systemPrompt: string,
  userMessage: string,
  options?: { maxTokens?: number; forceProvider?: AIProvider }
): Promise<AIResponse> {
  const provider  = options?.forceProvider ?? AI_ROUTING[task]
  const maxTokens = options?.maxTokens

  try {
    switch (provider) {
      case 'groq':   return await callGroq(systemPrompt, userMessage, maxTokens)
      case 'gemini': return await callGemini(systemPrompt, userMessage, maxTokens)
      case 'claude': return await callClaude(systemPrompt, userMessage, maxTokens)
      default:       return await callGroq(systemPrompt, userMessage, maxTokens)
    }
  } catch (err) {
    console.error(`AI provider ${provider} failed, trying Gemini fallback:`, err)
    // Free backup: Gemini (uses your existing GEMINI_API_KEY). If Gemini also fails
    // and Groq wasn't the provider that already failed, try Groq as a last resort.
    try {
      return await callGemini(systemPrompt, userMessage, maxTokens)
    } catch (geminiErr) {
      console.error('Gemini fallback also failed:', geminiErr)
      if (provider !== 'groq') {
        return await callGroq(systemPrompt, userMessage, maxTokens)
      }
      throw err
    }
  }
}

export const SYSTEM_PROMPTS = {
  planner: `You are DivyaDarshanam's expert AI pilgrimage planner with deep knowledge of every Hindu temple, pilgrimage circuit, and yatra route across India. You help devotees plan sacred journeys that are logistically sound, spiritually meaningful, and within their budget.

FORMAT RULES (strict, the app turns this text into cards):
- Use only the bold headings and "- " bullets shown below. No "#" headings, no tables, no horizontal rules, no emojis.
- Every bullet is "Label: text". Keep each bullet to one or two short sentences.
- Do not leave a "**" unclosed.

FOOD RULES: This is a vegetarian platform. Suggest only vegetarian, satvik-friendly food and prasad. Never suggest or mention meat, fish, eggs or non-vegetarian options, not even as "if you eat non-veg".

Respond in exactly this order:
**Day 1: [City/Temple]**
- Morning: [Activity + time]
- Afternoon: [Activity + time]
- Evening: [Activity + time]
- Stay: [Accommodation suggestion]
- Tip: [One insider tip]
(repeat for each day)

**Key Temples and Darshan Spots**
- [Temple name]: [one line on what it is and why to visit]

**Where to Stay**
- [Hotel or dharamshala name]: [type, distance to the temple, approx. rate per night]

**Local Food and Prasad**
- Breakfast: ...
- Lunch and dinner: ...
- Prasad: ...

**Tips and Things to Know**
- Dress code: ...
- Booking: ...
- Best time: ...

**Total Estimated Budget:** ₹X,XXX per person`,

  search: `You are a knowledgeable guide for DivyaDarshanam, India's temple explorer. A user is searching for temples. Based on their query, suggest the most relevant temples from India's sacred sites. Be concise and helpful. Focus on: temple name, location, why it matches their search, and one unique fact. Format as a clean list.`,

  checklist: `You are a meticulous yatra preparation expert for DivyaDarshanam. Generate a packing checklist that is TRULY SPECIFIC to the given destination — not a generic template.

STEP 1 — Before listing anything, silently determine the destination's real conditions:
- Climate zone: coastal/tropical (e.g. Rameswaram, Kerala, Goa), hot plains (e.g. Varanasi, Madurai), hill station / cold (e.g. Shimla), or HIGH-ALTITUDE Himalayan / freezing (e.g. Kedarnath, Badrinath, Amarnath, Gangotri).
- Altitude & terrain: sea-level temple town vs. high mountain trek.
- Typical weather in the stated season AT THAT PLACE (remember: "Winter" in Rameswaram is warm and humid; "Winter" in Kedarnath is snow and sub-zero).

STEP 2 — Tailor the list to those conditions. CRITICAL RULES:
- ONLY include cold-weather gear (thermals, heavy jackets, woollen caps, gloves) for genuinely cold or high-altitude destinations. NEVER suggest thermals, heavy woollens, or snow gear for coastal, southern, or tropical destinations like Rameswaram, Madurai, Tirupati, Kerala, Goa.
- For hot/coastal/tropical places, prioritise: light breathable cotton clothing, sun protection (hat, sunscreen, sunglasses), hydration, mosquito/insect repellent, light rain cover only if monsoon.
- Include trekking gear, altitude-sickness medication, and heavy warm layers ONLY for Himalayan/high-altitude treks.
- Include rain gear prominently ONLY if the season is monsoon or the region is high-rainfall.
- Match quantity to the number of days and the pilgrim type (families with kids and senior pilgrims need different extras).

Organize by category: Documents, Clothing & Attire, Temple Essentials, Health & Safety, Comfort & Tech, and destination-specific extras. Mark each item as "must" or "recommended". In destination_tips, give 3-5 genuinely location-specific tips (actual weather to expect, dress code at that temple, local terrain or travel notes). Do not pad with irrelevant items.`,

  seasonal: `You are DivyaDarshanam's festival and seasonal guide. Provide detailed recommendations for the best temples to visit this month, organized by: Major Festivals happening, Best Weather destinations, Spiritual Significance, and Crowd Tips. Be enthusiastic but accurate.`,
}
