# DivyaDarshanam Hindi style guide

The site is read by ordinary families across India: grandparents, homemakers, young professionals. They want Hindi they would speak at home or read in a good Hindi newspaper (Dainik Bhaskar, Amar Ujala), not textbook or government Hindi.

## Voice
- Simple, warm, respectful. Address the reader as **आप**. Use **करें / देखें / जानें**, not "कीजिए" chains or "किया जाना चाहिए".
- Never assume the reader's gender: use neutral आप forms (बनाएँ, चलाते रहें / चलाएँ), not feminine forms like "बना रही हैं".
- Short sentences. One idea per sentence. If the English is long, split it.
- Translate the meaning, not word by word. It must read as if written in Hindi first.
- Keep the English text's facts exactly: every number, time, date, quantity, name and condition. Do not add or drop information. Do not add praise or devotion the English does not have.

## Words
- Religious and cultural terms in their normal Hindi form: पूजा, आरती, प्रसाद, भोग, व्रत, तिथि, नक्षत्र, मुहूर्त, दर्शन, अभिषेक, संकल्प, यात्रा, तीर्थ, गर्भगृह, परिक्रमा.
- Everyday words people actually use, including common English loanwords in Devanagari where that is what people say: ऐप, ऑनलाइन, बुकिंग, टिकट, होटल, बस, ट्रेन, एयरपोर्ट, पार्किंग, मोबाइल, कैलेंडर, रिमाइंडर, ईमेल, व्हाट्सऐप, लिंक, मिक्सी, कुकर, ओवन, नॉन-स्टिक.
- Avoid heavy Sanskritised words when a common one exists: use "मदद" not "सहायता प्रदान करना", "शुरू करें" not "प्रारंभ करें", "ज़रूरी" not "अनिवार्य" (unless legal), "पास" not "निकट", "जगह" not "स्थल" (except in names such as "धार्मिक स्थल" where natural).
- Gods and festivals by their usual Hindi names: शिव, विष्णु, देवी दुर्गा, गणेश, हनुमान, दिवाली, होली, नवरात्रि, मकर संक्रांति, गणेश चतुर्थी, जन्माष्टमी.
- Temple, place and dish names: write in Devanagari as locals say them (काशी विश्वनाथ मंदिर, तिरुमला, मोदक, पूरन पोली, उकडीचे मोदक). Do not translate a proper name's meaning.
- Regional names stay regional: a Tamil dish name is written in Devanagari as pronounced in Tamil (सक्करई पोंगल), with the Hindi gloss only where the English gives one.
- Sanskrit shlokas and mantras already in Devanagari stay exactly as they are. Transliterated mantras (Om Namah Shivaya) become Devanagari (ॐ नमः शिवाय).

## Numbers, units, time
- Keep Western digits (1, 2, 3), as most Hindi websites do. Do not convert to ०१२.
- Units: ग्राम, किलो, मिली, लीटर, कप, चम्मच (tsp = छोटा चम्मच, tbsp = बड़ा चम्मच), मिनट, घंटा, किमी.
- Times: "सुबह 6:00 बजे", "शाम 7:30 बजे", "रात 9 बजे", "दोपहर 12 बजे". AM/PM becomes सुबह/दोपहर/शाम/रात.
- Months: जनवरी, फ़रवरी, मार्च, अप्रैल, मई, जून, जुलाई, अगस्त, सितंबर, अक्टूबर, नवंबर, दिसंबर. Hindu months: चैत्र, वैशाख, ज्येष्ठ, आषाढ़, श्रावण, भाद्रपद, आश्विन, कार्तिक, मार्गशीर्ष, पौष, माघ, फाल्गुन.
- States: महाराष्ट्र, गुजरात, तमिलनाडु, कर्नाटक, केरल, आंध्र प्रदेश, तेलंगाना, ओडिशा, पश्चिम बंगाल, उत्तर प्रदेश, मध्य प्रदेश, राजस्थान, पंजाब, हिमाचल प्रदेश, उत्तराखंड, जम्मू और कश्मीर, असम, बिहार, झारखंड, छत्तीसगढ़, गोवा, दिल्ली, हरियाणा, त्रिपुरा, अरुणाचल प्रदेश.

## Punctuation and format
- Full stop is । (purna viram). Question mark, comma, colon as in English.
- Keep every " — " (space, em dash, space) exactly where the English has it: the site uses it to split an item from its note.
- Keep emojis, symbols (✅ ✈️ ₹), bullet characters and line breaks (\n, \n\n) where they are.
- Keep {placeholders} like {n} or {name} unchanged in UI strings.
- Nukta where standard: ज़रूरी, फ़ायदा, ख़र्च (optional but be consistent: use it).

## Never change
ids, slugs, links (http… or /…), image paths, colours, emoji-only fields, category/kind/season codes, numbers, true/false, source titles. The checker (`tsx scripts/i18n/check.ts`) fails any file that changes them.
