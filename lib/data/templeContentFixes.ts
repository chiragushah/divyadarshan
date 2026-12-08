// Display-time clean-up of temple pages (December 2026 fact-check).
//
// Many temple records were filled by an early generator with the same text everywhere: facilities such as
// "ATM within 500m" or "First aid post at temple", identical pooja lists with invented prices, bus and taxi
// lines, and air directions like "Varanasi / Lucknow airport (50-200 km)". None of it was checked for the
// temple concerned, and some of it is plainly wrong. This file hides that template text and swaps the air
// directions for the computed nearest airport, without touching the database. The same rules are applied to
// the Hindi page, by matching on the English record, so both languages show the same facts.
//
// When a record is verified and corrected in the database, its template text disappears and nothing here
// applies to it any more. Entries in SLUG_FIXES can be deleted once the database is fixed.
import { AIRPORT_TEXT, FACILITY_TEMPLATES, POOJA_TEMPLATES } from './templeTemplates.gen'

type Lang = 'en' | 'hi'

interface SlugFix {
  /** Hide the whole nearby-places list (it describes another place), or drop entries by English name. */
  nearby?: 'hide' | string[]
  /** Facility notes or pooja lists that are wrong for this site (for example langar at an archaeological site). */
  facilities?: 'hide'
  poojas?: 'hide'
  /** Train directions copied from another town. */
  train?: 'neutral'
  /** Replacement description where the stored one is cut off mid-sentence. */
  description?: { en: string; hi: string }
  /** Wording fixes inside one field: [field path, English text, corrected English, Hindi text, corrected Hindi]. */
  edits?: [string, string, string, string, string][]
}

export const SLUG_FIXES: Record<string, SlugFix> = {
  // Nearby lists copied from another town or invented
  'ambika-mata-temple-jagat': { nearby: 'hide' },
  'bhoramdeo-temple-chhattisgarh': { nearby: 'hide' },
  'buddha-temple-buddhamangalam': { nearby: 'hide' },
  'buddha-temple-perunjeri': { nearby: 'hide' },
  'deur-kothar': { nearby: 'hide', facilities: 'hide', poojas: 'hide', train: 'neutral' },
  'dharmrajeshwar': { nearby: 'hide', facilities: 'hide', poojas: 'hide', train: 'neutral' },
  'manmodi-caves': { nearby: 'hide' },
  'mata-kuan-rani-temple': { nearby: 'hide' },
  'hatkeshwar-temple-vadodara': { nearby: 'hide', train: 'neutral' },
  'hastinapur-temples': { nearby: 'hide' },
  'hastinapur-jain-tirth': { nearby: 'hide' },
  'jharkhand-dham': { nearby: 'hide', train: 'neutral' },
  'jwala-devi-temple-dharamsala': { nearby: 'hide' },
  'kilimarathukavu-temple': { nearby: 'hide', train: 'neutral' },
  'kanakagiri-jain-tirth': { nearby: 'hide', train: 'neutral' },
  'kappe-chennigaraya-temple-mysuru': { nearby: 'hide', train: 'neutral' },
  'pindara-group-of-temples': { nearby: 'hide', train: 'neutral' },
  'pohale-caves': { nearby: 'hide' },
  'tulja-caves': { nearby: 'hide' },
  'vigneshwar-ozar-ashtavinayak': { nearby: 'hide' },
  'sri-mulavasam': { nearby: 'hide', facilities: 'hide', poojas: 'hide', train: 'neutral' },
  'haldeshwar-mahadev-temple': { nearby: 'hide', train: 'neutral' },
  'shanaleshwara-swayambhu-temple': { nearby: 'hide', train: 'neutral' },
  'sundernath': { nearby: 'hide', train: 'neutral' },
  'danteshwari-temple-jagdalpur': { train: 'neutral' },
  'rishabhdeo-temple-dhulev': { nearby: ['Kumbhalgarh Fort', 'Ranakpur Jain Temple'] },
  'belur-math-temple': { nearby: ['Belle Vue Clinic'] },
  'chintpurni-shakti-peeth': { nearby: ['Bhagwan Mahavir Wildlife Sanctuary'] },
  'dhari-devi-temple': { nearby: ['Kanvashram'], train: 'neutral' },
  'drupada-nagar-temples': { nearby: ['Yamuna River'] },
  'narlai-jain-temples': { nearby: ['Desert National Park'] },
  'shivleni-caves': { nearby: ['Ambajogai'] },
  // Facilities or rituals that do not fit the site
  'bhima-devi-temple-site-museum': { facilities: 'hide', poojas: 'hide' },
  'karna-temple-karnal': { facilities: 'hide' },
  'colgong-rock-temple': { facilities: 'hide', description: {
    en: 'The rock temples of Colgong (Kahalgaon) are at Kahalgaon in Bhagalpur district, Bihar, about 80 km from Sultanganj. They are dated to the Gupta period, and their carvings show Hindu, Jain and Buddhist themes. The temple is dedicated to Lord Shiva.',
    hi: 'कोलगोंग (कहलगाँव) के शैल मंदिर बिहार के भागलपुर ज़िले में कहलगाँव में हैं, सुल्तानगंज से लगभग 80 किमी दूर। इन्हें गुप्त काल का माना जाता है, और इनकी नक्काशी में हिंदू, जैन और बौद्ध विषय दिखते हैं। मंदिर भगवान शिव को समर्पित है।' } },
  'kanaganahalli': { nearby: 'hide', train: 'neutral', description: {
    en: 'Kanaganahalli, about 3 km from Sannati, is an important Buddhist site where an ancient mahastupa was built. It lies on the left bank of the Bhima river in Chitapur taluk, Kalaburagi district, Karnataka. Nalwar is the nearest railway station, about 19 km from Sannati.',
    hi: 'कनगनहल्ली, सन्नति से लगभग 3 किमी दूर, एक महत्वपूर्ण बौद्ध स्थल है, जहाँ एक प्राचीन महास्तूप बनाया गया था। यह कर्नाटक के कलबुर्गी ज़िले के चित्तापुर तालुका में भीमा नदी के बाएँ किनारे पर है। सबसे पास का रेलवे स्टेशन नालवार है, जो सन्नति से लगभग 19 किमी दूर है।' } },
  'golden-temple-amritsar': { poojas: 'hide' },
  // Wrong facts in travel tips
  'tirumala-venkateswara-temple': { edits: [
    ['how_to_reach.local_tips', 'Online booking of darshan at tirupati.org saves massive time — walk-in Sarva Darshan queue is 6-20 hours. Helicopter from Tirupati to Tirumala (₹3,620 return) saves the 22km climb. Book helicopter online in advance.',
      'Book darshan online on the official TTD website (ttdevasthanams.ap.gov.in) to save time — the walk-in Sarva Darshan queue can take 6-20 hours.',
      'tirupati.org पर दर्शन की ऑनलाइन बुकिंग से बहुत समय बचता है — बिना बुकिंग के सर्व दर्शन की कतार 6-20 घंटे की होती है। तिरुपति से तिरुमला तक हेलिकॉप्टर (आना-जाना ₹3,620) से 22 किमी की चढ़ाई बच जाती है। हेलिकॉप्टर पहले से ऑनलाइन बुक करें।',
      'समय बचाने के लिए दर्शन TTD की आधिकारिक वेबसाइट (ttdevasthanams.ap.gov.in) पर ऑनलाइन बुक करें — बिना बुकिंग के सर्व दर्शन की कतार में 6-20 घंटे लग सकते हैं।'],
    ['how_to_reach.by_taxi', 'No private vehicles allowed in Tirumala — TTD buses only from designated point.', 'Private cars can drive up the ghat road after a security check at Alipiri; TTD and APSRTC buses also run up the hill.',
      'तिरुमला में निजी वाहनों की अनुमति नहीं है — तय जगह से केवल TTD की बसें।', 'अलिपिरी पर सुरक्षा जाँच के बाद निजी गाड़ियाँ घाट रोड से ऊपर जा सकती हैं; TTD और APSRTC की बसें भी पहाड़ी पर जाती हैं।'],
    ['facilities.accommodation', 'Book at tirupati.org.', 'Book on the official TTD website.', 'tirupati.org पर बुक करें।', 'TTD की आधिकारिक वेबसाइट पर बुक करें।'],
  ] },
  'somnath-temple': { edits: [
    ['how_to_reach.local_tips', 'Nageshwar Jyotirlinga (15km away) and Dwarkadhish (250km)', 'Nageshwar Jyotirlinga and Dwarkadhish (both near Dwarka, about 230-250 km away)',
      'नागेश्वर ज्योतिर्लिंग (15 किमी दूर) और द्वारकाधीश (250 किमी)', 'नागेश्वर ज्योतिर्लिंग और द्वारकाधीश (दोनों द्वारका के पास, लगभग 230-250 किमी दूर)'],
  ] },
  'sabarimala-ayyappa-temple': { edits: [
    ['how_to_reach.local_tips', 'Entry NOT allowed Nov-May. Season: Nov-Jan.', 'The temple opens for the Mandala–Makaravilakku season (mid-November to mid-January), the first days of each Malayalam month and Vishu; check the Travancore Devaswom Board calendar.',
      'नवंबर-मई प्रवेश की अनुमति नहीं। मौसम: नवंबर-जनवरी।', 'मंदिर मंडल–मकरविळक्कु के मौसम (नवंबर के मध्य से जनवरी के मध्य), हर मलयालम महीने के शुरुआती दिनों और विषु पर खुलता है; त्रावणकोर देवस्वम बोर्ड का कैलेंडर देख लें।'],
  ] },
  'baps-swaminarayan-mandir-mumbai': { nearby: ['Andheri Sports Complex'], edits: [
    ['how_to_reach.by_train', 'Nearest railway station is Andheri Railway Station, approximately 2 km away', 'Dadar station (Central and Western lines) is right next to the temple',
      '', ''],
    ['how_to_reach.by_bus', 'Regular bus services available from various parts of Mumbai to Andheri', 'BEST buses from across Mumbai stop at Dadar', '', ''],
    ['how_to_reach.local_tips', 'Temple is located near Andheri Sports Complex, Andheri West, and can be reached by walking or taking a short auto-rickshaw ride', 'The temple is at Swaminarayan Chowk in Dadar East, opposite Dadar Central station, a short walk from the platform', '', ''],
  ] },
}

// Train lines of the form "Nearest Railway Station: <district> Station" name a district, not a station.
const DISTRICT_NOT_STATION = new Set(['Aravalli', 'Banaskantha', 'Bangalore Rural', 'Bastar', 'Birbhum', 'Dakshina Kannada', 'East Godavari', 'Hooghly',
  'Jogulamba Gadwal', 'Kabirdham', 'Kaimur', 'Kodagu', 'Nadia', 'North Goa', 'South Goa', 'Panchmahal', 'Pauri', 'Rudraprayag', 'Uttara Kannada',
  'Uttarkashi', 'West Godavari', 'Hajo', 'Kullu', 'Mandi', 'Vijayanagara', 'Karauli', 'Nirmal', 'Raisen', 'Khargone', 'Kushinagar', 'Raigad', 'Kheda'])
const TRAIN_TEMPLATE = /^🚆 Nearest Railway Station: (.+?) Station or nearest junction/
const TRAIN_NEUTRAL: Record<Lang, string> = {
  en: '🚆 Look up the railway station nearest to the temple on IRCTC or the NTES app, then take an auto or taxi. In hill and forest areas the railhead can be several hours away by road.',
  hi: '🚆 मंदिर के सबसे नज़दीकी रेलवे स्टेशन को IRCTC या NTES ऐप पर देखें, फिर ऑटो या टैक्सी लें। पहाड़ी और जंगल वाले इलाक़ों में रेलवे स्टेशन सड़क से कई घंटे दूर हो सकता है।',
}
const BUS_TEMPLATE = /^🚌 State government buses \(/
const TAXI_TEMPLATE = /^🚕 From .+ railway station or bus stand to temple:/
const TIPS_TEMPLATE = /^💡 Arrive early morning for shorter queues\./

const norm = (s: unknown) => String(s ?? '').toLowerCase().replace(/temple|mandir/g, '').replace(/[^a-z]/g, '')
const placeName = (p: any) => (typeof p === 'string' ? p : p?.name) ?? ''

/**
 * Clean the temple record shown on the page. `en` is the English record from the database; `shown` is the copy
 * being displayed (the same object in English, or the Hindi overlay from templeL). Mutates and returns `shown`.
 */
export function fixTempleContent<T extends Record<string, any>>(en: Record<string, any>, shown: T, lang: Lang): T {
  if (!en || !shown) return shown
  const slug: string = en.slug
  const fix = SLUG_FIXES[slug] ?? {}
  const s: any = shown
  if (fix.description) { s.description = fix.description[lang]; s.extended_description = fix.description[lang] }

  // Facilities: keep only notes written for this temple.
  if (en.facilities && typeof en.facilities === 'object') {
    const keep = fix.facilities === 'hide' ? [] : Object.keys(en.facilities).filter(k => !FACILITY_TEMPLATES.has(String(en.facilities[k])))
    const src = s.facilities && typeof s.facilities === 'object' ? s.facilities : {}
    s.facilities = Object.fromEntries(keep.filter(k => k in src).map(k => [k, src[k]]))
  }

  // Poojas: drop the generic lists with made-up prices.
  if (Array.isArray(en.poojas)) {
    const keepIdx = fix.poojas === 'hide' ? [] : en.poojas.map((p: any, i: number) => (p && POOJA_TEMPLATES.has(`${p.name}|${p.price}`) ? -1 : i)).filter((i: number) => i >= 0)
    const src = Array.isArray(s.poojas) && s.poojas.length === en.poojas.length ? s.poojas : en.poojas
    s.poojas = keepIdx.map((i: number) => src[i])
  }

  // How to reach: computed nearest airport; drop templated bus, taxi and tip lines; neutral train line where it named a district.
  if (en.how_to_reach && typeof en.how_to_reach === 'object') {
    const h: any = { ...(s.how_to_reach && typeof s.how_to_reach === 'object' ? s.how_to_reach : en.how_to_reach) }
    const e = en.how_to_reach
    const air = AIRPORT_TEXT[slug]
    if (air) { h.by_air = air[lang]; delete h.air }
    const m = typeof e.by_train === 'string' ? e.by_train.match(TRAIN_TEMPLATE) : null
    if (fix.train === 'neutral' || (m && DISTRICT_NOT_STATION.has(m[1]))) { h.by_train = TRAIN_NEUTRAL[lang]; delete h.rail }
    if (typeof e.by_bus === 'string' && BUS_TEMPLATE.test(e.by_bus)) delete h.by_bus
    if (typeof e.by_taxi === 'string' && TAXI_TEMPLATE.test(e.by_taxi)) delete h.by_taxi
    if (typeof e.local_tips === 'string' && TIPS_TEMPLATE.test(e.local_tips)) delete h.local_tips
    s.how_to_reach = h
  } else if (AIRPORT_TEXT[slug]) {
    s.how_to_reach = { by_air: AIRPORT_TEXT[slug][lang] }
  }

  // Nearby places: drop entries that name the temple itself or its own town, and lists known to describe another place.
  if (Array.isArray(en.nearby_places)) {
    const self = norm(en.name), town = norm(en.city)
    const drop = Array.isArray(fix.nearby) ? new Set(fix.nearby.map(norm)) : null
    const keepIdx = fix.nearby === 'hide' ? [] : en.nearby_places.map((p: any, i: number) => {
      const n = norm(placeName(p))
      if (!n) return -1
      if (n === self || n === town || (n.length >= 8 && self.endsWith(n)) || (self.length >= 8 && n.endsWith(self))) return -1
      if (drop?.has(n)) return -1
      return i
    }).filter((i: number) => i >= 0)
    const src = Array.isArray(s.nearby_places) && s.nearby_places.length === en.nearby_places.length ? s.nearby_places : en.nearby_places
    s.nearby_places = keepIdx.map((i: number) => src[i])
  }
  // Field-level wording fixes. Where the Hindi text is not given, the corrected English is shown in its place.
  for (const [path, enOld, enNew, hiOld, hiNew] of fix.edits ?? []) {
    const [a, b] = path.split('.')
    const obj = b ? s[a] : s
    const key = b ?? a
    if (!obj || typeof obj[key] !== 'string') continue
    if (lang === 'hi' && hiOld && obj[key].includes(hiOld)) obj[key] = obj[key].replace(hiOld, hiNew)
    else if (obj[key].includes(enOld)) obj[key] = obj[key].replace(enOld, enNew)
    else if (lang === 'hi' && !hiOld) obj[key] = String(en?.[a]?.[key] ?? obj[key]).replace(enOld, enNew)
  }
  return shown
}
