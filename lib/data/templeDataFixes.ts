// Corrections to stored temple data, applied on every plain read (see models/Temple.ts), like the image fixes.
// Production data is never edited directly; when the database is corrected these entries can be removed.
// Coordinates are to about 1 km (good enough for "near me" and directions). Audit: December 2026.

export interface TempleDataFix { lat?: number; lng?: number; city?: string; deity?: string; type?: string; note: string }

export const TEMPLE_DATA_FIXES: Record<string, TempleDataFix> = {
  // Missing coordinates (these temples never showed up in "Temples near me")
  'golden-temple-amritsar':          { lat: 31.6200, lng: 74.8765, note: 'missing' },
  'prem-mandir':                     { lat: 27.5716, lng: 77.6726, note: 'missing' },
  'shrinathji-temple-nathdwara':     { lat: 24.9300, lng: 73.8215, note: 'missing' },
  'gajanan-maharaj-temple-shegaon':  { lat: 20.7927, lng: 76.6941, note: 'missing' },
  'birla-mandir-jaipur':             { lat: 26.8922, lng: 75.8155, note: 'missing' },
  'jagannath-temple-ahmedabad':      { lat: 23.0140, lng: 72.5935, note: 'missing' },
  'kapaleshwar-temple-nashik':       { lat: 20.0076, lng: 73.7929, note: 'missing' },
  'muktidham-temple-nashik':         { lat: 19.9527, lng: 73.8357, note: 'missing' },
  'jyotiba-temple-wadi-ratnagiri':   { lat: 16.7935, lng: 74.1789, note: 'missing' },
  'dwarkadhish-temple-kankroli':     { lat: 25.0617, lng: 73.8880, note: 'missing' },
  'bhavnath-mahadev-temple-junagadh':{ lat: 21.5232, lng: 70.5000, note: 'missing' },
  'gopnath-mahadev-temple':          { lat: 21.2050, lng: 72.1110, note: 'missing' },
  'achaleshwar-mahadev-temple':      { lat: 24.6296, lng: 72.7765, note: 'missing' },
  'adhar-devi-temple-mount-abu':     { lat: 24.6050, lng: 72.7130, note: 'missing' },
  'sanwaliya-seth-temple':           { lat: 24.7035, lng: 74.5380, note: 'missing (town level, please confirm)' },
  'charbhuja-temple-garhbor':        { lat: 25.2160, lng: 73.7220, note: 'missing (town level, please confirm)' },

  // Wrong coordinates or town
  'kappe-chennigaraya-temple-mysuru':{ lat: 13.1625, lng: 75.8652, city: 'Belur', note: 'is inside the Belur Chennakeshava complex, not Mysuru' },
  'shivleni-caves':                  { lat: 18.7370, lng: 76.3860, note: 'pointed to Nashik, the caves are at Ambajogai' },
  'hatkeshwar-temple-vadodara':      { lat: 23.7835, lng: 72.6380, note: 'pointed to Vadodara, the temple is at Vadnagar' },
  'humcha-jain-temple':              { lat: 13.8660, lng: 75.1650, note: 'about 70 km off' },
  'kukke-subramanya-temple':         { lat: 12.6650, lng: 75.6150, note: 'about 20 km off' },
  'venur-bahubali':                  { lat: 12.9950, lng: 75.1970, note: 'about 25 km off' },
  'shri-digambar-jain-atishaya-kshetra-mangitungi': { lat: 20.6980, lng: 74.2170, note: 'about 50 km off; same hill as mangi-tungi-jain-temple' },
  // Ellora: the Jain caves group sat on exactly the same point as Cave 32, and close to Kailasha (Cave 16)
  'ellora-jain-caves':               { lat: 20.0300, lng: 75.1795, note: 'separated from Cave 32 / Kailasha markers' },
  'ellora-jain-cave-32-indra-sabha': { lat: 20.0307, lng: 75.1806, note: 'separated from the Jain caves group marker' },

  // Wrong deity or tradition labels (8 Dec 2026 fact-check). Hindi labels are fixed in i18n-src/hi/temples.
  'mandapeshwar-caves':                { deity: 'Shiva', type: 'Cave', note: 'a Shiva cave shrine, was tagged Buddha/Buddhist' },
  'mata-kuan-rani-temple':             { deity: 'Kuan Rani (Princess of the Well)', type: 'Mixed', note: 'revered by Hindus and Tibetan Buddhists, was tagged Buddha' },
  'gnana-saraswati-temple-basar':      { deity: 'Saraswati', type: 'Temple', note: 'a Saraswati temple, was tagged Durga/Shakti' },
  'haridwar-har-ki-pauri':             { deity: 'Ganga', note: 'a Ganga ghat, was tagged Shiva' },
  'gop-sun-temple-gujarat':            { type: 'Temple', note: 'a Sun temple, was typed Shaiva' },
  'guruvayur-krishna-temple':          { type: 'Vaishnava', note: 'not one of the 108 Divya Desams' },
  'simhachalam-temple':                { type: 'Vaishnava', note: 'not one of the 108 Divya Desams' },
  'kasba-ganesh-temple-pune':          { type: 'Ganapatya', note: 'Pune\'s gramadevata, not an Ashtavinayak' },
  'sankat-mochan-hanuman-temple':      { type: 'Hanuman', note: 'a Hanuman temple, was typed Shaiva' },
  'shitaladevi-temple-mahim-mumbai':   { deity: 'Shitala Devi', note: 'was tagged Durga' },
  'kushinagar-mahaparinirvana-temple': { deity: 'Buddha', type: 'Buddhist', note: 'was typed UNESCO (it is not a World Heritage Site)' },
}

export function applyDataFix<T extends Record<string, any>>(t: T): T {
  if (!t || typeof t.slug !== 'string') return t
  const f = TEMPLE_DATA_FIXES[t.slug]
  if (!f) return t
  if (f.lat != null) (t as any).lat = f.lat
  if (f.lng != null) (t as any).lng = f.lng
  if (f.city && 'city' in t) (t as any).city = f.city
  if (f.deity && 'deity' in t) (t as any).deity = f.deity
  if (f.type && 'type' in t) (t as any).type = f.type
  return t
}
