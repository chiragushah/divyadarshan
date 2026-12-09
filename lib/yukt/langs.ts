// Languages Yukt can talk in. Chat answers, microphone and voice all follow this choice.
export type YuktLang = 'en' | 'hi' | 'gu' | 'mr'
export const YUKT_LANGS: { id: YuktLang; label: string; english: string; speech: string }[] = [
  { id: 'en', label: 'English', english: 'English', speech: 'en-IN' },
  { id: 'hi', label: 'हिन्दी', english: 'Hindi', speech: 'hi-IN' },
  { id: 'gu', label: 'ગુજરાતી', english: 'Gujarati', speech: 'gu-IN' },
  { id: 'mr', label: 'मराठी', english: 'Marathi', speech: 'mr-IN' },
]
export const isYuktLang = (v: any): v is YuktLang => YUKT_LANGS.some(l => l.id === v)
export const GREETING_GU = 'નમસ્તે! હું યુક્ત છું. કોઈ પણ મંદિર, તહેવાર, આજનું પંચાંગ, પ્રસાદની રીત કે તમારા કર્મ પોઈન્ટ વિશે પૂછો. લખીને પૂછો, અથવા માઇક દબાવીને બોલો.'
export const GREETING_MR = 'नमस्कार! मी युक्त आहे. कोणतेही मंदिर, सण, आजचे पंचांग, प्रसादाची कृती किंवा तुमचे कर्म गुण याबद्दल विचारा. लिहून विचारा, किंवा माइक दाबून बोला.'
