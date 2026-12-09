// Text of the Privacy Policy and Terms of Use, in English and Hindi. Shown at /privacy and /terms.
// Last reviewed 8 December 2026. Have a lawyer review before relying on it for anything beyond the free service.

export const LEGAL_UPDATED = { en: '8 December 2026', hi: '8 दिसंबर 2026' }
export const LEGAL_CONTACT = 'chirag@dynaimers.com'

export interface LegalSection { h: string; p: string[] }

export const PRIVACY: Record<'en' | 'hi', { title: string; intro: string; sections: LegalSection[] }> = {
  en: {
    title: 'Privacy Policy',
    intro: 'DivyaDarshanam (divyadarshanam.org) is run by Dynaimers Consulting Pvt. Ltd., India ("we", "us"). This page explains what personal data we collect when you use the site, why, who else sees it, and how you can see, correct or delete it. We follow India’s Digital Personal Data Protection Act, 2023.',
    sections: [
      { h: 'What we collect', p: [
        'Your account: your name, email address and, if you give it, your phone number. If you sign up with email, your password is stored only in scrambled (hashed) form; if you use Google, we receive your name, email and profile picture from Google.',
        'What you add: journal entries and photos, savings goals, Sankalpas and the visibility you choose for them, reviews and ratings, temples you mark as visited and your answers to the accuracy questions, reports of wrong information, temple recommendations, trip and package enquiries, organiser applications, group yatra and expense details, contribution interest, and karma point activity.',
        'Family submissions: if you add your family’s kuldevi or recipe version, this may include your community, gotra or surname. We show it on the site only after review, labelled as family-reported, and never with your email.',
        'Personal panchang: you enter your birth date and time once; we work out your birth star and moon sign and store only those two, not the date or time.',
        'Reminders and alerts: the email address and festivals you choose for reminders, and the phone number you give for WhatsApp muhurat alerts.',
        'Location: only when you tap a “near me” option, for that search. We do not store it.',
        'Usage: pages visited, the page you came from, your browser type, a random session number, searches and how often the AI tools are used. Your IP address is used briefly to block abuse and is not stored with this data.',
      ]},
      { h: 'Why we use it', p: [
        'To run the features you use, send the emails and alerts you ask for (sign-up confirmation, reminders, replies to your enquiries), keep the site safe (spam and bot checks, rate limits, removing sign-ups that are never confirmed within 7 days), fix wrong temple information, and understand which pages help pilgrims, using totals rather than individuals.',
        'We do not sell your personal data and we do not show advertising based on it.',
      ]},
      { h: 'AI features', p: [
        'When you use the AI yatra planner, AI search or live price estimates, the text you type is sent to our AI providers (Groq, Google Gemini or Anthropic Claude) to produce the answer. Please do not type health, financial or other sensitive details into these boxes.',
        'When you talk to Yukt, our chat helper, your questions and her answers are stored for 90 days so the team can check that answers are correct, then deleted automatically. Spoken questions are turned into text by your browser’s own speech service (in Chrome, that is Google); we never receive or keep a recording.',
      ]},
      { h: 'Who else sees your data', p: [
        'Service providers who run the site for us, under contract: Vercel (hosting and photo storage), MongoDB Atlas (database), Google (sign-in and the page translation widget), our email provider, Meta’s WhatsApp Business service (only if you subscribe to WhatsApp alerts) and the AI providers named above. Some of them store data outside India.',
        'Other visitors see what you choose to publish: reviews, public or anonymous Sankalpas, and approved family submissions. Private journal entries, savings goals and private Sankalpas are visible only to you.',
        'Authorities, where the law requires it.',
      ]},
      { h: 'Cookies and browser storage', p: [
        'We use a sign-in cookie, a language cookie (Hindi or English) and, for administrators, an admin cookie. We do not use advertising cookies. Your browser also keeps small conveniences such as your last delivery address or filter choices; these stay on your device.',
      ]},
      { h: 'How long we keep it', p: [
        'Account data stays while your account exists. Sign-ups that are never confirmed are deleted after 7 days. Enquiries and reports are kept as long as needed to deal with them. Usage records are kept only as long as they are useful for the purposes above. When you delete your account, we delete your personal data except what the law requires us to keep.',
      ]},
      { h: 'Your rights', p: [
        'You can ask to see the personal data we hold about you, correct it, delete it or withdraw your consent, and you can nominate someone to act for you. Many things you can change yourself in your profile. For anything else, email us from the address on your account and we will reply as soon as we can and within the time the law allows.',
        'If you are not satisfied with our answer, you can complain to the Data Protection Board of India.',
      ]},
      { h: 'Children', p: [
        'DivyaDarshanam is meant for adults. Children under 18 should use it with a parent or guardian, who gives consent for them.',
      ]},
      { h: 'Security', p: [
        'Passwords are hashed, the site uses HTTPS, and only a small team can access the admin tools. No system is perfectly secure; if a breach affects your data, we will tell you and the authorities as the law requires.',
      ]},
      { h: 'Contact and grievances', p: [
        'Chirag Shah, Founder, DivyaDarshanam (Dynaimers Consulting Pvt. Ltd.), Pune, India. Email: chirag@dynaimers.com.',
        'We will post any change to this policy on this page with a new date.',
      ]},
    ],
  },
  hi: {
    title: 'गोपनीयता नीति',
    intro: 'दिव्यदर्शनम् (divyadarshanam.org) डायनेमर्स कंसल्टिंग प्रा. लि., भारत ("हम") चलाती है। यह पेज बताता है कि साइट इस्तेमाल करते समय हम आपकी कौन-सी निजी जानकारी लेते हैं, क्यों लेते हैं, उसे और कौन देखता है, और आप उसे कैसे देख, सुधार या हटा सकते हैं। हम भारत के डिजिटल व्यक्तिगत डेटा संरक्षण अधिनियम, 2023 का पालन करते हैं।',
    sections: [
      { h: 'हम क्या जानकारी लेते हैं', p: [
        'आपका खाता: आपका नाम, ईमेल पता और, अगर आप दें, तो फ़ोन नंबर। ईमेल से साइन अप करने पर आपका पासवर्ड केवल बदले हुए (हैश किए हुए) रूप में रखा जाता है; Google से जुड़ने पर हमें Google से आपका नाम, ईमेल और प्रोफ़ाइल फ़ोटो मिलती है।',
        'जो आप जोड़ते हैं: यात्रा डायरी और फ़ोटो, बचत के लक्ष्य, संकल्प और उनके लिए चुनी गई दृश्यता, समीक्षा और रेटिंग, जिन मंदिरों को आप देखा हुआ बताते हैं और जाँच के सवालों के जवाब, ग़लत जानकारी की रिपोर्ट, मंदिर के सुझाव, यात्रा और पैकेज की पूछताछ, आयोजक के आवेदन, समूह यात्रा और ख़र्च का ब्योरा, योगदान की रुचि, और कर्म अंकों की गतिविधि।',
        'परिवार की जानकारी: अगर आप अपनी कुलदेवी या परिवार का व्यंजन जोड़ते हैं, तो उसमें आपका समुदाय, गोत्र या उपनाम हो सकता है। जाँच के बाद ही हम इसे साइट पर "परिवार द्वारा बताया गया" के रूप में दिखाते हैं, और कभी आपके ईमेल के साथ नहीं।',
        'निजी पंचांग: आप एक बार अपनी जन्म तिथि और समय डालते हैं; हम उससे आपका जन्म नक्षत्र और चंद्र राशि निकालते हैं और केवल ये दोनों रखते हैं, तिथि या समय नहीं।',
        'याद दिलाने वाले संदेश: याद दिलाने के लिए आपका चुना ईमेल और त्योहार, और व्हाट्सऐप मुहूर्त सूचनाओं के लिए दिया गया फ़ोन नंबर।',
        'स्थान: केवल तब, जब आप "मेरे पास" वाला विकल्प दबाते हैं, और केवल उसी खोज के लिए। हम इसे सहेजते नहीं।',
        'इस्तेमाल की जानकारी: देखे गए पेज, आप किस पेज से आए, आपका ब्राउज़र, एक बेतरतीब सेशन नंबर, खोजें और AI टूल कितनी बार इस्तेमाल हुए। दुरुपयोग रोकने के लिए आपका IP पता थोड़ी देर इस्तेमाल होता है और इस जानकारी के साथ सहेजा नहीं जाता।',
      ]},
      { h: 'हम इसका इस्तेमाल क्यों करते हैं', p: [
        'आप जो सुविधाएँ इस्तेमाल करते हैं उन्हें चलाने के लिए; आपके माँगे ईमेल और संदेश भेजने के लिए (साइन अप की पुष्टि, याद दिलाने वाले संदेश, पूछताछ के जवाब); साइट को सुरक्षित रखने के लिए (स्पैम और बॉट की जाँच, सीमाएँ, 7 दिन में पुष्टि न हुए साइन अप हटाना); मंदिरों की ग़लत जानकारी सुधारने के लिए; और यह समझने के लिए कि कौन-से पेज तीर्थयात्रियों के काम आते हैं, व्यक्तियों के बजाय कुल संख्याओं से।',
        'हम आपकी निजी जानकारी बेचते नहीं हैं और उसके आधार पर विज्ञापन नहीं दिखाते।',
      ]},
      { h: 'AI सुविधाएँ', p: [
        'जब आप AI यात्रा योजनाकार, AI खोज या लाइव क़ीमत का अनुमान इस्तेमाल करते हैं, तो आपका लिखा पाठ जवाब बनाने के लिए हमारे AI सेवा-प्रदाताओं (Groq, Google Gemini या Anthropic Claude) को भेजा जाता है। कृपया इन ख़ानों में स्वास्थ्य, पैसे या दूसरी संवेदनशील जानकारी न लिखें।',
        'जब आप हमारी चैट सहायक युक्त से बात करते हैं, तो आपके सवाल और उसके जवाब 90 दिन तक रखे जाते हैं ताकि टीम जाँच सके कि जवाब सही हैं; उसके बाद वे अपने आप मिट जाते हैं। बोले गए सवालों को आपके ब्राउज़र की अपनी आवाज़-सेवा (Chrome में Google) लिखित में बदलती है; हमें कोई रिकॉर्डिंग नहीं मिलती और न हम रखते हैं।',
      ]},
      { h: 'आपकी जानकारी और कौन देखता है', p: [
        'साइट चलाने वाले सेवा-प्रदाता, अनुबंध के तहत: Vercel (होस्टिंग और फ़ोटो भंडारण), MongoDB Atlas (डेटाबेस), Google (साइन इन और पेज अनुवाद), हमारा ईमेल सेवा-प्रदाता, Meta की व्हाट्सऐप बिज़नेस सेवा (केवल तब, जब आप व्हाट्सऐप सूचनाएँ लेते हैं) और ऊपर बताए AI सेवा-प्रदाता। इनमें से कुछ जानकारी भारत के बाहर रखते हैं।',
        'दूसरे लोग वही देखते हैं जो आप प्रकाशित करना चुनते हैं: समीक्षाएँ, सार्वजनिक या नाम के बिना साझा संकल्प, और स्वीकृत पारिवारिक जानकारी। निजी डायरी, बचत के लक्ष्य और निजी संकल्प केवल आपको दिखते हैं।',
        'सरकारी संस्थाएँ, जहाँ क़ानून इसकी माँग करे।',
      ]},
      { h: 'कुकी और ब्राउज़र में रखी जानकारी', p: [
        'हम साइन इन के लिए एक कुकी, भाषा (हिंदी या अंग्रेज़ी) के लिए एक कुकी और व्यवस्थापकों के लिए एक एडमिन कुकी इस्तेमाल करते हैं। हम विज्ञापन वाली कुकी इस्तेमाल नहीं करते। आपका ब्राउज़र कुछ छोटी सुविधाएँ भी याद रखता है, जैसे पिछला पता या चुने हुए फ़िल्टर; ये आपके ही डिवाइस पर रहती हैं।',
      ]},
      { h: 'हम जानकारी कब तक रखते हैं', p: [
        'खाते की जानकारी तब तक रहती है जब तक आपका खाता है। जिन साइन अप की कभी पुष्टि नहीं होती, वे 7 दिन बाद हटा दिए जाते हैं। पूछताछ और रिपोर्ट तब तक रखी जाती हैं जब तक उन पर काम चल रहा हो। इस्तेमाल की जानकारी केवल तब तक रखी जाती है जब तक वह ऊपर बताए कामों के लिए उपयोगी हो। खाता हटाने पर हम आपकी निजी जानकारी हटा देते हैं, सिवाय उसके जिसे क़ानून के तहत रखना ज़रूरी हो।',
      ]},
      { h: 'आपके अधिकार', p: [
        'आप हमारे पास रखी अपनी निजी जानकारी देखने, उसे सुधारने, हटाने या अपनी सहमति वापस लेने को कह सकते हैं, और अपनी ओर से काम करने के लिए किसी को नामित कर सकते हैं। बहुत-सी चीज़ें आप अपनी प्रोफ़ाइल में ख़ुद बदल सकते हैं। बाक़ी के लिए अपने खाते वाले ईमेल से हमें लिखें; हम जल्द से जल्द और क़ानून में तय समय के भीतर जवाब देंगे।',
        'अगर आप हमारे जवाब से संतुष्ट नहीं हैं, तो आप भारतीय डेटा संरक्षण बोर्ड में शिकायत कर सकते हैं।',
      ]},
      { h: 'बच्चे', p: [
        'दिव्यदर्शनम् वयस्कों के लिए है। 18 साल से कम उम्र के बच्चे इसे माता-पिता या अभिभावक के साथ इस्तेमाल करें, जो उनकी ओर से सहमति दें।',
      ]},
      { h: 'सुरक्षा', p: [
        'पासवर्ड हैश करके रखे जाते हैं, साइट HTTPS पर चलती है, और एडमिन टूल केवल एक छोटी टीम इस्तेमाल कर सकती है। कोई भी व्यवस्था पूरी तरह सुरक्षित नहीं होती; अगर किसी सेंध से आपकी जानकारी पर असर पड़ता है, तो हम क़ानून के अनुसार आपको और संबंधित संस्थाओं को बताएँगे।',
      ]},
      { h: 'संपर्क और शिकायत', p: [
        'चिराग शाह, संस्थापक, दिव्यदर्शनम् (डायनेमर्स कंसल्टिंग प्रा. लि.), पुणे, भारत। ईमेल: chirag@dynaimers.com।',
        'इस नीति में कोई भी बदलाव हम इसी पेज पर नई तारीख़ के साथ लिखेंगे।',
      ]},
    ],
  },
}

export const TERMS: Record<'en' | 'hi', { title: string; intro: string; sections: LegalSection[] }> = {
  en: {
    title: 'Terms of Use',
    intro: 'These terms apply when you use DivyaDarshanam (divyadarshanam.org), run by Dynaimers Consulting Pvt. Ltd., India. By creating an account or using the site, you agree to them. Please also read our Privacy Policy.',
    sections: [
      { h: 'The service', p: [
        'DivyaDarshanam helps pilgrims find temples, plan yatras, follow festivals and the panchang, cook prasad and keep a record of their journeys. It is free to use. Some features need you to sign in.',
      ]},
      { h: 'Information is a guide, not a guarantee', p: [
        'Temple timings, rituals, facilities, travel directions, festival dates, panchang timings, prices and AI-generated plans are a guide. They can be incomplete or out of date. Please confirm with the temple or the travel operator before you travel, and with your family priest for religious observances.',
        'Panchang timings are calculated for the place you choose and can differ from printed almanacs by a few minutes. Recipes list common ingredients; check for allergies and follow safe cooking practice.',
        'Nothing on the site is medical, legal or financial advice.',
      ]},
      { h: 'Your account', p: [
        'Give true details, keep your password private and use the account yourself. We may suspend or close an account that is used to harm others, post false information or misuse the site.',
      ]},
      { h: 'What you post', p: [
        'You own what you write and upload. You give us permission to show it on DivyaDarshanam and to use it to improve the site, for as long as it stays on the site.',
        'Post only what is true to the best of your knowledge and yours to share. Do not post anything hateful, abusive, obscene or illegal, other people’s personal details, or photos and text you do not have the right to use. We may review, edit for length, or remove posts, and family submissions appear only after review.',
      ]},
      { h: 'Trips, packages and other websites', p: [
        'Yatra packages, trip requests and group yatras on the site are enquiries. Any trip you book is arranged directly with the operator under their terms and payment conditions. We link to other websites, such as temple sites and IRCTC, but are not responsible for their content or services.',
        'Some links to travel and grocery sites (for example flights, trains, buses, hotels, Blinkit or BigBasket) are partner links. If you book or buy after clicking one, the partner may pay us a small commission. You pay the same price, and the booking, payment, delivery, cancellations and refunds are between you and that site. We count clicks on these links to see which ones help pilgrims; we do not share your personal details with the partner.',
      ]},
      { h: 'Karma points', p: [
        'Karma points reward good habits on the site. They have no cash value, cannot be sold or transferred, and may be adjusted if they were earned by misuse. We may change how points are earned or used, and will announce changes on the site.',
      ]},
      { h: 'Contributions', p: [
        'The Contribute form records your interest in supporting the project. We do not take any payment through it.',
      ]},
      { h: 'Our content', p: [
        'The design, text and data compilation of DivyaDarshanam belong to Dynaimers Consulting Pvt. Ltd. Photos are credited to their owners and used under their licences. You may share links to our pages; please do not copy the content in bulk.',
      ]},
      { h: 'Liability', p: [
        'We work to keep the site accurate and available but provide it “as is”. To the extent the law allows, we are not liable for losses that arise from relying on information on the site, from trips arranged with third parties, or from the site being unavailable.',
      ]},
      { h: 'Changes and law', p: [
        'We may update these terms and will post the new version here with its date. These terms are governed by the laws of India, and the courts at Pune, Maharashtra have jurisdiction.',
        'Questions: chirag@dynaimers.com.',
      ]},
    ],
  },
  hi: {
    title: 'उपयोग की शर्तें',
    intro: 'ये शर्तें तब लागू होती हैं जब आप दिव्यदर्शनम् (divyadarshanam.org) इस्तेमाल करते हैं, जिसे डायनेमर्स कंसल्टिंग प्रा. लि., भारत चलाती है। खाता बनाकर या साइट इस्तेमाल करके आप इन्हें स्वीकार करते हैं। कृपया हमारी गोपनीयता नीति भी पढ़ें।',
    sections: [
      { h: 'सेवा', p: [
        'दिव्यदर्शनम् तीर्थयात्रियों को मंदिर खोजने, यात्रा की योजना बनाने, त्योहार और पंचांग देखने, प्रसाद बनाने और अपनी यात्राओं का हिसाब रखने में मदद करता है। इसका इस्तेमाल मुफ़्त है। कुछ सुविधाओं के लिए साइन इन करना होता है।',
      ]},
      { h: 'जानकारी मार्गदर्शन है, गारंटी नहीं', p: [
        'मंदिर का समय, पूजा-विधि, सुविधाएँ, पहुँचने के रास्ते, त्योहारों की तारीख़ें, पंचांग का समय, क़ीमतें और AI से बनी योजनाएँ मार्गदर्शन के लिए हैं। ये अधूरी या पुरानी हो सकती हैं। यात्रा से पहले मंदिर या यात्रा संचालक से, और धार्मिक विधि के लिए अपने कुल-पुरोहित से पुष्टि कर लें।',
        'पंचांग का समय आपकी चुनी जगह के लिए निकाला जाता है और छपे पंचांग से कुछ मिनट अलग हो सकता है। व्यंजनों में आम सामग्री दी गई है; एलर्जी का ध्यान रखें और सुरक्षित तरीक़े से खाना बनाएँ।',
        'साइट पर कुछ भी चिकित्सा, क़ानूनी या आर्थिक सलाह नहीं है।',
      ]},
      { h: 'आपका खाता', p: [
        'सही जानकारी दें, अपना पासवर्ड निजी रखें और खाता ख़ुद इस्तेमाल करें। जिस खाते से दूसरों को नुक़सान पहुँचाया जाए, ग़लत जानकारी डाली जाए या साइट का दुरुपयोग हो, उसे हम रोक या बंद कर सकते हैं।',
      ]},
      { h: 'आप जो पोस्ट करते हैं', p: [
        'आप जो लिखते और अपलोड करते हैं, वह आपका है। जब तक वह साइट पर है, आप हमें उसे दिव्यदर्शनम् पर दिखाने और साइट बेहतर बनाने में इस्तेमाल करने की अनुमति देते हैं।',
        'वही पोस्ट करें जो आपकी जानकारी में सच हो और जिसे साझा करने का आपको हक़ हो। नफ़रत भरी, अपमानजनक, अश्लील या ग़ैरक़ानूनी चीज़ें, दूसरों की निजी जानकारी, या ऐसी फ़ोटो और पाठ पोस्ट न करें जिनके इस्तेमाल का आपको अधिकार नहीं है। हम पोस्ट की जाँच कर सकते हैं, लंबाई के लिए संपादित कर सकते हैं या हटा सकते हैं; परिवार की जानकारी जाँच के बाद ही दिखती है।',
      ]},
      { h: 'यात्राएँ, पैकेज और दूसरी वेबसाइटें', p: [
        'साइट पर यात्रा पैकेज, यात्रा अनुरोध और समूह यात्राएँ पूछताछ हैं। आप जो भी यात्रा बुक करते हैं, वह सीधे संचालक के साथ उसकी शर्तों और भुगतान नियमों पर तय होती है। हम मंदिरों की वेबसाइटों और IRCTC जैसी दूसरी साइटों के लिंक देते हैं, पर उनकी सामग्री या सेवाओं के लिए ज़िम्मेदार नहीं हैं।',
        'यात्रा और किराने की साइटों (जैसे फ़्लाइट, ट्रेन, बस, होटल, Blinkit या BigBasket) के कुछ लिंक साझेदार लिंक हैं। किसी लिंक पर क्लिक करके आप बुकिंग या खरीदारी करें, तो साझेदार हमें थोड़ा कमीशन दे सकता है। आपकी कीमत वही रहती है, और बुकिंग, भुगतान, डिलीवरी, रद्द करना और रिफ़ंड आपके और उस साइट के बीच हैं। कौन-से लिंक तीर्थयात्रियों के काम आते हैं, यह जानने के लिए हम इन लिंक पर क्लिक गिनते हैं; आपकी निजी जानकारी साझेदार को नहीं देते।',
      ]},
      { h: 'कर्म अंक', p: [
        'कर्म अंक साइट पर अच्छी आदतों के लिए मिलते हैं। इनका कोई नक़द मूल्य नहीं है, इन्हें बेचा या किसी और को दिया नहीं जा सकता, और दुरुपयोग से कमाए गए अंक बदले जा सकते हैं। अंक कमाने या इस्तेमाल करने के नियम हम बदल सकते हैं, और बदलाव साइट पर बताएँगे।',
      ]},
      { h: 'योगदान', p: [
        'योगदान वाला फ़ॉर्म केवल परियोजना में मदद की आपकी रुचि दर्ज करता है। इसके ज़रिए हम कोई भुगतान नहीं लेते।',
      ]},
      { h: 'हमारी सामग्री', p: [
        'दिव्यदर्शनम् का डिज़ाइन, पाठ और जुटाई गई जानकारी डायनेमर्स कंसल्टिंग प्रा. लि. की है। फ़ोटो उनके मालिकों के नाम के साथ और उनके लाइसेंस के तहत इस्तेमाल होती हैं। आप हमारे पेजों के लिंक साझा कर सकते हैं; कृपया सामग्री बड़ी मात्रा में कॉपी न करें।',
      ]},
      { h: 'ज़िम्मेदारी की सीमा', p: [
        'हम साइट को सही और उपलब्ध रखने की कोशिश करते हैं, पर इसे "जैसी है" के आधार पर देते हैं। क़ानून जितनी छूट देता है, उस हद तक हम साइट की जानकारी पर भरोसा करने, किसी तीसरे पक्ष के साथ तय यात्रा, या साइट के उपलब्ध न होने से हुए नुक़सान के लिए ज़िम्मेदार नहीं हैं।',
      ]},
      { h: 'बदलाव और क़ानून', p: [
        'हम इन शर्तों को बदल सकते हैं और नया रूप तारीख़ के साथ यहीं लिखेंगे। ये शर्तें भारत के क़ानूनों के अधीन हैं, और पुणे, महाराष्ट्र की अदालतों को अधिकार-क्षेत्र प्राप्त है।',
        'सवाल: chirag@dynaimers.com।',
      ]},
    ],
  },
}
