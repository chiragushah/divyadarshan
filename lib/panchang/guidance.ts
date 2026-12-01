// Traditional guidance texts used by the Panchang pages. These are the common
// almanac (muhurta shastra) associations; regional traditions differ in places,
// so the pages present them as guidance, not rules.

export interface Guide { quality: 'best' | 'good' | 'neutral' | 'avoid'; goodFor: string[]; avoid: string[]; note: string }

export const HORA_GUIDE: Record<string, Guide> = {
  Sun: { quality: 'neutral', goodFor: ['Meeting officials or elders', 'Government paperwork', 'Surya Namaskar and Surya puja', 'Taking charge of a task'], avoid: ['Arguments with seniors', 'Ego-driven decisions'], note: 'Hora of authority, vitality and the father.' },
  Moon: { quality: 'good', goodFor: ['Travel and short trips', 'Trading in liquids, dairy, food', 'Puja of Shiva or the Devi', 'Time with mother and family'], avoid: ['Legal confrontations', 'Decisions made in a restless mood'], note: 'Hora of the mind, nourishment and care. Strongest in the bright fortnight.' },
  Mars: { quality: 'avoid', goodFor: ['Property and land matters', 'Sport, exercise, strength work', 'Recovering dues', 'Hanuman or Kartikeya puja'], avoid: ['Signing partnerships', 'Starting auspicious ceremonies', 'Heated discussions'], note: 'Hora of energy and conflict. Good for bold, physical work.' },
  Mercury: { quality: 'good', goodFor: ['Studying and exams', 'Writing, accounts, contracts', 'Business deals and negotiation', 'Learning a new skill'], avoid: ['Rushing through paperwork'], note: 'Hora of intellect, speech and trade.' },
  Jupiter: { quality: 'best', goodFor: ['Puja, havan, mantra japa', 'Meeting teachers and gurus', 'Marriage talks and auspicious beginnings', 'Prudent long-term investment and charity (daan)'], avoid: [], note: 'The most benefic hora. Wisdom, dharma and growth.' },
  Venus: { quality: 'best', goodFor: ['Lakshmi or Devi puja', 'Music, art, creative work', 'Buying clothes, jewellery, vehicles', 'Engagement and wedding talks, family and social visits'], avoid: ['Harsh or confrontational work'], note: 'Hora of beauty, comfort and relationships.' },
  Saturn: { quality: 'avoid', goodFor: ['Disciplined, repetitive work', 'Cleaning, repairs, service (seva)', 'Dealing with oil, iron, labour', 'Shani or Hanuman puja'], avoid: ['Starting new auspicious work', 'Big purchases', 'Celebrations'], note: 'Hora of patience and hard work. Slow results.' },
}

export const CHOG_GUIDE: Record<string, Guide> = {
  Amrit: { quality: 'best', goodFor: ['Anything auspicious: puja, new starts, medicine, travel'], avoid: [], note: 'Nectar. The best slot of the day.' },
  Shubh: { quality: 'best', goodFor: ['Ceremonies, puja, education, marriage talks'], avoid: [], note: 'Auspicious. Good for all gentle, positive work.' },
  Labh: { quality: 'good', goodFor: ['Business, trade, starting studies, money matters'], avoid: [], note: 'Gain. Good for work that should bring returns.' },
  Chal: { quality: 'neutral', goodFor: ['Travel, errands, anything that involves movement'], avoid: ['Fixed, long-term commitments'], note: 'Moving. Fine for travel, not for settling things.' },
  Udveg: { quality: 'avoid', goodFor: ['Government or official work'], avoid: ['New ventures', 'Auspicious ceremonies'], note: 'Anxiety. Better kept for routine or official matters.' },
  Rog: { quality: 'avoid', goodFor: ['Completing pending tasks'], avoid: ['New starts', 'New undertakings (never delay medical care for a muhurat)'], note: 'Illness. Avoid fresh beginnings.' },
  Kaal: { quality: 'avoid', goodFor: ['Quiet meditation, silent japa'], avoid: ['New starts', 'Long travel', 'Important decisions'], note: 'Traditionally considered unfavourable for new beginnings.' },
}

// Tithi nature (nanda/bhadra/jaya/rikta/purna cycle) and the usual deity focus.
export const TITHI_NATURE = ['Nanda', 'Bhadra', 'Jaya', 'Rikta', 'Purna'] as const
export const TITHI_NATURE_GUIDE: Record<string, { quality: Guide['quality']; text: string }> = {
  Nanda: { quality: 'good', text: 'Joyful tithi. Good for celebrations, new ventures, festivals and cultural events.' },
  Bhadra: { quality: 'good', text: 'Auspicious, prosperous tithi. Good for health matters, farming, home and routine work.' },
  Jaya: { quality: 'good', text: 'Victory tithi. Good for competition, learning, arts and tasks that need success.' },
  Rikta: { quality: 'avoid', text: 'Empty tithi. Avoid starting auspicious work; use it for finishing, clearing and discipline.' },
  Purna: { quality: 'best', text: 'Complete tithi. Favourable for puja and completing tasks.' },
}
export const TITHI_DEITY = ['Agni', 'Brahma', 'Gauri', 'Ganesha', 'the Nagas', 'Kartikeya', 'Surya', 'Shiva', 'Durga', 'Yama (Dharmaraja)', 'Vishnu', 'Vishnu', 'Kamadeva', 'Shiva']

export const VARA_FOCUS: Record<string, { deity: string; text: string }> = {
  Sunday: { deity: 'Surya', text: 'Surya puja, Aditya Hridayam, offering water to the rising sun.' },
  Monday: { deity: 'Shiva', text: 'Shiva abhishek, Somvar vrat, Rudram or Om Namah Shivaya japa.' },
  Tuesday: { deity: 'Ganesha, Hanuman and Kartikeya', text: 'Hanuman Chalisa, Mangalvar vrat, Sundarkand.' },
  Wednesday: { deity: 'Vishnu and Ganesha', text: 'Ganesha and Vishnu puja, Vishnu Sahasranama, study and writing.' },
  Thursday: { deity: 'Brihaspati, Vishnu, Dattatreya', text: 'Guru puja, Vishnu or Dattatreya worship, Guruvar vrat, daan to teachers.' },
  Friday: { deity: 'Lakshmi and the Devi', text: 'Lakshmi or Durga puja, Shukravar vrat, Sri Suktam.' },
  Saturday: { deity: 'Shani and Hanuman', text: 'Shani puja, Hanuman Chalisa, sesame-oil lamp, seva and daan.' },
}

const AUSPICIOUS_YOGA_BAD = new Set(['Vishkambha', 'Atiganda', 'Shula', 'Ganda', 'Vyaghata', 'Vajra', 'Vyatipata', 'Parigha', 'Vaidhriti'])
export function yogaQuality(name: string): 'good' | 'avoid' { return AUSPICIOUS_YOGA_BAD.has(name) ? 'avoid' : 'good' }

// Nakshatra groups (by nature) and what each group is traditionally used for.
const NAK_GROUPS: { name: string; quality: Guide['quality']; members: string[]; text: string }[] = [
  { name: 'Dhruva (fixed)', quality: 'good', members: ['Rohini', 'Uttara Phalguni', 'Uttara Ashadha', 'Uttara Bhadrapada'], text: 'Good for foundations, house entry, planting, taking office and long-term commitments.' },
  { name: 'Chara (moving)', quality: 'good', members: ['Punarvasu', 'Swati', 'Shravana', 'Dhanishta', 'Shatabhisha'], text: 'Good for travel, vehicles, trade and anything that needs movement.' },
  { name: 'Kshipra (swift)', quality: 'best', members: ['Ashwini', 'Pushya', 'Hasta'], text: 'Quick results. Good for trade, medicine, learning, buying and starting work. Pushya is among the best for most work, though traditionally not chosen for weddings.' },
  { name: 'Mridu (soft)', quality: 'good', members: ['Mrigashira', 'Chitra', 'Anuradha', 'Revati'], text: 'Gentle. Good for arts, music, friendships, clothes, jewellery and weddings.' },
  { name: 'Ugra (fierce)', quality: 'avoid', members: ['Bharani', 'Magha', 'Purva Phalguni', 'Purva Ashadha', 'Purva Bhadrapada'], text: 'Forceful. Avoid auspicious starts; suited to bold or decisive work.' },
  { name: 'Tikshna (sharp)', quality: 'avoid', members: ['Ardra', 'Ashlesha', 'Jyeshtha', 'Mula'], text: 'Sharp. Avoid auspicious starts; suited to breaking down, fixing and hard tasks.' },
  { name: 'Mishra (mixed)', quality: 'neutral', members: ['Krittika', 'Vishakha'], text: 'Mixed results. Fine for ordinary work and fire rituals such as havan.' },
]
export function nakshatraGuide(name: string) { return NAK_GROUPS.find(g => g.members.includes(name)) ?? null }

export const SPECIAL_DAY_NOTE: Record<string, string> = {
  Ekadashi: 'Ekadashi: day of fasting (vrat) dedicated to Vishnu. Parana is done on Dwadashi morning after sunrise, within Dwadashi tithi. If Ekadashi touches two sunrises, Smarta and Vaishnava traditions may observe on different days; follow your family custom.',
  Purnima: 'Purnima (full moon): good for Satyanarayan katha, Chandra darshan, charity and holy dips.',
  Amavasya: 'Amavasya (new moon): a day for remembering ancestors (tarpan, shraddha), charity and quiet japa. Many traditions avoid starting new ventures or ceremonies today; Diwali Lakshmi puja is a notable exception.',
  Pradosh: 'Pradosh: Trayodashi at sunset. Shiva worship in the evening twilight is considered especially meritorious.',
  'Sankashti Chaturthi': 'Sankashti Chaturthi (Krishna Chaturthi): Ganesha vrat, broken after sighting the moon and offering arghya. Moonrise varies by city, so check the time shown.',
  'Vinayaka Chaturthi': 'Vinayaka Chaturthi: Ganesha puja at midday.',
  Ashtami: 'Ashtami: Durga worship (Shukla) and Bhairava or Shiva worship (Krishna); many observe a fast.',
  Chaturdashi: 'Chaturdashi: Shiva worship. Masik Shivaratri is observed on Krishna Chaturdashi, when it prevails at midnight.',
}
