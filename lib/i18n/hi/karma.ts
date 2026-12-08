// Hindi UI strings for: karma. Key = the exact English text passed to t(); value = Hindi.
// Use {name} placeholders for variables, e.g. 'Up to {n} points a day': 'दिन में अधिकतम {n} अंक'.
const hi: Record<string, string> = {
  // Page
  'Karma Points': 'कर्म अंक',
  'Track your daily practice: panchang, temple visits, prasad, sankalp and more.': 'अपनी रोज़ की साधना का हिसाब रखें: पंचांग, मंदिर दर्शन, प्रसाद, संकल्प और भी बहुत कुछ।',
  'Earn points for the good habits you build here: checking the panchang, visiting temples, making prasad and keeping your sankalp. Your points are private to you.': 'यहाँ बनाई अच्छी आदतों के लिए अंक पाएँ: पंचांग देखना, मंदिर जाना, प्रसाद बनाना और अपना संकल्प निभाना। आपके अंक सिर्फ़ आप देख सकते हैं।',

  // Client
  '{err}. Please try again in a few minutes.': '{err}। कृपया कुछ मिनट बाद फिर से कोशिश करें।',
  'Could not load your karma right now': 'अभी आपके कर्म अंक लोड नहीं हो सके',
  'Please sign in': 'कृपया साइन इन करें',
  'Not allowed': 'इसकी अनुमति नहीं है',
  'Missing ref': 'संदर्भ नहीं मिला',
  'Your karma': 'आपके कर्म अंक',
  '{n} points to {level}': '{level} तक पहुँचने में {n} अंक बाकी',
  'You have reached the highest level.': 'आप सबसे ऊँचे स्तर पर पहुँच गए हैं।',
  '1 day': '1 दिन',
  '{n} days': '{n} दिन',
  'Panchang streak': 'लगातार पंचांग देखने के दिन',
  'You checked today’s panchang.': 'आपने आज का पंचांग देख लिया है।',
  'Not yet today.': 'आज अभी नहीं देखा।',
  'Open today’s panchang': 'आज का पंचांग खोलें',
  'Bonus 25 points every 7 days in a row, and 100 points at 30 days.': 'लगातार हर 7 दिन पर 25 बोनस अंक, और 30 दिन पूरे होने पर 100 अंक।',
  'Points earned in the last 14 days': 'पिछले 14 दिनों में मिले अंक',
  '{day}: {n} points': '{day}: {n} अंक',
  'Ways to earn': 'अंक कैसे पाएँ',
  'Each thing counts once (a temple once, a festival guide once, the panchang once a day). Up to {n} points a day.': 'हर काम एक ही बार गिना जाता है (एक मंदिर एक बार, एक त्योहार मार्गदर्शिका एक बार, पंचांग दिन में एक बार)। दिन में अधिकतम {n} अंक।',
  'Recent activity': 'हाल की गतिविधि',
  'Nothing yet. A good first step:': 'अभी कुछ नहीं। पहला अच्छा कदम:',
  'check today’s panchang': 'आज का पंचांग देखें',
  'Levels': 'स्तर',
  'Karma points are a way to keep track of your own habits. They are not a measure of anyone’s devotion.': 'कर्म अंक अपनी आदतों का हिसाब रखने का एक तरीका हैं। ये किसी की भक्ति का माप नहीं हैं।',
  '+{n} karma · {label}': '+{n} कर्म · {label}',

  // Ways to earn (lib/karma.ts "how")
  'Open the Panchang page, once a day': 'पंचांग पेज खोलें, दिन में एक बार',
  'Check the panchang 7 days in a row': 'लगातार 7 दिन पंचांग देखें',
  'Check the panchang 30 days in a row': 'लगातार 30 दिन पंचांग देखें',
  'Read a festival guide (once per festival)': 'त्योहार मार्गदर्शिका पढ़ें (हर त्योहार के लिए एक बार)',
  'Tap “I made this” on a prasad recipe': 'प्रसाद की विधि पर “मैंने बनाया” दबाएँ',
  'Mark a temple as visited (once per temple)': 'मंदिर को “दर्शन किए” के रूप में चिह्नित करें (हर मंदिर के लिए एक बार)',
  'Confirm a temple’s timings and facilities after a visit': 'दर्शन के बाद मंदिर का समय और सुविधाएँ पक्की करें',
  'Write a review of a temple you visited': 'जिस मंदिर में गए, उसकी समीक्षा लिखें',
  'Add an entry to your yatra journal': 'अपनी यात्रा डायरी में कुछ लिखें',
  'Write a sankalp on the Manifest page': 'संकल्प पेज पर अपना संकल्प लिखें',
  'Turn on muhurat messages on WhatsApp': 'व्हाट्सऐप पर मुहूर्त संदेश चालू करें',

  // Activity labels (lib/karma.ts "label", stored with each event)
  'Checked today’s panchang': 'आज का पंचांग देखा',
  '7-day panchang streak': 'लगातार 7 दिन पंचांग',
  '30-day panchang streak': 'लगातार 30 दिन पंचांग',
  'Read a festival guide': 'त्योहार मार्गदर्शिका पढ़ी',
  'Made a prasad recipe': 'प्रसाद की विधि बनाई',
  'Marked a temple visit': 'मंदिर दर्शन दर्ज किया',
  'Checked a temple’s details': 'मंदिर की जानकारी जाँची',
  'Wrote a temple review': 'मंदिर की समीक्षा लिखी',
  'Wrote in the yatra journal': 'यात्रा डायरी में लिखा',
  'Took a sankalp': 'संकल्प लिया',
  'Joined WhatsApp muhurat messages': 'व्हाट्सऐप मुहूर्त संदेश शुरू किए',

  // Levels
  'Yatri': 'यात्री',
  'Shraddhalu': 'श्रद्धालु',
  'Sadhak': 'साधक',
  'Bhakta': 'भक्त',
  'Seva Ratna': 'सेवा रत्न',
  'Every journey starts with a first step.': 'हर यात्रा पहले कदम से शुरू होती है।',
  'Your practice is becoming a habit.': 'आपकी साधना आदत बन रही है।',
  'Steady practice, day after day.': 'रोज़-रोज़, लगातार साधना।',
  'Deeply engaged with temples and traditions.': 'मंदिरों और परंपराओं से गहरा जुड़ाव।',
  'You help other pilgrims as much as yourself.': 'आप अपने साथ-साथ दूसरे तीर्थयात्रियों की भी उतनी ही मदद करते हैं।',
}
export default hi
