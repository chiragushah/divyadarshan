// GENERATED from the 8 Dec 2026 temple export (scratch geo scripts). Template text found on many temple records,
// and the computed nearest airport for temples whose air directions were templated or wrong. See templeContentFixes.ts.
export const FACILITY_TEMPLATES = new Set<string>([
 "Stand outside",
 "⚠️ Basic facilities available at temple premises",
 "⚠️ Check with temple management",
 "⚠️ During major festivals, free food (bhandara/langar/prasad) is distributed.",
 "⚠️ Limited or No — Hilltop/cave location requires physical ability. Assistance available.",
 "⚠️ Partial access — ground floor accessible. Contact temple office for assistance.",
 "⚠️ Partial access. Contact temple office for assistance.",
 "⚠️ Partial accessibility — contact temple for details",
 "✅ ATM available in nearby market",
 "✅ ATM available within 500m in nearby market area.",
 "✅ ATM available within 500m of temple.",
 "✅ Accommodation available in nearby town",
 "✅ Available",
 "✅ Dharamshalas available near temple premises. Contact temple office for bookings.",
 "✅ Drinking water available at temple",
 "✅ First aid post at temple. Nearest hospital within 5-10km.",
 "✅ First aid post at temple. Nearest hospital within 5km in town.",
 "✅ Footwear must be removed. Locker/cloak room available at entry.",
 "✅ Free drinking water dispensers at entry points.",
 "✅ Kerala Tourism KTDC hotels nearby. Private homestays in the area.",
 "✅ Medical facilities in nearby town",
 "✅ Parking at base of hill. Take cable car or walk up. ₹20-50/vehicle.",
 "✅ Parking available near temple. ₹20-50/vehicle depending on type.",
 "✅ Parking available nearby",
 "✅ Pilgrim rest houses (dharamshala) available near temple. Local hotels nearby.",
 "✅ Prasad available at temple",
 "✅ Rajasthan Tourism RTDC and private hotels nearby.",
 "✅ Tamil Nadu Tourism (TTDC) hotels nearby. Many private pilgrim lodges.",
 "✅ Temple prasad available at counter — flowers, sweets, coconut depending on deity.",
 "✅ Yes — Clean ASI-maintained toilet blocks at entry. Free or ₹5 token.",
 "✅ Yes — Clean toilet facilities at temple premises. Separate for men and women.",
 "✅ Yes — Clean, maintained toilets at temple entrance complex. Free for pilgrims.",
 "✅ Yes — Footwear must be removed before entering. Cloak room at entry gate.",
 "✅ Yes — Free drinking water dispensers available at temple entry.",
 "✅ Yes — Free meals (annakut/bhandara) on Swaminarayan Jayanti, Annakut and major festivals.",
 "✅ Yes — Parking available near temple for cars and buses. Free for devotees.",
 "✅ Yes — Temple prasad available — sweets, flowers and coconut offered to deity.",
 "✅ Yes — Toilet blocks at base and near summit. Charged ₹5-10. Carry your own tissue/water.",
 "✅ Yes — Toilet blocks at main entry gates. Maintained by temple trust. Free.",
 "✅ Yes — Toilet facilities available near main entrance. Basic amenities provided.",
 "❌ No free meals — food available nearby",
 "❌ Not available"
])
/** "name|price" pairs repeated across many temples (invented generic pooja lists). */
export const POOJA_TEMPLATES = new Set<string>([
 "Abhishek Pooja|₹501 – ₹2,100",
 "Archana|₹51 – ₹251",
 "Bilva Archana|₹101 – ₹501",
 "Deepa Pooja|₹51 – ₹501",
 "Durga Saptashati Path|₹1,100 – ₹5,100",
 "Durva Archana|₹101 – ₹301",
 "Ekadashi Pooja|₹251 – ₹1,100",
 "Ganapati Atharvashirsha Path|₹501 – ₹1,500",
 "Janmashtami Pooja|₹251 – ₹1,100",
 "Kavadi Pooja|₹501 – ₹2,100",
 "Kumkumarchana|₹251 – ₹1,100",
 "Madhura Bhog Seva|₹301 – ₹2,100",
 "Maha Mrityunjaya Jaap|₹501 – ₹2,100",
 "Modak Naivedyam|₹251 – ₹1,100",
 "Navratri Vishesh Pooja|₹501 – ₹2,100",
 "Panchamrit Abhishek|₹501 – ₹3,100",
 "Rudrabhishek|₹1,100 – ₹5,100",
 "Sahasranamarchana|₹501 – ₹2,100",
 "Tulsi Archana|₹101 – ₹301",
 "Vel Pooja|₹251 – ₹1,100"
])
/** Straight-line nearest airport (OurAirports data, scheduled service), English and Hindi. */
export const AIRPORT_TEXT: Record<string, { en: string; hi: string }> = {
 "achankovil-sastha-temple": {
  "en": "✈️ Nearest airport: Thiruvananthapuram International Airport, about 70 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Thiruvananthapuram International Airport, सीधी दूरी लगभग 70 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "ahinsa-sthal-mehrauli": {
  "en": "✈️ Nearest airport: Indira Gandhi International Airport, New Delhi, about 9 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Indira Gandhi International Airport, New Delhi, सीधी दूरी लगभग 9 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "aihole-temples": {
  "en": "✈️ Nearest airport: Hubballi Airport, about 115 km away in a straight line (the road distance is longer). For more flights, use Manohar International Airport, Mopa, about 220 km away. Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Hubballi Airport, सीधी दूरी लगभग 115 किमी (सड़क से दूरी इससे ज़्यादा है)। ज़्यादा उड़ानों के लिए Manohar International Airport, Mopa चुनें, जो लगभग 220 किमी दूर है। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "airavatesvara-temple-darasuram": {
  "en": "✈️ Nearest airport: Tiruchirappalli International Airport, about 75 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Tiruchirappalli International Airport, सीधी दूरी लगभग 75 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "akkalkot-swami-samarth-temple": {
  "en": "✈️ Nearest airport: Kalaburagi Airport, about 85 km away in a straight line (the road distance is longer). For more flights, use Rajiv Gandhi International Airport, Hyderabad, about 240 km away. Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Kalaburagi Airport, सीधी दूरी लगभग 85 किमी (सड़क से दूरी इससे ज़्यादा है)। ज़्यादा उड़ानों के लिए Rajiv Gandhi International Airport, Hyderabad चुनें, जो लगभग 240 किमी दूर है। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "alampur-jogulamba-temple": {
  "en": "✈️ Nearest airport: Kurnool Airport, Orvakal, about 20 km away in a straight line (the road distance is longer). For more flights, use Rajiv Gandhi International Airport, Hyderabad, about 150 km away. Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Kurnool Airport, Orvakal, सीधी दूरी लगभग 20 किमी (सड़क से दूरी इससे ज़्यादा है)। ज़्यादा उड़ानों के लिए Rajiv Gandhi International Airport, Hyderabad चुनें, जो लगभग 150 किमी दूर है। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "alandi-dnyaneshwar-temple": {
  "en": "✈️ Nearest airport: Pune International Airport, about 10 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Pune International Airport, सीधी दूरी लगभग 10 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "alarnath-temple-brahmagiri": {
  "en": "✈️ Nearest airport: Biju Patnaik International Airport, Bhubaneswar, about 55 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Biju Patnaik International Airport, Bhubaneswar, सीधी दूरी लगभग 55 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "amarkantak-temple": {
  "en": "✈️ Nearest airport: Bilaspur Airport, about 85 km away in a straight line (the road distance is longer). For more flights, use Swami Vivekananda Airport, Raipur, about 165 km away. Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Bilaspur Airport, सीधी दूरी लगभग 85 किमी (सड़क से दूरी इससे ज़्यादा है)। ज़्यादा उड़ानों के लिए Swami Vivekananda Airport, Raipur चुनें, जो लगभग 165 किमी दूर है। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "amarnath-cave-temple": {
  "en": "✈️ Nearest airport: Srinagar International Airport, about 70 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Srinagar International Airport, सीधी दूरी लगभग 70 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "ambaji-temple": {
  "en": "✈️ Nearest airport: Maharana Pratap Airport, Udaipur, about 110 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Maharana Pratap Airport, Udaipur, सीधी दूरी लगभग 110 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "ambika-mata-temple-jagat": {
  "en": "✈️ Nearest airport: Maharana Pratap Airport, Udaipur, about 60 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Maharana Pratap Airport, Udaipur, सीधी दूरी लगभग 60 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "ambarnath-ambreshwar-shiva-temple": {
  "en": "✈️ Nearest airport: Chhatrapati Shivaji Maharaj International Airport, Mumbai, about 35 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Chhatrapati Shivaji Maharaj International Airport, Mumbai, सीधी दूरी लगभग 35 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "annavaram-satyanarayana-temple": {
  "en": "✈️ Nearest airport: Rajahmundry Airport, Madhurapudi, about 25 km away in a straight line (the road distance is longer). For more flights, use Vijayawada International Airport, about 150 km away. Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Rajahmundry Airport, Madhurapudi, सीधी दूरी लगभग 25 किमी (सड़क से दूरी इससे ज़्यादा है)। ज़्यादा उड़ानों के लिए Vijayawada International Airport चुनें, जो लगभग 150 किमी दूर है। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "arunachaleswarar-temple": {
  "en": "✈️ Nearest airport: Pondicherry Airport, Puducherry, about 85 km away in a straight line (the road distance is longer). For more flights, use Chennai International Airport, about 145 km away. Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Pondicherry Airport, Puducherry, सीधी दूरी लगभग 85 किमी (सड़क से दूरी इससे ज़्यादा है)। ज़्यादा उड़ानों के लिए Chennai International Airport चुनें, जो लगभग 145 किमी दूर है। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "ashtavinayak-morgaon": {
  "en": "✈️ Nearest airport: Pune International Airport, about 80 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Pune International Airport, सीधी दूरी लगभग 80 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "attukal-bhagavathy-temple": {
  "en": "✈️ Nearest airport: Thiruvananthapuram International Airport, about 4 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Thiruvananthapuram International Airport, सीधी दूरी लगभग 4 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "ayodhya-jain-temples": {
  "en": "✈️ Nearest airport: Maharshi Valmiki International Airport, Faizabad, about 6 km away in a straight line (the road distance is longer). For more flights, use Chaudhary Charan Singh International Airport, Lucknow, about 130 km away. Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Maharshi Valmiki International Airport, Faizabad, सीधी दूरी लगभग 6 किमी (सड़क से दूरी इससे ज़्यादा है)। ज़्यादा उड़ानों के लिए Chaudhary Charan Singh International Airport, Lucknow चुनें, जो लगभग 130 किमी दूर है। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "babulnath-temple-mumbai": {
  "en": "✈️ Nearest airport: Chhatrapati Shivaji Maharaj International Airport, Mumbai, about 16 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Chhatrapati Shivaji Maharaj International Airport, Mumbai, सीधी दूरी लगभग 16 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "badami-cave-temples": {
  "en": "✈️ Nearest airport: Hubballi Airport, about 90 km away in a straight line (the road distance is longer). For more flights, use Manohar International Airport, Mopa, about 195 km away. Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Hubballi Airport, सीधी दूरी लगभग 90 किमी (सड़क से दूरी इससे ज़्यादा है)। ज़्यादा उड़ानों के लिए Manohar International Airport, Mopa चुनें, जो लगभग 195 किमी दूर है। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "bade-hanuman-temple-allahabad": {
  "en": "✈️ Nearest airport: Prayagraj Airport, Allahabad, about 15 km away in a straight line (the road distance is longer). For more flights, use Lal Bahadur Shastri International Airport, Varanasi, about 100 km away. Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Prayagraj Airport, Allahabad, सीधी दूरी लगभग 15 किमी (सड़क से दूरी इससे ज़्यादा है)। ज़्यादा उड़ानों के लिए Lal Bahadur Shastri International Airport, Varanasi चुनें, जो लगभग 100 किमी दूर है। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "bahubali-temple-karkala": {
  "en": "✈️ Nearest airport: Mangaluru International Airport, about 30 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Mangaluru International Airport, सीधी दूरी लगभग 30 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "bahucharaji-temple": {
  "en": "✈️ Nearest airport: Sardar Vallabh Patel International Airport, Ahmedabad, about 75 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Sardar Vallabh Patel International Airport, Ahmedabad, सीधी दूरी लगभग 75 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "baidyanath-temple-deoghar": {
  "en": "✈️ Nearest airport: Deoghar Airport, about 4 km away in a straight line (the road distance is longer). For more flights, use Birsa Munda Airport, Ranchi, about 190 km away. Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Deoghar Airport, सीधी दूरी लगभग 4 किमी (सड़क से दूरी इससे ज़्यादा है)। ज़्यादा उड़ानों के लिए Birsa Munda Airport, Ranchi चुनें, जो लगभग 190 किमी दूर है। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "banashankari-amma-temple": {
  "en": "✈️ Nearest airport: Hubballi Airport, about 90 km away in a straight line (the road distance is longer). For more flights, use Manohar International Airport, Mopa, about 200 km away. Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Hubballi Airport, सीधी दूरी लगभग 90 किमी (सड़क से दूरी इससे ज़्यादा है)। ज़्यादा उड़ानों के लिए Manohar International Airport, Mopa चुनें, जो लगभग 200 किमी दूर है। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "banke-bihari-temple": {
  "en": "✈️ Nearest airport: Agra Airport (Kheria), about 55 km away in a straight line (the road distance is longer). For more flights, use Indira Gandhi International Airport, New Delhi, about 125 km away. Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Agra Airport (Kheria), सीधी दूरी लगभग 55 किमी (सड़क से दूरी इससे ज़्यादा है)। ज़्यादा उड़ानों के लिए Indira Gandhi International Airport, New Delhi चुनें, जो लगभग 125 किमी दूर है। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "baroli-temples": {
  "en": "✈️ Nearest airport: Maharana Pratap Airport, Udaipur, about 175 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Maharana Pratap Airport, Udaipur, सीधी दूरी लगभग 175 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "batuk-bhairav-temple-varanasi": {
  "en": "✈️ Nearest airport: Lal Bahadur Shastri International Airport, Varanasi, about 20 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Lal Bahadur Shastri International Airport, Varanasi, सीधी दूरी लगभग 20 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "belbag-temple-pune": {
  "en": "✈️ Nearest airport: Pune International Airport, about 10 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Pune International Airport, सीधी दूरी लगभग 10 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "belur-math-temple": {
  "en": "✈️ Nearest airport: Netaji Subhash Chandra Bose International Airport, Kolkata, about 10 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Netaji Subhash Chandra Bose International Airport, Kolkata, सीधी दूरी लगभग 10 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "bhandasar-jain-temple": {
  "en": "✈️ Nearest airport: Jodhpur Airport, about 200 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Jodhpur Airport, सीधी दूरी लगभग 200 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "bhimakali-temple-sarahan": {
  "en": "✈️ Nearest airport: Kullu Manali Airport, Bhuntar, about 70 km away in a straight line (the road distance is longer). For more flights, use Shaheed Bhagat Singh International Airport, Chandigarh, about 130 km away. Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Kullu Manali Airport, Bhuntar, सीधी दूरी लगभग 70 किमी (सड़क से दूरी इससे ज़्यादा है)। ज़्यादा उड़ानों के लिए Shaheed Bhagat Singh International Airport, Chandigarh चुनें, जो लगभग 130 किमी दूर है। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "bhimashankar-temple": {
  "en": "✈️ Nearest airport: Pune International Airport, about 70 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Pune International Airport, सीधी दूरी लगभग 70 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "bhojpur-bhojeshwar-temple": {
  "en": "✈️ Nearest airport: Raja Bhoj International Airport, Bhopal, about 15 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Raja Bhoj International Airport, Bhopal, सीधी दूरी लगभग 15 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "bhoramdeo-temple-chhattisgarh": {
  "en": "✈️ Nearest airport: Bilaspur Airport, about 95 km away in a straight line (the road distance is longer). For more flights, use Swami Vivekananda Airport, Raipur, about 125 km away. Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Bilaspur Airport, सीधी दूरी लगभग 95 किमी (सड़क से दूरी इससे ज़्यादा है)। ज़्यादा उड़ानों के लिए Swami Vivekananda Airport, Raipur चुनें, जो लगभग 125 किमी दूर है। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "bhuleshwar-temple-yawat": {
  "en": "✈️ Nearest airport: Pune International Airport, about 40 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Pune International Airport, सीधी दूरी लगभग 40 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "bijli-mahadev-temple": {
  "en": "✈️ Nearest airport: Kullu Manali Airport, Bhuntar, about 10 km away in a straight line (the road distance is longer). For more flights, use Shaheed Bhagat Singh International Airport, Chandigarh, about 145 km away. Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Kullu Manali Airport, Bhuntar, सीधी दूरी लगभग 10 किमी (सड़क से दूरी इससे ज़्यादा है)। ज़्यादा उड़ानों के लिए Shaheed Bhagat Singh International Airport, Chandigarh चुनें, जो लगभग 145 किमी दूर है। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "bikaner-junagarh-fort-temples": {
  "en": "✈️ Nearest airport: Jodhpur Airport, about 200 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Jodhpur Airport, सीधी दूरी लगभग 200 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "biraja-temple-jajpur": {
  "en": "✈️ Nearest airport: Biju Patnaik International Airport, Bhubaneswar, about 85 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Biju Patnaik International Airport, Bhubaneswar, सीधी दूरी लगभग 85 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "birla-mandir-delhi": {
  "en": "✈️ Nearest airport: Indira Gandhi International Airport, New Delhi, about 13 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Indira Gandhi International Airport, New Delhi, सीधी दूरी लगभग 13 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "bishnupur-radha-shyam-temple": {
  "en": "✈️ Nearest airport: Kazi Nazrul Islam Airport, Durgapur, about 60 km away in a straight line (the road distance is longer). For more flights, use Netaji Subhash Chandra Bose International Airport, Kolkata, about 125 km away. Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Kazi Nazrul Islam Airport, Durgapur, सीधी दूरी लगभग 60 किमी (सड़क से दूरी इससे ज़्यादा है)। ज़्यादा उड़ानों के लिए Netaji Subhash Chandra Bose International Airport, Kolkata चुनें, जो लगभग 125 किमी दूर है। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "brahma-temple-pushkar": {
  "en": "✈️ Nearest airport: Kishangarh Airport Ajmer, about 30 km away in a straight line (the road distance is longer). For more flights, use Jaipur International Airport, about 130 km away. Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Kishangarh Airport Ajmer, सीधी दूरी लगभग 30 किमी (सड़क से दूरी इससे ज़्यादा है)। ज़्यादा उड़ानों के लिए Jaipur International Airport चुनें, जो लगभग 130 किमी दूर है। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "brihadeeswarar-temple": {
  "en": "✈️ Nearest airport: Tiruchirappalli International Airport, about 45 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Tiruchirappalli International Airport, सीधी दूरी लगभग 45 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "buddha-temple-perunjeri": {
  "en": "✈️ Nearest airport: Coimbatore International Airport, about 16 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Coimbatore International Airport, सीधी दूरी लगभग 16 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "chakkulathukavu-devi-temple": {
  "en": "✈️ Nearest airport: Cochin International Airport, Kochi, about 75 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Cochin International Airport, Kochi, सीधी दूरी लगभग 75 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "chamunda-devi-temple-kangra": {
  "en": "✈️ Nearest airport: Kangra Airport, about 12 km away in a straight line (the road distance is longer). For more flights, use Jammu Airport, about 135 km away. Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Kangra Airport, सीधी दूरी लगभग 12 किमी (सड़क से दूरी इससे ज़्यादा है)। ज़्यादा उड़ानों के लिए Jammu Airport चुनें, जो लगभग 135 किमी दूर है। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "chamundeshwari-temple": {
  "en": "✈️ Nearest airport: Mysore Airport, about 5 km away in a straight line (the road distance is longer). For more flights, use Coimbatore International Airport, about 145 km away. Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Mysore Airport, सीधी दूरी लगभग 5 किमी (सड़क से दूरी इससे ज़्यादा है)। ज़्यादा उड़ानों के लिए Coimbatore International Airport चुनें, जो लगभग 145 किमी दूर है। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "chanderi-jain-temples": {
  "en": "✈️ Nearest airport: Gwalior Airport, about 175 km away in a straight line (the road distance is longer). For more flights, use Raja Bhoj International Airport, Bhopal, about 180 km away. Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Gwalior Airport, सीधी दूरी लगभग 175 किमी (सड़क से दूरी इससे ज़्यादा है)। ज़्यादा उड़ानों के लिए Raja Bhoj International Airport, Bhopal चुनें, जो लगभग 180 किमी दूर है। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "chandragiri-jain-temple-sravanabelagola": {
  "en": "✈️ Nearest airport: Mysore Airport, about 70 km away in a straight line (the road distance is longer). For more flights, use Kempegowda International Airport Bengaluru, about 140 km away. Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Mysore Airport, सीधी दूरी लगभग 70 किमी (सड़क से दूरी इससे ज़्यादा है)। ज़्यादा उड़ानों के लिए Kempegowda International Airport Bengaluru चुनें, जो लगभग 140 किमी दूर है। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "chattarpur-temple": {
  "en": "✈️ Nearest airport: Indira Gandhi International Airport, New Delhi, about 9 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Indira Gandhi International Airport, New Delhi, सीधी दूरी लगभग 9 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "chenna-kesava-temple-belur": {
  "en": "✈️ Nearest airport: Mangaluru International Airport, about 110 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Mangaluru International Airport, सीधी दूरी लगभग 110 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "chidambaram-nataraja-temple": {
  "en": "✈️ Nearest airport: Pondicherry Airport, Puducherry, about 65 km away in a straight line (the road distance is longer). For more flights, use Tiruchirappalli International Airport, about 130 km away. Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Pondicherry Airport, Puducherry, सीधी दूरी लगभग 65 किमी (सड़क से दूरी इससे ज़्यादा है)। ज़्यादा उड़ानों के लिए Tiruchirappalli International Airport चुनें, जो लगभग 130 किमी दूर है। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "chinese-temples-in-kolkata": {
  "en": "✈️ Nearest airport: Netaji Subhash Chandra Bose International Airport, Kolkata, about 12 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Netaji Subhash Chandra Bose International Airport, Kolkata, सीधी दूरी लगभग 12 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "chintamani-theur-ashtavinayak": {
  "en": "✈️ Nearest airport: Pune International Airport, about 15 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Pune International Airport, सीधी दूरी लगभग 15 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "chintpurni-shakti-peeth": {
  "en": "✈️ Nearest airport: Adampur Airport, about 50 km away in a straight line (the road distance is longer). For more flights, use Shaheed Bhagat Singh International Airport, Chandigarh, about 105 km away. Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Adampur Airport, सीधी दूरी लगभग 50 किमी (सड़क से दूरी इससे ज़्यादा है)। ज़्यादा उड़ानों के लिए Shaheed Bhagat Singh International Airport, Chandigarh चुनें, जो लगभग 105 किमी दूर है। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "chitrakoot-ram-ghat": {
  "en": "✈️ Nearest airport: Rewa Airport, Chorhata, REWA, about 85 km away in a straight line (the road distance is longer). For more flights, use Chaudhary Charan Singh International Airport, Lucknow, about 175 km away. Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Rewa Airport, Chorhata, REWA, सीधी दूरी लगभग 85 किमी (सड़क से दूरी इससे ज़्यादा है)। ज़्यादा उड़ानों के लिए Chaudhary Charan Singh International Airport, Lucknow चुनें, जो लगभग 175 किमी दूर है। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "chotila-chamunda-temple": {
  "en": "✈️ Nearest airport: Rajkot International Airport, about 16 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Rajkot International Airport, सीधी दूरी लगभग 16 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "chottanikkara-devi-temple": {
  "en": "✈️ Nearest airport: Cochin International Airport, Kochi, about 14 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Cochin International Airport, Kochi, सीधी दूरी लगभग 14 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "courtallam-kutralanathar-temple": {
  "en": "✈️ Nearest airport: Thiruvananthapuram International Airport, about 65 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Thiruvananthapuram International Airport, सीधी दूरी लगभग 65 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "cuttack-chandi-temple": {
  "en": "✈️ Nearest airport: Biju Patnaik International Airport, Bhubaneswar, about 25 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Biju Patnaik International Airport, Bhubaneswar, सीधी दूरी लगभग 25 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "danteshwari-temple-jagdalpur": {
  "en": "✈️ Nearest airport: Jagdalpur Airport, about 25 km away in a straight line (the road distance is longer). For more flights, use Alluri Sitarama Raju International Airport (Vizag), Visakhapatnam, about 185 km away. Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Jagdalpur Airport, सीधी दूरी लगभग 25 किमी (सड़क से दूरी इससे ज़्यादा है)। ज़्यादा उड़ानों के लिए Alluri Sitarama Raju International Airport (Vizag), Visakhapatnam चुनें, जो लगभग 185 किमी दूर है। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "dehu-sant-tukaram-temple": {
  "en": "✈️ Nearest airport: Pune International Airport, about 20 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Pune International Airport, सीधी दूरी लगभग 20 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "deur-kothar": {
  "en": "✈️ Nearest airport: Prayagraj Airport, Allahabad, about 55 km away in a straight line (the road distance is longer). For more flights, use Lal Bahadur Shastri International Airport, Varanasi, about 135 km away. Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Prayagraj Airport, Allahabad, सीधी दूरी लगभग 55 किमी (सड़क से दूरी इससे ज़्यादा है)। ज़्यादा उड़ानों के लिए Lal Bahadur Shastri International Airport, Varanasi चुनें, जो लगभग 135 किमी दूर है। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "devi-patan-temple-balrampur": {
  "en": "✈️ Nearest airport: Shravasti Airport, about 55 km away in a straight line (the road distance is longer). For more flights, use Chaudhary Charan Singh International Airport, Lucknow, about 190 km away. Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Shravasti Airport, सीधी दूरी लगभग 55 किमी (सड़क से दूरी इससे ज़्यादा है)। ज़्यादा उड़ानों के लिए Chaudhary Charan Singh International Airport, Lucknow चुनें, जो लगभग 190 किमी दूर है। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "devi-talab-temple-jalandhar": {
  "en": "✈️ Nearest airport: Adampur Airport, about 20 km away in a straight line (the road distance is longer). For more flights, use Sri Guru Ram Das Ji International Airport, Amritsar, about 85 km away. Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Adampur Airport, सीधी दूरी लगभग 20 किमी (सड़क से दूरी इससे ज़्यादा है)। ज़्यादा उड़ानों के लिए Sri Guru Ram Das Ji International Airport, Amritsar चुनें, जो लगभग 85 किमी दूर है। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "dhari-devi-temple": {
  "en": "✈️ Nearest airport: Dehradun Jolly Grant Airport, about 60 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Dehradun Jolly Grant Airport, सीधी दूरी लगभग 60 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "dharmasthala-temple": {
  "en": "✈️ Nearest airport: Mangaluru International Airport, about 55 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Mangaluru International Airport, सीधी दूरी लगभग 55 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "dodda-basavana-gudi": {
  "en": "✈️ Nearest airport: Kempegowda International Airport Bengaluru, about 30 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Kempegowda International Airport Bengaluru, सीधी दूरी लगभग 30 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "dulya-maruti-pune": {
  "en": "✈️ Nearest airport: Pune International Airport, about 10 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Pune International Airport, सीधी दूरी लगभग 10 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "durga-temple-varanasi": {
  "en": "✈️ Nearest airport: Lal Bahadur Shastri International Airport, Varanasi, about 25 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Lal Bahadur Shastri International Airport, Varanasi, सीधी दूरी लगभग 25 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "durgiana-temple-amritsar": {
  "en": "✈️ Nearest airport: Sri Guru Ram Das Ji International Airport, Amritsar, about 11 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Sri Guru Ram Das Ji International Airport, Amritsar, सीधी दूरी लगभग 11 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "dwaraka-tirumala": {
  "en": "✈️ Nearest airport: Vijayawada International Airport, about 60 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Vijayawada International Airport, सीधी दूरी लगभग 60 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "dwarkadhish-temple": {
  "en": "✈️ Nearest airport: Porbandar Airport, about 95 km away in a straight line (the road distance is longer). For more flights, use Rajkot International Airport, about 215 km away. Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Porbandar Airport, सीधी दूरी लगभग 95 किमी (सड़क से दूरी इससे ज़्यादा है)। ज़्यादा उड़ानों के लिए Rajkot International Airport चुनें, जो लगभग 215 किमी दूर है। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "ekambareswarar-temple": {
  "en": "✈️ Nearest airport: Chennai International Airport, about 55 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Chennai International Airport, सीधी दूरी लगभग 55 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "elephanta-caves": {
  "en": "✈️ Nearest airport: Chhatrapati Shivaji Maharaj International Airport, Mumbai, about 15 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Chhatrapati Shivaji Maharaj International Airport, Mumbai, सीधी दूरी लगभग 15 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "ellora-caves": {
  "en": "✈️ Nearest airport: Aurangabad (Chhatrapati Sambhajinagar) Airport, about 30 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Aurangabad (Chhatrapati Sambhajinagar) Airport, सीधी दूरी लगभग 30 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "ellora-jain-cave-32-indra-sabha": {
  "en": "✈️ Nearest airport: Aurangabad (Chhatrapati Sambhajinagar) Airport, about 30 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Aurangabad (Chhatrapati Sambhajinagar) Airport, सीधी दूरी लगभग 30 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "ellora-jain-caves": {
  "en": "✈️ Nearest airport: Aurangabad (Chhatrapati Sambhajinagar) Airport, about 30 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Aurangabad (Chhatrapati Sambhajinagar) Airport, सीधी दूरी लगभग 30 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "ernakulam-shiva-temple": {
  "en": "✈️ Nearest airport: Cochin International Airport, Kochi, about 20 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Cochin International Airport, Kochi, सीधी दूरी लगभग 20 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "galtaji-monkey-temple": {
  "en": "✈️ Nearest airport: Jaipur International Airport, about 10 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Jaipur International Airport, सीधी दूरी लगभग 10 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "gangai-konda-cholapuram": {
  "en": "✈️ Nearest airport: Tiruchirappalli International Airport, about 95 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Tiruchirappalli International Airport, सीधी दूरी लगभग 95 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "ghati-subramanya-temple": {
  "en": "✈️ Nearest airport: Kempegowda International Airport Bengaluru, about 30 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Kempegowda International Airport Bengaluru, सीधी दूरी लगभग 30 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "girnar-amba-mata-temple": {
  "en": "✈️ Nearest airport: Keshod Airport, about 30 km away in a straight line (the road distance is longer). For more flights, use Rajkot International Airport, about 110 km away. Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Keshod Airport, सीधी दूरी लगभग 30 किमी (सड़क से दूरी इससे ज़्यादा है)। ज़्यादा उड़ानों के लिए Rajkot International Airport चुनें, जो लगभग 110 किमी दूर है। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "girnar-jain-temples": {
  "en": "✈️ Nearest airport: Keshod Airport, about 30 km away in a straight line (the road distance is longer). For more flights, use Rajkot International Airport, about 110 km away. Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Keshod Airport, सीधी दूरी लगभग 30 किमी (सड़क से दूरी इससे ज़्यादा है)। ज़्यादा उड़ानों के लिए Rajkot International Airport चुनें, जो लगभग 110 किमी दूर है। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "gnana-saraswati-temple-basar": {
  "en": "✈️ Nearest airport: Nanded Airport, about 75 km away in a straight line (the road distance is longer). For more flights, use Rajiv Gandhi International Airport, Hyderabad, about 190 km away. Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Nanded Airport, सीधी दूरी लगभग 75 किमी (सड़क से दूरी इससे ज़्यादा है)। ज़्यादा उड़ानों के लिए Rajiv Gandhi International Airport, Hyderabad चुनें, जो लगभग 190 किमी दूर है। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "gokarna-mahabaleshwar-temple": {
  "en": "✈️ Nearest airport: Goa Dabolim International Airport, Vasco da Gama, about 105 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Goa Dabolim International Airport, Vasco da Gama, सीधी दूरी लगभग 105 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "gondeshwar-temple-sinnar": {
  "en": "✈️ Nearest airport: Nashik International Airport, about 30 km away in a straight line (the road distance is longer). For more flights, use Pune International Airport, about 140 km away. Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Nashik International Airport, सीधी दूरी लगभग 30 किमी (सड़क से दूरी इससे ज़्यादा है)। ज़्यादा उड़ानों के लिए Pune International Airport चुनें, जो लगभग 140 किमी दूर है। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "gop-sun-temple-gujarat": {
  "en": "✈️ Nearest airport: Jamnagar Airport, about 35 km away in a straight line (the road distance is longer). For more flights, use Rajkot International Airport, about 85 km away. Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Jamnagar Airport, सीधी दूरी लगभग 35 किमी (सड़क से दूरी इससे ज़्यादा है)। ज़्यादा उड़ानों के लिए Rajkot International Airport चुनें, जो लगभग 85 किमी दूर है। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "gorakhnath-temple": {
  "en": "✈️ Nearest airport: Gorakhpur Airport, about 8 km away in a straight line (the road distance is longer). For more flights, use Lal Bahadur Shastri International Airport, Varanasi, about 155 km away. Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Gorakhpur Airport, सीधी दूरी लगभग 8 किमी (सड़क से दूरी इससे ज़्यादा है)। ज़्यादा उड़ानों के लिए Lal Bahadur Shastri International Airport, Varanasi चुनें, जो लगभग 155 किमी दूर है। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "govind-dev-ji-temple-jaipur": {
  "en": "✈️ Nearest airport: Jaipur International Airport, about 12 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Jaipur International Airport, सीधी दूरी लगभग 12 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "govind-dev-ji-temple-vrindavan": {
  "en": "✈️ Nearest airport: Agra Airport (Kheria), about 55 km away in a straight line (the road distance is longer). For more flights, use Indira Gandhi International Airport, New Delhi, about 125 km away. Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Agra Airport (Kheria), सीधी दूरी लगभग 55 किमी (सड़क से दूरी इससे ज़्यादा है)। ज़्यादा उड़ानों के लिए Indira Gandhi International Airport, New Delhi चुनें, जो लगभग 125 किमी दूर है। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "grishneshwar-temple": {
  "en": "✈️ Nearest airport: Aurangabad (Chhatrapati Sambhajinagar) Airport, about 30 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Aurangabad (Chhatrapati Sambhajinagar) Airport, सीधी दूरी लगभग 30 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "hanuman-garhi-temple": {
  "en": "✈️ Nearest airport: Maharshi Valmiki International Airport, Faizabad, about 6 km away in a straight line (the road distance is longer). For more flights, use Chaudhary Charan Singh International Airport, Lucknow, about 130 km away. Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Maharshi Valmiki International Airport, Faizabad, सीधी दूरी लगभग 6 किमी (सड़क से दूरी इससे ज़्यादा है)। ज़्यादा उड़ानों के लिए Chaudhary Charan Singh International Airport, Lucknow चुनें, जो लगभग 130 किमी दूर है। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "haridwar-har-ki-pauri": {
  "en": "✈️ Nearest airport: Dehradun Jolly Grant Airport, about 25 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Dehradun Jolly Grant Airport, सीधी दूरी लगभग 25 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "hatkeshwar-temple-vadodara": {
  "en": "✈️ Nearest airport: Sardar Vallabh Patel International Airport, Ahmedabad, about 80 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Sardar Vallabh Patel International Airport, Ahmedabad, सीधी दूरी लगभग 80 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "hayagriva-madhaba-temple-hajo": {
  "en": "✈️ Nearest airport: Lokpriya Gopinath Bordoloi International Airport, Guwahati, about 17 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Lokpriya Gopinath Bordoloi International Airport, Guwahati, सीधी दूरी लगभग 17 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "hoysaleswara-temple": {
  "en": "✈️ Nearest airport: Mangaluru International Airport, about 120 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Mangaluru International Airport, सीधी दूरी लगभग 120 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "humcha-jain-temple": {
  "en": "✈️ Nearest airport: Mangaluru International Airport, about 105 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Mangaluru International Airport, सीधी दूरी लगभग 105 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "hutheesing-jain-temple-ahmedabad": {
  "en": "✈️ Nearest airport: Sardar Vallabh Patel International Airport, Ahmedabad, about 7 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Sardar Vallabh Patel International Airport, Ahmedabad, सीधी दूरी लगभग 7 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "iskcon-juhu-mumbai": {
  "en": "✈️ Nearest airport: Chhatrapati Shivaji Maharaj International Airport, Mumbai, about 5 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Chhatrapati Shivaji Maharaj International Airport, Mumbai, सीधी दूरी लगभग 5 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "iskcon-temple-delhi": {
  "en": "✈️ Nearest airport: Indira Gandhi International Airport, New Delhi, about 16 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Indira Gandhi International Airport, New Delhi, सीधी दूरी लगभग 16 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "irinjalakuda-koodalmanikyam-temple": {
  "en": "✈️ Nearest airport: Cochin International Airport, Kochi, about 30 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Cochin International Airport, Kochi, सीधी दूरी लगभग 30 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "iskcon-temple-bangalore": {
  "en": "✈️ Nearest airport: Kempegowda International Airport Bengaluru, about 25 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Kempegowda International Airport Bengaluru, सीधी दूरी लगभग 25 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "jaisalmer-jain-temples": {
  "en": "✈️ Nearest airport: Jaisalmer Airport, about 5 km away in a straight line (the road distance is longer). For more flights, use Jodhpur Airport, about 225 km away. Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Jaisalmer Airport, सीधी दूरी लगभग 5 किमी (सड़क से दूरी इससे ज़्यादा है)। ज़्यादा उड़ानों के लिए Jodhpur Airport चुनें, जो लगभग 225 किमी दूर है। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "jakhoo-temple-shimla": {
  "en": "✈️ Nearest airport: Shaheed Bhagat Singh International Airport, Chandigarh, about 60 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Shaheed Bhagat Singh International Airport, Chandigarh, सीधी दूरी लगभग 60 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "jambukeswarar-temple": {
  "en": "✈️ Nearest airport: Tiruchirappalli International Airport, about 10 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Tiruchirappalli International Airport, सीधी दूरी लगभग 10 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "jatashankar-temple-pachmarhi": {
  "en": "✈️ Nearest airport: Raja Bhoj International Airport, Bhopal, about 145 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Raja Bhoj International Airport, Bhopal, सीधी दूरी लगभग 145 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "jeen-mata-temple": {
  "en": "✈️ Nearest airport: Jaipur International Airport, about 90 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Jaipur International Airport, सीधी दूरी लगभग 90 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "jejuri-khandoba-temple": {
  "en": "✈️ Nearest airport: Pune International Airport, about 45 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Pune International Airport, सीधी दूरी लगभग 45 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "jwala-devi-temple-dharamsala": {
  "en": "✈️ Nearest airport: Kangra Airport, about 8 km away in a straight line (the road distance is longer). For more flights, use Jammu Airport, about 150 km away. Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Kangra Airport, सीधी दूरी लगभग 8 किमी (सड़क से दूरी इससे ज़्यादा है)। ज़्यादा उड़ानों के लिए Jammu Airport चुनें, जो लगभग 150 किमी दूर है। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "kailasha-temple-ellora": {
  "en": "✈️ Nearest airport: Aurangabad (Chhatrapati Sambhajinagar) Airport, about 30 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Aurangabad (Chhatrapati Sambhajinagar) Airport, सीधी दूरी लगभग 30 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "kalighat-kali-temple": {
  "en": "✈️ Nearest airport: Netaji Subhash Chandra Bose International Airport, Kolkata, about 18 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Netaji Subhash Chandra Bose International Airport, Kolkata, सीधी दूरी लगभग 18 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "kalinjar-fort-temple": {
  "en": "✈️ Nearest airport: Khajuraho Airport, about 60 km away in a straight line (the road distance is longer). For more flights, use Chaudhary Charan Singh International Airport, Lucknow, about 200 km away. Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Khajuraho Airport, सीधी दूरी लगभग 60 किमी (सड़क से दूरी इससे ज़्यादा है)। ज़्यादा उड़ानों के लिए Chaudhary Charan Singh International Airport, Lucknow चुनें, जो लगभग 200 किमी दूर है। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "kalyaneshwar-temple-allahabad": {
  "en": "✈️ Nearest airport: Prayagraj Airport, Allahabad, about 11 km away in a straight line (the road distance is longer). For more flights, use Lal Bahadur Shastri International Airport, Varanasi, about 100 km away. Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Prayagraj Airport, Allahabad, सीधी दूरी लगभग 11 किमी (सड़क से दूरी इससे ज़्यादा है)। ज़्यादा उड़ानों के लिए Lal Bahadur Shastri International Airport, Varanasi चुनें, जो लगभग 100 किमी दूर है। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "kanaganahalli": {
  "en": "✈️ Nearest airport: Kalaburagi Airport, about 55 km away in a straight line (the road distance is longer). For more flights, use Rajiv Gandhi International Airport, Hyderabad, about 165 km away. Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Kalaburagi Airport, सीधी दूरी लगभग 55 किमी (सड़क से दूरी इससे ज़्यादा है)। ज़्यादा उड़ानों के लिए Rajiv Gandhi International Airport, Hyderabad चुनें, जो लगभग 165 किमी दूर है। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "kanak-bhawan-temple": {
  "en": "✈️ Nearest airport: Maharshi Valmiki International Airport, Faizabad, about 6 km away in a straight line (the road distance is longer). For more flights, use Chaudhary Charan Singh International Airport, Lucknow, about 130 km away. Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Maharshi Valmiki International Airport, Faizabad, सीधी दूरी लगभग 6 किमी (सड़क से दूरी इससे ज़्यादा है)। ज़्यादा उड़ानों के लिए Chaudhary Charan Singh International Airport, Lucknow चुनें, जो लगभग 130 किमी दूर है। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "kanchi-kamakshi-temple": {
  "en": "✈️ Nearest airport: Chennai International Airport, about 55 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Chennai International Airport, सीधी दूरी लगभग 55 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "kanyakumari-devi-temple": {
  "en": "✈️ Nearest airport: Thiruvananthapuram International Airport, about 80 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Thiruvananthapuram International Airport, सीधी दूरी लगभग 80 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "kapaleeshwarar-temple": {
  "en": "✈️ Nearest airport: Chennai International Airport, about 12 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Chennai International Airport, सीधी दूरी लगभग 12 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "kapilash-temple": {
  "en": "✈️ Nearest airport: Biju Patnaik International Airport, Bhubaneswar, about 75 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Biju Patnaik International Airport, Bhubaneswar, सीधी दूरी लगभग 75 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "kappe-chennigaraya-temple-mysuru": {
  "en": "✈️ Nearest airport: Mangaluru International Airport, about 110 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Mangaluru International Airport, सीधी दूरी लगभग 110 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "karneshwar-dham": {
  "en": "✈️ Nearest airport: Deoghar Airport, about 35 km away in a straight line (the road distance is longer). For more flights, use Birsa Munda Airport, Ranchi, about 170 km away. Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Deoghar Airport, सीधी दूरी लगभग 35 किमी (सड़क से दूरी इससे ज़्यादा है)। ज़्यादा उड़ानों के लिए Birsa Munda Airport, Ranchi चुनें, जो लगभग 170 किमी दूर है। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "karni-mata-temple": {
  "en": "✈️ Nearest airport: Jodhpur Airport, about 195 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Jodhpur Airport, सीधी दूरी लगभग 195 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "kartik-swami-temple-uttarakhand": {
  "en": "✈️ Nearest airport: Dehradun Jolly Grant Airport, about 70 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Dehradun Jolly Grant Airport, सीधी दूरी लगभग 70 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "kasba-ganesh-temple-pune": {
  "en": "✈️ Nearest airport: Pune International Airport, about 10 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Pune International Airport, सीधी दूरी लगभग 10 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "kedareshwar-temple-varanasi": {
  "en": "✈️ Nearest airport: Lal Bahadur Shastri International Airport, Varanasi, about 25 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Lal Bahadur Shastri International Airport, Varanasi, सीधी दूरी लगभग 25 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "keesaragutta-temple": {
  "en": "✈️ Nearest airport: Rajiv Gandhi International Airport, Hyderabad, about 60 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Rajiv Gandhi International Airport, Hyderabad, सीधी दूरी लगभग 60 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "kesariyaji-temple": {
  "en": "✈️ Nearest airport: Maharana Pratap Airport, Udaipur, about 25 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Maharana Pratap Airport, Udaipur, सीधी दूरी लगभग 25 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "khajuraho-temples": {
  "en": "✈️ Nearest airport: Khajuraho Airport, about 4 km away in a straight line (the road distance is longer). For more flights, use Chaudhary Charan Singh International Airport, Lucknow, about 235 km away. Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Khajuraho Airport, सीधी दूरी लगभग 4 किमी (सड़क से दूरी इससे ज़्यादा है)। ज़्यादा उड़ानों के लिए Chaudhary Charan Singh International Airport, Lucknow चुनें, जो लगभग 235 किमी दूर है। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "khunya-murlidhar-pune": {
  "en": "✈️ Nearest airport: Pune International Airport, about 11 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Pune International Airport, सीधी दूरी लगभग 11 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "kilimarathukavu-temple": {
  "en": "✈️ Nearest airport: Thiruvananthapuram International Airport, about 40 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Thiruvananthapuram International Airport, सीधी दूरी लगभग 40 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "kodungallur-bhagavathy-temple": {
  "en": "✈️ Nearest airport: Cochin International Airport, Kochi, about 25 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Cochin International Airport, Kochi, सीधी दूरी लगभग 25 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "kollur-mookambika-temple": {
  "en": "✈️ Nearest airport: Mangaluru International Airport, about 100 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Mangaluru International Airport, सीधी दूरी लगभग 100 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "kopeshwar-temple-khidrapur": {
  "en": "✈️ Nearest airport: Kolhapur Airport, about 45 km away in a straight line (the road distance is longer). For more flights, use Manohar International Airport, Mopa, about 130 km away. Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Kolhapur Airport, सीधी दूरी लगभग 45 किमी (सड़क से दूरी इससे ज़्यादा है)। ज़्यादा उड़ानों के लिए Manohar International Airport, Mopa चुनें, जो लगभग 130 किमी दूर है। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "kottarakkara-mahadeva-temple": {
  "en": "✈️ Nearest airport: Thiruvananthapuram International Airport, about 60 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Thiruvananthapuram International Airport, सीधी दूरी लगभग 60 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "krishna-janmabhoomi-temple": {
  "en": "✈️ Nearest airport: Agra Airport (Kheria), about 50 km away in a straight line (the road distance is longer). For more flights, use Indira Gandhi International Airport, New Delhi, about 130 km away. Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Agra Airport (Kheria), सीधी दूरी लगभग 50 किमी (सड़क से दूरी इससे ज़्यादा है)। ज़्यादा उड़ानों के लिए Indira Gandhi International Airport, New Delhi चुनें, जो लगभग 130 किमी दूर है। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "kuda-caves": {
  "en": "✈️ Nearest airport: Chhatrapati Shivaji Maharaj International Airport, Mumbai, about 90 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Chhatrapati Shivaji Maharaj International Airport, Mumbai, सीधी दूरी लगभग 90 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "kukke-subramanya-temple": {
  "en": "✈️ Nearest airport: Kannur International Airport, about 85 km away in a straight line (the road distance is longer). For more flights, use Mangaluru International Airport, about 85 km away. Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Kannur International Airport, सीधी दूरी लगभग 85 किमी (सड़क से दूरी इससे ज़्यादा है)। ज़्यादा उड़ानों के लिए Mangaluru International Airport चुनें, जो लगभग 85 किमी दूर है। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "kumbakonam-temples": {
  "en": "✈️ Nearest airport: Tiruchirappalli International Airport, about 75 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Tiruchirappalli International Airport, सीधी दूरी लगभग 75 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "kumbharia-jain-temples": {
  "en": "✈️ Nearest airport: Maharana Pratap Airport, Udaipur, about 120 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Maharana Pratap Airport, Udaipur, सीधी दूरी लगभग 120 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "kundalpur-jain-temple": {
  "en": "✈️ Nearest airport: Jabalpur Airport, about 100 km away in a straight line (the road distance is longer). For more flights, use Raja Bhoj International Airport, Bhopal, about 225 km away. Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Jabalpur Airport, सीधी दूरी लगभग 100 किमी (सड़क से दूरी इससे ज़्यादा है)। ज़्यादा उड़ानों के लिए Raja Bhoj International Airport, Bhopal चुनें, जो लगभग 225 किमी दूर है। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "kushinagar-mahaparinirvana-temple": {
  "en": "✈️ Nearest airport: Gorakhpur Airport, about 45 km away in a straight line (the road distance is longer). For more flights, use Jay Prakash Narayan Airport, Patna, about 175 km away. Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Gorakhpur Airport, सीधी दूरी लगभग 45 किमी (सड़क से दूरी इससे ज़्यादा है)। ज़्यादा उड़ानों के लिए Jay Prakash Narayan Airport, Patna चुनें, जो लगभग 175 किमी दूर है। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "lal-mandir-delhi": {
  "en": "✈️ Nearest airport: Hindon Airport / Hindon Air Force Station, Ghaziabad, about 13 km away in a straight line (the road distance is longer). For more flights, use Indira Gandhi International Airport, New Delhi, about 18 km away. Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Hindon Airport / Hindon Air Force Station, Ghaziabad, सीधी दूरी लगभग 13 किमी (सड़क से दूरी इससे ज़्यादा है)। ज़्यादा उड़ानों के लिए Indira Gandhi International Airport, New Delhi चुनें, जो लगभग 18 किमी दूर है। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "lenyadri-ashtavinayak": {
  "en": "✈️ Nearest airport: Pune International Airport, about 70 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Pune International Airport, सीधी दूरी लगभग 70 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "lingaraj-temple-bhubaneswar": {
  "en": "✈️ Nearest airport: Biju Patnaik International Airport, Bhubaneswar, about 2 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Biju Patnaik International Airport, Bhubaneswar, सीधी दूरी लगभग 2 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "lodurva-jain-temple": {
  "en": "✈️ Nearest airport: Jaisalmer Airport, about 16 km away in a straight line (the road distance is longer). For more flights, use Jodhpur Airport, about 240 km away. Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Jaisalmer Airport, सीधी दूरी लगभग 16 किमी (सड़क से दूरी इससे ज़्यादा है)। ज़्यादा उड़ानों के लिए Jodhpur Airport चुनें, जो लगभग 240 किमी दूर है। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "mahabodhi-temple-bodh-gaya": {
  "en": "✈️ Nearest airport: Gaya Airport, about 7 km away in a straight line (the road distance is longer). For more flights, use Jay Prakash Narayan Airport, Patna, about 100 km away. Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Gaya Airport, सीधी दूरी लगभग 7 किमी (सड़क से दूरी इससे ज़्यादा है)। ज़्यादा उड़ानों के लिए Jay Prakash Narayan Airport, Patna चुनें, जो लगभग 100 किमी दूर है। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "mahalaxmi-temple-kolhapur": {
  "en": "✈️ Nearest airport: Kolhapur Airport, about 8 km away in a straight line (the road distance is longer). For more flights, use Manohar International Airport, Mopa, about 115 km away. Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Kolhapur Airport, सीधी दूरी लगभग 8 किमी (सड़क से दूरी इससे ज़्यादा है)। ज़्यादा उड़ानों के लिए Manohar International Airport, Mopa चुनें, जो लगभग 115 किमी दूर है। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "mahalsa-temple-mardol": {
  "en": "✈️ Nearest airport: Goa Dabolim International Airport, Vasco da Gama, about 17 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Goa Dabolim International Airport, Vasco da Gama, सीधी दूरी लगभग 17 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "mahanandi-temple": {
  "en": "✈️ Nearest airport: Kurnool Airport, Orvakal, about 70 km away in a straight line (the road distance is longer). For more flights, use Rajiv Gandhi International Airport, Hyderabad, about 210 km away. Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Kurnool Airport, Orvakal, सीधी दूरी लगभग 70 किमी (सड़क से दूरी इससे ज़्यादा है)। ज़्यादा उड़ानों के लिए Rajiv Gandhi International Airport, Hyderabad चुनें, जो लगभग 210 किमी दूर है। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "maheshwar-temple-madhya-pradesh": {
  "en": "✈️ Nearest airport: Devi Ahilya Bai Holkar International Airport, Indore, about 65 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Devi Ahilya Bai Holkar International Airport, Indore, सीधी दूरी लगभग 65 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "mahur-renuka-devi-temple": {
  "en": "✈️ Nearest airport: Nanded Airport, about 75 km away in a straight line (the road distance is longer). For more flights, use Rajiv Gandhi International Airport, Hyderabad, about 185 km away. Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Nanded Airport, सीधी दूरी लगभग 75 किमी (सड़क से दूरी इससे ज़्यादा है)। ज़्यादा उड़ानों के लिए Rajiv Gandhi International Airport, Hyderabad चुनें, जो लगभग 185 किमी दूर है। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "maihar-devi-temple": {
  "en": "✈️ Nearest airport: Rewa Airport, Chorhata, REWA, about 55 km away in a straight line (the road distance is longer). For more flights, use Lal Bahadur Shastri International Airport, Varanasi, about 250 km away. Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Rewa Airport, Chorhata, REWA, सीधी दूरी लगभग 55 किमी (सड़क से दूरी इससे ज़्यादा है)। ज़्यादा उड़ानों के लिए Lal Bahadur Shastri International Airport, Varanasi चुनें, जो लगभग 250 किमी दूर है। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "mangeshi-temple": {
  "en": "✈️ Nearest airport: Goa Dabolim International Airport, Vasco da Gama, about 17 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Goa Dabolim International Airport, Vasco da Gama, सीधी दूरी लगभग 17 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "mankameshwar-temple": {
  "en": "✈️ Nearest airport: Prayagraj Airport, Allahabad, about 15 km away in a straight line (the road distance is longer). For more flights, use Lal Bahadur Shastri International Airport, Varanasi, about 100 km away. Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Prayagraj Airport, Allahabad, सीधी दूरी लगभग 15 किमी (सड़क से दूरी इससे ज़्यादा है)। ज़्यादा उड़ानों के लिए Lal Bahadur Shastri International Airport, Varanasi चुनें, जो लगभग 100 किमी दूर है। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "manmodi-caves": {
  "en": "✈️ Nearest airport: Pune International Airport, about 65 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Pune International Airport, सीधी दूरी लगभग 65 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "marikamba-temple-sirsi": {
  "en": "✈️ Nearest airport: Hubballi Airport, about 85 km away in a straight line (the road distance is longer). For more flights, use Goa Dabolim International Airport, Vasco da Gama, about 135 km away. Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Hubballi Airport, सीधी दूरी लगभग 85 किमी (सड़क से दूरी इससे ज़्यादा है)। ज़्यादा उड़ानों के लिए Goa Dabolim International Airport, Vasco da Gama चुनें, जो लगभग 135 किमी दूर है। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "masrur-rock-cut-temple": {
  "en": "✈️ Nearest airport: Kangra Airport, about 30 km away in a straight line (the road distance is longer). For more flights, use Shaheed Bhagat Singh International Airport, Chandigarh, about 145 km away. Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Kangra Airport, सीधी दूरी लगभग 30 किमी (सड़क से दूरी इससे ज़्यादा है)। ज़्यादा उड़ानों के लिए Shaheed Bhagat Singh International Airport, Chandigarh चुनें, जो लगभग 145 किमी दूर है। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "mehandipur-balaji-temple": {
  "en": "✈️ Nearest airport: Agra Airport (Kheria), about 100 km away in a straight line (the road distance is longer). For more flights, use Jaipur International Airport, about 115 km away. Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Agra Airport (Kheria), सीधी दूरी लगभग 100 किमी (सड़क से दूरी इससे ज़्यादा है)। ज़्यादा उड़ानों के लिए Jaipur International Airport चुनें, जो लगभग 115 किमी दूर है। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "melukote-cheluvanarayana-temple": {
  "en": "✈️ Nearest airport: Mysore Airport, about 50 km away in a straight line (the road distance is longer). For more flights, use Kempegowda International Airport Bengaluru, about 130 km away. Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Mysore Airport, सीधी दूरी लगभग 50 किमी (सड़क से दूरी इससे ज़्यादा है)। ज़्यादा उड़ानों के लिए Kempegowda International Airport Bengaluru चुनें, जो लगभग 130 किमी दूर है। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "mudabidri-jain-temples": {
  "en": "✈️ Nearest airport: Mangaluru International Airport, about 17 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Mangaluru International Airport, सीधी दूरी लगभग 17 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "muktagiri-jain-temple": {
  "en": "✈️ Nearest airport: Dr. Babasaheb Ambedkar International Airport, Nagpur, about 155 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Dr. Babasaheb Ambedkar International Airport, Nagpur, सीधी दूरी लगभग 155 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "mukteshwar-temple-bhubaneswar": {
  "en": "✈️ Nearest airport: Biju Patnaik International Airport, Bhubaneswar, about 2 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Biju Patnaik International Airport, Bhubaneswar, सीधी दूरी लगभग 2 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "mumbadevi-temple-mumbai": {
  "en": "✈️ Nearest airport: Chhatrapati Shivaji Maharaj International Airport, Mumbai, about 16 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Chhatrapati Shivaji Maharaj International Airport, Mumbai, सीधी दूरी लगभग 16 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "mundeshwari-devi-temple": {
  "en": "✈️ Nearest airport: Lal Bahadur Shastri International Airport, Varanasi, about 85 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Lal Bahadur Shastri International Airport, Varanasi, सीधी दूरी लगभग 85 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "murudeshwara-temple": {
  "en": "✈️ Nearest airport: Mangaluru International Airport, about 135 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Mangaluru International Airport, सीधी दूरी लगभग 135 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "nageshwar-temple": {
  "en": "✈️ Nearest airport: Porbandar Airport, about 105 km away in a straight line (the road distance is longer). For more flights, use Rajkot International Airport, about 215 km away. Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Porbandar Airport, सीधी दूरी लगभग 105 किमी (सड़क से दूरी इससे ज़्यादा है)। ज़्यादा उड़ानों के लिए Rajkot International Airport चुनें, जो लगभग 215 किमी दूर है। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "naimisharanya-temple": {
  "en": "✈️ Nearest airport: Chaudhary Charan Singh International Airport, Lucknow, about 50 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Chaudhary Charan Singh International Airport, Lucknow, सीधी दूरी लगभग 50 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "naina-devi-temple-bilaspur": {
  "en": "✈️ Nearest airport: Kullu Manali Airport, Bhuntar, about 65 km away in a straight line (the road distance is longer). For more flights, use Shaheed Bhagat Singh International Airport, Chandigarh, about 90 km away. Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Kullu Manali Airport, Bhuntar, सीधी दूरी लगभग 65 किमी (सड़क से दूरी इससे ज़्यादा है)। ज़्यादा उड़ानों के लिए Shaheed Bhagat Singh International Airport, Chandigarh चुनें, जो लगभग 90 किमी दूर है। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "nakoda-jain-temple": {
  "en": "✈️ Nearest airport: Jodhpur Airport, about 120 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Jodhpur Airport, सीधी दूरी लगभग 120 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "nanjangud-srikanteshwara": {
  "en": "✈️ Nearest airport: Mysore Airport, about 13 km away in a straight line (the road distance is longer). For more flights, use Coimbatore International Airport, about 125 km away. Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Mysore Airport, सीधी दूरी लगभग 13 किमी (सड़क से दूरी इससे ज़्यादा है)। ज़्यादा उड़ानों के लिए Coimbatore International Airport चुनें, जो लगभग 125 किमी दूर है। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "narasimha-swamy-temple-mattapally": {
  "en": "✈️ Nearest airport: Vijayawada International Airport, about 110 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Vijayawada International Airport, सीधी दूरी लगभग 110 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "navadwip-dhama-temples": {
  "en": "✈️ Nearest airport: Netaji Subhash Chandra Bose International Airport, Kolkata, about 85 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Netaji Subhash Chandra Bose International Airport, Kolkata, सीधी दूरी लगभग 85 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "navagraha-temple-guwahati": {
  "en": "✈️ Nearest airport: Lokpriya Gopinath Bordoloi International Airport, Guwahati, about 19 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Lokpriya Gopinath Bordoloi International Airport, Guwahati, सीधी दूरी लगभग 19 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "nellaiappar-temple-tirunelveli": {
  "en": "✈️ Nearest airport: Tuticorin Airport, Vagaikulam, about 35 km away in a straight line (the road distance is longer). For more flights, use Thiruvananthapuram International Airport, about 90 km away. Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Tuticorin Airport, Vagaikulam, सीधी दूरी लगभग 35 किमी (सड़क से दूरी इससे ज़्यादा है)। ज़्यादा उड़ानों के लिए Thiruvananthapuram International Airport चुनें, जो लगभग 90 किमी दूर है। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "omkareshwar-mandir-pune": {
  "en": "✈️ Nearest airport: Pune International Airport, about 10 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Pune International Airport, सीधी दूरी लगभग 10 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "omkareshwara-temple-madikeri": {
  "en": "✈️ Nearest airport: Kannur International Airport, about 60 km away in a straight line (the road distance is longer). For more flights, use Mangaluru International Airport, about 110 km away. Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Kannur International Airport, सीधी दूरी लगभग 60 किमी (सड़क से दूरी इससे ज़्यादा है)। ज़्यादा उड़ानों के लिए Mangaluru International Airport चुनें, जो लगभग 110 किमी दूर है। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "orchha-chaturbhuj-temple": {
  "en": "✈️ Nearest airport: Gwalior Airport, about 115 km away in a straight line (the road distance is longer). For more flights, use Raja Bhoj International Airport, Bhopal, about 265 km away. Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Gwalior Airport, सीधी दूरी लगभग 115 किमी (सड़क से दूरी इससे ज़्यादा है)। ज़्यादा उड़ानों के लिए Raja Bhoj International Airport, Bhopal चुनें, जो लगभग 265 किमी दूर है। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "orchha-ram-raja-temple": {
  "en": "✈️ Nearest airport: Gwalior Airport, about 115 km away in a straight line (the road distance is longer). For more flights, use Raja Bhoj International Airport, Bhopal, about 265 km away. Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Gwalior Airport, सीधी दूरी लगभग 115 किमी (सड़क से दूरी इससे ज़्यादा है)। ज़्यादा उड़ानों के लिए Raja Bhoj International Airport, Bhopal चुनें, जो लगभग 265 किमी दूर है। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "osian-temples": {
  "en": "✈️ Nearest airport: Jodhpur Airport, about 55 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Jodhpur Airport, सीधी दूरी लगभग 55 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "palani-murugan-temple": {
  "en": "✈️ Nearest airport: Coimbatore International Airport, about 85 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Coimbatore International Airport, सीधी दूरी लगभग 85 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "pali-ballaleshwar-temple": {
  "en": "✈️ Nearest airport: Pune International Airport, about 75 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Pune International Airport, सीधी दूरी लगभग 75 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "palitana-temples": {
  "en": "✈️ Nearest airport: Bhavnagar Airport, about 45 km away in a straight line (the road distance is longer). For more flights, use Surat International Airport, about 105 km away. Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Bhavnagar Airport, सीधी दूरी लगभग 45 किमी (सड़क से दूरी इससे ज़्यादा है)। ज़्यादा उड़ानों के लिए Surat International Airport चुनें, जो लगभग 105 किमी दूर है। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "parassinikadavu-muthappan-temple": {
  "en": "✈️ Nearest airport: Kannur International Airport, about 8 km away in a straight line (the road distance is longer). For more flights, use Calicut International Airport, about 105 km away. Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Kannur International Airport, सीधी दूरी लगभग 8 किमी (सड़क से दूरी इससे ज़्यादा है)। ज़्यादा उड़ानों के लिए Calicut International Airport चुनें, जो लगभग 105 किमी दूर है। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "pareshnath-temple-shikharji": {
  "en": "✈️ Nearest airport: Deoghar Airport, about 80 km away in a straight line (the road distance is longer). For more flights, use Birsa Munda Airport, Ranchi, about 110 km away. Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Deoghar Airport, सीधी दूरी लगभग 80 किमी (सड़क से दूरी इससे ज़्यादा है)। ज़्यादा उड़ानों के लिए Birsa Munda Airport, Ranchi चुनें, जो लगभग 110 किमी दूर है। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "parvati-hill-pune": {
  "en": "✈️ Nearest airport: Pune International Airport, about 12 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Pune International Airport, सीधी दूरी लगभग 12 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "pataleshwar-cave-temple-pune": {
  "en": "✈️ Nearest airport: Pune International Airport, about 10 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Pune International Airport, सीधी दूरी लगभग 10 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "pattadakal-temples": {
  "en": "✈️ Nearest airport: Hubballi Airport, about 100 km away in a straight line (the road distance is longer). For more flights, use Manohar International Airport, Mopa, about 210 km away. Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Hubballi Airport, सीधी दूरी लगभग 100 किमी (सड़क से दूरी इससे ज़्यादा है)। ज़्यादा उड़ानों के लिए Manohar International Airport, Mopa चुनें, जो लगभग 210 किमी दूर है। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "pavagadh-kalika-mata-temple": {
  "en": "✈️ Nearest airport: Vadodara International Airport, about 35 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Vadodara International Airport, सीधी दूरी लगभग 35 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "pavapuri-jal-mandir": {
  "en": "✈️ Nearest airport: Gaya Airport, about 70 km away in a straight line (the road distance is longer). For more flights, use Jay Prakash Narayan Airport, Patna, about 75 km away. Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Gaya Airport, सीधी दूरी लगभग 70 किमी (सड़क से दूरी इससे ज़्यादा है)। ज़्यादा उड़ानों के लिए Jay Prakash Narayan Airport, Patna चुनें, जो लगभग 75 किमी दूर है। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "pazhamudircholai-murugan-temple": {
  "en": "✈️ Nearest airport: Madurai Airport, about 25 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Madurai Airport, सीधी दूरी लगभग 25 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "pindara-group-of-temples": {
  "en": "✈️ Nearest airport: Porbandar Airport, about 80 km away in a straight line (the road distance is longer). For more flights, use Rajkot International Airport, about 185 km away. Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Porbandar Airport, सीधी दूरी लगभग 80 किमी (सड़क से दूरी इससे ज़्यादा है)। ज़्यादा उड़ानों के लिए Rajkot International Airport चुनें, जो लगभग 185 किमी दूर है। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "prem-mandir": {
  "en": "✈️ Nearest airport: Agra Airport (Kheria), about 55 km away in a straight line (the road distance is longer). For more flights, use Indira Gandhi International Airport, New Delhi, about 125 km away. Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Agra Airport (Kheria), सीधी दूरी लगभग 55 किमी (सड़क से दूरी इससे ज़्यादा है)। ज़्यादा उड़ानों के लिए Indira Gandhi International Airport, New Delhi चुनें, जो लगभग 125 किमी दूर है। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "puri-gundicha-temple": {
  "en": "✈️ Nearest airport: Biju Patnaik International Airport, Bhubaneswar, about 50 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Biju Patnaik International Airport, Bhubaneswar, सीधी दूरी लगभग 50 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "pydithalli-ammavari-temple": {
  "en": "✈️ Nearest airport: Alluri Sitarama Raju International Airport (Vizag), Visakhapatnam, about 19 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Alluri Sitarama Raju International Airport (Vizag), Visakhapatnam, सीधी दूरी लगभग 19 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "ramdeora-temple-rajasthan": {
  "en": "✈️ Nearest airport: Jaisalmer Airport, about 70 km away in a straight line (the road distance is longer). For more flights, use Jodhpur Airport, about 190 km away. Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Jaisalmer Airport, सीधी दूरी लगभग 70 किमी (सड़क से दूरी इससे ज़्यादा है)। ज़्यादा उड़ानों के लिए Jodhpur Airport चुनें, जो लगभग 190 किमी दूर है। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "ranchhodraiji-temple-dakor": {
  "en": "✈️ Nearest airport: Vadodara International Airport, about 45 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Vadodara International Airport, सीधी दूरी लगभग 45 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "ranjangaon-mahaganapati": {
  "en": "✈️ Nearest airport: Pune International Airport, about 45 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Pune International Airport, सीधी दूरी लगभग 45 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "rukmini-devi-temple-dwarka": {
  "en": "✈️ Nearest airport: Porbandar Airport, about 95 km away in a straight line (the road distance is longer). For more flights, use Rajkot International Airport, about 215 km away. Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Porbandar Airport, सीधी दूरी लगभग 95 किमी (सड़क से दूरी इससे ज़्यादा है)। ज़्यादा उड़ानों के लिए Rajkot International Airport चुनें, जो लगभग 215 किमी दूर है। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "sakhigopal-temple": {
  "en": "✈️ Nearest airport: Biju Patnaik International Airport, Bhubaneswar, about 40 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Biju Patnaik International Airport, Bhubaneswar, सीधी दूरी लगभग 40 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "salasar-balaji-temple": {
  "en": "✈️ Nearest airport: Kishangarh Airport Ajmer, about 155 km away in a straight line (the road distance is longer). For more flights, use Jaipur International Airport, about 155 km away. Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Kishangarh Airport Ajmer, सीधी दूरी लगभग 155 किमी (सड़क से दूरी इससे ज़्यादा है)। ज़्यादा उड़ानों के लिए Jaipur International Airport चुनें, जो लगभग 155 किमी दूर है। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "sankat-mochan-hanuman-temple": {
  "en": "✈️ Nearest airport: Lal Bahadur Shastri International Airport, Varanasi, about 25 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Lal Bahadur Shastri International Airport, Varanasi, सीधी दूरी लगभग 25 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "saptashringi-temple": {
  "en": "✈️ Nearest airport: Nashik International Airport, about 45 km away in a straight line (the road distance is longer). For more flights, use Surat International Airport, about 140 km away. Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Nashik International Airport, सीधी दूरी लगभग 45 किमी (सड़क से दूरी इससे ज़्यादा है)। ज़्यादा उड़ानों के लिए Surat International Airport चुनें, जो लगभग 140 किमी दूर है। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "saraswati-temple-pushkar": {
  "en": "✈️ Nearest airport: Kishangarh Airport Ajmer, about 30 km away in a straight line (the road distance is longer). For more flights, use Jaipur International Airport, about 130 km away. Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Kishangarh Airport Ajmer, सीधी दूरी लगभग 30 किमी (सड़क से दूरी इससे ज़्यादा है)। ज़्यादा उड़ानों के लिए Jaipur International Airport चुनें, जो लगभग 130 किमी दूर है। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "sarnath-dhamekh-stupa": {
  "en": "✈️ Nearest airport: Lal Bahadur Shastri International Airport, Varanasi, about 18 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Lal Bahadur Shastri International Airport, Varanasi, सीधी दूरी लगभग 18 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "shamlaji-temple": {
  "en": "✈️ Nearest airport: Sardar Vallabh Patel International Airport, Ahmedabad, about 95 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Sardar Vallabh Patel International Airport, Ahmedabad, सीधी दूरी लगभग 95 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "shanaleshwara-swayambhu-temple": {
  "en": "✈️ Nearest airport: Shaheed Bhagat Singh International Airport, Chandigarh, about 7 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Shaheed Bhagat Singh International Airport, Chandigarh, सीधी दूरी लगभग 7 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "shani-shingnapur-temple": {
  "en": "✈️ Nearest airport: Shirdi International Airport, Kakadi, about 40 km away in a straight line (the road distance is longer). For more flights, use Aurangabad (Chhatrapati Sambhajinagar) Airport, about 85 km away. Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Shirdi International Airport, Kakadi, सीधी दूरी लगभग 40 किमी (सड़क से दूरी इससे ज़्यादा है)। ज़्यादा उड़ानों के लिए Aurangabad (Chhatrapati Sambhajinagar) Airport चुनें, जो लगभग 85 किमी दूर है। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "shankaracharya-temple-srinagar": {
  "en": "✈️ Nearest airport: Srinagar International Airport, about 14 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Srinagar International Airport, सीधी दूरी लगभग 14 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "shankheshwar-parshwanath-temple": {
  "en": "✈️ Nearest airport: Sardar Vallabh Patel International Airport, Ahmedabad, about 80 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Sardar Vallabh Patel International Airport, Ahmedabad, सीधी दूरी लगभग 80 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "shanta-durga-temple": {
  "en": "✈️ Nearest airport: Goa Dabolim International Airport, Vasco da Gama, about 19 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Goa Dabolim International Airport, Vasco da Gama, सीधी दूरी लगभग 19 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "shikari-devi-temple": {
  "en": "✈️ Nearest airport: Kullu Manali Airport, Bhuntar, about 30 km away in a straight line (the road distance is longer). For more flights, use Shaheed Bhagat Singh International Airport, Chandigarh, about 110 km away. Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Kullu Manali Airport, Bhuntar, सीधी दूरी लगभग 30 किमी (सड़क से दूरी इससे ज़्यादा है)। ज़्यादा उड़ानों के लिए Shaheed Bhagat Singh International Airport, Chandigarh चुनें, जो लगभग 110 किमी दूर है। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "shila-devi-temple-amber": {
  "en": "✈️ Nearest airport: Jaipur International Airport, about 18 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Jaipur International Airport, सीधी दूरी लगभग 18 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "shirwal-caves": {
  "en": "✈️ Nearest airport: Pune International Airport, about 50 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Pune International Airport, सीधी दूरी लगभग 50 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "shitaladevi-temple-mahim-mumbai": {
  "en": "✈️ Nearest airport: Chhatrapati Shivaji Maharaj International Airport, Mumbai, about 6 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Chhatrapati Shivaji Maharaj International Airport, Mumbai, सीधी दूरी लगभग 6 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "shivleni-caves": {
  "en": "✈️ Nearest airport: Nanded Airport, about 110 km away in a straight line (the road distance is longer). For more flights, use Aurangabad (Chhatrapati Sambhajinagar) Airport, about 165 km away. Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Nanded Airport, सीधी दूरी लगभग 110 किमी (सड़क से दूरी इससे ज़्यादा है)। ज़्यादा उड़ानों के लिए Aurangabad (Chhatrapati Sambhajinagar) Airport चुनें, जो लगभग 165 किमी दूर है। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "shivneri-caves": {
  "en": "✈️ Nearest airport: Pune International Airport, about 70 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Pune International Airport, सीधी दूरी लगभग 70 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "shravanabelagola-bahubali-temple": {
  "en": "✈️ Nearest airport: Mysore Airport, about 70 km away in a straight line (the road distance is longer). For more flights, use Kempegowda International Airport Bengaluru, about 140 km away. Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Mysore Airport, सीधी दूरी लगभग 70 किमी (सड़क से दूरी इससे ज़्यादा है)। ज़्यादा उड़ानों के लिए Kempegowda International Airport Bengaluru चुनें, जो लगभग 140 किमी दूर है। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "chaturshringi-temple-pune": {
  "en": "✈️ Nearest airport: Pune International Airport, about 11 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Pune International Airport, सीधी दूरी लगभग 11 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "jivdani-temple-virar": {
  "en": "✈️ Nearest airport: Chhatrapati Shivaji Maharaj International Airport, Mumbai, about 40 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Chhatrapati Shivaji Maharaj International Airport, Mumbai, सीधी दूरी लगभग 40 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "red-jogeshwari-temple-pune": {
  "en": "✈️ Nearest airport: Pune International Airport, about 10 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Pune International Airport, सीधी दूरी लगभग 10 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "mahalakshmi-temple-mumbai": {
  "en": "✈️ Nearest airport: Chhatrapati Shivaji Maharaj International Airport, Mumbai, about 14 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Chhatrapati Shivaji Maharaj International Airport, Mumbai, सीधी दूरी लगभग 14 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "prabhadevi-temple-mumbai": {
  "en": "✈️ Nearest airport: Chhatrapati Shivaji Maharaj International Airport, Mumbai, about 9 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Chhatrapati Shivaji Maharaj International Airport, Mumbai, सीधी दूरी लगभग 9 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "sarasbaug-ganpati-pune": {
  "en": "✈️ Nearest airport: Pune International Airport, about 11 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Pune International Airport, सीधी दूरी लगभग 11 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "vajreshwari-devi-temple": {
  "en": "✈️ Nearest airport: Chhatrapati Shivaji Maharaj International Airport, Mumbai, about 45 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Chhatrapati Shivaji Maharaj International Airport, Mumbai, सीधी दूरी लगभग 45 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "dagdusheth-halwai-ganpati": {
  "en": "✈️ Nearest airport: Pune International Airport, about 10 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Pune International Airport, सीधी दूरी लगभग 10 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "shri-digambar-jain-atishaya-kshetra-mangitungi": {
  "en": "✈️ Nearest airport: Nashik International Airport, about 70 km away in a straight line (the road distance is longer). For more flights, use Aurangabad (Chhatrapati Sambhajinagar) Airport, about 155 km away. Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Nashik International Airport, सीधी दूरी लगभग 70 किमी (सड़क से दूरी इससे ज़्यादा है)। ज़्यादा उड़ानों के लिए Aurangabad (Chhatrapati Sambhajinagar) Airport चुनें, जो लगभग 155 किमी दूर है। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "gajanan-maharaj-temple-shegaon": {
  "en": "✈️ Nearest airport: Jalgaon Airport, about 110 km away in a straight line (the road distance is longer). For more flights, use Aurangabad (Chhatrapati Sambhajinagar) Airport, about 170 km away. Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Jalgaon Airport, सीधी दूरी लगभग 110 किमी (सड़क से दूरी इससे ज़्यादा है)। ज़्यादा उड़ानों के लिए Aurangabad (Chhatrapati Sambhajinagar) Airport चुनें, जो लगभग 170 किमी दूर है। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "shri-mahavirji-temple": {
  "en": "✈️ Nearest airport: Agra Airport (Kheria), about 110 km away in a straight line (the road distance is longer). For more flights, use Jaipur International Airport, about 120 km away. Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Agra Airport (Kheria), सीधी दूरी लगभग 110 किमी (सड़क से दूरी इससे ज़्यादा है)। ज़्यादा उड़ानों के लिए Jaipur International Airport चुनें, जो लगभग 120 किमी दूर है। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "shri-mata-mansa-devi-temple-panchkula": {
  "en": "✈️ Nearest airport: Shaheed Bhagat Singh International Airport, Chandigarh, about 10 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Shaheed Bhagat Singh International Airport, Chandigarh, सीधी दूरी लगभग 10 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "morya-gosavi-mangalmurti-chinchwad": {
  "en": "✈️ Nearest airport: Pune International Airport, about 14 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Pune International Airport, सीधी दूरी लगभग 14 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "shrinathji-temple-nathdwara": {
  "en": "✈️ Nearest airport: Maharana Pratap Airport, Udaipur, about 35 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Maharana Pratap Airport, Udaipur, सीधी दूरी लगभग 35 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "siddhivinayak-siddhatek-ashtavinayak": {
  "en": "✈️ Nearest airport: Pune International Airport, about 85 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Pune International Airport, सीधी दूरी लगभग 85 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "simhachalam-temple": {
  "en": "✈️ Nearest airport: Alluri Sitarama Raju International Airport (Vizag), Visakhapatnam, about 35 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Alluri Sitarama Raju International Airport (Vizag), Visakhapatnam, सीधी दूरी लगभग 35 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "sirkazhi-thoniappar-temple": {
  "en": "✈️ Nearest airport: Pondicherry Airport, Puducherry, about 65 km away in a straight line (the road distance is longer). For more flights, use Tiruchirappalli International Airport, about 140 km away. Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Pondicherry Airport, Puducherry, सीधी दूरी लगभग 65 किमी (सड़क से दूरी इससे ज़्यादा है)। ज़्यादा उड़ानों के लिए Tiruchirappalli International Airport चुनें, जो लगभग 140 किमी दूर है। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "siruvapuri-balamurugan-temple": {
  "en": "✈️ Nearest airport: Tirupati International Airport, about 45 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Tirupati International Airport, सीधी दूरी लगभग 45 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "somnath-temple": {
  "en": "✈️ Nearest airport: Keshod Airport, about 50 km away in a straight line (the road distance is longer). For more flights, use Rajkot International Airport, about 180 km away. Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Keshod Airport, सीधी दूरी लगभग 50 किमी (सड़क से दूरी इससे ज़्यादा है)। ज़्यादा उड़ानों के लिए Rajkot International Airport चुनें, जो लगभग 180 किमी दूर है। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "sonagiri-jain-temples": {
  "en": "✈️ Nearest airport: Gwalior Airport, about 70 km away in a straight line (the road distance is longer). For more flights, use Chaudhary Charan Singh International Airport, Lucknow, about 270 km away. Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Gwalior Airport, सीधी दूरी लगभग 70 किमी (सड़क से दूरी इससे ज़्यादा है)। ज़्यादा उड़ानों के लिए Chaudhary Charan Singh International Airport, Lucknow चुनें, जो लगभग 270 किमी दूर है। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "sree-vadakkunnathan-temple": {
  "en": "✈️ Nearest airport: Cochin International Airport, Kochi, about 45 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Cochin International Airport, Kochi, सीधी दूरी लगभग 45 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "srikalahasti-temple": {
  "en": "✈️ Nearest airport: Tirupati International Airport, about 20 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Tirupati International Airport, सीधी दूरी लगभग 20 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "sringeri-sharada-temple": {
  "en": "✈️ Nearest airport: Mangaluru International Airport, about 65 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Mangaluru International Airport, सीधी दूरी लगभग 65 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "srirangam-ranganathaswamy": {
  "en": "✈️ Nearest airport: Tiruchirappalli International Airport, about 11 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Tiruchirappalli International Airport, सीधी दूरी लगभग 11 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "sthaneshwar-mahadev-temple": {
  "en": "✈️ Nearest airport: Shaheed Bhagat Singh International Airport, Chandigarh, about 80 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Shaheed Bhagat Singh International Airport, Chandigarh, सीधी दूरी लगभग 80 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "sun-temple-modhera": {
  "en": "✈️ Nearest airport: Sardar Vallabh Patel International Airport, Ahmedabad, about 75 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Sardar Vallabh Patel International Airport, Ahmedabad, सीधी दूरी लगभग 75 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "sundernath": {
  "en": "✈️ Nearest airport: Bagdogra Airport, Siliguri, about 100 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Bagdogra Airport, Siliguri, सीधी दूरी लगभग 100 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "swamimalai-murugan-temple": {
  "en": "✈️ Nearest airport: Tiruchirappalli International Airport, about 70 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Tiruchirappalli International Airport, सीधी दूरी लगभग 70 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "tambdi-surla-mahadeva-temple-goa": {
  "en": "✈️ Nearest airport: Goa Dabolim International Airport, Vasco da Gama, about 40 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Goa Dabolim International Airport, Vasco da Gama, सीधी दूरी लगभग 40 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "tanot-mata-temple": {
  "en": "✈️ Nearest airport: Jaisalmer Airport, about 25 km away in a straight line (the road distance is longer). For more flights, use Jodhpur Airport, about 250 km away. Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Jaisalmer Airport, सीधी दूरी लगभग 25 किमी (सड़क से दूरी इससे ज़्यादा है)। ज़्यादा उड़ानों के लिए Jodhpur Airport चुनें, जो लगभग 250 किमी दूर है। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "tara-devi-temple-shimla": {
  "en": "✈️ Nearest airport: Shaheed Bhagat Singh International Airport, Chandigarh, about 55 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Shaheed Bhagat Singh International Airport, Chandigarh, सीधी दूरी लगभग 55 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "taranga-jain-temple": {
  "en": "✈️ Nearest airport: Sardar Vallabh Patel International Airport, Ahmedabad, about 95 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Sardar Vallabh Patel International Airport, Ahmedabad, सीधी दूरी लगभग 95 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "tarapith-temple": {
  "en": "✈️ Nearest airport: Kazi Nazrul Islam Airport, Durgapur, about 55 km away in a straight line (the road distance is longer). For more flights, use Netaji Subhash Chandra Bose International Airport, Kolkata, about 170 km away. Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Kazi Nazrul Islam Airport, Durgapur, सीधी दूरी लगभग 55 किमी (सड़क से दूरी इससे ज़्यादा है)। ज़्यादा उड़ानों के लिए Netaji Subhash Chandra Bose International Airport, Kolkata चुनें, जो लगभग 170 किमी दूर है। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "taratarini-temple": {
  "en": "✈️ Nearest airport: Biju Patnaik International Airport, Bhubaneswar, about 130 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Biju Patnaik International Airport, Bhubaneswar, सीधी दूरी लगभग 130 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "tarkeshwar-shiva-temple": {
  "en": "✈️ Nearest airport: Netaji Subhash Chandra Bose International Airport, Kolkata, about 50 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Netaji Subhash Chandra Bose International Airport, Kolkata, सीधी दूरी लगभग 50 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "thiruparankundram-murugan-temple": {
  "en": "✈️ Nearest airport: Madurai Airport, about 6 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Madurai Airport, सीधी दूरी लगभग 6 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "thiruthani-murugan-temple": {
  "en": "✈️ Nearest airport: Tirupati International Airport, about 50 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Tirupati International Airport, सीधी दूरी लगभग 50 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "thiruvannamalai-adi-annamalayar": {
  "en": "✈️ Nearest airport: Pondicherry Airport, Puducherry, about 85 km away in a straight line (the road distance is longer). For more flights, use Chennai International Airport, about 145 km away. Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Pondicherry Airport, Puducherry, सीधी दूरी लगभग 85 किमी (सड़क से दूरी इससे ज़्यादा है)। ज़्यादा उड़ानों के लिए Chennai International Airport चुनें, जो लगभग 145 किमी दूर है। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "thiruvottiyur-thyagaraja-temple": {
  "en": "✈️ Nearest airport: Chennai International Airport, about 25 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Chennai International Airport, सीधी दूरी लगभग 25 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "thrissur-paramekkavu-temple": {
  "en": "✈️ Nearest airport: Cochin International Airport, Kochi, about 45 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Cochin International Airport, Kochi, सीधी दूरी लगभग 45 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "tijara-fort-jain-temple": {
  "en": "✈️ Nearest airport: Indira Gandhi International Airport, New Delhi, about 75 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Indira Gandhi International Airport, New Delhi, सीधी दूरी लगभग 75 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "tiruchendur-murugan-temple": {
  "en": "✈️ Nearest airport: Tuticorin Airport, Vagaikulam, about 30 km away in a straight line (the road distance is longer). For more flights, use Thiruvananthapuram International Airport, about 135 km away. Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Tuticorin Airport, Vagaikulam, सीधी दूरी लगभग 30 किमी (सड़क से दूरी इससे ज़्यादा है)। ज़्यादा उड़ानों के लिए Thiruvananthapuram International Airport चुनें, जो लगभग 135 किमी दूर है। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "triprayar-sri-rama-temple": {
  "en": "✈️ Nearest airport: Cochin International Airport, Kochi, about 50 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Cochin International Airport, Kochi, सीधी दूरी लगभग 50 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "tripura-sundari-temple": {
  "en": "✈️ Nearest airport: Agartala - Maharaja Bir Bikram Airport, about 55 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Agartala - Maharaja Bir Bikram Airport, सीधी दूरी लगभग 55 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "tulja-bhavani-temple": {
  "en": "✈️ Nearest airport: Kalaburagi Airport, about 125 km away in a straight line (the road distance is longer). For more flights, use Aurangabad (Chhatrapati Sambhajinagar) Airport, about 220 km away. Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Kalaburagi Airport, सीधी दूरी लगभग 125 किमी (सड़क से दूरी इससे ज़्यादा है)। ज़्यादा उड़ानों के लिए Aurangabad (Chhatrapati Sambhajinagar) Airport चुनें, जो लगभग 220 किमी दूर है। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "tulja-caves": {
  "en": "✈️ Nearest airport: Pune International Airport, about 70 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Pune International Airport, सीधी दूरी लगभग 70 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "tulshibaug-ram-mandir-pune": {
  "en": "✈️ Nearest airport: Pune International Airport, about 10 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Pune International Airport, सीधी दूरी लगभग 10 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "tulsi-manas-temple": {
  "en": "✈️ Nearest airport: Lal Bahadur Shastri International Airport, Varanasi, about 20 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Lal Bahadur Shastri International Airport, Varanasi, सीधी दूरी लगभग 20 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "tungnath-temple": {
  "en": "✈️ Nearest airport: Dehradun Jolly Grant Airport, about 105 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Dehradun Jolly Grant Airport, सीधी दूरी लगभग 105 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "udupi-sri-krishna-temple": {
  "en": "✈️ Nearest airport: Mangaluru International Airport, about 45 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Mangaluru International Airport, सीधी दूरी लगभग 45 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "ugratara-temple-guwahati": {
  "en": "✈️ Nearest airport: Lokpriya Gopinath Bordoloi International Airport, Guwahati, about 18 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Lokpriya Gopinath Bordoloi International Airport, Guwahati, सीधी दूरी लगभग 18 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "umananda-temple": {
  "en": "✈️ Nearest airport: Lokpriya Gopinath Bordoloi International Airport, Guwahati, about 19 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Lokpriya Gopinath Bordoloi International Airport, Guwahati, सीधी दूरी लगभग 19 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "vaitheeswaran-koil": {
  "en": "✈️ Nearest airport: Pondicherry Airport, Puducherry, about 70 km away in a straight line (the road distance is longer). For more flights, use Tiruchirappalli International Airport, about 120 km away. Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Pondicherry Airport, Puducherry, सीधी दूरी लगभग 70 किमी (सड़क से दूरी इससे ज़्यादा है)। ज़्यादा उड़ानों के लिए Tiruchirappalli International Airport चुनें, जो लगभग 120 किमी दूर है। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "varad-vinayak-mahad": {
  "en": "✈️ Nearest airport: Pune International Airport, about 75 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Pune International Airport, सीधी दूरी लगभग 75 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "varanasi-jain-temples": {
  "en": "✈️ Nearest airport: Lal Bahadur Shastri International Airport, Varanasi, about 19 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Lal Bahadur Shastri International Airport, Varanasi, सीधी दूरी लगभग 19 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "varkala-janardana-temple": {
  "en": "✈️ Nearest airport: Thiruvananthapuram International Airport, about 35 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Thiruvananthapuram International Airport, सीधी दूरी लगभग 35 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "vemulawada-rajarajeswara-temple": {
  "en": "✈️ Nearest airport: Rajiv Gandhi International Airport, Hyderabad, about 145 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Rajiv Gandhi International Airport, Hyderabad, सीधी दूरी लगभग 145 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "venur-bahubali": {
  "en": "✈️ Nearest airport: Mangaluru International Airport, about 35 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Mangaluru International Airport, सीधी दूरी लगभग 35 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "vighneshwar-ozar-temple": {
  "en": "✈️ Nearest airport: Nashik International Airport, about 25 km away in a straight line (the road distance is longer). For more flights, use Chhatrapati Shivaji Maharaj International Airport, Mumbai, about 135 km away. Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Nashik International Airport, सीधी दूरी लगभग 25 किमी (सड़क से दूरी इससे ज़्यादा है)। ज़्यादा उड़ानों के लिए Chhatrapati Shivaji Maharaj International Airport, Mumbai चुनें, जो लगभग 135 किमी दूर है। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "vigneshwar-ozar-ashtavinayak": {
  "en": "✈️ Nearest airport: Pune International Airport, about 70 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Pune International Airport, सीधी दूरी लगभग 70 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "vindhyavasini-temple-mirzapur": {
  "en": "✈️ Nearest airport: Lal Bahadur Shastri International Airport, Varanasi, about 45 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Lal Bahadur Shastri International Airport, Varanasi, सीधी दूरी लगभग 45 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "vishnupad-temple-gaya": {
  "en": "✈️ Nearest airport: Gaya Airport, about 8 km away in a straight line (the road distance is longer). For more flights, use Jay Prakash Narayan Airport, Patna, about 100 km away. Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Gaya Airport, सीधी दूरी लगभग 8 किमी (सड़क से दूरी इससे ज़्यादा है)। ज़्यादा उड़ानों के लिए Jay Prakash Narayan Airport, Patna चुनें, जो लगभग 100 किमी दूर है। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "vithoba-temple-pandharpur": {
  "en": "✈️ Nearest airport: Kolhapur Airport, about 160 km away in a straight line (the road distance is longer). For more flights, use Pune International Airport, about 180 km away. Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Kolhapur Airport, सीधी दूरी लगभग 160 किमी (सड़क से दूरी इससे ज़्यादा है)। ज़्यादा उड़ानों के लिए Pune International Airport चुनें, जो लगभग 180 किमी दूर है। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "vittala-temple-hampi": {
  "en": "✈️ Nearest airport: Hubballi Airport, about 150 km away in a straight line (the road distance is longer). For more flights, use Kempegowda International Airport Bengaluru, about 275 km away. Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Hubballi Airport, सीधी दूरी लगभग 150 किमी (सड़क से दूरी इससे ज़्यादा है)। ज़्यादा उड़ानों के लिए Kempegowda International Airport Bengaluru चुनें, जो लगभग 275 किमी दूर है। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "walkeshwar-banganga-mumbai": {
  "en": "✈️ Nearest airport: Chhatrapati Shivaji Maharaj International Airport, Mumbai, about 18 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Chhatrapati Shivaji Maharaj International Airport, Mumbai, सीधी दूरी लगभग 18 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "yadagirigutta-temple": {
  "en": "✈️ Nearest airport: Rajiv Gandhi International Airport, Hyderabad, about 75 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Rajiv Gandhi International Airport, Hyderabad, सीधी दूरी लगभग 75 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "yaganti-uma-maheswara-temple": {
  "en": "✈️ Nearest airport: Kurnool Airport, Orvakal, about 75 km away in a straight line (the road distance is longer). For more flights, use Kempegowda International Airport Bengaluru, about 210 km away. Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Kurnool Airport, Orvakal, सीधी दूरी लगभग 75 किमी (सड़क से दूरी इससे ज़्यादा है)। ज़्यादा उड़ानों के लिए Kempegowda International Airport Bengaluru चुनें, जो लगभग 210 किमी दूर है। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "yamunotri-temple": {
  "en": "✈️ Nearest airport: Dehradun Jolly Grant Airport, about 95 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Dehradun Jolly Grant Airport, सीधी दूरी लगभग 95 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "yogeshwari-devi-temple-ambajogai": {
  "en": "✈️ Nearest airport: Nanded Airport, about 110 km away in a straight line (the road distance is longer). For more flights, use Aurangabad (Chhatrapati Sambhajinagar) Airport, about 160 km away. Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Nanded Airport, सीधी दूरी लगभग 110 किमी (सड़क से दूरी इससे ज़्यादा है)। ज़्यादा उड़ानों के लिए Aurangabad (Chhatrapati Sambhajinagar) Airport चुनें, जो लगभग 160 किमी दूर है। हवाई अड्डे पर टैक्सी मिल जाती है।"
 },
 "yogmaya-temple-delhi": {
  "en": "✈️ Nearest airport: Indira Gandhi International Airport, New Delhi, about 10 km away in a straight line (the road distance is longer). Taxis are available at the airport.",
  "hi": "✈️ नज़दीकी हवाई अड्डा: Indira Gandhi International Airport, New Delhi, सीधी दूरी लगभग 10 किमी (सड़क से दूरी इससे ज़्यादा है)। हवाई अड्डे पर टैक्सी मिल जाती है।"
 }
}
