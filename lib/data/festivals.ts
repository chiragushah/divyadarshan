// ─────────────────────────────────────────────────────────────────────────
//  Festivals of India — editorial reference content for DivyaDarshanam
//  Static data (not DB): festival write-ups are reference content, they don't
//  change like live data, so they ship with the code. To add a festival, copy
//  one block below and fill every field. Temple links use slug when known,
//  else `q` (a search term) which always resolves on /explore.
// ─────────────────────────────────────────────────────────────────────────

export interface FestivalTemple {
  name: string
  slug?: string   // deep-links to /temple/<slug> when the temple exists
  q?: string      // else links to /explore?q=<q> (always resolves)
  place?: string  // short location / why-here note
}

export interface Festival {
  slug: string
  name: string
  alsoKnown?: string          // regional / alternate names
  emoji: string
  image?: string              // real festival hero image (served from /public/festivals)
  accent: string              // card accent colour
  deity: string               // primary god/goddess worshipped
  deityGroup: string          // for filtering: Shiva | Vishnu & Avatars | Devi / Shakti | Ganesha | Surya | Murugan | Hanuman | Multi-faith | Sikh | Jain | Buddhist
  deityNote?: string
  season: string              // Winter | Spring | Summer | Monsoon | Autumn
  months: number[]            // 1-12, for month filtering
  whenText: string            // human-readable timing
  calendarBasis: string       // the Hindu/regional calendar tithi
  duration: string
  regionText: string          // where it is biggest
  significance: string        // WHY — meaning & mythology
  howToCelebrate: string[]    // the prescribed / traditional (shastric) way
  howCelebrated: string[]     // how it is ACTUALLY celebrated, region by region
  food: string[]              // festive foods at home
  prasad: string[]            // temple offerings / naivedya
  dance: { name: string; note: string }[]   // dance & performing arts
  temples: FestivalTemple[]   // where to experience it
  greeting?: string
  tip?: string

  // ── Enriched fields (added in the deep-research upgrade; optional so
  //    festivals can be upgraded one batch at a time without breaking others) ──
  dates2026?: string          // researched Gregorian date(s) for 2026
  dates2027?: string          // researched Gregorian date(s) for 2027
  dates2028?: string          // 2028 dates (India), added December 2026
  dateNote?: string           // e.g. how the date is fixed / that it shifts yearly
  mythology?: string          // the legend / scriptural story in depth
  history?: string            // origin & historical background
  ritualSteps?: { step: string; when?: string }[]  // step-by-step vidhi, with timing
  regional?: { region: string; note: string }[]    // precise regional/temple variations
  attire?: string[]           // what devotees traditionally wear (simple list — fallback)
  attireByRegion?: { region: string; note: string }[]  // state/region-wise attire detail
  prasadByRegion?: { region: string; note: string }[]  // state/region-wise prasad & offerings
  foodByRegion?: { region: string; note: string }[]    // state/region-wise festive food
}

export const FESTIVALS: Festival[] = [
  // ───────────────────────────── DIWALI ─────────────────────────────
  {
    slug: 'diwali',
    image: '/festivals/diwali.jpg',
    foodByRegion: [
      { region: 'North India', note: 'Kaju katli, soan papdi, gujiya, besan and motichoor ladoo; boxes of dry-fruit mithai exchanged as gifts.' },
      { region: 'South India', note: 'Adhirasam, Mysore pak, murukku and thattai; sweets after the pre-dawn oil bath.' },
      { region: 'Maharashtra', note: 'Faral — chakli, chivda, shankarpali, karanji and besan ladoo.' },
      { region: 'Bengal', note: 'Narkel naru (coconut balls), sandesh and nimki; khichuri bhog on Kali Puja night.' },
      { region: 'Gujarat', note: 'Ghughra, mathiya, chorafali and sweets to open the new business year.' },
    ],
    prasadByRegion: [
      { region: 'North India', note: 'Kheel (puffed rice) and batasha / sugar-candy, lotus and panchamrit offered to Goddess Lakshmi.' },
      { region: 'Bengal & Odisha (Kali Puja)', note: 'Red hibiscus and khichuri bhog; in the Shakta tradition some offer fish or meat to Kali.' },
      { region: 'South India', note: 'Panchamrit and sweets offered after the pre-dawn oil-bath worship (Naraka Chaturdashi).' },
      { region: 'Gujarat & Marwari', note: 'Shrifal (coconut), sheera and sweets offered with the Chopda (new ledger) puja.' },
      { region: 'Maharashtra', note: 'Faral — chakli, chivda, ladoo and karanji — offered to the deity.' },
    ],
    attireByRegion: [
      { region: 'North India', note: 'New silk and brocade; women in red or gold sarees, lehengas or Anarkali suits, men in kurta-pyjama, sherwani or bandhgala. Gold jewellery is especially auspicious.' },
      { region: 'Maharashtra', note: 'Women in paithani or nauvari (nine-yard) sarees; men in kurta with a pheta (turban) or dhoti-kurta.' },
      { region: 'South India (TN, AP, Karnataka)', note: 'After the pre-dawn oil bath, new clothes — women in Kanjeevaram/Mysore silk sarees, men in silk veshti with angavastram.' },
      { region: 'Bengal & Odisha (Kali Puja)', note: 'Festive sarees, often red-bordered white (laalpaar) tant or garad, worn through the night of Kali worship.' },
      { region: 'Gujarat & Rajasthan', note: 'Bandhani and brocade — women in ghagra-choli or embroidered sarees, men in bandhgala/jodhpuri, for the new financial year.' },
    ],
    dates2026: '8 November 2026 (Lakshmi Puja); Dhanteras 6 Nov, Govardhan 10 Nov, Bhai Dooj 11 Nov',
    dates2027: '29 October 2027 (Lakshmi Puja); the five days run 27–31 Oct',
    dates2028: '17 October 2028 (Lakshmi Puja); the five days run 15–19 Oct',
    dateNote: 'Lakshmi Puja is on the Amavasya (new moon) of Kartik, so the Gregorian date shifts each year between mid-October and mid-November. The puja is done in the Pradosh/sthir-lagna window after sunset — confirm the exact muhurat for your city.',
    mythology: 'Several great stories converge on this one new-moon night. In the North, Diwali is the night Lord Rama, Sita and Lakshmana returned to Ayodhya after fourteen years of exile and the slaying of Ravana, and the citizens lit rows of lamps to guide and welcome them home. Across India it is the night Goddess Lakshmi, who arose from the churning of the cosmic ocean, chose Vishnu and now walks the earth entering clean, lamp-lit homes to bestow prosperity. In the South, it marks Krishna slaying the demon Narakasura at dawn (Naraka Chaturdashi), freeing 16,000 captives. For Bengal and the East it is the night of the fierce, protective Goddess Kali, and for Jains the night Lord Mahavira attained nirvana in 527 BCE.',
    history: 'References to a lamp-lit autumn festival appear in Sanskrit texts and in the accounts of travellers such as the 11th-century scholar Al-Biruni. The five-day structure — Dhanteras, Naraka Chaturdashi, Lakshmi Puja, Govardhan/Annakut and Bhai Dooj — crystallised over centuries, weaving together harvest thanksgiving, the new financial year for trading communities, and the Rama and Lakshmi legends into one pan-Indian festival of light.',
    ritualSteps: [
      { when: 'Days before', step: 'Deep-clean, whitewash and declutter the home — Lakshmi is said to enter only where there is cleanliness, light and order.' },
      { when: 'Dhanteras (2 days before)', step: 'Buy gold, silver or new utensils; worship Lakshmi, Kubera and Dhanvantari; light the Yama Deepam lamp at the doorway after dusk.' },
      { when: 'Diwali morning', step: 'Draw a fresh rangoli and Lakshmi’s footprints at the threshold; string marigold toran; set out rows of earthen diya.' },
      { when: 'Pradosh / evening muhurat', step: 'Perform Lakshmi–Ganesha puja with lotus, kheel-batasha, coins and a new account book (Chopda Pujan for traders); light every lamp.' },
      { when: 'Through the night', step: 'Keep the home illuminated and the main door open, symbolically inviting the Goddess to enter and stay.' },
      { when: 'Next day', step: 'Govardhan Puja / Annakut — offer a “mountain of food” to Krishna; two days later, Bhai Dooj honours the brother–sister bond.' },
    ],
    regional: [
      { region: 'Ayodhya (UP)', note: 'Deepotsav — lakhs of diyas on the Saryu banks and a grand Ram Mandir darshan; a Guinness-record lamp display.' },
      { region: 'Varanasi', note: 'Dev Deepawali on Kartik Purnima (15 days later) lights all 84 ghats with over a million lamps — the most breathtaking night of all.' },
      { region: 'Bengal & Odisha', note: 'Kali Puja through the night with red hibiscus, the fierce Mother Goddess worshipped in grand pandals.' },
      { region: 'South India', note: 'Naraka Chaturdashi at dawn with a ceremonial oil-bath before sunrise; firecrackers at first light, less lamp-lighting.' },
      { region: 'Gujarat & Marwari', note: 'Chopda Pujan (worship of new account books) and Bestu Varas — the new financial year begins the day after Diwali.' },
    ],
    attire: ['New traditional clothes — the festival is a reason to wear your finest', 'Women: silk sarees, lehengas; bright reds, golds and jewel tones for Lakshmi', 'Men: kurta-pyjama, sherwani or dhoti-kurta', 'Gold jewellery, considered especially auspicious on these days'],
    name: 'Diwali',
    alsoKnown: 'Deepavali, Deepawali — the Festival of Lights',
    emoji: '🪔',
    accent: '#C0570A',
    deity: 'Goddess Lakshmi (with Lord Ganesha); Lord Rama',
    deityGroup: 'Devi / Shakti',
    deityNote: 'Lakshmi–Ganesha puja in most of India; marks Rama’s return to Ayodhya in the North; Kali Puja in Bengal; Bali Padyami in the South.',
    season: 'Autumn',
    months: [10, 11],
    whenText: 'October–November (new-moon night of Kartik)',
    calendarBasis: 'Amavasya (new moon) of Kartik; a five-day festival from Dhanteras to Bhai Dooj',
    duration: '5 days',
    regionText: 'Celebrated across all of India; Ayodhya, Varanasi and Amritsar are spectacular',
    significance:
      'Diwali is the victory of light over darkness and knowledge over ignorance. In the North it marks Lord Rama’s return to Ayodhya after fourteen years of exile and the defeat of Ravana, the city lighting rows of lamps to welcome him. Across India it is the night Goddess Lakshmi, the deity of prosperity, walks the earth and enters clean, well-lit, welcoming homes. In Bengal the same night is the fierce worship of Goddess Kali, and for Jains it marks Lord Mahavira’s attainment of moksha.',
    howToCelebrate: [
      'Clean and whitewash the home in the days before — Lakshmi enters only where there is cleanliness and order.',
      'Draw a rangoli and light rows of earthen diya at the threshold, windows and tulsi plant at dusk.',
      'Perform Lakshmi–Ganesha puja on the Amavasya evening, ideally during the Pradosh / sthir-lagna muhurat, with lotus, kheel-batasha and a new account book (Chopda Pujan for traders).',
      'Keep the house illuminated through the night and the main door open, symbolically inviting the Goddess.',
    ],
    howCelebrated: [
      'North India: diyas, fairy lights, firecrackers and gift-giving; Ayodhya’s Deepotsav lights lakhs of lamps on the Saryu banks.',
      'Varanasi: Dev Deepawali on Kartik Purnima (15 days later) turns all 84 ghats into a river of a million lamps — one of India’s most breathtaking sights.',
      'Bengal & Odisha: Kali Puja through the night with red hibiscus and deep devotion.',
      'South India: Naraka Chaturdashi at dawn with an oil-bath ritual before sunrise; fewer lamps, more family ritual.',
      'Gujarat & business communities: Chopda Pujan and the start of a new financial year on Bestu Varas.',
    ],
    food: ['Kaju katli, soan papdi and assorted mithai', 'Chakli, chivda, shankarpali and farsan (Maharashtra’s faral)', 'Besan & motichoor ladoo', 'Dry-fruit and milk sweets exchanged as gifts'],
    prasad: ['Kheel (puffed rice) and batasha / sugar-candy', 'Panchamrit', 'Coconut and lotus offered to Lakshmi'],
    dance: [
      { name: 'Folk garba & dandiya (Gujarat, tail end of the season)', note: 'Community circles continue into the festival in western India.' },
      { name: 'Lamp & aarti processions', note: 'Ghat aartis at Varanasi and Ayodhya are performance-scale spectacles.' },
    ],
    temples: [
      { name: 'Kashi Vishwanath & the Ghats (Dev Deepawali)', slug: 'kashi-vishwanath-temple', place: 'Varanasi — a million lamps on the Ganga' },
      { name: 'Ram Lalla / Ram Mandir (Deepotsav)', slug: 'ram-lalla-temple', place: 'Ayodhya, Uttar Pradesh' },
      { name: 'Sri Venkateswara Temple', slug: 'tirumala-venkateswara-temple', place: 'Tirupati — grand illumination' },
      { name: 'Dakshineswar Kali Temple', slug: 'dakshineswar-kali-temple', place: 'Kolkata — Kali Puja night' },
      { name: 'Golden Temple', slug: 'golden-temple-amritsar', place: 'Amritsar — Bandi Chhor Divas lights' },
    ],
    greeting: 'Shubh Deepavali!',
    tip: 'For the single most magical scene, time a Varanasi trip to Dev Deepawali on Kartik Purnima — fifteen days after Diwali — not Diwali night itself.',
  },

  // ───────────────────────────── HOLI ─────────────────────────────
  {
    slug: 'holi',
    image: '/festivals/holi.jpg',
    foodByRegion: [
      { region: 'North India', note: 'Gujiya, thandai (often with bhang), dahi vada and namkeen.' },
      { region: 'Rajasthan & UP', note: 'Ghevar, malpua, mathri and kachori.' },
      { region: 'Maharashtra', note: 'Puran poli and basundi.' },
      { region: 'Bengal (Dol)', note: 'Malpua, payesh and sweets with the saffron celebration.' },
    ],
    prasadByRegion: [
      { region: 'Braj (Vrindavan)', note: 'Gujiya and gulal offered to the deity first; flower petals at the Phoolon ki Holi of Banke Bihari.' },
      { region: 'North India', note: 'Thandai and gujiya offered; makhan-mishri to Krishna.' },
      { region: 'Maharashtra', note: 'Puran poli offered as naivedya at Holika Dahan.' },
      { region: 'Bengal (Dol)', note: 'Sweets and abir (coloured powder) offered to Radha-Krishna.' },
    ],
    attireByRegion: [
      { region: 'Braj (UP) — Vrindavan, Mathura, Barsana', note: 'Old white kurta-pyjama or dhoti that shows the gulal vividly; for temple visits (Banke Bihari), modest white cotton.' },
      { region: 'North India (general)', note: 'Old light-coloured or white cotton clothes you can discard after; oil the skin and hair first so colour washes off.' },
      { region: 'West Bengal (Dol / Basanta Utsav)', note: 'Yellow and basanti (saffron-yellow) sarees and kurtas — the palash-flower colour — famously at Santiniketan.' },
      { region: 'Maharashtra & Gujarat', note: 'Old clothes for the rang and matki-phod; traditional wear for Rang Panchami.' },
      { region: 'Punjab (Hola Mohalla)', note: 'The Nihang Sikhs wear their distinctive deep-blue bana robes and tall turbans for the Gatka and valour displays at Anandpur Sahib.' },
    ],
    dates2026: '4 March 2026 (Rangwali Holi); Holika Dahan on the eve, 3 March',
    dates2027: '22 March 2027 (Rangwali Holi); Holika Dahan 21 March',
    dates2028: '11 March 2028 (Rangwali Holi); Holika Dahan 10 March',
    dateNote: 'Holika Dahan falls on the full-moon (Purnima) of Phalguna and the colour-play is the next morning; the Gregorian date shifts across March each year. In Braj, festivities begin almost a week earlier.',
    mythology: 'The eve of Holi re-enacts the story of Prahlad: the demon-king Hiranyakashipu, enraged that his son Prahlad worshipped Vishnu, ordered his sister Holika — who had a boon making her immune to fire — to sit in a blaze with the boy on her lap. But devotion prevailed: Holika burned to ash while Prahlad, protected by the Lord, was untouched. The bonfire of Holika Dahan burns the triumph of faith over tyranny. The colours of the next day flow from Krishna, who, self-conscious about his dark complexion beside the fair Radha, was told by his mother Yashoda to simply colour Radha’s face however he wished — and so all of Braj plays with colour to celebrate a divine love that dissolves every distinction of caste, age and status.',
    history: 'Holi is among the oldest of Indian festivals, mentioned in the 4th-century poetry of Kalidasa and in earlier Puranic texts as a spring festival (Vasantotsava / Phalgunotsava). Mughal-era paintings depict emperors playing Holi, and the Braj traditions of Lathmar and Phoolon ki Holi have been documented for centuries.',
    ritualSteps: [
      { when: 'Eve (Purnima)', step: 'Gather for Holika Dahan — a community bonfire circumambulated with offerings of the new harvest, grain, coconut and sweets; pray for the burning away of negativity.' },
      { when: 'Next morning', step: 'Begin after remembering Vishnu/Krishna; elders apply the first tilak of dry gulal as a blessing.' },
      { when: 'Midday', step: 'Play freely with natural colours and water — the one day the social order is deliberately set aside; strangers and elders alike are smeared with colour.' },
      { when: 'Afternoon', step: 'Bathe, wear clean clothes, and visit elders and friends with sweets to mend relationships and start afresh.' },
    ],
    regional: [
      { region: 'Braj (Vrindavan–Mathura–Barsana)', note: 'A week of celebration: Lathmar Holi (women playfully “beat” men with sticks at Barsana), Phoolon ki Holi (flower-petal Holi at Banke Bihari) and Laddu Holi.' },
      { region: 'North India', note: 'Streets fill with gulal, water balloons, dhol and bhang thandai; the most exuberant public play.' },
      { region: 'Maharashtra & Gujarat', note: 'Rang Panchami and matki-phod — human pyramids break a hung pot, echoing Krishna’s butter-stealing.' },
      { region: 'West Bengal', note: 'Dol Jatra / Basanta Utsav — a gentler festival of song and saffron, famous at Santiniketan.' },
      { region: 'Punjab (Anandpur Sahib)', note: 'Hola Mohalla — martial-arts (Gatka) and valour displays by the Nihang Sikhs.' },
    ],
    attire: ['Old white or light cotton clothes — white shows the colours best and is easy to discard after', 'Clothes you don’t mind staining permanently', 'For temple visits (Braj): modest traditional wear', 'Oil your hair and skin beforehand so colour washes off more easily'],
    name: 'Holi',
    alsoKnown: 'Festival of Colours; Dhuleti / Rangwali Holi',
    emoji: '🎨',
    accent: '#C2185B',
    deity: 'Lord Krishna & Radha; Lord Vishnu (Narasimha–Prahlad)',
    deityGroup: 'Vishnu & Avatars',
    deityNote: 'The colours celebrate Krishna’s playful love for Radha in Braj; the eve honours Vishnu saving the devotee Prahlad from Holika.',
    season: 'Spring',
    months: [3],
    whenText: 'March (full-moon day of Phalguna)',
    calendarBasis: 'Phalguna Purnima — Holika Dahan on the eve, Rangwali Holi the next morning',
    duration: '2 days (a week-long affair in Braj)',
    regionText: 'All of North & West India; Vrindavan, Mathura and Barsana are the epicentre',
    significance:
      'Holi marks the arrival of spring and the triumph of devotion over arrogance. Its eve re-enacts the legend of Prahlad: the demoness Holika, immune to fire, burned to ash while the Vishnu-devoted child Prahlad was untouched — the bonfire of Holika Dahan is lit to remember this. The riot of colour the next day flows from Krishna, who, teased about his dark complexion beside fair Radha, playfully smeared colour on her — and so the whole of Braj plays with colour to celebrate divine love that dissolves all distinction.',
    howToCelebrate: [
      'On the eve, gather for Holika Dahan — a community bonfire, circumambulated with offerings of grain, coconut and new harvest.',
      'Begin the next morning after remembering Vishnu / Krishna; elders apply the first tilak of colour as blessing.',
      'Play with natural colours (gulal) and water, setting aside status and grievances — the one day the social order is deliberately turned upside down.',
      'Visit elders and exchange sweets to mend and renew relationships.',
    ],
    howCelebrated: [
      'Braj (Vrindavan–Mathura–Barsana): a week of Lathmar Holi (women playfully “beat” men with sticks), Phoolon ki Holi (flower petals at Banke Bihari), and Laddu Holi.',
      'Across North India: streets full of gulal, water balloons, dhol, bhang thandai and dancing.',
      'Maharashtra & Gujarat: Rang Panchami and matki-phod (human-pyramid pot-breaking) echo the Krishna legend.',
      'Bengal: Dol Jatra / Basanta Utsav — a gentler, song-and-saffron celebration, famously at Santiniketan.',
      'Punjab: Hola Mohalla at Anandpur Sahib — martial-arts and valour displays by the Nihang Sikhs.',
    ],
    food: ['Gujiya (sweet dumplings with khoya & dry fruit)', 'Thandai (often spiced; bhang in some regions)', 'Malpua & rabri', 'Dahi vada, puran poli and savoury namkeen'],
    prasad: ['Gujiya and gulal offered to the deity first', 'Panchamrit and makhan-mishri to Krishna', 'Petals from Banke Bihari’s Phoolon ki Holi'],
    dance: [
      { name: 'Raslila & Charkula (Braj)', note: 'Krishna–Radha folk theatre; the Charkula dancer balances a many-lamped pyramid on the head.' },
      { name: 'Dhamal & folk dhol circles', note: 'Spontaneous community dancing in the colour-play.' },
    ],
    temples: [
      { name: 'Banke Bihari Temple (Phoolon ki Holi)', slug: 'banke-bihari-temple', place: 'Vrindavan, Uttar Pradesh' },
      { name: 'Krishna Janmabhoomi', slug: 'krishna-janmabhoomi-temple', place: 'Mathura' },
      { name: 'Radha Rani Temple, Barsana (Lathmar Holi)', q: 'Barsana Radha Rani', place: 'Barsana, Uttar Pradesh' },
      { name: 'Dwarkadhish Temple', q: 'Dwarkadhish Dwarka', place: 'Dwarka, Gujarat' },
    ],
    greeting: 'Holi Hai! — Happy Holi!',
    tip: 'Braj Holi starts almost a week before the rest of India. Barsana’s Lathmar Holi and Banke Bihari’s flower Holi are bucket-list experiences — book stays months ahead.',
  },

  // ─────────────────────── NAVARATRI / DURGA PUJA ───────────────────────
  {
    slug: 'navaratri-durga-puja',
    image: '/festivals/navaratri-durga-puja.jpg',
    foodByRegion: [
      { region: 'North India', note: 'Vrat (fasting) food — kuttu/singhara puri, sabudana khichdi, samak rice, aloo and fruit.' },
      { region: 'Gujarat', note: 'Fafda-jalebi, dhokla and farsan through the Garba nights.' },
      { region: 'South India (Golu)', note: 'Nine varieties of sundal (spiced legumes) and kosambari, one each day.' },
      { region: 'West Bengal (Durga Puja)', note: 'Khichuri bhog, luchi-alur dom, begun bhaja and pujo-special sweets.' },
      { region: 'Maharashtra', note: 'Sabudana vada and khichdi, upvas thalipeeth and rajgira preparations.' },
    ],
    prasadByRegion: [
      { region: 'West Bengal', note: 'Anna/khichuri bhog with labra and payesh, cooked at the pandal and distributed to all.' },
      { region: 'South India (Golu)', note: 'Sundal — nine varieties of spiced legumes, a different one each day — offered and shared.' },
      { region: 'North India', note: 'The day’s bhog per the Navadurga form; halwa-puri-chana for the nine girls at Kanya Pujan.' },
      { region: 'Gujarat', note: 'Prasad of the garbo and the day’s offering, shared after Garba.' },
      { region: 'Maharashtra', note: 'Naivedya of the day — coconut and the Goddess’s favourite sweets.' },
    ],
    attireByRegion: [
      { region: 'Gujarat', note: 'Chaniya choli for women (mirror-work, bandhani) and kediyu with kafni/dhoti for men, worn for Garba — often matching the nine daily colours of the Goddess.' },
      { region: 'West Bengal', note: 'New sarees each day of Puja; the red-bordered white garad/tant saree is iconic, especially for Sindoor Khela on Dashami, worn with white-and-red bangles.' },
      { region: 'Tamil Nadu & Karnataka (Golu)', note: 'Silk sarees (Kanjeevaram, Mysore silk) for the women’s Golu visits and gift exchange.' },
      { region: 'Maharashtra', note: 'Nauvari (nine-yard) sarees and traditional jewellery.' },
      { region: 'North India', note: 'Salwar suits, lehengas and sarees, many following the nine daily colours; simple satvik-fast attire for the Kanya Pujan.' },
    ],
    dates2026: '11–20 October 2026 (Ghatasthapana 11 Oct; Durga Puja Shashthi–Dashami ~16–20 Oct; Vijayadashami 20 Oct)',
    dates2027: '30 September – 9 October 2027 (Vijayadashami 9 Oct)',
    dates2028: '19–27 September 2028 (Ghatasthapana 19 Sep; Durga Puja Ashtami–Navami ~26 Sep; Vijayadashami 27 Sep)',
    dateNote: 'Sharad Navaratri runs the first nine lunar days of Ashwin, ending on Vijayadashami (the tenth). Bengal’s Durga Puja peaks over the last four days (Shashthi to Dashami). Dates shift across Sep–Oct each year.',
    mythology: 'The great myth is the slaying of Mahishasura. The buffalo-demon had won a boon that no man or god could kill him, and he overran the heavens. The combined divine energies (shakti) of all the gods then took form as the Goddess Durga, radiant and ten-armed, each hand bearing a god’s weapon, riding a lion. For nine nights she battled the shape-shifting demon, destroying him on the tenth day — Vijayadashami, the “victory tenth.” Each of the nine nights honours one of the nine forms (Navadurga), and the days are grouped to worship Durga (power), Lakshmi (wealth) and Saraswati (wisdom) in turn. In Bengal, these same days mark Durga’s annual visit to her parental home with her children, before she returns to Shiva on Dashami.',
    history: 'Shakti worship is ancient, but the grand autumn Durga Puja took its public, community form in Bengal in the 18th century under zamindar patronage, growing into the “barowari” (public) pujas that now define Kolkata. Mysuru’s royal Dasara dates to the Vijayanagara empire and was formalised by the Wadiyars; UNESCO inscribed Kolkata’s Durga Puja on its Intangible Cultural Heritage list in 2021.',
    ritualSteps: [
      { when: 'Day 1 (Pratipada)', step: 'Ghatasthapana — install a consecrated kalash and sow barley seeds; invoke the Goddess for the nine nights.' },
      { when: 'Each day', step: 'Worship the day’s Navadurga form with her colour, flower and bhog; observe the Navratri fast (satvik food, no grain/onion/garlic).' },
      { when: 'Days 7–8', step: 'Saraswati worship and, for many, the display of books and instruments; Bengal’s Durga Puja begins with Shashthi and Bodhon.' },
      { when: 'Ashtami / Navami', step: 'Kanya Pujan (Kanjak) — worship nine young girls as the Goddess, wash their feet, feed them and offer gifts; Sandhi Puja in Bengal.' },
      { when: 'Dashami', step: 'Vijayadashami — the barley shoots are offered; in Bengal, Sindoor Khela and the emotional Bisarjan (idol immersion).' },
    ],
    regional: [
      { region: 'Gujarat', note: 'Nine nights of Garba and Dandiya-Raas around the sacred garbo lamp — the largest participatory folk-dance celebration on earth.' },
      { region: 'West Bengal', note: 'Durga Puja — artistic pandals, clay idols of Durga slaying Mahishasura, dhak drums, dhunuchi naach, and Bisarjan on Dashami.' },
      { region: 'Tamil Nadu, Karnataka, Andhra', note: 'Golu / Bommai Kolu — tiered displays of dolls and deities; women exchange visits, gifts and sundal.' },
      { region: 'Mysuru (Karnataka)', note: 'The royal Dasara — the illuminated palace and the Jamboo Savari elephant procession of Goddess Chamundeshwari.' },
      { region: 'North India', note: 'Ramlila theatre runs nightly through the nine days, climaxing in Dussehra.' },
    ],
    attire: ['Nine days, nine colours — many follow the daily colour of the Goddess (e.g. red, royal blue, yellow, green…)', 'Gujarat: chaniya choli (women) and kediyu (men) for Garba', 'Bengal: new sarees, the red-and-white for Sindoor Khela on Dashami', 'Traditional, modest wear for temple and pandal visits'],
    name: 'Navaratri & Durga Puja',
    alsoKnown: 'Sharad Navratri; Durga Puja; Golu; Dasara',
    emoji: '🌺',
    accent: '#D81B60',
    deity: 'Goddess Durga and her nine forms (Navadurga)',
    deityGroup: 'Devi / Shakti',
    deityNote: 'Nine nights to the Mother Goddess — Durga, Lakshmi and Saraswati worshipped across three sets of three nights; celebrates Durga’s slaying of the buffalo-demon Mahishasura.',
    season: 'Autumn',
    months: [9, 10],
    whenText: 'September–October (first nine days of Ashwin)',
    calendarBasis: 'Shukla Pratipada to Navami of Ashwin; the tenth day is Vijayadashami',
    duration: '9 nights + Vijayadashami',
    regionText: 'Gujarat (Garba), West Bengal (Durga Puja), Tamil Nadu (Golu), Mysuru (Dasara)',
    significance:
      'Navaratri — “nine nights” — is the great festival of the Divine Feminine, Shakti. It commemorates the Goddess Durga’s ten-day battle with the shape-shifting buffalo-demon Mahishasura, whom no god could defeat, ending in her victory on the tenth day. Each of the nine nights is dedicated to one of the Navadurga forms; the nine days are also grouped to honour Durga (power), Lakshmi (wealth) and Saraswati (wisdom). It is a time of fasting, inner purification and the reassertion of righteousness (dharma) over ego and evil.',
    howToCelebrate: [
      'Install a kalash (ghatasthapana) and sow barley seeds on day one; worship the Goddess daily through the nine nights.',
      'Observe the Navratri fast — satvik food, no grain/onion/garlic — as a bodily discipline supporting the worship.',
      'Worship a specific Navadurga form each day with her colour, flower and bhog.',
      'On Ashtami/Navami perform Kanya Pujan — worshipping nine young girls as embodiments of the Goddess, feeding them and offering gifts.',
    ],
    howCelebrated: [
      'Gujarat: nights of Garba and Dandiya-Raas around the sacred lamp (garbo) — the largest folk-dance celebration on earth.',
      'West Bengal: Durga Puja — grand artistic pandals, clay idols of Durga slaying Mahishasura, dhak drums, and the emotional Bisarjan (immersion) on Dashami.',
      'Tamil Nadu, Karnataka & Andhra: Golu / Bommai Kolu — tiered displays of dolls and deities, with women visiting and exchanging gifts.',
      'Mysuru: the royal Dasara — the illuminated palace and the Jamboo Savari elephant procession of Goddess Chamundeshwari.',
      'North India: Ramlila theatre runs nightly, climaxing in Dussehra.',
    ],
    food: ['Vrat foods — kuttu/singhara puris, sabudana khichdi, samak rice', 'Sundal (South — spiced legumes offered during Golu)', 'Bhog khichuri, labra & payesh (Bengal)', 'Fasting fruits, makhana and dry fruits'],
    prasad: ['Nine-day bhog per the Goddess’s form of the day', 'Kumkum, bangles and red chunri to the Devi', 'Bengal: anna-bhog (khichuri bhog) distributed from the pandal'],
    dance: [
      { name: 'Garba & Dandiya-Raas (Gujarat)', note: 'Circular devotional folk dance around the garbo lamp; dandiya uses paired sticks.' },
      { name: 'Dhunuchi Naach (Bengal)', note: 'Ecstatic dance with a smoking incense-censer before the Goddess during Durga Puja.' },
      { name: 'Bathukamma (Telangana)', note: 'Women dance in circles around a flower-stack honouring the Goddess.' },
    ],
    temples: [
      { name: 'Vaishno Devi Shrine', q: 'Vaishno Devi', place: 'Katra, J&K — peak pilgrimage' },
      { name: 'Kamakhya Devi Temple', slug: 'kamakhya-devi-temple', place: 'Guwahati, Assam — great Shakti Peetha' },
      { name: 'Chamundeshwari Temple (Mysuru Dasara)', slug: 'mysore-chamundeshwari-temple', place: 'Mysuru, Karnataka' },
      { name: 'Dakshineswar & Kalighat (Durga Puja)', slug: 'dakshineswar-kali-temple', place: 'Kolkata, West Bengal' },
      { name: 'Kanaka Durga Temple', slug: 'kanaka-durga-temple', place: 'Vijayawada, Andhra Pradesh' },
    ],
    greeting: 'Jai Mata Di! / Shubho Sharodiya!',
    tip: 'For sheer spectacle, pick your flavour: Kolkata for Durga Puja pandals, Ahmedabad/Vadodara for all-night Garba, or Mysuru for the royal Dasara procession.',
  },

  // ─────────────────────── DUSSEHRA / VIJAYADASHAMI ───────────────────────
  {
    slug: 'dussehra-vijayadashami',
    prasadByRegion: [
      {
        "region": "Tamil Nadu and Karnataka",
        "note": "Sundal (tempered legumes) is made daily during Navaratri and offered as prasad on Vijayadashami."
      },
      {
        "region": "Odisha",
        "note": "Temple prasad includes ghee-cooked rice with lentils and chhena sweets."
      },
      {
        "region": "Bengal",
        "note": "In Kolkata married women offer vermilion and sweets to Durga before sindoor khela."
      },
      {
        "region": "Uttar Pradesh and Delhi",
        "note": "Food is offered to the deity as bhog before it is served to the family."
      }
    ],
    image: '/festivals/dussehra-vijayadashami.jpg',
    foodByRegion: [
      { region: 'Gujarat', note: 'Fafda-jalebi — the quintessential Dussehra morning treat.' },
      { region: 'Maharashtra', note: 'Shira and sweets after the Seemollanghan and Shami-leaf exchange.' },
      { region: 'North India', note: 'Jalebi, imarti and festive sweets after the Ravana-dahan.' },
      { region: 'West Bengal', note: 'Sweets and sandesh shared after Sindoor Khela.' },
    ],
    attireByRegion: [
      { region: 'North India', note: 'Festive kurta-pyjama and sarees; yellow and red tones for the Ramlila and Ravana-dahan crowds.' },
      { region: 'Mysuru & Karnataka', note: 'Mysore silk sarees and traditional Kannada wear for the royal Dasara procession.' },
      { region: 'West Bengal', note: 'Red-and-white sarees for Sindoor Khela and Bisarjan on Vijayadashami.' },
      { region: 'Himachal (Kullu)', note: 'Traditional hill wear — Kullu shawls, pattu and the distinctive Kullu topi (cap) — for the valley’s week-long Dussehra.' },
    ],
    dates2026: '20 October 2026',
    dates2027: '9 October 2027',
    dates2028: '27 September 2028',
    dateNote: 'Vijayadashami is the tenth lunar day (Dashami) of Ashwin Shukla paksha, the day after Navaratri ends. The date shifts across late September–October each year.',
    mythology: 'Dussehra marks two victories of good over evil on the same tenth day. In the North it is the day Lord Rama killed the ten-headed demon-king Ravana of Lanka to rescue Sita — the culmination of the Ramayana — after invoking the Goddess (Durga) for strength. In the East it is the day Goddess Durga slew the buffalo-demon Mahishasura. It is also tied to the Mahabharata: on this day the Pandavas recovered their weapons from the Shami tree after their year of hiding, which is why warriors and artisans worship their tools (Ayudha Puja) and the Shami/Apta tree on Vijayadashami.',
    history: 'The Ramlila theatrical tradition and the burning of Ravana effigies are documented from at least the medieval period across the Hindi belt. Kullu’s week-long Dussehra, where hundreds of village deities converge, received international fair status; Mysuru’s Dasara procession is a royal tradition over four centuries old.',
    ritualSteps: [
      { when: 'Morning', step: 'Worship Rama and/or Durga; seek the strength to overcome one’s inner “Ravana” of ego, anger and vice.' },
      { when: 'Ayudha Puja', step: 'Clean and worship the tools, books, instruments and vehicles of one’s trade — the implements by which livelihood flows.' },
      { when: 'Vidyarambham', step: 'An auspicious day to begin a child’s education or any new learning (Aksharabhyasam).' },
      { when: 'Seemollanghana', step: 'Cross the village boundary and exchange Shami/Apta leaves as symbolic “gold” — a blessing for new ventures and journeys.' },
      { when: 'Dusk', step: 'Watch the Ravana-vadh — towering effigies of Ravana, Kumbhakarna and Meghnad, packed with fireworks, set ablaze after the Ramlila.' },
    ],
    regional: [
      { region: 'North India', note: 'Ten days of Ramlila climaxing in the burning of giant Ravana effigies at dusk before roaring crowds.' },
      { region: 'Kullu (Himachal)', note: 'A week-long Dussehra that begins when others end — 300+ village deities are carried in palanquin procession to honour Raghunath ji.' },
      { region: 'Mysuru (Karnataka)', note: 'The grand finale of Dasara — the golden howdah of Chamundeshwari on a caparisoned elephant through illuminated streets.' },
      { region: 'Bengal & East', note: 'Durga’s immersion (Bisarjan) with Sindoor Khela, women smearing one another with vermilion in farewell.' },
      { region: 'South India', note: 'Ayudha Puja and Vidyarambham; Saraswati worship for students and artisans.' },
    ],
    attire: ['Traditional festive wear — new or best clothes', 'Women: silk sarees and salwar suits in bright, auspicious colours', 'Men: kurta-pyjama or dhoti-kurta', 'Yellow and red tones are considered auspicious for the victory day'],
    name: 'Dussehra',
    alsoKnown: 'Vijayadashami; Dasara',
    emoji: '🏹',
    accent: '#E65100',
    deity: 'Lord Rama; Goddess Durga',
    deityGroup: 'Vishnu & Avatars',
    deityNote: 'The tenth day — Rama’s victory over Ravana in the North; Durga’s victory over Mahishasura in the East; also honours Saraswati and tools (Ayudha Puja).',
    season: 'Autumn',
    months: [10],
    whenText: 'October (tenth day of Ashwin, after Navaratri)',
    calendarBasis: 'Dashami of Ashwin Shukla paksha',
    duration: '1 day (climax of the Navaratri period)',
    regionText: 'Kullu, Mysuru, Varanasi, Delhi and across North India',
    significance:
      'Vijayadashami, the “victory tenth,” marks the triumph of good over evil on two fronts: Lord Rama’s slaying of the ten-headed king Ravana to rescue Sita, and Goddess Durga’s destruction of Mahishasura. It is considered one of the most auspicious days of the year to begin any new venture, learning or journey. In the martial and artisan traditions it is Ayudha Puja — the day weapons, tools and instruments are cleaned, worshipped and blessed.',
    howToCelebrate: [
      'Worship Rama and/or Durga and seek the blessing to overcome one’s inner “Ravana” of ego and vice.',
      'Perform Ayudha Puja / Shastra Puja — honour the tools of one’s trade, books and vehicles.',
      'Cross the Shami tree / exchange its leaves as “gold” (Seemollanghana), an auspicious act for new beginnings.',
      'Begin a child’s education (Vidyarambham / Aksharabhyasam) — an especially blessed day to start learning.',
    ],
    howCelebrated: [
      'North India: towering effigies of Ravana, Kumbhakarna and Meghnad are burned at dusk after Ramlila, crowds roaring as the fireworks-laden figures blaze.',
      'Kullu (Himachal): a week-long Dussehra where 300+ village deities are carried in procession to honour Raghunath ji — it begins when others end.',
      'Mysuru: the grand finale of Dasara — the gold howdah of Chamundeshwari on a caparisoned elephant through illuminated streets.',
      'Bengal & East: Durga’s immersion (Bisarjan) with sindoor-khela, women smearing each other with vermilion.',
      'South India: Ayudha Puja and Vidyarambham; Saraswati worship for students.',
    ],
    food: ['Jalebi & fafda (a Dussehra staple in Gujarat)', 'Shami-leaf and apta-leaf exchange', 'Festive sweets and savouries', 'Bengal: sweets after sindoor-khela'],
    prasad: ['Offerings to Rama and Durga', 'Blessed Shami / Apta leaves', 'Vehicles and tools garlanded and offered lemon & kumkum'],
    dance: [
      { name: 'Ramlila theatre', note: 'Ten-day enactment of the Ramayana climaxing in the Ravana-vadh.' },
      { name: 'Mysuru folk troupes & Dollu Kunitha', note: 'Drum-dance troupes accompany the Jamboo Savari procession.' },
    ],
    temples: [
      { name: 'Kullu Raghunath Temple', q: 'Kullu Raghunath', place: 'Kullu, Himachal — 300+ deities gather' },
      { name: 'Chamundeshwari Temple', slug: 'mysore-chamundeshwari-temple', place: 'Mysuru, Karnataka' },
      { name: 'Ram Lalla / Ram Mandir', slug: 'ram-lalla-temple', place: 'Ayodhya, Uttar Pradesh' },
      { name: 'Kashi Vishwanath', slug: 'kashi-vishwanath-temple', place: 'Varanasi — grand Ramlila tradition' },
    ],
    greeting: 'Shubh Vijayadashami!',
    tip: 'Kullu Dussehra is the contrarian’s choice — it starts on Vijayadashami and runs a week, with hundreds of palanquin-borne village gods converging on the valley.',
  },

  // ─────────────────────── MAHA SHIVARATRI ───────────────────────
  {
    slug: 'maha-shivaratri',
    foodByRegion: [
      {
        "region": "North India",
        "note": "Fasting meals are mostly grain substitutes served warm for the lingering winter chill; kuttu ki puri is popular."
      },
      {
        "region": "Western India (Maharashtra and Gujarat)",
        "note": "Fasting tables include sabudana dishes, rajgira breads and peanut-based dishes."
      },
      {
        "region": "Kashmir (Herath)",
        "note": "Kashmiri Pandits celebrate Herath over several days, with a feast that includes mutton and fish (gad) dishes such as rogan josh and yakhni, unlike the vegetarian fast elsewhere; the celebrations end with Salaam, an exchange of greetings."
      },
      {
        "region": "Odisha and parts of Bengal",
        "note": "Simple fruit-based fasting and milk offerings; at Lingaraj Temple, Bhubaneswar, devotees fast until the Mahadeep is carried up the spire around 10 PM or midnight, and the fast then ends."
      }
    ],
    prasadByRegion: [
      {
        "region": "Kashmir (Herath)",
        "note": "Walnuts soaked in water are kept overnight in a clay pot and distributed as prasad in place of sweets; the pot is worshipped in the form of Watuk (Vatuk) Bhairav."
      },
      {
        "region": "Varanasi",
        "note": "Devotees offer milk, water, honey and bael leaves to the linga at Kashi Vishwanath."
      },
      {
        "region": "Maharashtra",
        "note": "Temples perform abhishekam with milk, curd, honey, sugarcane juice and water."
      },
      {
        "region": "South India",
        "note": "Abhishekam uses milk, tender coconut water, sandalwood paste, vibhuti and bilva leaves."
      },
      {
        "region": "Western India",
        "note": "Panchamrit of milk, curd, honey, sugar and ghee is distributed afterwards as prasad."
      }
    ],
    image: '/festivals/maha-shivaratri.jpg',
    attireByRegion: [
      { region: 'Varanasi & North India', note: 'Simple white or earthy clothing for the all-night vigil; rudraksha malas and vibhuti (sacred ash) on the forehead.' },
      { region: 'Ujjain (Bhasma Aarti)', note: 'Traditional dress for the pre-dawn aarti; men often in dhoti, draped with a shawl against the February cold.' },
      { region: 'Himalayan & ascetic orders', note: 'Naga sadhus and aghoris in ash and minimal cloth; lay devotees in saffron.' },
      { region: 'South India (Chidambaram)', note: 'Women in silk sarees, men in veshti with angavastram, for the Nataraja abhishekams and dance offerings.' },
    ],
    dates2026: '15 February 2026',
    dates2027: '6 March 2027',
    dates2028: '23 February 2028',
    dateNote: 'Maha Shivaratri falls on the Chaturdashi of the dark fortnight of Phalguna (Magha in some regions). The worship is a night-long vigil through four prahars; the date shifts across Feb–March each year.',
    mythology: 'Many sacred events are tied to this night. It is held to be the night Shiva performed the Tandava — the cosmic dance of creation, preservation and dissolution — and the night of his marriage to Parvati. It is also the night Shiva manifested as the Lingodbhava, an infinite column of fire whose top and base neither Brahma nor Vishnu could find, humbling their pride. And during the churning of the ocean, when the deadly halahala poison emerged, Shiva drank it to save creation, holding it in his throat (which turned blue — Neelkantha); the night-long vigil honours his sacrifice.',
    history: 'Maha Shivaratri is attested in the Puranas and in centuries of temple tradition across the Shaiva world. The all-night abhishekam at the twelve Jyotirlingas, the Bhasma Aarti of Ujjain, and the gathering of ascetic orders (naga sadhus, aghoris) are traditions documented over many generations.',
    ritualSteps: [
      { when: 'Day', step: 'Observe the fast (nirjala or fruit-only) and prepare for a night of worship rather than feasting.' },
      { when: 'First prahar (dusk)', step: 'Bathe the Shiva-linga with water and milk; offer bilva (bael) leaves, chant “Om Namah Shivaya”.' },
      { when: 'Through four prahars (night)', step: 'Repeat abhishekam each prahar with milk, curd, honey, ghee and sugar; offer bhang, dhatura and cold water; recite the Mahamrityunjaya mantra.' },
      { when: 'All night', step: 'Keep the jagaran (vigil) — staying awake and inwardly alert is itself the worship; the planetary alignment is said to raise energy upward.' },
      { when: 'Next morning', step: 'Break the fast after the final aarti with simple satvik food.' },
    ],
    regional: [
      { region: 'The Jyotirlingas', note: 'Kashi Vishwanath, Somnath, Mahakaleshwar and Kedarnath see lakhs queue through the night for linga darshan and abhishek.' },
      { region: 'Ujjain', note: 'The unique Bhasma Aarti of Mahakaleshwar — the linga anointed with sacred ash before dawn (advance permission needed).' },
      { region: 'Himalayan & ascetic orders', note: 'Naga sadhus and aghoris gather; bhang, rudraksha and the trishul are central.' },
      { region: 'Chidambaram (Tamil Nadu)', note: 'Shiva as Nataraja, the cosmic dancer — special abhishekams and classical dance offerings.' },
      { region: 'Across India', note: 'Temples stay open all night; the continuous sound of bells and “Har Har Mahadev”.' },
    ],
    attire: ['Simple, clean traditional clothes suited to a night of worship', 'Many wear white or earthy tones; rudraksha malas and vibhuti (sacred ash)', 'Women: sarees or salwar suits in modest colours', 'Comfortable wear for the long night-vigil and temple queues'],
    name: 'Maha Shivaratri',
    alsoKnown: 'The Great Night of Shiva',
    emoji: '🔱',
    accent: '#1565C0',
    deity: 'Lord Shiva',
    deityGroup: 'Shiva',
    deityNote: 'The night Shiva performs the cosmic dance of creation, preservation and dissolution; also marks the union of Shiva and Parvati.',
    season: 'Winter',
    months: [2, 3],
    whenText: 'February–March (the 14th night of the dark fortnight of Phalguna/Magha)',
    calendarBasis: 'Chaturdashi of Krishna paksha, Magha/Phalguna',
    duration: '1 night (observed through four prahars)',
    regionText: 'All 12 Jyotirlingas and every Shiva temple in India',
    significance:
      'Maha Shivaratri, the “great night of Shiva,” is the most sacred night for the worship of Mahadeva. Tradition holds it to be the night Shiva performed the Tandava — the dance of cosmic creation, preservation and dissolution — and the night of his marriage to Parvati. Spiritually it is a night of stillness and ascent: the planetary positions are said to raise natural energy upward, so devotees keep vigil and stay awake, turning the night into a meditation. Fasting and the all-night worship of the Shiva-linga are believed to wash away accumulated sin and bestow liberation.',
    howToCelebrate: [
      'Fast through the day (nirjala or fruit-only) and keep a night-long vigil (jagaran).',
      'Perform the abhishekam of the Shiva-linga through the four prahars of the night — with water, milk, honey, curd, ghee and sugar.',
      'Offer bilva (bael) leaves, bhang, dhatura and cold water; chant “Om Namah Shivaya” and the Mahamrityunjaya mantra.',
      'Stay awake and inwardly alert — the vigil itself is the worship.',
    ],
    howCelebrated: [
      'At the Jyotirlingas — Kashi Vishwanath, Somnath, Mahakaleshwar, Kedarnath — lakhs queue through the night for linga darshan and abhishek.',
      'Ujjain: the unique Bhasma Aarti of Mahakaleshwar, the linga anointed with sacred ash.',
      'Himalayan & ascetic traditions: Naga sadhus and aghoris gather; bhang and rudraksha are central.',
      'Isha / Coimbatore and many cities: mass night-long satsang and meditation around the festival.',
      'Across India: temples stay open all night; the sound of “Har Har Mahadev” and bells is continuous.',
    ],
    food: ['Vrat fare — sabudana khichdi/vada, kuttu puri, singhare ki aloo', 'Thandai and bhang (traditional in the North)', 'Fruits, makhana, sweet-potato', 'Fast-breaking the next morning with simple satvik food'],
    prasad: ['Bilva leaves, milk and water offered on the linga', 'Bhang (cannabis leaf) and dhatura (traditional offerings)', 'Panchamrit from the abhishekam'],
    dance: [
      { name: 'Natesha / Bharatanatyam before Nataraja', note: 'At Chidambaram, Shiva as Nataraja — the cosmic dancer — is central; classical dancers perform in his honour.' },
      { name: 'Tandava-themed temple performances', note: 'Shiva-tandava stotra recitation and dance across Shaiva temples.' },
    ],
    temples: [
      { name: 'Kashi Vishwanath (Jyotirlinga)', slug: 'kashi-vishwanath-temple', place: 'Varanasi, Uttar Pradesh' },
      { name: 'Mahakaleshwar (Bhasma Aarti)', slug: 'mahakaleshwar-temple', place: 'Ujjain, Madhya Pradesh' },
      { name: 'Somnath (Jyotirlinga)', slug: 'somnath-temple', place: 'Prabhas Patan, Gujarat' },
      { name: 'Chidambaram Nataraja Temple', slug: 'chidambaram-nataraja-temple', place: 'Tamil Nadu' },
      { name: 'Kedarnath', slug: 'kedarnath-temple', place: 'Uttarakhand (winter darshan at Ukhimath)' },
    ],
    greeting: 'Har Har Mahadev!',
    tip: 'Ujjain’s Bhasma Aarti on Shivaratri is extraordinary but needs advance permission/booking. For all-night linga abhishek, Kashi Vishwanath and Somnath are unmatched.',
  },

  // ─────────────────────── KRISHNA JANMASHTAMI ───────────────────────
  {
    slug: 'krishna-janmashtami',
    image: '/festivals/krishna-janmashtami.jpg',
    foodByRegion: [
      { region: 'Braj & North India', note: 'Dhaniya panjiri, makhan-mishri, charanamrit and kheer for the midnight celebration.' },
      { region: 'Maharashtra', note: 'Gopalkala (poha, curd, butter) and dahi for the Dahi Handi.' },
      { region: 'Gujarat & West', note: 'Shrikhand-puri and milk sweets.' },
      { region: 'Udupi & South India', note: 'Chakli, appam and the elaborate Chhappan Bhog.' },
    ],
    prasadByRegion: [
      { region: 'Braj & North India', note: 'Dhaniya (coriander-seed) panjiri and makhan-mishri — the signature midnight prasad.' },
      { region: 'Udupi & South India', note: 'Chakli, appam and the elaborate Chhappan Bhog.' },
      { region: 'Maharashtra', note: 'Gopalkala — a mix of poha, curd and butter — shared after Dahi Handi.' },
      { region: 'ISKCON & Vaishnava temples', note: 'Chhappan Bhog (56 items) and tulsi-laden charanamrit.' },
    ],
    attireByRegion: [
      { region: 'Braj & North India', note: 'Yellow and peacock-blue/green honour Krishna; children dressed as baby Krishna (peacock feather, flute) and Radha.' },
      { region: 'Maharashtra (Dahi Handi)', note: 'Govinda teams in shorts and jerseys with saffron bandanas for the human-pyramid pot-breaking.' },
      { region: 'Gujarat (Dwarka)', note: 'Traditional wear — women in bandhani sarees and chaniya choli, men in kurta.' },
      { region: 'Kerala & Karnataka (Guruvayur, Udupi)', note: 'Kasavu and silk; boys dressed as Krishna for the Shobha Yatra processions.' },
    ],
    dates2026: '4 September 2026',
    dates2027: '24 August 2027',
    dates2028: '12–13 August 2028 (Smarta 12, Vaishnava 13; confirm locally)',
    dateNote: 'Janmashtami is the Ashtami of the dark fortnight of Bhadrapada; the birth is marked at midnight (Nishita Kaal). Smarta and Vaishnava traditions sometimes observe it on consecutive days — confirm your tradition’s date. Dahi Handi is the following day.',
    mythology: 'Krishna, the eighth avatar of Vishnu, was born at midnight in a Mathura prison to Devaki and Vasudeva. The tyrant-king Kamsa, Devaki’s brother, had been warned that her eighth child would kill him, and had slain her first seven. On the stormy night of Krishna’s birth, the prison guards fell asleep and the chains broke; Vasudeva carried the infant across the flooding Yamuna — the river parting and the serpent Shesha shielding them — to safety in Gokul, where Krishna grew up as the beloved butter-thief, the divine lover of Vrindavan, and later the charioteer who delivered the Bhagavad Gita at Kurukshetra.',
    history: 'Krishna worship is ancient and pan-Indian, from the Bhagavata Purana to the bhakti movements of Chaitanya in Bengal and the Alvars in the South. The public Dahi Handi human-pyramid tradition grew in Maharashtra; the midnight celebrations of Mathura–Vrindavan and the temple traditions of Dwarka, Udupi and Guruvayur are centuries old.',
    ritualSteps: [
      { when: 'Day', step: 'Observe the fast (often waterless) through the day; decorate a jhanki depicting Krishna’s birth and the crossing of the Yamuna.' },
      { when: 'Evening to midnight', step: 'Keep vigil with bhajan and kirtan; recount the birth story and sing of Krishna’s leelas.' },
      { when: 'Midnight (Nishita Kaal)', step: 'At 12, bathe the infant-Krishna idol (abhishek) with panchamrit, place him in a decorated cradle (jhula) and rock it; perform aarti.' },
      { when: 'After the birth', step: 'Offer makhan-mishri, panjiri and the Chhappan Bhog (56 items); break the fast with prasad.' },
      { when: 'Next day', step: 'Dahi Handi — human pyramids (govindas) break a high-hung pot of curd, re-enacting Krishna’s butter-stealing.' },
    ],
    regional: [
      { region: 'Mathura & Vrindavan', note: 'The epicentre — temple-wide midnight celebrations, jhankis and days of Raslila theatre in Krishna’s own land.' },
      { region: 'Maharashtra', note: 'Dahi Handi the next day — towering govinda pyramids in Mumbai and Pune compete for the pot and prize.' },
      { region: 'Dwarka & Gujarat', note: 'Grand darshan and processions at Krishna’s legendary kingdom.' },
      { region: 'Udupi (Karnataka)', note: 'Krishna Janmashtami and Vittla Pindi, with the famous Paryaya tradition and Kanakana Kindi darshan.' },
      { region: 'Kerala (Guruvayur) & ISKCON worldwide', note: 'Elaborate abhishek, Chhappan Bhog and all-night kirtan; children dressed as Krishna and Radha.' },
    ],
    attire: ['Traditional wear; yellow and peacock-blue/green honour Krishna’s colours', 'Children often dressed as baby Krishna (with peacock feather) or Radha', 'Women: silk sarees, often yellow or blue', 'Men: kurta-pyjama or dhoti-kurta'],
    name: 'Krishna Janmashtami',
    alsoKnown: 'Gokulashtami; Sri Krishna Jayanti',
    emoji: '🦚',
    accent: '#283593',
    deity: 'Lord Krishna (eighth avatar of Vishnu)',
    deityGroup: 'Vishnu & Avatars',
    deityNote: 'Celebrates the midnight birth of Krishna in Mathura’s prison to Devaki and Vasudeva.',
    season: 'Monsoon',
    months: [8, 9],
    whenText: 'August–September (eighth night of the dark fortnight of Bhadrapada)',
    calendarBasis: 'Ashtami of Krishna paksha, Bhadrapada — birth celebrated at midnight',
    duration: '1–2 days (Dahi Handi the next day)',
    regionText: 'Mathura–Vrindavan, Dwarka, Udupi, and Maharashtra (Dahi Handi)',
    significance:
      'Janmashtami celebrates the birth of Lord Krishna, the eighth avatar of Vishnu, born at midnight in a Mathura prison to free the world from the tyranny of the demon-king Kamsa. Krishna’s life — the mischievous butter-thief of Gokul, the divine lover of Vrindavan, the charioteer who delivered the Bhagavad Gita at Kurukshetra — embodies divine love, dharma and joy. The festival honours the moment the Divine descends to earth to restore righteousness, as promised in the Gita.',
    howToCelebrate: [
      'Fast through the day and break it only after the midnight birth-moment (Nishita Kaal).',
      'Keep vigil with bhajan and kirtan until midnight; at 12, bathe the infant-Krishna idol (abhishek) and rock it in a cradle (jhula).',
      'Offer makhan-mishri, panchamrit and 56 items (Chhappan Bhog) to the Lord.',
      'Decorate a jhanki depicting Krishna’s birth and the crossing of the Yamuna.',
    ],
    howCelebrated: [
      'Mathura & Vrindavan: the epicentre — temple-wide midnight celebrations, jhankis, and days of raslila theatre.',
      'Maharashtra: Dahi Handi the next day — human pyramids (govindas) break a high-hung pot of curd, re-enacting Krishna’s butter-stealing.',
      'Dwarka & Gujarat: grand darshan and processions at Krishna’s legendary kingdom.',
      'Udupi (Karnataka): Krishna Janmashtami and the following Vittla Pindi with the Paryaya tradition.',
      'ISKCON temples worldwide: elaborate abhishek, Chhappan Bhog and all-night kirtan.',
    ],
    food: ['Makhan-mishri (butter & sugar)', 'Panjiri (roasted flour with ghee, nuts)', 'Dhaniya panjiri prasad', 'Shrikhand, pedha and milk sweets', 'Chhappan Bhog — a 56-dish offering'],
    prasad: ['Makhan-mishri and panchamrit', 'Dhaniya (coriander-seed) panjiri', 'Tulsi-laden charanamrit', 'Chhappan Bhog distributed to devotees'],
    dance: [
      { name: 'Raslila (Braj)', note: 'Devotional dance-drama of Krishna and the gopis — the soul of Vrindavan’s celebration.' },
      { name: 'Kathak', note: 'The classical form itself grew from Krishna-leela story-telling; performed widely on Janmashtami.' },
      { name: 'Dahi Handi / Govinda troupes', note: 'Acrobatic human-pyramid teams in Maharashtra.' },
    ],
    temples: [
      { name: 'Krishna Janmabhoomi', slug: 'krishna-janmabhoomi-temple', place: 'Mathura — Krishna’s birthplace' },
      { name: 'Banke Bihari Temple', slug: 'banke-bihari-temple', place: 'Vrindavan, Uttar Pradesh' },
      { name: 'Dwarkadhish Temple', q: 'Dwarkadhish Dwarka', place: 'Dwarka, Gujarat' },
      { name: 'Udupi Sri Krishna Temple', q: 'Udupi Krishna', place: 'Udupi, Karnataka' },
      { name: 'Guruvayur Temple', slug: 'guruvayur-krishna-temple', place: 'Kerala — the “Dwarka of the South”' },
    ],
    greeting: 'Jai Shri Krishna! Happy Janmashtami!',
    tip: 'Mathura–Vrindavan is unforgettable at midnight but intensely crowded. For a calmer, deeply devotional darshan, Guruvayur and Udupi are superb.',
  },

  // ─────────────────────── GANESH CHATURTHI ───────────────────────
  {
    slug: 'ganesh-chaturthi',
    image: '/festivals/ganesh-chaturthi.jpg',
    foodByRegion: [
      { region: 'Maharashtra', note: 'Ukadiche modak (steamed) and fried modak, puran poli and karanji.' },
      { region: 'Goa (Chavath)', note: 'Nevri and patoleo (turmeric-leaf steamed rice sweet).' },
      { region: 'Karnataka & Tamil Nadu', note: 'Kozhukattai (modak) and chana usli/sundal.' },
      { region: 'Telangana', note: 'Modak and laddu, with pulihora.' },
    ],
    prasadByRegion: [
      { region: 'Maharashtra', note: 'Ukadiche modak — steamed rice-flour dumplings with coconut-jaggery — 21 offered to Ganesha, plus puran poli.' },
      { region: 'Goa (Chavath)', note: 'Nevri/karanji and modak, offered with the matoli canopy produce.' },
      { region: 'Karnataka & Tamil Nadu', note: 'Kozhukattai (modak) and chana sundal.' },
      { region: 'Telangana (Hyderabad)', note: 'Modak and the famous Khairatabad laddu.' },
    ],
    attireByRegion: [
      { region: 'Maharashtra', note: 'The signature look — women in nauvari or paithani sarees, men in kurta with a saffron/red pheta (turban) or dhoti-kurta, for the dhol-tasha processions and visarjan.' },
      { region: 'Goa (Chavath)', note: 'Traditional Konkani wear — women in kunbi/kashti sarees — for the home-centred celebration.' },
      { region: 'Telangana & Andhra (Hyderabad)', note: 'Silk sarees (Pochampally, Gadwal) and kurta-pyjama for the Khairatabad Ganesh and immersion.' },
      { region: 'Karnataka', note: 'Mysore silk sarees and traditional wear; often as part of the Gauri-Ganesha festival.' },
    ],
    dates2026: '14 September 2026 (idol installation); visarjan on Anant Chaturdashi, 25 Sep',
    dates2027: '4 September 2027 (installation); visarjan on Anant Chaturdashi, 14 Sep',
    dates2028: '23 August 2028 (installation); visarjan on Anant Chaturdashi, 2 Sep',
    dateNote: 'Ganesh Chaturthi is the fourth day (Chaturthi) of the bright fortnight of Bhadrapada; the ten-day festival ends with visarjan on Anant Chaturdashi. Households keep the idol for 1½, 5, 7 or 10 days. Dates shift across Aug–Sep.',
    mythology: 'Goddess Parvati created a boy from the turmeric-sandal paste of her body and set him to guard her door while she bathed. When Shiva returned and the boy — not knowing him — barred his way, an enraged Shiva severed his head. Seeing Parvati’s grief, Shiva vowed to restore him, fixing upon the boy the head of the first creature found facing north — an elephant. Thus Ganesha was reborn, and Shiva blessed him to be worshipped first before any other deity, as Vighnaharta, the remover of obstacles and the lord of beginnings.',
    history: 'Though Ganesha worship is ancient, the grand public Ganeshotsav was transformed into a mass community festival by Lokmanya Bal Gangadhar Tilak in 1893 in Pune, to unite people and foster nationalism during the freedom struggle. From there the sarvajanik (public) pandal tradition spread across Maharashtra and beyond.',
    ritualSteps: [
      { when: 'Chaturthi', step: 'Install a clay Ganesha idol and perform Pranapratishtha — invoking the deity into the murti with Vedic chant.' },
      { when: 'Daily', step: 'Offer 21 durva (grass) blades, red hibiscus and modak; perform the aarti “Sukhakarta Dukhaharta” morning and evening.' },
      { when: 'Chaturthi night', step: 'Avoid looking at the moon (the Mithya-dosh legend); if seen, recite the prescribed Syamantaka mantra.' },
      { when: 'Through the days', step: 'Host the deity as an honoured guest — bhajans, offerings and community darshan for 1½ to 10 days.' },
      { when: 'Anant Chaturdashi', step: 'Carry the idol in a joyous procession and immerse it (visarjan) with “Ganpati Bappa Morya, pudhchya varshi lavkar ya”.' },
    ],
    regional: [
      { region: 'Pune', note: 'The spiritual home of Ganeshotsav — the Dagdusheth Halwai Ganpati and the five Manache Ganpati processions.' },
      { region: 'Mumbai', note: 'Enormous public pandals — Lalbaugcha Raja draws millions — and mass visarjan at Girgaum Chowpatty.' },
      { region: 'Goa (Chavath)', note: 'A quieter, home-centred festival with matoli canopies of local produce and fierce idol artistry.' },
      { region: 'Hyderabad', note: 'The towering Khairatabad Ganesh and immersion in Hussain Sagar.' },
      { region: 'Ashtavinayak circuit (Maharashtra)', note: 'Pilgrimage to the eight self-manifested Ganesha shrines peaks in this period.' },
    ],
    attire: ['Traditional Maharashtrian wear is customary', 'Women: nauvari (nine-yard) or paithani sarees', 'Men: kurta with a pheta (turban) or dhoti-kurta', 'Saffron, red and gold festive tones'],
    name: 'Ganesh Chaturthi',
    alsoKnown: 'Vinayaka Chaturthi; Ganeshotsav',
    emoji: '🐘',
    accent: '#F57F17',
    deity: 'Lord Ganesha',
    deityGroup: 'Ganesha',
    deityNote: 'Birthday of the elephant-headed remover of obstacles and lord of beginnings.',
    season: 'Monsoon',
    months: [8, 9],
    whenText: 'August–September (fourth day of the bright fortnight of Bhadrapada)',
    calendarBasis: 'Chaturthi of Shukla paksha, Bhadrapada; immersion on Anant Chaturdashi (day 10)',
    duration: '1½ to 10 days',
    regionText: 'Maharashtra (above all Pune & Mumbai), Goa, Karnataka, Telangana',
    significance:
      'Ganesh Chaturthi celebrates the birth of Lord Ganesha, the elephant-headed son of Shiva and Parvati, revered as Vighnaharta — the remover of obstacles — and the deity invoked at the start of every undertaking, journey and worship. The festival welcomes Ganesha as an honoured guest into the home and community for up to ten days before a joyful farewell, symbolising the cycle of arrival, divine presence, and the release of the ego back into the formless. Lokmanya Tilak transformed it into a grand public festival to unite people during the freedom movement.',
    howToCelebrate: [
      'Install a clay Ganesha idol (pranapratishtha) with Vedic invocation on Chaturthi.',
      'Offer 21 durva (grass) blades, modak, red flowers and perform the daily aarti (“Sukhakarta Dukhaharta”).',
      'Avoid looking at the moon on Chaturthi night (the Mithya-dosh legend).',
      'On the final day carry the idol in procession and immerse it (visarjan) in water with “Ganpati Bappa Morya, pudhchya varshi lavkar ya”.',
    ],
    howCelebrated: [
      'Pune: home of the Dagdusheth Halwai Ganpati and the five Manache Ganpati; the processions are the cultural heart of the festival.',
      'Mumbai: enormous public pandals (Lalbaugcha Raja draws millions) and mass visarjan at Girgaum Chowpatty.',
      'Goa (Chavath): a quieter, home-centred festival with matoli canopies of local produce and fierce artistry.',
      'Hyderabad: the towering Khairatabad Ganesh and immersion in Hussain Sagar.',
      'Across the Ashtavinayak circuit of Maharashtra, pilgrimage peaks in this period.',
    ],
    food: ['Modak — steamed ukadiche modak & fried — Ganesha’s favourite', 'Puran poli', 'Motichoor & besan ladoo', 'Karanji and regional sweets'],
    prasad: ['Modak (21 offered)', 'Durva grass and red hibiscus', 'Panchamrit and coconut'],
    dance: [
      { name: 'Dhol-Tasha pathaks (Maharashtra)', note: 'Thunderous drum troupes lead the installation and visarjan processions.' },
      { name: 'Lezim & folk dance', note: 'Traditional rhythmic lezim troupes accompany the processions.' },
    ],
    temples: [
      { name: 'Siddhivinayak Temple', slug: 'siddhivinayak-temple', place: 'Mumbai, Maharashtra' },
      { name: 'Dagdusheth Halwai Ganpati', q: 'Dagdusheth Ganpati Pune', place: 'Pune, Maharashtra' },
      { name: 'Ashtavinayak — Morgaon (Moreshwar)', slug: 'ashtavinayak-morgaon-temple', place: 'Maharashtra — first of the eight' },
      { name: 'Ashtavinayak — Siddhatek', slug: 'ashtavinayak-siddhatek-temple', place: 'Maharashtra' },
    ],
    greeting: 'Ganpati Bappa Morya!',
    tip: 'Pune is the spiritual home of Ganeshotsav — the Manache Ganpati processions and Dagdusheth are magical. For scale, Mumbai’s Lalbaugcha Raja is overwhelming (plan for very long queues).',
  },

  // ─────────────────────── RAM NAVAMI ───────────────────────
  {
    slug: 'ram-navami',
    image: '/festivals/ram-navami.jpg',
    prasadByRegion: [
      { region: 'North India', note: 'Panjiri and fruit offered to the infant Rama; tulsi charanamrit.' },
      { region: 'South India', note: 'Panakam (jaggery-ginger drink) and kosambari offered and distributed.' },
      { region: 'Telangana (Bhadrachalam)', note: 'Panakam prasadam offered at the Sita Rama Kalyanam.' },
    ],
    foodByRegion: [
      { region: 'North India', note: 'Panjiri, kheer and vrat food; some keep a fast and break it with fruit.' },
      { region: 'South India', note: 'Panakam (jaggery-ginger drink), kosambari and neer mor (spiced buttermilk).' },
      { region: 'Maharashtra', note: 'Sunthavda and prasad after the midday birth aarti.' },
    ],
    attireByRegion: [
      { region: 'North India (Ayodhya)', note: 'Yellow and saffron — kurta-pyjama for men, sarees or suits for women; devotees carry flags for the Saryu snan and Rath Yatra.' },
      { region: 'South India', note: 'Women in silk sarees, men in veshti with angavastram, for the panakam seva and kalyanotsavam.' },
      { region: 'Telangana (Bhadrachalam)', note: 'Wedding-style festive wear for the Sita Rama Kalyanam — silk sarees and traditional men’s dress.' },
    ],
    dates2026: '26 March 2026',
    dates2027: '15 April 2027',
    dates2028: '3 April 2028',
    dateNote: 'Ram Navami is the Navami (ninth day) of the bright fortnight of Chaitra, the final day of Chaitra Navratri; the birth is marked at midday (Madhyahna). Dates shift across March–April each year.',
    mythology: 'Ram Navami celebrates the birth of Lord Rama, the seventh avatar of Vishnu, born at noon in Ayodhya to King Dasharatha and Queen Kausalya after the king performed a putrakameshti sacrifice. The gods had prayed to Vishnu to descend and rid the earth of the tyranny of the ten-headed demon-king Ravana, who could not be killed by gods or demons — only by a man. Rama’s life, told in Valmiki’s Ramayana and Tulsidas’s Ramcharitmanas, is the great model of dharma: the ideal son, husband, brother and king, the maryada purushottama.',
    history: 'Rama worship runs deep through the bhakti tradition, from Valmiki and Tulsidas to the Ramanandi sampradaya. Bhadrachalam’s Sita Rama Kalyanam tradition is centuries old, and Ayodhya has become the definitive centre of Ram Navami since the consecration of the Ram Mandir.',
    ritualSteps: [
      { when: 'Morning', step: 'Bathe, clean the puja space, and worship Rama, Sita, Lakshmana and Hanuman; many keep a fast.' },
      { when: 'Through the day', step: 'Read or recite the Ramayana / Ramcharitmanas and the Rama-raksha stotra; sing bhajans.' },
      { when: 'Madhyahna (noon)', step: 'At the birth-moment, place a baby-Rama idol in a decorated cradle, perform abhishek and aarti.' },
      { when: 'Offering', step: 'Offer panakam (jaggery-ginger drink), kosambari and the season’s first produce; distribute as prasad.' },
      { when: 'Evening', step: 'Attend kalyanotsavam (the Rama–Sita wedding re-enactment) or a shobha yatra where held.' },
    ],
    regional: [
      { region: 'Ayodhya (UP)', note: 'The grandest celebration — Saryu snan, Ram Mandir darshan and a city-wide Rath Yatra; the Surya Tilak on the deity at noon.' },
      { region: 'Bhadrachalam (Telangana)', note: 'Sita Rama Kalyanam — the celestial wedding of Rama and Sita re-enacted with deep devotion.' },
      { region: 'South India', note: 'Panakam, neer-mor (spiced buttermilk) and kosambari distributed; Rama-Sita kalyanotsavam performed.' },
      { region: 'North India', note: 'Shobha yatras, bhandaras and continuous Ramcharitmanas recitation.' },
    ],
    attire: ['Traditional wear; yellow and saffron are favoured', 'Women: silk sarees or salwar suits', 'Men: kurta-pyjama or dhoti-kurta', 'Simple, modest clothing for temple visits and fasting'],
    name: 'Ram Navami',
    alsoKnown: 'Sri Rama Navami',
    emoji: '🏹',
    accent: '#00695C',
    deity: 'Lord Rama (seventh avatar of Vishnu)',
    deityGroup: 'Vishnu & Avatars',
    deityNote: 'Celebrates the birth of Rama at noon in Ayodhya to King Dasharatha and Queen Kausalya.',
    season: 'Spring',
    months: [3, 4],
    whenText: 'March–April (ninth day of the bright fortnight of Chaitra)',
    calendarBasis: 'Navami of Shukla paksha, Chaitra — birth celebrated at midday; also the last day of Chaitra Navratri',
    duration: '1 day',
    regionText: 'Ayodhya, Bhadrachalam, Sitamarhi, Rameswaram and across India',
    significance:
      'Ram Navami marks the birth of Lord Rama, the seventh avatar of Vishnu and the maryada purushottama — the perfect embodiment of virtue, duty and righteous kingship. Born at noon in Ayodhya, Rama’s life as told in the Ramayana is the great model of dharma: the ideal son, husband, brother and ruler. The festival celebrates the descent of the Divine to uphold righteousness and destroy the demon-king Ravana. It also closes the nine days of Chaitra Navratri.',
    howToCelebrate: [
      'Fast and worship Rama, Sita, Lakshmana and Hanuman; the birth is marked at noon (Madhyahna).',
      'Read or recite the Ramayana / Ramcharitmanas and the Rama-raksha stotra.',
      'Place a baby-Rama idol in a cradle and perform abhishek and aarti at the birth-moment.',
      'Offer panakam, kosambari and the season’s first produce.',
    ],
    howCelebrated: [
      'Ayodhya: the grandest celebration — Saryu snan, Ram Mandir darshan and the Rath Yatra through the city.',
      'Bhadrachalam (Telangana): Sita Rama Kalyanam — the celestial wedding of Rama and Sita re-enacted with great devotion.',
      'South India: panakam (jaggery-ginger drink), neer-mor and kosambari distributed; Rama-Sita kalyanotsavam performed.',
      'Across North India: shobha yatras, bhandaras and Ramcharitmanas recitation.',
    ],
    food: ['Panakam (jaggery–cardamom–ginger drink)', 'Kosambari (soaked lentil salad)', 'Neer mor (spiced buttermilk)', 'Sabudana and vrat foods where fasting'],
    prasad: ['Panakam and kosambari', 'Tulsi and fruit', 'Dry-fruit panjiri'],
    dance: [
      { name: 'Ramlila & kalyanotsavam', note: 'Enactments of Rama’s story and the Sita-Rama wedding.' },
      { name: 'Classical kalyanam recitals', note: 'Carnatic and Bharatanatyam offerings on Rama themes, esp. in the South.' },
    ],
    temples: [
      { name: 'Ram Lalla / Ram Mandir', slug: 'ram-lalla-temple', place: 'Ayodhya — Rama’s birthplace' },
      { name: 'Hanuman Garhi', slug: 'hanuman-garhi-temple', place: 'Ayodhya, Uttar Pradesh' },
      { name: 'Bhadrachalam Sita Ramachandraswamy', q: 'Bhadrachalam Rama', place: 'Telangana — Sita Rama Kalyanam' },
      { name: 'Ramanathaswamy Temple', q: 'Rameswaram Ramanathaswamy', place: 'Rameswaram, Tamil Nadu' },
    ],
    greeting: 'Jai Shri Ram!',
    tip: 'Ayodhya is now the definitive Ram Navami destination after the Ram Mandir. For the moving Sita-Rama wedding ritual, Bhadrachalam is the classic choice.',
  },

  // ─────────────────────── HANUMAN JAYANTI ───────────────────────
  {
    slug: 'hanuman-jayanti',
    foodByRegion: [
      {
        "region": "Tamil Nadu, Andhra Pradesh and Karnataka",
        "note": "Vada mala: a garland of 11, 51 or 108 urad dal vadas spiced with black pepper, described as the most iconic South Indian offering."
      },
      {
        "region": "North India",
        "note": "Sweet boondi and besan laddoos are favoured; imarti is offered on Tuesdays."
      },
      {
        "region": "Punjab and Haryana",
        "note": "Many Hanuman temples serve langar, community meals open to all."
      },
      {
        "region": "Maharashtra",
        "note": "Temples hold bhandaras, community meals, with continuous Chalisa and Ramayana recitation."
      },
      {
        "region": "Andhra Pradesh",
        "note": "A grand feast distributes prasad to all attendees."
      }
    ],
    prasadByRegion: [
      {
        "region": "Uttar Pradesh",
        "note": "Prasad is distributed after Hanuman Chalisa recitation and mantra chanting."
      },
      {
        "region": "Delhi and Rajasthan",
        "note": "Sweets, especially laddoos, are the main offering."
      },
      {
        "region": "Tamil Nadu and Kerala",
        "note": "Devotees offer butter, vada malas and tulsi leaves at early temple visits."
      },
      {
        "region": "Andhra Pradesh and Telangana",
        "note": "Devotees apply sindoor to idols and offer betel leaves."
      },
      {
        "region": "Bihar and Jharkhand",
        "note": "Sweets and fruits are offered in gratitude."
      }
    ],
    image: '/festivals/hanuman-jayanti.jpg',
    attireByRegion: [
      { region: 'North India', note: 'Red and orange — kurta with a red tilak; devotees carry the Hanuman Chalisa for the day-long recitation.' },
      { region: 'Maharashtra', note: 'Traditional wear for the sunrise birth-story reading (Samarth Ramdas tradition).' },
      { region: 'Andhra & Telangana', note: 'Devotees on the 41-day Hanuman Deeksha wear saffron/orange with a mala; vibhuti and vermilion tilak.' },
      { region: 'Tamil Nadu', note: 'Traditional dress for the Anjaneya abhishek with vermilion and the vada-mala offering.' },
    ],
    dates2026: '2 April 2026 (North India, Chaitra Purnima)',
    dates2027: '20 April 2027 (North India)',
    dates2028: '9 April 2028 (North India)',
    dateNote: 'Observed on Chaitra Purnima in most of North India. Tamil Nadu marks Hanumath Jayanti in Margazhi (Dec–Jan), and Andhra/Telangana on Vaishakha (May) at the end of a 41-day Deeksha — so the date varies widely by region.',
    mythology: 'Hanuman was born to Anjana, an apsara, and Kesari, with the wind-god Vayu as his divine father (hence Pavanputra). As an infant he mistook the rising sun for a fruit and leapt to swallow it, and was struck down by Indra’s thunderbolt — which is why he is called Hanuman (“disfigured jaw”). Blessed with immortality and immense strength by the gods, he became the supreme devotee of Rama: he leapt across the ocean to Lanka to find Sita, burned the demon city with his flaming tail, and carried the entire Sanjivani mountain to save Lakshmana’s life. He embodies strength wholly surrendered to devotion.',
    history: 'Hanuman’s worship surged with the Ramayana bhakti tradition and especially with Tulsidas, who composed the Hanuman Chalisa and founded the Sankat Mochan temple in Varanasi. He is worshipped on Tuesdays and Saturdays as the remover of fear and the pacifier of Saturn (Shani).',
    ritualSteps: [
      { when: 'Morning', step: 'Bathe and begin early; many keep a fast and read the Sundarkand or the Ramayana.' },
      { when: 'Puja', step: 'Offer sindoor (vermilion) mixed with chameli (jasmine) oil, a betel-leaf garland, and boondi/laddoo.' },
      { when: 'Recitation', step: 'Recite the Hanuman Chalisa (often 108 times) and the Bajrang Baan; sing of Rama, since Hanuman dwells wherever Rama’s name is sung.' },
      { when: 'Evening', step: 'Light a diya with til or chameli oil before the deity; share prasad at the bhandara.' },
    ],
    regional: [
      { region: 'North India', note: 'Dawn-to-dusk Chalisa recitation, shobha yatras and huge bhandaras at Hanuman temples.' },
      { region: 'Varanasi (Sankat Mochan)', note: 'Founded by Tulsidas — continuous Chalisa paath and a landmark celebration.' },
      { region: 'Maharashtra', note: 'The Hanuman birth story (Samarth Ramdas tradition) is read at sunrise, the moment of his birth.' },
      { region: 'Andhra & Telangana', note: 'A 41-day Hanuman Deeksha culminates on Hanumath Jayanti in Vaishakha (May).' },
      { region: 'Tamil Nadu', note: 'Observed in Margazhi (Dec–Jan) with Anjaneya abhishek with vermilion and a vada-mala (garland of vadas).' },
    ],
    attire: ['Red and orange — Hanuman’s colours', 'Simple, clean traditional wear for the fast and recitation', 'Many devotees wear a red tilak and carry a Chalisa'],
    name: 'Hanuman Jayanti',
    alsoKnown: 'Hanuman Janmotsav',
    emoji: '🪔',
    accent: '#D84315',
    deity: 'Lord Hanuman',
    deityGroup: 'Hanuman',
    deityNote: 'Birth of the vanara devotee of Rama — the embodiment of strength, devotion, celibacy and selfless service.',
    season: 'Spring',
    months: [4],
    whenText: 'Usually April (full moon of Chaitra); Dec–Jan in Tamil Nadu',
    calendarBasis: 'Chaitra Purnima in most of India; Margazhi Amavasya in Tamil Nadu; varies by region',
    duration: '1 day',
    regionText: 'All of North India; major Hanuman kshetras nationwide',
    significance:
      'Hanuman Jayanti celebrates the birth of Lord Hanuman, the mighty vanara who is the supreme devotee (parama-bhakta) of Lord Rama. Born of the wind-god Vayu and Anjana, Hanuman embodies limitless strength, courage, humility, lifelong celibacy and selfless service — the ideal of devotion in action. Worshipping him is held to banish fear, evil influence and the troubles of Saturn (Shani), which is why his worship is especially strong on Tuesdays and Saturdays.',
    howToCelebrate: [
      'Recite the Hanuman Chalisa (often 108 times), the Sundarkand and Bajrang Baan.',
      'Offer sindoor (vermilion) and chameli-oil, a betel-leaf garland and boondi/laddu.',
      'Observe a fast and read Rama-katha, since Hanuman lives wherever Rama’s name is sung.',
      'Light a diya with til/chameli oil before the deity.',
    ],
    howCelebrated: [
      'North India: dawn-to-dusk Chalisa recitation, shobha yatras, and huge bhandaras at Hanuman temples.',
      'Sankat Mochan (Varanasi): founded by Tulsidas, a landmark celebration with continuous Chalisa paath.',
      'Maharashtra: reading of the Hanuman birth story (from Samarth Ramdas tradition) at sunrise.',
      'Tamil Nadu & Andhra: Hanumath Jayanti observed on a different date with Anjaneya abhishek with vermilion and vada-mala.',
    ],
    food: ['Boondi laddoo and besan ladoo', 'Churma and halwa', 'Banana and jaggery offerings', 'Vada-mala (garland of medu vada, South)'],
    prasad: ['Sindoor and chameli oil', 'Boondi / laddoo', 'Betel-leaf garland and bananas', 'Vada-mala in the South'],
    dance: [
      { name: 'Veera-themed folk performances', note: 'Mace (gada) and valour displays honour Hanuman’s strength.' },
      { name: 'Bhajan & Chalisa kirtan', note: 'Group chanting is the heart of the day rather than formal dance.' },
    ],
    temples: [
      { name: 'Sankat Mochan Hanuman Temple', slug: 'sankat-mochan-hanuman-temple', place: 'Varanasi — founded by Tulsidas' },
      { name: 'Salasar Balaji', slug: 'salasar-balaji-temple', place: 'Salasar, Rajasthan' },
      { name: 'Hanuman Garhi', slug: 'hanuman-garhi-temple', place: 'Ayodhya, Uttar Pradesh' },
      { name: 'Your nearest Hanuman temple', q: 'Hanuman temple', place: 'Find a Hanuman temple near you' },
    ],
    greeting: 'Jai Bajrang Bali! Jai Hanuman!',
    tip: 'Hanuman Jayanti falls on different dates in the North (Chaitra Purnima) and in Tamil Nadu (Margazhi). Check the regional date for the temple you plan to visit.',
  },

  // ─────────────────────── MAKAR SANKRANTI ───────────────────────
  {
    slug: 'makar-sankranti',
    image: '/festivals/makar-sankranti.jpg',
    foodByRegion: [
      { region: 'Maharashtra', note: 'Til-gul ladoo and til-gul polis (gulachi poli), puran poli.' },
      { region: 'Tamil Nadu (Pongal)', note: 'Sakkarai (sweet) and ven (savoury) pongal, sugarcane and vadai.' },
      { region: 'Punjab (Lohri/Maghi)', note: 'Makki di roti with sarson da saag, til-gur, rewari and gajak.' },
      { region: 'Gujarat (Uttarayan)', note: 'Undhiyu, chikki and jalebi enjoyed on the rooftops.' },
      { region: 'Assam & Bengal', note: 'Pitha, til laru and doi-chira (curd with flattened rice) for Bihu / Poush Sankranti.' },
    ],
    prasadByRegion: [
      { region: 'Maharashtra', note: 'Til-gul ladoo (sesame-jaggery) offered to the deity and exchanged with “til-gul ghya, god-god bola”.' },
      { region: 'Tamil Nadu (Pongal)', note: 'Sakkarai pongal — sweet jaggery rice cooked to overflow — offered to Surya.' },
      { region: 'North India', note: 'Til-laddu and khichdi offered; sesame sweets given in charity.' },
      { region: 'Gujarat', note: 'Chikki and til offered; undhiyu shared during Uttarayan.' },
      { region: 'Bengal & Assam', note: 'Pithe / pitha (rice cakes with jaggery and coconut) and til-based sweets.' },
    ],
    attireByRegion: [
      { region: 'Maharashtra', note: 'Women traditionally wear BLACK sarees on this one day — black absorbs the winter sun’s warmth and is considered auspicious only on Sankranti — with halwa (sugar-bead) jewellery.' },
      { region: 'Gujarat (Uttarayan)', note: 'Comfortable, bright casual wear for rooftop kite-flying all day; colourful cotton.' },
      { region: 'Tamil Nadu (Pongal)', note: 'New Kanjeevaram silk sarees for women and veshti with angavastram for men.' },
      { region: 'Punjab (Lohri)', note: 'Phulkari dupattas and bright salwar suits (women), kurta-pyjama with a shawl (men) around the bonfire.' },
      { region: 'Assam (Magh Bihu) & Bengal', note: 'Assam: the cream-and-red mekhela chador and gamcha; Bengal: traditional cotton for Poush Sankranti.' },
    ],
    dates2026: '14 January 2026',
    dates2027: '14 January 2027',
    dates2028: '15 January 2028',
    dateNote: 'One of the few solar-fixed Hindu festivals — it marks the Sun’s entry into Capricorn (Makara), which falls on 14 January (occasionally 15) almost every year, unlike the lunar festivals that shift.',
    mythology: 'Makar Sankranti marks the Sun entering Capricorn (Makara) and beginning Uttarayan — his auspicious six-month northward journey, considered a turn from darkness toward light. In one legend, the Sun God visits his estranged son Shani (Saturn, lord of Capricorn) on this day, a story of reconciliation. In the Mahabharata, the great Bhishma, who could choose the hour of his death, waited on his bed of arrows for Uttarayan to begin before leaving his body, for those who die in this period are said to attain liberation. It is also linked to the descent of the Ganga and to Kapil Muni at Ganga Sagar.',
    history: 'As a solar festival marking the Sun’s entry into Capricorn (Makara), near the winter solstice, Sankranti is among the most ancient observances, celebrated across the subcontinent under many regional names as a harvest thanksgiving and a holy-bathing day.',
    ritualSteps: [
      { when: 'Dawn', step: 'Take a holy dip in the Ganga, Godavari or a sacred tank — hugely meritorious on this day.' },
      { when: 'Sunrise', step: 'Offer arghya (water) to the rising Sun and worship Surya with the Gayatri.' },
      { when: 'Daan', step: 'Give charity of sesame (til), jaggery, khichdi, blankets and winter food to the needy.' },
      { when: 'Exchange', step: 'Share til-gul (sesame-jaggery sweets) with “til-gul ghya, god-god bola” — take this sweet and speak sweetly.' },
      { when: 'Honour the harvest', step: 'Cook the first new rice; worship and decorate cattle in gratitude.' },
    ],
    regional: [
      { region: 'Gujarat (Uttarayan)', note: 'The sky fills with kites in a mass, joyous two-day kite-flying festival with the cry of “kai po che!”' },
      { region: 'Tamil Nadu (Pongal)', note: 'A four-day harvest festival — the sweet Pongal rice boiled to overflow, and cattle worship on Mattu Pongal.' },
      { region: 'Punjab (Lohri, the eve)', note: 'Bonfires, sweets, and Bhangra/Gidda to welcome longer days.' },
      { region: 'Assam (Magh Bihu)', note: 'Community feasts, Meji bonfires and traditional games.' },
      { region: 'Prayagraj & Ganga Sagar', note: 'Lakhs take the sacred dip; Ganga Sagar Mela is among the largest gatherings in India.' },
    ],
    attire: ['Traditional festive wear in bright, warm colours', 'Maharashtra: women traditionally wear black sarees on this one day — black absorbs the winter sun’s warmth and is considered auspicious only now', 'Gujarat: comfortable wear for rooftop kite-flying', 'Yellow and orange tones honour the Sun'],
    name: 'Makar Sankranti',
    alsoKnown: 'Uttarayan; Pongal; Lohri; Magh Bihu; Poush Sankranti',
    emoji: '🪁',
    accent: '#F9A825',
    deity: 'Surya (the Sun God)',
    deityGroup: 'Surya',
    deityNote: 'Marks the sun’s transit into Capricorn (Makara) and the start of its northward journey (Uttarayan) — a turn toward light and auspiciousness.',
    season: 'Winter',
    months: [1],
    whenText: 'Around 14 January (one of the few solar-fixed Hindu festivals)',
    calendarBasis: 'Solar — the sun’s entry into Makara rashi (Capricorn)',
    duration: '1–4 days (regionally)',
    regionText: 'Celebrated all over India under many names and forms',
    significance:
      'Makar Sankranti marks the sun’s transition into Capricorn and the beginning of Uttarayan, its auspicious six-month northward journey. It is one of the few Indian festivals tied to the solar calendar, falling on roughly the same date each year. Symbolically it is the end of the dark, inauspicious period and the turn toward longer, warmer days — a time to let go of the past (the bitterness of sesame) and embrace sweetness and new beginnings. It is also a great harvest thanksgiving across the land.',
    howToCelebrate: [
      'Take a holy dip at dawn in the Ganga, Godavari or a sacred tank — hugely auspicious on this day.',
      'Worship Surya; offer arghya (water) to the rising sun and perform charity (daan) of sesame, jaggery and blankets.',
      'Exchange til-gul (sesame-jaggery) with the words “til-gul ghya, god-god bola” — take this sweet and speak sweetly.',
      'Honour the harvest and cattle; cook the first new rice.',
    ],
    howCelebrated: [
      'Gujarat (Uttarayan): the sky fills with kites in a mass, joyous kite-flying festival.',
      'Tamil Nadu (Pongal): a four-day harvest festival with the boiling-over of sweet Pongal rice and cattle worship (Mattu Pongal).',
      'Punjab (Lohri, the eve): bonfires, sweets and dancing to welcome longer days.',
      'Assam (Magh Bihu): community feasts, bonfires (Meji) and traditional games.',
      'Prayagraj & Ganga Sagar: lakhs take the sacred dip; Ganga Sagar Mela is among the largest gatherings in India.',
    ],
    food: ['Til-gul ladoo & til chikki (sesame-jaggery)', 'Pongal (sweet & ven, Tamil Nadu)', 'Puran poli (Maharashtra)', 'Khichdi (North); pitha (Assam & Bengal)'],
    prasad: ['Til and jaggery', 'Newly harvested rice (Pongal)', 'Sugarcane and winter produce'],
    dance: [
      { name: 'Bhangra & Gidda (Punjab, Lohri)', note: 'Exuberant harvest dances around the bonfire.' },
      { name: 'Bihu dance (Assam)', note: 'Magh/Bhogali Bihu folk dance of the harvest.' },
    ],
    temples: [
      { name: 'Prayagraj Sangam (holy dip)', q: 'Prayagraj Triveni Sangam', place: 'Prayagraj, Uttar Pradesh' },
      { name: 'Konark Sun Temple', slug: 'konark-sun-temple', place: 'Odisha — the great Surya temple' },
      { name: 'Ganga Sagar', q: 'Ganga Sagar Kapil Muni', place: 'Sagar Island, West Bengal' },
      { name: 'Tirumala Venkateswara', slug: 'tirumala-venkateswara-temple', place: 'Tirupati — Vaikunta period crowds' },
    ],
    greeting: 'Happy Makar Sankranti! Til-gul ghya, god-god bola.',
    tip: 'This is a rare fixed-date festival (~Jan 14). For the holy-dip experience, Prayagraj and Ganga Sagar are legendary — and in a Kumbh year, incomparable.',
  },

  // ─────────────────────── PONGAL ───────────────────────
  {
    slug: 'pongal',
    foodByRegion: [
      {
        "region": "Tamil Nadu",
        "note": "Sakkarai pongal of new rice cooked with milk, jaggery and cardamom in a pot until it boils over, and savoury ven pongal; sugarcane is offered alongside. Kaanum Pongal, the fourth day, is marked with a large family meal."
      },
      {
        "region": "Sri Lankan Tamil communities",
        "note": "Sakkarai (jaggery) pongal and ven (white) pongal are cooked in a clay pot. Only Surya Pongal and Mattu Pongal are observed, mainly Surya Pongal in urban areas."
      },
      {
        "region": "Mattu Pongal (cattle day)",
        "note": "Cattle are given sweet rice and sugarcane and are decorated with polished horns, flower garlands, beads and bells."
      }
    ],
    attireByRegion: [
      {
        "region": "Sri Lankan Tamil communities",
        "note": "New clothes are worn on Bhogi Pongal, the first day, when old belongings are cleared and homes decorated."
      }
    ],
    prasadByRegion: [
      {
        "region": "Tamil Nadu",
        "note": "Freshly cooked pongal and sugarcane are offered to Surya, then shared with the family."
      },
      {
        "region": "Sri Lanka",
        "note": "The cooked pongal is offered to Lord Ganesha and the Sun God, then shared with family and friends."
      },
      {
        "region": "Singapore",
        "note": "Pongal and sugarcane are offered in the household prayer room, then shared; prayers on Bhogi are addressed to Indra."
      }
    ],
    image: '/festivals/pongal.jpg',
    dates2026: '14–17 January 2026 (Bhogi 14, Thai/Surya Pongal 15, Mattu 16, Kaanum 17)',
    dates2027: '14–17 January 2027',
    dates2028: '14–17 January 2028 (Bhogi 14, Thai Pongal 15, Mattu 16, Kaanum 17)',
    dateNote: 'Pongal begins on the first day of the Tamil month of Thai and is solar-fixed, so it falls on roughly the same mid-January dates each year, overlapping Makar Sankranti. (Surya Pongal, the main day, is 15 January in some reckonings and 14 in others.)',
    mythology: 'Pongal is a harvest thanksgiving to the Sun, the rains and the earth. The third day, Mattu Pongal, carries a Shiva legend: Shiva sent his bull Nandi to tell humans to bathe daily and eat once a month, but Nandi mistakenly announced the reverse — to eat daily and bathe monthly. As penance for the extra food humans would now need, Shiva sent Nandi to earth to help till the fields, which is why cattle are honoured on this day. The name comes from the ritual of boiling the first rice until it ceremonially “pongals” — overflows — a sign of abundance, to cries of “Pongalo Pongal!”',
    history: 'Pongal is referenced in Sangam-era Tamil literature (over two millennia old) and is the most important festival of the Tamil calendar — a celebration of the agrarian year, the land and the sun that sustains it.',
    ritualSteps: [
      { when: 'Bhogi (day 1)', step: 'Discard the old — clean the home and light a bonfire of unwanted things; draw a fresh kolam.' },
      { when: 'Surya Pongal (day 2)', step: 'Cook sweet Pongal in a new clay pot outdoors facing the sun, let it boil over, and offer it to Surya with sugarcane and turmeric.' },
      { when: 'Mattu Pongal (day 3)', step: 'Bathe, paint and garland the cattle; worship them in thanks; Jallikattu (bull-taming) is held in parts of Tamil Nadu.' },
      { when: 'Kaanum Pongal (day 4)', step: 'Families gather, visit relatives and go on outings to close the festival.' },
    ],
    regional: [
      { region: 'Tamil Nadu (statewide)', note: 'Homes and temples draw elaborate kolam; the new Pongal rice is cooked communally with sugarcane everywhere.' },
      { region: 'Madurai region', note: 'The famous Alanganallur Jallikattu (bull-taming) around Mattu Pongal.' },
      { region: 'Temple towns', note: 'Deities are offered the first Pongal; grand chariot and folk celebrations follow.' },
      { region: 'Tamil diaspora', note: 'Celebrated with kolam, sadya and cultural programmes worldwide.' },
    ],
    attire: ['New traditional Tamil wear', 'Women: silk sarees (Kanjeevaram for the main day)', 'Men: veshti (dhoti) with angavastram', 'Bright, festive colours; children in new clothes'],
    name: 'Pongal',
    alsoKnown: 'Thai Pongal — the Tamil harvest festival',
    emoji: '🌾',
    accent: '#EF6C00',
    deity: 'Surya (the Sun God); Indra; cattle',
    deityGroup: 'Surya',
    deityNote: 'A harvest thanksgiving to the Sun, the rain-god and the earth; the second day (Surya Pongal) is dedicated to the Sun.',
    season: 'Winter',
    months: [1],
    whenText: 'Mid-January (14–17), coinciding with Makar Sankranti',
    calendarBasis: 'First day of the Tamil month of Thai; solar',
    duration: '4 days',
    regionText: 'Tamil Nadu, and Tamil communities worldwide',
    significance:
      'Pongal is Tamil Nadu’s great harvest thanksgiving — four days of gratitude to the Sun, the rains, the earth and the cattle that make the harvest possible. Its name comes from the ritual of boiling the first rice with milk and jaggery until it ceremonially overflows the pot, a sign of abundance and prosperity; everyone cries “Pongalo Pongal!” as it boils over. It celebrates the farmer’s year and the bounty of nature, and is among the most important festivals of the Tamil calendar.',
    howToCelebrate: [
      'Bhogi (day 1): discard the old, clean the home, light a bonfire of unwanted things.',
      'Surya Pongal (day 2): cook sweet Pongal in a new clay pot outdoors facing the sun and let it boil over; offer to Surya with sugarcane and turmeric.',
      'Mattu Pongal (day 3): bathe, paint and garland cattle, and worship them in thanks for their labour.',
      'Kaanum Pongal (day 4): families gather, visit relatives, and outings mark the close.',
    ],
    howCelebrated: [
      'Homes and temples draw elaborate kolam (rangoli) at the threshold.',
      'The new Pongal rice is cooked communally; sugarcane and freshly harvested produce are everywhere.',
      'Jallikattu — the traditional bull-taming sport — is held in parts of Tamil Nadu around Mattu Pongal.',
      'Temple deities are offered the first Pongal; village festivities and folk performances follow.',
    ],
    food: ['Sakkarai Pongal (sweet) & Ven Pongal (savoury)', 'Sugarcane', 'Vadai and payasam', 'Fresh harvest rice dishes'],
    prasad: ['Sakkarai Pongal offered to Surya and the deity', 'Sugarcane and turmeric', 'Fruits and new rice'],
    dance: [
      { name: 'Kolattam & Karagattam', note: 'Tamil folk dances — stick-dance and pot-balancing — performed at Pongal.' },
      { name: 'Mayilattam (peacock dance)', note: 'Temple folk-dance tradition seen in the festive season.' },
    ],
    temples: [
      { name: 'Meenakshi Amman Temple', slug: 'meenakshi-amman-temple', place: 'Madurai, Tamil Nadu' },
      { name: 'Ranganathaswamy Temple', q: 'Srirangam Ranganathaswamy', place: 'Srirangam, Tamil Nadu' },
      { name: 'Brihadeeswarar Temple', q: 'Thanjavur Brihadeeswarar', place: 'Thanjavur, Tamil Nadu' },
      { name: 'Palani Murugan Temple', slug: 'palani-murugan-temple', place: 'Palani, Tamil Nadu' },
    ],
    greeting: 'Pongalo Pongal! Happy Pongal!',
    tip: 'Pongal overlaps Makar Sankranti. The temple towns of Madurai and Thanjavur are stunning with fresh kolam and harvest offerings during these four days.',
  },

  // ─────────────────────── VASANT PANCHAMI ───────────────────────
  {
    slug: 'vasant-panchami',
    foodByRegion: [
      {
        "region": "Bengal",
        "note": "Bhog khichdi of rice, lentils and vegetables is shared among devotees; sweets include naru (coconut-jaggery balls), moya (popped Kanakchur rice with date-palm jaggery), patishapta and payesh. Kooler chutney (Indian plum) is a seasonal accompaniment."
      },
      {
        "region": "Bihar",
        "note": "Dahi chura (flattened rice with curd and jaggery or sugar) and khichdi."
      },
      {
        "region": "Western India",
        "note": "Sweets made with saffron, turmeric or gram flour are common."
      },
      {
        "region": "Maharashtra and Gujarat",
        "note": "Puran poli and sukhdi, both made with jaggery and wheat."
      },
      {
        "region": "Karnataka, Andhra Pradesh and Tamil Nadu",
        "note": "Bisi bele bath and kesari bath in Karnataka; pulihora in Andhra Pradesh and sakkarai pongal in Tamil Nadu; jaggery payasam across the southern states."
      }
    ],
    attireByRegion: [
      {
        "region": "Bengal and Eastern India",
        "note": "Students wear yellow in many shades, to school and neighbourhood Saraswati Puja pandals."
      },
      {
        "region": "North India",
        "note": "Yellow is worn, in keeping with the mustard-flower colour of the season, often for kite-flying."
      },
      {
        "region": "Western India",
        "note": "Yellow or light-coloured clothes are worn."
      }
    ],
    prasadByRegion: [
      {
        "region": "Bengal",
        "note": "Flowers and fruit, with naru, moya and kooler chutney, are offered to the Goddess; students place books and stationery near the idol."
      },
      {
        "region": "Andhra Pradesh and Tamil Nadu",
        "note": "Pulihora and sakkarai pongal are offered during prayers."
      }
    ],
    image: '/festivals/vasant-panchami.jpg',
    dates2026: '23 January 2026',
    dates2027: '11 February 2027',
    dates2028: '31 January 2028',
    dateNote: 'Vasant Panchami is the fifth day (Panchami) of the bright fortnight of Magha; it is an abujh (always-auspicious) muhurat needing no further calculation. Dates shift across late January–February.',
    mythology: 'When Brahma created the universe, he found it silent and lifeless. From his mouth he brought forth Saraswati — the goddess of knowledge, speech, music and the arts — and at the touch of her veena, sound, melody and meaning filled creation. Vasant Panchami honours her appearance and the awakening of wisdom. Falling at the cusp of spring (Vasant), the day is draped in yellow — the colour of ripening mustard fields and the returning sun — and it is the most auspicious day of the year to begin learning, music, writing or any art.',
    history: 'Saraswati worship on this day is an ancient tradition, especially strong in eastern India, among students and in the arts. The day is historically linked in Punjab with the Basant kite festival.',
    ritualSteps: [
      { when: 'Morning', step: 'Dress in yellow; set up a clay idol or image of Saraswati with yellow flowers.' },
      { when: 'Worship', step: 'Place books, pens, and instruments at the Goddess’s feet and worship them; refrain from using them until the puja is done.' },
      { when: 'Vidyarambham', step: 'Perform Akshar-abhyasam — a child’s first writing of letters, guided by an elder into the alphabet.' },
      { when: 'Offering', step: 'Offer yellow sweets, saffron rice and the season’s first blossoms; students seek the Goddess’s blessing before exams.' },
    ],
    regional: [
      { region: 'West Bengal & Bihar', note: 'Saraswati Puja in homes, schools and colleges with clay idols, alpana and pushpanjali offered by students.' },
      { region: 'North India', note: 'Yellow attire, yellow sweets and kite-flying; mustard-flower motifs everywhere.' },
      { region: 'Punjab', note: 'Historically the Basant kite festival, especially around Amritsar and Lahore.' },
      { region: 'Nationwide (students)', note: 'The classic day to start a child’s education, learn an instrument, or begin writing.' },
    ],
    attire: ['Yellow is the colour of the day — sarees, suits, kurtas and dupattas in yellow and saffron', 'Women: yellow or basanti sarees', 'Men: yellow or cream kurta', 'Children in yellow for Vidyarambham'],
    name: 'Vasant Panchami',
    alsoKnown: 'Saraswati Puja; Basant Panchami; Sri Panchami',
    emoji: '📖',
    accent: '#FBC02D',
    deity: 'Goddess Saraswati',
    deityGroup: 'Devi / Shakti',
    deityNote: 'Goddess of knowledge, music, art and wisdom; the day also heralds spring (Vasant).',
    season: 'Winter',
    months: [1, 2],
    whenText: 'January–February (fifth day of the bright fortnight of Magha)',
    calendarBasis: 'Panchami of Shukla paksha, Magha',
    duration: '1 day',
    regionText: 'West Bengal, Bihar, Odisha, UP, Punjab and across North & East India',
    significance:
      'Vasant Panchami honours Goddess Saraswati, the deity of knowledge, learning, music and the arts, and marks the arrival of spring. Yellow — the colour of mustard fields in bloom and of the awakening sun — dominates the day. It is considered one of the most auspicious days to begin learning, music, writing or any art, and the Goddess is worshipped by students, scholars, musicians and artists. The day is also auspicious (abujh muhurat) for weddings and new ventures.',
    howToCelebrate: [
      'Dress in yellow; worship Saraswati with yellow flowers, and place books, pens and instruments at her feet.',
      'Perform Vidyarambham / Akshar-abhyasam — a child’s first writing of letters, guided into the alphabet.',
      'Keep books and instruments for worship and refrain from using them until the puja is done.',
      'Offer yellow sweets and the season’s first blossoms.',
    ],
    howCelebrated: [
      'Bengal & Bihar: Saraswati Puja in homes, schools and colleges with clay idols, alpana and anjali offered by students.',
      'North India: kite-flying and yellow attire; mustard-flower motifs everywhere.',
      'Punjab: Basant kite festival, especially historically around Lahore/Amritsar.',
      'Students nationwide seek the Goddess’s blessing before the exam season.',
    ],
    food: ['Boondi/kesar sweets and yellow rice (kesari bhaat)', 'Rajbhog and yellow mithai', 'Khichuri bhog (Bengal)', 'Saffron & turmeric dishes'],
    prasad: ['Yellow flowers and yellow sweets', 'Boroi/plum and seasonal fruit (Bengal)', 'Ink, pen and books blessed at the Goddess’s feet'],
    dance: [
      { name: 'Classical music & dance offerings', note: 'Musicians and dancers begin new compositions as an offering to Saraswati.' },
      { name: 'Cultural programmes in schools', note: 'Recitals and performances mark the day in educational institutions.' },
    ],
    temples: [
      { name: 'Saraswati temples & Shakti Peethas', q: 'Saraswati temple', place: 'Find a Saraswati / Devi temple near you' },
      { name: 'Vishwanath & Vidya temples', slug: 'kashi-vishwanath-temple', place: 'Varanasi — city of learning' },
      { name: 'Kamakhya Devi Temple', slug: 'kamakhya-devi-temple', place: 'Guwahati, Assam' },
      { name: 'Kanchi Kamakshi Temple', slug: 'kanchi-kamakshi-temple', place: 'Kanchipuram, Tamil Nadu' },
    ],
    greeting: 'Happy Vasant Panchami! Jai Maa Saraswati!',
    tip: 'This is the most auspicious day of the year to start a child’s education, learn an instrument, or begin writing a book — many families plan Vidyarambham for it.',
  },

  // ─────────────────────── RATH YATRA ───────────────────────
  {
    slug: 'rath-yatra',
    foodByRegion: [
      {
        "region": "Puri – Gundicha Temple (Adapa Mandap)",
        "note": "During the deities' stay, Abadha (also called Anna Bhog) is served at the Adapa Mandap: ghee rice, sweet dal, vegetable and lentil dishes, mixed vegetables, a leafy stir-fry, a seasonal relish and kheer, cooked in the temple kitchens."
      },
      {
        "region": "Puri – Bahuda (return) and Mausi Maa Temple",
        "note": "Poda pitha, a cake of rice, black gram, jaggery and coconut cooked in ghee, is offered at the Mausi Maa Temple on the return journey. Mohan bhog (semolina ladoo), chatua and khakra are also named among return-journey offerings."
      },
      {
        "region": "Puri – devotees and street stalls",
        "note": "Khaja, dalma, pakhala bhata, chhena poda, bara ghuguni and gupchup are commonly sold to visitors during the festival days."
      },
      {
        "region": "Baripada (Mayurbhanj)",
        "note": "Sraddha ladoo of palm jaggery and chana dal is made in the Mausimaa Temple kitchen and handed out to devotees along the chariot route."
      }
    ],
    prasadByRegion: [
      {
        "region": "Puri – Anna Mahaprasad",
        "note": "Rice, dal, vegetable dishes and khichdi cooked in the temple kitchens and shared as Mahaprasad; during the Gundicha stay it is served as Abadha."
      },
      {
        "region": "Puri – Adhara Pana",
        "note": "A sweet drink of milk, sugar, banana and spices is offered to the deities on the chariots in large earthen pots, which are then broken. It is reported to be not for human consumption."
      },
      {
        "region": "Puri – Bahuda and Niladri Bije",
        "note": "Khaja is distributed from the temple kitchens on the 13th day as a sign of joy. Rasagola is offered on Niladri Bije; a large pot of it is reported to be prepared by priests of the Baladev Jew temple, Kendrapara."
      },
      {
        "region": "Gundicha stay",
        "note": "Peetha (rice and gram cakes), kotha bhog, khechudi bhog and thali bhog are offered during the nine-day sojourn."
      }
    ],
    image: '/festivals/rath-yatra.jpg',
    dates2026: '16 July 2026 (outward journey); Bahuda (return) ~24 July',
    dates2027: '5 July 2027',
    dates2028: '24 June 2028',
    dateNote: 'Rath Yatra is on the Dwitiya (second day) of the bright fortnight of Ashadha; the return journey (Bahuda Yatra) is eight days later. Dates shift across June–July each year.',
    mythology: 'The Rath Yatra is the annual journey in which Lord Jagannath, his brother Balabhadra and sister Subhadra leave the sanctum of the Jagannath Temple and travel on three colossal chariots to the Gundicha Temple — the home of their aunt (Mausi Maa) and, by tradition, Jagannath’s birthplace — where they stay a week before returning. One account holds that Subhadra wished to see the city, and the siblings rode out together to grant her wish. It is one of the very few occasions the deities step out of the sanctum, so that every person — including those who may never enter the temple — can receive darshan. Pulling the chariot ropes is believed to be deeply liberating.',
    history: 'The Rath Yatra of Puri is one of the oldest continuously-held chariot festivals in the world, documented for over 800 years and witnessed by medieval travellers. The English word “juggernaut” derives from the unstoppable rolling of Jagannath’s massive rath.',
    ritualSteps: [
      { when: 'Weeks before', step: 'Hereditary craftsmen build the three chariots anew each year from specified sacred wood (daru).' },
      { when: 'Yatra morning', step: 'The deities are brought out in the pahandi procession and installed on their chariots amid conch and cymbal.' },
      { when: 'Chhera Pahara', step: 'The Gajapati King sweeps the chariot platforms with a golden broom — a ritual of utter humility before the Lord.' },
      { when: 'The pull', step: 'The whole community pulls the raths by rope along the Bada Danda (Grand Road) to the Gundicha Temple.' },
      { when: 'Return (Bahuda)', step: 'After a week, the deities return; on the way the Suna Besha (golden attire) darshan is offered.' },
    ],
    regional: [
      { region: 'Puri (Odisha)', note: 'The original and greatest — millions throng the Bada Danda to pull the three towering raths amid a roar of “Jai Jagannath”.' },
      { region: 'Ahmedabad', note: 'India’s second-largest Rath Yatra, a centuries-old tradition through the old city.' },
      { region: 'Kolkata (Mahesh) & Serampore', note: 'The historic Mahesh Rath Yatra, among the oldest in the country.' },
      { region: 'Worldwide (ISKCON)', note: 'Rath Yatras are held in cities across the globe by ISKCON and Odia communities.' },
    ],
    attire: ['Traditional wear; many wear white or saffron', 'Women: cotton or silk sarees suited to the monsoon heat and crowds', 'Men: dhoti-kurta or simple kurta', 'Light, comfortable clothing for the long procession'],
    name: 'Jagannath Rath Yatra',
    alsoKnown: 'Ratha Jatra; the Chariot Festival of Puri',
    emoji: '🛕',
    accent: '#C62828',
    deity: 'Lord Jagannath (a form of Krishna/Vishnu), with Balabhadra & Subhadra',
    deityGroup: 'Vishnu & Avatars',
    deityNote: 'The annual journey of Lord Jagannath from his temple to the Gundicha Temple — the only time the deities leave the sanctum for all to see.',
    season: 'Monsoon',
    months: [6, 7],
    whenText: 'June–July (second day of the bright fortnight of Ashadha)',
    calendarBasis: 'Dwitiya of Shukla paksha, Ashadha',
    duration: '~9 days (outward journey to return, Bahuda Yatra)',
    regionText: 'Puri, Odisha (the original and greatest); echoed worldwide by ISKCON',
    significance:
      'The Rath Yatra is the extraordinary annual chariot festival in which Lord Jagannath, his brother Balabhadra and sister Subhadra leave the Jagannath Temple and are pulled on three colossal wooden chariots to the Gundicha Temple, their aunt’s home, where they stay for a week before returning. It is one of the only occasions the deities step out of the sanctum, so that even those who may never enter the temple can have darshan — a profound statement of the Lord coming to the people. Pulling the chariot ropes is believed to be deeply liberating.',
    howToCelebrate: [
      'Build the three chariots anew each year from sacred wood, by hereditary craftsmen.',
      'Perform the Chhera Pahara — the Gajapati king sweeps the chariots with a golden broom, a ritual of humility before the Lord.',
      'Pull the chariots by hand along the Grand Road (Bada Danda) with the whole community.',
      'Offer the Lord his ritual foods and observe the nine-day sojourn and the Bahuda (return) journey.',
    ],
    howCelebrated: [
      'Puri: millions throng the Bada Danda to pull the three towering raths; the air is a roar of conch, cymbal and “Jai Jagannath”.',
      'The deities’ absence and return are marked by special rituals including the Suna Besha (golden attire) on the return.',
      'ISKCON and Odia communities hold Rath Yatras in cities across India and the world.',
      'Ahmedabad and Kolkata (Mahesh) host India’s other famous historic Rath Yatras.',
    ],
    food: ['Chhappan Bhog / Mahaprasad of Puri (56 offerings cooked in earthen pots)', 'Khaja (layered sweet of Puri)', 'Dalma, khichdi and poda pitha', 'Abadha — the sanctified temple meal'],
    prasad: ['Puri Mahaprasad (Anna Mahaprasad)', 'Khaja', 'Tulsi and the deities’ nirmalya'],
    dance: [
      { name: 'Odissi', note: 'Odisha’s classical dance, born of temple ritual to Jagannath, is performed in his honour.' },
      { name: 'Gotipua & Sankirtan', note: 'Acrobatic boy-dancers and kirtan accompany the procession.' },
    ],
    temples: [
      { name: 'Jagannath Temple', slug: 'jagannath-temple-puri', place: 'Puri, Odisha — the original Rath Yatra' },
      { name: 'Gundicha Temple', q: 'Gundicha Temple Puri', place: 'Puri — the destination of the Yatra' },
      { name: 'Konark Sun Temple', slug: 'konark-sun-temple', place: 'Odisha — pair with a Puri visit' },
    ],
    greeting: 'Jai Jagannath!',
    tip: 'Puri during Rath Yatra is one of the most intense crowd experiences in India — plan logistics and stays far ahead, and the Suna Besha on the return is a spectacular bonus darshan.',
  },

  // ─────────────────────── ONAM ───────────────────────
  {
    slug: 'onam',
    foodByRegion: [
      {
        "region": "Thrikkakara (Kochi)",
        "note": "The Vamana temple serves Onasadya on Thiruonam: papad and banana chips, pickles, erissery, dal curry, sambar, olan, pachadi and ginger curry, ending with palada pradhaman and a spoonful of rasam sipped from the palm."
      }
    ],
    attireByRegion: [
      {
        "region": "Kerala – women",
        "note": "Kasavu (cream and gold-bordered) sarees are the preferred Onam dress."
      },
      {
        "region": "Kerala – men",
        "note": "A mundu paired with a matching shirt."
      },
      {
        "region": "South Kerala – Onakkodi",
        "note": "New clothes (onakkodi) are given as gifts, especially to close relatives, and worn on Thiruonam to welcome Mahabali."
      }
    ],
    prasadByRegion: [
      {
        "region": "Thrikkakara Temple",
        "note": "Poovada is described as the main offering on Thiruonam day; a mud form of Thrikkakarayappan is placed on a banana leaf and coated with rice-flour batter."
      }
    ],
    image: '/festivals/onam.jpg',
    dates2026: '26 August 2026 (Thiruvonam); the 10 days run ~17–26 Aug',
    dates2027: '12 September 2027 (Thiruvonam)',
    dates2028: '1 September 2028 (Thiruvonam)',
    dateNote: 'Onam follows the Malayalam solar calendar — Thiruvonam asterism in the month of Chingam — and the ten-day festival (Atham to Thiruvonam) shifts across August–September each year.',
    mythology: 'Onam celebrates the homecoming of King Mahabali, a just and generous asura ruler under whom, legend says, Kerala knew a golden age where all were equal and none went hungry. Alarmed by his growing power and popularity, the gods sent Vishnu as the dwarf Vamana, who begged Mahabali for as much land as he could cover in three steps. When the king agreed, Vamana grew to cosmic size and covered the earth and sky in two strides; for the third, the humble Mahabali offered his own head, and was pushed to the netherworld. Moved by his devotion, Vishnu granted him one boon: to return and visit his beloved people once every year. Onam is that annual homecoming.',
    history: 'Onam is Kerala’s most important festival, crossing all communities and faiths. The Vallam Kali snake-boat races and the Thrikkakara Vamana temple traditions are centuries old; Onam is the official state festival of Kerala.',
    ritualSteps: [
      { when: 'Atham (day 1)', step: 'Begin the pookalam — a flower carpet that grows larger and more intricate each of the ten days to welcome Mahabali.' },
      { when: 'Through the days', step: 'Set out the Onathappan (clay pyramids representing Vamana/Mahabali) and worship them; buy new clothes (Onakkodi).' },
      { when: 'Thiruvonam (day 10)', step: 'Serve the Onasadya — a grand vegetarian feast of 20–30+ dishes on a banana leaf — at midday.' },
      { when: 'Celebration', step: 'Vallam Kali boat races, Pulikali tiger-dance, Thiruvathira and temple festivities fill the day.' },
    ],
    regional: [
      { region: 'Thrikkakara (Kochi)', note: 'The Vamana temple — the ritual home of Onam, with the grandest ten-day festival.' },
      { region: 'Aranmula & Alappuzha', note: 'The spectacular snake-boat races (Aranmula Uthrattathi and the Nehru Trophy), crews of 100+ rowers.' },
      { region: 'Thrissur', note: 'Pulikali — painted “tiger” dancers parade through the streets.' },
      { region: 'Across Kerala', note: 'Homes compete in pookalam and prepare the Onasadya; a festival of equality and shared abundance.' },
    ],
    attire: ['Kerala’s traditional kasavu — cream cotton with a gold border', 'Women: kasavu saree or set-mundu (mundum neriyathum), often with jasmine in the hair', 'Men: kasavu mundu with a shirt or angavastram', 'The cream-and-gold look is the signature of Onam'],
    name: 'Onam',
    alsoKnown: 'Thiruvonam — Kerala’s harvest festival',
    emoji: '🌼',
    accent: '#2E7D32',
    deity: 'Lord Vamana (Vishnu avatar) & King Mahabali',
    deityGroup: 'Vishnu & Avatars',
    deityNote: 'Welcomes the beloved asura-king Mahabali on his annual visit to his people; Vamana, Vishnu’s dwarf avatar, is central to the legend.',
    season: 'Monsoon',
    months: [8, 9],
    whenText: 'August–September (the asterism Thiruvonam in the Malayalam month of Chingam)',
    calendarBasis: 'Malayalam solar calendar — ten days ending on Thiruvonam',
    duration: '10 days',
    regionText: 'Kerala and Malayali communities everywhere',
    significance:
      'Onam is Kerala’s grand harvest festival and the homecoming of the legendary King Mahabali — a just and generous asura ruler under whom, legend says, Kerala knew a golden age of equality and plenty. To check his growing power, Vishnu took the form of the dwarf Vamana and, in three strides, sent Mahabali to the netherworld — but granted him one boon: to visit his beloved people once a year. Onam celebrates that annual return, a festival of homecoming, equality, gratitude and shared abundance that crosses all communities in Kerala.',
    howToCelebrate: [
      'Lay a pookalam — an intricate circular flower carpet — growing larger over the ten days to welcome Mahabali.',
      'Set out the Onathappan (a clay pyramid representing Vamana/Mahabali) and worship it.',
      'Serve the Onasadya — a grand vegetarian feast of 20–30+ dishes on a banana leaf.',
      'Wear new clothes (Onakkodi) and honour the spirit of equality and welcome.',
    ],
    howCelebrated: [
      'Homes compete in elaborate pookalam flower carpets and prepare the Onasadya.',
      'Vallam Kali — the spectacular snake-boat races, with crews of a hundred rowers — draw huge crowds (Aranmula, Nehru Trophy).',
      'Pulikali (tiger dance), Thiruvathira, and temple festivities fill the ten days.',
      'Thrikkakara Temple (the Vamana temple) is the ritual centre of Onam.',
    ],
    food: ['Onasadya — the great banana-leaf feast', 'Payasam (ada pradhaman, palada)', 'Avial, olan, thoran, sambar, rasam', 'Banana chips and sharkara varatti'],
    prasad: ['Offerings to Onathappan / Vamana', 'Payasam', 'Fresh flowers and new harvest'],
    dance: [
      { name: 'Thiruvathira Kali', note: 'Graceful circular women’s dance around a lamp, central to Onam.' },
      { name: 'Pulikali (tiger dance)', note: 'Painted “tiger” dancers parade, especially in Thrissur.' },
      { name: 'Kathakali', note: 'Kerala’s majestic classical dance-drama is staged during the season.' },
    ],
    temples: [
      { name: 'Thrikkakara Vamana Temple', q: 'Thrikkakara temple', place: 'Kochi — the home of Onam' },
      { name: 'Guruvayur Sri Krishna Temple', slug: 'guruvayur-krishna-temple', place: 'Thrissur, Kerala' },
      { name: 'Padmanabhaswamy Temple', q: 'Padmanabhaswamy Thiruvananthapuram', place: 'Thiruvananthapuram, Kerala' },
      { name: 'Aranmula Parthasarathy (boat race)', q: 'Aranmula temple', place: 'Aranmula, Kerala' },
    ],
    greeting: 'Happy Onam! Onam Ashamsakal!',
    tip: 'Thiruvonam is the main day, but the ten-day build-up is the real experience — time it with a snake-boat race (Aranmula or the Nehru Trophy at Alappuzha).',
  },

  // ─────────────────────── UGADI / GUDI PADWA ───────────────────────
  {
    slug: 'ugadi-gudi-padwa',
    attireByRegion: [
      {
        "region": "Maharashtra (Gudi Padwa)",
        "note": "Women commonly wear Paithani or nauvari sarees with accessories such as green glass bangles, a nath and a chandrakor bindi; men wear a dhoti-kurta."
      },
      {
        "region": "Andhra Pradesh, Telangana and Karnataka (Ugadi)",
        "note": "New clothes are worn; yellow, green, red and white are popular colours, with silk or cotton sarees for women and kurta or dhoti for men."
      }
    ],
    image: '/festivals/ugadi-gudi-padwa.jpg',
    prasadByRegion: [
      { region: 'Andhra, Telangana & Karnataka', note: 'Ugadi pachadi (six-taste mix) offered to the deity first; neem flowers and jaggery.' },
      { region: 'Maharashtra (Gudi Padwa)', note: 'Neem-jaggery and puran poli offered; the Gudi worshipped with flowers.' },
    ],
    foodByRegion: [
      { region: 'Karnataka', note: 'Obbattu/holige (sweet stuffed flatbread) and bevu-bella (neem-jaggery).' },
      { region: 'Andhra & Telangana', note: 'Ugadi pachadi (six-taste), pulihora and bobbatlu.' },
      { region: 'Maharashtra (Gudi Padwa)', note: 'Puran poli and shrikhand-puri.' },
      { region: 'Goa (Konkani)', note: 'Sanna (steamed rice cakes) and patoleo.' },
    ],
    dates2026: '19 March 2026',
    dates2027: '7 April 2027',
    dates2028: '27 March 2028',
    dateNote: 'Both fall on Chaitra Shukla Pratipada — the first day of the Hindu lunar new year — so they share a date, shifting across March–April each year.',
    mythology: 'Tradition holds that Lord Brahma created the universe on this day and set time itself in motion, making it the start of a new age (yuga-adi → Ugadi). In Maharashtra, Gudi Padwa also recalls the day Lord Rama returned to Ayodhya and was crowned after defeating Ravana — the raised Gudi flag is a banner of that victory and of triumph in general. It is also linked to the start of Shalivahana’s reign and the Shalivahana Shaka calendar.',
    history: 'The Shalivahana Shaka era, used across the Deccan, begins from this day. The raising of the Gudi and the reading of the new year’s Panchanga (almanac) are long-standing Deccan and Maharashtrian traditions.',
    ritualSteps: [
      { when: 'Morning', step: 'Clean and decorate the home; draw rangoli and hang mango-leaf toran at the door.' },
      { when: 'Gudi (Maharashtra)', step: 'Raise the Gudi at the doorway — a bright cloth, neem and mango leaves, flowers and an inverted silver/copper pot on a bamboo — for victory and prosperity.' },
      { when: 'Ugadi Pachadi', step: 'Eat the ritual six-taste mix (neem, jaggery, raw mango, tamarind, chilli, salt) — a reminder that the year ahead holds all of life’s flavours.' },
      { when: 'Panchanga Sravanam', step: 'Hear the new year’s almanac read aloud — forecasts for the coming year — at home or temple.' },
      { when: 'New beginnings', step: 'Begin new ventures, purchases and accounts on this auspicious day.' },
    ],
    regional: [
      { region: 'Andhra, Telangana, Karnataka (Ugadi)', note: 'Ugadi Pachadi, new clothes, temple visits and literary gatherings (Kavi Sammelanam).' },
      { region: 'Maharashtra & Goa (Gudi Padwa)', note: 'Gudis rise over doorways; grand shobha yatras in Mumbai (Girgaon) and Pune in bright traditional attire.' },
      { region: 'Deccan-wide', note: 'Families begin new accounts, ventures and gold purchases on this new-year day.' },
    ],
    attire: ['New traditional wear for the new year', 'Maharashtra: women in nauvari/paithani sarees, men in kurta with a saffron pheta', 'Andhra/Karnataka: silk sarees and kurta-pyjama', 'Saffron and bright festive colours'],
    name: 'Ugadi & Gudi Padwa',
    alsoKnown: 'Yugadi; Gudi Padwa; Chaitra Shukla Pratipada; Deccan New Year',
    emoji: '🌱',
    accent: '#558B2F',
    deity: 'Lord Brahma; Lord Vishnu',
    deityGroup: 'Vishnu & Avatars',
    deityNote: 'Marks the day Brahma created the universe (per tradition) and the start of the new lunar year; also linked to Rama’s coronation in Maharashtra.',
    season: 'Spring',
    months: [3, 4],
    whenText: 'March–April (first day of the bright fortnight of Chaitra)',
    calendarBasis: 'Chaitra Shukla Pratipada — the lunar new year',
    duration: '1 day',
    regionText: 'Karnataka, Andhra, Telangana (Ugadi); Maharashtra, Goa (Gudi Padwa)',
    significance:
      'Ugadi (“the beginning of an age”) and Gudi Padwa mark the lunar new year across the Deccan and western India, falling on the first day of Chaitra. Tradition holds this to be the day Lord Brahma created the universe and set time in motion. It is a day of new beginnings — new ventures, new clothes, cleaned and decorated homes — and of accepting the year ahead in all its flavours. In Maharashtra the raised Gudi flag also recalls Lord Rama’s victory and return, and the Marathi spirit of triumph.',
    howToCelebrate: [
      'Clean and decorate the home; draw rangoli and hang mango-leaf toran.',
      'Maharashtra: raise the Gudi — a bright cloth, neem and mango leaves, and an inverted pot on a bamboo — at the doorway for victory and prosperity.',
      'Eat the ritual Ugadi Pachadi / bevu-bella — a mix of six tastes (neem, jaggery, raw mango, tamarind, chilli, salt) symbolising that life holds all flavours.',
      'Hear the Panchanga Sravanam — the new year’s almanac read aloud for the coming year.',
    ],
    howCelebrated: [
      'Andhra, Telangana, Karnataka: Ugadi Pachadi, new clothes, temple visits, and poetry/literary gatherings (Kavi Sammelanam).',
      'Maharashtra & Goa: Gudis rise over doorways, shobha yatras in cities like Mumbai (Girgaon) and Pune, in bright traditional attire.',
      'Families begin new accounts, ventures and purchases on this auspicious day.',
    ],
    food: ['Ugadi Pachadi / Bevu-Bella (six-taste mix)', 'Puran poli & shrikhand (Maharashtra)', 'Obbattu / holige (Karnataka)', 'Pulihora and bobbatlu (Andhra/Telangana)'],
    prasad: ['Ugadi Pachadi offered first to the deity', 'Neem flowers and jaggery', 'New mango and seasonal produce'],
    dance: [
      { name: 'Lezim & shobha-yatra troupes (Maharashtra)', note: 'Processional folk performances in festive Maharashtrian attire.' },
      { name: 'Cultural & literary programmes', note: 'Kavi Sammelanam and classical recitals mark the Deccan new year.' },
    ],
    temples: [
      { name: 'Tirumala Venkateswara', slug: 'tirumala-venkateswara-temple', place: 'Tirupati — Panchanga Sravanam' },
      { name: 'Kanaka Durga Temple', slug: 'kanaka-durga-temple', place: 'Vijayawada, Andhra Pradesh' },
      { name: 'Mahalaxmi Temple', q: 'Mahalaxmi Temple Mumbai', place: 'Mumbai, Maharashtra' },
      { name: 'Mysore Chamundeshwari', slug: 'mysore-chamundeshwari-temple', place: 'Mysuru, Karnataka' },
    ],
    greeting: 'Ugadi Shubhakankshalu! / Gudi Padwa chya Hardik Shubhechha!',
    tip: 'Mumbai’s Girgaon Gudi Padwa shobha yatra, with thousands in traditional Maharashtrian dress on bikes and on foot, is a photographer’s dream.',
  },

  // ─────────────────────── VAIKUNTHA EKADASHI ───────────────────────
  {
    slug: 'vaikuntha-ekadashi',
    foodByRegion: [
      {
        "region": "Phalahar fast (general)",
        "note": "Permitted foods include fruit such as banana, apple and pomegranate, milk, buttermilk, coconut water, sabudana and dry fruits; rice and grains are avoided. The fast is broken after sunrise on Dwadashi."
      },
      {
        "region": "Srirangam (Tamil Nadu)",
        "note": "Nirjala fasting (no food or water) with a night-long vigil is encouraged only for devotees who are physically capable. Temple foods in Margazhi include akkaravadisal, selvar appam (made only in Margazhi) and a very thick sambara dosai flavoured with pepper and dried ginger."
      },
      {
        "region": "Tirupati and Andhra temples",
        "note": "Phalahar is the usual fast, and prasadam such as pulihora (tamarind rice) is taken after Vaikuntha Dwara darshan."
      }
    ],
    prasadByRegion: [
      {
        "region": "Tirumala",
        "note": "The Tirupati laddu, made of gram flour, sugar, ghee, cashews, raisins and cardamom."
      },
      {
        "region": "Srirangam",
        "note": "Akkaravadisal, a sweet rice pudding of rice, milk, jaggery, ghee and cardamom."
      },
      {
        "region": "Bhadrachalam",
        "note": "Pulihora (tamarind rice) and sweet pongal."
      },
      {
        "region": "Guruvayur (Kerala)",
        "note": "Payasam, including palada payasam, aval with jaggery, and fruits."
      },
      {
        "region": "Mannargudi and Kanchipuram",
        "note": "Panchamirtham and sundal at Rajagopalaswamy temple, Mannargudi; sundal and payasam at Varadaraja Perumal temple, Kanchipuram."
      }
    ],
    image: '/festivals/vaikuntha-ekadashi.jpg',
    attireByRegion: [
      { region: 'Tirumala (Andhra)', note: 'Strict temple dress code — men in dhoti/pancha with upper cloth, women in saree or salwar-kameez with dupatta; traditional only.' },
      { region: 'Srirangam (Tamil Nadu)', note: 'Men in veshti (dhoti), often bare-chested with angavastram for the sanctum; women in silk sarees for the Paramapada Vasal darshan.' },
      { region: 'Kerala (Padmanabhaswamy)', note: 'Men must wear a mundu (no shirt) and women a saree/set-mundu, per the temple’s dress code.' },
    ],
    dates2026: '20 December 2026',
    dates2027: '9 December 2027 (confirm locally)',
    dates2028: '~27 December 2028 (confirm locally)',
    dateNote: 'Vaikuntha Ekadashi falls on the Shukla Ekadashi of the Dhanur month (Margashirsha), typically mid-December to mid-January. In the North the same day is Mokshada Ekadashi (Gita Jayanti). Dates shift yearly — confirm for your temple.',
    mythology: 'On this Ekadashi, the gates of Vaikuntha — the celestial abode of Lord Vishnu — are believed to open. In one Puranic account, Vishnu created a goddess named Ekadashi from his being to slay the demon Muran, who had terrorised the gods; pleased, Vishnu granted that whoever observes the Ekadashi fast with devotion is freed of sin. Passing through the “Vaikuntha Dwaram” (the gate of heaven) in the temple on this day is believed to grant moksha. In the North, the same day is Mokshada Ekadashi, on which the Bhagavad Gita was revealed to Arjuna (Gita Jayanti).',
    history: 'The grand opening of the Paramapada Vasal (gate of heaven) at Srirangam and the Vaikuntha Dwaram at Tirumala are temple traditions observed over many centuries, drawing some of the largest annual crowds in South India.',
    ritualSteps: [
      { when: 'Dashami (eve)', step: 'Begin preparations; take a light satvik meal and resolve the vrat.' },
      { when: 'Ekadashi (all day)', step: 'Observe a strict fast (no grains or rice; some keep it nirjala, without even water), and keep a night-long vigil of Vishnu-bhajan.' },
      { when: 'Pre-dawn / dawn', step: 'Pass through the Vaikuntha Dwaram / Paramapada Vasal in the temple — the “gate of heaven”.' },
      { when: 'Worship', step: 'Recite the Vishnu Sahasranama and the Bhagavad Gita; take darshan of the utsava deity in procession.' },
      { when: 'Dwadashi (next day)', step: 'Break the fast at the prescribed Parana time with simple satvik food.' },
    ],
    regional: [
      { region: 'Tirumala', note: 'The Vaikuntha Dwaram around the sanctum is opened; immense queues of devotees pass through for liberation.' },
      { region: 'Srirangam (Tamil Nadu)', note: 'The ten-day Vaikunta Ekadashi festival and the grand opening of the Paramapada Vasal — among the South’s greatest events.' },
      { region: 'All Vishnu temples', note: 'Special darshan, abhishek and processions of the utsava deity; Divya Prabandham recitation.' },
    ],
    attire: ['Traditional, modest wear for the long temple vigil and queues', 'Women: silk or cotton sarees', 'Men: dhoti (veshti) with angavastram, as many South Indian temples require', 'Simple clothing suited to fasting'],
    name: 'Vaikuntha Ekadashi',
    alsoKnown: 'Mukkoti Ekadashi; Mokshada Ekadashi',
    emoji: '🚪',
    accent: '#0277BD',
    deity: 'Lord Vishnu',
    deityGroup: 'Vishnu & Avatars',
    deityNote: 'The day the gate of Vaikuntha (Vishnu’s abode) is said to open; passing through the Vaikuntha Dwaram grants liberation.',
    season: 'Winter',
    months: [12, 1],
    whenText: 'December–January (the Ekadashi of the bright fortnight of Margashirsha/Dhanur month)',
    calendarBasis: 'Shukla Ekadashi in Dhanurmasa',
    duration: '1 day',
    regionText: 'Tirumala, Srirangam and all major Vishnu temples of the South',
    significance:
      'Vaikuntha Ekadashi is the most sacred of the year’s 24 Ekadashis, when the gates of Vaikuntha — the celestial abode of Lord Vishnu — are believed to open. Devotees who fast and pass through the Vaikuntha Dwaram (the northern “gate of heaven”) in the temple on this day are said to attain liberation (moksha). It is also the day in the Mahabharata on which the Bhagavad Gita was revealed (Gita Jayanti). Fasting, vigil and total absorption in Vishnu’s name define the observance.',
    howToCelebrate: [
      'Observe a strict Ekadashi fast (often nirjala) and keep a night-long vigil of Vishnu-bhajan.',
      'Pass through the Vaikuntha Dwaram / Paramapada Vasal in the temple at dawn.',
      'Recite the Vishnu Sahasranama and the Bhagavad Gita.',
      'Break the fast the next morning (Dwadashi) at the prescribed time.',
    ],
    howCelebrated: [
      'Tirumala: the Vaikuntha Dwaram around the sanctum is opened; immense queues of devotees pass through.',
      'Srirangam: the ten-day Vaikunta Ekadashi festival with the grand opening of the Paramapada Vasal (gate of heaven) is among the South’s greatest events.',
      'Vishnu temples everywhere hold special darshan, abhishek and processions of the utsava deity.',
    ],
    food: ['Ekadashi vrat food — no rice/grains; fruits, sabudana, singhara', 'Sweet pongal and sundal at temples', 'Milk and fruit', 'Fast broken on Dwadashi with simple satvik food'],
    prasad: ['Tulsi and Vishnu charanamrit', 'Temple pongal / puliyodarai', 'Laddu (Tirumala)'],
    dance: [
      { name: 'Divya Prabandham recitation', note: 'The Tamil Vaishnava hymns are chanted in procession, especially at Srirangam.' },
      { name: 'Bharatanatyam offerings', note: 'Classical dance in honour of Vishnu during the festival.' },
    ],
    temples: [
      { name: 'Sri Venkateswara Temple', slug: 'tirumala-venkateswara-temple', place: 'Tirumala — Vaikuntha Dwaram' },
      { name: 'Ranganathaswamy Temple', q: 'Srirangam Ranganathaswamy', place: 'Srirangam — Paramapada Vasal' },
      { name: 'Padmanabhaswamy Temple', q: 'Padmanabhaswamy Thiruvananthapuram', place: 'Thiruvananthapuram, Kerala' },
    ],
    greeting: 'Jai Srinivasa! / Om Namo Narayanaya!',
    tip: 'Srirangam’s gate-of-heaven opening draws enormous crowds. If you want to pass through the Vaikuntha Dwaram at Tirumala, go very early and expect long waits.',
  },

  // ─────────────────────── CHHATH PUJA ───────────────────────
  {
    slug: 'chhath-puja',
    foodByRegion: [
      {
        "region": "Day 1 - Nahay-Khay",
        "note": "After a ritual bath, a simple purifying meal of kaddu bhaat (pumpkin curry with plain rice) is eaten before the fast begins."
      },
      {
        "region": "Day 2 - Kharna",
        "note": "After a day-long fast, kheer is part of the Kharna meal, after which the waterless fast begins."
      },
      {
        "region": "Festival sweets",
        "note": "Thekua (whole wheat flour, jaggery and ghee, sometimes with cardamom or coconut, deep-fried) and kasar (small balls of roasted rice flour and jaggery), shared with family and neighbours."
      },
      {
        "region": "Seasonal produce",
        "note": "Sugarcane, coconut, green bananas, pomelo (daabh nimbu), radish, and turmeric and ginger plants with leaves are used as offerings."
      }
    ],
    attireByRegion: [
      {
        "region": "Bihar, Jharkhand and eastern Uttar Pradesh",
        "note": "Sarees in red, yellow and orange are traditional, linked to marital devotion and Surya; mustard and deep pink are also common and black is avoided. Married women apply sindoor, more fully for the evening arghya."
      },
      {
        "region": "Nepal Terai",
        "note": "Silk sarees are worn, particularly on the main puja days."
      },
      {
        "region": "Men",
        "note": "A dhoti-kurta, often yellow or cream."
      }
    ],
    prasadByRegion: [
      {
        "region": "Bamboo soop",
        "note": "Thekua, kasar and fruit are arranged in bamboo soop and dauria baskets with sugarcane stalks, green bananas, coconuts, pomelo, turmeric and ginger plants and radish, offered to Surya."
      },
      {
        "region": "Home preparation",
        "note": "Utensils are washed thoroughly, natural ingredients are used and packaged items are avoided; the preparation is itself treated as worship."
      }
    ],
    image: '/festivals/chhath-puja.jpg',
    dates2026: '15 November 2026 (Sandhya Arghya); the 4 days run 13–16 Nov',
    dates2027: '4 November 2027 (Sandhya Arghya)',
    dates2028: '23 October 2028 (Sandhya Arghya)',
    dateNote: 'Chhath is on the Shashthi of the bright fortnight of Kartik — six days after Diwali — with the evening Sandhya Arghya as the main day and the dawn Usha Arghya the next morning. Dates shift across Oct–Nov.',
    mythology: 'Chhath worships Surya, the Sun — the visible source of all life — and Chhathi Maiya (identified with Usha, the dawn, and as a form of the divine feminine), who blesses households with children, health and wellbeing. In the Mahabharata, Karna — the son of Surya — is said to have worshipped the sun standing in water, a practice Chhath continues; Draupadi and the Pandavas are also said to have observed it to regain their kingdom. It is one of the only festivals that worships both the setting and the rising sun, honouring decline and renewal alike.',
    history: 'Chhath is an ancient Vedic-rooted sun-worship tradition of the Mithila and Magadha regions (Bihar, eastern UP, Jharkhand and the Nepal Terai), famed for its extraordinary austerity and purity, performed largely by women vratins without priests.',
    ritualSteps: [
      { when: 'Nahay Khay (day 1)', step: 'Bathe in a river and eat a single, pure satvik meal; the home is ritually cleaned.' },
      { when: 'Kharna (day 2)', step: 'Fast all day, then break it at night with kheer and roti — after which the 36-hour nirjala (waterless) fast begins.' },
      { when: 'Sandhya Arghya (day 3)', step: 'Stand in the river at sunset and offer arghya to the setting sun with a bamboo soop of fruits and thekua.' },
      { when: 'Usha Arghya (day 4)', step: 'Return before dawn, stand in the water and offer arghya to the rising sun; then break the fast (paran).' },
    ],
    regional: [
      { region: 'Bihar', note: 'The heartland — the Ganga ghats at Patna fill with hundreds of thousands of vratins at dawn and dusk.' },
      { region: 'Eastern UP & Jharkhand', note: 'River banks and ponds everywhere host the arghya; folk Chhath songs fill the air.' },
      { region: 'Delhi, Mumbai & diaspora', note: 'Migrant communities recreate the festival at any available water body, with great devotion.' },
      { region: 'Nepal Terai', note: 'Observed with the same rigour across the Mithila region of Nepal.' },
    ],
    attire: ['Vratins wear new, traditional clothes — often unstitched for purity', 'Women: cotton sarees, frequently yellow or red, worn without stitched blouses by some observers', 'Men: dhoti (unstitched) for the rituals', 'Clean, simple clothing reflecting the festival’s emphasis on purity'],
    name: 'Chhath Puja',
    alsoKnown: 'Chhathi Maiya Puja; Surya Shashthi; Dala Chhath',
    emoji: '🌅',
    accent: '#EF6C00',
    deity: 'Surya (the Sun God) & Chhathi Maiya (Usha)',
    deityGroup: 'Surya',
    deityNote: 'A rare festival worshipping the setting and rising sun directly, and Chhathi Maiya, giver of children and wellbeing.',
    season: 'Autumn',
    months: [10, 11],
    whenText: 'October–November (sixth day after Diwali, Kartik Shukla Shashthi)',
    calendarBasis: 'Shashthi of Shukla paksha, Kartik',
    duration: '4 days',
    regionText: 'Bihar, Jharkhand, eastern UP, and the Nepal Terai',
    significance:
      'Chhath is an ancient festival of thanksgiving to Surya, the Sun — the source of all life and energy — and to Chhathi Maiya, his consort/sister energy who blesses households with children, health and prosperity. It is one of the only festivals that worships the setting sun as well as the rising sun, honouring both decline and renewal. Famous for its austerity, Chhath is observed with extraordinary discipline — fasting without even water, standing in rivers, and purity of mind and body — and is regarded as among the most demanding and sincere of vratas, performed mostly by women (vratins).',
    howToCelebrate: [
      'Nahay Khay (day 1): bathe in a river and eat one pure satvik meal.',
      'Kharna (day 2): a day-long fast broken at night with kheer and roti, after which the 36-hour nirjala (waterless) fast begins.',
      'Sandhya Arghya (day 3): stand in the river at sunset to offer arghya to the setting sun with a bamboo soop of fruits and thekua.',
      'Usha Arghya (day 4): offer arghya to the rising sun at dawn and break the fast (paran).',
    ],
    howCelebrated: [
      'River banks and ghats (the Ganga at Patna, ponds everywhere) fill with vratins in the water offering arghya at dawn and dusk.',
      'Homes prepare thekua and the ritual prasad with strict purity; no onion, garlic or impurity enters the kitchen.',
      'Folk Chhath songs fill the air; the whole community supports the fasting women.',
      'A festival of deep collective discipline rather than spectacle.',
    ],
    food: ['Thekua (wheat-jaggery-ghee sweet) — the signature prasad', 'Kheer and roti (Kharna)', 'Seasonal fruits — sugarcane, banana, coconut, water-chestnut', 'Rice-laddu (kasar)'],
    prasad: ['Thekua and kasar', 'Fruits offered on the bamboo soop', 'Sugarcane and coconut'],
    dance: [
      { name: 'Chhath geet (folk songs)', note: 'Haunting traditional Chhath songs, not dance, carry the festival’s devotion.' },
    ],
    temples: [
      { name: 'Ganga ghats, Patna', q: 'Patna Ganga ghat', place: 'Bihar — the great Chhath riverbanks' },
      { name: 'Dev Surya Mandir, Aurangabad', q: 'Dev Surya Mandir Bihar', place: 'Bihar — famed Sun temple' },
      { name: 'Konark Sun Temple', slug: 'konark-sun-temple', place: 'Odisha — India’s iconic Surya temple' },
    ],
    greeting: 'Happy Chhath Puja! Jai Chhathi Maiya!',
    tip: 'The dawn Usha Arghya on a river ghat — thousands standing waist-deep facing the rising sun — is profoundly moving. Patna’s ghats are the classic setting.',
  },

  // ─────────────────────── GURU PURNIMA ───────────────────────
  {
    slug: 'guru-purnima',
    foodByRegion: [
      {
        "region": "Ashrams and mathas",
        "note": "Worship is often followed by a feast for disciples, at which prasada and charnamrita are shared."
      },
      {
        "region": "Rajasthan",
        "note": "Devotees visit temples, perform aarti, chant hymns in praise of their gurus and give food and clothes to the needy."
      },
      {
        "region": "Nepal",
        "note": "Observed as Teachers' Day; students give teachers gifts such as delicacies and garlands."
      }
    ],
    attireByRegion: [
      {
        "region": "Nepal",
        "note": "Students give teachers a topi, a cap made of local fabric, along with garlands."
      }
    ],
    prasadByRegion: [
      {
        "region": "Ashrams and mathas",
        "note": "Charnamrita, the water used to wash the guru's feet, and prasada are shared after padapuja, the worship of the guru's sandals, which stand for his feet."
      },
      {
        "region": "Temples (Vyasa Puja)",
        "note": "Vyasa Puja at temples features floral offerings and symbolic gifts; in Kerala it includes Vedic hymn chanting and discourses."
      }
    ],
    image: '/festivals/guru-purnima.jpg',
    dates2026: '29 July 2026',
    dates2027: '18 July 2027',
    dates2028: '6 July 2028',
    dateNote: 'Guru Purnima is the full moon (Purnima) of Ashadha. Dates shift across July each year.',
    mythology: 'Guru Purnima is also Vyasa Purnima — the birthday of Sage Veda Vyasa, who compiled the four Vedas, authored the Mahabharata and the eighteen Puranas, and is revered as the adi-guru, the first teacher. The word guru means one who removes the darkness (“gu”) of ignorance and reveals the light (“ru”) of knowledge. For Buddhists, this full moon is the day the Buddha gave his first sermon at Sarnath, setting the Wheel of Dharma in motion; it is significant in Jain tradition too.',
    history: 'The day of honouring one’s teacher is ancient and cross-traditional. Ashrams, maths and guru-lineages across India observe it as their most important gathering of the year.',
    ritualSteps: [
      { when: 'Morning', step: 'Offer worship and gratitude (guru-dakshina) to one’s spiritual guru and teachers; perform Vyasa Puja.' },
      { when: 'Study', step: 'Read or hear the scriptures; renew spiritual practice — mantra, meditation and study — under the guru’s guidance.' },
      { when: 'Padapuja', step: 'In many lineages, perform padapuja (worship of the guru’s feet) and receive blessings.' },
      { when: 'Observance', step: 'Keep the day with satsang, fasting or charity.' },
    ],
    regional: [
      { region: 'Ashrams & maths', note: 'Vyasa Puja, padapuja of the guru, and discourses; disciples travel to their lineage seat.' },
      { region: 'Sarnath (Varanasi)', note: 'Buddhists mark the Buddha’s first sermon.' },
      { region: 'Classical arts', note: 'Music and dance students specially venerate their gurus and begin new compositions.' },
      { region: 'Shirdi & saint shrines', note: 'Large gatherings at the seats of revered gurus and saints.' },
    ],
    attire: ['Simple, clean traditional wear; many wear white', 'Modest clothing for satsang and temple/ashram visits'],
    name: 'Guru Purnima',
    alsoKnown: 'Vyasa Purnima; Ashadhi Purnima',
    emoji: '🙏',
    accent: '#6A1B9A',
    deity: 'Sage Veda Vyasa; the Guru principle',
    deityGroup: 'Multi-faith',
    deityNote: 'Honours Veda Vyasa (compiler of the Vedas) and all gurus — spiritual teachers who dispel the darkness of ignorance.',
    season: 'Monsoon',
    months: [7],
    whenText: 'July (full moon of Ashadha)',
    calendarBasis: 'Ashadha Purnima',
    duration: '1 day',
    regionText: 'Observed across India at ashrams, maths and by Buddhists and Jains too',
    significance:
      'Guru Purnima honours the guru — the teacher who removes the darkness (“gu”) of ignorance and reveals the light (“ru”) of knowledge. It celebrates Sage Veda Vyasa, who compiled the Vedas, authored the Mahabharata and the Puranas, and is regarded as the adi-guru. The day is one of gratitude: disciples honour their spiritual and academic teachers and the lineage of wisdom passed from guru to shishya. Buddhists mark it as the day the Buddha gave his first sermon at Sarnath, and it is important in Jain tradition as well.',
    howToCelebrate: [
      'Offer worship and gratitude (guru-dakshina) to one’s guru and teachers.',
      'Perform Vyasa Puja and read or hear the scriptures.',
      'Renew spiritual practice — mantra, meditation and study — under the guru’s guidance.',
      'Observe the day with satsang, fasting or charity.',
    ],
    howCelebrated: [
      'Ashrams and maths across India hold Vyasa Puja, padapuja of the guru, and discourses.',
      'Disciples travel to their guru or lineage seat to offer respects.',
      'Sarnath and Buddhist centres mark the Buddha’s first teaching.',
      'Students honour academic mentors; music and dance gurus are specially venerated by their students.',
    ],
    food: ['Satvik feast / langar at ashrams', 'Kheer and festive sweets', 'Fruits offered to the guru', 'Simple fasting food for observers'],
    prasad: ['Charanamrit and tulsi from the guru’s worship', 'Blessed sweets', 'Flowers offered at the guru’s feet'],
    dance: [
      { name: 'Guru-vandana recitals', note: 'Classical musicians and dancers offer their art to their gurus on this day.' },
    ],
    temples: [
      { name: 'Ashrams, maths & guru-seats', q: 'guru ashram temple', place: 'Visit your lineage’s seat' },
      { name: 'Sarnath (Buddhist first sermon)', q: 'Sarnath temple', place: 'Varanasi, Uttar Pradesh' },
      { name: 'Shirdi Sai Baba Samadhi', q: 'Shirdi Sai Baba', place: 'Shirdi, Maharashtra' },
    ],
    greeting: 'Happy Guru Purnima! Guru Brahma, Guru Vishnu…',
    tip: 'If you have a spiritual or artistic guru, this is the traditional day to visit them. Ashrams hold their biggest gatherings of the year around Guru Purnima.',
  },

  // ─────────────────────── NAG PANCHAMI ───────────────────────
  {
    slug: 'nag-panchami',
    foodByRegion: [
      {
        "region": "Coastal Maharashtra and Karnataka",
        "note": "Patholi: rice-flour batter with coconut and jaggery, steamed in turmeric leaves."
      },
      {
        "region": "Karnataka",
        "note": "Karida kadubu: steamed rice-flour dumplings filled with grated coconut, green chilli, ginger and cumin, served with ghee."
      },
      {
        "region": "Maharashtra",
        "note": "Puran poli, kheer and chakli are prepared and offered as naivedya during the puja."
      },
      {
        "region": "Tamil Nadu",
        "note": "Paal kozhukattai: rice-flour dumplings simmered in sweetened milk with cardamom."
      },
      {
        "region": "West Bengal",
        "note": "Raskadam: chenna balls soaked in sugar syrup and coated in khoya."
      }
    ],
    prasadByRegion: [
      {
        "region": "Maharashtra",
        "note": "Milk, flowers, sweets and turmeric are offered to clay or metal snake idols; milk and honey are poured into anthills decorated with flowers and turmeric paste."
      },
      {
        "region": "Gujarat",
        "note": "Milk and rice are offered to snake idols; snake images are drawn on walls with geru (red soil paste)."
      },
      {
        "region": "Tamil Nadu",
        "note": "Turmeric, vermilion and milk are offered to silver, stone or mud snake images and at snake pits; snake-shaped kolams are drawn."
      },
      {
        "region": "Andhra Pradesh and Telangana",
        "note": "Turmeric, kumkum and milk are offered to small snake figures, and oil lamps are lit near snake holes."
      },
      {
        "region": "West Bengal",
        "note": "Flowers, milk and sweets are offered at shrines of the serpent goddess Manasa."
      }
    ],
    image: '/festivals/nag-panchami.jpg',
    dates2026: '17 August 2026',
    dates2027: '6 August 2027',
    dates2028: '26 July 2028',
    dateNote: 'Nag Panchami is the Panchami (fifth day) of the bright fortnight of Shravana, the holy monsoon month of Shiva. Dates shift across July–August each year.',
    mythology: 'Nag Panchami worships the Nagas, the divine serpents of Hindu cosmology: Shesha, the thousand-hooded serpent on whom Vishnu reclines; Vasuki, who coils around Shiva’s neck and served as the churning-rope of the ocean; and Takshaka and others who guard the earth’s treasures and waters. A beloved story is Krishna subduing the venomous serpent Kaliya in the Yamuna, dancing on its hoods until it submitted and left the river in peace. The monsoon brings snakes closer to homes, so the festival is both reverence and a prayer for protection from snakebite, and for progeny and the removal of Kal Sarpa Dosha.',
    history: 'Serpent worship is among the oldest strands of Indian religion, predating and woven into Vedic tradition. Shrines to Naga stones, anthills and serpent deities are found across the subcontinent.',
    ritualSteps: [
      { when: 'Morning', step: 'Worship an image, idol or anthill of the Naga; draw serpent figures at the doorway with turmeric or sandal.' },
      { when: 'Offering', step: 'Offer milk, turmeric, flowers, rice and vermilion to the serpent deity.' },
      { when: 'Observances', step: 'Avoid digging the earth, ploughing or cutting (to not harm serpents); many keep a fast.' },
      { when: 'For dosha', step: 'Those with Kal Sarpa Dosha perform special Naga puja (Sarpa Samskara) at serpent kshetras.' },
    ],
    regional: [
      { region: 'Maharashtra (Battis Shirala)', note: 'Historically famous for its Nag Panchami observances and serpent processions.' },
      { region: 'Karnataka (Kukke Subramanya)', note: 'The great serpent kshetra — Sarpa Samskara and Nagaradhane rituals.' },
      { region: 'Ujjain (Nagchandreshwar)', note: 'The shrine atop Mahakaleshwar opens for darshan only on Nag Panchami — once a year.' },
      { region: 'Bengal', note: 'Worship of Manasa, the serpent goddess, during the monsoon.' },
    ],
    attire: ['Simple traditional wear for the puja', 'Clean, modest clothing', 'No special dress code beyond festive traditional attire'],
    name: 'Nag Panchami',
    alsoKnown: 'Naga Panchami; serpent worship',
    emoji: '🐍',
    accent: '#00838F',
    deity: 'Nagas (serpent deities); Lord Shiva',
    deityGroup: 'Shiva',
    deityNote: 'Worship of the divine serpents — especially Shesha, Vasuki and Takshaka — closely linked to Shiva, who wears the serpent Vasuki.',
    season: 'Monsoon',
    months: [7, 8],
    whenText: 'July–August (fifth day of the bright fortnight of Shravana)',
    calendarBasis: 'Panchami of Shukla paksha, Shravana',
    duration: '1 day',
    regionText: 'Maharashtra, Karnataka, Bengal, Rajasthan and across India',
    significance:
      'Nag Panchami is the worship of the Nagas, the divine serpents of Hindu cosmology, during the holy month of Shravana. Serpents are revered as guardians of the earth’s treasures and waters, as the bed (Shesha) on which Vishnu reclines, and as the ornament of Lord Shiva. The monsoon brings snakes closer to human habitation, and the festival is both reverence and a plea for protection from snakebite, as well as worship for fertility, progeny and the removal of Kal Sarpa Dosha in astrology.',
    howToCelebrate: [
      'Worship images or clay figures of the Naga, or a live snake brought by snake-charmers in some places, offering milk, turmeric, flowers and rice.',
      'Draw serpent figures at the doorway and worship them.',
      'Observe a fast and avoid digging the earth or cutting (to not harm serpents) on this day.',
      'Those with Kal Sarpa Dosha perform special Naga puja at serpent shrines.',
    ],
    howCelebrated: [
      'Snake idols, anthills and Naga stones are worshipped with milk and vermilion.',
      'Battis Shirala (Maharashtra) is historically famous for its Nag Panchami observances.',
      'Kukke Subramanya (Karnataka) and other serpent kshetras see special Sarpa Samskara and Ashlesha Bali rituals.',
      'Women pray for the wellbeing of brothers and family, echoing serpent-brother legends.',
    ],
    food: ['Milk-based sweets and kheer', 'No frying / grinding traditionally (to avoid “hurting” the serpent)', 'Steamed foods — dind and patoli', 'Jowar/rice preparations'],
    prasad: ['Milk and turmeric offered to the Naga', 'Lotus and wildflowers', 'Puffed rice and sweets'],
    dance: [
      { name: 'Nagamandala / Nagaradhane (Karnataka)', note: 'Ritual serpent-worship performance with elaborate serpent kolam and trance dance.' },
    ],
    temples: [
      { name: 'Kukke Subramanya Temple', slug: 'kukke-subramanya-temple', place: 'Karnataka — great serpent kshetra' },
      { name: 'Mannarasala Nagaraja Temple', q: 'Mannarasala temple', place: 'Kerala — famed Naga temple' },
      { name: 'Mahakaleshwar (Nagchandreshwar)', slug: 'mahakaleshwar-temple', place: 'Ujjain — opens only on Nag Panchami' },
    ],
    greeting: 'Happy Nag Panchami!',
    tip: 'The Nagchandreshwar shrine atop Mahakaleshwar in Ujjain opens for darshan only once a year — on Nag Panchami. If you’re anywhere near Ujjain, don’t miss it.',
  },

  // ─────────────────────── RAKSHA BANDHAN ───────────────────────
  {
    slug: 'raksha-bandhan',
    prasadByRegion: [
      {
        "region": "Rajasthan, UP & Haryana",
        "note": "Kheer is offered to the gods before the family eats it, and ghevar, a honeycomb-like fried sweet soaked in sugar syrup, is a staple of the day."
      },
      {
        "region": "Maharashtra (Narali Purnima)",
        "note": "Coastal fishing communities offer coconuts to the sea; narali bhaat, a jaggery-sweetened coconut rice with cardamom, and puran poli are the signature dishes."
      },
      {
        "region": "Odisha (Gamha Purnima)",
        "note": "The day honours Lord Balabhadra and farm cattle; taal pitha and manda pitha, steamed dumplings, are central to the feast."
      },
      {
        "region": "Punjab",
        "note": "Sisters apply a tilak on the brother's forehead, and families share sweets such as jalebi and ladoo."
      },
      {
        "region": "Gujarat (Pavitropana)",
        "note": "Devotees offer water to the Shiva lingam and seek his blessings."
      },
      {
        "region": "Uttarakhand",
        "note": "Devotees bathe in a river and wear a new sacred thread, and priests tie a raksha sutra on them."
      }
    ],
    image: '/festivals/raksha-bandhan.jpg',
    foodByRegion: [
      { region: 'Rajasthan & North India', note: 'Ghevar — the signature Rakhi sweet — along with kaju katli and barfi.' },
      { region: 'Maharashtra & Konkan coast', note: 'Coconut dishes and sweets (Nariyal Purnima); shrikhand.' },
      { region: 'Across India', note: 'Home-made sweets and the brother’s favourite dishes exchanged.' },
    ],
    attireByRegion: [
      { region: 'North & West India', note: 'Festive traditional wear — women in bright sarees or salwar suits, men in kurta-pyjama — for the tilak and rakhi ceremony.' },
      { region: 'Maharashtra & Konkan coast (Nariyal Purnima)', note: 'The Koli fishing community wears its colourful traditional dress for offering coconuts to the sea.' },
      { region: 'South India (Avani Avittam)', note: 'Brahmin men wear a dhoti (veshti) and the sacred thread for the Upakarma ceremony on the riverbank.' },
    ],
    dates2026: '28 August 2026',
    dates2027: '17 August 2027',
    dates2028: '5 August 2028',
    dateNote: 'Raksha Bandhan is on the full moon (Purnima) of Shravana; the rakhi is traditionally tied during an auspicious window, avoiding any Bhadra period. Dates shift across August each year.',
    mythology: 'Several stories carry the “thread of protection.” When Krishna cut his finger while slaying Shishupala at the Rajasuya yagna, Draupadi tore a strip from her saree and bound his wound; touched, Krishna vowed to protect her — a debt he repaid during her disrobing. In another, Indra’s wife Sachi (Indrani) tied a sacred thread on his wrist before battle with the demons, and he triumphed. And Yama blessed his sister Yamuna that any brother honoured by his sister would gain long life. The rakhi is a bond of mutual care that has widened over time to any relationship of protection.',
    history: 'On the same Shravana Purnima, Brahmins ritually renew their sacred thread (Upakarma / Avani Avittam) on riverbanks, and coastal communities offer coconuts to the now-calming sea (Nariyal Purnima) before resuming fishing — making it a layered, multi-tradition full-moon day.',
    ritualSteps: [
      { when: 'Morning', step: 'Prepare the puja thali — rakhi, roli (tilak), rice, a diya and sweets.' },
      { when: 'The tying', step: 'The sister performs aarti, applies tilak, and ties the rakhi on the brother’s right wrist, praying for his wellbeing.' },
      { when: 'The vow', step: 'The brother offers a gift and the vow of protection; sweets are shared.' },
      { when: 'Also today', step: 'Brahmins perform the Upakarma (sacred-thread change); coastal communities offer coconuts to the sea.' },
    ],
    regional: [
      { region: 'North & West India', note: 'The classic rakhi festival; rakhis are tied and sent across cities and countries to absent brothers.' },
      { region: 'Maharashtra & Konkan coast', note: 'Nariyal Purnima — fishermen offer coconuts to the sea before the fishing season reopens.' },
      { region: 'South India', note: 'Avani Avittam — the mass sacred-thread-changing ceremony on riverbanks.' },
      { region: 'Braj', note: 'Jhulan (swing) celebrations of Radha-Krishna coincide with this full-moon season.' },
    ],
    attire: ['Festive traditional wear', 'Women: bright sarees or salwar suits', 'Men: kurta-pyjama', 'A warm family festival — dressy but comfortable'],
    name: 'Raksha Bandhan',
    alsoKnown: 'Rakhi; Rakhi Purnima; Nariyal Purnima; Avani Avittam',
    emoji: '🧵',
    accent: '#AD1457',
    deity: 'The bond of protection (also Balarama, Yama–Yamuna, Indra–Sachi legends)',
    deityGroup: 'Multi-faith',
    deityNote: 'A festival of the sacred thread of protection between siblings; also the day Brahmins change the sacred thread (Avani Avittam).',
    season: 'Monsoon',
    months: [8],
    whenText: 'August (full moon of Shravana)',
    calendarBasis: 'Shravana Purnima',
    duration: '1 day',
    regionText: 'All of North, West & Central India; coastal Nariyal Purnima; South Avani Avittam',
    significance:
      'Raksha Bandhan — “the bond of protection” — celebrates the love and duty between brothers and sisters. A sister ties a rakhi (a sacred thread) on her brother’s wrist, praying for his wellbeing; he in turn vows to protect her and offers a gift. The thread is a bond of mutual care that over time has widened to any relationship of protection. On the same Shravana Purnima, coastal communities offer coconuts to the sea (Nariyal Purnima) and Brahmins ritually renew their sacred thread (Avani Avittam / Upakarma).',
    howToCelebrate: [
      'The sister performs aarti, applies tilak and ties the rakhi on the brother’s right wrist.',
      'The brother offers a gift and the vow of protection; sweets are shared.',
      'Brahmins perform Upakarma — changing the yajnopavita (sacred thread) with Vedic rites (Avani Avittam).',
      'Coastal communities offer coconuts to the sea, marking the calmer post-monsoon waters.',
    ],
    howCelebrated: [
      'Families gather; rakhis are tied, often sent across cities and countries to absent brothers.',
      'Maharashtra & Konkan coast: Nariyal Purnima — fishermen offer coconuts to the sea before resuming fishing.',
      'South India: Avani Avittam, the mass sacred-thread-changing ceremony on riverbanks.',
      'North India: markets fill with rakhis and sweets for days ahead.',
    ],
    food: ['Ghevar (the signature Rakhi sweet of Rajasthan/UP)', 'Kaju katli, barfi and ladoo', 'Home-made sweets exchanged', 'Coconut dishes on the coast'],
    prasad: ['Sweets offered to the deity before tying', 'Coconut (Nariyal Purnima)', 'Rice and turmeric for the tilak'],
    dance: [
      { name: 'Folk celebrations', note: 'A home-and-family festival — its warmth is in ritual and togetherness rather than public dance.' },
    ],
    temples: [
      { name: 'Krishna temples (Balarama bond)', slug: 'banke-bihari-temple', place: 'Vrindavan — Shravana Purnima darshan' },
      { name: 'Coastal Shiva/Devi temples', q: 'temple near me', place: 'Nariyal Purnima on the Konkan coast' },
    ],
    greeting: 'Happy Raksha Bandhan!',
    tip: 'This is primarily a family festival. If travelling, time it with Shravana — the holiest month for Shiva — and combine with a Jyotirlinga visit.',
  },

  // ─────────────────────── KARVA CHAUTH ───────────────────────
  {
    slug: 'karva-chauth',
    foodByRegion: [
      {
        "region": "Punjab and Haryana (sargi)",
        "note": "Pre-dawn sargi, typically given by the mother-in-law, includes doodh pheni, meethi seviyan, suji halwa, mathri, pinni or panjiri, and sometimes methi-ajwain paratha or dry black chana. Contents vary by household."
      },
      {
        "region": "Punjab (after moonrise)",
        "note": "Sabut maa ki dal, kadhi pakora and dry-style pindi chole; in some Punjabi homes kachi lassi is used to end the fast."
      },
      {
        "region": "Uttar Pradesh",
        "note": "Dal ke fare and urad dal ki kachori."
      },
      {
        "region": "Rajasthan",
        "note": "Gatte ki sabzi, ker sangri, missi roti and churma."
      },
      {
        "region": "Across North India",
        "note": "Dahi bade and besani dahi pakori, with desserts such as chawal kheer, makhana kheer and malpua."
      }
    ],
    prasadByRegion: [
      {
        "region": "North India (puja thali)",
        "note": "The thali holds lamps, grains, sweets and the karva; meethi poori, gulgule and mewa laddoo are common offerings, and the thali is passed around during the katha."
      },
      {
        "region": "Karva (clay pot)",
        "note": "The karva, traditionally filled with water, is used in worship; the water is offered to the moon as arghya."
      },
      {
        "region": "Baya gifts",
        "note": "Gifts such as coconuts, fruit, clothing and homemade sweets are exchanged between a woman's parental and marital families."
      }
    ],
    image: '/festivals/karva-chauth.jpg',
    attireByRegion: [
      { region: 'Punjab & Haryana', note: 'Bridal red or maroon — sarees, lehengas or Punjabi suits — with full solah shringar, the chooda (bangles) and kaleere; the sargi finery chosen by the mother-in-law.' },
      { region: 'Rajasthan', note: 'Lehariya or bandhani odhni and ghagra; a beautifully decorated karva pot and heavy traditional jewellery.' },
      { region: 'UP & Delhi', note: 'Red or maroon sarees and suits with mehndi and sindoor; brides often wear their wedding attire in the first year.' },
    ],
    dates2026: '29 October 2026',
    dates2027: '18 October 2027',
    dates2028: '7 October 2028',
    dateNote: 'Karva Chauth is the Chaturthi of the dark fortnight of Kartik; the fast runs from sunrise to moonrise, so the evening moonrise time (which varies by city) decides when it breaks. Dates shift across Oct–Nov.',
    mythology: 'The vrat is tied to several tales of a wife’s devotion saving her husband. Queen Veervati, tricked by her brothers into breaking her fast early (they showed a false “moon”), lost her husband — and only by resuming the fast with full devotion did she win his life back. The stories of Savitri, who followed Yama to reclaim Satyavan’s life, and of Parvati’s penance for Shiva, are also invoked. The festival celebrates marital love, fidelity and the power of the sankalpa (vow).',
    history: 'Karva Chauth is a North Indian tradition — strongest in Punjab, Haryana, Rajasthan, UP and Delhi — historically also marking the time husbands departed with armies, when wives prayed for their safe return. Popular culture has made it one of the most visible festivals of the region.',
    ritualSteps: [
      { when: 'Pre-dawn', step: 'Eat the sargi — a meal traditionally sent by the mother-in-law — with fenia, fruit and dry fruits, before sunrise.' },
      { when: 'Day', step: 'Keep the nirjala fast (no food or water); dress in bridal finery with mehndi and the sixteen adornments (solah shringar).' },
      { when: 'Afternoon', step: 'Gather with other women for the collective Karva Chauth katha, passing the karva (pot) in a circle with the thali ceremony.' },
      { when: 'Moonrise', step: 'View the moon through a sieve, then look at the husband’s face; he gives the first sip of water and a morsel to break the fast.' },
    ],
    regional: [
      { region: 'Punjab & Haryana', note: 'The heartland — the sargi, the collective katha and the thali-rotation (“phera”) ceremony are central.' },
      { region: 'Rajasthan', note: 'Elaborate solah shringar and mehndi; the karva pot is beautifully decorated.' },
      { region: 'UP & Delhi', note: 'Widely observed; increasingly both partners fast for each other.' },
    ],
    attire: ['Bridal red or maroon is traditional — sarees, lehengas or salwar suits', 'Full solah shringar: bangles, bindi, sindoor, nose-ring, mehndi', 'Brides often wear their wedding attire in the first year', 'Gold and red the dominant colours'],
    name: 'Karva Chauth',
    alsoKnown: 'Karak Chaturthi',
    emoji: '🌙',
    accent: '#B71C1C',
    deity: 'Lord Shiva, Parvati, Ganesha & the Moon',
    deityGroup: 'Shiva',
    deityNote: 'Married women fast for the long life and wellbeing of their husbands, worshipping Shiva–Parvati and offering arghya to the moon.',
    season: 'Autumn',
    months: [10, 11],
    whenText: 'October–November (fourth day of the dark fortnight of Kartik)',
    calendarBasis: 'Chaturthi of Krishna paksha, Kartik',
    duration: '1 day',
    regionText: 'North & West India — Punjab, Haryana, Rajasthan, UP, Delhi',
    significance:
      'Karva Chauth is a vrat observed by married women for the long life, health and prosperity of their husbands (and increasingly by both partners for each other). From sunrise to moonrise the women keep a strict nirjala fast — without food or water — breaking it only after they sight the moon and offer it arghya. The festival weaves together the devotion of Parvati for Shiva and the famous legends of Savitri and of Queen Veervati, celebrating marital love, fidelity and the strength of the vrata.',
    howToCelebrate: [
      'Eat sargi (a pre-dawn meal, traditionally from the mother-in-law) before sunrise.',
      'Keep the nirjala fast through the day; dress in bridal finery with mehndi and the sixteen adornments (solah shringar).',
      'Gather in the afternoon to worship Shiva–Parvati–Ganesha and hear the Karva Chauth katha, passing the karva (pot) in a circle.',
      'At moonrise, view the moon through a sieve, then the husband’s face, and break the fast with water and food from his hand.',
    ],
    howCelebrated: [
      'Women gather in colourful groups for the collective katha and thali-rotation ceremony.',
      'Markets bloom with mehndi, bangles and karvas in the days before.',
      'Families celebrate the moonrise together; the husband often gifts the wife.',
      'Popular culture has made it one of North India’s most visible and romantic festivals.',
    ],
    food: ['Sargi — fenia/pheni, dry fruits, fruit before dawn', 'Festive dinner after moonrise', 'Mathri and sweets in the puja thali', 'Regional post-fast specialities'],
    prasad: ['Offerings to Shiva–Parvati–Ganesha', 'Water offered as arghya to the moon', 'Sweets and fruit from the karva'],
    dance: [
      { name: 'Community katha & song', note: 'Women’s folk songs accompany the thali-passing ceremony rather than formal dance.' },
    ],
    temples: [
      { name: 'Shiva–Parvati temples', q: 'Shiva temple', place: 'Find a Shiva temple near you' },
      { name: 'Birla Mandir / city temples', q: 'temple near me', place: 'North Indian cities' },
    ],
    greeting: 'Happy Karva Chauth!',
    tip: 'Moonrise timing varies by city — check your local moonrise before planning the evening puja and fast-breaking.',
  },

  // ─────────────────────── AKSHAYA TRITIYA ───────────────────────
  {
    slug: 'akshaya-tritiya',
    foodByRegion: [
      {
        "region": "Maharashtra",
        "note": "Puran poli with katachi amti, aamras (mango pulp) and shrikhand-puri; newly married daughters are invited to their maternal homes and served special dishes."
      },
      {
        "region": "Gujarat and Rajasthan",
        "note": "Lapsi, a sweet of broken wheat roasted in ghee and cooked with jaggery or sugar; shrikhand in Gujarat and Maharashtra."
      },
      {
        "region": "Telangana and Andhra Pradesh",
        "note": "Panakam (jaggery and pepper drink) and vadapappu (soaked moong dal)."
      },
      {
        "region": "Karnataka and South India",
        "note": "Kosambari, thayir sadam (curd rice) and payasam made with chana or moong dal and jaggery."
      },
      {
        "region": "Odisha",
        "note": "Dalma and dahi pakhala; farmers offer the first handful of rice seed to the gods before the sowing season (Akhi Muthi Anukula)."
      },
      {
        "region": "Jain tradition",
        "note": "The day recalls Rishabhanatha ending his year-long fast with sugarcane juice offered by King Shreyansha."
      }
    ],
    prasadByRegion: [
      {
        "region": "Telangana and Andhra Pradesh",
        "note": "Panakam and vadapappu are offered to the deities as naivedyam."
      },
      {
        "region": "Jain tradition",
        "note": "Rishabhanatha's idol is bathed with water, milk and sugarcane juice in Snatra Puja; ahara daan (food offering) is made to monks, nuns and the needy."
      },
      {
        "region": "Odisha",
        "note": "The first handful of rice seed is offered to the gods before sowing."
      },
      {
        "region": "Simhachalam (Andhra)",
        "note": "At Chandanotsavam the deity, normally covered in sandalwood paste, is shown in its true form (Nija Rupa) once a year; the temple arranges free annadanam for pilgrims."
      }
    ],
    image: '/festivals/akshaya-tritiya.jpg',
    dates2026: '19 April 2026',
    dates2027: '8 May 2027',
    dates2028: '27 April 2028',
    dateNote: 'Akshaya Tritiya is the Tritiya of the bright fortnight of Vaishakha; the entire day is auspicious (no muhurat needed). Dates shift across April–May each year.',
    mythology: '“Akshaya” means that which never diminishes. Many sacred beginnings fall on this day: it is the birthday of Parashurama (Vishnu’s sixth avatar); the day the Ganga descended to earth; the day Vyasa began dictating the Mahabharata to Ganesha; and the day Krishna gave his poor friend Sudama endless wealth. In the forest, Krishna gave the exiled Pandavas the Akshaya Patra — a vessel of inexhaustible food. Whatever is begun, invested, given in charity or worshipped today is believed to grow and never decay.',
    history: 'Akshaya Tritiya has long been the most auspicious day for weddings, new ventures and buying gold. It coincides with key temple events: the reopening of Badrinath and Kedarnath, the start of Rath Yatra chariot construction at Puri, and the once-a-year full darshan at Simhachalam.',
    ritualSteps: [
      { when: 'Morning', step: 'Worship Vishnu and Lakshmi; bathe and offer prayers for ever-growing prosperity.' },
      { when: 'Daan (charity)', step: 'Give food, water, fans, umbrellas and summer essentials to the needy — charity today is said to be inexhaustible in merit.' },
      { when: 'New beginnings', step: 'Begin new ventures, investments or learning; buy gold or start savings as a symbol of growth.' },
      { when: 'Offering', step: 'Offer the season’s cooling foods — sattu, barley, aam panna and panakam.' },
    ],
    regional: [
      { region: 'Uttarakhand', note: 'Badrinath and Kedarnath reopen around this time — the Himalayan Char Dham yatra season begins.' },
      { region: 'Puri (Odisha)', note: 'Construction of the Rath Yatra chariots begins; the Chandan Yatra of the deities starts.' },
      { region: 'Simhachalam (Andhra)', note: 'Chandanotsava — the deity’s sandal-paste covering is removed, revealing the true form for this one day a year.' },
      { region: 'Nationwide', note: 'Jewellers see their biggest day of the year; families begin new accounts and buy gold.' },
    ],
    attire: ['Festive traditional wear', 'Many wear new clothes to begin the auspicious day', 'Yellow and gold tones for prosperity', 'Modest traditional attire for temple visits'],
    name: 'Akshaya Tritiya',
    alsoKnown: 'Akha Teej; Akti',
    emoji: '✨',
    accent: '#F9A825',
    deity: 'Lord Vishnu & Goddess Lakshmi',
    deityGroup: 'Vishnu & Avatars',
    deityNote: '“Akshaya” means never-diminishing; anything begun or given on this day is believed to grow and never decay. Birth of Parashurama; the day the Char Dham’s Badrinath and Kedarnath reopen.',
    season: 'Spring',
    months: [4, 5],
    whenText: 'April–May (third day of the bright fortnight of Vaishakha)',
    calendarBasis: 'Tritiya of Shukla paksha, Vaishakha',
    duration: '1 day',
    regionText: 'All of India; especially auspicious at Badrinath, Puri and Simhachalam',
    significance:
      'Akshaya Tritiya is one of the most auspicious days of the Hindu year — “akshaya” meaning that which never diminishes. Whatever is begun, invested, given in charity or worshipped on this day is believed to bring never-ending growth and merit. It is held to be the birthday of Parashurama (the sixth avatar of Vishnu), the day the Ganga descended to earth, and the day Vyasa began dictating the Mahabharata. It needs no muhurat — the whole day is auspicious — making it a favoured day for weddings, new ventures and buying gold.',
    howToCelebrate: [
      'Worship Vishnu and Lakshmi; perform charity (daan) of food, water, fans and umbrellas for the coming heat.',
      'Begin new ventures, investments or learning — all are believed to flourish.',
      'Buy gold or start savings as a symbol of ever-growing prosperity.',
      'Offer the season’s sattu, barley and cooling foods.',
    ],
    howCelebrated: [
      'Badrinath & Kedarnath reopen for the season around this time — the Himalayan Char Dham yatra begins.',
      'Puri: the construction of the Rath Yatra chariots traditionally begins on Akshaya Tritiya; Chandan Yatra starts.',
      'Simhachalam (Andhra): the Chandanotsava — the deity’s sandal-paste covering is removed, revealing the true form for just this day.',
      'Jewellers see their biggest day of the year; families start new accounts and buy gold.',
    ],
    food: ['Sattu, barley and cooling drinks (aam panna, panakam)', 'Festive sweets', 'Seasonal mango dishes', 'Charity food (bhandara)'],
    prasad: ['Sandalwood paste (chandan) — esp. Simhachalam', 'Tulsi and panchamrit', 'Barley and summer fruits'],
    dance: [
      { name: 'Temple utsava processions', note: 'Chandan Yatra boat processions of the utsava deities begin at Puri.' },
    ],
    temples: [
      { name: 'Badrinath Temple (reopening)', slug: 'badrinath-temple', place: 'Uttarakhand — Char Dham season begins' },
      { name: 'Jagannath Temple (Chandan Yatra)', slug: 'jagannath-temple-puri', place: 'Puri, Odisha' },
      { name: 'Simhachalam (Chandanotsava)', q: 'Simhachalam temple', place: 'Visakhapatnam, Andhra Pradesh' },
      { name: 'Tirumala Venkateswara', slug: 'tirumala-venkateswara-temple', place: 'Tirupati, Andhra Pradesh' },
    ],
    greeting: 'Shubh Akshaya Tritiya!',
    tip: 'Simhachalam’s Chandanotsava is a rare darshan — the deity’s original form is visible only on this one day each year, before the sandal-paste is reapplied.',
  },

  // ─────────────────────── KARTIK PURNIMA / DEV DEEPAWALI ───────────────────────
  {
    slug: 'kartik-purnima-dev-deepawali',
    foodByRegion: [
      {
        "region": "Tamil Nadu (Karthigai Deepam)",
        "note": "Pori urundai (puffed-rice and jaggery balls), nei appam, adhirasam and kara appam are typical, along with maa vilakku, an edible lamp of rice flour and jaggery offered as neivedyam."
      },
      {
        "region": "Andhra Pradesh & Telangana (Karthika Pournami)",
        "note": "Pulihora, bellam paravannam (jaggery rice pudding), ariselu, bobbatlu, gavvalu and rava laddu are commonly prepared."
      },
      {
        "region": "Kerala",
        "note": "Unniyappam, nei payasam, ada pradhaman, paal payasam and banana fritters are listed among the offerings."
      }
    ],
    attireByRegion: [
      {
        "region": "Sikh community (Guru Nanak Jayanti)",
        "note": "Visitors to a gurdwara cover their heads and remove their shoes before entering the prayer hall."
      }
    ],
    prasadByRegion: [
      {
        "region": "Tamil Nadu",
        "note": "Pori urundai is prepared as naivedyam and shared among the family as prasadam after the prayers."
      },
      {
        "region": "Tiruvannamalai (Tamil Nadu)",
        "note": "The Karthigai Mahadeepam is lit on top of Annamalai Hill, visible from miles away, ending a nine-day festival."
      },
      {
        "region": "Gurdwaras (Guru Nanak Jayanti)",
        "note": "Karah prasad is served at gurdwara ceremonies, and langar is free and open to all."
      }
    ],
    image: '/festivals/kartik-purnima-dev-deepawali.jpg',
    dates2026: '24 November 2026 (Dev Deepawali observed on the eve, 23 Nov)',
    dates2027: '13 November 2027',
    dates2028: '2 November 2028',
    dateNote: 'Kartik Purnima is the full moon of Kartik, fifteen days after Diwali. Varanasi’s Dev Deepawali is observed on the Purnima evening (sometimes the eve). Dates shift across Nov each year.',
    mythology: 'Kartik Purnima celebrates Lord Shiva as Tripurari — the destroyer of Tripurasura, the demon who ruled three flying, invincible cities, which Shiva burned with a single arrow at this moment. It is also linked to Vishnu’s first avatar, Matsya (the fish), and to the birth of Kartikeya. In Varanasi it becomes Dev Deepawali — the “Diwali of the gods” — when the devas are believed to descend to bathe in the Ganga, and the city’s 84 ghats blaze with over a million lamps in their honour.',
    history: 'A holy dip on Kartik Purnima is of immense merit across Hindu tradition. The same full moon is Guru Nanak’s birth anniversary for Sikhs, and the Pushkar Camel Fair in Rajasthan peaks on this day.',
    ritualSteps: [
      { when: 'Dawn', step: 'Take a holy dip (Kartik snan) in the Ganga or a sacred river.' },
      { when: 'Day', step: 'Worship Shiva and Vishnu; perform charity and complete the month-long Kartik vrat.' },
      { when: 'Evening (deep-daan)', step: 'Light rows of lamps on riverbanks and float diya on the water.' },
      { when: 'Dev Deepawali (Varanasi)', step: 'Witness the mass lamp-lighting of all 84 ghats and the grand multi-priest Ganga Aarti at dusk.' },
    ],
    regional: [
      { region: 'Varanasi', note: 'Dev Deepawali — over a million lamps on all 84 ghats and the grand Ganga aarti; arguably the most beautiful night in India.' },
      { region: 'Pushkar (Rajasthan)', note: 'The famous Pushkar Camel Fair and the holy dip in Pushkar Lake peak on Kartik Purnima.' },
      { region: 'Across North India', note: 'Ganga ghats glow with floating lamps; melas at river confluences.' },
      { region: 'Sikh community', note: 'Guru Nanak Jayanti is celebrated with nagar kirtan and langar on the same day.' },
    ],
    attire: ['Traditional wear for the holy dip and ghat aartis', 'Women: sarees in festive colours', 'Men: kurta-pyjama or dhoti', 'Warm layers for the November riverside evenings'],
    name: 'Kartik Purnima & Dev Deepawali',
    alsoKnown: 'Tripurari Purnima; Dev Diwali; Guru Nanak Gurpurab (same day)',
    emoji: '🕯️',
    accent: '#5E35B1',
    deity: 'Lord Shiva (Tripurari) & Lord Vishnu; the Ganga',
    deityGroup: 'Shiva',
    deityNote: 'Marks Shiva’s destruction of the three demon-cities (Tripurasura) and Vishnu’s Matsya avatar; the gods are said to descend to bathe in the Ganga at Kashi.',
    season: 'Autumn',
    months: [11],
    whenText: 'November (full moon of Kartik, 15 days after Diwali)',
    calendarBasis: 'Kartik Purnima',
    duration: '1 day',
    regionText: 'Varanasi (Dev Deepawali), Pushkar, and Ganga/holy-river towns',
    significance:
      'Kartik Purnima is among the holiest full moons of the year. It celebrates Lord Shiva’s destruction of the three flying cities of the demon Tripurasura (hence Tripurari Purnima) and is also linked to Vishnu’s first avatar, Matsya. In Varanasi it becomes Dev Deepawali — the “Diwali of the Gods” — when the devas are believed to descend to bathe in the Ganga, and the city’s 84 ghats are lit with over a million earthen lamps. A holy dip on Kartik Purnima is of immense merit, and the same day is Guru Nanak’s birth anniversary for Sikhs.',
    howToCelebrate: [
      'Take a holy dip (Kartik snan) in the Ganga or a sacred river at dawn.',
      'Light lamps on riverbanks and float diya on the water in the evening.',
      'Worship Shiva and Vishnu and give in charity; the tulsi-vivah season also ends on this day.',
      'Observe the Kartik-month vrat and deep-daan (lamp offering).',
    ],
    howCelebrated: [
      'Varanasi: Dev Deepawali — over a million lamps on all 84 ghats, the grand Ganga aarti, and laser/cultural shows — arguably the most beautiful night in India.',
      'Pushkar (Rajasthan): the famous Pushkar Camel Fair and holy dip in Pushkar Lake peak on Kartik Purnima.',
      'Across North India: Ganga ghats glow with floating lamps; fairs (melas) are held at river confluences.',
      'Sikhs celebrate Guru Nanak Jayanti with nagar kirtan and langar.',
    ],
    food: ['Kartik-vrat satvik food', 'Sweets and kheer', 'Pushkar fair street food (Rajasthan)', 'Prasad of the ghat aartis'],
    prasad: ['Floating diya and Ganga-jal', 'Tulsi and sweets', 'Charity food (anna-daan)'],
    dance: [
      { name: 'Ganga Aarti (Varanasi)', note: 'The choreographed multi-priest lamp aarti at Dashashwamedh is a performance in itself.' },
      { name: 'Rajasthani folk (Pushkar)', note: 'Kalbeliya and folk dances enliven the Pushkar fair.' },
    ],
    temples: [
      { name: 'Kashi Vishwanath & the 84 ghats', slug: 'kashi-vishwanath-temple', place: 'Varanasi — Dev Deepawali' },
      { name: 'Brahma Temple, Pushkar', q: 'Pushkar Brahma temple', place: 'Pushkar, Rajasthan' },
      { name: 'Haridwar Har Ki Pauri', slug: 'haridwar-har-ki-pauri', place: 'Haridwar — Kartik snan & aarti' },
    ],
    greeting: 'Happy Kartik Purnima! / Dev Deepawali ki shubhkamnayein!',
    tip: 'Dev Deepawali in Varanasi is the crown jewel of the festival calendar for sheer visual beauty. Book a boat on the Ganga months in advance for the best view of the lamp-lit ghats.',
  },

  // ─────────────────────── THAIPUSAM ───────────────────────
  {
    slug: 'thaipusam',
    foodByRegion: [
      {
        "region": "Tamil Nadu (Palani)",
        "note": "Thousands of devotees fast for about 41 days before gathering at the Dhandayuthapani temple for Thaipoosam."
      },
      {
        "region": "Malaysia",
        "note": "Devotees prepare for 48 days with a vegetarian diet and no alcohol or smoking; men typically do not shave or cut their hair in this period."
      },
      {
        "region": "Singapore",
        "note": "Volunteers provide food and drinks to kavadi bearers; one bearer says he eats something light before beginning his prayers. Panchamirutham (banana, jackfruit, dates, honey and sugar) is among the offerings."
      }
    ],
    attireByRegion: [
      {
        "region": "Malaysia (Batu Caves, Penang)",
        "note": "On the day devotees wear yellow and walk barefoot to the Murugan temple; some shave their heads as a sign of surrender."
      }
    ],
    prasadByRegion: [
      {
        "region": "Palani, Tamil Nadu",
        "note": "Palani Panchamirtham, an abhishekam prasadam, is made from banana, jaggery or khandsari sugar, ghee, honey and cardamom, with dates, raisins and sugar candy; it received a GI tag in 2019 and is reported as the first temple prasadam to do so."
      },
      {
        "region": "Singapore",
        "note": "After the abishekam at the Sri Thendayuthapani Temple, devotees receive sacred ash from the temple."
      }
    ],
    image: '/festivals/thaipusam.jpg',
    dates2026: '1 February 2026',
    dates2027: '21 February 2027 (confirm locally)',
    dates2028: '~10 February 2028 (confirm locally)',
    dateNote: 'Thaipusam falls when the Pusam (Pushya) nakshatra prevails on the full moon of the Tamil month of Thai. Dates shift across Jan–Feb each year.',
    mythology: 'Thaipusam honours Lord Murugan (Kartikeya), the warrior son of Shiva and Parvati. When the demon Soorapadman and his forces terrorised the devas, Parvati gave Murugan the vel — a divine spear — with which he destroyed the demon on this day, splitting him into a peacock (which became his mount) and a rooster (his banner). It is above all a festival of penance and thanksgiving: devotees who have had prayers answered fulfil their vows through acts of devotion and endurance, carrying the kavadi — a burden borne for the Lord.',
    history: 'Thaipusam is central to the six Padai Veedu (the six war-camp abodes of Murugan in Tamil Nadu) and has become a defining festival of the Tamil diaspora — the Batu Caves procession in Malaysia and the Singapore kavadi walk are among the largest in the world.',
    ritualSteps: [
      { when: 'Weeks before', step: 'Undertake a vow — often 48 days of fasting, celibacy, satvik living and wearing saffron or yellow.' },
      { when: 'Preparation', step: 'Shave the head; prepare the kavadi (a decorated arched burden) and the paal kudam (milk-pots) for abhishekam.' },
      { when: 'The walk', step: 'Carry the kavadi barefoot to the hill shrine, often to drumming and trance; some pierce the skin, cheeks or tongue with vel-skewers as acts of penance.' },
      { when: 'At the shrine', step: 'Climb to the sannidhanam and offer the milk (neyyabhishekam/paal abhishekam) and the vel at Murugan’s feet, fulfilling the vow.' },
    ],
    regional: [
      { region: 'Palani (Tamil Nadu)', note: 'Hundreds of thousands climb the hill with kavadis and milk-pots; the Panchamirtham prasad is legendary.' },
      { region: 'Tiruchendur & the Padai Veedu', note: 'The six abodes of Murugan hold grand Thaipusam festivities.' },
      { region: 'Malaysia (Batu Caves)', note: 'One of the largest Thaipusam processions on earth — kavadi-bearers climb the 272 steps.' },
      { region: 'Singapore', note: 'A famous 4 km kavadi procession through the city.' },
    ],
    attire: ['Devotees wear saffron, yellow or orange during the vow period', 'Vibhuti (sacred ash) and rudraksha; many go bare-chested (men) for the kavadi', 'Women: yellow or orange sarees', 'Simple, pure clothing reflecting the penance'],
    name: 'Thaipusam',
    alsoKnown: 'Thai Poosam',
    emoji: '🦚',
    accent: '#00796B',
    deity: 'Lord Murugan (Kartikeya / Subramanya)',
    deityGroup: 'Murugan',
    deityNote: 'Celebrates the day Parvati gave Murugan the divine vel (spear) to vanquish the demon Soorapadman — a festival of penance and vows.',
    season: 'Winter',
    months: [1, 2],
    whenText: 'January–February (Pusam asterism in the Tamil month of Thai)',
    calendarBasis: 'Full-moon/Pusam nakshatra in Thai',
    duration: '1 main day (days of build-up)',
    regionText: 'Tamil Nadu (Palani, Tiruchendur) and Tamil diaspora (Malaysia, Singapore)',
    significance:
      'Thaipusam honours Lord Murugan, the warrior son of Shiva and Parvati, on the day his mother gave him the vel — the divine spear with which he destroyed the demon Soorapadman and his forces. It is above all a festival of penance, vows and thanksgiving: devotees who have had prayers answered fulfil their vows through acts of devotion and endurance, carrying the kavadi as an offering of burden borne for the Lord. It is one of the most physically intense and visually striking devotional festivals in the world.',
    howToCelebrate: [
      'Undertake a vow (often weeks of fasting, celibacy and satvik living) before the day.',
      'Carry the kavadi — a decorated arched burden — often with milk-pots (paal kudam) for abhishekam.',
      'Shave the head and climb to the hill shrine barefoot; some pierce the skin, cheeks or tongue with vel-shaped skewers as acts of penance.',
      'Offer the milk and the vel at Murugan’s feet, fulfilling the vow.',
    ],
    howCelebrated: [
      'Palani: hundreds of thousands climb the hill with kavadis and milk-pots; the Panchamirtham prasad is legendary.',
      'Tiruchendur, Thiruparankundram and the six Padai Veedu (abodes of Murugan) hold great Thaipusam festivities.',
      'Malaysia (Batu Caves) and Singapore host some of the largest Thaipusam processions outside India.',
      'Processions move to drumming, with devotees in trance bearing elaborate kavadis.',
    ],
    food: ['Panchamirtham (Palani’s famous fruit-honey-jaggery prasad)', 'Milk and sacred ash (vibhuti)', 'Satvik vow-fasting food', 'Pongal and vadai at temples'],
    prasad: ['Palani Panchamirtham', 'Milk abhishekam prasad', 'Vibhuti and vel-blessed offerings'],
    dance: [
      { name: 'Kavadi Attam', note: 'The rhythmic “kavadi dance” of devotees bearing the kavadi to drumbeats — the heart of Thaipusam.' },
      { name: 'Mayilattam (peacock dance)', note: 'Murugan’s vahana, the peacock, is honoured in temple folk dance.' },
    ],
    temples: [
      { name: 'Palani Murugan Temple', slug: 'palani-murugan-temple', place: 'Palani, Tamil Nadu' },
      { name: 'Tiruchendur Murugan Temple', q: 'Tiruchendur Murugan', place: 'Tamil Nadu' },
      { name: 'Kukke Subramanya', slug: 'kukke-subramanya-temple', place: 'Karnataka' },
      { name: 'Thiruparankundram Murugan', q: 'Thiruparankundram Murugan', place: 'Madurai, Tamil Nadu' },
    ],
    greeting: 'Vel Vel Muruga! Haro Hara!',
    tip: 'Palani during Thaipusam is one of the most powerful devotional sights in India. If you can’t manage the crowds, any of the six Padai Veedu Murugan temples celebrates grandly.',
  },

  // ─────────────────────── THRISSUR POORAM ───────────────────────
  {
    slug: 'thrissur-pooram',
    foodByRegion: [
      {
        "region": "Thrissur, Kerala",
        "note": "Festival food often includes the Kerala sadya, along with temple prasadam; visitors also eat payasam and Kerala-style dishes at stalls and eateries."
      }
    ],
    attireByRegion: [
      {
        "region": "Kerala",
        "note": "Many people wear traditional Kerala dress, such as the kasavu saree or mundu, which suits the temple setting and long hours in crowds."
      }
    ],
    prasadByRegion: [
      {
        "region": "Vadakkunnathan Temple, Thrissur",
        "note": "Devotees come for darshan and make offerings at the temple, and temple prasadam is part of festival food; specific items were not confirmed."
      }
    ],
    image: '/festivals/thrissur-pooram.jpg',
    dates2026: '26 April 2026',
    dates2027: 'May 2027 (Pooram asterism in Medam — confirm locally)',
    dateNote: 'Thrissur Pooram falls on the Pooram nakshatra in the Malayalam month of Medam (April–May), when the moon rises with the Pooram star. Dates shift across April–May each year.',
    mythology: 'Unlike penance festivals, Thrissur Pooram is a civic and devotional spectacle. Its presiding deity is Lord Shiva as Vadakkunnathan, but the festival centres on two Bhagavathy (Goddess) temples — Paramekkavu and Thiruvambady — whose deities are brought in grand procession to pay homage to Shiva, each fielding a magnificent line of caparisoned elephants and percussion. It is a celebration of art, rhythm, colour and the friendly rivalry of the two temple groups.',
    history: 'Thrissur Pooram was founded around 1798 by Sakthan Thampuran, the Maharaja of Cochin, after the local temples were excluded from the older Aarattupuzha Pooram; he invited them to Thrissur and organised them into the two competing groups, creating what is now Kerala’s grandest temple festival.',
    ritualSteps: [
      { when: 'Ezhunnallippu', step: 'Each temple brings its deity in procession atop richly caparisoned elephants, with ornamental parasols and fans.' },
      { when: 'Ilanjithara Melam', step: 'A massive two-hour percussion ensemble of hundreds of drummers and horn-players before the Vadakkunnathan temple.' },
      { when: 'Kudamattam', step: 'The rhythmic, competitive exchange of brilliantly coloured ceremonial parasols atop the elephants — the crowd roars at each flourish.' },
      { when: 'Vedikettu (pre-dawn)', step: 'Two competing firework displays light the night sky to close the festival.' },
    ],
    regional: [
      { region: 'Thrissur (Kerala)', note: 'The one and only Thrissur Pooram — 30+ caparisoned elephants before the Vadakkunnathan temple, lakhs of spectators.' },
      { region: 'Paramekkavu & Thiruvambady', note: 'The two rival temple groups whose processions and Kudamattam define the Pooram.' },
      { region: 'Across central Kerala', note: 'The Pooram season brings many related temple festivals, but Thrissur is the grandest.' },
    ],
    attire: ['Kerala traditional wear in the summer heat', 'Women: cotton kasavu or settu-mundu', 'Men: mundu with a light shirt', 'Light, breathable clothing and a cap/umbrella for the sun and crowds'],
    name: 'Thrissur Pooram',
    alsoKnown: 'Thrissur Pooram — the festival of festivals (Pooram of Poorams)',
    emoji: '🐘',
    accent: '#EF6C00',
    deity: 'Goddess (Paramekkavu & Thiruvambady Bhagavathy); Lord Shiva (Vadakkunnathan)',
    deityGroup: 'Devi / Shakti',
    deityNote: 'Two temple deities (Paramekkavu and Thiruvambady) pay homage to Lord Shiva at the Vadakkunnathan Temple with a grand assembly of caparisoned elephants.',
    season: 'Summer',
    months: [4, 5],
    whenText: 'April–May (Pooram asterism in the Malayalam month of Medam)',
    calendarBasis: 'Pooram nakshatra in Medam',
    duration: '~36 hours of celebration',
    regionText: 'Thrissur, Kerala — the cultural capital of the state',
    significance:
      'Thrissur Pooram is Kerala’s grandest temple festival — a dazzling, 200-year-old spectacle centred on the Vadakkunnathan Shiva Temple. Two rival temple groups, Paramekkavu and Thiruvambady, bring their Bhagavathy (Goddess) deities in grand procession to pay homage, each fielding a magnificent line of caparisoned elephants, percussion orchestras and the famous Kudamattam (parasol exchange). It is less a ritual of penance than a communal celebration of art, rhythm, colour and civic pride, drawing lakhs of spectators.',
    howToCelebrate: [
      'The participating temples bring their deities in ezhunnallippu — processions of richly caparisoned elephants.',
      'Perform the Ilanjithara Melam — a massive two-hour percussion ensemble of hundreds of drummers and horn-players.',
      'Hold the Kudamattam — the rhythmic, competitive exchange of brilliantly coloured ceremonial parasols atop the elephants.',
      'Close with the spectacular pre-dawn fireworks (Vedikettu).',
    ],
    howCelebrated: [
      'Thirty-plus caparisoned elephants line up before the Vadakkunnathan temple in a breathtaking display.',
      'The Ilanjithara Melam is considered one of the finest percussion performances in the world.',
      'Crowds roar at each flourish of the Kudamattam parasol exchange.',
      'Two competing firework displays light the night sky before dawn.',
    ],
    food: ['Kerala sadya (feast)', 'Payasam', 'Banana chips and local sweets', 'Street food around the Thekkinkadu maidan'],
    prasad: ['Offerings to Vadakkunnathan Shiva and the Bhagavathy', 'Flowers and coconut', 'Temple prasadam'],
    dance: [
      { name: 'Panchavadyam & Ilanjithara Melam', note: 'Monumental Kerala temple-percussion ensembles — the musical soul of the Pooram.' },
      { name: 'Kathakali & folk arts', note: 'Kerala’s classical and ritual arts are staged through the festival.' },
    ],
    temples: [
      { name: 'Vadakkunnathan Temple', q: 'Vadakkunnathan Thrissur', place: 'Thrissur — the heart of the Pooram' },
      { name: 'Paramekkavu Bhagavathy Temple', q: 'Paramekkavu temple Thrissur', place: 'Thrissur, Kerala' },
      { name: 'Guruvayur Sri Krishna Temple', slug: 'guruvayur-krishna-temple', place: 'Nearby — combine the visit' },
    ],
    greeting: 'Happy Thrissur Pooram!',
    tip: 'The Ilanjithara Melam (afternoon percussion) and the pre-dawn competitive fireworks are the two unmissable highlights. Arrive early for a spot near the Vadakkunnathan temple.',
  },

  // ─────────────────────── BAISAKHI ───────────────────────
  {
    slug: 'baisakhi',
    attireByRegion: [
      {
        "region": "Punjab (gurdwara visit)",
        "note": "Women wear white with an orange dupatta over the head; men follow a similar white and orange scheme with an orange turban."
      },
      {
        "region": "Punjab (Nagar Kirtan processions and melas)",
        "note": "Brighter dress: women in vibrant lehenga choli or salwar kameez, men in colourful silk kurtas with pyjamas or lungis, with heavy jewellery such as maang tika and paayal. Phulkari work on dupattas is among the handicrafts shown at Baisakhi melas."
      },
      {
        "region": "Punjab (Bhangra and Gidda)",
        "note": "Bhangra dancers traditionally wear a white kurta with a coloured lungi and a turban (pag), though many colours are seen; Gidda dancers wear salwar kameez or lehenga choli."
      },
      {
        "region": "Khalsa Sikhs",
        "note": "Initiated Sikhs wear the five Ks at all times: kes (uncut hair, covered by a turban), kangha, kara, kachera and kirpan. The Khalsa was founded on Baisakhi in 1699."
      }
    ],
    image: '/festivals/baisakhi.jpg',
    prasadByRegion: [
      { region: 'Punjab', note: 'Kada prasad (sacred wheat-ghee-sugar halwa) and langar served at the gurdwara.' },
      { region: 'Kerala (Vishu)', note: 'Offerings to Krishna in the Vishukkani — konna flowers, rice and fruit.' },
      { region: 'Tamil Nadu (Puthandu)', note: 'Offerings at the new-year temple visit; fruit and betel from the kanni.' },
    ],
    foodByRegion: [
      { region: 'Punjab', note: 'Langar and kada prasad; makki di roti with sarson da saag, kheer and lassi.' },
      { region: 'Kerala (Vishu)', note: 'Vishu sadya and Vishu kanji (rice porridge in coconut milk).' },
      { region: 'Tamil Nadu (Puthandu)', note: 'Mango pachadi (the six tastes) and a festive sadya.' },
      { region: 'Bengal & Assam', note: 'Pohela Boishakh sweets and Bihu pitha/laru.' },
    ],
    dates2026: '14 April 2026',
    dates2027: '14 April 2027',
    dates2028: '13 April 2028 (confirm locally)',
    dateNote: 'Baisakhi is solar — the Sun’s entry into Aries (Mesha Sankranti) — so it falls on 13 or 14 April almost every year, unlike the lunar festivals. The same solar day is the new year across several regions.',
    mythology: 'Baisakhi is the spring harvest festival of Punjab, but its deepest meaning is Sikh: on Baisakhi in 1699, at Anandpur Sahib, Guru Gobind Singh founded the Khalsa. He asked who would give their head for their faith; five stepped forward (the Panj Pyare), were baptised with amrit, and became the first of the Khalsa, given the five articles of faith and a shared identity. The same solar turning point marks the new year as Vishu in Kerala, Puthandu in Tamil Nadu, Pohela Boishakh in Bengal and Bohag Bihu in Assam.',
    history: 'The founding of the Khalsa in 1699 transformed Baisakhi into one of the most sacred days in the Sikh calendar. It is also historically associated with the 1919 Jallianwala Bagh gathering in Amritsar.',
    ritualSteps: [
      { when: 'Morning', step: 'Visit the gurdwara for special prayers, kirtan and the reading of the Guru Granth Sahib.' },
      { when: 'Langar', step: 'Share in langar — the free community meal that embodies equality and seva.' },
      { when: 'Nagar Kirtan', step: 'Join the procession led by the Panj Pyare and the Palki, with Gatka (martial-arts) displays.' },
      { when: 'Harvest & new year', step: 'Thank the earth for the harvest; in new-year regions, perform the customary first-sight rituals (Vishukkani in Kerala).' },
    ],
    regional: [
      { region: 'Punjab', note: 'Exuberant Bhangra and Gidda in the fields, fairs, and grand gurdwara celebrations — especially at Anandpur Sahib and the Golden Temple.' },
      { region: 'Kerala (Vishu)', note: 'The Vishukkani (auspicious first sight) arranged the night before, and Vishu kaineettam (gifts).' },
      { region: 'Tamil Nadu (Puthandu)', note: 'The Tamil new year with the kanni viewing and a new-year feast.' },
      { region: 'Bengal & Assam', note: 'Pohela Boishakh and Bohag Bihu — new clothes, feasts and folk dance.' },
    ],
    attire: ['Punjabi traditional wear', 'Women: salwar-kameez with phulkari dupatta, in bright colours', 'Men: kurta-pyjama with a turban', 'Head covering required in the gurdwara'],
    name: 'Baisakhi',
    alsoKnown: 'Vaisakhi; Mesha Sankranti; Vishu/Puthandu/Bihu (regional new years)',
    emoji: '🌾',
    accent: '#F57C00',
    deity: 'Harvest thanksgiving; the Khalsa (Sikh); the Sun (Mesha Sankranti)',
    deityGroup: 'Sikh',
    deityNote: 'The spring harvest festival of Punjab; the day Guru Gobind Singh founded the Khalsa in 1699; also solar new year across several regions.',
    season: 'Spring',
    months: [4],
    whenText: 'Around 13–14 April (sun’s entry into Aries / Mesha)',
    calendarBasis: 'Solar — Mesha Sankranti; a fixed-date festival',
    duration: '1 day',
    regionText: 'Punjab & Haryana above all; a new-year day across much of India',
    significance:
      'Baisakhi is the great spring harvest festival of Punjab — a joyous thanksgiving for the ripened rabi crop — and, for Sikhs, one of the most sacred days of the year: it was on Baisakhi in 1699 that Guru Gobind Singh founded the Khalsa, baptising the first Panj Pyare and giving the Sikh community its distinctive identity. The same solar turning point (Mesha Sankranti) marks the new year in many regions — Vishu in Kerala, Puthandu in Tamil Nadu, Pohela Boishakh in Bengal, Bohag Bihu in Assam — making it a nationwide day of renewal and harvest.',
    howToCelebrate: [
      'Visit the gurdwara for special prayers, kirtan and the Guru Granth Sahib; share in langar.',
      'Thank the earth for the harvest; farmers celebrate the reaped crop.',
      'Take part in nagar kirtan processions and Gatka (martial-arts) displays.',
      'In new-year regions, perform the customary first-sight rituals and begin the year auspiciously.',
    ],
    howCelebrated: [
      'Punjab: exuberant Bhangra and Gidda in the fields, fairs (melas), and gurdwara celebrations — especially grand at Anandpur Sahib and the Golden Temple.',
      'Kerala: Vishu with the Vishukkani (auspicious first sight) arranged the night before and Vishu kaineettam (gifts).',
      'Tamil Nadu: Puthandu with the kanni (auspicious viewing) and new-year feast.',
      'Bengal & Assam: Pohela Boishakh and Bohag Bihu with new clothes, feasts and folk dance.',
    ],
    food: ['Langar at the gurdwara', 'Kada prasad (sacred wheat halwa)', 'Makki di roti & sarson da saag', 'Regional new-year feasts (Vishu sadya, Puthandu meals)'],
    prasad: ['Kada prasad (Sikh)', 'Vishukkani offerings (Kerala)', 'First-harvest grains'],
    dance: [
      { name: 'Bhangra & Gidda (Punjab)', note: 'The quintessential high-energy harvest dances of Punjab.' },
      { name: 'Gatka', note: 'Sikh martial-arts display during nagar kirtan.' },
    ],
    temples: [
      { name: 'Golden Temple', slug: 'golden-temple-amritsar', place: 'Amritsar — grand Baisakhi' },
      { name: 'Takht Sri Keshgarh Sahib', q: 'Anandpur Sahib gurdwara', place: 'Anandpur Sahib — birth of the Khalsa' },
      { name: 'Padmanabhaswamy (Vishu)', q: 'Padmanabhaswamy Thiruvananthapuram', place: 'Kerala — Vishukkani darshan' },
    ],
    greeting: 'Happy Baisakhi! / Vishu Ashamsakal!',
    tip: 'This is a rare fixed-date festival (~Apr 13–14). The Golden Temple and Anandpur Sahib are extraordinary on Baisakhi; in Kerala, arrange your Vishukkani the night before.',
  },

  // ─────────────────────── GURU NANAK JAYANTI ───────────────────────
  {
    slug: 'guru-nanak-jayanti',
    foodByRegion: [
      {
        "region": "Gurdwara langar (all regions)",
        "note": "A free vegetarian meal served to all seated together: dal (such as maa di dal), roti, rice, seasonal sabzi, raita or salad and kheer; halwa is also served."
      },
      {
        "region": "Punjab (homes and festive meals)",
        "note": "Popular festive dishes include sarson da saag with makki di roti, chole with bhature or kulche, pinni and lassi or chaas, though none is exclusive to the day."
      },
      {
        "region": "Family practice, Mohali and Patiala",
        "note": "Families describe langar of dal, roti, rice, aloo gobhi or mixed vegetable sabzi, pickle and kheer, with kadha prashad."
      }
    ],
    attireByRegion: [
      {
        "region": "Punjab and Sikh communities",
        "note": "Traditional attire is common: men wear kurta-pyjama with a turban (dastar/pagri), and women wear Punjabi suits or salwar-kameez with a dupatta. Visitors cover their heads and remove their shoes in the gurdwara."
      }
    ],
    prasadByRegion: [
      {
        "region": "Gurdwaras (all regions)",
        "note": "Karah (kadha) prasad, made from equal measures of whole-wheat flour, ghee and sugar with water, is placed before the Guru Granth Sahib and, after the ardas, shared with the congregation, who receive it in cupped hands."
      },
      {
        "region": "Punjab homes",
        "note": "Families prepare kadha prashad with heads covered and shoes removed, chanting \"Waheguru\" while cooking; some add no dry fruit, in keeping with the Gurus' emphasis on simplicity."
      }
    ],
    image: '/festivals/guru-nanak-jayanti.jpg',
    dates2026: '24 November 2026',
    dates2027: '14 November 2027 (confirm locally)',
    dates2028: '~2 November 2028 (confirm locally)',
    dateNote: 'Gurpurab is celebrated on Kartik Purnima (the full moon of Kartik). The Gregorian date shifts across November each year.',
    mythology: 'Guru Nanak Dev Ji, born in 1469 at Rai Bhoi di Talvandi (now Nankana Sahib, Pakistan), is the founder of Sikhism and the first of the ten Gurus. From a young age he taught the oneness of God (Ik Onkar), the equality of all people regardless of caste, creed or gender, honest living (kirat karni), remembrance of God (naam japna) and selfless sharing (vand chakna). After a divine experience at the river Bein, he declared “there is no Hindu, no Muslim” — only humanity before one God — and travelled across Asia on four great journeys (udasis) spreading his message through hymns.',
    history: 'Guru Nanak laid the foundations of the Sikh faith, the institution of langar (the community kitchen open to all), and the sangat (congregation). Gurpurab is the most important festival of the Sikh calendar, observed wherever Sikhs live.',
    ritualSteps: [
      { when: 'Two days before', step: 'The Akhand Path begins — a continuous 48-hour reading of the entire Guru Granth Sahib, concluding on the Gurpurab.' },
      { when: 'Day before', step: 'The Nagar Kirtan procession, led by the Panj Pyare and the Palki of the Guru Granth Sahib, winds through the streets.' },
      { when: 'Amrit Vela (pre-dawn)', step: 'Rise early for Asa di Var kirtan and prayers.' },
      { when: 'Through the day', step: 'Attend katha and kirtan; serve and share in langar — the heart of Nanak’s message of equality.' },
    ],
    regional: [
      { region: 'Amritsar (Golden Temple)', note: 'The most radiant celebration — lit with lamps and fireworks, with continuous kirtan, reflected in the sarovar.' },
      { region: 'Nankana Sahib (Pakistan)', note: 'Guru Nanak’s birthplace draws pilgrims across the border.' },
      { region: 'Patna Sahib & Delhi', note: 'Grand nagar kirtans and langars at the historic gurdwaras.' },
      { region: 'Worldwide', note: 'Gurdwaras everywhere hold Akhand Path, nagar kirtan and langar.' },
    ],
    attire: ['Modest traditional wear; the head must be covered in the gurdwara', 'Women: salwar-kameez with a dupatta over the head', 'Men: kurta-pyjama with a turban or head covering', 'Many wear orange/saffron or white'],
    name: 'Guru Nanak Jayanti',
    alsoKnown: 'Gurpurab; Guru Nanak Gurpurab; Prakash Utsav',
    emoji: '☬',
    accent: '#F9A825',
    deity: 'Guru Nanak Dev Ji (founder of Sikhism)',
    deityGroup: 'Sikh',
    deityNote: 'Celebrates the birth of Guru Nanak, the first Sikh Guru, who taught oneness of God, equality and selfless service.',
    season: 'Autumn',
    months: [11],
    whenText: 'November (Kartik Purnima)',
    calendarBasis: 'Kartik Purnima (full moon)',
    duration: '3 days of observance',
    regionText: 'Punjab and Sikh communities across India and the world',
    significance:
      'Guru Nanak Jayanti — Gurpurab — celebrates the birth of Guru Nanak Dev Ji, the founder of Sikhism, who taught the oneness of God (Ik Onkar), the equality of all people regardless of caste or creed, honest living, and selfless service. Through his travels (udasis) and hymns, he laid the foundation of a faith centred on devotion, community and service. It is the most important festival in the Sikh calendar, observed with scripture, song and the langar that embodies Nanak’s message of equality and sharing.',
    howToCelebrate: [
      'Hold the Akhand Path — a continuous 48-hour reading of the Guru Granth Sahib — concluding on the Gurpurab.',
      'Take part in the Nagar Kirtan procession led by the Panj Pyare and the Palki of the Guru Granth Sahib.',
      'Rise in the early-morning (Amrit Vela) for Asa di Var kirtan.',
      'Serve and share in langar — the free community kitchen open to all.',
    ],
    howCelebrated: [
      'Gurdwaras are illuminated; nagar kirtans fill the streets with hymns, Gatka displays and flower-decked floats.',
      'Golden Temple, Amritsar: the most radiant celebration, lit with lamps and fireworks, with continuous kirtan.',
      'Nankana Sahib (Guru Nanak’s birthplace) draws pilgrims across the border.',
      'Langar is served everywhere; homes and gurdwaras glow with lights.',
    ],
    food: ['Langar — dal, roti, sabzi, kheer for all', 'Kada prasad (sacred halwa)', 'Jalebi and festive sweets', 'Community-cooked vegetarian meals'],
    prasad: ['Kada prasad', 'Langar as sanctified sharing', 'Karah (semolina/wheat halwa)'],
    dance: [
      { name: 'Kirtan & shabad', note: 'Devotional hymn-singing from the Guru Granth Sahib is central; not a dance festival.' },
      { name: 'Gatka', note: 'Traditional Sikh martial-arts display in the nagar kirtan.' },
    ],
    temples: [
      { name: 'Golden Temple (Harmandir Sahib)', slug: 'golden-temple-amritsar', place: 'Amritsar, Punjab' },
      { name: 'Takht Sri Patna Sahib', q: 'Patna Sahib gurdwara', place: 'Patna, Bihar' },
      { name: 'Bangla Sahib', q: 'Bangla Sahib gurdwara Delhi', place: 'New Delhi' },
    ],
    greeting: 'Happy Gurpurab! Waheguru Ji Ka Khalsa, Waheguru Ji Ki Fateh!',
    tip: 'The Golden Temple on Gurpurab night — lamp-lit, reflected in the sarovar, with fireworks overhead — is unforgettable. Expect very large, peaceful crowds.',
  },

  // ─────────────────────── MAHAVIR JAYANTI ───────────────────────
  {
    slug: 'mahavir-jayanti',
    foodByRegion: [
      {
        "region": "Gujarat",
        "note": "Jain households prepare dishes without onion, garlic or root vegetables, such as dudhi muthia, sev tameta, kobi vatana nu shaak and fada ni khichdi, with sweets like shrikhand, lapsi and mohanthal."
      },
      {
        "region": "Rajasthan",
        "note": "Gatte ki sabzi, kadhi and moong dal are among the dishes listed for the day, cooked without root vegetables."
      },
      {
        "region": "Karnataka and Maharashtra",
        "note": "Rice- and lentil-based preparations predominate."
      },
      {
        "region": "Fasting households (all regions)",
        "note": "Practice varies: some devotees keep a full 24-hour fast, others take a simple meal or only fruit and vegetables, and the fast is usually followed by a simple vegetarian family meal."
      },
      {
        "region": "Charity",
        "note": "Some communities cook meals for people in need as part of the day's giving; the food avoids root vegetables."
      }
    ],
    attireByRegion: [
      {
        "region": "Monastic communities",
        "note": "Svetambara monks and nuns wear white; Digambara monks are unclothed and Digambara nuns wear white. This is standing monastic discipline, not a festival costume."
      }
    ],
    prasadByRegion: [
      {
        "region": "Jain temples (all regions)",
        "note": "During the Janma Kalyanak abhishek and puja, devotees bathe the image of Mahavira and offer items such as milk, rice and fruit."
      },
      {
        "region": "Home feast",
        "note": "At the end of the day, lay families return home to a celebratory vegetarian feast with distinctive recipes."
      }
    ],
    image: '/festivals/mahavir-jayanti.jpg',
    dates2026: '31 March 2026',
    dates2027: '18 April 2027',
    dateNote: 'Mahavir Jayanti (Mahavir Janma Kalyanak) is the Trayodashi of the bright fortnight of Chaitra. Dates shift across March–April each year.',
    mythology: 'Mahavir Jayanti celebrates the birth of Lord Mahavira around 599 BCE at Kundagrama near Vaishali, as Prince Vardhamana, son of King Siddhartha and Queen Trishala — who, tradition says, saw fourteen (or sixteen) auspicious dreams before his birth. At thirty he renounced the world, and after twelve and a half years of severe penance attained kevala jnana (omniscience). As the 24th and last Tirthankara, he crystallised the Jain path: ahimsa (non-violence to all life), satya (truth), asteya (non-stealing), brahmacharya (chastity) and aparigraha (non-attachment), showing the way to liberation of the soul.',
    history: 'Mahavira was a contemporary of the Buddha and reorganised the ancient Jain sangha (founded by the 23rd Tirthankara Parshvanatha) into a fourfold community. Mahavir Jayanti is the most important festival for Jains worldwide.',
    ritualSteps: [
      { when: 'Morning', step: 'Perform the ceremonial abhishek (anointing) of the Tirthankara idol — the Janma Kalyanak ritual.' },
      { when: 'Procession', step: 'Carry the idol in a rath yatra through the community with devotion and song.' },
      { when: 'Reflection', step: 'Engage in prayer, meditation, scripture study and discourses on Mahavira’s teachings.' },
      { when: 'Observance', step: 'Practise charity, strict vegetarianism and non-violence; many observe fasts.' },
    ],
    regional: [
      { region: 'Gujarat (Palitana)', note: 'Pilgrimage to Shatrunjaya — the hill of a thousand Jain temples — peaks around this time.' },
      { region: 'Rajasthan (Ranakpur, Nakoda)', note: 'Grand abhishek and processions at the great marble temples.' },
      { region: 'Karnataka (Shravanabelagola)', note: 'Worship at the colossal Gomateshwara (Bahubali) statue.' },
      { region: 'Jharkhand (Sammed Shikharji)', note: 'The supreme Jain tirtha where twenty Tirthankaras attained moksha.' },
    ],
    attire: ['Simple white clothing is traditional for Jains', 'Modest, pure attire reflecting non-attachment', 'Women: white or light sarees/suits', 'Men: white kurta-pyjama'],
    name: 'Mahavir Jayanti',
    alsoKnown: 'Mahavir Janma Kalyanak',
    emoji: '🕉️',
    accent: '#00897B',
    deity: 'Lord Mahavira (24th Tirthankara of Jainism)',
    deityGroup: 'Jain',
    deityNote: 'Celebrates the birth of Mahavira, the 24th and last Tirthankara, who taught ahimsa (non-violence), truth and non-attachment.',
    season: 'Spring',
    months: [4],
    whenText: 'March–April (thirteenth day of the bright fortnight of Chaitra)',
    calendarBasis: 'Chaitra Shukla Trayodashi',
    duration: '1 day',
    regionText: 'Jain communities across India — Gujarat, Rajasthan, Maharashtra, Karnataka',
    significance:
      'Mahavir Jayanti celebrates the birth of Lord Mahavira, the 24th and last Tirthankara of Jainism, whose teachings crystallised the Jain path: ahimsa (non-violence to all living beings), satya (truth), asteya (non-stealing), brahmacharya (chastity) and aparigraha (non-attachment). Born a prince, he renounced the world to attain enlightenment (kevala jnana) and showed the way to liberation of the soul. It is the most important festival for Jains, observed with devotion, reflection and compassion toward all life.',
    howToCelebrate: [
      'Perform the ceremonial abhishek (anointing) of the Tirthankara idol with the Janma Kalyanak ritual.',
      'Carry the idol in a rath yatra / procession through the community.',
      'Engage in prayer, meditation, scripture study and listening to Mahavira’s teachings.',
      'Practise charity, non-violence and vegetarianism with special resolve; many observe fasts.',
    ],
    howCelebrated: [
      'Jain temples are decorated; grand processions and idol abhishek mark the day.',
      'Discourses on Mahavira’s life and teachings are held; alms and charity are given.',
      'Pilgrimages to Jain tirthas — Palitana, Ranakpur, Shravanabelagola, Sammed Shikharji — peak around this time.',
      'Acts of compassion toward animals and the needy are central.',
    ],
    food: ['Strictly satvik, vegetarian Jain food (no root vegetables)', 'Milk-based sweets', 'Simple, pure fare; many fast', 'Community meals after the puja'],
    prasad: ['Offerings during the Janma Kalyanak abhishek', 'Fruits and dry fruits', 'Sanctified sweets'],
    dance: [
      { name: 'Devotional stavan & bhakti', note: 'Jain hymns (stavan) and processional devotion rather than dance.' },
    ],
    temples: [
      { name: 'Ranakpur Jain Temple', slug: 'ranakpur-jain-temple', place: 'Rajasthan — marble masterpiece' },
      { name: 'Palitana (Shatrunjaya)', q: 'Palitana Jain temple', place: 'Gujarat — hill of a thousand temples' },
      { name: 'Shravanabelagola (Gomateshwara)', q: 'Shravanabelagola', place: 'Karnataka' },
      { name: 'Nakoda Jain Temple', slug: 'nakoda-jain-temple', place: 'Rajasthan' },
    ],
    greeting: 'Happy Mahavir Jayanti! Jai Jinendra!',
    tip: 'Pair the festival with a visit to a great Jain tirtha — Ranakpur and Palitana are architectural wonders and deeply serene on Mahavir Jayanti.',
  },

  // ─────────────────────── BUDDHA PURNIMA ───────────────────────
  {
    slug: 'buddha-purnima',
    foodByRegion: [
      {
        "region": "India",
        "note": "A vegetarian diet is common, and kheer (rice pudding) is traditionally eaten, recalling Sujata's offering to the Buddha."
      },
      {
        "region": "Nepal (Newar community, Kathmandu Valley)",
        "note": "Sweet rice pudding is eaten, as in India."
      },
      {
        "region": "Sri Lanka",
        "note": "Free food stalls called dansal line the roads and welcome everyone. Slaughterhouses and liquor shops close for the two-day Vesak holiday."
      },
      {
        "region": "Thailand and Cambodia",
        "note": "Laypeople offer food and alms to monks at the temple (Visakha Puja in Thailand, Visak Bochea in Cambodia). Some people avoid meat and alcohol during Vesak."
      },
      {
        "region": "Ladakh (Saga Dawa, Hanle valley)",
        "note": "Host villages serve the circumambulation procession buns, cold drinks and salt tea."
      }
    ],
    attireByRegion: [
      {
        "region": "India",
        "note": "Buddhists typically wear white when visiting temples and monasteries to hear sermons."
      },
      {
        "region": "Nepal",
        "note": "Women often go to temples dressed in white."
      },
      {
        "region": "Sri Lanka",
        "note": "Buddhist families dress in white and go to temples to observe sil, a day of keeping the precepts."
      },
      {
        "region": "Ladakh (Hanle)",
        "note": "In a 2022 report of the Saga Dawa procession, women wore traditional dress including the sulma gown."
      }
    ],
    prasadByRegion: [
      {
        "region": "India and Nepal",
        "note": "Offerings to the Buddha include flowers and incense, and kheer is eaten at the festival. Buddhism has no prasad as such, so these are offerings rather than blessed food."
      },
      {
        "region": "Thailand and Cambodia",
        "note": "Flowers, candles, incense and food are offered at the temple, and monks receive alms."
      },
      {
        "region": "China and Hong Kong",
        "note": "A bathing ceremony pours scented, blessed water over a statue of the infant Buddha."
      }
    ],
    image: '/festivals/buddha-purnima.jpg',
    dates2026: '1 May 2026',
    dates2027: '20 May 2027 (confirm locally)',
    dates2028: '8 May 2028',
    dateNote: 'Buddha Purnima (Vesak) is the full moon of Vaishakha. Dates shift across April–May each year; some countries observe Vesak on a slightly different full moon.',
    mythology: 'Buddha Purnima — Vesak — commemorates three central events of the Buddha’s life said to have occurred on the same Vaishakha full moon: his birth as Prince Siddhartha at Lumbini; his enlightenment under the Bodhi tree at Bodh Gaya, where after years of austerity he accepted a bowl of kheer from the village girl Sujata, meditated through the night and awoke as the Buddha; and his parinirvana (final passing) at Kushinagar. It celebrates the path of compassion, mindfulness and the Middle Way to liberation from suffering.',
    history: 'Vesak is the most sacred day in Buddhism, recognised by the United Nations. It is observed across the Theravada and Mahayana worlds — from the Himalayas to East and Southeast Asia — each with its own customs.',
    ritualSteps: [
      { when: 'Dawn', step: 'Visit the vihara/temple; offer flowers, incense and lamps before the image of the Buddha.' },
      { when: 'Practice', step: 'Meditate, listen to Dhamma teachings and recite the sutras; observe the precepts.' },
      { when: 'Dana (giving)', step: 'Perform acts of compassion — feed the needy, free captive animals, give to monks.' },
      { when: 'Bathing the Buddha', step: 'In many traditions, gently pour water over a Buddha image, symbolising purification of the mind.' },
    ],
    regional: [
      { region: 'Bodh Gaya (Bihar)', note: 'Pilgrims circumambulate the Mahabodhi Temple and the Bodhi tree with chanting and lamps.' },
      { region: 'Sarnath & Kushinagar (UP)', note: 'Special observances at the sites of the first sermon and the parinirvana.' },
      { region: 'Himalayas (Ladakh, Sikkim, Dharamshala)', note: 'Monasteries hold processions and the sacred Cham (masked) dance.' },
      { region: 'East & Southeast Asia', note: 'Lantern festivals, bathing-the-Buddha rituals and candlelit processions.' },
    ],
    attire: ['White is traditionally worn by devotees on Vesak', 'Simple, modest clothing for the vihara', 'Monks in their robes lead the observances'],
    name: 'Buddha Purnima',
    alsoKnown: 'Vesak; Buddha Jayanti',
    emoji: '☸️',
    accent: '#FBC02D',
    deity: 'Gautama Buddha',
    deityGroup: 'Buddhist',
    deityNote: 'Marks the birth, enlightenment and parinirvana of the Buddha — all believed to have occurred on the same full-moon day.',
    season: 'Summer',
    months: [4, 5],
    whenText: 'April–May (full moon of Vaishakha)',
    calendarBasis: 'Vaishakha Purnima',
    duration: '1 day',
    regionText: 'Bodh Gaya, Sarnath, Kushinagar, Lumbini; the Himalayan and East Asian Buddhist world',
    significance:
      'Buddha Purnima — Vesak — is the most sacred day in Buddhism, commemorating three central events said to have occurred on the same Vaishakha full moon: the birth of Prince Siddhartha at Lumbini, his enlightenment (becoming the Buddha) under the Bodhi tree at Bodh Gaya, and his parinirvana (final passing) at Kushinagar. It celebrates the Buddha’s path of compassion, mindfulness and the Middle Way to liberation from suffering, and is observed by Buddhists across the world with devotion and acts of kindness.',
    howToCelebrate: [
      'Visit the vihara/temple at dawn; offer flowers, incense and lamps before the Buddha.',
      'Meditate, listen to Dhamma teachings, and recite the sutras.',
      'Practise dana (giving) and acts of compassion — feeding the needy, freeing captive animals.',
      'Observe the precepts and reflect on the Buddha’s teachings; many take vegetarian food.',
    ],
    howCelebrated: [
      'Bodh Gaya: pilgrims circumambulate the Mahabodhi Temple and the Bodhi tree with chanting and lamps.',
      'Sarnath and Kushinagar hold special observances at the sites of the first sermon and the parinirvana.',
      'Monasteries across the Himalayas (Ladakh, Sikkim, Dharamshala) and East Asia hold processions and bathing-the-Buddha rituals.',
      'Lamps, prayer flags and the white-robed devout mark a gentle, reflective festival.',
    ],
    food: ['Kheer (recalling Sujata’s offering to the Buddha)', 'Simple vegetarian food', 'Milk-rice and fruit', 'Dana meals shared with the needy'],
    prasad: ['Flowers, lamps and incense offered to the Buddha', 'Kheer / milk-rice', 'Fruit offerings'],
    dance: [
      { name: 'Cham (masked monastic dance)', note: 'Himalayan monasteries perform the sacred Cham dance during Buddhist festivals.' },
      { name: 'Chanting & processions', note: 'Sutra recitation and candlelit circumambulation define the day.' },
    ],
    temples: [
      { name: 'Mahabodhi Temple, Bodh Gaya', q: 'Mahabodhi temple Bodh Gaya', place: 'Bihar — place of enlightenment' },
      { name: 'Dhamek Stupa, Sarnath', q: 'Sarnath temple', place: 'Varanasi — the first sermon' },
      { name: 'Parinirvana Temple, Kushinagar', q: 'Kushinagar temple', place: 'Uttar Pradesh' },
    ],
    greeting: 'Happy Buddha Purnima! / Vesak blessings.',
    tip: 'Bodh Gaya on Buddha Purnima — circumambulating the Mahabodhi Temple by lamplight among pilgrims from across Asia — is deeply moving and uniquely international.',
  },

  // ─────────────────────── SABARIMALA MAKARAVILAKKU ───────────────────────
  {
    slug: 'sabarimala-makaravilakku',
    foodByRegion: [
      {
        "region": "During the 41-day vratham (all regions)",
        "note": "Strictly vegetarian, freshly cooked food; meat, fish and addictive substances are avoided and rice is limited to once a day. Pulses, vegetables and fruit make up much of the diet."
      },
      {
        "region": "Irumudi provisions",
        "note": "The pilgrim's two-compartment bundle holds puja items such as ghee-filled coconuts, and food such as flattened rice (aval), puffed rice (malar), jaggery and bananas, according to one pilgrim guide."
      },
      {
        "region": "On the forest route (traditional)",
        "note": "Pilgrims once cooked their own meals on the way, carrying rice and utensils; puzhukku, a vegetable dish of tubers or jackfruit, is a traditional pilgrim dish of the season."
      },
      {
        "region": "Annadanam at Sannidhanam",
        "note": "Free meals are served under the Travancore Devaswom Board. In November 2025 the Board announced a change from pulao and sambar to a Kerala sadya, so the menu may have changed since."
      }
    ],
    attireByRegion: [
      {
        "region": "All pilgrims",
        "note": "Simple, single-coloured clothes, usually black, blue or saffron, worn through the vratham, with a tulsi or rudraksha bead chain worn from the start of the penance. Pilgrims walk barefoot."
      },
      {
        "region": "Kerala",
        "note": "Malayali pilgrims usually wear saffron, according to one pilgrim guide."
      },
      {
        "region": "Tamil Nadu",
        "note": "Tamil devotees usually prefer blue, and some wear green, per the same guide."
      },
      {
        "region": "Karnataka and Andhra Pradesh",
        "note": "Black is generally preferred by pilgrims from these states, per the same guide."
      }
    ],
    prasadByRegion: [
      {
        "region": "Sabarimala Sannidhanam (take-home)",
        "note": "Aravana payasam, a thick sweet payasam, and appam are the prasadam devotees take home; the Board's food-safety labs test both."
      },
      {
        "region": "Sabarimala daily naivedyam",
        "note": "Idichu pizhinja payasam (coconut milk and jaggery) at Usha Pooja, ellu payasam (sesame) at night, and panakam, appam and ada at Athazha Pooja."
      },
      {
        "region": "Pre-dawn abhishekam",
        "note": "Panchamritham of rock candy, jaggery, kadali banana, raisins, ghee, honey, cardamom and dried ginger is prepared for the 3 am abhishekam and sold to take home."
      }
    ],
    image: '/festivals/sabarimala-makaravilakku.jpg',
    dates2026: '14 January 2026 (Makaravilakku); season ~mid-Nov 2025 to mid-Jan 2026',
    dates2027: '15 January 2027 (Makaravilakku)',
    dates2028: '~15 January 2028 (Makaravilakku; confirm locally)',
    dateNote: 'Makaravilakku falls on Makara Sankranti (~14–15 January), the climax of the Mandala-Makaravilakku pilgrimage season that opens in mid-November. The temple also opens for monthly (Malayalam-month) poojas.',
    mythology: 'Lord Ayyappa (Dharma Sastha) was born of Shiva and Vishnu (in his enchanting Mohini form) — Hariharaputra, “son of Hari and Hara.” Raised as a prince of Pandalam, he vanquished the demoness Mahishi and, his earthly task done, merged into the deity at Sabarimala, instructing that pilgrims reach him only after a rigorous vow. On Makaravilakku, the sacred ornaments (Thiruvabharanam) are brought to adorn the deity, and devotees witness the Makara Jyothi — a celestial light on the distant horizon. The celibate, forest-dwelling Ayyappa is the presiding deity.',
    history: 'Sabarimala is among the largest annual pilgrimages on earth, famed for the equality of its pilgrims — all addressed as “Ayyappa” regardless of caste or status — and for the demanding 41-day vratham that precedes the climb.',
    ritualSteps: [
      { when: '41-day vratham', step: 'Observe celibacy, satvik food, no footwear, and wear the black/blue mundu with a tulsi or rudraksha mala.' },
      { when: 'Irumudi', step: 'Prepare and carry the irumudi kettu (the sacred two-pouch bundle, with ghee for abhishekam) on the head — only those who kept the vratham may.' },
      { when: 'The trek', step: 'Walk the forest path to the sannidhanam chanting “Swamiye Saranam Ayyappa”; at Erumeli, perform the Petta Thullal dance.' },
      { when: 'The 18 steps', step: 'Climb the Pathinettam Padi (18 holy steps) to the shrine; offer the neyyabhishekam (ghee) from the irumudi.' },
      { when: 'Makaravilakku', step: 'On Makara Sankranti, the Thiruvabharanam ornaments adorn the deity and the Makara Jyothi is sighted.' },
    ],
    regional: [
      { region: 'Sabarimala (Kerala)', note: 'The forest paths fill day and night with black-clad devotees; the barefoot climb is arduous and the Makaravilakku crowd immense.' },
      { region: 'Erumeli', note: 'The traditional trek start, where pilgrims perform the ecstatic Petta Thullal.' },
      { region: 'Tamil Nadu & Andhra', note: 'Huge numbers of Ayyappa devotees undertake the vratham and travel for the season.' },
    ],
    attire: ['Black or dark-blue mundu/dhoti throughout the 41-day vratham', 'A tulsi or rudraksha mala worn from the start of the vow', 'Barefoot for the pilgrimage', 'Simple, austere clothing reflecting renunciation'],
    name: 'Makaravilakku (Sabarimala)',
    alsoKnown: 'Makara Jyothi; the Sabarimala Ayyappa pilgrimage season',
    emoji: '🪔',
    accent: '#283593',
    deity: 'Lord Ayyappa (Dharma Sastha)',
    deityGroup: 'Vishnu & Avatars',
    deityNote: 'Ayyappa, born of Shiva and Mohini (Vishnu), is the presiding deity of Sabarimala; Makaravilakku marks the climax of the pilgrimage.',
    season: 'Winter',
    months: [1],
    whenText: 'Around 14–15 January (Makara Sankranti), closing a season that begins in mid-November',
    calendarBasis: 'Makara Sankranti; the Mandala-Makaravilakku season spans ~41+ days',
    duration: 'Season ~Nov–Jan; Makaravilakku is the final day',
    regionText: 'Sabarimala, Kerala — one of the largest annual pilgrimages on earth',
    significance:
      'Makaravilakku is the climactic festival of the Sabarimala pilgrimage, dedicated to Lord Ayyappa, the celibate warrior-deity born of Shiva and Vishnu (as Mohini). After a demanding 41-day vratham of austerity — celibacy, abstinence, black/blue attire and barefoot discipline — millions of devotees climb the forested Sabarimala hills to Ayyappa’s shrine, carrying the irumudi (the sacred two-pouch bundle). On Makaravilakku, the deity is adorned with the sacred ornaments (Thiruvabharanam) and devotees witness the Makara Jyothi, a celestial light on the horizon. It is a festival of extraordinary penance, equality and single-minded devotion.',
    howToCelebrate: [
      'Observe the 41-day vratham — celibacy, satvik food, no footwear, black/blue mundu and the tulsi/rudraksha mala.',
      'Carry the irumudi kettu (the sacred offering-bundle) on the head; only those who have kept the vratham may.',
      'Climb the 18 holy steps (Pathinettam Padi) to the sannidhanam after the forest trek.',
      'Chant “Swamiye Saranam Ayyappa” and offer ghee-abhishekam (neyyabhishekam) from the ghee carried in the irumudi.',
    ],
    howCelebrated: [
      'The forest paths fill day and night with black-clad devotees chanting the saranam; the climb is barefoot and arduous.',
      'On Makaravilakku day, the Thiruvabharanam ornaments are brought in procession and the deity is decorated; the Makara Jyothi is sighted.',
      'Petta Thullal (a devotional dance at Erumeli) marks part of the traditional route.',
      'The pilgrimage is famous for its discipline and the equality of all pilgrims, who address one another as “Ayyappa”.',
    ],
    food: ['Strict satvik vratham food during the 41 days', 'Aravana payasam & Appam (Sabarimala’s famous prasad)', 'Ghee (neyy) carried for abhishekam', 'Simple pilgrim fare on the trek'],
    prasad: ['Aravana payasam and Appam', 'Neyyabhishekam ghee', 'Vibhuti and tulsi'],
    dance: [
      { name: 'Petta Thullal (Erumeli)', note: 'Ecstatic devotional dance by pilgrims along the traditional Sabarimala route.' },
    ],
    temples: [
      { name: 'Sabarimala Ayyappa Temple', slug: 'sabarimala-ayyappa-temple', place: 'Pathanamthitta, Kerala' },
      { name: 'Erumeli Petta (route start)', q: 'Erumeli Ayyappa temple', place: 'Kerala — traditional trek start' },
      { name: 'Guruvayur Sri Krishna Temple', slug: 'guruvayur-krishna-temple', place: 'Kerala — combine on the way' },
    ],
    greeting: 'Swamiye Saranam Ayyappa!',
    tip: 'The Sabarimala trek requires the 41-day vratham and real physical preparation. The season runs mid-November to mid-January; Makaravilakku (~Jan 14) is the most crowded and powerful day.',
  },

  // ─────────────────────── GANGAUR ───────────────────────
  {
    slug: 'gangaur',
    foodByRegion: [
      {
        "region": "Rajasthan (general)",
        "note": "Ghevar is characteristic of Gangaur and is bought to eat and share with relatives. Gangauri gune (flour shaped like ornaments, sometimes sweetened) and malpua with rabri are also made, though none is obligatory for every community."
      },
      {
        "region": "Rajasthan (sinjara gifts)",
        "note": "The sinjara sent from a married woman's maternal home traditionally includes ghevar. Mohanthal, churma laddoo, ker-sangri and bajra roti with ghee feature among festive foods."
      },
      {
        "region": "Jodhpur",
        "note": "Mawa kachori is a local sweet dish named among Gangaur-season foods."
      },
      {
        "region": "Malwa and Nimar (Madhya Pradesh)",
        "note": "Dal-bafla (baked wheat balls with ghee, dal and chutneys, sometimes churma) is the local festive dish."
      }
    ],
    attireByRegion: [
      {
        "region": "Rajasthan",
        "note": "Women wear traditional clothing and jewellery for the daily worship, and mehndi on hands and feet is part of the festival. Unmarried girls carry lit earthen pots (ghudlia) on their heads."
      },
      {
        "region": "Rajasthan (traditional dress)",
        "note": "Women's dress is a ghagra, kanchli (blouse) and odhni, with bandhej and laheriya prints popular, and borla or rakhdi head ornaments and jadau jewellery."
      },
      {
        "region": "Jodhpur (Dhinga Gavar)",
        "note": "At night women, mostly from Pushkarna Brahmin families, patrol the streets in costumes of deities, saints, police officers and other figures, carrying sticks. The Gauri images are dressed in traditional Rajasthani costume and gold jewellery."
      }
    ],
    prasadByRegion: [
      {
        "region": "Rajasthan (household puja)",
        "note": "Water, flowers, rice, kumkum and roli are offered with fruit, sweets, mehndi and bangles, and kheer is served as prasad after the puja."
      },
      {
        "region": "Rajasthan (Gauri puja)",
        "note": "Gangauri gune are shaped from flour and shared among female relatives after worship."
      }
    ],
    image: '/festivals/gangaur.jpg',
    dates2026: '21 March 2026 (Gauri Tritiya); the 18 days begin the day after Holi',
    dates2027: '9 April 2027',
    dates2028: '~29 March 2028 (confirm locally)',
    dateNote: 'Gangaur climaxes on Chaitra Shukla Tritiya, the eighteenth day after Holi. Dates shift across March–April each year.',
    mythology: 'Gangaur honours Gauri — Parvati in her form as the ideal, devoted wife — and her union with Shiva (“Gan” for Shiva, “Gaur” for Gauri). The legend recalls Gauri visiting her parental home after her marriage, and being given an affectionate send-off back to Shiva with blessings of marital bliss — which is why married women worship her for their husbands’ long life, and unmarried girls for a good husband. Isar (Shiva) and Gauri are worshipped as the divine couple.',
    history: 'Gangaur is Rajasthan’s signature festival, with royal processions that date to the era of the Rajput courts; the Jaipur and Udaipur (Mewar) Gangaur celebrations are centuries old.',
    ritualSteps: [
      { when: 'From the day after Holi', step: 'Make and worship clay idols of Gauri and Isar daily through the eighteen days.' },
      { when: 'Daily', step: 'Women collect fresh green grass, apply mehndi, and sing traditional Gangaur songs; offer water, sindoor and sweets.' },
      { when: 'Gauri Tritiya (final day)', step: 'Carry the decorated idols in grand procession through the streets.' },
      { when: 'Immersion', step: 'Immerse the idols in a tank, lake or well, bidding Gauri farewell.' },
    ],
    regional: [
      { region: 'Jaipur', note: 'The royal Gangaur procession from the City Palace — palanquins, caparisoned elephants, camels and folk troupes — is world-famous.' },
      { region: 'Udaipur (Mewar)', note: 'The Mewar Gangaur boat procession on Lake Pichola (Gangaur Ghat) is spectacular.' },
      { region: 'Jodhpur, Bikaner & rural Rajasthan', note: 'Fairs, folk performances and women singing and dancing with the idols.' },
    ],
    attire: ['Rajasthani festive finery', 'Women: ghagra-choli with odhni, heavy traditional jewellery, mehndi', 'Men: bandhgala/angrakha with a colourful safa (turban)', 'Bright reds, pinks, yellows and greens'],
    name: 'Gangaur',
    alsoKnown: 'Gauri Tritiya; the festival of Gauri',
    emoji: '👰',
    accent: '#AD1457',
    deity: 'Goddess Gauri (Parvati) & Lord Shiva',
    deityGroup: 'Devi / Shakti',
    deityNote: 'Celebrates Gauri — Parvati as the ideal wife — and her union with Shiva; “Gan” (Shiva) + “Gaur” (Gauri). A festival of marital love and devotion.',
    season: 'Spring',
    months: [3, 4],
    whenText: 'March–April (begins the day after Holi, climaxing on Chaitra Shukla Tritiya)',
    calendarBasis: 'Chaitra — an 18-day observance from the day after Holi to Gauri Tritiya',
    duration: '16–18 days',
    regionText: 'Rajasthan above all (Udaipur, Jaipur, Jodhpur, Bikaner), and parts of Gujarat & MP',
    significance:
      'Gangaur is one of Rajasthan’s most important and colourful festivals, dedicated to Goddess Gauri — Parvati in her form as the devoted consort of Shiva. It celebrates marital love, fidelity and the bond of husband and wife: married women worship Gauri for the long life and wellbeing of their husbands, while unmarried girls pray for a good husband. Spanning the eighteen days after Holi, it is also a spring and harvest festival, welcoming the new season with processions, song and the vivid artistry of the desert.',
    howToCelebrate: [
      'Make clay idols of Gauri (Gangaur) and Isar (Shiva) and worship them daily through the eighteen days.',
      'Women collect fresh green grass, apply mehndi, and sing traditional Gangaur songs.',
      'Offer the Goddess water, flowers, sindoor and sweets; married women seek saubhagya (marital good fortune).',
      'On the final day, carry the idols in grand procession and immerse them in a tank or well.',
    ],
    howCelebrated: [
      'Jaipur: the royal Gangaur procession from the City Palace — palanquins, caparisoned elephants, camels and folk performers — is world-famous.',
      'Udaipur: the Mewar Gangaur boat procession on Lake Pichola (Gangaur Ghat) is spectacular.',
      'Women dress in their finest and sing and dance through the streets carrying the decorated idols.',
      'Fairs (melas) and folk performances fill towns across Rajasthan.',
    ],
    food: ['Ghewar (the festival’s signature disc-sweet)', 'Dal-baati & churma', 'Sweets exchanged between families', 'Seasonal Rajasthani delicacies'],
    prasad: ['Sindoor, bangles and sweets offered to Gauri', 'Fresh grass and spring flowers', 'Ghewar as prasad'],
    dance: [
      { name: 'Ghoomar', note: 'Rajasthan’s graceful spinning folk dance by women, central to Gangaur festivities.' },
      { name: 'Gangaur folk songs & processions', note: 'Traditional songs accompany the women carrying the idols.' },
    ],
    temples: [
      { name: 'Gangaur Ghat & Jagdish Temple', q: 'Udaipur Jagdish temple', place: 'Udaipur — Mewar Gangaur boat procession' },
      { name: 'City Palace Gauri procession', q: 'Jaipur temple', place: 'Jaipur — the royal Gangaur' },
      { name: 'Rajasthan Gauri/Parvati temples', q: 'Parvati temple', place: 'Across Rajasthan' },
    ],
    greeting: 'Happy Gangaur!',
    tip: 'Jaipur and Udaipur stage the grandest Gangaur. Udaipur’s lakeside boat procession on Lake Pichola is the most beautiful setting for it.',
  },

  // ─────────────────────── NARASIMHA JAYANTI ───────────────────────
  {
    slug: 'narasimha-jayanti',
    foodByRegion: [
      {
        "region": "Fasting households",
        "note": "Many keep a strict nirjala (waterless) fast until the evening puja. Children, the elderly, the unwell and pregnant women are advised a fruit-based phalahara fast instead."
      },
      {
        "region": "Andhra Pradesh (Mangalagiri)",
        "note": "At the Panakala Narasimha Swamy temple devotees pour panakam (jaggery water) into the deity's open mouth, and about half of it flows back out regardless of the amount."
      },
      {
        "region": "South Indian homes",
        "note": "Offerings to Narasimha at the evening puja include panakam, kosambari (soaked moong dal salad) and coconut-jaggery sweets."
      }
    ],
    attireByRegion: [
      {
        "region": "Yadadri (Telangana)",
        "note": "For sevas, Nitya Kalyanam and homams women wear a saree or churidar with a chunni, and men a dhoti or white lungi with an upper cloth. General queue darshan is exempt from the dress code."
      },
      {
        "region": "Hill shrines (Sholinghur and others)",
        "note": "Modest clothing and sturdy footwear are advised for the climb. Sholinghur's Yoga Narasimha shrine is reached by about 1,305 steps."
      }
    ],
    prasadByRegion: [
      {
        "region": "Mangalagiri (Andhra Pradesh)",
        "note": "Panakam is poured into the deity's opening, and devotees take home the half that flows back out as prasad."
      },
      {
        "region": "Simhachalam (Visakhapatnam)",
        "note": "The Varaha Lakshmi Narasimha deity is covered in sandalwood paste all year. The paste is removed only once, on Akshaya Tritiya, for Nija Rupa darshan."
      }
    ],
    image: '/festivals/narasimha-jayanti.jpg',
    dates2026: '30 April 2026',
    dates2027: '18 May 2027',
    dates2028: '~6 May 2028 (confirm locally)',
    dateNote: 'Narasimha Jayanti is the Chaturdashi of the bright fortnight of Vaishakha; worship is at dusk (sandhya), the hour of the Lord’s appearance. Dates shift across April–May.',
    mythology: 'The demon-king Hiranyakashipu won a boon that he could not be killed by man or beast, indoors or outdoors, by day or night, on earth or in sky, by any weapon. Made invincible, he demanded to be worshipped as god — but his own son Prahlad remained devoted to Vishnu. When the enraged father challenged whether Vishnu was in a pillar, Lord Narasimha — half-man, half-lion — burst from it at dusk (neither day nor night), on the threshold (neither in nor out), placed the demon on his lap (neither earth nor sky) and tore him apart with his claws (no weapon) — honouring the boon to the letter while destroying evil and saving his devotee.',
    history: 'Narasimha is one of the most widely worshipped avatars in the South, with the nine-form Nava Narasimha kshetra at Ahobilam as its principal centre, and great temples at Simhachalam and Yadadri.',
    ritualSteps: [
      { when: 'Day', step: 'Observe a fast and prepare for the dusk worship.' },
      { when: 'Dusk (sandhya)', step: 'Worship Narasimha at the hour of his appearance; perform abhishekam with cooling substances — sandal paste, panakam, buttermilk — to soothe his fierce heat.' },
      { when: 'Recitation', step: 'Recite the Narasimha stotras, the Prahlad story and the Narasimha Kavacham.' },
      { when: 'After sunset', step: 'Break the fast with cooling panakam and kosambari.' },
    ],
    regional: [
      { region: 'Ahobilam (Andhra)', note: 'The Nava Narasimha kshetra — nine shrines across forested hills; the primary Narasimha pilgrimage.' },
      { region: 'Simhachalam (Visakhapatnam)', note: 'Abhishek and special darshan of the sandal-covered deity.' },
      { region: 'Yadadri / Yadagirigutta (Telangana)', note: 'Grand festivities at the renowned Lakshmi Narasimha temple.' },
    ],
    attire: ['Traditional wear for the evening temple worship', 'Women: silk or cotton sarees', 'Men: dhoti with angavastram (as many temples require)', 'Cooling light fabrics for the summer dusk'],
    name: 'Narasimha Jayanti',
    alsoKnown: 'Narasimha Chaturdashi; Nrisimha Jayanti',
    emoji: '🦁',
    accent: '#C62828',
    deity: 'Lord Narasimha (fourth avatar of Vishnu)',
    deityGroup: 'Vishnu & Avatars',
    deityNote: 'The man-lion avatar who appeared at dusk to slay the demon Hiranyakashipu and save his devotee Prahlad.',
    season: 'Summer',
    months: [4, 5],
    whenText: 'April–May (fourteenth day of the bright fortnight of Vaishakha, at dusk)',
    calendarBasis: 'Chaturdashi of Shukla paksha, Vaishakha — worship at sandhya (dusk)',
    duration: '1 day',
    regionText: 'Andhra Pradesh, Telangana (Ahobilam, Simhachalam, Yadadri) and Vaishnava temples',
    significance:
      'Narasimha Jayanti marks the appearance of Lord Narasimha, the fierce man-lion fourth avatar of Vishnu. The demon-king Hiranyakashipu had won a boon that he could not be killed by man or beast, indoors or outdoors, by day or night, on earth or in sky — and then tormented his own Vishnu-devoted son Prahlad. To honour the boon yet protect his devotee, Vishnu burst from a pillar at dusk (neither day nor night), on a threshold (neither in nor out), as Narasimha (neither man nor beast), and tore the demon apart on his lap (neither earth nor sky). The festival celebrates the Lord’s promise to protect devotion against all odds, and his fierce yet compassionate grace.',
    howToCelebrate: [
      'Fast through the day and worship Narasimha at dusk (the hour of his appearance).',
      'Perform abhishekam with cooling substances — sandal paste, panakam, buttermilk — to soothe the Lord’s fierce heat.',
      'Recite the Narasimha stotras, the Prahlad story and the Narasimha Kavacham.',
      'Break the fast after the sunset worship with cooling panakam and kosambari.',
    ],
    howCelebrated: [
      'Ahobilam (Andhra): the nine-form Nava Narasimha kshetra celebrates grandly — the primary Narasimha pilgrimage.',
      'Simhachalam (Visakhapatnam): abhishek and special darshan of the sandal-covered deity.',
      'Yadadri / Yadagirigutta (Telangana): major festivities at the renowned Lakshmi Narasimha temple.',
      'Vaishnava temples offer cooling foods and sandal-paste to pacify the deity’s intensity.',
    ],
    food: ['Panakam (jaggery–ginger–cardamom cooler)', 'Kosambari (soaked lentil salad)', 'Neer mor (spiced buttermilk)', 'Cooling fruits and sandal-scented offerings'],
    prasad: ['Panakam and kosambari', 'Sandal paste (chandanam)', 'Tulsi and cooling naivedya'],
    dance: [
      { name: 'Temple processions & bhajan', note: 'Utsava-deity processions and Narasimha bhajans mark the dusk worship.' },
    ],
    temples: [
      { name: 'Yadadri Lakshmi Narasimha', slug: 'yadagirigutta-temple', place: 'Yadagirigutta, Telangana' },
      { name: 'Ahobilam Nava Narasimha', q: 'Ahobilam temple', place: 'Andhra Pradesh — the nine Narasimha shrines' },
      { name: 'Simhachalam', q: 'Simhachalam temple', place: 'Visakhapatnam, Andhra Pradesh' },
    ],
    greeting: 'Jai Narasimha! Om Namo Bhagavate Narasimhaya!',
    tip: 'Worship peaks at dusk, not midday — plan your temple visit for the evening. Ahobilam, set in forested hills, is the most atmospheric Narasimha kshetra.',
  },

  // ─────────────────────── ASHADHI EKADASHI / PANDHARPUR WARI ───────────────────────
  {
    slug: 'ashadhi-ekadashi-pandharpur-wari',
    foodByRegion: [
      {
        "region": "On the wari route",
        "note": "Many pilgrims depend on villagers and benefactors for meals and other needs along the walk."
      },
      {
        "region": "Warkari diet",
        "note": "Warkaris are described as strict vegetarians who avoid alcohol and tobacco."
      },
      {
        "region": "Pandharpur",
        "note": "One visitor reported a free kheer langar run by a local swami near the temple."
      }
    ],
    attireByRegion: [
      {
        "region": "Warkari men",
        "note": "A white kurta and pyjama or shirt with a white Gandhi cap; some wear colourful turbans."
      },
      {
        "region": "All Warkaris",
        "note": "A mala of tulsi beads is worn around the neck."
      },
      {
        "region": "Women pilgrims",
        "note": "Some women carry tulsi plants (or pots of water) on their heads and the tulsi is offered at the temple."
      }
    ],
    prasadByRegion: [
      {
        "region": "Pandharpur",
        "note": "Some women carry tulsi plants on their heads to offer at the Vitthal temple."
      }
    ],
    image: '/festivals/ashadhi-ekadashi-pandharpur-wari.jpg',
    dates2026: '25 July 2026 (Ashadhi/Devshayani Ekadashi); the Wari walk fills the 3 weeks before',
    dates2027: '14 July 2027',
    dates2028: '2 July 2028',
    dateNote: 'Ashadhi Ekadashi is the Shukla Ekadashi of Ashadha; it also begins Chaturmas (Vishnu’s four-month cosmic sleep). The Wari pilgrimage culminates on this day. Dates shift across June–July.',
    mythology: 'The deity is Vitthal (Vithoba) of Pandharpur, a form of Krishna/Vishnu who stands on a brick with hands on his hips. The story tells of Pundalik, a devotee so absorbed in serving his aged parents that when Vitthal arrived, he tossed a brick for the Lord to wait upon — and the Lord, delighted by such devotion to one’s parents, has stood on that brick ever since. Ashadhi Ekadashi is also Devshayani Ekadashi, the day Vishnu lies down to sleep for the four monsoon months (Chaturmas).',
    history: 'The Warkari movement, shaped by saint-poets like Dnyaneshwar, Namdev, Tukaram and Eknath over 800 years, is one of India’s great devotional traditions. The Wari — the foot-pilgrimage carrying the saints’ paduka (sandals) in palkhis to Pandharpur — is among the oldest continuous pilgrimages in the world.',
    ritualSteps: [
      { when: 'Three weeks before', step: 'Join or receive the palkhis — the Dnyaneshwar palkhi from Alandi and the Tukaram palkhi from Dehu — and walk the Wari singing abhangas.' },
      { when: 'On the walk', step: 'Take part in the ringan (horses running through circles of warkaris) and dindi processions; villages host and feed the pilgrims.' },
      { when: 'Ekadashi', step: 'Observe the Ekadashi fast (no grains); take a holy dip in the Chandrabhaga river at Pandharpur.' },
      { when: 'Darshan', step: 'Take darshan of Vitthal and Rukmini; begin Chaturmas vows of austerity and study.' },
    ],
    regional: [
      { region: 'Pandharpur (Maharashtra)', note: 'The destination — the town overflows on Ekadashi; the Chandrabhaga banks fill with warkaris.' },
      { region: 'Alandi', note: 'Start of the Dnyaneshwar Maharaj palkhi — the saint’s samadhi town.' },
      { region: 'Dehu', note: 'Start of the Sant Tukaram palkhi.' },
      { region: 'Along the route', note: 'A centuries-old culture of seva — entire villages feed and shelter the lakhs of walking warkaris.' },
    ],
    attire: ['Warkari white — men in white dhoti-kurta and the white Gandhi topi', 'A tulsi-bead mala worn around the neck', 'Women: nauvari (nine-yard) sarees', 'Saffron Bhagwa flags carried throughout'],
    name: 'Ashadhi Ekadashi & the Pandharpur Wari',
    alsoKnown: 'Devshayani Ekadashi; Shayani Ekadashi; the Warkari Wari',
    emoji: '🚩',
    accent: '#6A1B9A',
    deity: 'Lord Vitthal (Vithoba) — a form of Krishna/Vishnu',
    deityGroup: 'Vishnu & Avatars',
    deityNote: 'Vitthal of Pandharpur, standing on a brick, is the beloved deity of the Warkari tradition; Ashadhi Ekadashi is the climax of the pilgrimage and the start of Vishnu’s four-month cosmic sleep (Chaturmas).',
    season: 'Monsoon',
    months: [6, 7],
    whenText: 'June–July (Ekadashi of the bright fortnight of Ashadha)',
    calendarBasis: 'Shukla Ekadashi of Ashadha; begins the four-month Chaturmas',
    duration: 'The Wari walk spans ~3 weeks, ending on Ekadashi',
    regionText: 'Maharashtra — Pandharpur, and the palkhi routes from Alandi & Dehu',
    significance:
      'Ashadhi Ekadashi is the great day of the Warkari tradition of Maharashtra, centred on Lord Vitthal (Vithoba) of Pandharpur. In the weeks before, hundreds of thousands of warkaris walk hundreds of kilometres on foot — the Wari — carrying the palkhis (palanquins with the sandals, paduka) of the saint-poets Dnyaneshwar from Alandi and Tukaram from Dehu, singing abhangas and bhajans the whole way to Pandharpur. It is one of the oldest continuous pilgrimages in the world, a river of devotion that dissolves caste and status in the shared love of Vitthal. The day also begins Chaturmas, the four holy months of Vishnu’s cosmic sleep.',
    howToCelebrate: [
      'Observe the Ekadashi fast (no grains) and keep vigil with Vitthal-bhajan.',
      'Walk the Wari — or receive the palkhis — chanting “Vitthal Vitthal” and the abhangas of the saints.',
      'Take darshan of Vitthal and Rukmini at Pandharpur; touch the feet of the deity if permitted.',
      'Begin Chaturmas vows of austerity, study and devotion.',
    ],
    howCelebrated: [
      'The Dnyaneshwar palkhi (Alandi) and Tukaram palkhi (Dehu) lead lakhs of warkaris on the three-week walk to Pandharpur.',
      'Warkaris in white, with tulsi garlands and saffron flags, sing abhangas and perform the ringan and dindi along the way.',
      'Pandharpur overflows on Ekadashi; the Chandrabhaga river bank fills with pilgrims taking a holy dip.',
      'Villages along the route host and feed the warkaris — a centuries-old culture of seva.',
    ],
    food: ['Ekadashi vrat food — sabudana khichdi/vada, rajgira, fruit', 'Simple warkari fare shared on the walk', 'Sheera / sweet offerings', 'Fast broken on Dwadashi'],
    prasad: ['Tulsi and Vitthal naivedya', 'Pandharpur temple prasad', 'Chandrabhaga holy water'],
    dance: [
      { name: 'Ringan', note: 'Horses run through concentric circles of warkaris in a joyous ritual on the Wari route.' },
      { name: 'Dindi & Fugadi', note: 'Processional singing-dancing groups (dindi) and the women’s fugadi folk dance accompany the march.' },
    ],
    temples: [
      { name: 'Vitthal Rukmini Temple', q: 'Pandharpur Vitthal', place: 'Pandharpur, Maharashtra — the destination' },
      { name: 'Alandi (Dnyaneshwar Samadhi)', slug: 'alandi-dnyaneshwar-temple', place: 'Alandi — start of the Dnyaneshwar palkhi' },
      { name: 'Dehu (Tukaram)', q: 'Dehu Tukaram temple', place: 'Dehu — start of the Tukaram palkhi' },
    ],
    greeting: 'Vitthal Vitthal! Jai Hari Vitthal!',
    tip: 'To witness the Wari, catch a palkhi along the Alandi/Dehu→Pandharpur route in the three weeks before Ekadashi — the walking sea of warkaris is extraordinary. Pandharpur itself is overwhelming on the day.',
  },

  // ─────────────────────── KANWAR YATRA ───────────────────────
  {
    slug: 'kanwar-yatra',
    foodByRegion: [
      {
        "region": "Meerut–Delhi camps",
        "note": "Roadside camps run by organisations serve vegetarian meals cooked without onion and garlic, from poha, jalebi and chhole-puri to pulao, kheer, halwa and lassi, with kesar doodh in clay kulhads after the journey. Many camps now also serve modern snacks such as pasta and momos."
      },
      {
        "region": "Fasting kanwariyas (camps in Uttar Pradesh and Delhi)",
        "note": "Falahari meals of kuttu (buckwheat) and singhara (water chestnut) flour, potato curry and seasonal fruit; most devotees also fast on the Mondays of Shravan."
      },
      {
        "region": "Sultanganj to Deoghar (Bihar–Jharkhand)",
        "note": "Pilgrims keep to a vegetarian diet and brahmacharya; many avoid rice and salt, and some live only on fruit or fruit juice."
      }
    ],
    attireByRegion: [
      {
        "region": "Haridwar and the Delhi–Uttar Pradesh highways",
        "note": "Saffron clothes, worn barefoot on the walk, with the decorated kanwar carried on the shoulder."
      },
      {
        "region": "Sultanganj to Deoghar (regular kanwariyas)",
        "note": "Saffron clothes."
      },
      {
        "region": "Sultanganj to Deoghar (Dak Bam)",
        "note": "Those who run the route within about 24 hours wear white, with name and contact details written on the back, and carry a whistle, torch, stick and ghungroo belt."
      }
    ],
    prasadByRegion: [
      {
        "region": "Deoghar (Baidyanath Dham)",
        "note": "Pilgrims bring back Deoghar peda, chuda and elaichi-dana as prasad."
      },
      {
        "region": "Sultanganj and Baidyanath Dham",
        "note": "Ganga water is collected at Ajgaibinath Dham, Sultanganj and carried about 105 km (often rounded to 100 km) barefoot, without the containers touching the ground, to be offered to Shiva at Baidyanath; pilgrims may bathe in the Shivganga pond near the temple first."
      }
    ],
    image: '/festivals/kanwar-yatra.jpg',
    dates2026: 'Through Shravan — ~10 July to 9 August 2026 (peaks on Shravan Shivaratri, ~11 Aug)',
    dates2027: 'Through Shravan — late July to late August 2027',
    dates2028: 'Through Shravan — early July to early August 2028',
    dateNote: 'The Kanwar Yatra runs through the lunar month of Shravan; it peaks on the Mondays of Shravan and on Shravan Shivaratri (the Chaturdashi), when the Ganga water is poured on the linga. Dates shift across July–August.',
    mythology: 'The yatra recalls the churning of the ocean (Samudra Manthan): when the deadly halahala poison emerged and threatened all creation, Lord Shiva drank it, and the gods poured Ganga water over him to cool its burning. Tradition also credits Ravana, and later Parashurama, as among the first kanwariyas who carried Ganga water to bathe the Shiva-linga. The cooling Ganga water offered to the linga in Shravan is an act of gratitude for that sacrifice.',
    history: 'Once a smaller observance, the Kanwar Yatra has grown into one of the largest annual foot-pilgrimages on earth, with tens of millions of saffron-clad kanwariyas walking the routes of North India each Shravan.',
    ritualSteps: [
      { when: 'Collect', step: 'Gather holy Ganga water in the kanwar pots from a sacred source — Haridwar, Gaumukh or Sultanganj.' },
      { when: 'The walk', step: 'Walk barefoot, keeping the kanwar off the ground at all times; maintain celibacy, purity and satvik food.' },
      { when: 'Chant', step: 'Move to the cry of “Bol Bam” and “Har Har Mahadev”; rest at the roadside shivirs (camps) that feed and shelter the pilgrims.' },
      { when: 'Jalabhishek', step: 'Pour the carried Ganga water over the Shiva-linga — ideally on a Shravan Monday or Shravan Shivaratri.' },
    ],
    regional: [
      { region: 'Sultanganj → Deoghar', note: 'The famed ~100 km Dak Bam barefoot route to Baidyanath Dham, one of the Jyotirlingas.' },
      { region: 'Haridwar & Gaumukh', note: 'Major Ganga water-collection points; highways turn saffron with walking kanwariyas.' },
      { region: 'Kashi Vishwanath (Varanasi)', note: 'Huge Shravan crowds for jalabhishek at the Jyotirlinga.' },
      { region: 'Neelkanth Mahadev (Uttarakhand)', note: 'A major Shravan destination near Rishikesh.' },
    ],
    attire: ['Saffron (kesariya) clothing is the mark of the kanwariya', 'Barefoot throughout the walk', 'Simple, pure Shravan attire', 'A rudraksha mala and tilak of vibhuti'],
    name: 'Kanwar Yatra',
    alsoKnown: 'Kanvar Yatra; Bol Bam; the Shravan pilgrimage',
    emoji: '🧡',
    accent: '#2E7D32',
    deity: 'Lord Shiva',
    deityGroup: 'Shiva',
    deityNote: 'During the holy month of Shravan, devotees (kanwariyas) carry Ganga water on foot to bathe the Shiva-linga; linked to the samudra-manthan, when Shiva drank the poison and was cooled with Ganga water.',
    season: 'Monsoon',
    months: [7, 8],
    whenText: 'July–August (through the month of Shravan)',
    calendarBasis: 'Shravan maas; peaks on the Mondays and on Shivaratri of Shravan',
    duration: 'Through Shravan (weeks)',
    regionText: 'North India — Haridwar, Gaumukh, Sultanganj→Deoghar, and Jyotirlinga routes',
    significance:
      'The Kanwar Yatra is a vast annual Shiva pilgrimage during the sacred month of Shravan. Devotees called kanwariyas, dressed in saffron, walk barefoot for tens or hundreds of kilometres carrying kanwars — decorated slings holding pots of holy water collected from the Ganga (at Haridwar, Gaumukh or Sultanganj) — to pour over the Shiva-linga at their home or a famous temple. It recalls the churning of the ocean, when Shiva swallowed the deadly halahala poison to save creation; the cooling Ganga water offered to the linga is an act of gratitude and devotion. It is among the largest and most intense foot-pilgrimages on earth.',
    howToCelebrate: [
      'Collect holy Ganga water in the kanwar pots from a sacred source (Haridwar, Gaumukh, Sultanganj).',
      'Walk barefoot and keep the kanwar off the ground at all times; maintain purity, celibacy and satvik food.',
      'Chant “Bol Bam” and “Har Har Mahadev” through the journey.',
      'Offer the carried Ganga water (jalabhishek) over the Shiva-linga, ideally on a Shravan Monday or Shravan Shivaratri.',
    ],
    howCelebrated: [
      'Highways in the North turn saffron with millions of kanwariyas walking day and night in Shravan.',
      'Sultanganj → Baidyanath Dham (Deoghar): the famed ~100 km barefoot Dak Bam route to one of the Jyotirlingas.',
      'Haridwar and Gaumukh are major water-collection points; Kashi Vishwanath and Neelkanth Mahadev see huge crowds.',
      'Camps (shivirs) along the routes offer the kanwariyas food, rest and medical aid.',
    ],
    food: ['Strictly satvik Shravan food — no onion, garlic or non-veg', 'Fruit, milk and sabudana', 'Langar / bhandara at roadside camps', 'Fasting on Shravan Mondays'],
    prasad: ['Ganga water (jalabhishek) and bilva leaves', 'Bhang and dhatura (traditional Shiva offerings)', 'Prasad from the Jyotirlinga temples'],
    dance: [
      { name: 'Bol Bam chants & DJ troupes', note: 'Groups move to devotional “Bol Bam” songs; the atmosphere is part austerity, part celebration.' },
    ],
    temples: [
      { name: 'Kashi Vishwanath (Jyotirlinga)', slug: 'kashi-vishwanath-temple', place: 'Varanasi — Shravan jalabhishek' },
      { name: 'Baidyanath Dham, Deoghar (Jyotirlinga)', q: 'Baidyanath Dham Deoghar', place: 'Jharkhand — the Dak Bam route' },
      { name: 'Haridwar Har Ki Pauri', slug: 'haridwar-har-ki-pauri', place: 'Haridwar — Ganga water source' },
      { name: 'Neelkanth Mahadev', q: 'Neelkanth Mahadev Rishikesh', place: 'near Rishikesh, Uttarakhand' },
    ],
    greeting: 'Bol Bam! Har Har Mahadev!',
    tip: 'Shravan Mondays and Shravan Shivaratri are the most charged (and most crowded) days for jalabhishek. If you drive in the North during Shravan, expect kanwar routes and plan around them.',
  },

  // ─────────────────────── KARTHIGAI DEEPAM ───────────────────────
  {
    slug: 'karthigai-deepam',
    foodByRegion: [
      {
        "region": "Tamil Nadu (home neivedyam)",
        "note": "Pori urundai (with aval and nel pori variations), adhirasam, vella seedai, nei appam, thattai and kadalai urundai (groundnut-jaggery balls) are the festival sweets and snacks."
      },
      {
        "region": "Tamil Nadu (edible lamps)",
        "note": "Maavilakku, small lamps of rice flour and jaggery filled with ghee and a wick, are lit before the deities; some families also make rice-flour or kozhukattai lamps."
      },
      {
        "region": "Tamil Nadu (savouries)",
        "note": "Milagu adai, also called Thirukarthigai adai (a pepper-spiced adai), vadai, kozhukattai and pongal are made alongside the sweets."
      }
    ],
    attireByRegion: [
      {
        "region": "Tamil Nadu (homes)",
        "note": "Women commonly wear colourful silk saris while drawing kolams at the house entrance."
      }
    ],
    prasadByRegion: [
      {
        "region": "Tamil Nadu (home puja)",
        "note": "Pori, adhirasam, vella seedai, vetrilai-pakku (betel leaf and areca nut) and fruit are offered; pori is placed in the lamp."
      },
      {
        "region": "Tiruvannamalai",
        "note": "The Maha Deepam is lit in a cauldron of ghee and camphor atop Arunachala, and devotees chant 'Annamalaiyarukku Arohara'; in 2022 the HR&CE minister opened a sales centre for prasad and religious texts."
      },
      {
        "region": "Day after Deepam (Tamil homes)",
        "note": "Simple offerings of fruit, dry grapes or kalkandu (rock-sugar candy) are made on the next evening when lamps are lit again."
      }
    ],
    image: '/festivals/karthigai-deepam.jpg',
    dates2026: '23 November 2026',
    dates2027: '12 December 2027 (confirm locally)',
    dateNote: 'Karthigai Deepam falls when the Krittika nakshatra prevails on the full moon of the Tamil month of Karthigai. Dates shift across November–December each year.',
    mythology: 'Karthigai Deepam celebrates Lord Shiva manifesting as the Lingodbhava — an infinite column of fire whose top and base neither Brahma nor Vishnu could find, humbling their rivalry over who was supreme. At Tiruvannamalai, this is re-enacted when a colossal beacon, the Maha Deepam, is lit in a giant cauldron atop the sacred Arunachala hill — a flame understood as Shiva himself as a pillar of light, visible for miles. The day is also sacred to Murugan, who was born from Shiva’s six sparks nurtured by the six Krittika stars.',
    history: 'Karthigai Deepam is one of the oldest festivals of the Tamil land, referenced in Sangam-era literature — a festival of light in the region older even than Diwali. Tiruvannamalai is its supreme centre.',
    ritualSteps: [
      { when: 'Evening', step: 'Light rows of agal vilakku (clay lamps) at home and temple on the Krittika evening.' },
      { when: 'Maha Deepam (dusk)', step: 'At Tiruvannamalai, witness the lighting of the great beacon atop Arunachala hill.' },
      { when: 'Girivalam', step: 'Perform the barefoot circumambulation of the 14 km Arunachala hill — devotion in motion.' },
      { when: 'Offering', step: 'Offer pori (puffed rice), appam and nei appam; worship Shiva and Murugan.' },
    ],
    regional: [
      { region: 'Tiruvannamalai', note: 'Millions gather for the Maha Deepam atop Arunachala and the Girivalam around it — one of South India’s greatest spiritual events.' },
      { region: 'Across Tamil Nadu', note: 'Homes and temples glow with rows of oil lamps; kolam at every threshold.' },
      { region: 'Thanjavur & Shiva temples', note: 'Brihadeeswarar and Shiva temples statewide hold special deepa-aradhana.' },
      { region: 'Murugan temples', note: 'Celebrate the day honouring Murugan’s birth from the Krittika stars.' },
    ],
    attire: ['Traditional Tamil wear', 'Women: silk or cotton sarees', 'Men: veshti (dhoti) with angavastram', 'Comfortable footwear-free clothing for the long Girivalam walk'],
    name: 'Karthigai Deepam',
    alsoKnown: 'Thirukarthigai; Karthika Deepam; the Festival of Lights of the South',
    emoji: '🔥',
    accent: '#E65100',
    deity: 'Lord Shiva (as the infinite column of light) & Lord Murugan',
    deityGroup: 'Shiva',
    deityNote: 'Celebrates Shiva appearing as an endless column of fire (Lingodbhava) that neither Brahma nor Vishnu could fathom; also sacred to Murugan, born of Shiva’s six sparks (the Krittika stars).',
    season: 'Winter',
    months: [11, 12],
    whenText: 'November–December (Krittika nakshatra, full-moon, in the Tamil month of Karthigai)',
    calendarBasis: 'Krittika nakshatra on the full moon of Karthigai',
    duration: '1 main day (a 10-day festival at Tiruvannamalai)',
    regionText: 'Tamil Nadu — supremely at Tiruvannamalai (Arunachaleswarar)',
    significance:
      'Karthigai Deepam is one of the oldest festivals of the Tamil land — a festival of light even older in the region than Diwali. It commemorates Lord Shiva manifesting as an infinite, fathomless column of fire (the Lingodbhava) to humble the egos of Brahma and Vishnu, who could find neither its top nor its base. At Tiruvannamalai, this is re-enacted when a colossal beacon — the Maha Deepam — is lit in a giant cauldron atop the sacred Arunachala hill, a flame visible for miles, understood as Shiva himself as a pillar of light. It is a day to kindle lamps against inner darkness and to circumambulate the holy hill.',
    howToCelebrate: [
      'Light rows of lamps (agal vilakku) at home and temple, in the evening of Krittika.',
      'At Tiruvannamalai, witness the lighting of the Maha Deepam beacon atop Arunachala at dusk.',
      'Perform Girivalam — the barefoot circumambulation of the 14 km Arunachala hill.',
      'Offer pori (puffed rice) and appam; worship Shiva and Murugan.',
    ],
    howCelebrated: [
      'Tiruvannamalai: millions gather for the Maha Deepam and the Girivalam around Arunachala — one of South India’s greatest spiritual events.',
      'Homes and temples across Tamil Nadu glow with rows of oil lamps; kolam decorates thresholds.',
      'Brihadeeswarar (Thanjavur) and Shiva temples statewide hold special deepa-aradhana.',
      'Murugan temples also celebrate, honouring his birth from the Krittika stars.',
    ],
    food: ['Pori urundai (puffed-rice & jaggery balls)', 'Appam & adai', 'Nei appam (ghee sweet)', 'Vada and sweets offered with the lamps'],
    prasad: ['Pori (puffed rice) and nei appam', 'Vibhuti (sacred ash) and lamps', 'Offerings to Shiva and Murugan'],
    dance: [
      { name: 'Girivalam (circumambulation)', note: 'The barefoot 14 km walk around Arunachala hill — devotion in motion rather than dance.' },
      { name: 'Bharatanatyam & Oduvar hymns', note: 'Classical dance and Tevaram hymn-singing in the Shiva temples.' },
    ],
    temples: [
      { name: 'Arunachaleswarar Temple', slug: 'arunachaleswarar-temple', place: 'Tiruvannamalai — the Maha Deepam & Girivalam' },
      { name: 'Brihadeeswarar Temple', q: 'Thanjavur Brihadeeswarar', place: 'Thanjavur, Tamil Nadu' },
      { name: 'Palani Murugan Temple', slug: 'palani-murugan-temple', place: 'Palani, Tamil Nadu' },
    ],
    greeting: 'Happy Karthigai Deepam!',
    tip: 'Tiruvannamalai on Karthigai Deepam is extraordinary — the Maha Deepam blazing atop Arunachala while lakhs do Girivalam below. Go prepared for enormous crowds and a long barefoot walk.',
  },

  // ─────────────────────── KUMBH MELA ───────────────────────
  {
    slug: 'kumbh-mela',
    foodByRegion: [
      {
        "region": "Prayagraj (kalpvas)",
        "note": "Kalpvasis stay a month at the Mela, rise before sunrise to bathe daily in the Ganga, and eat simple sattvik meals, observing Nitya Vrat (daily fasting) or Kamya Vrat (fasting for a wish)."
      }
    ],
    attireByRegion: [
      {
        "region": "Pilgrims and visitors (Prayagraj guidance)",
        "note": "Light cotton clothing that covers shoulders and legs is advised: sarees or cotton salwar kameez for women, cotton kurta with pyjama, lungi or dhoti for men, plus a shawl or scarf for cold mornings; pilgrims may need to go barefoot at temples and bathing ghats."
      },
      {
        "region": "Kalpvasis at Prayagraj",
        "note": "Those who take Veeni Daan have the hair shaved except the top-knot and offered to the Ganga."
      }
    ],
    prasadByRegion: [
      {
        "region": "Prayagraj (Triveni Sangam)",
        "note": "Kalpvasis perform dev pujan, worship of the deities believed to visit the Sangam during the Kumbh, and give daan of gold, clothing or cows."
      },
      {
        "region": "Haridwar (Har Ki Pauri)",
        "note": "Ceremonial baths and the Ganga aarti take place at Har Ki Pauri ghat."
      },
      {
        "region": "Nashik (Ramkund)",
        "note": "The holy dip is taken at Ramkund on the Godavari, a site linked to legends of Lord Rama."
      }
    ],
    image: '/festivals/kumbh-mela.jpg',
    dates2026: 'No Kumbh in 2026; the next is the Nashik–Trimbakeshwar Simhastha Kumbh in 2027',
    dates2027: 'Nashik–Trimbakeshwar Simhastha Kumbh (2027); exact Shahi Snan dates set by planetary alignment',
    dates2028: 'Ujjain Simhastha Kumbh in spring 2028; bathing dates are announced by the Mela authority',
    dateNote: 'The Kumbh is not annual — it rotates among four sites roughly every three years, timed by the positions of Jupiter, the Sun and the Moon. Prayagraj’s Maha Kumbh (held 2025) recurs every 12 years. Always check the host site and the Shahi Snan dates for the year.',
    mythology: 'The Kumbh arises from the Samudra Manthan — the churning of the cosmic ocean by the gods and demons for the amrit, the nectar of immortality. When the pot (kumbh) of nectar emerged, a scramble broke out, and during the twelve divine days of struggle (equal to twelve human years) drops of amrit fell at four earthly places — Prayagraj, Haridwar, Ujjain and Nashik. Each hosts the Kumbh in turn when the planets return to the sacred alignment that marked that spilling; a holy dip then is believed to carry the nectar’s liberating power.',
    history: 'The gathering of ascetic orders (akharas) is traditionally credited to Adi Shankara, who is said to have organised them to protect and spread dharma. The Kumbh is the largest peaceful gathering of humans on earth — Prayagraj’s 2025 Maha Kumbh reported over 60 crore (600 million) visits across 45 days — and is inscribed on UNESCO’s Intangible Cultural Heritage list.',
    ritualSteps: [
      { when: 'Shahi Snan', step: 'Take the royal bath on the principal astrologically-fixed days at the river confluence, after the akharas process to the water.' },
      { when: 'Darshan', step: 'Receive the darshan and blessings of the akharas, naga sadhus and sant tradition gathered there.' },
      { when: 'Kalpvas', step: 'Many undertake kalpvas — a month-long austere stay on the riverbank with a single daily meal, scripture and prayer.' },
      { when: 'Daan & aarti', step: 'Perform charity, attend discourses, and float lamps on the sacred river at dawn and dusk.' },
    ],
    regional: [
      { region: 'Prayagraj (Sangam)', note: 'The grandest — the Maha Kumbh at the Triveni Sangam (Ganga–Yamuna–Saraswati), every 12 years.' },
      { region: 'Haridwar', note: 'Kumbh on the Ganga at Har Ki Pauri.' },
      { region: 'Ujjain (Simhastha)', note: 'Kumbh on the Shipra, centred on Mahakaleshwar.' },
      { region: 'Nashik (Simhastha)', note: 'Kumbh on the Godavari at Trimbakeshwar — the next Kumbh, in 2027.' },
    ],
    attire: ['Simple, modest clothing for the holy dip and the tent-city', 'Warm layers for a winter Kumbh (Prayagraj/Haridwar)', 'Kalpvasis wear plain, often white, austere clothing'],
    name: 'Kumbh Mela',
    alsoKnown: 'Maha Kumbh; Ardh Kumbh; Simhastha (Ujjain/Nashik)',
    emoji: '🏞️',
    accent: '#00838F',
    deity: 'The sacred rivers (Ganga, Yamuna, Godavari, Shipra) & the nectar of immortality',
    deityGroup: 'Multi-faith',
    deityNote: 'Rooted in the Samudra Manthan: drops of the amrit (nectar of immortality) fell at four places, which host the Kumbh in turn. All sampradayas — Shaiva, Vaishnava and others — gather.',
    season: 'Winter',
    months: [1, 2, 3, 4, 7, 8, 9],
    whenText: 'Rotates every ~3 years among four sites; set by Jupiter, Sun & Moon positions (Prayagraj and Haridwar in January–April; Nashik and Ujjain Simhastha in July–September or April–May)',
    calendarBasis: 'Astrological — Jupiter’s transit and specific Sun/Moon positions; Maha Kumbh at Prayagraj every 12 years',
    duration: 'Weeks to months (several major bathing days)',
    regionText: 'Prayagraj (Sangam), Haridwar (Ganga), Ujjain (Shipra), Nashik (Godavari)',
    significance:
      'The Kumbh Mela is the largest peaceful gathering of humans on earth — a pilgrimage in which tens of millions bathe at a sacred river confluence to wash away sin and advance toward liberation. Its origin lies in the churning of the cosmic ocean (Samudra Manthan): as gods and demons fought over the pot (kumbh) of amrit, the nectar of immortality, drops fell at four earthly places — Prayagraj, Haridwar, Ujjain and Nashik — which host the Kumbh in rotation when the planets return to the sacred alignment. A holy dip on the great bathing days is believed to carry immense merit, and the Mela is a living museum of India’s ascetic orders, akharas and spiritual traditions.',
    howToCelebrate: [
      'Take the Shahi Snan (royal bath) on the principal astrologically-fixed days at the river confluence.',
      'Receive darshan and blessings of the akharas, naga sadhus and sant tradition gathered there.',
      'Perform charity (daan), attend discourses, and keep vows of austerity during the Mela.',
      'Offer prayers and float lamps on the sacred river at dawn and dusk.',
    ],
    howCelebrated: [
      'Prayagraj: the grandest — the Maha Kumbh at the Triveni Sangam (Ganga–Yamuna–Saraswati) draws crowds in the tens of millions on each main bathing day.',
      'The processions of the akharas to the river — naga sadhus leading the Shahi Snan — are an unforgettable spectacle.',
      'A vast tent-city rises on the riverbanks with pandals, kirtan, kalpvas (month-long austere stay) and langars.',
      'Haridwar, Ujjain (Simhastha) and Nashik host their own Kumbh in their turn.',
    ],
    food: ['Satvik kalpvas food (simple, often single-meal)', 'Khichdi, sattu and fruit', 'Langar / bhandara meals', 'Til and jaggery on bathing days'],
    prasad: ['Sacred river water (Ganga-jal) and floating diya', 'Tulsi and charity food', 'Vibhuti from the akharas'],
    dance: [
      { name: 'Akhara processions (Peshwai/Shahi Snan)', note: 'The grand ceremonial march of the sadhu orders to the river — spectacle on an epic scale.' },
      { name: 'Bhajan, kirtan & discourse', note: 'Round-the-clock devotional music and teaching across the Mela.' },
    ],
    temples: [
      { name: 'Triveni Sangam', q: 'Prayagraj Triveni Sangam', place: 'Prayagraj — the Maha Kumbh' },
      { name: 'Har Ki Pauri', slug: 'haridwar-har-ki-pauri', place: 'Haridwar — Ganga Kumbh' },
      { name: 'Mahakaleshwar (Simhastha)', slug: 'mahakaleshwar-temple', place: 'Ujjain — Shipra Kumbh' },
      { name: 'Trimbakeshwar', q: 'Trimbakeshwar Nashik', place: 'Nashik — Godavari Kumbh' },
    ],
    greeting: 'Har Har Gange!',
    tip: 'Kumbh dates are astrological, not annual — check which site is hosting and the Shahi Snan dates for that year. Prayagraj’s Maha Kumbh (every 12 years) is the most immense of all.',
  },

  // ─────────────────────── PITRU PAKSHA ───────────────────────
  {
    slug: 'pitru-paksha',
    foodByRegion: [
      {
        "region": "North India",
        "note": "Chawal ki kheer, lapsi, pua or malpua, pumpkin, arbi, lauki and parwal dishes, with vada or phulori in some families."
      },
      {
        "region": "Maharashtra",
        "note": "Tandalachi kheer, puran poli, god shevaya; lal bhoplyachi bhaji, karlyachi bhaji, patvadi, aluchi vadi and amsul chutney, with chana dal or urad dal vada."
      },
      {
        "region": "Andhra Pradesh & Telangana",
        "note": "Garelu or vada and payasam for naivedyam, with dadhyodanam (seasoned curd rice)."
      },
      {
        "region": "Tamil Nadu (Brahmin srardham)",
        "note": "Pachadi, parikai pitla, rasam, curd and payasam with urad vadai, adhirasam and ellurundai, followed by three fruits such as banana, mango and jackfruit; no onion or garlic, served on banana leaf."
      }
    ],
    attireByRegion: [
      {
        "region": "Tamil Nadu (Brahmin communities)",
        "note": "Madi vastram: the karta, spouse, siblings and cook wear madi clothes, men a panchakacham with an angavastram and women a nine-yard saree, after a head bath."
      }
    ],
    prasadByRegion: [
      {
        "region": "Gaya (Bihar)",
        "note": "Pinda daan is performed on the banks of the Phalgu and at Vishnupad and Akshayavat; Rama is said to have offered pinda for his father Dasharatha at Gaya, and a Sita pind daan tradition continues at the Phalgu."
      },
      {
        "region": "West Bengal (Mahalaya)",
        "note": "Thousands gather at the Hooghly ghats early on Mahalaya morning to offer tarpan, water offerings with prayers, for departed ancestors."
      },
      {
        "region": "Across India",
        "note": "Pinda (rice balls bound with ghee, milk, sugar and honey) and tarpan water with black sesame and barley are offered; food is offered to crows before the Brahmins are fed."
      },
      {
        "region": "Tamil Nadu (Brahmin communities)",
        "note": "At least three Brahmins are invited to the srardham meal; leftovers go to cows or are buried."
      }
    ],
    image: '/festivals/pitru-paksha.jpg',
    dates2026: '27 September – 10 October 2026 (Sarva Pitru Amavasya / Mahalaya on 10 Oct)',
    dates2027: '~16 September – 30 September 2027 (Sarva Pitru Amavasya / Mahalaya on 30 Sep)',
    dates2028: '~4 September – 18 September 2028 (Sarva Pitru Amavasya / Mahalaya on 18 September)',
    dateNote: 'Pitru Paksha is the dark fortnight (Krishna paksha) from Bhadrapada Purnima to Ashwin Amavasya — sixteen days ending on Mahalaya Amavasya, which flows straight into Navaratri. Dates shift across September–October.',
    mythology: 'A famous story explains the fortnight: the warrior Karna, on dying, was offered gold and jewels in the afterlife but no food — because in life he had given gold in charity but never offered food and water to his ancestors (not knowing his true lineage). Allowed to return to earth for sixteen days, he offered shraddha and tarpan to his forebears; those days became Pitru Paksha. Through this fortnight the ancestors (pitrs) are believed to descend closer to the living, and offering them food and water repays the debt owed to one’s forebears.',
    history: 'Shraddha rites are prescribed in the Dharmashastras and the Garuda Purana. Gaya in Bihar has been the supreme tirtha for pind daan for millennia, drawing pilgrims from across India and the world during this fortnight.',
    ritualSteps: [
      { when: 'On the ancestor’s tithi', step: 'Perform shraddha for each departed elder on the lunar day of their passing, offering pinda (rice balls) and tarpan (water with sesame).' },
      { when: 'The offering', step: 'Feed Brahmins, the needy, and especially cows, crows and dogs — the ancestors are believed to partake through them.' },
      { when: 'Restraint', step: 'Avoid new purchases, auspicious beginnings and celebrations through the fortnight; keep a simple life.' },
      { when: 'At a tirtha', step: 'Perform pind daan at Gaya, Haridwar, Prayagraj, Nashik (Trimbakeshwar) or Rameswaram for the liberation of ancestors.' },
      { when: 'Mahalaya (final day)', step: 'Offer shraddha to all ancestors on Sarva Pitru Amavasya; in Bengal, Mahalaya dawn ushers in Durga Puja.' },
    ],
    regional: [
      { region: 'Gaya (Bihar)', note: 'The Pitru Paksha Mela — the supreme place for pind daan at the Vishnupad Temple and the Falgu river.' },
      { region: 'Riverbank tirthas', note: 'Haridwar, Varanasi, Prayagraj, Nashik and Rameswaram are major shraddha centres.' },
      { region: 'Across India', note: 'Families perform shraddha at home or on riverbanks, led by a priest.' },
      { region: 'Bengal', note: 'Mahalaya is deeply significant as the dawn of Durga Puja, with the Mahishasuramardini recital at daybreak.' },
    ],
    attire: ['Simple, clean clothing — often white — for the rites', 'Men performing shraddha traditionally wear a dhoti and the sacred thread', 'Modest, unostentatious attire befitting a period of remembrance'],
    name: 'Pitru Paksha',
    alsoKnown: 'Shraddha Paksha; Mahalaya Paksha; Kanagat; Pitru Pokkho',
    emoji: '🪔',
    accent: '#546E7A',
    deity: 'The Pitrs (ancestors) & Lord Yama; Lord Vishnu',
    deityGroup: 'Other deities',
    deityNote: 'A fortnight to honour and nourish departed ancestors (pitrs) through shraddha and tarpan; Vishnu/Gaya is central to the rites of liberation of ancestors.',
    season: 'Autumn',
    months: [9, 10],
    whenText: 'September–October (the dark fortnight of Bhadrapada/Ashwin, ending on Mahalaya Amavasya)',
    calendarBasis: 'Krishna paksha from Bhadrapada Purnima to Ashwin Amavasya — 16 days',
    duration: '16 days',
    regionText: 'All of India; Gaya (Bihar) is the supreme place for shraddha',
    significance:
      'Pitru Paksha is a solemn sixteen-day period set aside to honour, remember and spiritually nourish one’s departed ancestors (pitrs). Hindu tradition holds that during this fortnight the ancestors descend closer to the living, and that offering shraddha (rites) and tarpan (libations of water and sesame) repays the debt owed to forebears, eases their onward journey, and secures their blessings. It is a time of gratitude and duty rather than celebration — and it leads directly into Navaratri, as Mahalaya Amavasya closes the fortnight and the Goddess is welcomed the next day.',
    howToCelebrate: [
      'Perform shraddha for ancestors on the tithi (lunar day) of their passing, offering pinda (rice balls) and tarpan.',
      'Feed Brahmins, the needy, cows, crows and dogs as part of the rite (the ancestors are believed to partake).',
      'Observe restraint — many avoid new purchases, auspicious beginnings and celebrations during the fortnight.',
      'Visit a tirtha such as Gaya for the pind daan that liberates ancestors.',
    ],
    howCelebrated: [
      'Gaya (Bihar): the Pitru Paksha Mela draws pilgrims from across India and the world for pind daan at the Vishnupad Temple and the Falgu river.',
      'Families perform shraddha at home or on riverbanks, led by a priest, with offerings to the pitrs.',
      'Haridwar, Varanasi, Prayagraj, Nashik (Trimbakeshwar) and Rameswaram are major shraddha tirthas.',
      'Mahalaya (the final day) is especially significant in Bengal as the dawn of Durga Puja.',
    ],
    food: ['Satvik shraddha-bhoj (the ancestors’ favourite foods prepared)', 'Kheer, rice and seasonal vegetables', 'No onion/garlic; food offered first to crows, cows and the needy', 'Simple fare; many avoid feasting'],
    prasad: ['Pinda (rice balls) and tarpan with til & water', 'Food offered to crows, cows and Brahmins', 'Tulsi and sesame'],
    dance: [
      { name: 'Solemn rites, not celebration', note: 'Pitru Paksha is observed with shraddha and tarpan — a period of remembrance rather than festivity or dance.' },
    ],
    temples: [
      { name: 'Vishnupad Temple, Gaya', q: 'Gaya Vishnupad temple', place: 'Bihar — the supreme pind daan tirtha' },
      { name: 'Trimbakeshwar', q: 'Trimbakeshwar Nashik', place: 'Nashik — Godavari shraddha' },
      { name: 'Ramanathaswamy', q: 'Rameswaram Ramanathaswamy', place: 'Rameswaram — ancestral rites' },
      { name: 'Har Ki Pauri', slug: 'haridwar-har-ki-pauri', place: 'Haridwar — tarpan on the Ganga' },
    ],
    greeting: 'A period of shraddha and remembrance of ancestors.',
    tip: 'If performing ancestral rites, Gaya during Pitru Paksha is the most sacred place in India for pind daan. Note that this fortnight is traditionally avoided for new purchases or auspicious beginnings.',
  },

  // ─────────────────────── RADHA ASHTAMI ───────────────────────
  {
    slug: 'radha-ashtami',
    foodByRegion: [
      {
        "region": "Barsana (Shriji Temple)",
        "note": "Chhappan bhog (56 offerings) and fruits are offered to Radha Rani and prasad is distributed to devotees."
      },
      {
        "region": "Offerings in general",
        "note": "Sweets such as kalakand, malpua and chandrakala are named as Radha Rani's favourites, along with kheer and fruits."
      },
      {
        "region": "Fasting devotees",
        "note": "Some keep a nirjala (waterless) or ekabhukta (one meal) fast, others a light fast of fruit and milk. It may be broken the same evening or next morning, traditionally by feeding married women or Brahmins."
      }
    ],
    prasadByRegion: [
      {
        "region": "Barsana and Rawal",
        "note": "Chhappan bhog and fruits are offered at the Radha Rani temple and prasad is distributed. At the Ladooji temple in Rawal, which some scriptures name as Radha's birthplace, a Maha Abhishek is held."
      },
      {
        "region": "Vrindavan",
        "note": "At the Banke Bihari temple, prasad of Bihariji is carried in an evening procession to Nidhivan to be offered to Swami Haridas."
      },
      {
        "region": "Diaspora temples",
        "note": "Fruit, sweets such as kheer and laddu, and tulsi leaves are offered, and some temples serve mahaprasad after the abhishek."
      }
    ],
    image: '/festivals/radha-ashtami.jpg',
    attireByRegion: [
      { region: 'Braj (Barsana)', note: 'Pink and red honour Radha — women in lehengas or sarees, with tulsi malas; the hilltop Shriji temple at its most festive.' },
      { region: 'Vrindavan & ISKCON', note: 'Traditional Vaishnava dress with tulsi beads for the abhishek and chhappan bhog.' },
    ],
    dates2026: '19 September 2026',
    dates2027: '8 September 2027',
    dates2028: '~26 August 2028 (confirm locally)',
    dateNote: 'Radha Ashtami is the Ashtami of the bright fortnight of Bhadrapada — fifteen days after Krishna Janmashtami. Dates shift across August–September.',
    mythology: 'Radha Rani, the eternal consort of Krishna and the embodiment of pure devotion, is said to have appeared not from a womb but on a golden lotus in a lake at Barsana, found by King Vrishabhanu and his wife Kirti. Tradition holds that the infant Radha kept her eyes closed from birth and opened them for the first time only when she beheld the baby Krishna — her gaze reserved for the Lord alone. In the Vaishnava traditions, Radha is held even dearer than Krishna, for she is the perfect soul surrendered in love; to please Krishna, one first seeks Radha’s grace.',
    history: 'Radha Ashtami is central to the Nimbarka, Gaudiya, Pushtimarg and Radhavallabha traditions. Barsana, Radha’s birthplace, is its ritual heart, with the hilltop Shriji (Radha Rani) temple as the focus.',
    ritualSteps: [
      { when: 'Morning', step: 'Fast until noon (Radha’s birth-moment); bathe and adorn the deity with special shringar.' },
      { when: 'Midday', step: 'Perform the abhishek and offer bhog at the birth hour; sing Radha-bhajans and recite the Radha stotras.' },
      { when: 'Darshan', step: 'On this one day, some temples reveal Radha Rani’s feet (charan) for darshan.' },
      { when: 'Offering', step: 'Offer panjiri, makhan-mishri and chhappan bhog; distribute as prasad.' },
    ],
    regional: [
      { region: 'Barsana', note: 'The grandest celebration at the Radha Rani (Shriji) temple — Radha’s birthplace comes alive with abhishek, song and flowers.' },
      { region: 'Vrindavan & Mathura', note: 'Special darshan and jhulan; Radha-Krishna temples hold kirtan and bhog.' },
      { region: 'Gaudiya & ISKCON temples', note: 'Elaborate abhishek and chhappan bhog in Radha’s honour worldwide.' },
    ],
    attire: ['Festive traditional wear; pink and red honour Radha', 'Women: pink, red or floral sarees', 'Men: kurta-pyjama', 'Devotees often wear tulsi malas'],
    name: 'Radha Ashtami',
    alsoKnown: 'Radha Jayanti; Radhashtami',
    emoji: '🌸',
    accent: '#D81B60',
    deity: 'Srimati Radha Rani (with Lord Krishna)',
    deityGroup: 'Vishnu & Avatars',
    deityNote: 'Celebrates the appearance of Radha, Krishna’s eternal consort and the embodiment of pure devotion (bhakti), fifteen days after Janmashtami.',
    season: 'Monsoon',
    months: [8, 9],
    whenText: 'August–September (eighth day of the bright fortnight of Bhadrapada)',
    calendarBasis: 'Ashtami of Shukla paksha, Bhadrapada — 15 days after Janmashtami',
    duration: '1 day',
    regionText: 'Braj — Barsana (Radha’s birthplace), Vrindavan, Mathura',
    significance:
      'Radha Ashtami celebrates the appearance of Srimati Radha Rani, the eternal consort of Lord Krishna and the very personification of devotion, love and divine grace. In the Vaishnava tradition Radha is held even dearer than Krishna himself, for she embodies the perfect soul’s loving surrender to God; to please Krishna, one first seeks the blessing of Radha. Falling a fortnight after Krishna’s birth, Radha Ashtami completes the celebration of the divine couple, and nowhere is it felt more intensely than in Barsana, the village of her birth.',
    howToCelebrate: [
      'Fast until noon (Radha’s birth-moment) and worship Radha and Krishna together.',
      'Bathe and adorn the deity with special shringar; offer bhog and the lotus-feet darshan (uncommonly shown on this day).',
      'Sing Radha-bhajans and recite the Radha stotras.',
      'Offer chhappan bhog and distribute prasad.',
    ],
    howCelebrated: [
      'Barsana: the Radha Rani temple (Shriji Temple) holds the grandest celebration — Radha’s birthplace comes alive with abhishek, song and flowers.',
      'Vrindavan & Mathura temples hold special darshan; on this day Radha Rani’s feet are revealed for darshan at some temples.',
      'Devotees prepare panjiri, makhan-mishri and chhappan bhog.',
      'Kirtan and jhulan (swing) celebrations fill the Braj temples.',
    ],
    food: ['Panjiri and makhan-mishri', 'Chhappan bhog (56 offerings)', 'Kheer and milk sweets', 'Fruits and satvik fast food until noon'],
    prasad: ['Panjiri and charanamrit', 'Tulsi and makhan-mishri', 'Chhappan bhog distributed to devotees'],
    dance: [
      { name: 'Raslila (Braj)', note: 'Devotional dance-drama of Radha and Krishna, the heart of Braj’s celebration.' },
      { name: 'Samaj gayan & kirtan', note: 'Traditional Braj devotional singing in Radha’s honour.' },
    ],
    temples: [
      { name: 'Radha Rani Temple (Shriji), Barsana', q: 'Barsana Radha Rani', place: 'Barsana — Radha’s birthplace' },
      { name: 'Banke Bihari Temple', slug: 'banke-bihari-temple', place: 'Vrindavan, Uttar Pradesh' },
      { name: 'Krishna Janmabhoomi', slug: 'krishna-janmabhoomi-temple', place: 'Mathura, Uttar Pradesh' },
    ],
    greeting: 'Jai Shri Radhe!',
    tip: 'Barsana is the place to be for Radha Ashtami — the hilltop Radha Rani temple is at its most beautiful, and on this one day some temples reveal Radha Rani’s feet for darshan.',
  },

  // ─────────────────────── TULSI VIVAHA ───────────────────────
  {
    slug: 'tulsi-vivaha',
    foodByRegion: [
      {
        "region": "Family meal",
        "note": "After the ceremony many families share a meal such as khichdi or puran poli."
      },
      {
        "region": "Seasonal offerings",
        "note": "Sugarcane, coconut, fruit and groundnuts are offered, and seasonal produce such as amla and ber is commonly offered rather than elaborate cooked sweets."
      }
    ],
    attireByRegion: [
      {
        "region": "Tulsi (the bride)",
        "note": "The plant is dressed as a bride in a sari or red odhani, with jewellery, a mangalsutra and a bindi."
      },
      {
        "region": "Shaligram (the groom)",
        "note": "The shaligram stone is dressed in a dhoti and placed beside the Tulsi, with a thread linking the pair."
      }
    ],
    prasadByRegion: [
      {
        "region": "Seasonal offerings",
        "note": "Seasonal produce such as sugarcane, amla and ber is commonly offered and shared as prasad."
      }
    ],
    image: '/festivals/tulsi-vivaha.jpg',
    dates2026: '21 November 2026',
    dates2027: '10 November 2027',
    dates2028: '28 October 2028',
    dateNote: 'Tulsi Vivaha is performed between Prabodhini (Dev Uthani) Ekadashi and Kartik Purnima; the date shifts across late October–November each year.',
    mythology: 'The holy basil, Tulsi, was once Vrinda, the utterly chaste wife of the demon Jalandhar, whose virtue made her husband invincible in battle. To let the gods defeat him, Vishnu took Jalandhar’s form and deceived Vrinda, breaking her chastity. When she realised it, she cursed Vishnu to become a black stone (the Shaligram), but in reverence for her purity, Vishnu blessed her to become the sacred Tulsi plant, dearer to him than any flower, and to be eternally wed to him. Tulsi Vivaha celebrates that marriage, performed on the day Vishnu awakens from his four-month cosmic sleep (Chaturmas).',
    history: 'Tulsi is worshipped in almost every Hindu courtyard as a living goddess who purifies and protects. Her symbolic marriage to Vishnu formally opens the Hindu wedding season and is an act of great merit, especially for those without a daughter to give in kanyadaan.',
    ritualSteps: [
      { when: 'Preparation', step: 'Clean and decorate the Tulsi vrindavan (the plant’s pedestal) with rangoli, sugarcane and marigold.' },
      { when: 'The mandap', step: 'Build a small wedding mandap around the plant; place the Shaligram (or a Krishna idol) as the groom.' },
      { when: 'The vivah', step: 'Conduct the full wedding ritual with the recitation of the mangalashtaka; tie the auspicious thread between Tulsi and Shaligram.' },
      { when: 'Offering', step: 'Offer the plant a sari, bangles and vermilion; distribute wedding-style prasad and sweets.' },
    ],
    regional: [
      { region: 'Maharashtra', note: 'Celebrated with special warmth — homes conduct a joyous mock-wedding of the Tulsi at dusk.' },
      { region: 'Pandharpur & Vitthal temples', note: 'Grand temple Tulsi Vivaha ceremonies.' },
      { region: 'North & West India', note: 'Household Tulsi Vivaha marks the start of the wedding season.' },
      { region: 'ISKCON & Vaishnava temples', note: 'The ceremony performed with kirtan and feasting.' },
    ],
    attire: ['Festive wedding-style traditional wear', 'Women: silk sarees, as if attending a wedding', 'Men: kurta or dhoti-kurta', 'The Tulsi plant itself is dressed as a bride'],
    name: 'Tulsi Vivaha',
    alsoKnown: 'Tulsi Vivah; the marriage of Tulsi and Shaligram',
    emoji: '🪴',
    accent: '#2E7D32',
    deity: 'Lord Vishnu (as Shaligram/Krishna) & the Tulsi plant (Vrinda/Lakshmi)',
    deityGroup: 'Vishnu & Avatars',
    deityNote: 'The ceremonial marriage of the sacred Tulsi plant to Vishnu (Shaligram), marking the end of Chaturmas and the start of the Hindu wedding season.',
    season: 'Autumn',
    months: [10, 11],
    whenText: 'October–November (Ekadashi–Purnima of the bright fortnight of Kartik)',
    calendarBasis: 'From Prabodhini (Dev Uthani) Ekadashi to Kartik Purnima',
    duration: '1 day (celebrated anytime in that window)',
    regionText: 'Maharashtra, Gujarat, North India and Vaishnava homes everywhere',
    significance:
      'Tulsi Vivaha is the ceremonial wedding of the sacred Tulsi (holy basil) plant — revered as the goddess Vrinda, dear to Vishnu — to Lord Vishnu in his Shaligram form. It is performed on Prabodhini Ekadashi, the day Vishnu awakens from his four-month cosmic sleep (Chaturmas), and it formally opens the Hindu wedding season. Tulsi is worshipped in almost every Hindu household as the most sacred of plants, a living goddess who purifies and protects; her symbolic marriage to Vishnu is an act of great merit, especially for those without a daughter to give in marriage.',
    howToCelebrate: [
      'Clean and decorate the Tulsi vrindavan (the plant’s pedestal) with rangoli, sugarcane and marigold.',
      'Perform the vivah with full wedding ritual — a mandap, the Shaligram (or a Krishna idol) as groom, and the recitation of mangalashtaka.',
      'Offer the plant a sari, bangles and vermilion; tie the auspicious thread.',
      'Distribute wedding-style prasad and sweets.',
    ],
    howCelebrated: [
      'Homes build a small mandap around the Tulsi plant and conduct a full, joyous mock-wedding at dusk.',
      'Maharashtra celebrates it with special warmth; Pandharpur and Vitthal temples hold grand Tulsi Vivaha.',
      'ISKCON and Vaishnava temples perform the ceremony with kirtan and feasting.',
      'It marks the social signal that the auspicious season for real weddings has begun.',
    ],
    food: ['Wedding sweets — laddoo, pedha, jalebi', 'Sugarcane and amla (offered to Tulsi)', 'Puran poli (Maharashtra)', 'Seasonal fruits'],
    prasad: ['Tulsi leaves and charanamrit', 'Sugarcane and amla', 'Wedding prasad and sweets'],
    dance: [
      { name: 'Mangalashtaka & kirtan', note: 'Wedding hymns and devotional singing accompany the ceremony.' },
    ],
    temples: [
      { name: 'Vitthal Rukmini Temple', q: 'Pandharpur Vitthal', place: 'Pandharpur, Maharashtra' },
      { name: 'Banke Bihari Temple', slug: 'banke-bihari-temple', place: 'Vrindavan, Uttar Pradesh' },
      { name: 'Dwarkadhish Temple', q: 'Dwarkadhish Dwarka', place: 'Dwarka, Gujarat' },
    ],
    greeting: 'Shubh Tulsi Vivah!',
    tip: 'Tulsi Vivaha opens the wedding season — a lovely, intimate home festival. Pandharpur holds one of the grandest temple Tulsi Vivaha ceremonies if you want to witness it at scale.',
  },

  // ─────────────────────── RATHA SAPTAMI ───────────────────────
  {
    slug: 'ratha-saptami',
    foodByRegion: [
      {
        "region": "South India (Andhra, Karnataka, Tamil Nadu)",
        "note": "Sweet pongal and vadai are offered to Surya and then shared as prasadam. In South India milk is boiled over a fire in the open and offered to the Sun."
      },
      {
        "region": "Puja offerings",
        "note": "Rice, jaggery, flowers, betel leaves and nuts, coconut, bananas and other fruit, and milk are offered to Surya at the drawn chariot."
      },
      {
        "region": "Tirumala",
        "note": "TTD provides drinking water, milk, coffee and other food free of charge to devotees waiting in the galleries on the seven-vahana day."
      },
      {
        "region": "Fasting observers",
        "note": "Some devotees fast completely and others from sunrise to sunset."
      }
    ],
    attireByRegion: [
      {
        "region": "Tirumala",
        "note": "Under the temple dress code men wear a dhoti or kurta-pyjama, and women a saree or churidar kurta with a dupatta."
      }
    ],
    prasadByRegion: [
      {
        "region": "Arasavalli (Srikakulam)",
        "note": "Devotees take teertha prasadam, believed to bring wealth and health, and the temple permits Nija Rupa Darshan (view of the deity's true form) on this day."
      },
      {
        "region": "South Indian homes",
        "note": "Sweet pongal and vadai offered to Surya are shared with the family as prasadam."
      }
    ],
    image: '/festivals/ratha-saptami.jpg',
    dates2026: '25 January 2026',
    dates2027: '13 February 2027',
    dates2028: '~2 February 2028 (confirm locally)',
    dateNote: 'Ratha Saptami is the Saptami of the bright fortnight of Magha. Dates shift across January–February each year.',
    mythology: 'Ratha Saptami marks Surya, the Sun God, turning his chariot — drawn by seven horses (the seven colours of light) and driven by Aruna — toward the northern hemisphere, heralding the spiritual onset of spring. It is observed as Surya Jayanti, the Sun God’s birthday (born to the sage Kashyapa and Aditi). As the Sun governs health and vitality in tradition, the day is a prayer for wellbeing and for the energy of the returning warmth.',
    history: 'Surya worship is among the oldest Vedic traditions. Ratha Saptami is a major festival at the great Sun and Vishnu temples, and especially grand at Tirumala, where the deity is paraded on seven different vahanas in a single day.',
    ritualSteps: [
      { when: 'Dawn', step: 'Bathe at sunrise, placing arka (ekka) leaves on the head and shoulders, and offer arghya to the rising Sun.' },
      { when: 'Worship', step: 'Draw a chariot rangoli and worship Surya with red flowers, jaggery and the Aditya Hridayam / Gayatri.' },
      { when: 'Offering', step: 'Cook chakkara pongal (jaggery rice) in the sun’s first light and offer it to Surya.' },
      { when: 'Practice', step: 'Perform charity and Surya Namaskar (sun-salutations).' },
    ],
    regional: [
      { region: 'Tirumala', note: 'One of the most important festival days — the deity is taken in procession on seven vahanas through the day (Surya Prabha and others).' },
      { region: 'Konark (Odisha)', note: 'Grand special worship at the great Sun temple.' },
      { region: 'Arasavalli & Srikakulam (Andhra)', note: 'Sunrise abhishekam at the famous Surya temples.' },
      { region: 'South Indian homes', note: 'Chakkara pongal cooked and offered to the morning sun; women draw chariot kolams.' },
    ],
    attire: ['Traditional wear in warm tones — red, orange, yellow for the Sun', 'Women: silk or cotton sarees', 'Men: dhoti with angavastram for temple worship'],
    name: 'Ratha Saptami',
    alsoKnown: 'Magha Saptami; Surya Jayanti; Rathasapthami',
    emoji: '🌞',
    accent: '#F9A825',
    deity: 'Surya (the Sun God)',
    deityGroup: 'Surya',
    deityNote: 'Marks the Sun turning his seven-horsed chariot toward the northern hemisphere; symbolically the Sun God’s birthday and the true onset of spring.',
    season: 'Winter',
    months: [1, 2],
    whenText: 'January–February (seventh day of the bright fortnight of Magha)',
    calendarBasis: 'Saptami of Shukla paksha, Magha',
    duration: '1 day',
    regionText: 'Tirumala, Konark, Arasavalli and Surya temples across India',
    significance:
      'Ratha Saptami celebrates Surya, the Sun God, turning his chariot — drawn by seven horses — toward the north, heralding the end of winter and the spiritual onset of spring. Regarded as the Sun’s birthday (Surya Jayanti), it is a day of gratitude to the source of all light, energy and life, and of prayer for health and vitality (the Sun governs the body’s wellbeing in tradition). A holy bath at sunrise with ekka/arka leaves on the head, and arghya to the rising Sun, are the day’s central rites.',
    howToCelebrate: [
      'Bathe at dawn, placing arka (ekka) leaves on the head and shoulders, and offer arghya to the rising Sun.',
      'Draw a chariot rangoli and worship Surya with red flowers, jaggery and the Aditya Hridayam / Gayatri.',
      'Cook the ritual chakkara pongal (jaggery rice) in the sun’s first light and offer it to Surya.',
      'Perform charity and sun-salutations (Surya Namaskar).',
    ],
    howCelebrated: [
      'Tirumala: one of the most important festival days, when the deity is taken in procession on seven different vahanas through the day (Surya Prabha and others).',
      'Konark (Odisha) and Arasavalli & Srikakulam (Andhra) Sun temples hold grand special worship.',
      'Homes cook chakkara pongal and offer it with the morning sun; women draw chariot kolams.',
      'Temples perform the Surya abhishekam at sunrise.',
    ],
    food: ['Chakkara pongal (jaggery rice) — the signature offering', 'Milk and jaggery', 'Til and seasonal fruits', 'Satvik cooked-in-sunlight foods'],
    prasad: ['Chakkara pongal offered to Surya', 'Arka leaves and red flowers', 'Jaggery and milk'],
    dance: [
      { name: 'Vahana processions (Tirumala)', note: 'The utsava deity is paraded on multiple vahanas through Ratha Saptami day.' },
      { name: 'Surya Namaskar & temple seva', note: 'Sun-salutations and sunrise abhishekam mark the worship.' },
    ],
    temples: [
      { name: 'Sri Venkateswara Temple', slug: 'tirumala-venkateswara-temple', place: 'Tirumala — grand Ratha Saptami vahana seva' },
      { name: 'Konark Sun Temple', slug: 'konark-sun-temple', place: 'Odisha — the great Surya temple' },
      { name: 'Arasavalli Sun Temple', q: 'Arasavalli Sun temple Srikakulam', place: 'Srikakulam, Andhra Pradesh' },
    ],
    greeting: 'Happy Ratha Saptami! Surya Namaskar.',
    tip: 'Tirumala’s Ratha Saptami is spectacular — the Lord is taken out on seven vahanas across a single day. Bathe and offer arghya to the Sun at dawn for the day’s full merit.',
  },

  // ─────────────────────── SHARAD PURNIMA / KOJAGIRI ───────────────────────
  {
    slug: 'sharad-purnima',
    foodByRegion: [
      {
        "region": "Uttar Pradesh, Bihar, Jharkhand, Madhya Pradesh, Chhattisgarh",
        "note": "Kheer is cooked at night and left in an open, roofed space under the moon, since moon rays are believed to carry amrita; it is eaten the next day."
      },
      {
        "region": "Maharashtra (Kojagiri Paurnima)",
        "note": "Masala milk, made with dry fruits and spices, is placed outside in the moonlight before it is drunk; in villages families often pool milk for one large batch."
      },
      {
        "region": "Odisha (Kumar Purnima)",
        "note": "Unmarried women fast through the day and break it in the evening with fried paddy and fruits from the kula, mixed with curd and jaggery, first offered to the moon before a tulsi plant."
      },
      {
        "region": "Bengal (Kojagari Lakshmi Puja)",
        "note": "Bhog commonly includes khichuri with labra (mixed vegetables), narkel naru, til naru and payesh; some households add fish and others keep the feast vegetarian."
      },
      {
        "region": "Mithila, Bihar (Kojagra)",
        "note": "The bride's family brings paan, makhana, coconut and banana to the groom's home, and makhana-batasha and paan are shared among villagers."
      }
    ],
    prasadByRegion: [
      {
        "region": "North and central India",
        "note": "Moon-charged kheer is eaten the following day as prasad."
      },
      {
        "region": "Odisha",
        "note": "In the evening Chanda Puja, an offering of fried paddy, fruits, jaggery and similar items is made to the moon; sources vary on the exact items."
      },
      {
        "region": "Bengal",
        "note": "Khichuri, labra, coconut and sesame naru and payesh are offered to Lakshmi as bhog."
      }
    ],
    image: '/festivals/sharad-purnima.jpg',
    attireByRegion: [
      { region: 'Braj (Vrindavan)', note: 'Traditional Vaishnava wear — yellow and white — for the moonlit Raas-lila.' },
      { region: 'Maharashtra', note: 'Light festive wear, often white or pastel, for the Kojagiri night and masala doodh under the moon.' },
      { region: 'Bengal & Odisha', note: 'Sarees — the red-bordered white among them — for Kojagori Lakshmi Puja.' },
    ],
    dates2026: '25 October 2026',
    dates2027: '14 October 2027',
    dates2028: '~2 October 2028 (confirm locally)',
    dateNote: 'Sharad Purnima is the full moon of Ashwin — the brightest, most “nectar-filled” moon of the year. Dates shift across September–October.',
    mythology: 'This is Raas Purnima — the night Lord Krishna, playing his flute in the forests of Vrindavan, performed the Maha Raas, the circular dance of divine love with the gopis. Krishna multiplied himself so that each gopi felt him dancing with her alone, and the night is said to have lasted as long as an age of Brahma. It is also Kojagiri: Goddess Lakshmi roams the night asking “Ko jagarti?” — “Who is awake?” — and blesses those who keep vigil in her worship. The moon of this night is believed to shower healing amrit, its rays carrying all sixteen kalas (phases of perfection).',
    history: 'The full moon’s association with the Raas-lila and with Lakshmi’s vigil is ancient. In Bengal and Odisha, Kojagori Lakshmi Puja on this night is one of the most important Lakshmi worships of the year.',
    ritualSteps: [
      { when: 'Evening', step: 'Place kheer (rice pudding) in the open moonlight to soak up the moon’s nectar overnight.' },
      { when: 'Night vigil', step: 'Keep a jagaran in worship of Lakshmi — “Kojagiri” — staying awake under the full moon.' },
      { when: 'Krishna worship', step: 'Sing of the Maha Raas; in Vrindavan, witness the Raas-lila under the moon.' },
      { when: 'Midnight', step: 'Eat the moonlit kheer as prasad — tradition says the moonlight has turned it to amrit.' },
    ],
    regional: [
      { region: 'Vrindavan & Braj', note: 'Grand Raas-lila and Krishna celebration under the full moon.' },
      { region: 'Maharashtra', note: 'Kojagiri — masala doodh (saffron milk) savoured in the moonlight through a night of festivity.' },
      { region: 'Bengal & Odisha', note: 'Kojagori Lakshmi Puja — a major worship of the Goddess of fortune.' },
      { region: 'Across India', note: 'Families gather on terraces to enjoy moonlit kheer and song.' },
    ],
    attire: ['Light festive wear to enjoy the moonlit night', 'White and pastel shades suit the moon theme', 'Women: sarees or suits; Men: kurta'],
    name: 'Sharad Purnima',
    alsoKnown: 'Kojagiri Purnima; Kojagara; Raas Purnima; Kaumudi Purnima',
    emoji: '🌕',
    accent: '#F57F17',
    deity: 'Goddess Lakshmi & Lord Krishna',
    deityGroup: 'Vishnu & Avatars',
    deityNote: 'The harvest full moon when Lakshmi blesses the awake and devout; the night Krishna performed the Maha Raas with the gopis in Vrindavan.',
    season: 'Autumn',
    months: [9, 10],
    whenText: 'September–October (the full moon of Ashwin)',
    calendarBasis: 'Ashwin Purnima',
    duration: '1 night',
    regionText: 'Vrindavan (Raas), Maharashtra & Bengal (Kojagiri/Kojagori Lokkhi Puja)',
    significance:
      'Sharad Purnima is the luminous harvest full moon, held to be the brightest and most nectar-filled moon of the year, when the moon’s rays are believed to shower healing amrit upon the earth. For Vaishnavas it is Raas Purnima — the night Lord Krishna performed the divine Maha Raas, the circular dance of love, with the gopis of Vrindavan, each feeling him dance with her alone. It is also Kojagiri: Goddess Lakshmi roams the night asking “Ko jagarti?” (“Who is awake?”) and blesses those who keep vigil in her worship. Food (especially kheer) is left in the moonlight to absorb its nectar.',
    howToCelebrate: [
      'Place kheer (rice pudding) in the open moonlight overnight to soak up the moon’s nectar, then eat it as prasad.',
      'Keep a night-long vigil (jagaran) in worship of Lakshmi — “Kojagiri”.',
      'Worship Krishna and sing of the Maha Raas; in Vrindavan, witness the Raas-lila.',
      'Offer white foods and milk to the moon and the deity.',
    ],
    howCelebrated: [
      'Vrindavan & Braj: grand Raas-lila and Krishna celebration under the full moon.',
      'Maharashtra: Kojagiri with masala doodh (saffron milk) savoured in the moonlight and night-long festivity.',
      'Bengal & Odisha: Kojagori Lakshmi Puja — one of the most important Lakshmi worships of the year.',
      'Families gather on terraces to enjoy moonlit kheer and song.',
    ],
    food: ['Moonlight-soaked kheer (the signature)', 'Masala doodh / saffron milk (Maharashtra)', 'White sweets and makhana', 'Poha and festive snacks'],
    prasad: ['Moon-nectar kheer', 'Lakshmi naivedya — white sweets, batasha', 'Tulsi and lotus to Krishna/Lakshmi'],
    dance: [
      { name: 'Raas-lila (Braj)', note: 'The circular dance of Krishna and the gopis — re-enacted on this, its own night.' },
      { name: 'Garba/Raas echoes', note: 'Circular devotional dance continuing from the Navaratri season.' },
    ],
    temples: [
      { name: 'Banke Bihari Temple', slug: 'banke-bihari-temple', place: 'Vrindavan — Raas Purnima' },
      { name: 'Dwarkadhish Temple', q: 'Dwarkadhish Dwarka', place: 'Dwarka, Gujarat' },
      { name: 'Lakshmi temples', q: 'Mahalaxmi Temple Mumbai', place: 'Kojagiri Lakshmi Puja' },
    ],
    greeting: 'Happy Sharad Purnima! Kojagiri shubhechha!',
    tip: 'Leave your kheer out under the Sharad Purnima moon and eat it at midnight — the tradition says the moonlight turns it to nectar. In Vrindavan, the Raas-lila this night is unmatched.',
  },

  // ─────────────────────── VIVAHA PANCHAMI ───────────────────────
  {
    slug: 'vivaha-panchami',
    foodByRegion: [
      {
        "region": "Janakpur (Nepal)",
        "note": "On the last day, Ramkaleva, guests from Ayodhya are honoured with food, clothing and gifts, and the two families tease each other good-naturedly."
      },
      {
        "region": "Devotees' fast",
        "note": "Many devotees keep a sattvic fast on the day."
      },
      {
        "region": "Ayodhya",
        "note": "Temples hold Ram Vivah ceremonies with wedding songs and feasts."
      }
    ],
    attireByRegion: [
      {
        "region": "Janakpur (Nepal)",
        "note": "The couple portraying Ram and Sita in the opening procession wear elaborate headgear and wedding attire. Guests from Ayodhya receive clothing as gifts at Ramkaleva."
      },
      {
        "region": "Ram-Sita temples (general)",
        "note": "In Chowki Puja the idols are bathed in Gangajal and dressed in yellow and crimson."
      }
    ],
    prasadByRegion: [
      {
        "region": "Ram-Sita temples (general)",
        "note": "Bangles and sindoor are offered to the idols after the Gangajal bath."
      },
      {
        "region": "Janakpur (Nepal)",
        "note": "The procession from Ayodhya brings offerings of ornaments, clothes, sweets, fruit and flowers."
      }
    ],
    image: '/festivals/vivaha-panchami.jpg',
    dates2026: '14 December 2026',
    dates2027: '3 December 2027',
    dates2028: '~21 November 2028 (confirm locally)',
    dateNote: 'Vivaha Panchami is the Panchami of the bright fortnight of Margashirsha. Dates shift across November–December each year.',
    mythology: 'Vivaha Panchami celebrates the wedding of Lord Rama and Goddess Sita — the union at the heart of the Ramayana. At King Janaka’s court in Mithila, a swayamvara was held for Sita: whoever could lift and string the mighty Pinaka, the bow of Shiva, would win her hand. Mighty kings failed even to move it, but Rama lifted it with ease and, stringing it, broke it in two — and so won Sita, the earth-born daughter of Janaka. The day honours this divine, dharmic marriage.',
    history: 'Janakpur (in present-day Nepal), revered as Sita’s birthplace, is the grand centre of the festival, with the magnificent Janaki Mandir. Ayodhya, Rama’s city, and Sitamarhi in Bihar also celebrate the Ram Vivah with great devotion.',
    ritualSteps: [
      { when: 'Recitation', step: 'Read the Bala Kanda of the Ramayana / Ramcharitmanas describing the bow-breaking and the wedding.' },
      { when: 'Worship', step: 'Worship Rama and Sita together; offer them the bride-and-groom shringar and bhog.' },
      { when: 'The vivah', step: 'Re-enact the Sita–Rama Vivaha with a full wedding ceremony (barat, mandap, mangalashtaka).' },
      { when: 'Celebration', step: 'Sing vivah geet (wedding songs) and distribute prasad.' },
    ],
    regional: [
      { region: 'Janakpur (Nepal)', note: 'An enormous week-long celebration at the Janaki Mandir — processions, the mock-wedding and lakhs of pilgrims.' },
      { region: 'Ayodhya', note: 'Grand Ram Vivah with the city re-enacting the marriage festivities; Kanak Bhawan is especially beautiful.' },
      { region: 'Sitamarhi (Bihar)', note: 'Sita’s legendary birthplace holds special kalyanotsavam.' },
      { region: 'Ram temples nationwide', note: 'Ram-Sita vivah performed with devotion and feasting.' },
    ],
    attire: ['Festive wedding-style traditional wear', 'Women: silk sarees in bridal reds and golds', 'Men: kurta or dhoti-kurta', 'Mithila folk motifs in the Janakpur region'],
    name: 'Vivaha Panchami',
    alsoKnown: 'Vivah Panchami; Sita Rama Vivaha',
    emoji: '💐',
    accent: '#00695C',
    deity: 'Lord Rama & Goddess Sita',
    deityGroup: 'Vishnu & Avatars',
    deityNote: 'Celebrates the wedding of Rama and Sita at Janakpur — the divine marriage that is the heart of the Ramayana.',
    season: 'Winter',
    months: [11, 12],
    whenText: 'November–December (fifth day of the bright fortnight of Margashirsha)',
    calendarBasis: 'Panchami of Shukla paksha, Margashirsha',
    duration: '1 day',
    regionText: 'Janakpur (Nepal), Ayodhya, Sitamarhi and Ram-Sita temples',
    significance:
      'Vivaha Panchami celebrates the sacred marriage of Lord Rama and Goddess Sita — the union at the very centre of the Ramayana, when Rama lifted and strung the mighty bow of Shiva at King Janaka’s court to win Sita’s hand. It honours the ideal of divine, dharmic marriage and the eternal bond of Sita and Rama. The celebration is grandest at Janakpur (Sita’s birthplace, in present-day Nepal) and Ayodhya (Rama’s), where the wedding is re-enacted with full ceremony and joy.',
    howToCelebrate: [
      'Re-enact the Sita–Rama Vivaha with a full wedding ceremony (Ram Vivah) at temples and homes.',
      'Recite the Bala Kanda of the Ramayana / Ramcharitmanas describing the wedding.',
      'Worship Rama and Sita together; offer the bride-and-groom shringar and bhog.',
      'Sing wedding songs (vivah geet) and distribute prasad.',
    ],
    howCelebrated: [
      'Janakpur: an enormous week-long celebration at the Janaki Mandir — processions (barat), the mock-wedding and lakhs of pilgrims.',
      'Ayodhya: grand Ram Vivah with the city re-enacting the marriage festivities.',
      'Sitamarhi (Sita’s legendary birthplace in Bihar) and Ram temples hold special kalyanotsavam.',
      'Homes conduct Ram-Sita vivah with devotion and feasting.',
    ],
    food: ['Wedding sweets and festive bhog', 'Laddoo, pedha and kheer', 'Seasonal vivah-feast dishes', 'Prasad distributed after the ceremony'],
    prasad: ['Offerings to Rama and Sita', 'Tulsi and wedding sweets', 'Bride-and-groom shringar offerings'],
    dance: [
      { name: 'Ram Vivah enactment & vivah geet', note: 'The wedding of Rama and Sita staged with processions and traditional songs.' },
      { name: 'Mithila folk traditions', note: 'Maithili wedding songs and arts at Janakpur.' },
    ],
    temples: [
      { name: 'Janaki Mandir, Janakpur', q: 'Janaki Mandir Janakpur', place: 'Nepal — Sita’s birthplace & the grand Vivah' },
      { name: 'Ram Lalla / Ram Mandir', slug: 'ram-lalla-temple', place: 'Ayodhya, Uttar Pradesh' },
      { name: 'Kanak Bhawan', slug: 'kanak-bhawan-temple', place: 'Ayodhya — Sita-Ram’s palace temple' },
    ],
    greeting: 'Jai Siya Ram!',
    tip: 'Janakpur’s Vivaha Panchami is a spectacular week of celebration at the Janaki Mandir. In Ayodhya, Kanak Bhawan (the palace-temple of Sita-Ram) is especially beautiful on this day.',
  },

  // ─────────────────────── GOVARDHAN PUJA / ANNAKUT ───────────────────────
  {
    slug: 'govardhan-puja',
    image: '/festivals/govardhan-puja.jpg',
    prasadByRegion: [
      { region: 'Nathdwara (Rajasthan)', note: 'The grand Annakut — hundreds of dishes offered to Shrinathji, then distributed to devotees.' },
      { region: 'Braj (Govardhan)', note: 'Grains, milk and sweets offered to Giriraj (Govardhan hill); parikrama prasad.' },
      { region: 'ISKCON & Vaishnava temples', note: 'The Annakut “mountain of food” offered to Krishna and shared.' },
    ],
    foodByRegion: [
      { region: 'Braj & North India', note: 'Annakut dishes — kadhi, mixed sabzis, rice and milk sweets.' },
      { region: 'Maharashtra & Gujarat', note: 'New-year (Bali Pratipada) sweets — puran poli, shrikhand and other festive sweets.' },
    ],
    attireByRegion: [
      { region: 'Braj (Govardhan)', note: 'Traditional Vaishnava wear for the 21-km parikrama of the hill; comfortable for the long walk.' },
      { region: 'Rajasthan (Nathdwara)', note: 'Festive silk and bandhani for the spectacular Shrinathji Annakut darshan.' },
      { region: 'Maharashtra & Gujarat', note: 'New-year (Bali Pratipada) festive wear — paithani/nauvari and bandhani.' },
    ],
    dates2026: '10 November 2026 (day after Diwali)',
    dates2027: '30 October 2027',
    dates2028: '18 October 2028',
    dateNote: 'Govardhan Puja / Annakut is the Pratipada of the bright fortnight of Kartik — the day after Diwali. In Maharashtra and Gujarat it coincides with Bali Pratipada and the new year. Dates shift with Diwali.',
    mythology: 'The people of Braj used to worship Indra, the rain-god, with an elaborate annual offering. The young Krishna argued that they should instead honour Govardhan hill and the cows and forests that truly sustained them — and persuaded them to redirect the offering. Furious at being ignored, Indra unleashed a seven-day deluge to drown Braj. Krishna lifted the entire Govardhan hill on the little finger of his left hand, holding it aloft like an umbrella for seven days and nights until Indra, humbled, relented. In gratitude, devotees build a hill of food — the Annakut, “mountain of food” — and offer it to Krishna.',
    history: 'The Annakut tradition is especially grand in the Pushtimarg (Vallabha) sampradaya and at Nathdwara; the Govardhan parikrama in Braj is one of the most beloved pilgrimages of the Vaishnava year.',
    ritualSteps: [
      { when: 'Morning', step: 'Build a small Govardhan hill from cow-dung or food and worship it alongside Krishna.' },
      { when: 'Annakut', step: 'Prepare a grand array of dishes — dozens to hundreds — and offer the “mountain of food” to the Lord.' },
      { when: 'Parikrama', step: 'Perform parikrama (circumambulation) of Govardhan hill or its symbol.' },
      { when: 'Honour cattle', step: 'Decorate and worship cows and cattle in gratitude.' },
    ],
    regional: [
      { region: 'Govardhan (Braj)', note: 'Lakhs perform the 21-km Govardhan parikrama around the sacred hill.' },
      { region: 'Nathdwara (Rajasthan)', note: 'The Shrinathji Annakut — the most famous food-offering display in India, hundreds of dishes before the deity.' },
      { region: 'Vrindavan & Vaishnava temples', note: 'Spectacular Annakut displays and kirtan.' },
      { region: 'Maharashtra & Gujarat', note: 'Bali Pratipada and the new year; cows worshipped and Govardhan made from cow-dung.' },
    ],
    attire: ['Festive traditional wear (continuing from Diwali)', 'Women: silk sarees; Men: kurta-pyjama or dhoti-kurta', 'Bright, celebratory colours'],
    name: 'Govardhan Puja & Annakut',
    alsoKnown: 'Annakut; Padwa; Bali Pratipada',
    emoji: '⛰️',
    accent: '#EF6C00',
    deity: 'Lord Krishna (as Giridhari, lifter of Govardhan hill)',
    deityGroup: 'Vishnu & Avatars',
    deityNote: 'Celebrates Krishna lifting Mount Govardhan to shelter Braj from Indra’s storm; Annakut is the “mountain of food” offered in gratitude.',
    season: 'Autumn',
    months: [10, 11],
    whenText: 'October–November (first day of the bright fortnight of Kartik, the day after Diwali)',
    calendarBasis: 'Pratipada of Shukla paksha, Kartik',
    duration: '1 day',
    regionText: 'Braj (Govardhan, Mathura, Vrindavan), Nathdwara, and Krishna temples',
    significance:
      'Govardhan Puja commemorates the day the young Krishna lifted Mount Govardhan on his little finger to shelter the people and cattle of Braj from a week-long deluge sent by Indra — teaching them to honour nature and the land that sustains them rather than fear the proud gods. In gratitude, devotees build a hill of food — the Annakut, or “mountain of food,” sometimes hundreds of dishes — and offer it to Krishna. It falls the day after Diwali and, in Maharashtra and Gujarat, coincides with Bali Pratipada and the start of the new year.',
    howToCelebrate: [
      'Build a small Govardhan hill from cow-dung or food and worship it with Krishna.',
      'Prepare the Annakut — a grand array of dishes — and offer the “mountain of food” to the Lord.',
      'Perform parikrama (circumambulation) of Govardhan hill or its symbol.',
      'Honour and decorate cows and cattle in gratitude.',
    ],
    howCelebrated: [
      'Govardhan (Braj): lakhs perform the 21-km Govardhan parikrama around the sacred hill.',
      'Nathdwara (Shrinathji) and Vrindavan temples create spectacular Annakut displays of hundreds of dishes.',
      'ISKCON and Vaishnava temples everywhere hold grand Annakut offerings.',
      'Homes make Govardhan from cow-dung, worship cows, and begin the new year (Bali Pratipada) in the west.',
    ],
    food: ['Annakut — a “mountain” of dozens to hundreds of dishes', 'Kadhi and mixed sabzis', 'Milk sweets and pedha', 'Govardhan-themed rice-and-veg preparations'],
    prasad: ['Annakut offered to Krishna, then distributed', 'Makhan-mishri and tulsi', 'Panchamrit'],
    dance: [
      { name: 'Govardhan parikrama', note: 'The devotional circumambulation of the sacred hill — devotion in motion.' },
      { name: 'Raslila & samaj gayan', note: 'Braj devotional dance and song in Krishna’s honour.' },
    ],
    temples: [
      { name: 'Shrinathji Temple, Nathdwara', q: 'Nathdwara Shrinathji', place: 'Rajasthan — spectacular Annakut' },
      { name: 'Govardhan Hill (Giriraj)', q: 'Govardhan Giriraj parikrama', place: 'Braj — the 21-km parikrama' },
      { name: 'Banke Bihari Temple', slug: 'banke-bihari-temple', place: 'Vrindavan, Uttar Pradesh' },
    ],
    greeting: 'Jai Shri Krishna! Happy Annakut!',
    tip: 'Nathdwara’s Shrinathji Annakut is the most famous food-offering display in India. For the full Braj experience, do the Govardhan parikrama the day after Diwali.',
  },

  // ─────────────────────── DHANTERAS ───────────────────────
  {
    slug: 'dhanteras',
    foodByRegion: [
      {
        "region": "Tamil Nadu",
        "note": "In Tamil homes a herbal marundu (lehyam) is made a day or two before Deepavali and eaten first thing on Deepavali morning; some link it to Dhanatrayodashi and Dhanvantari, the god of medicine."
      }
    ],
    prasadByRegion: [
      {
        "region": "Maharashtra",
        "note": "Dry coriander seeds (dhane) lightly pounded with jaggery (gul) are offered as naivedya."
      },
      {
        "region": "Many regions",
        "note": "Offerings include suji sheera or halwa, almonds and other nuts, milk and sugar, and panchamrit (milk, curd, ghee, honey and sugar); some regions make banana or carrot sweets."
      }
    ],
    image: '/festivals/dhanteras.jpg',
    attireByRegion: [
      { region: 'North India', note: 'Festive new clothes to begin Diwali — sarees and suits for women, kurta-pyjama for men; gold bought and worn.' },
      { region: 'Gujarat & Rajasthan', note: 'Bandhani and brocade; traders dress well for the Lakshmi-Kubera and Chopda (ledger) worship.' },
      { region: 'Maharashtra', note: 'Traditional wear — nauvari sarees and kurta — for the evening Lakshmi puja and Yama Deepam.' },
    ],
    dates2026: '6 November 2026',
    dates2027: '27 October 2027',
    dates2028: '15 October 2028',
    dateNote: 'Dhanteras is the Trayodashi of the dark fortnight of Kartik — the first of the five days of Diwali, two days before Lakshmi Puja. Dates shift with Diwali.',
    mythology: 'Dhanteras marks the appearance of Lord Dhanvantari — the divine physician who rose from the churning of the ocean holding the pot of amrit, the patron deity of Ayurveda. It is also the day to welcome Lakshmi and Kubera, the treasurer of the gods, for the year ahead. A beloved legend tells of the young son of King Hima, fated to die of snakebite on the fourth day of his marriage; his clever wife kept him awake all night with stories and songs, and piled her gold ornaments and lit lamps at the door — so that when Yama came as a serpent, he was dazzled by the blaze and could not enter. The lamps (Yama Deepam) and the buying of gold trace to this tale.',
    history: 'Observed as National Ayurveda Day in honour of Dhanvantari, Dhanteras is also one of the biggest gold- and utensil-buying days of the Indian year, opening the Diwali festival.',
    ritualSteps: [
      { when: 'Daytime', step: 'Buy gold, silver or new metal utensils — a symbol of incoming prosperity.' },
      { when: 'Evening', step: 'Clean and light the home; draw Lakshmi’s footprints and rangoli at the entrance.' },
      { when: 'Pradosh kaal', step: 'Worship Lakshmi, Kubera and Dhanvantari for wealth and health.' },
      { when: 'After dusk', step: 'Light the Yama Deepam — a lamp for Yama — at the doorway, facing south, for protection from untimely death.' },
    ],
    regional: [
      { region: 'North & West India', note: 'Markets boom with gold, silver and utensil buying; homes and shops are cleaned and lit.' },
      { region: 'Trading communities', note: 'Businesses perform special Lakshmi–Kubera puja to open the festive financial season.' },
      { region: 'Ayurveda practitioners', note: 'Honour Dhanvantari; the day is marked as Ayurveda Day.' },
    ],
    attire: ['Festive traditional wear to begin Diwali', 'Women: bright sarees or suits; Men: kurta-pyjama', 'New clothes and gold jewellery are auspicious'],
    name: 'Dhanteras',
    alsoKnown: 'Dhanatrayodashi; Dhanvantari Trayodashi; Yama Deepam',
    emoji: '🪙',
    accent: '#F9A825',
    deity: 'Goddess Lakshmi, Lord Kubera & Lord Dhanvantari',
    deityGroup: 'Devi / Shakti',
    deityNote: 'Opens the five days of Diwali; worships Lakshmi and Kubera for prosperity and Dhanvantari (the physician of the gods) for health. “Dhan” = wealth.',
    season: 'Autumn',
    months: [10, 11],
    whenText: 'October–November (thirteenth day of the dark fortnight of Kartik, two days before Diwali)',
    calendarBasis: 'Trayodashi of Krishna paksha, Kartik',
    duration: '1 day',
    regionText: 'All of North & West India; the start of the Diwali festival',
    significance:
      'Dhanteras opens the five-day Diwali festival with the worship of wealth, prosperity and health. It honours Goddess Lakshmi and Kubera, the treasurer of the gods, and also marks the appearance of Lord Dhanvantari — the divine physician who arose from the churning of the ocean bearing the pot of amrit, and the patron deity of Ayurveda (hence it is also observed as National Ayurveda Day). Buying gold, silver or new utensils on this day is believed to invite ever-growing fortune, and lamps lit at the threshold welcome Lakshmi. The Yama Deepam lamp is lit at night to ward off untimely death.',
    howToCelebrate: [
      'Buy gold, silver, or new metal utensils — a symbol of incoming prosperity.',
      'Clean and light the home; draw Lakshmi’s footprints and rangoli at the entrance.',
      'Worship Lakshmi, Kubera and Dhanvantari in the evening (Pradosh kaal).',
      'Light the Yama Deepam — a lamp for Yama — at the doorway after dusk for protection.',
    ],
    howCelebrated: [
      'Markets boom with gold, silver and utensil buying — one of the biggest shopping days of the year.',
      'Homes and shops are cleaned, lit and decorated to welcome Lakshmi.',
      'Traders and businesses perform special Lakshmi–Kubera puja to open the festive season.',
      'Ayurveda practitioners honour Dhanvantari; the day is marked as Ayurveda Day.',
    ],
    food: ['Festive sweets and dry-fruit mithai', 'Besan and coconut ladoo', 'New-utensil first-use dishes', 'Prasad of batasha and sugar'],
    prasad: ['Coriander seeds (dhania) — a traditional Dhanteras offering', 'Sweets and coins offered to Lakshmi-Kubera', 'Kheel-batasha'],
    dance: [
      { name: 'Lamp-lighting & aarti', note: 'A home-and-market festival of lights and Lakshmi aarti rather than public dance.' },
    ],
    temples: [
      { name: 'Mahalaxmi Temple', q: 'Mahalaxmi Temple Mumbai', place: 'Mumbai — Lakshmi worship' },
      { name: 'Sri Venkateswara Temple', slug: 'tirumala-venkateswara-temple', place: 'Tirupati — prosperity darshan' },
      { name: 'Dhanvantari temples', q: 'Dhanvantari temple', place: 'Health & Ayurveda worship' },
    ],
    greeting: 'Shubh Dhanteras!',
    tip: 'Dhanteras is the most auspicious day of the year to buy gold or silver. Don’t forget the Yama Deepam lamp at the doorway after dusk — a lovely, lesser-known tradition.',
  },

  // ─────────────────────── BHAI DOOJ ───────────────────────
  {
    slug: 'bhai-dooj',
    prasadByRegion: [
      {
        "region": "Bengal (Bhai Phonta)",
        "note": "The sister marks her brother's forehead with sandalwood paste or curd; sweets such as sandesh and rasgulla are part of the celebration."
      },
      {
        "region": "Maharashtra and Goa (Bhau Beej)",
        "note": "Aarti and tilak are followed by a festive meal, with sweets such as basundi, shrikhand or basundi poori."
      },
      {
        "region": "Gujarat (Bhai Bij)",
        "note": "Brothers visit their sisters, who welcome them with tilak, aarti and home-cooked food; sweets such as mohanthal and kansar are linked to the day."
      },
      {
        "region": "Haryana and Uttar Pradesh",
        "note": "A dry coconut (gola) with a sacred thread tied along it is used during the brother's aarti."
      },
      {
        "region": "Nepal and Nepali-speaking communities (Bhai Tika)",
        "note": "Sisters apply a seven-coloured tika and give a garland of makhmali (Gomphrena globosa) flowers, with sweets, fruit and, among Nepali-speaking communities, sel roti."
      }
    ],
    image: '/festivals/bhai-dooj.jpg',
    foodByRegion: [
      { region: 'Maharashtra (Bhau Beej)', note: 'Basundi, puran poli and the brother’s favourite home-cooked meal.' },
      { region: 'Bengal (Bhai Phonta)', note: 'An elaborate feast and Bengali sweets after the tilak ritual.' },
      { region: 'North India', note: 'Kaju katli, ladoo and the brother’s favourite dishes.' },
    ],
    attireByRegion: [
      { region: 'North & West India', note: 'Festive traditional wear for the tilak ceremony — sarees and suits for sisters, kurta-pyjama for brothers.' },
      { region: 'Maharashtra (Bhau Beej)', note: 'Nauvari sarees and kurta for the aukshan and feast.' },
      { region: 'Bengal (Bhai Phonta)', note: 'New sarees for the elaborate kajal/sandal tilak ritual.' },
    ],
    dates2026: '11 November 2026',
    dates2027: '31 October 2027',
    dates2028: '19 October 2028',
    dateNote: 'Bhai Dooj is the Dwitiya of the bright fortnight of Kartik — the fifth and final day of Diwali, two days after Lakshmi Puja. Dates shift with Diwali.',
    mythology: 'The festival’s legend tells of Yama, the god of death, who had long neglected to visit his sister Yamuna. When at last he came to her home, she welcomed him with such love — a tilak, an aarti and a feast of his favourite foods — that the delighted Yama decreed that any brother who receives his sister’s tilak and hospitality on this day would be blessed with long life and freed from untimely death, and that on this day no one who honours the bond need fear him. Another account tells of Krishna visiting his sister Subhadra after slaying the demon Narakasura, and being honoured with a tilak.',
    history: 'Bhai Dooj (Bhau Beej in Maharashtra, Bhai Phonta in Bengal, Yama Dwitiya elsewhere) is the warm family close to the Diwali festival, a companion to Raksha Bandhan earlier in the year.',
    ritualSteps: [
      { when: 'The tilak', step: 'The sister applies a tilak (with ceremonial rice, and an aukshan/aarti) on the brother’s forehead.' },
      { when: 'The blessing', step: 'She prays for his long life and wellbeing; he offers a gift in return.' },
      { when: 'The feast', step: 'The family shares a festive meal of the brother’s favourite foods.' },
      { when: 'Bhai Phonta (Bengal)', step: 'A sandalwood/kajal tilak is applied with an elaborate ritual chant for the brother’s long life.' },
    ],
    regional: [
      { region: 'North & West India', note: 'Brothers visit their sisters’ homes for the tilak and a special meal; sweets and gifts are exchanged.' },
      { region: 'Bengal (Bhai Phonta)', note: 'An especially elaborate ritual with chants for the brother’s long life.' },
      { region: 'Mathura (Vishram Ghat)', note: 'A brother and sister bathing together in the Yamuna on Bhai Dooj is an auspicious old tradition (Yama–Yamuna).' },
    ],
    attire: ['Festive traditional wear', 'Women: bright sarees or suits; Men: kurta-pyjama', 'A warm, family-centred festival'],
    name: 'Bhai Dooj',
    alsoKnown: 'Bhau Beej; Bhai Phonta; Yama Dwitiya; Bhatru Dwitiya',
    emoji: '🫅',
    accent: '#AD1457',
    deity: 'Lord Yama & Yamuna (the brother–sister deities)',
    deityGroup: 'Multi-faith',
    deityNote: 'The sibling festival that closes Diwali; rooted in Yamuna welcoming her brother Yama, who blessed that any brother honoured by his sister this day would be freed from untimely death.',
    season: 'Autumn',
    months: [10, 11],
    whenText: 'October–November (second day of the bright fortnight of Kartik, two days after Diwali)',
    calendarBasis: 'Dwitiya of Shukla paksha, Kartik',
    duration: '1 day',
    regionText: 'All of North, West & East India (Bhai Phonta in Bengal)',
    significance:
      'Bhai Dooj, the final day of the Diwali festival, celebrates the bond between brothers and sisters — a companion to Raksha Bandhan. Its legend tells of Yamuna, who lovingly welcomed her brother Yama, the god of death, to her home and honoured him with a tilak and a feast; so pleased was Yama that he decreed any brother who receives his sister’s tilak and hospitality on this day would be blessed with long life and freed from untimely death. Sisters pray for their brothers’ long life and prosperity, and brothers vow to protect and cherish their sisters.',
    howToCelebrate: [
      'The sister applies a tilak (often with ceremonial rice and a special aukshan/aarti) on the brother’s forehead.',
      'She prays for his long life and wellbeing; he offers a gift in return.',
      'The family shares a festive meal of the brother’s favourite foods.',
      'In Bengal (Bhai Phonta), a sandalwood/kajal tilak is applied with elaborate ritual and chant.',
    ],
    howCelebrated: [
      'Brothers visit their sisters’ homes for the tilak and a special meal.',
      'Maharashtra (Bhau Beej) and the North celebrate with sweets and gifts.',
      'Bengal’s Bhai Phonta is especially elaborate, with ritual chants for the brother’s long life.',
      'A warm family festival closing the Diwali season.',
    ],
    food: ['The brother’s favourite home-cooked feast', 'Basundi/puran poli (Maharashtra)', 'Sweets — kaju katli, ladoo', 'Bengali sweets for Bhai Phonta'],
    prasad: ['Tilak with rice and roli', 'Sweets exchanged', 'Aukshan offerings'],
    dance: [
      { name: 'A family ritual festival', note: 'Celebrated through the tilak ceremony and feasting rather than public dance.' },
    ],
    temples: [
      { name: 'Vishram Ghat, Mathura (Yama–Yamuna)', q: 'Vishram Ghat Mathura', place: 'Mathura — bathe with sibling at the Yamuna' },
      { name: 'Yamunotri', q: 'Yamunotri temple', place: 'Uttarakhand — source of the Yamuna' },
    ],
    greeting: 'Happy Bhai Dooj!',
    tip: 'A gentle family festival. At Mathura’s Vishram Ghat, a brother and sister bathing together in the Yamuna on Bhai Dooj is an especially auspicious old tradition.',
  },

  // ─────────────────────── ANANTA CHATURDASHI ───────────────────────
  {
    slug: 'ananta-chaturdashi',
    foodByRegion: [
      {
        "region": "Vaishnava households (Anant Vrat)",
        "note": "Fourteen puris and fourteen malpua are placed on a board marked with fourteen kumkum lines, with a bowl of panchamrit. Many keep a fast and break it with sattvic food; some take fruit and milk."
      },
      {
        "region": "Gharge and anarase (vrat katha)",
        "note": "Fried gharge (gharga) and anarase are prepared for the vow, and half are given to Brahmins, according to a Gujarati retelling."
      },
      {
        "region": "Maharashtra (Ganeshotsav)",
        "note": "Ukadiche modak (steamed rice-flour dumplings filled with coconut and jaggery) are the best-known naivedya for Ganesha; offerings vary with local food culture."
      },
      {
        "region": "Bihar, eastern Uttar Pradesh and parts of Nepal",
        "note": "The panchamrit in the Anant puja represents the Kshira Sagara (Ocean of Milk) on which Vishnu rests as Ananta."
      }
    ],
    attireByRegion: [
      {
        "region": "Vaishnava households",
        "note": "The Anant sutra, a kumkum-coloured thread with fourteen knots, is tied on the arm after the puja: the right arm for men and the left for women."
      }
    ],
    prasadByRegion: [
      {
        "region": "Vaishnava households",
        "note": "Panchamrit (milk, curd, jaggery, honey and ghee), the fourteen puris and malpua, coconuts, bananas and dry fruits are offered to Vishnu. Sources differ on how long the thread is worn, from a day to fourteen days or a year, depending on custom."
      }
    ],
    image: '/festivals/ananta-chaturdashi.jpg',
    dates2026: '25 September 2026',
    dates2027: '14 September 2027',
    dates2028: '2 September 2028',
    dateNote: 'Ananta Chaturdashi is the Chaturdashi of the bright fortnight of Bhadrapada — the tenth and final day of Ganeshotsav. Dates shift across August–September.',
    mythology: 'The day carries two observances. The Anant Vrat worships Vishnu in his infinite, eternal form as Ananta, reclining on the thousand-hooded serpent Shesha upon the cosmic ocean; devotees tie a fourteen-knotted sacred thread (the anant) for protection and prosperity. The Mahabharata tells that when the Pandavas lost everything, Krishna advised Yudhishthira to observe the Anant Vrat, by which they regained their kingdom and fortune. The same day is the climax of Ganeshotsav, when Lord Ganesha, hosted for ten days, is given a joyous farewell and immersed (visarjan).',
    history: 'The grand Ganesh visarjan processions of Maharashtra reach their peak on Ananta Chaturdashi; the Anant Vrat is observed in Vaishnava households, and the period overlaps the Jain Das Lakshana.',
    ritualSteps: [
      { when: 'Anant Vrat', step: 'Worship Vishnu-Ananta and tie the fourteen-knotted anant thread (red or yellow) on the arm: the right for men, the left for women.' },
      { when: 'Offering', step: 'Offer fourteen of each item (puris, sweets, fruit) reflecting the fourteen worlds.' },
      { when: 'Ganeshotsav finale', step: 'Perform the final aarti and carry Ganesha in procession for visarjan.' },
      { when: 'Visarjan', step: 'Immerse the idol in water with prayers for the Lord’s swift return next year.' },
    ],
    regional: [
      { region: 'Mumbai & Maharashtra', note: 'Millions join the grand Ganesh visarjan processions to the sea and lakes — the festival’s spectacular climax.' },
      { region: 'Vaishnava households', note: 'The Anant Vrat observed with the 14-knot thread and Vishnu puja.' },
      { region: 'Jain community', note: 'This period overlaps the Das Lakshana observances.' },
    ],
    attire: ['Festive traditional wear for visarjan', 'Women: nauvari/paithani or silk sarees; Men: kurta with pheta or dhoti-kurta', 'The anant thread worn on the arm after the vrat'],
    name: 'Ananta Chaturdashi',
    alsoKnown: 'Anant Chaudas; Anant Vrat; Ganesh Visarjan day',
    emoji: '🧵',
    accent: '#283593',
    deity: 'Lord Vishnu (as Ananta); Lord Ganesha',
    deityGroup: 'Vishnu & Avatars',
    deityNote: 'The Anant Vrat worships Vishnu in his infinite (Ananta) form, reclining on the serpent Shesha; it is also the day of the grand Ganesh visarjan.',
    season: 'Monsoon',
    months: [8, 9],
    whenText: 'August–September (fourteenth day of the bright fortnight of Bhadrapada)',
    calendarBasis: 'Chaturdashi of Shukla paksha, Bhadrapada — the tenth day of Ganeshotsav',
    duration: '1 day',
    regionText: 'Maharashtra (Ganesh visarjan), and Vishnu temples for the Anant Vrat',
    significance:
      'Ananta Chaturdashi carries two great observances. It is the day of the Anant Vrat — the worship of Lord Vishnu in his infinite, eternal form as Ananta, who reclines upon the thousand-hooded serpent Shesha on the cosmic ocean; devotees tie a sacred fourteen-knotted thread (the anant) for protection and prosperity, a vow said in the Mahabharata to have restored the Pandavas’ fortunes. It is also the tenth and final day of Ganeshotsav, when Lord Ganesha is given a joyous, emotional farewell and immersed (visarjan) with the cry of “Ganpati Bappa Morya, pudhchya varshi lavkar ya.”',
    howToCelebrate: [
      'For the Anant Vrat: worship Vishnu-Ananta and tie the fourteen-knotted anant thread (red/yellow) on the arm.',
      'Offer fourteen of each item (fruits, sweets, puris) reflecting the fourteen worlds.',
      'For Ganeshotsav: perform the final aarti and carry Ganesha in procession for visarjan.',
      'Immerse the idol in water with prayers for his swift return next year.',
    ],
    howCelebrated: [
      'Mumbai & Maharashtra: millions join the grand Ganesh visarjan processions to the sea and lakes — the festival’s spectacular climax.',
      'Vaishnava households observe the Anant Vrat with the sacred thread and Vishnu puja.',
      'Dhol-tasha troupes, dancing and emotional farewells fill the streets.',
      'Jains observe this period as part of the Paryushan/Das Lakshana season.',
    ],
    food: ['Fourteen-item offerings (puris, sweets, fruit)', 'Modak (final Ganesh offering)', 'Gharge/puran poli', 'Satvik vrat food'],
    prasad: ['The anant (14-knotted) sacred thread', 'Modak and fourteen-fold offerings', 'Tulsi and panchamrit'],
    dance: [
      { name: 'Dhol-Tasha & visarjan processions', note: 'Thunderous drum troupes and dancing accompany Ganesha’s farewell to the water.' },
    ],
    temples: [
      { name: 'Siddhivinayak Temple', slug: 'siddhivinayak-temple', place: 'Mumbai — visarjan day' },
      { name: 'Jagannath Temple', slug: 'jagannath-temple-puri', place: 'Puri — Vishnu/Ananta worship' },
      { name: 'Vishnu / Ananta Padmanabha temples', q: 'Padmanabhaswamy Thiruvananthapuram', place: 'Anant Vrat darshan' },
    ],
    greeting: 'Ganpati Bappa Morya! / Jai Ananta!',
    tip: 'Mumbai’s Ganesh visarjan on Ananta Chaturdashi (Girgaum Chowpatty) is one of India’s great street spectacles. For the Anant Vrat, a Vishnu temple and the 14-knot thread are the heart of the day.',
  },

  // ─────────────────────── TEEJ ───────────────────────
  {
    slug: 'teej',
    prasadByRegion: [
      {
        "region": "Rajasthan and Punjab (Hariyali Teej)",
        "note": "Ghevar is the festival sweet of Rajasthan and is also made in parts of Punjab. It is part of the sindhara gifts a mother sends to a married daughter."
      },
      {
        "region": "Haryana",
        "note": "For the baya offering, a variety of foodstuffs is placed on a thaali at a decorated chowk with an image or idol of Parvati."
      },
      {
        "region": "Bhojpuri-speaking areas, Bihar and eastern UP",
        "note": "Thekua and pidukia are prepared. In eastern UP, Bihar and Jharkhand women make small clay idols of Shiva, Gauri, Ganesh and Kartikeya, offer sweets and fruit, and immerse the idols in water afterwards."
      },
      {
        "region": "Kajari Teej (UP, MP, parts of Rajasthan)",
        "note": "Women worship the neem tree and break the fast with sattu."
      },
      {
        "region": "Hartalika Teej (Bihar, UP, parts of Rajasthan)",
        "note": "Sweets, fruit and vegetables are offered to Parvati after a waterless fast."
      }
    ],
    image: '/festivals/teej.jpg',
    foodByRegion: [
      { region: 'Rajasthan', note: 'Ghevar — the monsoon-Teej sweet — with feni and malpua.' },
      { region: 'UP & Bihar', note: 'Malpua, kheer and sattu-based treats after the fast.' },
      { region: 'Nepal', note: 'A grand pre-fast meal (dar) the night before the Hartalika nirjala fast.' },
    ],
    attireByRegion: [
      { region: 'Rajasthan', note: 'Green lehariya and bandhani ghagra-choli or sarees with heavy traditional jewellery and mehndi; the Teej Mata procession finery in Jaipur.' },
      { region: 'UP & Bihar', note: 'Green sarees and suits, green-and-red glass bangles, mehndi, and the swing (jhula) celebrations.' },
      { region: 'Nepal & border regions', note: 'Women wear red (wedding-red) sarees for Teej, gathering at Pashupatinath.' },
    ],
    dates2026: 'Hariyali Teej 15 Aug 2026; Hartalika Teej ~14 Sep 2026',
    dates2027: 'Hariyali Teej 4 Aug 2027; Hartalika Teej ~3 Sep 2027',
    dates2028: 'Hariyali Teej 24 July 2028; Hartalika Teej 22 August 2028',
    dateNote: 'Teej is a cluster: Hariyali Teej (Shravana Shukla Tritiya), Kajari Teej, and Hartalika Teej (Bhadrapada Shukla Tritiya). The strict nirjala fast is for Hartalika Teej. Dates shift across July–September.',
    mythology: 'Teej celebrates the reunion of Goddess Parvati with Lord Shiva. Parvati, determined to win Shiva as her husband, performed penance across a hundred and eight births; in her final birth she fasted severely by a river, where (in the Hartalika story) her friends carried her away (harit = carried, aalika = friend) and hid her so her father could not marry her to Vishnu against her wish. Moved by her devotion, Shiva accepted her. Married women fast and pray for their husbands’ long life, and unmarried girls for a good husband, honouring Parvati as the model of devotion and the giver of marital bliss.',
    history: 'Teej is a women’s monsoon festival, grandest in Rajasthan, where the Goddess (Teej Mata) is carried in royal procession, and widely observed across North India and Nepal.',
    ritualSteps: [
      { when: 'Preparation', step: 'Apply mehndi, wear green and the sixteen adornments (solah shringar).' },
      { when: 'The fast', step: 'Observe the Teej fast — Hartalika Teej is a strict nirjala (waterless) fast for the husband’s long life.' },
      { when: 'Worship', step: 'Worship a clay Parvati–Shiva (and, in Hartalika, their sand images); hear the Teej katha.' },
      { when: 'Celebration', step: 'Swing on flower-decked jhulas and sing traditional Teej songs with other women.' },
    ],
    regional: [
      { region: 'Rajasthan (Jaipur)', note: 'The royal Teej procession of Goddess Parvati (Teej Mata) through the old city is famous.' },
      { region: 'UP, Bihar & Haryana', note: 'Women gather for swings, mehndi, song and the collective katha.' },
      { region: 'Nepal', note: 'Teej is celebrated grandly by red-clad women, with worship at Pashupatinath.' },
    ],
    attire: ['Green is the colour of Teej — sarees, suits and bangles in green', 'Mehndi and full solah shringar', 'Married women often wear red-and-green; brides their wedding finery', 'Lahariya and bandhani prints in Rajasthan'],
    name: 'Teej',
    alsoKnown: 'Hariyali Teej; Hartalika Teej; Kajari Teej',
    emoji: '🌿',
    accent: '#2E7D32',
    deity: 'Goddess Parvati & Lord Shiva',
    deityGroup: 'Devi / Shakti',
    deityNote: 'Celebrates the reunion of Parvati and Shiva — Parvati won Shiva as her husband through severe penance; the festival of monsoon, marital devotion and the Goddess.',
    season: 'Monsoon',
    months: [7, 8, 9],
    whenText: 'July–September (Hariyali Teej in Shravana; Hartalika Teej in Bhadrapada)',
    calendarBasis: 'Tritiya of the bright fortnight — Shravana (Hariyali) and Bhadrapada (Hartalika)',
    duration: '1 day (festivities over the monsoon)',
    regionText: 'Rajasthan, UP, Bihar, Haryana, Nepal and North India',
    significance:
      'Teej is a cluster of monsoon festivals celebrating Goddess Parvati and her union with Lord Shiva — won, legend says, through penance across a hundred and eight births, making Parvati the model of devotion and the bestower of marital bliss. Married women fast and pray for the long life of their husbands and a happy married life; unmarried girls pray for a good husband. Falling in the green, rain-washed monsoon, it is a festival of swings (jhula), henna, song and the colour green — a joyous women’s festival across North India, grandest in Rajasthan.',
    howToCelebrate: [
      'Observe the Teej fast (Hartalika Teej is a strict nirjala fast) and worship Shiva and Parvati.',
      'Apply mehndi, wear green and the sixteen adornments (solah shringar).',
      'Swing on flower-decked jhulas and sing traditional Teej songs.',
      'Worship a clay Parvati–Shiva and hear the Teej katha.',
    ],
    howCelebrated: [
      'Rajasthan (Jaipur): the royal Teej procession of Goddess Parvati (Teej Mata) through the old city is famous.',
      'Women gather for swings, mehndi, song and dance in gardens and courtyards.',
      'Hartalika Teej sees married women keep a demanding waterless fast for their husbands.',
      'Nepal celebrates Teej grandly with red-clad women at Pashupatinath.',
    ],
    food: ['Ghewar (the monsoon-Teej sweet)', 'Malpua and kheer', 'Sattu and seasonal treats', 'Festive thali after the fast'],
    prasad: ['Offerings to Shiva–Parvati', 'Mehndi, bangles and green chunri to the Goddess', 'Ghewar and sweets'],
    dance: [
      { name: 'Ghoomar & folk dance (Rajasthan)', note: 'Women’s folk dances and swing-songs define the Teej celebration.' },
      { name: 'Jhula (swing) & Teej geet', note: 'Decorated swings and traditional monsoon songs.' },
    ],
    temples: [
      { name: 'Shiva–Parvati / Gauri temples', q: 'Parvati temple', place: 'Across North India' },
      { name: 'Jaipur (Teej Mata procession)', q: 'Jaipur temple', place: 'Rajasthan — the royal Teej' },
      { name: 'Pashupatinath', q: 'Pashupatinath temple', place: 'Kathmandu, Nepal' },
    ],
    greeting: 'Happy Teej! Hariyali Teej ki shubhkamnayein!',
    tip: 'Jaipur’s Teej procession is the showpiece of the festival. If fasting for Hartalika Teej, note it is traditionally a strict waterless (nirjala) fast.',
  },

  // ─────────────────────── VISHWAKARMA PUJA ───────────────────────
  {
    slug: 'vishwakarma-puja',
    foodByRegion: [
      {
        "region": "West Bengal",
        "note": "Special feasts are arranged for the occasion, including at workplaces."
      },
      {
        "region": "Jharkhand and Bihar (Ranchi, Jamshedpur, Dhanbad, Patna)",
        "note": "Factories and industrial belts hold community feasts, cultural programmes and prize distributions."
      }
    ],
    prasadByRegion: [
      {
        "region": "Eastern India (Bengal, Jharkhand, Assam, Odisha)",
        "note": "Fresh fruit is offered to the deity at the puja, and the idol is immersed in water at the end of the festival."
      }
    ],
    image: '/festivals/vishwakarma-puja.jpg',
    dates2026: '17 September 2026',
    dates2027: '17 September 2027',
    dates2028: '16 September 2028 (confirm locally)',
    dateNote: 'Vishwakarma Puja is largely solar — tied to Kanya (Bhadra) Sankranti, the Sun’s entry into Virgo — so it falls on or around 17 September most years, unlike the lunar festivals.',
    mythology: 'Lord Vishwakarma is the divine architect and master craftsman of the gods — the maker of the celestial cities and palaces, the flying vimanas and chariots, Indra’s Vajra (thunderbolt), the Sudarshana Chakra, the city of Dwarka for Krishna, Lanka for the gods before Ravana, and even the wooden forms of the Jagannath deities at Puri. Born of Brahma’s creative power, he is the patron of all who build and create — engineers, architects, smiths, weavers, mechanics and artisans — the embodiment of craftsmanship and the skill by which the material world is shaped.',
    history: 'Vishwakarma Puja became a major workplace festival with industrialisation, especially in eastern India, where factories, workshops and artisan communities honour the deity and the tools of their trade.',
    ritualSteps: [
      { when: 'Morning', step: 'Clean and decorate the workplace, factory, workshop or tools.' },
      { when: 'Worship', step: 'Install and worship Vishwakarma’s image alongside the machines and instruments of the trade.' },
      { when: 'The offering', step: 'Offer flowers, sweets and a ritual aarti to the tools; refrain from using them during the puja.' },
      { when: 'Celebration', step: 'Share prasad with co-workers; kite-flying marks the day in Bengal and the East.' },
    ],
    regional: [
      { region: 'West Bengal, Odisha & Jharkhand', note: 'Factories, workshops, garages and offices install Vishwakarma idols and hold puja; kite-flying fills the sky.' },
      { region: 'Industrial & artisan centres', note: 'Tools, vehicles and machinery are garlanded and worshipped; work pauses for the day.' },
      { region: 'Across India', note: 'Craftsmen, drivers, mechanics and engineers honour their trade and livelihood.' },
    ],
    attire: ['A workplace festival — ordinary or light festive wear', 'Many workers wear new or clean clothes for the puja'],
    name: 'Vishwakarma Puja',
    alsoKnown: 'Vishwakarma Jayanti; Bhadra Sankranti',
    emoji: '🛠️',
    accent: '#5E35B1',
    deity: 'Lord Vishwakarma (the divine architect & engineer of the gods)',
    deityGroup: 'Other deities',
    deityNote: 'Worship of Vishwakarma, the celestial craftsman who built the cities, chariots and weapons of the gods — the patron deity of artisans, engineers and workers.',
    season: 'Autumn',
    months: [9],
    whenText: 'Around 17 September (Kanya/Bhadra Sankranti)',
    calendarBasis: 'Mostly solar — the Sun’s entry into Kanya (Virgo); a largely fixed-date festival',
    duration: '1 day',
    regionText: 'West Bengal, Odisha, Jharkhand, Bihar, Assam — industrial & artisan centres',
    significance:
      'Vishwakarma Puja honours Lord Vishwakarma, the divine architect and master craftsman of the gods — the maker of the celestial palaces, the flying chariots, Indra’s thunderbolt, Krishna’s Dwarka and the gods’ weapons. He is the patron deity of all who build and create: engineers, architects, mechanics, artisans, weavers, smiths and factory workers. On this day, workers honour the tools, machines and instruments of their trade, worshipping them as the means by which creation and livelihood flow, and praying for skill, safety and prosperity in their work.',
    howToCelebrate: [
      'Clean and decorate the workplace, factory, workshop or tools.',
      'Worship Vishwakarma’s image alongside the machines and instruments of the trade.',
      'Offer flowers, sweets and a ritual aarti to the tools; refrain from using them during the puja.',
      'Share prasad with co-workers; kite-flying marks the day in some regions.',
    ],
    howCelebrated: [
      'Factories, workshops, garages and offices across eastern India install Vishwakarma idols and hold puja.',
      'Tools, vehicles and machinery are garlanded and worshipped; work pauses for the day.',
      'Bengal and Jharkhand see kite-flying and community pandals.',
      'Artisan and industrial communities celebrate their craft and livelihood.',
    ],
    food: ['Khichuri and labra (Bengal community bhog)', 'Sweets — boondi, jalebi', 'Fruits and festive prasad', 'Shared workplace meals'],
    prasad: ['Offerings placed on the tools and machines', 'Khichuri bhog', 'Sweets and fruit'],
    dance: [
      { name: 'Community pandal celebrations', note: 'Workplace and community gatherings with music; kite-flying in parts of the East.' },
    ],
    temples: [
      { name: 'Vishwakarma temples', q: 'Vishwakarma temple', place: 'Artisan & industrial centres' },
      { name: 'Workplaces & workshops', q: 'temple near me', place: 'Observed at the place of work' },
    ],
    greeting: 'Happy Vishwakarma Puja!',
    tip: 'This is a workplace festival — the most authentic place to see it is a factory, workshop or garage in Bengal, Odisha or Jharkhand, where the tools of every trade are worshipped.',
  },

  // ─────────────────────── CHETI CHAND ───────────────────────
  {
    slug: 'cheti-chand',
    foodByRegion: [
      {
        "region": "Sindhi households (India and diaspora)",
        "note": "Tahiri (also tairi), a sweet yellow rice dish, is the signature festive dish, with black chana offered alongside."
      },
      {
        "region": "Community gatherings",
        "note": "Sai bhaji and other Sindhi dishes are shared after the puja."
      }
    ],
    attireByRegion: [
      {
        "region": "Sindhi communities",
        "note": "Families wear clean, preferably new, traditional clothes on the morning of the festival; processions are described as colourful with traditional dress."
      },
      {
        "region": "Ajmer, Jaipur, Udaipur and Mumbai",
        "note": "Shobha Yatras held in these cities feature participants in traditional attire."
      }
    ],
    prasadByRegion: [
      {
        "region": "Home Bahrana Sahib",
        "note": "A kalash with a coconut on top, covered with cloth and decorated with flowers and leaves, stands with a lamp (jyot), sugar candy (misri), cardamom (fota), fruit, akha and a murti of Jhulelal. After worship it is carried to a river or lake and immersed."
      },
      {
        "region": "Sindhi households",
        "note": "Akha, a sweet of rice, ghee, sugar and flour, is the main offering to Jhulelal; tahiri is also shared as prasad."
      }
    ],
    image: '/festivals/cheti-chand.jpg',
    dates2026: '20 March 2026 (the day after Ugadi)',
    dates2027: '8 April 2027',
    dates2028: '28 March 2028',
    dateNote: 'Cheti Chand is the Dwitiya of the bright fortnight of Chaitra — the day after Ugadi/Gudi Padwa — and marks the Sindhi new year. Dates shift across March–April.',
    mythology: 'Cheti Chand celebrates the birth of Jhulelal (also called Uderolal), the patron deity of the Sindhi community, revered as an incarnation of Varuna, the god of water. Legend tells that a tyrant named Mirkhshah threatened to force the Sindhi Hindus to convert to his faith. The community prayed for forty days (Chaliho) to the river Indus (Sindhu); Varuna answered, and was born as the child Uderolal at Nasarpur, who grew to confront the tyrant — appearing as a youth, an old man, and a mighty warrior on horseback with waters rising at his command — until Mirkhshah relented and granted the Sindhis freedom of faith.',
    history: 'Cheti Chand is the most important festival of Sindhi identity and heritage, carrying the memory of the community’s roots by the Indus; it is celebrated by Sindhis across India and the world as their new year.',
    ritualSteps: [
      { when: 'Worship', step: 'Worship Jhulelal and prepare the Baharana Sahib — a thali with a lit diya (jyot), water, sweets, a coconut and crystallised sugar.' },
      { when: 'The procession', step: 'Take out the Bahrana Sahib in a grand procession (Chetichand Mela) to a river or the sea.' },
      { when: 'Offering to water', step: 'Float lamps and offer the Baharana to the water in Jhulelal’s honour.' },
      { when: 'Celebration', step: 'Sing the palav (praise of Jhulelal), share Sindhi festive food, and exchange new-year greetings.' },
    ],
    regional: [
      { region: 'Sindhi communities', note: 'Grand processions (Bahrana Sahib) to a river or sea with music, Chhej dance and Jhulelal bhajan.' },
      { region: 'Temples & community halls', note: 'Special Jhulelal puja and bhajan gatherings.' },
      { region: 'Worldwide diaspora', note: 'Celebrated wherever Sindhis live, as a festival of heritage, music and cuisine.' },
    ],
    attire: ['Sindhi traditional festive wear in bright colours', 'Women: colourful sarees or lehengas with Sindhi embroidery and mirror-work', 'Men: kurta-pyjama', 'New clothes for the new year'],
    name: 'Cheti Chand',
    alsoKnown: 'Jhulelal Jayanti; Sindhi New Year',
    emoji: '🌊',
    accent: '#0277BD',
    deity: 'Lord Jhulelal (Uderolal) — revered as an incarnation of Varuna, the water deity',
    deityGroup: 'Other deities',
    deityNote: 'Celebrates the birth of Jhulelal, the patron saint-deity of the Sindhi community, worshipped as an avatar of Varun Dev (the god of water); marks the Sindhi new year.',
    season: 'Spring',
    months: [3, 4],
    whenText: 'March–April (second day of the bright fortnight of Chaitra, the day after Ugadi)',
    calendarBasis: 'Dwitiya of Shukla paksha, Chaitra',
    duration: '1 day',
    regionText: 'Sindhi communities across India (and worldwide)',
    significance:
      'Cheti Chand marks the Sindhi new year and the birth of Jhulelal (also called Uderolal), the beloved patron deity of the Sindhi people, revered as an incarnation of Varuna, the god of water. Legend tells that when a tyrant threatened to force the Sindhi Hindus to convert, they prayed to the Indus (Sindhu) river, and Varuna was born as Jhulelal to protect their faith and freedom. The festival celebrates community identity, faith and the life-giving power of water; the river and the diya floated upon it are central to its worship.',
    howToCelebrate: [
      'Worship Jhulelal and offer the Baharana Sahib — a thali with a lit diya, water, sweets and a coconut.',
      'Float lamps on a river or water body in Jhulelal’s honour.',
      'Hold community prayers and sing the praise of Jhulelal (palav).',
      'Begin the new year with new clothes, feasting and good wishes.',
    ],
    howCelebrated: [
      'Sindhi communities take out grand processions (Bahrana Sahib) to a river or sea with music and dance.',
      'Temples and community halls hold special Jhulelal puja and bhajan.',
      'Families prepare festive Sindhi dishes and exchange new-year greetings.',
      'A celebration of Sindhi heritage, music and cuisine.',
    ],
    food: ['Sindhi festive dishes — tahiri (sweet rice), sai bhaji', 'Koki and Sindhi sweets', 'Lola and mitho lolo', 'Prasad of sweets and coconut'],
    prasad: ['Baharana Sahib (diya, water, coconut, sweets)', 'Akha (rice & sugar) offering', 'Floated lamps on the water'],
    dance: [
      { name: 'Chhej (Sindhi stick dance)', note: 'Energetic Sindhi folk dance performed in the Cheti Chand processions.' },
      { name: 'Jhulelal bhajan & palav', note: 'Devotional songs in praise of Jhulelal.' },
    ],
    temples: [
      { name: 'Jhulelal temples', q: 'Jhulelal temple', place: 'Sindhi community temples' },
      { name: 'Riverfront processions', q: 'temple near me', place: 'Bahrana Sahib to a river or sea' },
    ],
    greeting: 'Cheti Chand jyon lakh lakh wadhayun! / Jhulelal Bedo Paar!',
    tip: 'Cheti Chand is the day to experience Sindhi culture — the Bahrana Sahib procession to the water, with Chhej dancing and Jhulelal bhajans, is its colourful heart.',
  },

  // ─────────────────────── PARYUSHAN ───────────────────────
  {
    slug: 'paryushan',
    foodByRegion: [
      {
        "region": "All Jain communities",
        "note": "Potatoes, onions, garlic, carrots and other root vegetables are avoided, all food and water stop before sunset, and water is boiled and drunk only in daylight. Fasts range from upvas (no food, usually only boiled water), ekasana (one meal) and biyasana (two meals) to ayambil (one plain meal without oil, ghee, milk products or sweets)."
      },
      {
        "region": "Gujarat",
        "note": "Gujarati Jain households cook dishes such as gathiya nu shaak, papad nu shaak, moong vadi nu shaak and chana dhokli nu shaak, with sweets like mohanthal, sukhdi, lapsi and magaj."
      },
      {
        "region": "Rajasthan",
        "note": "Dried-vegetable dishes such as gatte ki sabzi and panchkuta (made from dried ker, sangri and dried mango), pakodewali kadhi, and sweets such as churma laddoo and moong dal halwa."
      },
      {
        "region": "Fast-breaking (parna)",
        "note": "Those who complete a long fast break it with a very simple first meal, and friends and family often feed them to honour the achievement."
      }
    ],
    attireByRegion: [
      {
        "region": "All Jain communities",
        "note": "White or plain clothing is advised during the eight days as far as possible, and bright or printed clothes are avoided; white makes tiny creatures easier to see, in keeping with non-violence."
      }
    ],
    prasadByRegion: [
      {
        "region": "Jain practice",
        "note": "The shared meal of Paryushan is the parna that ends a fast, when those who complete a long fast are fed by friends and loved ones, and the day of Samvatsari closes with forgiveness asked of all beings."
      }
    ],
    image: '/festivals/paryushan.jpg',
    dates2026: 'Svetambar 8–15 Sep 2026 (Samvatsari 15 Sep); Digambar Das Lakshan 16–25 Sep 2026',
    dates2027: '~late August – early September 2027 (confirm with your tradition)',
    dateNote: 'Paryushan falls during Bhadrapada, in the monsoon Chaturmas. Svetambaras observe 8 days ending on Samvatsari; Digambaras observe 10 days (Das Lakshana). Dates shift across August–September each year.',
    mythology: 'Paryushan is less about a single legend than about turning inward. For Svetambaras, the heart of the festival is the recitation of the Kalpa Sutra, which narrates the lives of Mahavira and the Tirthankaras and the fourteen auspicious dreams of Mahavira’s mother. For Digambaras, the ten days (Das Lakshana) each honour one of the ten supreme virtues (dharma): forgiveness, humility, straightforwardness, contentment, truth, self-restraint, austerity, renunciation, non-attachment and celibacy. The purpose is to shed accumulated karma and advance the soul toward liberation.',
    history: 'Paryushan is the holiest festival of Jainism, observed during the monsoon retreat when ascetics stay in one place. Its culmination, Samvatsari (Kshamavani), is the day of universal forgiveness — among the most beautiful observances in any faith.',
    ritualSteps: [
      { when: 'Fasting', step: 'Observe fasts ranging from a single daily meal to complete multi-day fasts (upvaas, atthai); the community honours those who complete long austerities.' },
      { when: 'Scripture', step: 'Hear the Kalpa Sutra (Svetambar) or reflect on the ten virtues each day (Das Lakshana, Digambar).' },
      { when: 'Pratikraman', step: 'Perform pratikraman — honest repentance and review of one’s conduct.' },
      { when: 'Samvatsari / Kshamavani', step: 'On the final day, seek and grant forgiveness from all beings with the words “Micchami Dukkadam” — letting go of every grievance.' },
    ],
    regional: [
      { region: 'Gujarat & Rajasthan', note: 'Large Jain communities observe with daily discourses, fasting and collective worship.' },
      { region: 'Maharashtra & Karnataka', note: 'Temple discourses, long fasts, and the exchange of forgiveness on Samvatsari.' },
      { region: 'Jain tirthas', note: 'Pilgrimages and intensified practice at Palitana, Ranakpur and Shikharji.' },
    ],
    attire: ['Simple white clothing is traditional', 'Modest, pure attire reflecting restraint and non-attachment', 'Women: white or light sarees/suits; Men: white kurta-pyjama'],
    name: 'Paryushan Parva',
    alsoKnown: 'Paryushana; Das Lakshana (Digambara); Daslakshan Parva',
    emoji: '🤍',
    accent: '#00897B',
    deity: 'The Tirthankaras & the path of the soul (Jain Dharma)',
    deityGroup: 'Jain',
    deityNote: 'The most important Jain festival — a period of intense fasting, scripture, self-purification and forgiveness; Svetambaras observe 8 days (Paryushan), Digambaras 10 (Das Lakshana).',
    season: 'Monsoon',
    months: [8, 9],
    whenText: 'August–September (during Bhadrapada, in the monsoon Chaturmas)',
    calendarBasis: 'Bhadrapada — 8 days (Svetambara) ending on Samvatsari; 10 days (Digambara) as Das Lakshana',
    duration: '8–10 days',
    regionText: 'Jain communities across India — Gujarat, Rajasthan, Maharashtra, Karnataka',
    significance:
      'Paryushan is the holiest festival of Jainism — an annual period of intense spiritual purification, austerity and introspection observed during the monsoon retreat (Chaturmas). Over eight days (Svetambara) or ten (Digambara, as Das Lakshana, honouring the ten supreme virtues), Jains turn inward through fasting, scripture, meditation and the renunciation of harm, seeking to shed accumulated karma and advance the soul toward liberation. Its culmination is Samvatsari (or Kshamavani) — the day of universal forgiveness, on which Jains seek and grant pardon for all wrongs with the words “Micchami Dukkadam,” letting go of every grievance.',
    howToCelebrate: [
      'Observe fasting — from a single daily meal to complete multi-day fasts (upvaas, atthai).',
      'Hear the recitation of the Kalpa Sutra (Svetambara) and reflect on the ten virtues (Das Lakshana, Digambara).',
      'Practise pratikraman — repentance and review of one’s conduct.',
      'On Samvatsari / Kshamavani, seek and grant forgiveness from all beings with “Micchami Dukkadam.”',
    ],
    howCelebrated: [
      'Jain temples hold daily discourses, scripture readings and collective worship through the eight–ten days.',
      'Many undertake rigorous fasts; the community supports and honours those who complete long austerities.',
      'The focus is inward — non-violence, restraint and reflection rather than festivity.',
      'Samvatsari ends the parva with heartfelt exchanges of forgiveness across families and the community.',
    ],
    food: ['Strict fasting — many take only boiled water by day', 'Simple satvik Jain food (no root vegetables, nothing after sunset)', 'Fast-breaking (parna) with community support', 'Pure, minimal fare throughout'],
    prasad: ['Blessings of the ascetics and scripture', 'Offerings at the Tirthankara’s feet', 'The merit of fasting and forgiveness'],
    dance: [
      { name: 'A festival of austerity', note: 'Paryushan is observed through fasting, scripture and repentance — inward reflection, not festivity or dance.' },
    ],
    temples: [
      { name: 'Ranakpur Jain Temple', slug: 'ranakpur-jain-temple', place: 'Rajasthan' },
      { name: 'Palitana (Shatrunjaya)', q: 'Palitana Jain temple', place: 'Gujarat — hill of temples' },
      { name: 'Sammed Shikharji', q: 'Sammed Shikharji', place: 'Jharkhand — supreme Jain tirtha' },
    ],
    greeting: 'Micchami Dukkadam — I seek forgiveness for any wrong.',
    tip: 'Paryushan is about inward practice, not spectacle. Its most beautiful moment is Samvatsari/Kshamavani — the day of forgiveness, when Jains reach out to everyone they may have wronged with “Micchami Dukkadam.”',
  },

  // ─────────────────────── JITIYA / JIVITPUTRIKA ───────────────────────
  {
    slug: 'jitiya',
    foodByRegion: [
      {
        "region": "Bihar (Nahay-khay, day 1)",
        "note": "After the ritual bath, madua (ragi) roti and noni saag, which is cooked without onion or garlic, are eaten."
      },
      {
        "region": "Bihar (Paran)",
        "note": "Kushi kerao (soaked dried peas), poro saag and pakoda are listed for the day the fast is broken; rice-flour porridge and cucumber are also taken, and in some places noni saag and madua roti."
      },
      {
        "region": "Bihar (festive foods)",
        "note": "Thekua, madua halwa and pirukiya are listed as festive foods."
      },
      {
        "region": "Nepal Terai (Mithila and Tharu)",
        "note": "On the first day, married women traditionally eat millet bread and fish; vegetarians take gamhari kheer. Late at night before the fast, a light meal of curd, beaten rice (chura), fruit and sweets called othangan is eaten."
      }
    ],
    prasadByRegion: [
      {
        "region": "Nepal Terai (Mithila)",
        "note": "Mustard oil and khari seeds are offered on sponge-gourd leaves to Jimutavahana, and the oil is then applied to the forehead as a blessing."
      },
      {
        "region": "Nepal Terai",
        "note": "Chura, curd, amot, jaggery, kheer and fruit are offered to the gods and to ancestors, then shared. Clay birds and a clay jackal are placed at the Jimutavahana worship site."
      },
      {
        "region": "Bihar and Jharkhand",
        "note": "After the third-day bath, naivedya is offered and the fast is broken with rice-flour porridge and cucumber, and in some places noni saag and madua roti."
      }
    ],
    image: '/festivals/jitiya.jpg',
    name: 'Jitiya',
    alsoKnown: 'Jivitputrika; Jiutiya; Jitiya Vrat',
    emoji: '🤱',
    accent: '#8E24AA',
    deity: 'Jimutavahana (and the eagle & jackal of the legend)',
    deityGroup: 'Other deities',
    deityNote: 'A three-day fast by mothers for the long life and wellbeing of their children, centred on the legend of the selfless prince Jimutavahana.',
    season: 'Autumn',
    months: [9, 10],
    whenText: 'September–October (Ashtami of the dark fortnight of Ashwin)',
    calendarBasis: 'Krishna paksha Ashtami, Ashwin — within the Pitru Paksha fortnight',
    duration: '3 days',
    dates2026: '~3 October 2026 (confirm locally; parana on the morning of 4 October)',
    dates2027: '~23 September 2027 (confirm locally)',
    dateNote: 'Jitiya falls on Ashwin Krishna Ashtami, during Pitru Paksha. The nirjala fast runs the middle day of the three. Dates shift across September–October. In 2026 Ashtami is in force from the morning of 3 October to just before sunrise on 4 October, so the fast is kept on 3 October and broken on the morning of the 4th.',
    regionText: 'Bihar, Jharkhand, eastern Uttar Pradesh and the Nepal Terai',
    significance:
      'Jitiya (Jivitputrika) is a demanding three-day vrat observed by mothers for the long life, health and prosperity of their children. The central day is a strict nirjala (waterless) fast. It is one of the most important women’s festivals of the Mithila and Magadha regions, an expression of a mother’s love and sacrifice for her children.',
    mythology: 'The festival honours Jimutavahana, a compassionate prince who offered his own body to Garuda, the eagle, to save a young Naga (serpent) being devoured — and was restored to life by the goddess for his selflessness. A companion folk tale tells of an eagle (chil) and a jackal (siyarin) who observed the Jitiya fast together; the jackal broke it out of hunger while the eagle kept it faithfully, and in later births the faithful one’s children thrived while the other’s did not — teaching the power of the sincere vrat.',
    history: 'Jitiya is an age-old regional vrat of the Maithili and Bhojpuri heartland, passed down through generations of women and now observed across the Bihar–Jharkhand–eastern UP belt and the Nepal Terai.',
    ritualSteps: [
      { when: 'Nahay-Khay (day 1)', step: 'Bathe and eat a pure satvik meal to begin the vrat.' },
      { when: 'Khur Jitiya (day 2)', step: 'Observe the strict nirjala (waterless) fast all day and night; hear the Jitiya katha of Jimutavahana.' },
      { when: 'Paran (day 3)', step: 'Break the fast after sunrise with traditional foods, blessing the children.' },
    ],
    regional: [
      { region: 'Bihar & eastern UP', note: 'Mothers keep the nirjala fast and gather to hear the katha; a major family observance.' },
      { region: 'Jharkhand', note: 'Widely observed with community fasting and worship near water bodies.' },
      { region: 'Nepal Terai (Mithila)', note: 'Observed with the same rigour across the Maithili region.' },
    ],
    food: ['Noni saag, marua (ragi) roti and rice — traditional Paran foods', 'Jhor bhat and seasonal vegetables', 'Sattu and fruit'],
    prasad: ['Offerings to Jimutavahana', 'Traditional Paran dishes shared in the family'],
    dance: [
      { name: 'Folk songs (Jitiya geet)', note: 'Traditional songs rather than dance carry the festival’s devotion.' },
    ],
    temples: [
      { name: 'River ghats & local temples', q: 'temple near me', place: 'Observed at home and near water bodies' },
      { name: 'Vishnupad Temple, Gaya', q: 'Gaya Vishnupad temple', place: 'Bihar — the region’s great tirtha' },
    ],
    attireByRegion: [
      { region: 'Bihar & eastern UP', note: 'Traditional sarees in auspicious colours; married women in full shringar for the vrat and katha.' },
      { region: 'Mithila (Bihar/Nepal)', note: 'Maithili traditional wear, often red or yellow bordered sarees.' },
    ],
    greeting: 'Happy Jitiya! / Jivitputrika ki shubhkamnayein!',
    tip: 'Jitiya is a strict three-day vrat with a waterless middle day. It falls during Pitru Paksha — check the exact Ashtami date for your region.',
  },

  // ─────────────────────── NUAKHAI ───────────────────────
  {
    slug: 'nuakhai',
    foodByRegion: [
      {
        "region": "Western Odisha homes",
        "note": "A shared meal is built around the new rice (nua anna), with dal, vegetables and saga bhaja (stir-fried greens), along with khiri (rice pudding), pitha and manda."
      },
      {
        "region": "Western Odisha homes (sweets)",
        "note": "Arisa pitha and other pithas are prepared, along with khiri. Dish lists vary by household."
      },
      {
        "region": "Rural and tribal communities",
        "note": "The new rice is eaten from leaves, and the kind of leaf varies by community: mahul, banana, kure, sal or rengal leaves are mentioned."
      }
    ],
    prasadByRegion: [
      {
        "region": "Samaleswari Temple, Sambalpur",
        "note": "The new rice (nabanna) is offered to Goddess Samaleswari at a pre-fixed auspicious moment (lagna), with drums, cymbals and conch shells sounding; people eat the new grain only after it has been offered."
      },
      {
        "region": "Family offering in western Odisha",
        "note": "Families offer the new rice, with khiri and manda, to family deities and to Lakshmi, then eat together; the eldest member distributes the nua and younger members greet their elders."
      },
      {
        "region": "Tribal and forest communities",
        "note": "The festival is observed under local names such as Nawakhani (Oraon) and Jom Nawa (Munda, Santal and others), with the new crop offered to the deity."
      }
    ],
    image: '/festivals/nuakhai.jpg',
    name: 'Nuakhai',
    alsoKnown: 'Nuakhai Juhar; Navakhai',
    emoji: '🌾',
    accent: '#F9A825',
    deity: 'Goddess Samaleswari (and the new harvest, Nabanna)',
    deityGroup: 'Devi / Shakti',
    deityNote: 'Western Odisha’s great agrarian festival of welcoming the new rice (nua = new, khai = eat), first offered to the presiding goddess Samaleswari.',
    season: 'Monsoon',
    months: [8, 9],
    whenText: 'August–September (Panchami of the bright fortnight of Bhadrapada, day after Ganesh Chaturthi)',
    calendarBasis: 'Shukla Panchami, Bhadrapada',
    duration: '1 day',
    dates2026: '15 September 2026',
    dates2027: '5 September 2027',
    dates2028: '24 August 2028',
    dateNote: 'Nuakhai is the day after Ganesh Chaturthi (Bhadrapada Shukla Panchami); the auspicious moment (lagna) to eat the nua anna is fixed each year. Dates shift across August–September.',
    regionText: 'Western Odisha (Sambalpur, Bolangir, Kalahandi) and parts of Chhattisgarh & Jharkhand',
    significance:
      'Nuakhai is the most important social and agrarian festival of western Odisha — a thanksgiving for the new harvest. The first grain of the season (nua anna) is offered to the presiding deity, Goddess Samaleswari of Sambalpur, before the family partakes of it. It is a festival of gratitude to the land, of family reunion, and of the bond between the farmer, the earth and the divine.',
    mythology: 'Nuakhai traces to the Vedic ritual of offering the first harvest (one of the seven stages the tradition prescribes). It is tied to the worship of Samaleswari, the mother goddess of the Sambalpur region, who is offered the first new rice as an act of gratitude and reverence for the harvest she grants.',
    history: 'Though rooted in ancient agrarian practice, Nuakhai was formalised to a common date in the 20th century so that the whole of western Odisha could celebrate together; it is now the region’s defining cultural festival.',
    ritualSteps: [
      { when: 'Preparation', step: 'Clean and decorate the home; the new rice is harvested and brought in.' },
      { when: 'At the auspicious lagna', step: 'Offer the nua anna (new rice, often as kheer) first to Goddess Samaleswari and the family deity.' },
      { when: 'Nuakhai Bheti', step: 'Eat the offered new rice together; the young seek blessings of elders (Nuakhai Juhar).' },
      { when: 'Celebration', step: 'Folk songs and the Sambalpuri dance fill the evening.' },
    ],
    regional: [
      { region: 'Sambalpur', note: 'The ritual centre — the new rice is first offered at the Samaleswari Temple.' },
      { region: 'Bolangir, Kalahandi, Sundargarh', note: 'Family reunions, Nuakhai Juhar greetings and community feasts across western Odisha.' },
      { region: 'Chhattisgarh & Jharkhand borders', note: 'Observed by communities sharing the region’s agrarian culture.' },
    ],
    food: ['Kheer made from the new rice (the central offering)', 'Pitha and traditional Odia sweets', 'Arisa pitha and seasonal dishes'],
    prasad: ['Nua anna (new rice) offered to Samaleswari', 'Kheer and pitha'],
    dance: [
      { name: 'Sambalpuri folk dance', note: 'Western Odisha’s vibrant folk dance and music mark the Nuakhai evening.' },
      { name: 'Rasarkeli & Dalkhai', note: 'Traditional Sambalpuri dance forms performed at the festival.' },
    ],
    temples: [
      { name: 'Samaleswari Temple', q: 'Samaleswari temple Sambalpur', place: 'Sambalpur, Odisha — the heart of Nuakhai' },
      { name: 'Jagannath Temple', slug: 'jagannath-temple-puri', place: 'Puri — Odisha’s supreme temple' },
    ],
    attireByRegion: [
      { region: 'Western Odisha', note: 'Sambalpuri handloom — women in Sambalpuri ikat sarees, men in dhoti or kurta with a Sambalpuri gamcha.' },
    ],
    greeting: 'Nuakhai Juhar!',
    tip: 'Sambalpur is the place to experience Nuakhai — the first new rice offered at the Samaleswari Temple, followed by Sambalpuri dance and the warm Nuakhai Juhar greetings.',
  },

  // ─────────────────────── POLA ───────────────────────
  {
    slug: 'pola',
    foodByRegion: [
      {
        "region": "Maharashtra",
        "note": "Puran poli (jaggery-and-lentil stuffed flatbread) with ghee, jowar or bajra bhakri with vegetable curry, and sheera (semolina dessert)."
      },
      {
        "region": "Chhattisgarh",
        "note": "Gudha-chila, chausela, anarsa, bada, thethri (savoury) and khurmi (sweet). Clay toy utensils are filled with thethri and khurmi for children."
      },
      {
        "region": "Nagpur (Tanha Pola)",
        "note": "On the day after Pola, a symbolic gate (toran) is hung with sweets, fruit and chocolates, which are shared with children and young people after it is broken."
      }
    ],
    prasadByRegion: [
      {
        "region": "Maharashtra",
        "note": "Bulls are decorated with turmeric, vermilion and garlands and given a tilak; puran poli is the dish prepared for families."
      },
      {
        "region": "Chhattisgarh",
        "note": "Bullocks are offered kheer and puri. Clay Nandi bulls are worshipped in the evening and offered bhog."
      },
      {
        "region": "Chhattisgarh (Gond community)",
        "note": "Rice panicles are offered to Bada Dev, and in some areas a senior married man of the household worships in the fields at night."
      }
    ],
    image: '/festivals/pola.jpg',
    name: 'Pola',
    alsoKnown: 'Bail Pola; Pithori Amavasya; Moj',
    emoji: '🐂',
    accent: '#6D4C41',
    deity: 'The bullock (and Lord Shiva, through his bull Nandi)',
    deityGroup: 'Shiva',
    deityNote: 'A harvest-season festival honouring the bulls and oxen that till the fields; tied to Shiva’s vahana, Nandi.',
    season: 'Monsoon',
    months: [8, 9],
    whenText: 'August–September (the new-moon of Shravana, Pithori Amavasya)',
    calendarBasis: 'Amavasya of Shravana (Pithori Amavasya)',
    duration: '1–2 days',
    dates2026: '~11 September 2026 (confirm locally)',
    dates2027: '~31 August 2027 (confirm locally)',
    dates2028: '~20 August 2028 (confirm locally)',
    dateNote: 'Pola falls on the Shravana (Pithori) Amavasya. Dates shift across August–September.',
    regionText: 'Maharashtra, Chhattisgarh, Madhya Pradesh and Telangana',
    significance:
      'Pola is a thanksgiving festival honouring the bullocks and oxen — the farmer’s partners who plough the fields and draw the carts. On this day the animals are rested from all work, bathed, decorated and worshipped in gratitude for their labour, which sustains agriculture. It is a heartfelt rural festival of the bond between the farmer and his cattle.',
    mythology: 'Tradition links the honouring of the bull to Nandi, the sacred bull and vahana of Lord Shiva, and to the agrarian reverence for cattle as Lakshmi-like bringers of prosperity. In some tellings, the festival marks Krishna killing the demon Polasura, after whom the day is named.',
    history: 'Pola is an age-old agrarian festival of central and western India, central to the farming calendar of Maharashtra, Chhattisgarh and the surrounding regions.',
    ritualSteps: [
      { when: 'Rest & bathe', step: 'Release the bullocks from all work; bathe them in the river and oil their horns.' },
      { when: 'Decorate', step: 'Paint the horns, drape colourful cloths, bells, flowers and ornaments on the animals.' },
      { when: 'Worship', step: 'Perform aarti and offer the bullocks a special meal (puran poli and sweets); worship them as bringers of prosperity.' },
      { when: 'Procession', step: 'Lead the decorated bullocks in a village procession with music; children play with clay/wooden bull figures (Tanha Pola).' },
    ],
    regional: [
      { region: 'Maharashtra (Vidarbha)', note: 'Bullocks bathed, decorated and paraded; children celebrate Tanha Pola with toy bulls.' },
      { region: 'Chhattisgarh', note: 'Pola with clay bull figures (nandia bail) and traditional games.' },
      { region: 'Telangana', note: 'Observed as a cattle-honouring harvest festival.' },
    ],
    food: ['Puran poli (offered to the bullocks and family)', 'Karanji and traditional sweets', 'Festive rural fare'],
    prasad: ['Puran poli and sweets offered to the decorated bullocks', 'Grains and jaggery'],
    dance: [
      { name: 'Village folk processions', note: 'Drumming and folk dance accompany the bullock procession.' },
    ],
    temples: [
      { name: 'Shiva / Nandi temples', q: 'Shiva temple', place: 'Honouring Nandi, the sacred bull' },
      { name: 'Village deities', q: 'temple near me', place: 'Rural Maharashtra & Chhattisgarh' },
    ],
    attireByRegion: [
      { region: 'Maharashtra', note: 'Rural traditional wear — nauvari sarees and kurta; the bullocks, not the people, are the ones adorned.' },
    ],
    greeting: 'Happy Pola!',
    tip: 'Pola is a rural festival best seen in a farming village of Vidarbha or Chhattisgarh — the bathed, painted and garlanded bullocks in procession are its charm.',
  },

  // ─────────────────────── PANA SANKRANTI ───────────────────────
  {
    slug: 'pana-sankranti',
    foodByRegion: [
      {
        "region": "Odisha",
        "note": "Pana, a cooling drink of bela (wood apple) pulp with banana, chhena or curd, jaggery or sugar, black pepper and coconut, is widely made and offered; a fruit pana variant uses mango, apple and banana. Recipes vary by household."
      },
      {
        "region": "Odia festive dishes",
        "note": "A Pana Sankranti food feature lists dalma (dal with vegetables, cooked without onion or garlic), aloo-potala rasa (potato and pointed gourd curry) and chhena poda."
      },
      {
        "region": "Cuttack",
        "note": "Dahi bara with aloo dum is a popular local pairing."
      },
      {
        "region": "Danda Nata participants",
        "note": "Performers follow a vegetarian diet during the training that ends on this day."
      },
      {
        "region": "Community giving",
        "note": "Cold, sweetened drinks such as pana are offered to the thirsty, relatives and friends."
      }
    ],
    prasadByRegion: [
      {
        "region": "Odisha homes",
        "note": "Pana is first offered to the household deities, then served to the head of the family, and then shared by everyone."
      },
      {
        "region": "Basundhara Theki (Tulsi worship)",
        "note": "A water pot with a small hole, or one holding water or pana, is hung from a bamboo tripod over the tulsi chaura so it drips onto the plant, through the month."
      }
    ],
    image: '/festivals/pana-sankranti.jpg',
    name: 'Pana Sankranti',
    alsoKnown: 'Maha Vishuba Sankranti; Odia New Year; Vishuva Sankranti',
    emoji: '🥭',
    accent: '#EF6C00',
    deity: 'Surya, Lord Jagannath & Hanuman',
    deityGroup: 'Surya',
    deityNote: 'Odisha’s new year on the solar Mesha Sankranti; the day is also observed as Hanuman Jayanti in Odisha, and pana (a sweet drink) is offered against the summer heat.',
    season: 'Spring',
    months: [4],
    whenText: 'Around 14 April (the Sun’s entry into Aries / Mesha)',
    calendarBasis: 'Solar — Mesha Sankranti; a largely fixed-date festival',
    duration: '1 day',
    dates2026: '14 April 2026',
    dates2027: '14 April 2027',
    dates2028: '~13 April 2028 (confirm locally)',
    dateNote: 'Pana Sankranti is solar (Mesha Sankranti), so it falls on 13–14 April almost every year. It is the Odia new year.',
    regionText: 'Odisha (and the wider eastern new-year belt)',
    significance:
      'Pana Sankranti — Maha Vishuba Sankranti — is the Odia new year, falling on the solar turning point of Mesha Sankranti. Its name comes from pana, a sweet, cooling drink of jaggery, water, fruit and spices offered to deities and shared to beat the oncoming summer heat. It is a day of new beginnings, charity (especially offering water to the thirsty), and worship of Surya, Jagannath and Hanuman.',
    mythology: 'As a solar new year, the day marks the Sun’s entry into Aries and the start of the agricultural and ritual year. In Odisha it is also celebrated as Hanuman Jayanti, and the offering of pana and the hanging of the jhili-jhili (a slow-dripping water pot, Basudha) over the sacred Tulsi express the spirit of giving water and relief in the heat.',
    history: 'Pana Sankranti is one of the several regional new years tied to Mesha Sankranti across India (with Vishu, Puthandu, Baisakhi and Pohela Boishakh), rooted in the ancient solar reckoning of the Hindu calendar.',
    ritualSteps: [
      { when: 'Morning', step: 'Bathe and worship Surya, Jagannath and Hanuman; begin the new year auspiciously.' },
      { when: 'Pana offering', step: 'Prepare and offer pana (jaggery-water with banana, coconut, pepper) to the deities and share it with all.' },
      { when: 'Basudha / jhili-jhili', step: 'Hang a small pot that slowly drips water over the sacred Tulsi plant through the hot days — a symbol of giving water.' },
      { when: 'Charity', step: 'Offer water, pana and fans to the needy and to travellers against the heat.' },
    ],
    regional: [
      { region: 'Odisha (statewide)', note: 'Pana shared everywhere; Jagannath, Shiva and Hanuman temples hold special worship.' },
      { region: 'Western Odisha', note: 'Chadak Parba / fire-walking and jhamu yatra austerities at Shakti shrines.' },
      { region: 'Eastern new-year belt', note: 'Shares the Mesha Sankranti new year with neighbouring regions.' },
    ],
    food: ['Pana (jaggery-water with banana, coconut, pepper)', 'Dahi-pakhala (fermented rice) for the heat', 'Bela pana (wood-apple drink)'],
    prasad: ['Pana offered to Surya, Jagannath and Hanuman', 'Fruit and cooling offerings'],
    dance: [
      { name: 'Chadak / Patua folk performances', note: 'Ritual folk performances at Shakti shrines in parts of Odisha.' },
    ],
    temples: [
      { name: 'Jagannath Temple', slug: 'jagannath-temple-puri', place: 'Puri, Odisha' },
      { name: 'Hanuman temples', q: 'Hanuman temple', place: 'Observed as Hanuman Jayanti in Odisha' },
      { name: 'Konark Sun Temple', slug: 'konark-sun-temple', place: 'Odisha — Surya worship' },
    ],
    attireByRegion: [
      { region: 'Odisha', note: 'New traditional wear for the new year — women in Sambalpuri or Berhampuri silk sarees, men in dhoti or kurta.' },
    ],
    greeting: 'Subha Nua Barsa! (Happy Odia New Year)',
    tip: 'Pana Sankranti is a rare fixed-date festival (~14 April). Try the traditional bela pana (wood-apple drink) and look for the dripping Basudha pot over the Tulsi in Odia homes.',
  },

  // ─────────────────────── DHAMMACHAKRA PRAVARTAN DIN ───────────────────────
  {
    slug: 'dhammachakra-pravartan-din',
    foodByRegion: [
      {
        "region": "Nagpur (Deekshabhoomi)",
        "note": "Buddhist localities in Nagpur pool funds to provide free meals, and food stalls stretch for more than a kilometre around the grounds."
      }
    ],
    attireByRegion: [
      {
        "region": "Nagpur (Deekshabhoomi)",
        "note": "Followers commonly wear neat white and blue clothes when visiting the stupa."
      }
    ],
    prasadByRegion: [
      {
        "region": "Nagpur (Deekshabhoomi)",
        "note": "The day opens with a Buddha Vandana (chanted homage) and the hoisting of the Panchasheel flag; the Buddhist observance does not use the idea of prasad."
      },
      {
        "region": "Nagpur (Deekshabhoomi)",
        "note": "Hundreds of stalls sell books by Dr Ambedkar and other authors on the grounds."
      }
    ],
    image: '/festivals/dhammachakra-pravartan-din.jpg',
    name: 'Dhammachakra Pravartan Din',
    alsoKnown: 'Ashoka Vijayadashami; Dhamma Chakra Day',
    emoji: '☸️',
    accent: '#1565C0',
    deity: 'Gautama Buddha (the Dhamma)',
    deityGroup: 'Buddhist',
    deityNote: 'Marks Dr B. R. Ambedkar’s embrace of Buddhism with lakhs of followers at Nagpur in 1956 — the “turning of the wheel of Dhamma” — observed on Ashoka Vijayadashami.',
    season: 'Autumn',
    months: [10],
    whenText: 'October (on Ashoka Vijayadashami / Dussehra)',
    calendarBasis: 'Observed on Vijayadashami (Ashwin Shukla Dashami)',
    duration: '1 day',
    dates2026: '20 October 2026',
    dates2027: '9 October 2027',
    dates2028: '27 September 2028',
    dateNote: 'Observed on Ashoka Vijayadashami (the same day as Dussehra). The Gregorian anniversary of the 1956 conversion is 14 October, but the observance follows Vijayadashami. Dates shift across October.',
    regionText: 'Nagpur (Deekshabhoomi) and Ambedkarite Buddhist communities across India',
    significance:
      'Dhammachakra Pravartan Din commemorates the historic day in 1956 when Dr B. R. Ambedkar, the architect of India’s Constitution, embraced Buddhism along with several lakh followers at Nagpur, reviving the Dhamma in the land of its birth and offering a path of equality and dignity. “Dhammachakra Pravartan” — the turning of the wheel of Dhamma — recalls the Buddha’s first sermon, and the day is one of the largest Buddhist gatherings in modern India.',
    mythology: 'The name evokes the Buddha’s first turning of the wheel of Dhamma at Sarnath, when he taught the Four Noble Truths and the Eightfold Path. The day reclaims that moment, marking a mass return to the Buddha’s teaching of compassion, reason and the equality of all.',
    history: 'On 14 October 1956 (Ashoka Vijayadashami), Dr Ambedkar took the Three Refuges and Five Precepts at what is now Deekshabhoomi in Nagpur, and administered them to his followers — a landmark in modern Indian social and religious history. Deekshabhoomi is today a major Buddhist monument and pilgrimage site.',
    ritualSteps: [
      { when: 'Gathering', step: 'Pilgrims converge at Deekshabhoomi, Nagpur, to pay homage.' },
      { when: 'Vandana', step: 'Take the Three Refuges and Five Precepts; chant Buddhist vandana and the Twenty-two Vows.' },
      { when: 'Homage', step: 'Offer flowers and lamps before the Buddha and at Dr Ambedkar’s memorial.' },
      { when: 'Reflection', step: 'Attend talks on the Dhamma and on equality, compassion and social justice.' },
    ],
    regional: [
      { region: 'Nagpur (Deekshabhoomi)', note: 'The epicentre — lakhs of followers gather at the great stupa on this day.' },
      { region: 'Maharashtra', note: 'Ambedkarite Buddhist communities observe it widely with vandana and processions.' },
      { region: 'Across India', note: 'Followers of Navayana Buddhism mark the day wherever they live.' },
    ],
    food: ['Simple vegetarian food', 'Community meals (dana) shared with all'],
    prasad: ['Flowers and lamps offered before the Buddha', 'Dana (giving) to the needy'],
    dance: [
      { name: 'Bhim geete & vandana', note: 'Devotional songs honouring the Buddha and Dr Ambedkar, and collective chanting, rather than dance.' },
    ],
    temples: [
      { name: 'Deekshabhoomi', q: 'Deekshabhoomi Nagpur', place: 'Nagpur, Maharashtra — the great stupa' },
      { name: 'Mahabodhi Temple, Bodh Gaya', q: 'Mahabodhi temple Bodh Gaya', place: 'Bihar — place of enlightenment' },
    ],
    attire: ['White is widely worn, as on other Buddhist observances', 'Simple, dignified clothing for the gathering'],
    greeting: 'Jai Bhim! Namo Buddhaya!',
    tip: 'Deekshabhoomi in Nagpur on this day is one of the largest Buddhist gatherings in India — a profound experience of the modern revival of the Dhamma.',
  },

  // ─────────────────────── MAHAMASTAKABHISHEKA ───────────────────────
  {
    slug: 'mahamastakabhisheka',
    foodByRegion: [
      {
        "region": "Shravanabelagola, Karnataka",
        "note": "By some estimates about 8,000 litres of milk are used each day of the festival, for both rituals and consumption. Volunteers handle food supply for visitors."
      }
    ],
    attireByRegion: [
      {
        "region": "Shravanabelagola",
        "note": "Digambara monks, who have renounced clothing, attend carrying fans of peacock feathers; lay devotees wear simple, clean clothes, usually white or light colours."
      }
    ],
    prasadByRegion: [
      {
        "region": "Shravanabelagola, Karnataka",
        "note": "At the start, devotees carrying 1,008 specially prepared vessels (kalashas) sprinkle consecrated water on those present."
      },
      {
        "region": "Anointing substances",
        "note": "The statue is anointed with water, sandalwood paste, vermilion, turmeric, milk, saffron paste, sugarcane juice and curd, with a different material used on different days; flowers are showered from a helicopter on the last day."
      }
    ],
    image: '/festivals/mahamastakabhisheka.jpg',
    name: 'Mahamastakabhisheka',
    alsoKnown: 'Bahubali Mahamastakabhisheka; the Grand Anointing',
    emoji: '🗿',
    accent: '#00897B',
    deity: 'Bhagwan Bahubali (Gommateshwara)',
    deityGroup: 'Jain',
    deityNote: 'The once-in-12-years grand head-anointing of the 57-foot monolithic Bahubali statue at Shravanabelagola — one of Jainism’s greatest events.',
    season: 'Winter',
    months: [1, 2],
    whenText: 'Held once every ~12 years (next expected around 2030)',
    calendarBasis: 'Scheduled by Jain astrological reckoning, not an annual festival',
    duration: 'Several weeks of ceremonies',
    dates2026: 'Not held in 2026 — the last was in 2018; the next is expected around 2030',
    dates2027: 'Not held in 2027 (a once-in-12-years event)',
    dateNote: 'The Mahamastakabhisheka is held roughly once every twelve years; monthly and annual abhishekas occur in between. Confirm the next grand event’s dates nearer the time.',
    regionText: 'Shravanabelagola, Karnataka',
    significance:
      'The Mahamastakabhisheka is the grand ceremonial anointing of the colossal 57-foot monolithic statue of Bhagwan Bahubali (Gommateshwara) at Shravanabelagola — carved around 981 CE and one of the largest free-standing statues in the world. Once every twelve years, the statue is bathed from a specially-built scaffold with milk, water, sugarcane juice, saffron, sandal, turmeric and a shower of flowers and gold, before hundreds of thousands of devotees. It celebrates Bahubali’s supreme renunciation and attainment of liberation.',
    mythology: 'Bahubali, son of the first Tirthankara Rishabhanatha, won a duel for his father’s kingdom against his brother Bharata — but at the moment of victory, overcome by the futility of conquest, he renounced everything and stood in meditation (kayotsarga) so long that vines (madhavi lata) climbed his body. Shedding his pride, he attained kevala jnana (omniscience) and liberation. The statue depicts him standing in that serene, vine-wrapped penance.',
    history: 'The statue was commissioned by Chavundaraya, minister of the Ganga dynasty, around 981 CE. The Mahamastakabhisheka has been performed for over a thousand years; recent grand anointings were held in 2006 and 2018.',
    ritualSteps: [
      { when: 'Preparation', step: 'A tall scaffold is erected around the statue for the anointing.' },
      { when: 'The abhisheka', step: 'The head and body are bathed in succession with water, milk, sugarcane juice, saffron, sandal paste, turmeric and vermilion.' },
      { when: 'The shower', step: 'A cascade of flowers, and in grand years gold and silver coins and gems, is showered over the statue.' },
      { when: 'Darshan', step: 'Hundreds of thousands of pilgrims witness the anointing and offer prayers.' },
    ],
    regional: [
      { region: 'Shravanabelagola (Karnataka)', note: 'The one and only site — the Vindhyagiri hill statue of Gommateshwara.' },
      { region: 'Jain communities worldwide', note: 'Pilgrims travel from across India and abroad for the once-in-12-years event.' },
    ],
    food: ['Strictly satvik Jain food (no root vegetables)', 'Simple pure fare; many fast'],
    prasad: ['The sanctified abhisheka substances', 'Offerings at Bahubali’s feet'],
    dance: [
      { name: 'Jain stavan & devotional music', note: 'Hymns to Bahubali and the Tirthankaras accompany the ceremonies.' },
    ],
    temples: [
      { name: 'Gommateshwara (Bahubali) Statue', q: 'Shravanabelagola', place: 'Shravanabelagola, Karnataka' },
      { name: 'Jain Basadis, Shravanabelagola', q: 'Shravanabelagola temple', place: 'The temple complex on Chandragiri hill' },
    ],
    attire: ['Simple white clothing, traditional for Jains', 'Modest, pure attire for the sacred ceremony'],
    greeting: 'Jai Jinendra!',
    tip: 'The grand Mahamastakabhisheka is a once-in-12-years event — but Shravanabelagola and the serene Gommateshwara statue are worth a pilgrimage any time, with smaller abhishekas held regularly.',
  },

  // ─────────────────────── HOLLA MOHALLA ───────────────────────
  {
    slug: 'holla-mohalla',
    foodByRegion: [
      {
        "region": "Anandpur Sahib (langar)",
        "note": "Villagers around Anandpur run langars as sewa, supplying wheat flour, rice, vegetables, milk and sugar. Women cook, others wash utensils, and everyone eats together seated in rows (pangat). The food is vegetarian."
      },
      {
        "region": "Nihang camps",
        "note": "Nihang groups bring their own grain and cook, with breakfasts such as stuffed parathas or plain rotis depending on their means."
      },
      {
        "region": "Sweets of the mela",
        "note": "Halwa and jalebi are popular festive treats."
      }
    ],
    prasadByRegion: [
      {
        "region": "Anandpur Sahib and gurdwaras",
        "note": "After the morning prayers and readings from the Guru Granth Sahib, karah prasad (wheat flour, ghee and sugar) is distributed to all in the sangat."
      }
    ],
    image: '/festivals/holla-mohalla.jpg',
    name: 'Hola Mohalla',
    alsoKnown: 'Holla Mohalla; the Sikh festival of valour',
    emoji: '⚔️',
    accent: '#1565C0',
    deity: 'The Khalsa martial tradition (Guru Gobind Singh)',
    deityGroup: 'Sikh',
    deityNote: 'A Sikh festival of martial-arts displays and valour, begun by Guru Gobind Singh, held the day after Holi at Anandpur Sahib.',
    season: 'Spring',
    months: [3],
    whenText: 'March (the day after Holi, in Chaitra)',
    calendarBasis: 'Chaitra Krishna Pratipada — the day after Holi',
    duration: '3 days',
    dates2026: '5 March 2026 (day after Holi)',
    dates2027: '23 March 2027',
    dates2028: '~12 March 2028 (the day after Holi; confirm locally)',
    dateNote: 'Hola Mohalla is held the day after Holi and runs about three days. Dates shift with Holi, across March.',
    regionText: 'Anandpur Sahib (Punjab) above all, and Sikh communities everywhere',
    significance:
      'Hola Mohalla is the Sikh festival of valour and martial spirit, a counterpoint to the colour-play of Holi. Established by the tenth Guru, Guru Gobind Singh, it is a time for the Khalsa to display courage, discipline and readiness through mock battles, martial arts and feats of horsemanship — a living reminder of the warrior-saint ideal and the duty to defend righteousness.',
    mythology: 'Where Holi is play, Guru Gobind Singh gave the Sikhs Hola Mohalla as a day of “manly” valour — the masculine “Hola” to Holi’s feminine name — training the community in arms and courage. It embodies the sant-sipahi (saint-soldier) ideal at the heart of the Khalsa, founded by the same Guru.',
    history: 'Guru Gobind Singh began Hola Mohalla at Anandpur Sahib in 1701, holding mock battles and military exercises to keep the Khalsa battle-ready. It has been observed there every year since and is now a grand three-day festival.',
    ritualSteps: [
      { when: 'Ardas & kirtan', step: 'Begin with prayers and kirtan at the takht and gurdwaras.' },
      { when: 'Gatka & displays', step: 'The Nihang Sikhs perform Gatka (martial arts), tent-pegging, bareback horse-riding and mock battles.' },
      { when: 'Nagar procession', step: 'A grand procession of the Nihangs in their blue bana winds through Anandpur Sahib.' },
      { when: 'Langar', step: 'Share in the langar that feeds the lakhs of pilgrims through the festival.' },
    ],
    regional: [
      { region: 'Anandpur Sahib (Punjab)', note: 'The epicentre — three days of Nihang martial displays, processions and langar.' },
      { region: 'Punjab (statewide)', note: 'Gurdwaras hold kirtan, Gatka displays and langar.' },
      { region: 'Sikh communities worldwide', note: 'Mark the day with martial-arts demonstrations and seva.' },
    ],
    food: ['Langar — the free community meal for all', 'Kada prasad (sacred halwa)', 'Traditional Punjabi fare'],
    prasad: ['Kada prasad', 'Langar as sanctified sharing'],
    dance: [
      { name: 'Gatka', note: 'The Sikh martial art of the sword and staff — the heart of Hola Mohalla.' },
      { name: 'Nihang horsemanship', note: 'Feats of bareback riding, tent-pegging and mock combat.' },
    ],
    temples: [
      { name: 'Takht Sri Keshgarh Sahib', q: 'Anandpur Sahib gurdwara', place: 'Anandpur Sahib — the birthplace of the Khalsa' },
      { name: 'Golden Temple', slug: 'golden-temple-amritsar', place: 'Amritsar, Punjab' },
    ],
    attireByRegion: [
      { region: 'Anandpur Sahib (Nihangs)', note: 'The Nihang Sikhs wear their distinctive deep-blue (and saffron) bana robes with tall, layered turbans (dumalla) and traditional weapons.' },
      { region: 'Punjab (general)', note: 'Men in kurta-pyjama with turbans, women in salwar-kameez with dupatta; head covered in the gurdwara.' },
    ],
    greeting: 'Waheguru Ji Ka Khalsa, Waheguru Ji Ki Fateh!',
    tip: 'Anandpur Sahib during Hola Mohalla is unforgettable — the Nihang Sikhs’ Gatka and horsemanship are a thrilling display of the Khalsa’s warrior tradition.',
  },

  // ─────────────────────── LOHRI ───────────────────────
  {
    slug: 'lohri',
    foodByRegion: [
      {
        "region": "Punjab",
        "note": "Gajak, gur rewri (jaggery-sesame sweet), popcorn and peanuts are shared. Sarson da saag with makki di roti is the traditional meal, and til rice (rice with jaggery and sesame) is also made."
      }
    ],
    prasadByRegion: [
      {
        "region": "Punjab",
        "note": "Sesame seeds, jaggery, sugar candy, rewri, peanuts and popcorn are tossed into the bonfire and the rest is shared. Milk and water are poured around the fire to thank the Sun God."
      }
    ],
    image: '/festivals/lohri.jpg',
    name: 'Lohri',
    alsoKnown: 'Lohdi; the Punjabi bonfire festival',
    emoji: '🔥',
    accent: '#E65100',
    deity: 'Agni (the fire god) & Surya',
    deityGroup: 'Surya',
    deityNote: 'A Punjabi winter harvest festival on the eve of Makar Sankranti — a bonfire thanksgiving to fire and the sun, marking the end of the coldest days.',
    season: 'Winter',
    months: [1],
    whenText: 'Around 13 January (the eve of Makar Sankranti)',
    calendarBasis: 'Solar — the last day of the month of Paush, eve of Maghi (Makar Sankranti)',
    duration: '1 day',
    dates2026: '13 January 2026',
    dates2027: '13 January 2027',
    dates2028: '14 January 2028 (the eve of Makar Sankranti; confirm locally)',
    dateNote: 'Lohri is solar-fixed, falling on 13 January (occasionally 14) almost every year, the night before Makar Sankranti.',
    regionText: 'Punjab, Haryana, Himachal Pradesh and Delhi',
    significance:
      'Lohri is the Punjabi winter harvest festival, celebrating the end of the coldest days, the ripening of the rabi crop (especially sugarcane), and the turn toward longer, warmer days as the sun begins its northward journey. Families gather around a great bonfire at dusk, offering it the harvest and praying for prosperity. It is especially celebrated for a family’s first Lohri after a wedding or the birth of a child.',
    mythology: 'Lohri songs famously honour Dulla Bhatti, a Robin Hood-like hero of Punjab in the time of the Mughal emperor Akbar, who rescued girls being sold into slavery, raised them as his own daughters and arranged their marriages. The beloved Lohri song “Sunder mundriye ho!” retells his story. The bonfire itself is an offering to Agni, carrying prayers to the divine.',
    history: 'Lohri is an ancient agrarian festival of the Punjab region, tied to the winter solstice period and the sugarcane and wheat harvest, celebrated across communities.',
    ritualSteps: [
      { when: 'Daytime', step: 'Children go door to door singing Lohri songs and collecting treats, sweets and money (Lohri loot).' },
      { when: 'Dusk', step: 'Light a large community bonfire; gather around it with family and neighbours.' },
      { when: 'The offering', step: 'Throw til (sesame), gur (jaggery), rewari, popcorn and peanuts into the fire, circumambulating it with prayers for prosperity.' },
      { when: 'Celebration', step: 'Sing and dance Bhangra and Gidda around the fire deep into the night.' },
    ],
    regional: [
      { region: 'Punjab', note: 'The grandest celebration — bonfires in every street, Bhangra and Gidda, and special joy for a first Lohri after a wedding or birth.' },
      { region: 'Haryana & Delhi', note: 'Community bonfires, Lohri loot by children and festive gatherings.' },
      { region: 'Himachal Pradesh', note: 'Celebrated as a winter harvest festival with bonfires.' },
    ],
    food: ['Til and gur (sesame-jaggery)', 'Rewari, gajak and popcorn offered to the fire', 'Makki di roti and sarson da saag', 'Peanuts and sugarcane'],
    prasad: ['Til, gur, rewari and popcorn offered to the bonfire', 'Sweets shared among all'],
    dance: [
      { name: 'Bhangra (men)', note: 'Punjab’s exuberant harvest dance around the Lohri fire.' },
      { name: 'Gidda (women)', note: 'The lively women’s folk dance of Punjab.' },
    ],
    temples: [
      { name: 'Gurdwaras & community grounds', q: 'gurdwara', place: 'Lohri is a community bonfire festival, not temple-centred' },
      { name: 'Golden Temple', slug: 'golden-temple-amritsar', place: 'Amritsar — for a Lohri-season visit' },
    ],
    attireByRegion: [
      { region: 'Punjab', note: 'Bright Punjabi festive wear — women in phulkari dupattas and colourful salwar-kameez, men in kurta-pyjama with a shawl and sometimes a turban, for the Bhangra and Gidda.' },
    ],
    greeting: 'Happy Lohri!',
    tip: 'Lohri is a rare fixed-date festival (13 January). A first Lohri after a wedding or a newborn is an especially grand family celebration in Punjab.',
  },

  // ─────────────────────── VISHU ───────────────────────
  {
    slug: 'vishu',
    foodByRegion: [
      {
        "region": "Central Kerala",
        "note": "Savoury Vishu kanji, a porridge of rice, white beans and coconut milk topped with grated coconut, is often served with jackfruit or avial."
      },
      {
        "region": "Thrissur and central Kerala",
        "note": "Vishu katta, a firm rice cake of unpolished raw rice cooked in coconut milk with cumin and dry ginger, is served with cardamom-flavoured jaggery syrup."
      },
      {
        "region": "Northern Kerala",
        "note": "Ada, steamed rice-flour parcels in banana leaf filled with jaggery, coconut and cardamom, is often served at breakfast."
      },
      {
        "region": "Vishu sadya",
        "note": "Served on a plantain leaf: thoran, aviyal, olan, parippu curry, sambar, kalan, rasam, buttermilk and two or three payasams."
      }
    ],
    prasadByRegion: [
      {
        "region": "Kerala households",
        "note": "Vishu katta or Vishu kanji is described as prasad, served at breakfast after the Vishukkani is viewed and prayers are offered."
      }
    ],
    image: '/festivals/vishu.jpg',
    name: 'Vishu',
    alsoKnown: 'Vishu Kani; the Kerala (Malayali) New Year',
    emoji: '🌼',
    accent: '#2E7D32',
    deity: 'Lord Krishna / Vishnu (as Vishnu-Maya)',
    deityGroup: 'Vishnu & Avatars',
    deityNote: 'The astronomical new year of Kerala; the first auspicious sight on waking (Vishukkani), centred on Krishna, is believed to set the fortune of the whole year.',
    season: 'Spring',
    months: [4],
    whenText: 'Around 14–15 April (the Sun’s entry into Aries / Medam 1)',
    calendarBasis: 'Solar — Medam 1 in the Malayalam calendar (Mesha Sankranti)',
    duration: '1 day',
    dates2026: '15 April 2026',
    dates2027: '15 April 2027',
    dates2028: '~13 April 2028 (confirm locally)',
    dateNote: 'Vishu is solar, falling around 14–15 April each year (Medam 1). It marks the astronomical new year, distinct from the Malayalam calendar new year (Chingam).',
    regionText: 'Kerala and the Tulu Nadu region of Karnataka (as Bisu)',
    significance:
      'Vishu is Kerala’s new year of light and new beginnings, built around the Vishukkani — the “first sight.” What one sees first on waking on Vishu morning is believed to shape the fortune of the entire year, so families carefully arrange an auspicious tableau the night before. It is a festival of prosperity, family and the golden konna flowers of the Kerala spring.',
    mythology: 'The Vishukkani is arranged around an image of Lord Krishna, surrounded by the golden kanikonna (golden shower) flowers, rice, fresh fruit and vegetables, gold, a mirror and a lamp — so that the first thing seen is the Lord amid abundance. One tradition links Vishu to the defeat of the demon Narakasura by Krishna, and another to the sun resuming its proper course after the defeat of Ravana — the day light and order returned.',
    history: 'Vishu is an ancient solar-new-year observance of Kerala, one of several Mesha Sankranti new years across India, with deep roots in the agrarian and temple calendar.',
    ritualSteps: [
      { when: 'Night before', step: 'The eldest woman arranges the Vishukkani — Krishna’s image, konna flowers, rice, fruit, gold, a mirror and a lit nilavilakku lamp — in the puja room.' },
      { when: 'Dawn', step: 'Family members are led, eyes closed, to view the Vishukkani as their first sight of the new year.' },
      { when: 'Vishu Kaineettam', step: 'Elders give money (kaineettam) to children and juniors as a blessing for prosperity.' },
      { when: 'Celebration', step: 'Enjoy the Vishu sadya feast; burst Vishu padakkam (firecrackers); visit the temple.' },
    ],
    regional: [
      { region: 'Kerala (statewide)', note: 'Vishukkani in every home; grand darshan and Vishukkani at major temples.' },
      { region: 'Guruvayur & Sabarimala', note: 'Famous for their Vishukkani darshan at dawn.' },
      { region: 'Tulu Nadu (Karnataka)', note: 'Celebrated as Bisu, the regional new year.' },
    ],
    food: ['Vishu sadya — a grand banana-leaf feast', 'Vishu kanji (rice porridge with coconut milk)', 'Thoran, olan and avial', 'Vishu katta and payasam'],
    prasad: ['Offerings to Krishna in the Vishukkani', 'Konna (golden shower) flowers', 'Rice and fruit'],
    dance: [
      { name: 'Temple arts & Kathakali', note: 'Kerala’s classical and ritual arts are staged in the Vishu season.' },
    ],
    temples: [
      { name: 'Guruvayur Sri Krishna Temple', slug: 'guruvayur-krishna-temple', place: 'Thrissur, Kerala — famed Vishukkani' },
      { name: 'Sabarimala Ayyappa Temple', slug: 'sabarimala-ayyappa-temple', place: 'Kerala — Vishu darshan' },
      { name: 'Padmanabhaswamy Temple', q: 'Padmanabhaswamy Thiruvananthapuram', place: 'Thiruvananthapuram, Kerala' },
    ],
    attireByRegion: [
      { region: 'Kerala', note: 'The cream-and-gold kasavu — women in kasavu saree or set-mundu, men in kasavu mundu with a shirt or angavastram.' },
    ],
    greeting: 'Vishu Ashamsakal! (Happy Vishu)',
    tip: 'Arrange your Vishukkani the night before so it is the very first thing you see at dawn — and don’t miss the Vishukkani darshan at Guruvayur if you’re in Kerala.',
  },

  // ─────────────────────── PUTHANDU ───────────────────────
  {
    slug: 'puthandu',
    foodByRegion: [
      {
        "region": "Tamil Nadu (banana-leaf new-year meal)",
        "note": "Manga pachadi, medu vada, sambar, rasam, curd and payasam; one Iyengar household's menu added vendakkai mor kuzhambu, paruppu usili and akkaravadisal. Cooked without onion or garlic."
      },
      {
        "region": "Tamil Nadu (panchanga puja households)",
        "note": "Neem flower pachadi is eaten first on an empty stomach, followed by neer mor, panakam, kosambari, vadai and payasam or poli, with green banana and jackfruit dishes."
      },
      {
        "region": "Tamil diaspora (Malaysia)",
        "note": "Families serve mango pachadi, sambar, rasam and payasam on banana leaves; the Sri Mahamariamman Temple in Kuala Lumpur is a busy festival hub."
      }
    ],
    prasadByRegion: [
      {
        "region": "Home panchanga puja",
        "note": "Vinayaka is invoked first, then the new almanac is placed before the deity, anointed with sandalwood paste, kumkum and turmeric and decorated with flowers, with a simple puja and aarti."
      },
      {
        "region": "Kanni (auspicious first sight)",
        "note": "In some homes a tray of gold, a mirror, betel leaves, fruit, grains and the new calendar is arranged the night before and viewed on waking."
      },
      {
        "region": "Temples (Tamil Nadu and Malaysia)",
        "note": "Many families visit temples to pray, and priests read the panchangam and hold prayer ceremonies."
      }
    ],
    image: '/festivals/puthandu.jpg',
    name: 'Puthandu',
    alsoKnown: 'Tamil New Year; Varusha Pirappu; Chithirai Vishu',
    emoji: '🥭',
    accent: '#F57F17',
    deity: 'Lord Shiva & Meenakshi; Surya',
    deityGroup: 'Other deities',
    deityNote: 'The Tamil New Year on the first day of Chithirai; a day of new beginnings, the kanni (auspicious first sight) and the reading of the year’s almanac.',
    season: 'Spring',
    months: [4],
    whenText: 'Around 14 April (first day of the Tamil month of Chithirai)',
    calendarBasis: 'Solar — Chithirai 1 (Mesha Sankranti)',
    duration: '1 day',
    dates2026: '14 April 2026',
    dates2027: '14 April 2027',
    dates2028: '~13 April 2028 (confirm locally)',
    dateNote: 'Puthandu is solar-fixed, falling on 14 April (occasionally 13) each year, as the Sun enters Aries.',
    regionText: 'Tamil Nadu, Puducherry and Tamil communities worldwide',
    significance:
      'Puthandu is the Tamil New Year — a day of fresh starts, when homes are cleaned and decorated, the year’s almanac is read, and families seek an auspicious beginning to the twelve months ahead. Like Vishu in Kerala, it centres on the kanni, the carefully-arranged auspicious first sight of the new year, and a festive family meal balancing all of life’s tastes.',
    mythology: 'Tradition holds that Lord Brahma began the work of creation in the month of Chithirai, making it a fitting start to the year. Each Tamil year carries one of sixty cyclical names. The Chithirai festival at Madurai, celebrating the celestial wedding of Meenakshi and Sundareswarar, falls in this month.',
    history: 'Puthandu has been observed for centuries as the Tamil solar new year, referenced in classical Tamil tradition and marked by the great temple festivals of the Chithirai season.',
    ritualSteps: [
      { when: 'Night before', step: 'Arrange the kanni — an auspicious tray of fruit, gold, betel, a mirror and coins — to be seen first on waking.' },
      { when: 'Morning', step: 'Bathe, draw a fresh kolam, hang maavilai (mango-leaf) toran, and view the kanni as the new year’s first sight.' },
      { when: 'Panchanga reading', step: 'Hear the new year’s Panchangam (almanac) read at home or temple.' },
      { when: 'The feast', step: 'Eat the Puthandu feast, beginning with mango pachadi — a dish of six tastes symbolising the year’s mix of experiences.' },
    ],
    regional: [
      { region: 'Madurai', note: 'The grand Chithirai festival — the celestial wedding of Meenakshi and Sundareswarar — falls in this season.' },
      { region: 'Tamil Nadu (statewide)', note: 'Kanni, kolam, Panchangam reading and the new-year feast in every home; temple darshan.' },
      { region: 'Puducherry & Sri Lanka', note: 'Celebrated as the Tamil New Year with the same customs.' },
    ],
    food: ['Mango pachadi (the six-taste dish — sweet, sour, bitter, salty, spicy, astringent)', 'Payasam and vadai', 'A traditional Tamil sadya', 'Neem flower and jaggery preparations'],
    prasad: ['Offerings at the new-year temple visit', 'Fruit and betel from the kanni'],
    dance: [
      { name: 'Temple festival arts', note: 'Bharatanatyam and folk performances during the Chithirai season.' },
    ],
    temples: [
      { name: 'Meenakshi Amman Temple', slug: 'meenakshi-amman-temple', place: 'Madurai — the Chithirai festival' },
      { name: 'Kapaleeshwarar Temple', q: 'Kapaleeshwarar Chennai', place: 'Chennai, Tamil Nadu' },
      { name: 'Ranganathaswamy Temple', q: 'Srirangam Ranganathaswamy', place: 'Srirangam, Tamil Nadu' },
    ],
    attireByRegion: [
      { region: 'Tamil Nadu', note: 'New traditional wear — women in silk (Kanjeevaram) sarees, men in veshti with angavastram or a shirt.' },
    ],
    greeting: 'Puthandu Vazthukkal! (Happy Tamil New Year)',
    tip: 'Puthandu is solar-fixed (~14 April). Start the day with mango pachadi — its six tastes are a beautiful reminder that the year will hold all of life’s flavours.',
  },

  // ─────────────────────── BIHU ───────────────────────
  {
    slug: 'bihu',
    foodByRegion: [
      {
        "region": "Magh (Bhogali) Bihu, Uruka eve",
        "note": "Women prepare chira (flattened rice), pitha, laru and curd; families gather fish and, if possible, meat for the feast, and in tribal communities women make rice beer."
      },
      {
        "region": "Magh Bihu, Sankranti day",
        "note": "The meal is vegetarian: tekeli pitha, sunga pitha and sunga saul (sticky rice rolled in milk and gur); the evening meal is rice, black gram curry and fried yam."
      },
      {
        "region": "Day after Magh Bihu",
        "note": "Maghi panta: soaked leftover rice eaten with dal."
      },
      {
        "region": "Assam (hospitality)",
        "note": "Pitha, laru (coconut and sesame ladoos), nimki and mah korai are central to the festival; guests are offered a gamosa and then tea with pitha and laru."
      }
    ],
    prasadByRegion: [
      {
        "region": "Meji / bhelaghar (Magh Bihu dawn)",
        "note": "Offerings are made to Agni before the structures are set alight; elders bless the gathering, and partly burnt sticks are placed in fields and near fruit trees, believed to boost fertility."
      },
      {
        "region": "Vaishnavite tradition",
        "note": "After the burning, people gather for devotional hymn singing (nam-prasanga)."
      }
    ],
    image: '/festivals/bihu.jpg',
    name: 'Bihu',
    alsoKnown: 'Bohag/Rongali Bihu; Magh/Bhogali Bihu; Kati/Kongali Bihu',
    emoji: '🪕',
    accent: '#C62828',
    deity: 'Agrarian — the earth, cattle and new year (Goru Bihu to cattle)',
    deityGroup: 'Other deities',
    deityNote: 'Assam’s set of three seasonal festivals; the grandest, Bohag (Rongali) Bihu, is the Assamese New Year and spring festival of music and dance.',
    season: 'Spring',
    months: [4],
    whenText: 'Bohag Bihu around 14–15 April; Magh Bihu mid-January; Kati Bihu mid-October',
    calendarBasis: 'Solar — Bohag Bihu on Mesha Sankranti (Assamese new year)',
    duration: 'Bohag Bihu: up to 7 days',
    dates2026: 'Bohag Bihu 14–15 April 2026 (Magh Bihu ~15 Jan; Kati Bihu ~17 Oct)',
    dates2027: 'Bohag Bihu 14–15 April 2027',
    dates2028: 'Bohag Bihu ~13–14 April 2028 (confirm locally)',
    dateNote: 'Assam has three Bihus: Bohag/Rongali (April — new year & spring, the biggest), Magh/Bhogali (January — harvest feasting) and Kati/Kongali (October — austere, lamp-lighting). The April and January ones are solar-fixed.',
    regionText: 'Assam and the Assamese diaspora',
    significance:
      'Bihu is the soul of Assamese culture — a set of three festivals marking the agricultural year. Bohag (Rongali) Bihu, the Assamese New Year in mid-April, is the grandest: a joyous week of spring, fertility, music and dance welcoming the sowing season. Magh (Bhogali) Bihu in January is a festival of harvest feasting and bonfires, and Kati (Kongali) Bihu in October is an austere, prayerful festival of lamps for a good crop.',
    mythology: 'Bihu has pre-Vedic, agrarian and fertility roots, woven over time into the Hindu calendar. Goru Bihu, the cattle-worship day, honours the animals that sustain farming; the festival celebrates the earth’s fertility and the renewal of the agricultural cycle rather than a single deity-myth.',
    history: 'Bihu predates and blends with Hindu tradition, central to Assamese identity for centuries; the Bihu dance and husori songs are its living cultural heart.',
    ritualSteps: [
      { when: 'Goru Bihu (day 1 of Bohag)', step: 'Bathe and worship the cattle with turmeric, feeding them special food in thanks.' },
      { when: 'Manuh Bihu (day 2)', step: 'Bathe, wear new clothes, and seek the blessings of elders by offering them a gamosa (woven towel).' },
      { when: 'Husori', step: 'Groups move house to house singing husori and performing the Bihu dance, blessing each home.' },
      { when: 'Magh Bihu', step: 'Build Meji bonfires and bhelaghar huts; feast on the harvest; play traditional games.' },
    ],
    regional: [
      { region: 'Upper & Lower Assam', note: 'Bohag Bihu with community Bihu dance, husori troupes and open-air cultural functions.' },
      { region: 'Assam (statewide)', note: 'Magh Bihu bonfires and feasts in January; Kati Bihu lamps by the tulsi and paddy fields in October.' },
      { region: 'Assamese diaspora', note: 'Rongali Bihu celebrated with cultural functions wherever Assamese communities live.' },
    ],
    food: ['Pitha (rice cakes) and laru (coconut-sesame laddoos)', 'Doi-chira (curd and flattened rice)', 'Til pitha and ghila pitha', 'Fish and meat dishes for the feast'],
    prasad: ['Offerings to cattle on Goru Bihu', 'Pitha and laru shared among all'],
    dance: [
      { name: 'Bihu dance', note: 'Assam’s iconic, energetic folk dance of spring, performed by young men and women to the dhol, pepa and gogona.' },
      { name: 'Husori', note: 'Processional group singing that blesses each household during Bohag Bihu.' },
    ],
    temples: [
      { name: 'Kamakhya Devi Temple', slug: 'kamakhya-devi-temple', place: 'Guwahati, Assam — the great Shakti Peetha' },
      { name: 'Assam’s temples & naamghars', q: 'temple Assam', place: 'Local worship during the Bihu season' },
    ],
    attireByRegion: [
      { region: 'Assam', note: 'The traditional mekhela chador — women in the cream-and-red handwoven two-piece, often Muga silk; men in dhoti-kurta with a gamosa around the neck for the Bihu dance.' },
    ],
    greeting: 'Rongali Bihur xubhechha! (Happy Bihu)',
    tip: 'Bohag Bihu in April is the grandest — time it for the open-air Bihu dance performances. The gamosa, offered to elders and guests, is the festival’s emblem of respect.',
  },

  // ─────────────────────── TULSI PUJAN DIWAS ───────────────────────
  {
    slug: 'tulsi-pujan-diwas',
    foodByRegion: [
      {
        "region": "Vaishnava temples",
        "note": "Tulsi leaves are included in the bhog offered to Vishnu."
      }
    ],
    prasadByRegion: [
      {
        "region": "Homes with a Tulsi plant",
        "note": "Water is offered to the plant as part of its worship."
      }
    ],
    image: '/festivals/tulsi-pujan-diwas.jpg',
    name: 'Tulsi Pujan Diwas',
    alsoKnown: 'Tulsi Pujan Day',
    emoji: '🪴',
    accent: '#2E7D32',
    deity: 'Goddess Tulsi (and Lord Vishnu)',
    deityGroup: 'Vishnu & Avatars',
    deityNote: 'A day dedicated to worshipping the sacred Tulsi (holy basil) plant, revered in every Hindu home as a living goddess of purity and devotion.',
    season: 'Winter',
    months: [12],
    whenText: '25 December each year',
    calendarBasis: 'A fixed-date observance (25 December)',
    duration: '1 day',
    dates2026: '25 December 2026',
    dates2027: '25 December 2027',
    dates2028: '25 December 2028',
    dateNote: 'Tulsi Pujan Diwas is observed on the fixed date of 25 December each year.',
    regionText: 'Across India, promoted by various Hindu cultural and spiritual organisations',
    significance:
      'Tulsi Pujan Diwas honours the sacred Tulsi (holy basil) plant — worshipped in almost every Hindu courtyard as a living goddess who purifies the home, wards off negativity and is dearest of all plants to Lord Vishnu. The day is a celebration of Tulsi’s spiritual, cultural and medicinal importance, and of rooting one’s festivities in India’s own devotional heritage.',
    mythology: 'Tulsi was once Vrinda, a woman of such great chastity that her virtue made her husband invincible; when that virtue was broken, she was blessed by Vishnu to become the sacred Tulsi plant, eternally dear to him and present in his worship (no offering to Vishnu is complete without a Tulsi leaf). She embodies purity, devotion and protection.',
    history: 'Tulsi worship is ancient, but Tulsi Pujan Diwas as a dedicated 25-December observance was popularised in recent decades by Hindu spiritual and cultural organisations as a celebration of indigenous tradition.',
    ritualSteps: [
      { when: 'Morning', step: 'Clean and decorate the Tulsi vrindavan (the plant’s pedestal) with rangoli.' },
      { when: 'Worship', step: 'Offer water, kumkum, flowers and a lit lamp to the Tulsi plant; circumambulate it.' },
      { when: 'Recitation', step: 'Sing the Tulsi stotra and Tulsi aarti; resolve to care for a Tulsi plant through the year.' },
      { when: 'Prasad', step: 'Offer and share prasad; distribute Tulsi leaves as a blessing.' },
    ],
    regional: [
      { region: 'Across India', note: 'Observed in homes, temples and by spiritual organisations with Tulsi worship and lamp-lighting.' },
      { region: 'Vaishnava temples', note: 'Special worship of the temple Tulsi and distribution of Tulsi prasad.' },
    ],
    food: ['Satvik prasad', 'Panchamrit with Tulsi leaves', 'Sweets offered to the deity'],
    prasad: ['Tulsi leaves and charanamrit', 'Panchamrit', 'Sweets'],
    dance: [
      { name: 'Bhajan & aarti', note: 'Devotional singing of the Tulsi stotra and aarti rather than dance.' },
    ],
    temples: [
      { name: 'Vishnu & Krishna temples', slug: 'banke-bihari-temple', place: 'Vrindavan — where Tulsi is central to worship' },
      { name: 'Temples with a sacred Tulsi', q: 'Vishnu temple', place: 'Tulsi worship at home and temple' },
    ],
    attire: ['Simple, clean traditional wear for the home worship'],
    greeting: 'Happy Tulsi Pujan Diwas!',
    tip: 'A gentle, home-centred observance — a lovely day to plant or tend a Tulsi, offer it water and a lamp, and learn the Tulsi stotra.',
  },

  // ─────────────────────── PATETI (PARSI NEW YEAR) ───────────────────────
  {
    slug: 'pateti',
    foodByRegion: [
      {
        "region": "Navroz breakfast",
        "note": "Sweet sev (vermicelli cooked in sugar syrup, topped with almonds, raisins and cardamom-nutmeg powder), eaten with sweet dahi."
      },
      {
        "region": "Navroz lunch",
        "note": "Patra ni machhi (pomfret in green chutney, steamed in banana leaf), sali boti, saffron pulao, and yellow dal with steamed rice."
      },
      {
        "region": "Dessert",
        "note": "Lagan nu custard, a baked custard of milk, cream, eggs, sugar and nuts, served on auspicious occasions; falooda is also served."
      },
      {
        "region": "Pateti eve",
        "note": "Homes are decorated with rangolis and torans, and families gather for meals and gifts."
      }
    ],
    prasadByRegion: [
      {
        "region": "Agiary (fire temple)",
        "note": "Devotees in traditional dress offer fruit, sandalwood, milk and flowers to the fire."
      },
      {
        "region": "Navroz table (home)",
        "note": "A table is set with a sacred book, candles, a mirror, an image of Zarathustra, fruits, flowers, coins, sugar and a goldfish bowl."
      },
      {
        "region": "Shared sweets",
        "note": "Sev with sweet dahi is shared with family and visitors as a festive sweet, not temple prasad."
      }
    ],
    image: '/festivals/pateti.jpg',
    name: 'Pateti & Navroz',
    alsoKnown: 'Parsi New Year; Jamshedi Navroz; Nowruz',
    emoji: '🕯️',
    accent: '#00838F',
    deity: 'Ahura Mazda (the Wise Lord of Zoroastrianism)',
    deityGroup: 'Parsi',
    deityNote: 'Pateti is the Zoroastrian day of introspection and repentance that precedes Navroz, the Parsi New Year. Included here by request, as one of the few festivals in this guide from outside the Hindu tradition.',
    season: 'Monsoon',
    months: [8],
    whenText: 'Mid-August (Shahenshahi calendar, as followed by most Indian Parsis); Jamshedi Navroz falls on 21 March',
    calendarBasis: 'Zoroastrian Shahenshahi calendar — Pateti on the last day of the old year, Navroz on the first (Roj Hormazd, Mah Fravardin)',
    duration: '1–2 days',
    dates2026: 'Pateti ~15 August 2026; Navroz ~16 August 2026 (Shahenshahi)',
    dates2027: 'Pateti ~16 August 2027; Navroz ~17 August 2027 (Shahenshahi)',
    dateNote: 'Most Indian Parsis follow the Shahenshahi calendar, placing Navroz in mid-August. Jamshedi Navroz (the Fasli/Iranian reckoning) is on the spring equinox, 21 March. Confirm with the community calendar.',
    regionText: 'Parsi (Zoroastrian) communities — Mumbai, Gujarat (Udvada, Navsari), Pune',
    significance:
      'Navroz is the Zoroastrian New Year, and Pateti the day of self-reflection that precedes it — a time to repent past wrongs (“pateti” means repentance), resolve to live by good thoughts, good words and good deeds, and begin the year renewed. For the Parsi community of India, it is the most joyous festival of the year, celebrated with prayer at the fire temple, charity, feasting and family.',
    mythology: 'Navroz is linked in legend to the mythical King Jamshid (Jamshed) of ancient Persia, who is said to have established the festival, which is why the spring new year is called Jamshedi Navroz. In Zoroastrian faith the day celebrates renewal, the triumph of light and truth (asha) over darkness, and devotion to Ahura Mazda.',
    history: 'The Parsis — Zoroastrians who migrated from Persia to the western coast of India over a thousand years ago to preserve their faith — have kept Navroz and Pateti through the centuries. Udvada in Gujarat, home to the sacred Iranshah Atash Behram, is the community’s holiest centre.',
    ritualSteps: [
      { when: 'Pateti (day of repentance)', step: 'Reflect on the past year, repent wrongs, and resolve to follow good thoughts, good words and good deeds.' },
      { when: 'Preparation', step: 'Clean and decorate the home; draw rangoli (chalk toran) at the doorway; wear new clothes.' },
      { when: 'Navroz morning', step: 'Visit the fire temple (Agiary/Atash Behram) for prayers (jashan) and thanksgiving before the sacred fire.' },
      { when: 'Celebration', step: 'Exchange greetings, give to charity, and share a grand festive meal with family and friends.' },
    ],
    regional: [
      { region: 'Mumbai', note: 'The largest Parsi community — fire-temple visits, family gatherings and festive Parsi feasts.' },
      { region: 'Udvada & Navsari (Gujarat)', note: 'Udvada, home of the Iranshah Atash Behram, is the holiest Parsi pilgrimage centre.' },
      { region: 'Pune & other cities', note: 'Prayers at the local agiary and community celebrations.' },
    ],
    food: ['Sali boti and patra ni machhi', 'Ravo and sev (sweet vermicelli)', 'Dhansak', 'Falooda and Parsi sweets'],
    prasad: ['Sandalwood offered to the sacred fire', 'Sev and ravo shared as festive sweets'],
    dance: [
      { name: 'Community celebrations', note: 'A festival of prayer, feasting and family gatherings rather than ritual dance.' },
    ],
    temples: [
      { name: 'Iranshah Atash Behram, Udvada', q: 'Udvada Atash Behram', place: 'Gujarat — the holiest Parsi fire temple' },
      { name: 'Fire temples (Agiary)', q: 'Parsi fire temple', place: 'Mumbai, Navsari, Pune — Parsi places of worship' },
    ],
    attireByRegion: [
      { region: 'Parsi community', note: 'Traditional Parsi finery — women in the exquisite embroidered gara saree, men in the dagli (white coat) with a pheta or topi.' },
    ],
    greeting: 'Navroz Mubarak! / Saal Mubarak!',
    tip: 'Included by request, as one of the few festivals in this guide from outside the Hindu tradition. Note that most Indian Parsis celebrate Navroz in August (Shahenshahi calendar), while Jamshedi Navroz is on 21 March.',
  },

  // ───────────────────────────── SKANDA SASHTI ─────────────────────────────
  {
    slug: 'skanda-sashti',
    history: "The Sangam-era Tirumurugarruppadai, attributed to Nakkirar, praises Murugan and describes the six abodes (Arupadai Veedu), which include Tiruchendur. The story of his victory over the asura Surapadma and his brothers is told in the Sankara Samhita of the Skanda Purana, rendered into Tamil as the Kanda Puranam by Kachiyappa Sivachariyar of Kumarakottam, Kanchipuram; scholars date him variously, from the 8th to about the 10th century or later. A sculpture at Tiruchendur depicts the combat with Surapadma. The Kanda Sashti Kavacham, recited during the vratam, is a much later hymn, composed in the 19th century by Devaraya Swamigal at Chennimalai. The six-day fast and the seashore enactment at Tiruchendur grew out of this Puranic narrative.",
    ritualSteps: [
      {
        "when": "Day 1 (Pratipada, start of the vratam)",
        "step": "Temples begin with yaga salai puja, and many hoist a sacred flag, followed by kappu kattuthal, the tying of a sacred thread on the deity and on devotees."
      },
      {
        "when": "Days 1 to 5",
        "step": "Daily abhishekam of the utsava deity, with alankaram (decoration)."
      },
      {
        "when": "Through the six days",
        "step": "Devotees recite the Kanda Sashti Kavacham. At Palani six works are recited daily, in order: Tirumurugarruppadai, Kandar Kalivenba, Kandar Anubhuti, Kandar Alankaram, Kanda Sashti Kavacham and Kanda Puranam. At home a lamp is lit."
      },
      {
        "when": "Through the six days",
        "step": "Fasting varies by family and temple, from fruit and milk only or one vegetarian meal a day to a full fast on Sashti, and at Palani some keep a waterless fast. Meat, fish, eggs and alcohol are avoided."
      },
      {
        "when": "Day 6, small hours",
        "step": "At Tiruchendur the sanctum opens around 1 am and the Vishwaroopa Deeparadhana follows, with the Udaya Marthanda abhishekam and yaga salai pujas in the morning."
      },
      {
        "when": "Day 6, late afternoon",
        "step": "The utsava image of Jayanthinathar (Chinnakumarar at Palani) is carried in procession, and the battle with Surapadma and his brothers is enacted and the demons overcome (Soorasamharam)."
      },
      {
        "when": "Day 6, after the enactment",
        "step": "At Tiruchendur a puja follows at the Santhosa Mandapam. Many devotees bathe in the sea and end their fast."
      },
      {
        "when": "Day 7",
        "step": "Thirukalyanam, the celestial wedding of Murugan with Deivanai (Devasena), is held the next day, at Tiruchendur around midnight or early morning, and at Palani at the hill temple and the Periyanayaki temple."
      }
    ],
    regional: [
      {
        "region": "Tiruchendur (Thoothukudi)",
        "note": "Soorasamharam is staged on the seashore in the late afternoon of the sixth day, with the image of Jayanthinathar and images of the asuras brought from the temple to the beach; Thirukalyanam follows the next day."
      },
      {
        "region": "Palani",
        "note": "Six Tamil devotional works are recited each day, a Soorasamharam drama is performed, and on the sixth day large images of the asuras on chariots are destroyed as Chinnakumarar processes from the hill temple and returns. Murugan's wedding to Valli is held on day seven."
      },
      {
        "region": "Singapore & Malaysia",
        "note": "Temples such as Sri Thendayuthapani (Singapore) and the Batu Caves Sri Subramaniar Temple (Selangor) hold daily abhishekam and archanai, Kanda Sashti Kavacham and Thiruppugazh recitation, and a Soorasamharam enactment; Tirukalyanam is commonly the day after. Sri Kandaswamy Kovil in Brickfields, Kuala Lumpur, keeps the fast from Pirathamai tithi to Sashti, with the Thirukkalyanam abhishekam the day after."
      }
    ],
    foodByRegion: [
      {
        "region": "Tamil Nadu (vratam foods)",
        "note": "Devotees fast at different levels, from fruit and milk only or one simple vegetarian meal a day to a full fast on Sashti. Meat, fish, eggs and alcohol are avoided."
      },
      {
        "region": "Palani",
        "note": "Panchamirtham, made of banana, cow ghee, cardamom, jaggery and honey, with dates and sugar candy added, is the temple's best-known offering. Many devotees fast on each Sashti of the festival, some for the whole day and some without water."
      },
      {
        "region": "Tiruchendur",
        "note": "Devotees end the fast after Soorasamharam, many after bathing in the sea."
      },
      {
        "region": "Singapore & Malaysia",
        "note": "Practices vary from one vegetarian meal a day to a full fast on Sashti; meat, fish, eggs and alcohol are avoided, and a lamp is lit at home."
      }
    ],
    attireByRegion: [
      {
        "region": "Tamil Nadu (kavadi devotees)",
        "note": "Yellow is commonly worn by kavadi devotees, associated with purity and auspiciousness, and turmeric paste (manjal) is applied to the body before the procession."
      },
      {
        "region": "Kavadi devotees",
        "note": "Those carrying kavadi (decorated structures carried on the shoulders) often walk long distances barefoot to fulfil vows."
      }
    ],
    prasadByRegion: [
      {
        "region": "Palani",
        "note": "Panchamirtham, which carries a Geographical Indication tag, is the best-known prasadam."
      }
    ],
    image: '/festivals/skanda-sashti.jpg',
    name: 'Skanda Sashti',
    alsoKnown: 'Kanda Sashti, Soorasamharam, Kandha Shashti',
    emoji: '🔱',
    accent: '#D9480F',
    deity: 'Lord Murugan (Kartikeya / Skanda)',
    deityGroup: 'Murugan',
    deityNote: 'The warrior son of Shiva and Parvati, commander of the devas, worshipped above all in Tamil Nadu.',
    season: 'Autumn',
    months: [10, 11],
    whenText: 'October–November — a six-day vratam ending on the sixth day (Soorasamharam)',
    calendarBasis: 'Shukla Shashthi of Kartik (Tamil month Aippasi); the fast runs from Shukla Pratipada for six days',
    duration: '6 days',
    regionText: 'Tamil Nadu — Tiruchendur, Palani, Tiruttani, Swamimalai and the six Arupadai Veedu abodes; also Malaysia & Sri Lanka',
    significance:
      'Skanda Sashti commemorates Lord Murugan’s victory over the demon Surapadman and his army — the triumph of divine light and discrimination over ego, arrogance and evil. The six days of fasting recall the six days of the cosmic battle, ending with Soorasamharam, the dramatic slaying of the demon.',
    howToCelebrate: [
      'Observe the six-day vratam with fasting (many take only fruit, milk or a single sattvic meal), temple visits and recitation of the Kanda Sashti Kavacham.',
      'Worship Murugan with his vel (lance), peacock and rooster flag; offer abhishekam and archana at a Murugan temple.',
      'On the sixth day, witness or enact Soorasamharam — the re-enactment of the demon’s destruction — followed by Tiru Kalyanam (the divine wedding of Murugan with Deivanai, also called Devasena).',
    ],
    howCelebrated: [
      'Tiruchendur: the grandest Soorasamharam on the seashore draws lakhs — an enormous open-air enactment of the battle.',
      'Across Tamil Nadu: six days of kavacham recitation, kavadi offerings and processions of the vel.',
      'Malaysia, Singapore & Sri Lanka: large Tamil-diaspora observances with kavadi and abhishekam.',
    ],
    food: ['Sattvic fasting food — fruit, milk, sabudana', 'Panchamirtham (the famous Palani ghee-fruit sweet)', 'Simple rice and payasam to break the fast'],
    prasad: ['Panchamirtham (Palani)', 'Vibhuti (sacred ash) and chandan', 'Tender rose-apple, honey and fruit offered to Murugan'],
    dance: [
      { name: 'Kavadi Attam', note: 'The ecstatic burden-bearing dance of Murugan devotees, pots of milk swaying on the kavadi.' },
      { name: 'Soorasamharam enactment', note: 'A dramatic performance of the slaying of Surapadman, performance-scale at Tiruchendur.' },
    ],
    temples: [
      { name: 'Arulmigu Subramaniya Swamy Temple', q: 'Tiruchendur Murugan temple', place: 'Tiruchendur, Tamil Nadu — the great Soorasamharam' },
      { name: 'Palani Murugan Temple', q: 'Palani Murugan temple', place: 'Palani, Tamil Nadu — Dandayudhapani' },
      { name: 'Tiruttani Murugan Temple', q: 'Tiruttani Murugan temple', place: 'Tiruttani, Tamil Nadu' },
      { name: 'Swamimalai & the six Arupadai Veedu', q: 'Arupadai Veedu Murugan', place: 'Across Tamil Nadu' },
    ],
    dates2026: 'Six-day vratam in November 2026; Soorasamharam ~15 November 2026 (confirm the Aippasi dates locally)',
    dates2027: 'Soorasamharam in early November 2027 (confirm locally)',
    dateNote: 'A Shashthi (sixth-tithi) vratam falls every lunar month, but the great six-day Kanda Sashti is the one in the Tamil month Aippasi (Kartik), ending in Soorasamharam. The Gregorian date shifts each year — confirm with your temple.',
    mythology:
      'The demon Surapadman, hardened by a boon, oppressed the devas and the three worlds. The gods appealed to Shiva, from whose third eye sprang six sparks that became six infants, raised by the Krittika stars and merged into the six-faced Shanmukha — Murugan. Given the vel by his mother Parvati, the young commander led the divine army and, over six days, destroyed Surapadman’s forces. When the demon took the form of a great mango tree, Murugan split it with his vel; its halves became his peacock mount and the rooster on his banner.',
    attire: ['Devotees often wear saffron or yellow during the vratam', 'Kavadi bearers in saffron/yellow dhoti, vibhuti across the body', 'Women in traditional silk sarees for temple darshan'],
    greeting: 'Haro Hara! / Vel Muruga!',
    tip: 'For the single most powerful scene, time a visit to Tiruchendur on Soorasamharam day — the seashore enactment is unforgettable.',
  },

  // ───────────────────────────── VARALAKSHMI VRATAM ─────────────────────────────
  {
    slug: 'varalakshmi-vratam',
    history: "Varalakshmi Vratam is known chiefly through its vrata katha rather than dated records. Popular accounts attribute the vow to the Skanda Purana, where Shiva describes it to Parvati as a vow beneficial to married women, though no dated textual source is documented. In the best-known story Charumati (of Kundinapura in some tellings) is told in a dream to worship Lakshmi in Shravana, and prosperity follows; another telling names Padmavati of Kosala. Accounts differ on whether Lakshmi or Vishnu appears in the dream. The vow is observed on the Friday before Shravana Purnima, mainly in Tamil Nadu, Andhra Pradesh, Telangana and Karnataka.",
    ritualSteps: [
      {
        "when": "Day before (Thursday)",
        "step": "Wash the puja vessels and lamps, and prepare the thoram: a turmeric-smeared sacred thread of nine strands with nine knots. In Tamil Nadu a padi pooja is done on Thursday evening, with turmeric and kumkum lines at the room entrances and a lamp lit."
      },
      {
        "when": "Friday morning",
        "step": "Bathe, dress in a silk saree, clean the puja area and draw a rice-flour rangoli. Spread a banana leaf and raw rice on a platform, traditionally in the north-east corner."
      },
      {
        "when": "Before the puja",
        "step": "Fill a copper, brass or silver kalasha with water, rice, betel leaves, turmeric, coins and flowers. Set mango leaves at the mouth and top it with a turmeric-smeared coconut wrapped in cloth, with the kalasha facing east."
      },
      {
        "when": "Before the puja",
        "step": "Fix the goddess's face (silver, brass or made of turmeric) to the coconut and adorn it with a new saree, jewellery and flowers. Light two lamps before it."
      },
      {
        "when": "Start of the puja",
        "step": "Worship Ganesha first, using a small turmeric Ganesha placed on a betel leaf, with jaggery as naivedyam."
      },
      {
        "when": "Main puja",
        "step": "Invite Lakshmi into the kalasha (avahanam) with flowers and akshata, then worship her with the Ashtottara Shatanamavali (108 names) and, in households that follow it, the sixteen-step shodashopachara. In Karnataka karpoora aarti is performed."
      },
      {
        "when": "Main puja",
        "step": "Worship the thoram, then tie it on the right wrist. In Tamil Nadu married women also wear a single turmeric thread (pongu nool) around the neck."
      },
      {
        "when": "After worship",
        "step": "Offer the naivedyam, read or hear the Varalakshmi vrata katha and perform mangala arati."
      },
      {
        "when": "Afternoon or evening",
        "step": "Invite married women and give vayanam or tamboolam: turmeric, kumkum, betel leaves and nuts, bananas, flowers and often a blouse piece or bangles."
      },
      {
        "when": "Next day (Tamil Nadu: Saturday punar pooja)",
        "step": "Offer a short puja and respectfully dismantle the kalasha at an auspicious time. Sip a little of the water as theertha and sprinkle or pour the rest around the house or at a tulsi plant. In some Tamil households the kalasha is instead kept in a vessel of rice to retain the goddess until the next year."
      }
    ],
    regional: [
      {
        "region": "Tamil Nadu",
        "note": "Also called Nonbu or Thorakrandhi pooja. A padi pooja is done on Thursday evening and a punar pooja on Saturday. In some households the goddess's face is turned west and the kalasham is placed inside a drum of rice."
      },
      {
        "region": "Andhra Pradesh & Telangana",
        "note": "The thora has nine strands and nine knots (navasutra). Soaked chickpeas and chalimidi feature among the offerings, and invited women are given turmeric, kumkum, betel leaves, bangles and blouse material."
      },
      {
        "region": "Karnataka (Varamahalakshmi)",
        "note": "An eight-petalled lotus rangoli marks the spot for the kalasha, which is dressed with a new saree, jewellery and sometimes coins or currency notes. In the evening women visit one another's homes to exchange sweets and offerings."
      }
    ],
    foodByRegion: [
      {
        "region": "Tamil Nadu",
        "note": "Four varieties of kolukattai, payasam and vadai are made the day before as naivedyam."
      },
      {
        "region": "Andhra Pradesh & Telangana",
        "note": "Garelu, boorelu, pulihora, paramannam, pulagam and chalimidi, with soaked chickpeas and bananas, are commonly offered."
      },
      {
        "region": "Karnataka",
        "note": "Obbattu, kosambari, puliyogare, huli anna and hesarubele payasa; ven pongal is also prepared as the offering."
      }
    ],
    attireByRegion: [
      {
        "region": "Tamil Nadu & Telugu households",
        "note": "Women bathe and wear a silk saree with gold ornaments; married women wear kumkum and turmeric."
      },
      {
        "region": "Karnataka",
        "note": "Women wear bright saris and gold jewellery, and married women wear kumkum and turmeric on the forehead."
      }
    ],
    prasadByRegion: [
      {
        "region": "Tamil Nadu",
        "note": "Cooked rice, chickpeas, fruit and betel leaves are offered to the participating women; thamboolam of coconut, betel leaf and nut, turmeric, kumkum, a blouse piece, a mirror and a comb is given to invited women."
      },
      {
        "region": "Andhra Pradesh & Telangana",
        "note": "Vayanam of turmeric, kumkum, betel leaves, bananas, flowers, bangles and blouse material is given, with soaked chickpeas and chalimidi from the naivedyam."
      },
      {
        "region": "Karnataka",
        "note": "Ven pongal is the offering, with avalakki and sweets shared among women visiting each other's homes."
      }
    ],
    image: '/festivals/varalakshmi-vratam.jpg',
    name: 'Varalakshmi Vratam',
    alsoKnown: 'Vara Lakshmi Vrata, Varamahalakshmi',
    emoji: '🪷',
    accent: '#B5179E',
    deity: 'Goddess Varalakshmi (the boon-granting form of Lakshmi)',
    deityGroup: 'Devi / Shakti',
    season: 'Monsoon',
    months: [7, 8],
    whenText: 'July–August — the Friday before the full moon of Shravana',
    calendarBasis: 'The Friday (Shravana Shukla Paksha) immediately preceding Shravana Purnima',
    duration: '1 day',
    regionText: 'Tamil Nadu, Andhra Pradesh, Telangana, Karnataka and Maharashtra — above all a married-women’s festival',
    significance:
      'Worshipping Varalakshmi — the form of Lakshmi who grants boons — is said to equal worshipping the Ashta Lakshmi (the eight forms of wealth: prosperity, health, knowledge, progeny, courage, food, victory and fortune). Married women keep the vratam for the wellbeing, prosperity and long life of their husband and family.',
    howToCelebrate: [
      'Set up a kalasha (sacred pot) adorned as the face of the Goddess — draped in a saree, decked with jewellery, turmeric and a coconut crowned with mango leaves.',
      'Tie the sacred yellow thread (thoram) and perform the puja with turmeric, kumkum, flowers and nine kinds of offering; recite the Lakshmi ashtottara and Varalakshmi vratam katha.',
      'Invite married women (sumangalis), offer tamboolam (betel, coconut, fruit, blouse-piece) and seek blessings.',
    ],
    howCelebrated: [
      'Tamil Nadu & Andhra/Telangana: homes are cleaned and decorated with kolam/muggu; the kalasha-Goddess is worshipped and sumangalis exchange tamboolam.',
      'Karnataka (Varamahalakshmi): grand home pujas with elaborate alankara of the Goddess’s face on the kalasha.',
      'Maharashtra & diaspora: observed in Lakshmi temples and homes with the yellow thread and festive feast.',
    ],
    food: ['Pulihora (tamarind rice) and sweet pongal', 'Payasam / kheer', 'Kosambari, vada and festive South Indian spread'],
    prasad: ['Sweet pongal and payasam', 'Turmeric, kumkum and the sacred yellow thread', 'Coconut, fruit and tamboolam offered to the Goddess'],
    dance: [{ name: 'Devotional kirtana', note: 'Lakshmi bhajans and the vratam katha recited among the women of the household.' }],
    temples: [
      { name: 'Ashtalakshmi Temple', q: 'Ashtalakshmi temple Chennai', place: 'Chennai, Tamil Nadu' },
      { name: 'Sri Padmavathi Temple', q: 'Padmavathi temple Tiruchanur', place: 'Tiruchanur, Andhra Pradesh' },
      { name: 'Mahalakshmi Temple', q: 'Mahalakshmi temple Mumbai', place: 'Mumbai, Maharashtra' },
      { name: 'Kolhapur Mahalakshmi (Ambabai)', q: 'Mahalakshmi temple Kolhapur', place: 'Kolhapur, Maharashtra' },
    ],
    dates2026: '28 August 2026',
    dates2027: '~13 August 2027 (confirm locally)',
    dates2028: '~4 August 2028 (confirm locally)',
    dateNote: 'Kept on the Friday on or just before Shravana Purnima, so it shifts each year between late July and late August. Friday is Lakshmi’s day.',
    mythology:
      'The Skanda Purana tells how Goddess Parvati asked Shiva for a vrata that would bless women with all auspiciousness. Shiva taught her the Varalakshmi vratam. In the story of Charumati of Kundinapura, Lakshmi appeared in a dream and asked her to keep the vrata; as Charumati and the women of the town worshipped, their homes filled with gold and prosperity — showing that sincere devotion to Varalakshmi brings every form of wealth.',
    attire: ['Women wear new silk sarees — Kanjeevaram, Pochampally or Mysore silk in red, pink or gold', 'Full traditional jewellery, flowers in the hair', 'The Goddess herself is dressed in a fine saree on the kalasha'],
    greeting: 'Varalakshmi Vratam Shubhakankshalu!',
    tip: 'The heart of the day is at home — but a morning darshan at a Lakshmi temple like Ashtalakshmi or Kolhapur Mahalakshmi makes it complete.',
  },

  // ───────────────────────────── SATYANARAYAN VRATA ─────────────────────────────
  {
    slug: 'satyanarayan-vrata',
    history: "The vrata is linked in tradition to the Revakhanda of the Skanda Purana and the Pratisargaparvan of the Bhavishya Purana, which describe Satyanarayana worship. Scholars disagree on its age: the Revakhanda passage appears in the Calcutta (Vangavasi) edition but not the Bombay (Venkateshwar Press) one, and some scholars treat it as a later addition. In Bengal the worship developed alongside Satya Pir, a figure honoured by both Hindus and Muslims, and vernacular panchali and pala gana narratives were more popular than Sanskrit accounts; one scholar dates the Sanskritised Satyanarayana to the 17th or early 18th century. One scholar notes it has no restriction of caste or gender and no fixed day.",
    ritualSteps: [
      {
        "when": "Before the puja",
        "step": "Clean the space, spread a yellow cloth on the altar and place the image of Satyanarayana. Fill a kalash with water, add a mango leaf or tulsi, top it with a coconut and tie a sacred thread around it."
      },
      {
        "when": "Preparation",
        "step": "Gather the offerings: flowers, tulsi leaves, betel leaves and areca nuts, kumkum, turmeric, panchamrit, bananas and the sheera (wheat flour or rava roasted in ghee with milk, sugar and mashed banana)."
      },
      {
        "when": "Start of puja",
        "step": "Light the ghee and oil lamps, and use incense and camphor. Invoke Ganesha first."
      },
      {
        "when": "Sankalpa",
        "step": "Holding water and a flower in the right palm, state the occasion, the family and the request or thanksgiving."
      },
      {
        "when": "Kalash puja",
        "step": "Invoke the sacred waters into the kalash with the kalash mantra."
      },
      {
        "when": "Main worship",
        "step": "Perform the sixteen-step shodashopachara worship of Vishnu as Satyanarayana, offering flowers and tulsi leaves."
      },
      {
        "when": "Katha",
        "step": "Read the five chapters of the Satyanarayana katha aloud while all present listen; some households blow a conch at key moments."
      },
      {
        "when": "Aarti",
        "step": "Wave the lamp before the deity while everyone sings the Satyanarayana aarti."
      },
      {
        "when": "Conclusion",
        "step": "Offer the sheera and panchamrit to the deity, then distribute them to all present as prasad."
      }
    ],
    regional: [
      {
        "region": "Bengal",
        "note": "Worship merges with the Satya Pir tradition. Some Bengali Brahmin households worship Satyanarayana with shaligrama stones, and the older offering is sinni of flour or rice, sugar, banana and milk; the popular narrative form is the panchali."
      },
      {
        "region": "Annavaram (Andhra Pradesh)",
        "note": "The Satyanarayana Swamy temple on Ratnagiri Hill, with its idol consecrated in 1891, has a mandapam for performing the vratam; Ekadashi is considered the most auspicious day, though it is done on other days too."
      },
      {
        "region": "Bihar and Upper India",
        "note": "Scholars note that the Satya Pir association is found mainly in Bengal; in Bihar and Upper India Satyanarayana is worshipped purely as a form of Vishnu."
      }
    ],
    foodByRegion: [
      {
        "region": "Across India",
        "note": "Sheera of wheat flour or rava roasted in ghee, with warm milk, sugar, mashed ripe banana and cardamom, often with raisins and cashews."
      },
      {
        "region": "Bengal",
        "note": "Sinni (shirni): a mixture of rice or flour, sugar, banana and milk."
      },
      {
        "region": "All regions",
        "note": "Panchamrit of milk, curd, honey, ghee and sugar is offered to the deity."
      }
    ],
    prasadByRegion: [
      {
        "region": "Across India",
        "note": "Sheera is distributed to everyone present after the aarti, and one guide says no one present should refuse it."
      },
      {
        "region": "Bengal",
        "note": "Sinni, the older offering of Satya Pir worship, is shared as prasad."
      },
      {
        "region": "Common to all",
        "note": "Panchamrit is offered and distributed to devotees after the aarti."
      }
    ],
    image: '/festivals/satyanarayan-vrata.jpg',
    name: 'Satyanarayan Vrata',
    alsoKnown: 'Satyanarayan Puja, Satyanarayana Swamy Vratam',
    emoji: '📿',
    accent: '#1971C2',
    deity: 'Lord Vishnu (as Satyanarayana — the embodiment of truth)',
    deityGroup: 'Vishnu & Avatars',
    season: 'Autumn',
    months: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
    whenText: 'Any Purnima (full moon) — most popular on Kartik, Vaishakha and Shravan Purnima, and on auspicious occasions',
    calendarBasis: 'Preferably Purnima (full moon) or Sankranti; may be done on any auspicious day',
    duration: '1 day (a half-day puja)',
    regionText: 'All of India — one of the most widely performed household vratas, especially in the North, East and Maharashtra',
    significance:
      'The Satyanarayan vrata is a vow of gratitude and faith in the Lord as Satya (Truth). Performed to give thanks, to mark a new home, marriage, business or milestone, or simply to invite prosperity and peace, it is famous for being open to all — any person of any means may keep it, offering whatever they can with sincerity.',
    howToCelebrate: [
      'Set a clean altar with an image of Satyanarayana; worship Ganesha and the Navagraha first, then the Lord with tulsi, flowers, fruit and panchamrit.',
      'Listen to the Satyanarayan Katha — its five chapters, each ending with the fruit of devotion and the danger of neglecting a vow once taken.',
      'Prepare and offer sapatha/sheera (the semolina prasad) and distribute it to all present; feed guests and the needy.',
    ],
    howCelebrated: [
      'North India & Maharashtra: a very common puja at home for housewarmings, weddings, new ventures and full-moon days.',
      'Bengal & Odisha (Satyapir / Satyanarayan): offered sinni — a mix of flour, banana, sugar and milk.',
      'Andhra & Telangana (Annavaram): the Satyanarayana Swamy temple at Annavaram is the great pilgrimage centre for the vratam.',
    ],
    food: ['Sheera / sapatha — the sooji-ghee-banana prasad', 'Panchamrit', 'A simple sattvic feast shared with guests'],
    prasad: ['Sheera / sinni (semolina or flour, banana, milk, sugar)', 'Panjiri in the North', 'Tulsi, fruit and panchamrit'],
    dance: [{ name: 'Katha recitation', note: 'The five-chapter Satyanarayan Katha read aloud is the devotional centrepiece, not dance.' }],
    temples: [
      { name: 'Sri Satyanarayana Swamy Temple', q: 'Annavaram Satyanarayana temple', place: 'Annavaram, Andhra Pradesh — the premier shrine' },
      { name: 'Any Vishnu temple', q: 'Vishnu temple near me', place: 'The vrata is mostly a household puja' },
    ],
    dates2026: 'Performed year-round; popular full moons in 2026 include Kartik Purnima ~24 Nov 2026',
    dates2027: 'Performed year-round — choose any Purnima or auspicious day',
    dateNote: 'Not a fixed annual festival but a vrata that can be kept on any full-moon or auspicious day; the Purnima after a milestone is the most common choice.',
    mythology:
      'The vrata is described in the Skanda Purana (Reva Khanda), where Sri Narayana himself tells the sage Narada of a simple puja that relieves suffering and grants every wish. Its katha follows a poor brahmin, a woodcutter, a merchant and a king — each prospers when they keep their vow to Satyanarayana, and each meets misfortune the moment they forget or scorn it, teaching that truth and a kept promise are the real wealth.',
    attire: ['Clean traditional dress — the host couple often in new or festive clothes', 'Women in silk sarees, men in kurta or dhoti for the puja'],
    greeting: 'Satyanarayan Bhagwan ki Jai!',
    tip: 'If you keep the vrata, the one unbreakable rule the katha stresses is to actually take and share the prasad — never skip it once the puja is done.',
  },

  // ───────────────────────────── GITA JAYANTI ─────────────────────────────
  {
    slug: 'gita-jayanti',
    history: "The Bhagavad Gita, about 700 verses in 18 chapters, is part of the Mahabharata and records Krishna's teaching to Arjuna at Kurukshetra. Tradition places the discourse at Jyotisar, beneath a banyan tree, and the day on Margashirsha Shukla Ekadashi, also kept as Mokshada Ekadashi. The public festival is recent: the Kurukshetra Development Board began a Gita Jayanti Samaroh in 1989-90, at first a short event of religious and cultural programmes. In 2016 the Haryana government made it the International Gita Mahotsav, which now runs for over a week with fairs, mass Gita recitation and a closing Maha Aarti at Brahma Sarovar. ISKCON temples mark the day mainly with Gita distribution and recitation.",
    ritualSteps: [
      {
        "when": "Early morning",
        "step": "Wake early, bathe, meditate and put on clean clothes. Those keeping the Ekadashi fast observe it fully or on fruit and milk, avoiding grains, rice, onion and garlic."
      },
      {
        "when": "Morning",
        "step": "Sprinkle Ganga water at the place of worship and set up an image of Krishna instructing Arjuna (or a simple picture of Krishna) with a copy of the Gita."
      },
      {
        "when": "Morning",
        "step": "Light incense and a lamp before the image."
      },
      {
        "when": "Morning",
        "step": "Offer flowers, sandalwood paste, tulsi, rice and sweets to Krishna. Vishnu worship and tulsi puja are part of the Mokshada Ekadashi vrat."
      },
      {
        "when": "Morning to midday",
        "step": "Recite a chapter of the Gita (the 18th is considered especially auspicious) and chant mantras to Krishna and Vishnu. Some temples and ISKCON centres hold all-day recitations."
      },
      {
        "when": "Midday",
        "step": "Sing the aarti of Krishna and share the prasad among the family."
      },
      {
        "when": "Through the day",
        "step": "Read or hear the Mokshada Ekadashi vrat katha and spend the day in bhajan and kirtan. Donating food or clothes is encouraged."
      },
      {
        "when": "Evening",
        "step": "Worship Krishna again. At Kurukshetra, lamps are floated on the Brahma Sarovar and Sannihit Sarovar (deepdan)."
      },
      {
        "when": "Dwadashi, next day",
        "step": "Break the fast (parana) within the published Dwadashi window after sunrise."
      }
    ],
    regional: [
      {
        "region": "Kurukshetra (Haryana)",
        "note": "Pilgrims bathe in the Brahma Sarovar and Sannihit Sarovar, and lamps are floated on the water in the evening. The Mahotsav adds a Gita Sobha Yatra, a closing Maha Aarti and the 48 Kos Parikrama of Kurukshetra."
      },
      {
        "region": "Jyotisar Tirtha (Kurukshetra)",
        "note": "The site held to be where the Gita was spoken, about 5 km from Kurukshetra on the Pehowa road. Devotees circumambulate the sacred banyan tree and see the Krishna-Arjuna chariot tableau."
      },
      {
        "region": "Haryana (state festival)",
        "note": "Organised by the Kurukshetra Development Board with Haryana Tourism. Programmes include a Global Gita Path in which thousands of students recite verses together, shloka recitals, Bhagavad Katha and craft fairs."
      },
      {
        "region": "ISKCON temples (India and abroad)",
        "note": "Gita distribution is the main focus, as at ISKCON Bangalore. Some temples recite the Gita in Sanskrit through the day (Houston), and others hold a full recitation lasting about three hours (Potomac)."
      }
    ],
    foodByRegion: [
      {
        "region": "Ekadashi fast (all regions)",
        "note": "Grains, rice, pulses, onion and garlic are avoided. A phalahari fast uses fruit and milk, and a ksheerbhoji fast uses milk products."
      },
      {
        "region": "Naktabhoji (one meal before sunset)",
        "note": "Common foods are sabudana, singhada (water chestnut), shakarkandi (sweet potato), potato and groundnuts. Kuttu and samak (millet rice) are debated as pseudo-grains, so households follow their own family rule."
      },
      {
        "region": "Kurukshetra",
        "note": "Bhandaras (free community kitchens) serve sattvic meals during the Gita Jayanti festival, and the fairs have food stalls."
      }
    ],
    prasadByRegion: [
      {
        "region": "Homes (pan-India)",
        "note": "Tulsi leaves, flowers, rice, sandalwood and sweets are offered to Krishna, and the prasad is then shared among the family."
      },
      {
        "region": "Kurukshetra",
        "note": "Sattvic bhandara meals are served to pilgrims during the festival."
      }
    ],
    image: '/festivals/gita-jayanti.jpg',
    name: 'Gita Jayanti',
    alsoKnown: 'Bhagavad Gita Jayanti, Mokshada Ekadashi',
    emoji: '📖',
    accent: '#0B7285',
    deity: 'Lord Krishna (the Bhagavad Gita)',
    deityGroup: 'Vishnu & Avatars',
    season: 'Winter',
    months: [11, 12],
    whenText: 'November–December — the eleventh day of the bright half of Margashirsha',
    calendarBasis: 'Shukla Ekadashi of Margashirsha (Mokshada Ekadashi)',
    duration: '1 day',
    regionText: 'Kurukshetra (Haryana) above all; ISKCON and Vaishnava temples worldwide',
    significance:
      'Gita Jayanti marks the day Lord Krishna spoke the Bhagavad Gita to Arjuna on the battlefield of Kurukshetra — the only scripture whose "birthday" is celebrated. It honours the day timeless wisdom on duty, devotion and the nature of the self was revealed, lifting Arjuna out of despair into clarity and action.',
    howToCelebrate: [
      'Keep the Mokshada Ekadashi fast; read, recite or hear the eighteen chapters of the Gita.',
      'Perform a special puja of Krishna and the Gita grantha (text); offer tulsi and sweets.',
      'Attend Gita paath, discourses and group recitation (Gita yajna) at temples and ashrams.',
    ],
    howCelebrated: [
      'Kurukshetra: the International Gita Mahotsav runs for days at Jyotisar (the spot of the discourse) and Brahma Sarovar, with aarti, recitations and cultural programmes.',
      'ISKCON & Vaishnava temples: mass Gita recitation, book distribution and 24-hour readings.',
      'Homes & schools: shloka recitation competitions and Gita study.',
    ],
    food: ['Ekadashi fasting food — fruit, singhare/kuttu, sabudana', 'No rice or grains on the Ekadashi fast', 'Simple sattvic prasad'],
    prasad: ['Tulsi and panchamrit offered to Krishna', 'Fruit, makhana and milk sweets', 'Charnamrit'],
    dance: [{ name: 'Gita paath & sankirtan', note: 'Collective chanting of the verses and Krishna kirtan, rather than dance.' }],
    temples: [
      { name: 'Jyotisar (site of the Gita discourse)', q: 'Jyotisar Kurukshetra', place: 'Kurukshetra, Haryana' },
      { name: 'Brahma Sarovar', q: 'Brahma Sarovar Kurukshetra', place: 'Kurukshetra — the Gita Mahotsav' },
      { name: 'ISKCON temples', q: 'ISKCON temple near me', place: 'Worldwide Gita recitation' },
    ],
    dates2026: '20 December 2026 (Mokshada Ekadashi)',
    dates2027: '~9 December 2027 (confirm locally)',
    dates2028: '27 November 2028',
    dateNote: 'Falls on Mokshada Ekadashi in the bright half of Margashirsha, so the Gregorian date shifts each year through late November–December.',
    mythology:
      'On the first day of the Mahabharata war, Arjuna asked Krishna to drive his chariot between the two armies. Seeing his own kinsmen, teachers and friends arrayed to kill one another, Arjuna collapsed in grief and refused to fight. In the verses that became the Bhagavad Gita, Krishna answered his despair — teaching the imperishable self, selfless action (karma yoga), knowledge and loving devotion (bhakti) — and finally revealed his universal cosmic form. Arjuna rose, his doubt dispelled, ready to do his duty.',
    attire: ['Simple clean traditional dress for the fast and recitation', 'Yellow — Krishna’s colour — is favoured'],
    greeting: 'Gita Jayanti ki Shubhkamnayein!',
    tip: 'Kurukshetra’s Gita Mahotsav is the place to be — the evening aarti on the Brahma Sarovar is spectacular.',
  },

  // ───────────────────────────── DATTATREYA JAYANTI ─────────────────────────────
  {
    slug: 'dattatreya-jayanti',
    history: "Dattatreya appears in the Mahabharata and the Puranas (Bhagavata, Markandeya, Brahmanda) as a sage, son of Atri and Anasuya, and is named in the Jabala Upanishad. Wikipedia notes Nath roots in Dattatreya going back to about the 10th century, while Mallinson argues the Naths adopted him around the 18th. The Datta tradition of the Deccan centres on two historical figures held to be his avatars: Sripada Srivallabha (14th century) and Narasimha Saraswati (15th century). Narasimha Saraswati spent the 1441 chaturmas at Audumbar, about 12 years at Narsobawadi and about 23 years at Ganagapur. His life is told in the Marathi Gurucharitra, attributed to Sarasvati Gangadhara. Manik Prabhu (19th century), regarded as a Datta incarnation, founded the Manik Prabhu Sampradaya at Manik Nagar.",
    ritualSteps: [
      {
        "when": "Days before (optional)",
        "step": "Many families keep the Datta Navratra, a nine-day observance ending on Jayanti, and some read the Gurucharitra in the days before."
      },
      {
        "when": "Dawn",
        "step": "Bathe early, in a river or with Ganga water, clean the worship space and keep a fast, avoiding meat and negative thoughts."
      },
      {
        "when": "Morning",
        "step": "Place the image or padukas (footprints) of Dattatreya on a clean seat. Bathe it with holy water and apply sandalwood paste, with turmeric or sindoor in some traditions."
      },
      {
        "when": "Morning",
        "step": "Offer flowers, garlands, incense, lamps and camphor, with sweets such as ladoo or pedha."
      },
      {
        "when": "Through the day",
        "step": "Read or hear the Gurucharitra, Dattatreya Vrata Katha, Datta Prabodh or Avadhuta Gita. Some chant his name a fixed number of times, reportedly 1,000."
      },
      {
        "when": "Evening",
        "step": "Gather at the Datta mandir or home altar for the aarti at the traditional birth time, with bhajans."
      },
      {
        "when": "After the aarti",
        "step": "Distribute prasad. At Ganagapur, pilgrims keeping the Dattavrat vow ask for food from at least five homes (madhukari)."
      },
      {
        "when": "Day or night",
        "step": "Share food with those in need."
      }
    ],
    regional: [
      {
        "region": "Ganagapur (Kalaburagi, Karnataka)",
        "note": "At the Matha the Nirguna Padukas of Narasimha Saraswati are seen through a silver window and anointed with kumkuma and ashtagandha rather than washed. A Maha Naivedya is offered in the afternoon, followed by alms collected by volunteers. The town is vegetarian."
      },
      {
        "region": "Narsobawadi (Shirol, Kolhapur, Maharashtra)",
        "note": "The temple on the Krishna-Panchganga confluence has two padukas, not an image. Daily worship includes Kakad Aarti, Rudrabhishek, an evening Palkhi and Shej Aarti. Datta Jayanti is among its festivals."
      },
      {
        "region": "Audumbar (Sangli, Maharashtra)",
        "note": "Devotees bathe in the Krishna, take darshan of the Dattapadukas, circle the temple under the audumbar (cluster-fig) trees, and read the Gurucharitra under the tree for merit."
      },
      {
        "region": "Manik Nagar (Humnabad, Karnataka)",
        "note": "The Manik Prabhu Samsthan holds a Datta Jayanti festival over several days, drawing pilgrims from Maharashtra, Karnataka and Telangana."
      },
      {
        "region": "Mahur (Nanded, Maharashtra)",
        "note": "India Tourism lists Mahur as a major Datta Jayanti centre. A Mahanubhava temple here has a single-headed image of Dattatreya."
      },
      {
        "region": "Girnar (Junagadh, Gujarat)",
        "note": "Wikipedia lists Girnar among major Datta Jayanti sites. Gujarat Tourism describes a shrine on Dattatreya peak, reached by a long climb of stone steps (about 10,000 to the summit)."
      }
    ],
    foodByRegion: [
      {
        "region": "Ganagapur (Karnataka)",
        "note": "A Maha Naivedya is offered at the Matha in the afternoon, then alms-food is collected and shared. Meat and alcohol are not brought into the town."
      },
      {
        "region": "Narsobawadi (Maharashtra)",
        "note": "The town is known for basundi, kandi pedhe and kavathachi (wood-apple) barfi."
      },
      {
        "region": "Home observance (Maharashtra and Karnataka)",
        "note": "Many keep a fast and avoid non-vegetarian food. Ladoo and pedha are the usual sweets offered."
      }
    ],
    attireByRegion: [
      {
        "region": "Ganagapur (Karnataka)",
        "note": "Visitors are advised to dress modestly and keep silence inside the Matha; there is no prescribed costume."
      }
    ],
    prasadByRegion: [
      {
        "region": "Ganagapur (Karnataka)",
        "note": "The afternoon Maha Naivedya is offered at the Matha, and volunteers then collect alms-food."
      },
      {
        "region": "Home and temple worship",
        "note": "Ladoo or pedha is offered after the Vrata Katha and aarti and distributed. Sharing food with those in need is encouraged."
      }
    ],
    image: '/festivals/dattatreya-jayanti.jpg',
    name: 'Dattatreya Jayanti',
    alsoKnown: 'Datta Jayanti',
    emoji: '🪔',
    accent: '#5C3D2E',
    deity: 'Lord Dattatreya (the combined form of Brahma, Vishnu & Shiva)',
    deityGroup: 'Other deities',
    deityNote: 'Datta is the three-headed, six-armed Guru-deity — the Trimurti as one, flanked by four dogs (the Vedas) and a cow (the earth / Kamadhenu).',
    season: 'Winter',
    months: [11, 12],
    whenText: 'November–December — the full moon of Margashirsha, at sunset',
    calendarBasis: 'Purnima (full moon) of Margashirsha',
    duration: '1 day (preceded by a 7-day Gurucharitra parayana in many places)',
    regionText: 'Maharashtra & Karnataka above all — Gangapur, Narasimhawadi (Narsobawadi), Audumbar, Mahur and Girnar',
    significance:
      'Dattatreya Jayanti celebrates the birth of Lord Datta — the ultimate Guru, who unites the creative, sustaining and dissolving powers of the Trimurti in one form. He is revered as the Adi-Guru of the Nath and Dattatreya sampradayas, the one who takes 24 gurus from nature itself, and the deity most associated with surrender to the Guru.',
    howToCelebrate: [
      'Read the Gurucharitra over the seven days leading up to the Purnima (saptaha parayana).',
      'On the Jayanti, perform Datta puja and paduka (sandal) worship at sunset — the hour of Datta’s birth; offer bhajan and aarti.',
      'Observe a fast and visit a Datta kshetra; serve food, as Datta is the Lord of abhiksha (alms) who never refuses a devotee.',
    ],
    howCelebrated: [
      'Gangapur (Karnataka) & Narsobawadi (Maharashtra): the great Datta kshetras hold huge sunset celebrations, palkhi and continuous Gurucharitra recitation.',
      'Maharashtra: homes and Datta mandirs keep the seven-day parayana and the birth-moment aarti.',
      'Girnar (Gujarat): pilgrims climb to the Dattatreya peak, one of his most sacred seats.',
    ],
    food: ['Sattvic fasting food on the vrata', 'Sabudana khichdi and fruit', 'Prasad of the kshetra kitchens'],
    prasad: ['Sunthwada / sugar-and-dry-ginger prasad in Maharashtra', 'Tirtha and paduka tirth', 'Khichdi/alms food, as Datta is Lord of alms'],
    dance: [{ name: 'Bhajan & palkhi', note: 'Datta bhajans and the palkhi (palanquin) procession of the paduka carry the devotion.' }],
    temples: [
      { name: 'Shri Kshetra Gangapur', q: 'Gangapur Datta temple', place: 'Kalaburagi, Karnataka — the foremost Datta kshetra' },
      { name: 'Narasimhawadi (Narsobawadi)', q: 'Narsobawadi Datta temple', place: 'Kolhapur district, Maharashtra' },
      { name: 'Audumbar & Mahur', q: 'Audumbar Datta temple', place: 'Maharashtra' },
      { name: 'Dattatreya Temple, Girnar', q: 'Girnar Dattatreya temple', place: 'Junagadh, Gujarat' },
    ],
    dates2026: '23 December 2026',
    dates2027: '~13 December 2027 (confirm locally)',
    dates2028: '1 December 2028',
    dateNote: 'Celebrated on Margashirsha Purnima, so the Gregorian date shifts each year through December. The puja is done at sunset, Datta’s traditional birth-hour.',
    mythology:
      'The sage Atri and his wife Anasuya were renowned for their tapas and Anasuya’s unmatched chastity (pativrata). To test her, the Trimurti — Brahma, Vishnu and Shiva — came as guests and demanded she serve them unclothed. By the power of her virtue she turned the three gods into infants and nursed them; when Brahma, Vishnu and Shiva revealed themselves, they blessed the couple and were born to them as one child with three heads — Dattatreya, "the one given" (datta) by the gods.',
    attire: ['Simple clean clothes for the vrata and parayana', 'Saffron among the Datta sampradaya'],
    greeting: 'Digambara Digambara Shripada Vallabha Digambara!',
    tip: 'If you can, be at Gangapur or Narsobawadi for the sunset aarti on the Jayanti — the moment of Datta’s birth is the emotional peak.',
  },

  // ───────────────────────────── CHITRA PURNIMA ─────────────────────────────
  {
    slug: 'chitra-purnima',
    history: "Chitragupta, the divine scribe who records human deeds for Yama, is worshipped in parts of India, and Tamil Nadu marks him on the full moon of Chithirai. The best-known shrine is the Chitragupta temple at Kanchipuram, whose masonry is dated by inscriptions to the 9th century CE and attributed to the medieval Cholas; two metal images of Chitragupta and his consort Karnikambal were found during repairs in 1911, and the temple was consecrated in 1918 and 1994. In Madurai the same season is the Chithirai festival, and the 17th-century king Thirumalai Nayak is said to have merged the separate Shaiva and Vaishnava observances into one celebration. In much of North India, Chitragupta Puja is instead held after Diwali.",
    ritualSteps: [
      {
        "when": "The night before",
        "step": "Clean the house and draw a kolam at the entrance and puja room; many families include Chitragupta's footprints with a small umbrella, hand fan and flag. Some leave the south side of the kolam open as his entrance and wipe it away after the puja."
      },
      {
        "when": "The night before",
        "step": "Wash a muram (winnowing tray), divide it into nine sections with kolam and fill each with one of the nine grains (navadhaniyam); add a raw mango and a coconut. Write Chitragupta's names on a sheet of paper and keep a pen beside it."
      },
      {
        "when": "Early morning",
        "step": "Take a head bath and begin the fast. Many keep a salt-free fast (uppilla viratham) and prepare the offerings without salt; some avoid cow's milk and ghee, using buffalo or coconut milk."
      },
      {
        "when": "Morning, before the puja",
        "step": "Cook the naivedyam: typically unsalted white pongal or chakkarai pongal, sweet pidi kozhukattai, panagam (jaggery water), neer mor (spiced buttermilk) and raw mango pachadi."
      },
      {
        "when": "At an auspicious time, avoiding Rahu Kalam and Yama Kandam",
        "step": "Light the lamp and set out the muram, paper and pen, betel leaves and nuts, banana and coconut, with the naivedyam in front."
      },
      {
        "when": "During the puja",
        "step": "Offer the food to Chitragupta, chanting \"Om Hreem Chitraguptaya Namah\", and pray for forgiveness of wrongs."
      },
      {
        "when": "Close of puja",
        "step": "Show the lamp, incense and camphor aarti."
      },
      {
        "when": "After the puja",
        "step": "Donate rice, vegetables, dal and a dakshina in the muram, and share the prasad. Some devotees also bathe in a river or temple tank and visit a temple."
      }
    ],
    regional: [
      {
        "region": "Kanchipuram (Tamil Nadu)",
        "note": "Chitragupta temple: Chitra Pournami is the major festival there. Women devotees traditionally fast or eat salt-free food through the day, and village accountants have worshipped here for their profession. The Kayastha community regards Chitragupta as its patron."
      },
      {
        "region": "Thirukkodikaval (Tamil Nadu)",
        "note": "The Shiva temple (Thirukoteeswarar) has separate shrines for Chitragupta and Yama, and the day is widely observed there."
      },
      {
        "region": "Madurai",
        "note": "Devotees worship Shiva at the Meenakshi temple, recalling the legend of Indra at Madurai. The city's Chithirai festival brings the Meenakshi Thirukalyanam and Lord Kallazhagar's entry into the Vaigai river."
      },
      {
        "region": "Mangaladevi temple (Vannathiparai, near the Tamil Nadu-Kerala border)",
        "note": "The hill temple of Kannagi, heroine of the Silappathikaram, is open to pilgrims only during the Chitra Pournami festival. It lies in Theni district, Tamil Nadu, and is also reached from Kerala's Idukki side, where she is called Mangaladevi."
      },
      {
        "region": "North India",
        "note": "Chitragupta is worshipped mainly after Diwali (Chitragupta Puja)."
      }
    ],
    foodByRegion: [
      {
        "region": "Tamil Nadu homes",
        "note": "Salt-free white pongal or chakkarai pongal, sweet pidi kozhukattai (steamed rice-flour balls with jaggery and coconut) and raw mango pachadi."
      },
      {
        "region": "Cooling drinks",
        "note": "Panagam (jaggery water) and neer mor (spiced buttermilk) are prepared at home for the puja."
      },
      {
        "region": "Madurai",
        "note": "During the Chithirai festival neer mor and panakam are given out free in the summer heat, and annadhanam (free meals) is served on the streets around temples."
      },
      {
        "region": "Fasting households",
        "note": "Salt is avoided (uppilla viratham); some families also avoid cow's milk and milk products that day, using buffalo or coconut milk."
      }
    ],
    prasadByRegion: [
      {
        "region": "Tamil Nadu homes",
        "note": "Unsalted white pongal or chakkarai pongal, pidi kozhukattai, panagam and neer mor, with betel leaves, banana and coconut, offered to Chitragupta and then shared."
      },
      {
        "region": "Madurai",
        "note": "Neer mor and panakam are distributed free as a cooling offering during the festival."
      },
      {
        "region": "Muram offering",
        "note": "Rice, vegetables, dal and dakshina are placed in the muram and donated after the puja."
      }
    ],
    image: '/festivals/chitra-purnima.jpg',
    name: 'Chitra Purnima',
    alsoKnown: 'Chitra Pournami, Chithirai Pournami',
    emoji: '📜',
    accent: '#C92A2A',
    deity: 'Chitragupta (the celestial keeper of karmic records)',
    deityGroup: 'Other deities',
    deityNote: 'Chitragupta records every being’s deeds for Yama; the full moon beside the Chitra nakshatra is his special day.',
    season: 'Summer',
    months: [4, 5],
    whenText: 'April–May — the full moon of the Tamil month Chithirai',
    calendarBasis: 'Full moon of the Tamil solar month Chithirai (usually Vaishakha Purnima in the lunar calendar), when the moon is near the Chitra nakshatra',
    duration: '1 day',
    regionText: 'Tamil Nadu (Chitragupta worship; Madurai’s Chithirai festival) and parts of North India',
    significance:
      'Chitra Purnima honours Chitragupta, the divine accountant who keeps the record of every soul’s good and bad deeds. Devotees worship him to seek forgiveness for past wrongs and a clean ledger of karma. In Madurai the same season brings the Chithirai festival — the celestial wedding of Meenakshi and Sundareswarar and the journey of Lord Kallazhagar.',
    howToCelebrate: [
      'Worship Chitragupta with a lamp, betel, fruit and a symbolic offering of a written account; pray for forgiveness of knowing and unknowing sins.',
      'Keep a fast and give charity — the day is considered ideal for settling karmic debts through good deeds.',
      'Take a holy bath and offer to Shiva/Vishnu; in Tamil Nadu, visit the Chitragupta temple at Kanchipuram.',
    ],
    howCelebrated: [
      'Tamil Nadu: special puja to Chitragupta; the famous Chitragupta temple at Kanchipuram sees large crowds.',
      'Madurai (Chithirai Thiruvizha): the grand Meenakshi Thirukalyanam and the Kallazhagar river-entry draw enormous crowds around this full moon.',
      'North India: observed as Chaitra Purnima with Satyanarayan puja and holy bathing.',
    ],
    food: ['Unsalted white pongal or sweet chakkarai pongal (many keep a salt-free fast)', 'Panagam (jaggery water) and neer mor (buttermilk)', 'Payasam'],
    prasad: ['Rice, payasam and fruit offered to Chitragupta', 'Betel and coconut', 'Panchamrit'],
    dance: [{ name: 'Temple utsavam', note: 'In Madurai, the Chithirai festival’s processions and the Thirukalyanam are the great spectacle.' }],
    temples: [
      { name: 'Sri Chitragupta Swamy Temple', q: 'Chitragupta temple Kanchipuram', place: 'Kanchipuram, Tamil Nadu — a rare Chitragupta shrine' },
      { name: 'Meenakshi Amman Temple (Chithirai festival)', slug: 'meenakshi-amman-temple', place: 'Madurai, Tamil Nadu' },
    ],
    dates2026: '~1 May 2026 (confirm locally)',
    dates2027: '~20 May 2027 (confirm locally)',
    dates2028: '~8 May 2028 (confirm locally)',
    dateNote: 'The full moon of the Tamil month Chithirai, so it falls in late April or May. In some years it coincides with Vaishakha Purnima; confirm the exact date for your region.',
    mythology:
      'When Yama, the lord of death, found he could not single-handedly keep account of every being’s deeds, Brahma produced a being from his thought (chitta) — Chitragupta — to maintain the perfect ledger of each soul’s karma. On Chitra Purnima devotees honour him so that their record may be read with mercy; a well-known story tells of a king whose single act of charity on this day outweighed a lifetime of faults in Chitragupta’s book.',
    attire: ['Traditional South Indian dress for temple visits — silk sarees and veshti', 'Simple clean clothes for the home puja'],
    greeting: 'Chitra Pournami Nalvazhthukkal!',
    tip: 'If you’re near Madurai around this full moon, the Chithirai festival — Meenakshi’s celestial wedding — is one of South India’s greatest temple spectacles.',
  },

  // ───────────────────────────── ADI SHANKARA JAYANTI ─────────────────────────────
  {
    slug: 'shankara-jayanti',
    history: "Adi Shankara is traditionally said to have been born at Kaladi (Kalady) on the Periyar river in Kerala to a Nambudiri Brahmin family. His dates are uncertain: older works give 788-820 CE, while modern scholarship generally favours roughly 700-750 CE. At least eleven biographies exist, but all were written centuries after his death and mix legend with tradition, so his life cannot be reconstructed with certainty. Tradition credits him with commentaries on the Brahma Sutra, the principal Upanishads and the Bhagavad Gita, and with founding monasteries at Sringeri, Puri, Dwaraka and Badrinath. Shankara Jayanti falls on Vaishakha Shukla Panchami; Sringeri holds a multi-day Mahotsava each year, and at Kalady the Kanchi Math and the Ramakrishna Advaita Ashrama have held programmes.",
    ritualSteps: [
      {
        "when": "Morning",
        "step": "A special puja is offered at the shrine or image of Adi Shankara; at Kalady, a Kanchi Math programme included abhishekam, archana and a Ganapathi Homam at the start."
      },
      {
        "when": "Morning",
        "step": "Some centres perform Rudra Abhishekam or other homas, as at the Kanchi Math programme in Kalady."
      },
      {
        "when": "Morning and evening",
        "step": "Vedic recitation (parayana) is held; at Sringeri this includes the Vedas and the Sri Vidyaranya Veda Bhashya on all days."
      },
      {
        "when": "Through the day",
        "step": "Devotees recite Shankara's stotras, and talks recall his life; at Kalady, the Kanakadhara Stotram and the story of his birth have featured."
      },
      {
        "when": "Evening",
        "step": "Pravachanams (discourses) are given at Sringeri each evening in the presence of the Jagadguru, and evening cultural programmes with stotra recitation are held at Kalady."
      },
      {
        "when": "Evening, in some programmes",
        "step": "Deeparadhana (lamp offering) before the image of Shankara, and at the Ramakrishna Advaita Ashrama a closing pushparchana (flower offering) and distribution of prasadam."
      },
      {
        "when": "After the festival days",
        "step": "At Sringeri a rathotsava (chariot procession) of Adi Shankaracharya is held on Shashti, the day after the five-day Jayanti."
      }
    ],
    regional: [
      {
        "region": "Sringeri (Karnataka)",
        "note": "In 2025 the Sringeri Sharada Peetham held a five-day Shankara Jayanti Mahotsava with daily special pujas at the Shankara shrine, Veda parayana, evening discourses, a Veda Pareeksha for students of different Veda shakhas, and a chariot procession on Shashti."
      },
      {
        "region": "Kalady (Kerala), Kanchi Math",
        "note": "In 2013 the Kanchi Kamakoti Peetham held a six-day Mahotsav at the Adi Shankara Keerthi Sthamba Mandapam, an eight-storey memorial where Shankara's padukas are worshipped daily. It opened with Ganapathi Homam and included Rig Veda Samhita Homam, Rudra Abhishekam and evening stotra recitations."
      },
      {
        "region": "Kalady (Kerala), Ramakrishna Advaita Ashrama",
        "note": "In 2025 the ashrama marked the day with puja, a homa and bhajans, a talk on Shankara's life, and closed with pushparchana and distribution of prasadam."
      }
    ],
    foodByRegion: [
      {
        "region": "Kalady (Kerala)",
        "note": "In 2025 a local body's Jayanti procession was given sweets and drinking water at the Ramakrishna Advaita Ashrama."
      }
    ],
    prasadByRegion: [
      {
        "region": "Kalady (Kerala)",
        "note": "Prasadam is distributed after the pushparchana at the Ramakrishna Advaita Ashrama."
      }
    ],
    image: '/festivals/shankara-jayanti.jpg',
    name: 'Adi Shankara Jayanti',
    alsoKnown: 'Shankaracharya Jayanti, Shankara Jayanthi',
    emoji: '🕉️',
    accent: '#E8590C',
    deity: 'Adi Shankaracharya (revered as an incarnation of Lord Shiva)',
    deityGroup: 'Shiva',
    deityNote: 'The 8th-century master who revived Advaita Vedanta and established the four cardinal mathas.',
    season: 'Summer',
    months: [4, 5],
    whenText: 'April–May — the fifth day of the bright half of Vaishakha',
    calendarBasis: 'Shukla Panchami of Vaishakha',
    duration: '1 day',
    regionText: 'Kaladi (Kerala — his birthplace) and the four Amnaya mathas: Sringeri, Dwaraka, Puri and Jyotirmath; Kanchi',
    significance:
      'Shankara Jayanti celebrates the birth of Adi Shankaracharya, who in a life of just 32 years revived Sanatana Dharma, re-established the philosophy of Advaita (non-duality), debated and unified the schools of his age, composed luminous commentaries and hymns, and founded the four mathas that still anchor Hindu monastic tradition.',
    howToCelebrate: [
      'Worship Shankara’s image/padukas; recite his works — Bhaja Govindam, Nirvana Shatkam, Soundarya Lahari and the Vivekachudamani.',
      'Attend discourses on Advaita Vedanta at mathas and ashrams; honour sannyasis and teachers.',
      'Observe the day with study, meditation and charity.',
    ],
    howCelebrated: [
      'Kaladi (Kerala): grand celebrations at his birthplace on the Periyar, with processions and recitations.',
      'Sringeri, Dwaraka, Puri, Jyotirmath & Kanchi: the mathas hold special puja, pada-puja of the acharyas and Vedanta discourses.',
      'Smarta & Advaita communities: Gita/Shankara-stotra recitation and talks on his philosophy.',
    ],
    food: ['Sattvic festive meal', 'Kerala-style feast at Kaladi', 'Prasad of the mathas'],
    prasad: ['Tirtha and vibhuti', 'Fruit and payasam', 'Tulsi and bilva offered to Shiva'],
    dance: [{ name: 'Stotra recitation', note: 'Group recitation of Shankara’s hymns and Vedanta discourse rather than dance.' }],
    temples: [
      { name: 'Adi Shankara Janma Bhoomi Kshetram', q: 'Kaladi Adi Shankara temple', place: 'Kaladi, Kerala — his birthplace' },
      { name: 'Sringeri Sharada Peetham', q: 'Sringeri Sharada temple', place: 'Sringeri, Karnataka' },
      { name: 'Kanchi Kamakoti Peetham', q: 'Kanchi Kamakoti matha', place: 'Kanchipuram, Tamil Nadu' },
    ],
    dates2026: '~21 April 2026 (confirm locally)',
    dates2027: '~10 May 2027 (confirm locally)',
    dateNote: 'Observed on Vaishakha Shukla Panchami, which falls in April or May; some traditions reckon the date slightly differently, so confirm with the matha you follow.',
    mythology:
      'Born to the devout couple Sivaguru and Aryamba at Kaladi after they prayed to Lord Shiva — who, it is said, offered them either a long-lived ordinary son or a short-lived brilliant one, and they chose the latter — Shankara is revered as an amsha of Shiva himself. As a boy he begged leave to become a sannyasi; the famous tale tells how a crocodile seized his leg in the river until his mother consented to his renunciation. He went on to walk the length of Bharat, debating, teaching and founding the four mathas.',
    attire: ['Simple white or traditional dress for the observance', 'Sannyasis and devotees in ochre at the mathas'],
    greeting: 'Adi Shankara Jayanti Shubhashayagalu!',
    tip: 'Kaladi, on the banks of the Periyar in Kerala, is a moving place to mark the day — the shrine stands where he was born.',
  },

  // ───────────────────────────── CHAITRA NAVRATRI ─────────────────────────────
  {
    slug: 'chaitra-navratri',
    history: "Shakta and Vaishnava Puranas describe Navaratri as held two or four times a year. Chaitra, or Vasanta, Navaratri falls near the spring equinox and is regarded as the second most celebrated, after autumn Sharada Navaratri. It begins on Chaitra Shukla Pratipada, the lunar new year in many regions, and ends on Rama Navami, so in Rama traditions it is a nine-day observance leading to Rama's birth. The same day is Navreh in Kashmir, Gudi Padwa in Maharashtra and Ugadi in Andhra Pradesh, Telangana and Karnataka.",
    ritualSteps: [
      {
        "when": "Pratipada morning",
        "step": "After bathing, take the sankalpa, stating your name, gotra and the tithi. Ghatasthapana is done in the first third of the day while Pratipada prevails, with Abhijit muhurta as the fallback. Panchang sites advise avoiding Chitra nakshatra and Vaidhriti yoga where possible, though they are not strictly barred."
      },
      {
        "when": "Pratipada",
        "step": "Spread soil in a clay pot and sow barley (jau). Set a water-filled kalash on it, with five mango leaves at the rim and a coconut wrapped in red cloth on top, and invite Goddess Durga to reside in it for nine days."
      },
      {
        "when": "Pratipada",
        "step": "Set an image of Durga on a red cloth on a raised platform and light a ghee or sesame-oil lamp. Many households keep it burning for all nine days (akhand jyoti)."
      },
      {
        "when": "Morning and evening, daily",
        "step": "Offer lamp, incense, flowers, fruit and sweets, and sprinkle a little water on the barley. Many devotees recite the Durga Saptashati or chant the Durga beej mantra."
      },
      {
        "when": "Days 1 to 9",
        "step": "Worship one form of Navadurga each day, in the order followed in many North Indian traditions: Shailaputri, Brahmacharini, Chandraghanta, Kushmanda, Skandamata, Katyayani, Kalaratri, Mahagauri and Siddhidatri."
      },
      {
        "when": "Throughout the nine days",
        "step": "Many families keep a fast, whose form varies by family: one meal, fruit and milk, or permitted vrat foods. Onion and garlic are avoided and rock salt (sendha namak) is used."
      },
      {
        "when": "Ashtami or Navami",
        "step": "Kanya pujan: invite nine young girls, with a boy optionally as Batuk Bhairava, wash their feet, apply tilak, serve halwa, puri and black chana, give gifts and dakshina, and seek their blessings."
      },
      {
        "when": "Navami",
        "step": "Perform a havan with Durga mantras. The same day is Rama Navami, the birth of Rama."
      },
      {
        "when": "Navami or the day after",
        "step": "Immerse or respectfully dispose of the kalash contents, with the water poured on a plant, and distribute the grown barley shoots as prasad."
      }
    ],
    regional: [
      {
        "region": "Kashmir (Navreh)",
        "note": "Kashmiri Pandits mark the first day as the new year and honour Goddess Sharika, whose dwelling is placed on Hari Parbat. In the late evening before, a thali of rice, coins, pen and paper, a mirror and a calendar is prepared and seen first thing in the morning."
      },
      {
        "region": "Maharashtra (Gudi Padwa)",
        "note": "After an early bath and rangoli, a gudi, a bright silk cloth on a bamboo pole decorated with neem and mango leaves and topped with an inverted copper pot, is raised outside the home."
      },
      {
        "region": "Andhra Pradesh, Telangana and Karnataka (Ugadi)",
        "note": "The day begins with an oil bath, and ugadi pachadi, which mixes sweet, bitter, sour and pungent tastes, is eaten as a reminder to accept all of life's experiences."
      },
      {
        "region": "West Bengal",
        "note": "Durga worship blends with Basanti Puja and Annapurna Puja, in a calmer mood and with fewer rituals than the autumn Durga Puja."
      },
      {
        "region": "Uttarakhand",
        "note": "Devotees visit Shakti temples such as Dhari Devi, recite the Durga Saptashati and join devotional singing, with local fairs."
      },
      {
        "region": "Bihar (Ram Navami)",
        "note": "A Ram Navami fair is held at Sitamarhi, with trade in goods such as pottery, brassware and cloth."
      }
    ],
    foodByRegion: [
      {
        "region": "North India (vrat fare)",
        "note": "Kuttu (buckwheat), singhare (water-chestnut) and rajgira (amaranth) flours for puri and pakora, sama ke chawal (barnyard millet), sabudana, makhana, potato, pumpkin and fruit, with rock salt (sendha namak)."
      },
      {
        "region": "Kanya pujan (north India)",
        "note": "Sooji halwa, puri and kala chana are served to the girls invited on Ashtami or Navami."
      },
      {
        "region": "Maharashtra (Gudi Padwa)",
        "note": "Puran poli and shrikhand are the traditional new-year dishes."
      },
      {
        "region": "Andhra Pradesh, Telangana, Karnataka (Ugadi)",
        "note": "Ugadi pachadi, made with tamarind, neem flowers, jaggery, raw mango and chilli, is the central new-year dish."
      },
      {
        "region": "Kashmir (Navreh)",
        "note": "Walnuts are eaten with a bitter herb called wye, a reminder to take life's bitter experiences along with the good."
      }
    ],
    attireByRegion: [
      {
        "region": "Maharashtra (Gudi Padwa)",
        "note": "In Gudi Padwa processions, women wear nauvari sarees and men wear kurta-pyjama with a pheta (turban)."
      }
    ],
    prasadByRegion: [
      {
        "region": "North India (kanya pujan)",
        "note": "Halwa, puri and black chana are offered to the girls, who are honoured as forms of the Goddess, along with gifts and dakshina."
      },
      {
        "region": "Households keeping ghatasthapana",
        "note": "The barley shoots (jau) grown in the clay pot are distributed to devotees as prasad at the end of the festival."
      },
      {
        "region": "Households keeping the kalash",
        "note": "The coconut from the kalash is commonly made into a sweet, the rice is donated or made into a sweet, and the water is poured on a plant."
      }
    ],
    image: '/festivals/chaitra-navratri.jpg',
    name: 'Chaitra Navaratri',
    alsoKnown: 'Vasanta Navaratri, Vasant Navratri, Ram Navratri',
    emoji: '🌺',
    accent: '#D6336C',
    deity: 'Goddess Durga in her nine forms (Navadurga)',
    deityGroup: 'Devi / Shakti',
    deityNote: 'The spring Navratri; it also opens the Hindu lunar New Year and culminates in Ram Navami on the ninth day.',
    season: 'Spring',
    months: [3, 4],
    whenText: 'March–April — nine nights from the first day of bright-half Chaitra',
    calendarBasis: 'Chaitra Shukla Pratipada to Navami; day 1 is the lunar New Year (Gudi Padwa/Ugadi), day 9 is Ram Navami',
    duration: '9 nights',
    regionText: 'North & West India, and the Shakti Peethas — Vaishno Devi, Jammu; Jwalaji; Chintpurni',
    significance:
      'Chaitra (spring) Navaratri is the second of the year’s great nine-night Devi festivals. Beginning on the Hindu New Year’s day, devotees worship the nine forms of Durga over nine nights; the festival culminates on the ninth day in Ram Navami, the birth of Lord Rama, uniting Shakti worship with the start of a new year and the Rama story.',
    howToCelebrate: [
      'Install the ghatasthapana (kalash) and sow barley seeds on day 1; worship one of the Navadurga forms each night with the Durga Saptashati.',
      'Keep the nine-day fast (fruit, kuttu, sabudana, samak rice); do kanya pujan (worship of young girls) on Ashtami/Navami.',
      'Celebrate Ram Navami on the ninth day with Rama puja, jhanki and recitation of the Ramayana.',
    ],
    howCelebrated: [
      'North India: nine days of fasting, Durga and Rama worship; grand crowds at Vaishno Devi and the Himachal Shakti Peethas.',
      'Maharashtra, Karnataka & Andhra: the festival opens with Gudi Padwa / Ugadi, the regional New Year.',
      'Ayodhya & Ram temples: the ninth day, Ram Navami, is the great celebration of Rama’s birth.',
    ],
    food: ['Navratri fasting fare — kuttu/singhare puri, sabudana khichdi, samak rice, fruit', 'Kanya-pujan bhog: halwa, puri and kale chane', 'No onion or garlic; grains and ordinary salt avoided by those fasting (sendha namak is used)'],
    prasad: ['Halwa, puri and kala chana (kanya pujan)', 'Panchamrit and fruit offered to the Goddess', 'Barley shoots from the ghatasthapana'],
    dance: [{ name: 'Garba (early)', note: 'Devotional garba in some communities, though it is far grander in Sharad Navratri.' }],
    temples: [
      { name: 'Vaishno Devi', q: 'Vaishno Devi temple Katra', place: 'Katra, Jammu & Kashmir' },
      { name: 'Kanaka Durga Temple', slug: 'kanaka-durga-temple', place: 'Vijayawada, Andhra Pradesh' },
      { name: 'Jwalaji & Chintpurni', q: 'Jwalaji temple Himachal', place: 'Himachal Pradesh — Shakti Peethas' },
      { name: 'Mehandipur / Devi shrines', q: 'Durga temple near me', place: 'Across North & West India' },
    ],
    dates2026: '19–26 March 2026 (Ram Navami on 26 March)',
    dates2027: '7–15 April 2027 (Ram Navami on 15 April)',
    dates2028: '27 March – 3 April 2028 (Ram Navami on 3 April)',
    dateNote: 'Begins on Chaitra Shukla Pratipada — the same day as Gudi Padwa and Ugadi — and ends on Ram Navami. The Gregorian dates shift each year through March–April.',
    mythology:
      'Like the autumn Navratri, the nine nights honour Durga’s victory over the buffalo-demon Mahishasura, worshipping her nine forms — Shailaputri, Brahmacharini, Chandraghanta, Kushmanda, Skandamata, Katyayani, Kalaratri, Mahagauri and Siddhidatri. In the spring reckoning the festival is bound to the Rama story: it was after a nine-day worship of the Goddess that strength was gathered, and the ninth day marks the birth of Lord Rama at Ayodhya.',
    attire: ['Red, the Goddess’s colour, is especially worn', 'Women in sarees/lehengas for Devi darshan', 'Many follow the day-wise nine colours of Navratri'],
    greeting: 'Chaitra Navratri ki Shubhkamnayein!',
    tip: 'This Navratri opens the Hindu New Year — pair the first day (Gudi Padwa/Ugadi) with the ninth (Ram Navami) for the full arc.',
  },

  // ───────────────────────────── PRADOSHA VRATA ─────────────────────────────
  {
    slug: 'pradosh-vrat',
    history: "The Pradosha vrata is described in the Skanda Purana, in which Sage Shandilya prescribes it to a Brahmin woman, her son and an orphaned prince, who is said to regain his kingdom. A separate account says the gods approached Shiva at twilight on the thirteenth lunar day and found him with Parvati, so that hour is regarded as auspicious. The worship window is traditionally about three hours, from roughly 1.5 hours before sunset to 1.5 hours after. Manuals describe several kinds, from the daily evening Nitya pradosha to Maha Pradosha, which some texts place on a Saturday in the dark fortnight. Today the observance centres on Shiva temples, many of which hold public pradosham worship twice a month.",
    ritualSteps: [
      {
        "when": "Morning",
        "step": "Take a vow (sankalpa) and begin the fast. Two methods are described: a fast from sunrise to the evening puja, or a 24-hour fast with a night vigil. Those who cannot fast fully keep a partial fast of fruit, water and juices."
      },
      {
        "when": "About an hour before sunset",
        "step": "Bathe and put on clean clothes before the twilight worship."
      },
      {
        "when": "Pradosha kaal, around sunset",
        "step": "Worship at a Shiva temple or at home. At home, Shiva is invoked in a kalasha (water pot) set on a lotus mandala and covered with darbha grass, or a Shivalinga or picture of Shiva is used."
      },
      {
        "when": "Pradosha kaal",
        "step": "Honour Shiva together with Parvati, Ganesha, Kartikeya and Nandi. At temples the Shiva and Nandi images receive abhishekam (ritual bathing)."
      },
      {
        "when": "Pradosha kaal",
        "step": "Bathe the linga with water and offer bilva (bael) leaves, incense and a lamp. Lighting even a single lamp during pradosha is described as meritorious."
      },
      {
        "when": "Pradosha kaal",
        "step": "Chant the Maha Mrityunjaya mantra 108 times, or \"Om Namah Shivaya\" if that is not possible."
      },
      {
        "when": "During the puja",
        "step": "Listen to or read the Pradosha vrata katha, or chapters of the Shiva Purana."
      },
      {
        "when": "Close of the puja",
        "step": "Perform aarti, take the kalasha or abhishekam water as tirtha and apply sacred ash (vibhuti) to the forehead. Those on the sunrise-to-sunset fast break it after the evening puja."
      }
    ],
    regional: [
      {
        "region": "Tamil Nadu temples",
        "note": "Pradosham at Shiva temples includes abhishekam and lamp worship (deepa aradhana) of the lingam and Nandi, and devotees circle Nandi chanting. Temples named for the observance include Annamalaiyar (Tiruvannamalai), Kapaleeshwarar (Chennai), Meenakshi Sundareswarar (Madurai), Ekambareswarar (Kanchipuram) and the Nataraja temple at Chidambaram."
      },
      {
        "region": "South India",
        "note": "A festival image of Shiva and Parvati seated on Nandi is taken in procession in some temples."
      },
      {
        "region": "Saturday (Shani or Maha Pradosha)",
        "note": "Pradosha falling on a Saturday is treated as especially auspicious, and some texts call it Maha Pradosha."
      }
    ],
    foodByRegion: [
      {
        "region": "Full fast",
        "note": "No food through the day; the sunrise-to-sunset fast is broken after the evening puja, while the 24-hour fast with a night vigil runs on until the next morning."
      },
      {
        "region": "Partial fast (all regions)",
        "note": "Fruit, plain water and fruit juices; sabudana khichdi and sabudana vada are also accepted."
      },
      {
        "region": "Who should not fast fully",
        "note": "Children, older people, pregnant women and those with health conditions or on serious medication are advised not to keep a complete fast."
      }
    ],
    attireByRegion: [
      {
        "region": "All regions",
        "note": "Devotees bathe about an hour before sunset; no region-specific costume is associated with the vrata. Many apply vibhuti (sacred ash) on the forehead after the puja."
      }
    ],
    prasadByRegion: [
      {
        "region": "Temples and homes",
        "note": "The kalasha or abhishekam water is shared as tirtha, along with vibhuti applied to the forehead."
      },
      {
        "region": "Offerings to Shiva",
        "note": "Bilva leaves, water, a lamp, incense and food offerings (naivedya) are offered; some texts prescribe a closing gift (dana) of a pot, a cloth and an image of Shiva."
      }
    ],
    image: '/festivals/pradosh-vrat.jpg',
    name: 'Pradosha Vrata',
    alsoKnown: 'Pradosham, Pradosh',
    emoji: '🔱',
    accent: '#364FC7',
    deity: 'Lord Shiva (with Goddess Parvati)',
    deityGroup: 'Shiva',
    season: 'Winter',
    months: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
    whenText: 'Twice every lunar month — the thirteenth tithi (Trayodashi), worshipped at twilight (pradosh kaal)',
    calendarBasis: 'Trayodashi of both the bright and dark fortnights; the puja is done in the pradosha window around sunset',
    duration: 'The evening twilight (pradosh kaal)',
    regionText: 'All of India — every Shiva temple; Saturdays (Shani Pradosh) and Mondays (Soma Pradosh) are especially prized',
    significance:
      'Pradosha is the sacred twilight of the thirteenth tithi, held to be the moment Lord Shiva is most pleased and dances in bliss between his horns of the bull Nandi. Worship in this short window is said to wash away sin and grant health, wealth and liberation; it is one of the most beloved of all Shaiva vratas.',
    howToCelebrate: [
      'Fast through the day; bathe and worship Shiva in the pradosh kaal — roughly 1.5 hours before and after sunset (about three hours in all).',
      'Offer abhishekam with water, milk, honey and bilva (bael) leaves; light a lamp and recite the Pradosha Stotra and Shiva Panchakshari.',
      'Circumambulate the Nandi and Shiva linga; break the fast after the twilight puja.',
    ],
    howCelebrated: [
      'Tamil Nadu: Pradosham is observed with great fervour — the Nandi abhishekam and the somaskanda procession draw crowds at every Shiva temple.',
      'North India: Shani Pradosh (Saturday) and Som Pradosh (Monday) are kept for specific blessings.',
      'Everywhere: a quiet, twice-monthly evening of bilva, lamp and Shiva chanting.',
    ],
    food: ['Fasting fare through the day', 'Fruit and milk', 'A simple sattvic meal after the twilight puja'],
    prasad: ['Bilva (bael) leaves and vibhuti', 'Milk and panchamrit abhishekam tirtha', 'Fruit offered to Shiva'],
    dance: [{ name: 'Somaskanda procession', note: 'In Tamil temples the deity is taken in procession between Nandi’s horns during pradosham.' }],
    temples: [
      { name: 'Any Shiva temple', q: 'Shiva temple near me', place: 'Pradosham is kept at every Shiva shrine' },
      { name: 'The Pancha Bhoota Sthalams', q: 'Pancha Bhoota Stalam Shiva temple', place: 'Tamil Nadu — especially grand pradosham' },
    ],
    dateNote: 'Not an annual festival but a recurring vrata that falls twice each lunar month on Trayodashi; look up the Trayodashi dates for your month, and keep the puja in the pradosh (sunset) window.',
    mythology:
      'At the churning of the cosmic ocean, the deadly halahala poison arose and threatened all creation. Lord Shiva drank it to save the worlds, holding it in his throat — which turned blue (Nilakantha). The gods worshipped him in the twilight of Trayodashi as he recovered, and a pleased Shiva danced between the horns of Nandi; that twilight became forever the pradosha, the most auspicious hour to worship him.',
    attire: ['Simple clean clothes for the evening puja', 'Rudraksha and vibhuti among devotees'],
    greeting: 'Om Namah Shivaya!',
    tip: 'The window is short — reach the temple about an hour before sunset so you’re there for the Nandi abhishekam at pradosh kaal.',
  },

  // ───────────────────────────── GAYATRI JAYANTI ─────────────────────────────
  {
    slug: 'gayatri-jayanti',
    history: "The Gayatri Mantra is found in the Rigveda (Mandala 3, hymn 62, verse 10), addressed to Savitr, the solar deity, and is attributed to the sage Vishvamitra, to whom Mandala 3 is also credited. Teaching it to a young student is an important part of the traditional upanayana ceremony. In the Majjhima Nikaya (92) the Buddha calls Savitri the chief of Vedic metres. In the late twentieth century the All World Gayatri Pariwar, founded by Pt Shriram Sharma Acharya, spread the mantra widely through Gayatri yajnas. Most panchangs, and this site, place Gayatri Jayanti on Jyeshtha Shukla Ekadashi, the day after Ganga Dussehra; the Gayatri Pariwar marks it with Ganga Dussehra, and some regions observe it on Shravana Purnima.",
    ritualSteps: [
      {
        "when": "Early morning",
        "step": "At Gayatri Chetna Kendras, such as the one at Sanpada, Navi Mumbai, the day begins at about 5:30 am with meditation and aarti."
      },
      {
        "when": "Morning",
        "step": "Chant the Gayatri Mantra individually or in a group; at the Sanpada Gayatri Temple collective chanting ran until about 9 am."
      },
      {
        "when": "Morning",
        "step": "Perform a havan (yagya) with the mantra; Gayatri Pariwar centres hold a Panchkundiya Gayatri Mahayagya, and Pariwar families also perform a yagya at home."
      },
      {
        "when": "During the day",
        "step": "Sanskar ceremonies such as Gayatri Diksha, Yagyopaveet (sacred thread), Annaprashan and Mundan are performed at Gayatri Pariwar centres."
      },
      {
        "when": "Close of the programme",
        "step": "Take a collective pledge to practise the values of the mantra, then distribute prasad."
      }
    ],
    regional: [
      {
        "region": "Haridwar (Uttarakhand)",
        "note": "Shantikunj, the Gayatri Pariwar headquarters founded by Shriram Sharma Acharya, holds the main celebration, which the Pariwar keeps alongside Ganga Dussehra; it also marks his passing on this day in 1990."
      },
      {
        "region": "Navi Mumbai and Maharashtra",
        "note": "Gayatri Chetna Kendras, such as the one at Sanpada, hold a morning of collective chanting, a Panchkundiya Gayatri Mahayagya and sanskar ceremonies."
      },
      {
        "region": "Gayatri Pariwar households",
        "note": "In the 'Gruhe Gruhe Gayatri Yadnya' campaign, begun in 2019, families perform a yagya at home and install a Gayatri image (devsthapna)."
      }
    ],
    foodByRegion: [
      {
        "region": "Tamil Nadu and South India",
        "note": "Where the day coincides with Avani Avittam (upakarma), women prepare a festive vegetarian meal, typically with koottu, avial, paruppu, payasam and appalam."
      }
    ],
    attireByRegion: [
      {
        "region": "Tamil Nadu and South India (Avani Avittam)",
        "note": "Men observing the upakarma wear a veshti and angavastram and change into a new sacred thread (yajnopavita)."
      }
    ],
    prasadByRegion: [
      {
        "region": "Sanpada, Navi Mumbai",
        "note": "Prasad is distributed at the end of the day's programme."
      }
    ],
    image: '/festivals/gayatri-jayanti.jpg',
    name: 'Gayatri Jayanti',
    alsoKnown: 'Gayatri Japa Day',
    emoji: '📿',
    accent: '#F08C00',
    deity: 'Goddess Gayatri (Vedamata — the mother of the Vedas)',
    deityGroup: 'Devi / Shakti',
    deityNote: 'The personification of the Gayatri Mantra and of the Vedas; sometimes worshipped as the consort of Brahma.',
    season: 'Summer',
    months: [6],
    whenText: 'June — Jyeshtha Shukla Ekadashi (the eleventh day of the bright half of Jyeshtha)',
    calendarBasis: 'Jyeshtha Shukla Ekadashi (June); some lineages keep a Gayatri Japa Day on Shravana Purnima instead',
    duration: '1 day',
    regionText: 'Observed across India by Vedic households and the Gayatri Parivar (Shantikunj, Haridwar)',
    significance:
      'Gayatri Jayanti honours the descent of the Gayatri Mantra — the most revered verse of the Vedas — and the Goddess Gayatri as Vedamata, the mother of all sacred knowledge. It is a day for intensive japa of the mantra, and for rededication to study and righteous living.',
    howToCelebrate: [
      'Perform mass or personal japa of the Gayatri Mantra (108 or more); do a Gayatri havan.',
      'Many families renew their Gayatri vow today; the annual sacred-thread renewal (Upakarma / Avani Avittam) is a separate observance on Shravana Purnima in August.',
      'Worship Gayatri with a lamp, recite the Gayatri Chalisa and resolve to keep daily sandhyavandana.',
    ],
    howCelebrated: [
      'Gayatri Parivar / Shantikunj (Haridwar): very large Gayatri havan and japa gatherings.',
      'South India: the sacred-thread-changing day, Avani Avittam, falls separately on Shravana Purnima in August; Gayatri japa is central to it as well.',
      'Homes: family japa, havan and a renewed vow of daily Gayatri recitation.',
    ],
    food: ['Sattvic havan-day meal', 'Payasam/kheer', 'Fruit and milk for those who fast'],
    prasad: ['Havan prasad and panchamrit', 'Fruit and jaggery', 'Tulsi and flowers offered to Gayatri'],
    dance: [{ name: 'Gayatri japa & havan', note: 'Collective chanting of the Gayatri Mantra and fire-offering, not dance.' }],
    temples: [
      { name: 'Gayatri Shaktipeeth / Shantikunj', q: 'Gayatri temple Shantikunj Haridwar', place: 'Haridwar, Uttarakhand' },
      { name: 'Gayatri temples', q: 'Gayatri temple near me', place: 'Across India' },
    ],
    dates2026: 'Jyeshtha Shukla Ekadashi — June 2026 (already observed this year)',
    dates2027: '14 June 2027 (Jyeshtha Shukla Ekadashi)',
    dates2028: '3 June 2028 (Jyeshtha Shukla Ekadashi)',
    dateNote: 'Gayatri Jayanti is observed on Jyeshtha Shukla Ekadashi in June. Some lineages (for example the Sivananda tradition) keep a Gayatri Japa Day on Shravana Purnima in August; confirm with your own tradition.',
    mythology:
      'The Gayatri Mantra — "Om bhur bhuvah svah, tat savitur varenyam…" — was first revealed to the sage Vishwamitra, a prayer to Savitr (the Sun) for the awakening of the intellect. Gayatri is personified as the Goddess who holds the Vedas, the mother from whom all knowledge flows; her Jayanti marks the day this light of wisdom entered the world, and devotees return the mantra to her in grateful japa.',
    attire: ['Simple white or clean traditional dress for the havan and japa', 'The sacred thread, worn by those who keep it'],
    greeting: 'Gayatri Jayanti ki Shubhkamnayein!',
    tip: 'Even a single mala of 108 Gayatri japa at dawn and dusk is the heart of the day — the mantra, not the scale of the event, is the point.',
  },

  // ───────────────────────────── SRI APPAYYA DIKSHITAR JAYANTI ─────────────────────────────
  {
    slug: 'appayya-jayanti',
    history: "Appayya Dikshita (Dikshitendra) is dated by many accounts to c. 1520-1593 CE, though Hindupedia gives 1554. He is credited with about a hundred Sanskrit works, among them the Sivarkamanidipika, Parimala, Siddhantaleshasangraha, Kuvalayananda and the devotional Atmarpana Stuti. His patron was Chinna Bomma Nayaka of Vellore, who supported him for nearly three decades; an inscription of 1582 at Adayapalam records Chinna Bomma's endowment of a college of 500 scholars studying the Sivarkamanidipika under him, and an inscription at the Kalakanteshwara temple records an endowment for 500 students. He is said to have died at the Nataraja temple in Chidambaram at about 72 or 73. Jayanti observances are recorded at Adayapalam (2015) and at Sri Sankaragurukulam, Srirangam (2019, with an earlier one noted for 1941).",
    ritualSteps: [
      {
        "when": "Morning",
        "step": "At some centres a Mrityunjaya homam is performed; the 2019 Jayanti at Sri Sankaragurukulam, Srirangam (Sringeri tradition), opened with one."
      },
      {
        "when": "Through the day",
        "step": "Devotees hold a parayanam (group recitation) of his works; at Adayapalam in September 2015 one began on the day after the Kanchi Shankaracharya's visit."
      },
      {
        "when": "Afternoon or evening",
        "step": "Scholars or mutt representatives give a talk on his life and contribution; Srirangam held an evening lecture in 2019 and the Kanchi Shankaracharya spoke at Adayapalam in 2015."
      },
      {
        "when": "Close",
        "step": "At Adayapalam in 2015 special aarti was offered at the Kalakanteshwara and Ambal shrines and prasadam was blessed for devotees after the talk."
      }
    ],
    regional: [
      {
        "region": "Adayapalam, Tamil Nadu",
        "note": "Traditionally his native village, with the Kalakanteshwara and Ambal temples; in 2015 the Kanchi Shankaracharya arrived the day after the Jayanti, spoke on his role in Vedic and Shastric learning, and was received by descendants, including an 11th-generation member of his line."
      },
      {
        "region": "Srirangam, Tamil Nadu",
        "note": "Sri Sankaragurukulam, a Sringeri-associated institution, held a Jayanti on 14 October 2019 with a Mrityunjaya homam and an evening lecture; its journal records an earlier Jayanti there on 5 October 1941."
      }
    ],
    image: '/festivals/appayya-jayanti.jpg',
    name: 'Sri Appayya Dikshitar Jayanti',
    alsoKnown: 'Appayya Jayanti, Appayya Dikshitendra Jayanti',
    emoji: '🕉️',
    accent: '#862E9C',
    deity: 'Honours Sri Appayya Dikshitar, the 16th-century Shaiva–Advaita scholar-saint',
    deityGroup: 'Shiva',
    deityNote: 'A towering poet-philosopher and devotee of Shiva, author of over 100 works, who defended Advaita and Shaiva Siddhanta.',
    season: 'Autumn',
    months: [9, 10],
    whenText: 'September–October (Purattasi month) — reckoned by his birth-star, Uttarattadi (confirm locally)',
    calendarBasis: 'His janma-nakshatra, kept by the Advaita mathas and his lineage',
    duration: '1 day',
    regionText: 'Tamil Nadu — Adaiyapalam (his birthplace, near Arani) and Chidambaram; among Smarta brahmin communities',
    significance:
      'The Jayanti honours Sri Appayya Dikshitar, one of the greatest intellects of medieval India — a prolific poet, grammarian, logician and devotee of Lord Shiva. He composed devotional masterpieces such as the Shivarkamanidipika and Atmarpana Stuti, harmonised Advaita Vedanta with Shiva bhakti, and is revered for both his scholarship and his saintliness.',
    howToCelebrate: [
      'Recite his hymns — the Atmarpana Stuti and Shiva stotras; honour his memory with Shiva puja.',
      'Hold discourses on his works and on Advaita at mathas and Sanskrit schools.',
      'Worship Shiva at the temple he was most devoted to; offer scholarship and charity in his name.',
    ],
    howCelebrated: [
      'Adaiyapalam (Tamil Nadu): special worship at the Kalakanteshwara temple he built and his birthplace shrine.',
      'Chidambaram & Advaita mathas: recitation of his stotras and Vedanta talks.',
      'Smarta scholarly circles: lectures honouring his contribution to Sanskrit and philosophy.',
    ],
    food: ['Sattvic festive meal', 'Temple prasad', 'Payasam'],
    prasad: ['Vibhuti and tirtha', 'Bilva and fruit offered to Shiva', 'Panchamrit'],
    dance: [{ name: 'Stotra recitation', note: 'Chanting of the Atmarpana Stuti and his Shiva hymns.' }],
    temples: [
      { name: 'Kalakanteshwara Temple, Adaiyapalam', q: 'Kalakanteshwara temple Adaiyapalam', place: 'Near Arani, Tamil Nadu — built by Appayya Dikshitar' },
      { name: 'Nataraja Temple', q: 'Chidambaram Nataraja temple', place: 'Chidambaram, Tamil Nadu' },
    ],
    dateNote: 'A saint’s jayanti observed chiefly in the Smarta/Advaita tradition and reckoned by his birth-star; the Gregorian date varies by year and lineage — confirm with the matha you follow.',
    mythology:
      'Appayya Dikshitar’s life is wreathed in accounts of his devotion and genius: it is said he once took a mind-steadying herb to test whether his love for Shiva was innate, and poured out the Atmarpana Stuti — a hymn of total self-surrender — proving his bhakti was his very nature. Patronised by the Vijayanagara and Vellore chiefs, he is remembered as a jivanmukta who wore his vast learning as pure devotion to Lord Shiva.',
    attire: ['Simple traditional / white dress for the observance', 'Vibhuti and rudraksha among Shaiva devotees'],
    greeting: 'Har Har Mahadev!',
    tip: 'A quiet, scholarly observance — the fitting way to mark it is to read his Atmarpana Stuti, a hymn of complete surrender to Shiva.',
  },
]

// ── Helpers ────────────────────────────────────────────────────────────────
export const DEITY_GROUPS = [
  'Shiva',
  'Vishnu & Avatars',
  'Devi / Shakti',
  'Ganesha',
  'Murugan',
  'Hanuman',
  'Surya',
  'Other deities',
  'Multi-faith',
  'Sikh',
  'Jain',
  'Buddhist',
  'Parsi',
]

export const SEASONS = ['Winter', 'Spring', 'Summer', 'Monsoon', 'Autumn']

export function getFestival(slug: string): Festival | undefined {
  return FESTIVALS.find(f => f.slug === slug)
}

export function templeHref(t: FestivalTemple): string {
  if (t.slug) return `/temple/${t.slug}`
  const q = t.q || t.name
  return `/explore?q=${encodeURIComponent(q)}`
}
