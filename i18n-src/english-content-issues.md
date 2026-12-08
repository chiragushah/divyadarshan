# English content issues found during the Hindi translation

The translators kept every fact as written. These are places where the English itself looks wrong, inconsistent or unfinished. Each needs a human decision; fix the English in lib/data, then re-export and update the Hindi file.

## Research notes showing to readers (remove)
- vishwakarma-puja foodByRegion[0]: "The site's existing text names khichuri as the community bhog, which I could not confirm."
- dhanteras foodByRegion[0]: "Wikipedia ties it to Dhanatrayodashi and Dhanvantari, which other sources did not confirm."
- mahamastakabhisheka attireByRegion[0] ("lay devotees' dress was not described in the sources found") and foodByRegion[0] ("(LSE photo essay)").
- gayatri-jayanti prasadByRegion[0]: "no specific items are reported."
- pola foodByRegion: "as listed by Incredible India".

## Likely factual errors
- appayya-jayanti: season Winter / months [1,2], but its own text lists Jayanti events in September–October.
- gayatri-jayanti history: "this site follows Shravana Purnima" but the dates used are Jyeshtha Shukla Ekadashi (June).
- narasimha-jayanti: whenText "May", months [5], but dates2026 is 30 April 2026.
- makar-sankranti history: "tied to the equinoctial reckoning" (it is a solar transit near the winter solstice).
- raksha-bandhan: Krishna's cut finger placed "at the Mahabharata war" (usually the Rajasuya / Shishupala story); check 16 vs 17 August 2027.
- radha-ashtami: 7 September 2027 may be a day early.
- ashadhi-ekadashi: check 13 July 2027.
- kumbh-mela: 2025 crowd "hundreds of millions" vs "tens of millions"; months [1–4] while Nashik 2027 is July–September.
- pateti: says it is "the one non-Hindu festival in this guide" (Paryushan and Buddha Purnima are also there).
- hanuman-jayanti: "Chilkur Balaji (Hanuman nearby)" — Chilkur Balaji is a Venkateswara temple.
- Kuldevi Mangeshi and Shanta Durga: district "South Goa" (Ponda taluka is in North Goa).
- Kuldevi Mahalaxmi Kolhapur: "634 CE (Hemadpanti style)" — Hemadpanti is 13th-century.
- Kuldevi Pavagadh: "Chitra sud 8" (Chaitra).
- Kuldevi Jeen Mata: "Ghoghu" (usually Ghanghu); note mentions two community lists, only one exists.

## Internal contradictions
- skanda-sashti: wedding to Devasena vs Valli and Deivanai vs Valli.
- tulsi-vivaha: "performed on Prabodhini Ekadashi" vs "any day until Kartik Purnima"; fresh fruit "rather than sweets" vs a sweets list.
- teej: 108 births vs a hundred lifetimes.
- pradosh-vrat: worship window ~3 hours vs ~1.5 hours.
- kanwar-yatra: Sultanganj–Deoghar 105 km vs ~100 km.
- vaikuntha-ekadashi: "tamarind-free pulihora" vs pulihora = tamarind rice; "nirjala — no grains" (nirjala means no water).
- chitra-purnima: North India observance Chitragupta Puja vs Satyanarayan puja; spiced food vs salt-free fast.
- ananta-chaturdashi: thread on the arm vs on the wrist.
- varalakshmi-vratam: Kundinyapura/Kundinapura, thoram/saradu, Maharashtra in regions but not history.

## Typos and unclear wording
- gangaur: "Dhaba-batti" (Dal-baati?), "Gunghat".
- nag-panchami: "dindaand patoli"; "live depictions of the Naga".
- kartik-purnima-dev-deepawali howToCelebrate[2] is garbled.
- thrissur-pooram alsoKnown: stray "PADAI".
- govardhan-puja: "bandhani-day treats".
- chaitra-navratri food: "No onion, garlic, grains or salt-fasts as per vow".
- puthandu: six tastes list "sour" and "tangy" (sixth is usually astringent).
- maha-shivaratri prasad: "Bhang … cannabis-leaf" (same thing).

## Site-wide
- Temple counts disagree: footer "356+", contribution modal "from 370", stats bar fallback 294 (live is 445).
- Sign-up page accepts 6-character passwords, the server requires 8.
- Security: /api/admin-request PATCH lets any signed-in user approve requests (no admin check); GET lists all requests.
- Group yatra manage page: "Save & Publish" only saves a draft.
- Manifest success screen always says "kept private".
- Explore "Nearby" fallback reads `lon` but the API returns `lng`.
- Home search box sends a request on every keystroke (debounce not cancelled).
- Packages detail page shows a placeholder urgent contact number (+91 98765 43210) and offers travel months for 2025 only.
- AI planner: "Clear" leaves some fields; auspicious-dates list is built but never shown.
- Prasad: Saraswati Puja "boroi only after the puja" wording; Abadha/Abhada spelling; Golden Temple karah prashad "equal parts".
- Recipes (kheer/charanamrit): Odisha khiri intro mentions camphor not in ingredients, "drops" of solid camphor; Sharad Purnima kheer "without rock salt" (no salt in kheer), "basmati … short-grain"; Bengal payesh "a teaspoon of baking soda" (likely a pinch); Kerala ada pradhaman coconut-milk split adds to 500 ml from a 400 ml can; charanamrit tulsi removal not in method.
- Recipes (puran poli/thekua/sunthavda): sunthavda dry-powder uses " - " not " — " (notes don't split); puran poli dough half vs same size, thick vs thin; bobbatlu soft 1 day vs 2–3; "six plates" for seven roasted items; thekua "Jain … no dairy" (Jains use ghee); kasar rice shade vs sun.
- Recipes (puliyodarai/ven pongal/panchamrit/lohri): ven pongal water ratio says 1:6 but quantities give ~1:4–5; puliyogare "1/2 tsp fenugreek — a small pinch"; "leave out hing" where no hing is used (puliyogare, huggi); huggi cashews listed as an optional add-on but already in recipe; puliyodarai "on the floor … never on a bare floor"; gajak mixture rolled into soft ladoos; Lohri fixed as 13 January.
- Recipes (modak/kosambari/thandai/puri mahaprasad): Puri "no New World vegetables" but uses papaya, beans, chilli; thandai reduction "a third" is really a fifth, "double straining" not in method; "some avoid honey" where none used; Tamil modak cooked vs raw dal measure; nevri heat medium-low vs medium; kosambari "dal never fried" (cooked?), hing for Jains inconsistent; Puri Jain note drops raw banana.
- Recipes (laddu/tahiri/annakut/ghewar): churma "2 cups (400 ml)" (2 cups = 480 ml elsewhere); boondi syrup "108–110" no unit; Tirupati syrup cue unclear; Kashmiri tahar uses " - " separators; Akho tied to Akha Teej in one file, Cheti Chand in another; bajra khichdi 30–40 vs 35–40 min.
- Recipes (chhappan bhog/chakli/naru/aravana): "wash the rice flour" (wash grain, then grind); "Jain … leave out curd and ghee" (Jains eat both); Govardhan Puja and "the day after Diwali" listed as separate days; naru storage 10–14 days vs Assam laru one day.
- Recipes (gujiya/panakam/kheel/makhan): pedakiya frying heat low vs medium-low; karanji "shell is thick" vs rolled coin-thin; muri moa "larger and softer" vs hard-ball syrup; kheel/muri "suitable for fasting" (rice); panakam Jain note drops pepper and dry ginger; "kalkandu as well as mishri" (same thing).
- Recipes (pachadi/panjiri/dalma/pori): karthigai pori "vegan as it is" but uses ghee; dalma papaya preferred vs left out, vegetables pressure-cooked vs added after; habisa dalma uses " - " separators and cites "the Kalinga TV version"; panjiri gond and edible gum listed twice; Puthandu fixed as 14 April; Gudi Padwa "vegan without ghee" where no ghee.
- Recipe notes (enrichment): first-person "I could not verify / I know of no…" in fasting notes (aravana, ada pradhaman, Sindhi tahiri) and origins (makhan-mishri, panjiri, pinda, puliyodarai); ven pongal Jain note says ginger is fine (other files say avoid); coconut listed as a tree nut.
- Recipes (pitha/pongal/appam/narali bhat): pongal "wash rice and dal together" then roasts dal alone; Tamil dal roasted twice; unniyappam "bronze vessels", "Jain … no banana", fresh batter per batch vs keeps a day; nei appam oil vs ghee; narali bhat "fasting version" (rice), Jains skip cloves/cinnamon.
- Recipes (tilgul/khaja/sundal/sev-ravo): khaja Andhra and Bihar files use " - " separators; silao "130-140 C" no degree sign, fennel vs aniseed; "Ganesh Chaturthi, Vinayaka Chavithi" (same festival); guggillu first portion to deity vs to children.
- Recipes (khichdi/kanya pujan/pinda/pana): khichdi water ratios claimed 1:6, 1:5, 1:4 but quantities give ~1:4, 1:3.3, 1:2.7; Odisha khechudi "no chillies" vs "very little chilli"; kanya pujan halwa first vs chana first; "Meethe Chane" title for a tangy recipe; pinda coconut paste with vs without chilli; adhara pana " - " separators.

## Temple data (English, from the database)
Temple translators report that many temple pages contain templated or invented details. Batches 03–04 alone:
- Wrong airports/distances copied from a template (Banke Bihari → Varanasi/Lucknow airports; Banashankari → Mangalore; Bahucharaji → Surat; Bhimakali "20–100 km from Shimla" vs 180 km; Bishnupur "20–80 km from Kolkata").
- Invented places: "Belle Vue Clinic founded by Swami Vivekananda" near Belur Math; Bhoramdeo nearby "Gongula Tea Stall", "Mandawa Waterfall", "Madanpur Lake"; temples listed as nearby to themselves.
- BAPS Mumbai placed in Dadar but directions point to Andheri; Sarangpur called BAPS but belongs to Vadtal Gadi.
- Bhima Devi (an archaeological site) given temple timings, prasad, langar and a dharmashala.
- Date clashes: Birla Mandir Delhi 1938 vs 1939; Bishnupur 17th century vs 1758.
Recommendation: before investor demos, run a fact-check pass on the "how to reach", "nearby places" and "facilities" fields, which look machine-generated.
- Batches 01–02: Ambika Mata Jagat "Khajuraho of Gujarat" (it is in Rajasthan; nearby list is Udaipur city); Badrinath reclining vs seated; Alandi "13-year-old saint wrote Dnyaneshwari"; Ambaji "one of 18 Maha Shakti Peethas"; Bagalkot "80–250 km" from Bangalore (≈500 km); Kollam "Calicut 50–150 km" (≈350 km); Prayagraj pointed to Varanasi/Lucknow airports.
- Batches 05–06: Chinese temples Kolkata "nearest airport to India" (garbage), Dakshineswar "1 km"; Buddhamangalam nearby places are Kanyakumari sights; Perunjeri nearby places are Kanchipuram temples; Chintpurni lists a Goa wildlife sanctuary 30 km away; Colgong description cut off mid-sentence and conflicting distances; Danteshwari placed by Jagdalpur distances though in Dantewada; Chaturshringi 100 vs 200+ steps; Chitrakoot 11 vs 14 years, 5 km vs 12 km; Chottanikkara daily forms differ; Belur "took 103 years"; Brihadeeswarar "shadow disappears at noon" (myth).
- Recipes (halwa/faral/labra/gopalkala): labra Bangladesh and mosaru avalakki use " - " separators; Annavaram sugar vs jaggery; kada prasad vegan line contradicts itself; tikshe fov quantities look low; gopalkala "aarti … Govinda Ala Re Ala" (a Dahi Handi song); faral Lakshmi Puja before Narak Chaturdashi; labra Bangladesh amounts "untested".
- Batches 07–08: Deur Kothar and Dharmrajeshwar carry Sanchi/Bhopal travel text, Buddhist "relics as prasad", langar; EME Temple Vadodara uses Ahmedabad airport/station; Ellora "nearest airport to India" garbage; Dhari Devi "Kanvashram … Vishwamitra", "Pauri Station"; Kampil "Yamuna 3.5 km"; Dodda Basavana duplicated phrase; non-existent stations ("Dakshina Kannada Station", "West Godavari Station"); Gangaikonda Cholapuram lists itself; Elephanta distances from Gateway of India; template airports (Pune/Mumbai → Aurangabad, Bangalore → Mangalore, Kanchipuram → Madurai).
- Batches 17–18: Mandapeshwar Caves (a Shiva cave) tagged deity Buddha/type Buddhist; Mata Kuan Rani tagged Buddhist; Manmodi (Junnar) nearby list is Lonavala sights; Mata Kuan Rani (Mandi) nearby list is McLeod Ganj; Maheshwar lists Indore/Mandu sights; Mahanandi lists itself; Mukteshwar "airport 50–150 km from Bhubaneswar"; Malanada festival months contradict; Muktagiri chief deity differs; Mundeshwari dates differ; Sanjay Gandhi NP listed twice under two names.
- Batches 11–12: Hatkeshwar (Vadnagar) extended text and nearby places are Vadodara; Hastinapur nearby Meerut sights at 3–5 km; Hemkund trek 5/14/19 km; Jharkhand Dham (Giridih) travel and nearby are Ranchi; Jwala Devi nearby are McLeod Ganj sights; Jagannath Nabakalebara "every 12 years" vs 8/12/19; Jeen Mata 2,000 vs 1,200 years; Shimla Christ Church "second oldest in India"; Belur "UNESCO candidate" (listed 2023).
- Batches 15–16: Kilimarathukavu (Kollam) carries Palakkad/Coimbatore travel and nearby text; Kuda, Kolvi, Lenyadri "nearest airport to India" placeholders; Krishna Janmabhoomi (Mathura) → Varanasi/Lucknow airports; Khajuraho → Indore/Bhopal (has its own airport); Kottarakkara lists itself; Kundalpur 63 vs 64 temples; Mahabodhi description ends with an editor's note; Kushinagar called a UNESCO site.
- Batches 21–22: Pindara (Dwarka) travel and nearby are Sidhpur/Patan/Udaipur/Vadodara; Pohale (Kolhapur) nearby are Raigad sights; Purmandal "Chenab" vs Devika; Rameswaram "1,212 m corridor"; Sabarimala "Entry NOT allowed Nov–May"; Pydithalli airports Hyderabad/Vijayawada/Tirupati "30–200 km"; Thiyaganur travel for Perambalur vs Salem; Shikharji "take cable car".
- Batches 19–20: Neelamperoor district (Kottayam, not Alappuzha); "Manasa National Park 35 km" from Guwahati (Manas, ~140 km); Narlai "Desert National Park 60 km"; Nakoda "dedicated to Lord Ranakpur"; Nasik Caves lists Pandavleni (itself); Osian "Hindu (Mahavira…)"; Orchha 16th vs 17th c.; Madikeri "British-era"; Palitana 863 vs ~900 temples, steps; Parassinikadavu "dogs and toddy are offered"; Sitapur Varanasi "50–200 km".
- Batches 23–24: Shanaleshwara (Nalas, Patiala) uses Pathankot airport/station "5–10 km"; Shamlaji/Shanta Durga/Shivneri/Shirwal/Mangitungi distances far off; Shivneri and Shirwal "nearest airport to India"; Shravanabelagola "world's largest monolith" with 3 heights; Saraswati Temple Pushkar describes the Savitri temple; Shivleni lists Ambajogai 15 km (it is in Ambajogai); Shitala Devi Mahim deity "Durga"; Sankat Mochan type "Shaiva"; Srinagar "Jammu airport 30–100 km".
- Batches 25–26: Simhachalam typed "Divya Desam", airports Hyderabad/Vijayawada/Tirupati (Vizag has one); Somnath "Nageshwar 15 km" (~230 km); Sonagiri airports Indore/Bhopal (Gwalior nearest); Sri Mulavasam (site unknown) given timings and Thiruvananthapuram sights; Srikalahasti "Tamil Nadu SRTC", Chennai/Madurai/Trichy airports (Tirupati 25 km); Sringeri "Sringeri River", lists itself; Siddhivinayak idol width vs height; Srirangam 631 vs 156 acres; Sundernath (Araria) travel for Bihar Sharif/Patna; Bhuj "survived 2001 quake"; Jetalpur "near Iscon Circle"; Dholera "six" vs nine original temples.
- Batches 09–10: Golden Temple poojas listed as Abhishek/Archana/Deepa Pooja (Hindu rituals at a gurdwara); Basar Saraswati temple deity "Durga/Shakti" with Durga poojas; Har Ki Pauri deity "Shiva"; Haldeshwar "nearest airport to Rajasthan" and Udaipur sights; Haridwar Jolly Grant "150–300 km, ₹4,000–8,000" (≈35 km); Ayodhya/Gorakhpur/Vrindavan → Varanasi/Lucknow; Guruvayur typed "Divya Desam"; Gop Sun Temple typed "Shaiva"; Girnar 3,500 vs 10,000+ steps.
- Batches 13–14: Kanaganahalli description cut off and travel/nearby for Bengaluru area (site is in Kalaburagi); Kanakagiri (Chamarajanagar) travel for Bellary/Hampi; Kalinjar (UP) Indore/Bhopal airports and MP SRTC; Kalighat "Goddess Kali's toes"; Kappe Chennigaraya name, travel and nearby still say Mysuru (it is in Belur); Karla Caves placeholder travel text; Karneshwar (Deoghar) uses Ranchi/Bokaro; Karna Taal (a pond) given ATM/langar; Kasba Ganpati typed "Ashtavinayak"; Kartik Swami "Rudraprayag Station"; Kedarnath trek 16–17 vs 22 km, "built by the Pandavas".
- Batches 27–28: Tambdi Surla city "South Goa" (Sattari, North Goa); Tanot 1971 vs 1965; Damdama distances conflict; Talaja uses Diu airport/station; Adi Annamalaiyar "second sanctum within Arunachaleswarar"; Thiruvottiyur "Thyagaraja (king of dance)", "five sabha temples"; Tijara "19th century"; Triprayar "Krishna temple" (it is Rama); Tripura Sundari lists Matabari (itself); Tirumala booking link tirupati.org (not TTD's official site), "no private vehicles" vs parking, helicopter service; Trilokinath Suru Valley/Baralacha La.
- Batches 29–31: Tulja Caves (Junnar) nearby list is Aurangabad sights; Vighneshwar Ozar (Junnar, Pune) city "Nashik" with Nashik travel/nearby (likely the duplicate of the Ashtavinayak entry); Varad Vinayak "Mahad Beach", river; Vemulawada "Bhimashankar form"; Sirkazhi "one of 6 Paadal Petra Sthalams" (275); Vaishno Devi 12 vs 14 km; Venur 38 vs 35 ft; Yaganti "scientists mystified".
