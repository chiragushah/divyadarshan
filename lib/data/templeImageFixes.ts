// Wikimedia Commons photos for temples whose saved image was missing or a dead link (audited 30 Nov 2026).
// Each entry: Commons file name, photographer, licence. Used when the database has no working image.
export interface ImageFix { file: string; credit: string; licence: string }
export const TEMPLE_IMAGE_FIXES: Record<string, ImageFix> = {
  "ajanta-caves": { file: "Ajanta_(63).jpg", credit: "Soman", licence: "CC BY 2.5" },
  "alarnath-temple-brahmagiri": { file: "A_glimpse_into_the_past,_Alarnatha_temple,_Puri.jpg", credit: "SamhitaB", licence: "CC BY-SA 4.0" },
  "ambarnath-ambreshwar-shiva-temple": { file: "Shiv_Mandir,_Ambarnath_in_January_2024_(11).jpg", credit: "Suyash Dwivedi", licence: "CC BY-SA 4.0" },
  "ashapura-mata-temple-mata-no-madh": { file: "Ashapura_Mata_Tempe,_Matano_Madh,_Kachchh.jpg", credit: "Raman Patel", licence: "CC BY 3.0" },
  "aundha-nagnath-temple": { file: "Aundha_Nagnath_Shiva_Temple_Jyotirlinga_Maharashtra_India.jpg", credit: "vijay chennupati", licence: "CC BY 2.0" },
  "babulnath-temple-mumbai": { file: "Babulnath_Temple_Mumbai.jpg", credit: "Pradeep717", licence: "CC BY-SA 4.0" },
  "baroli-temples": { file: "Baroli_temple.jpg", credit: "Nvvchar", licence: "CC BY-SA 3.0" },
  "bhadreshwar-jain-temple": { file: "Kutch_Bhadreshwar_Jain_Temple.jpg", credit: "Nizil Shah", licence: "CC BY-SA 4.0" },
  "bhavnath-mahadev-temple-junagadh": { file: "Bhavnath_Mahadev.jpg", credit: "Nileshbandhiya", licence: "CC BY-SA 3.0" },
  "bhuleshwar-temple-yawat": { file: "Three_individual_Shikhar_at_Bhuleshwar_temple.jpg", credit: "Kiranpawar3210", licence: "CC BY-SA 4.0" },
  "birla-mandir-jaipur": { file: "Birla_Mandir_Jaipur_(2022-07).jpg", credit: "Chainwit.", licence: "CC BY-SA 4.0" },
  "chintamani-theur-ashtavinayak": { file: "Astavinayak_Ganpati_Theur_Pune.jpg", credit: "Reenasharma ww", licence: "CC BY-SA 4.0" },
  "dulya-maruti-pune": { file: "Dulya_Maruti_Temple,_Pune.jpg", credit: "DesiBoy101", licence: "CC BY-SA 4.0" },
  "dwarkadhish-temple-kankroli": { file: "Dwarkadhish_Kankroli.jpg", credit: "History quester", licence: "CC BY-SA 4.0" },
  "ellora-jain-cave-32-indra-sabha": { file: "Cave_no_32_alias_The_Indra_Sabha,_Ellora_Caves,_Maharashtra,_India_02.jpg", credit: "Amitabha Gupta", licence: "CC BY 4.0" },
  "ellora-jain-caves": { file: "Ellora_Caves_33(R)_and_34(L).jpg", credit: "Anupamg", licence: "CC BY-SA 4.0" },
  "ganpatipule-temple": { file: "Shree_Ganpatipule_Mandir_(52533543261).jpg", credit: "Dinesh Valke", licence: "CC BY-SA 2.0" },
  "gondeshwar-temple-sinnar": { file: "Gondeshwar_temple.jpg", credit: "Pathfinder123", licence: "CC BY-SA 3.0" },
  "gop-sun-temple-gujarat": { file: "Gop_Gupta-Tempel_1999.JPG", credit: "Arnold Betten", licence: "Public domain" },
  "gopnath-mahadev-temple": { file: "Gopnath_Mandir_Bhavnagar.jpg", credit: "Pratap Tur", licence: "CC BY-SA 3.0" },
  "govind-dev-ji-temple-jaipur": { file: "Govind_Dev_Ji_Temple,_Jaipur,_20191218_1059_9092.jpg", credit: "Jakub Hałun", licence: "CC BY-SA 4.0" },
  "harihareshwar-temple": { file: "Harihareshwar_Temple.jpg", credit: "Rohanpawar1812", licence: "CC BY-SA 4.0" },
  "jagannath-temple-ahmedabad": { file: "Jagannath_Temple_Ahmedabad.jpg", credit: "बृहस्पति", licence: "CC BY-SA 3.0" },
  "jagdish-temple-udaipur": { file: "Jagdish_Temple_Udaipur.jpg", credit: "Ingo Mehling", licence: "CC BY-SA 3.0" },
  "jyotiba-temple-wadi-ratnagiri": { file: "Jyotiba1.jpg", credit: "Nilesh2 str", licence: "CC BY-SA 3.0" },
  "kalaram-mandir-nashik": { file: "Kalaram_Temple_Nashik_Corner_View.jpg", credit: "Pradeep717", licence: "CC BY-SA 4.0" },
  "kalugumalai-jain-rock-cut-temples": { file: "Kazhugumalai_Jain_beds_(8).jpg", credit: "Ssriram mt", licence: "CC BY-SA 4.0" },
  "kartik-swami-temple-uttarakhand": { file: "Kartik_swami_temple_Rudraprayag.jpg", credit: "PVIVEK NEGI", licence: "CC BY-SA 4.0" },
  "khatu-shyamji-temple": { file: "Khatu_Shyam_Ji_-_panoramio.jpg", credit: "Indrapal Jangid", licence: "CC BY-SA 3.0" },
  "khunya-murlidhar-pune": { file: "Exterior_of_Khunya_Murlidhar_Mandir,_Pune.jpg", credit: "DesiBoy101", licence: "CC BY-SA 4.0" },
  "kopeshwar-temple-khidrapur": { file: "KhidrapurTemple.JPG", credit: "Shailesh.patil", licence: "CC BY-SA 3.0" },
  "koteshwar-mahadev-temple": { file: "Koteshwar_temple_2014-01-27_13-26.jpg", credit: "Nizil Shah", licence: "CC BY-SA 3.0" },
  "mahudi-jain-temple": { file: "Mahudi_Temple.jpg", credit: "Maitrikvora21", licence: "CC BY-SA 3.0" },
  "mumbadevi-temple-mumbai": { file: "Mumbadevi_temple.jpg", credit: "Magiceye", licence: "CC BY-SA 2.0" },
  "narayan-sarovar-temple": { file: "Narayan_Sarovar,_awesome_temple.JPG", credit: "Amit.tannk", licence: "CC BY-SA 3.0" },
  "omkareshwar-mandir-pune": { file: "Omkareshwar_Mandir_Pune.jpg", credit: "Phadke09", licence: "CC BY-SA 4.0" },
  "parli-vaijnath-temple": { file: "Parli_Vaijnath_Temple_in_AP_W_IMG_7914.jpg", credit: "J.M.Garg", licence: "CC BY 3.0" },
  "parvati-hill-pune": { file: "Parvati.JPG", credit: "Siddhesh Nampurkar", licence: "CC BY-SA 3.0" },
  "pataleshwar-cave-temple-pune": { file: "Pataleshwar_cave_temple.JPG", credit: "Mukul Hinge", licence: "Public domain" },
  "rani-sati-temple-jhunjhunu": { file: "(_Side_view_of_Rani_Sati_temple_Jhunjhunu_).jpg", credit: "Ankit Sihag", licence: "CC BY-SA 4.0" },
  "ranthambore-ganesh-temple": { file: "Ganesh_Temple_at_Ranthambore_Fort.jpg", credit: "Jpmeena", licence: "CC BY-SA 3.0" },
  "rishabhdeo-temple-dhulev": { file: "Rishabhdeo_Jain_temple_(9710280717).jpg", credit: "Arian Zwegers", licence: "CC BY 2.0" },
  "rudra-mahalaya-siddhpur": { file: "Rudra_Mahalaya_Temple_in_Siddhpur_06.jpg", credit: "Nizil Shah", licence: "CC BY-SA 4.0" },
  "sas-bahu-temples-nagda": { file: "N-RJ-147SasBahuTemplesUdaipur-SolReyes20100922_511.JPG", credit: "SolReyes", licence: "CC BY-SA 3.0" },
  "chaturshringi-temple-pune": { file: "Chaturshringi-TempleGates.jpg", credit: "Umesh Kale", licence: "CC BY-SA 3.0" },
  "red-jogeshwari-temple-pune": { file: "Tambdi_Jogeshwari_Temple.jpg", credit: "Rohan Pawar", licence: "CC BY-SA 4.0" },
  "sarasbaug-ganpati-pune": { file: "Shree_Siddhivinayak_Mandir,_Sarasbaug.jpg", credit: "Gauravyawalkar.2012", licence: "CC BY-SA 3.0" },
  "dagdusheth-halwai-ganpati": { file: "Dagdusheth_Ganpati_Temple_Decorated_during_Ganesh_Chaturti_September_2012_(1).JPG", credit: "Universalashic", licence: "CC BY-SA 3.0" },
  "gajanan-maharaj-temple-shegaon": { file: "Gajanan_Maharaj_Temple_(84134).jpg", credit: "Real96kmaratha", licence: "CC BY-SA 4.0" },
  "shri-mata-mansa-devi-temple-panchkula": { file: "Mansa_Devi_temple_main_shrine.jpg", credit: "Barthateslisa", licence: "CC BY-SA 4.0" },
  "siddhivinayak-siddhatek-ashtavinayak": { file: "Siddhi_Vinayak_at_Siddhatek.jpg", credit: "Borayin Maitreya Larios", licence: "CC BY 2.0" },
  "sittannavasal-cave-temple": { file: "N-TN-C166_Rock_cut_Jain_Temple_Sittannavasal_Pudukkottai.jpg", credit: "R.K.Lakshmi", licence: "CC BY-SA 4.0" },
  "trinetreshwar-temple-tarnetar": { file: "Trinetreshwar_Temple.jpg", credit: "Snehrashmi", licence: "CC BY-SA 4.0" },
  "tulshibaug-ram-mandir-pune": { file: "Tulshibaug_Ram_Mandir,_Pune.jpg", credit: "DesiBoy101", licence: "CC BY-SA 4.0" },
  "vigneshwar-ozar-ashtavinayak": { file: "Ozhar_-_Shri_Vighnahar.jpg", credit: "Borayin Maitreya Larios", licence: "CC BY 2.0" },
  "yogeshwari-devi-temple-ambajogai": { file: "Ambajogai_Yogeshwari_Temple.jpg", credit: "Mahajandeepakv", licence: "CC BY-SA 3.0" },
  "achaleshwar-mahadev-temple": { file: "Nandi_the_bull,_Achalgarh_Temple_IV.jpg", credit: "Raveesh Vyas", licence: "CC BY-SA 2.0" },
  "belbag-temple-pune": { file: "Belbaug_Temple,_Pune.jpg", credit: "DesiBoy101", licence: "CC BY-SA 4.0" },
  "hayagriva-madhaba-temple-hajo": { file: "Hayagriva_Madhava_Temple,_Hajo.jpg", credit: "PrabalJeetBhagawati", licence: "CC BY-SA 4.0" },
  "iskcon-juhu-mumbai": { file: "Iskcon_temple,_Juhu,_Mumbai.JPG", credit: "Rohini", licence: "CC BY-SA 3.0" },
  "kaila-devi-temple-karauli": { file: "Kailadevi_Temple.jpg", credit: "Divyendu sharma", licence: "CC BY-SA 4.0" },
  "kalo-dungar-dattatreya-temple": { file: "400_year_old_Dattatreya_Temple_on_Kalo_Dungar..JPG", credit: "Rudolph.A.furtado", licence: "CC0" },
  "kappe-chennigaraya-temple-mysuru": { file: "Kappe_Chennigaraya_Temple,_Belur.JPG", credit: "PP Yoonus", licence: "CC BY-SA 3.0" },
  "kayavarohan-temple": { file: "Lakulish_Shiv_Temple_-_Kayavarohan_-_Gujarat_-_DSC001.jpg", credit: "Snehrashmi", licence: "CC BY-SA 4.0" },
  "muktidham-temple-nashik": { file: "Muktidham_Temple,_Nashik,_Maharastra.jpg", credit: "K.Venkataramana", licence: "CC0" },
  "ramtek-gad-mandir": { file: "Ram_temple_Ramtek_Nagpur.jpeg", credit: "Bk kartik21", licence: "Public domain" },
  "jivdani-temple-virar": { file: "Jivadani_Mata_Mandir.jpg", credit: "Sntshkumar750", licence: "CC BY 4.0" },
  "mahalakshmi-temple-mumbai": { file: "Mahalaxmi-temple-1.jpg", credit: "Nichalp", licence: "CC BY 2.5" },
  "prabhadevi-temple-mumbai": { file: "Prabhadevi_Temple_in_Prabhadevi..JPG", credit: "Rudolph.A.furtado", licence: "CC0" },
  "vajreshwari-devi-temple": { file: "Vajreshwari_Mandir.jpg", credit: "Redtigerxyz", licence: "CC BY 3.0" },
  "siruvapuri-balamurugan-temple": { file: "Siruvapuri_Sri_Murugan_Temple.jpg", credit: "Selvakumar mallar", licence: "CC0" },
  "tijara-fort-jain-temple": { file: "Tijara_Jain_Temple_-_Main(2).jpg", credit: "Pratyk321", licence: "CC BY-SA 4.0" },
  "walkeshwar-banganga-mumbai": { file: "Banganga_tank_at_Walkeshwar.jpg", credit: "邰秉宥", licence: "CC BY-SA 2.0" },
  "bhadrakali-temple-ahmedabad": { file: "Bhadra_Kali_Mandir.jpg", credit: "Parth Bhatt", licence: "CC0" },
  "charbhuja-temple-garhbor": { file: "Charbhuja_Ji_Temple_in_Rajasthan_in_Rajsamand.jpg", credit: "Kavya", licence: "CC BY-SA 4.0" },
  "malanada-duryodhana-temple": { file: "Poruvazhi_Peruviruthi_Malanada.jpg", credit: "Akhilan", licence: "CC BY-SA 3.0" },
  "narasimha-swamy-temple-mattapally": { file: "Mattapalli_tower.jpg", credit: "Ashwin9696", licence: "CC BY-SA 3.0" },
  "narsobawadi-datta-mandir": { file: "Extension_at_Shri_Datta_Paduka_Mandir_at_Narsoba_Wadi_-_panoramio.jpg", credit: "Deepak Patil", licence: "CC BY-SA 3.0" },
  "navadwip-dhama-temples": { file: "Exterior_view_of_Nabadwip_Mahanirban_Math.jpg", credit: "বাক্যবাগীশ", licence: "CC BY-SA 4.0" },
  "sanwaliya-seth-temple": { file: "SANWARIYA_SETH_JI_TEMPLE_CHITTORGARH.jpg", credit: "Sohansohan1987", licence: "CC BY-SA 4.0" },
  "shrinathji-temple-nathdwara": { file: "Krishna_in_the_form_of_Srinathji,_Nathdwara,_Rajasthan,_c._1800_CE._Paper,_23×33cm,_National_Museum,_Delhi.jpg", credit: "SpeakingArch (painting c. 1800, National Museum, Delhi)", licence: "CC BY-SA 4.0" },
  "ramdeora-temple-rajasthan": { file: "Baba_Ramdevji_ka_samadhi.JPG", credit: "Rsmn", licence: "CC BY-SA 4.0" },
  "drupada-nagar-temples": { file: "Kampilys_Agastya_Temple.jpg", credit: "Giridharmamidi", licence: "CC BY-SA 3.0" },
}

// Photos supplied by the DivyaDarshanam team (30 Nov 2026), stored in public/temples/.
export const LOCAL_TEMPLE_PHOTOS: Record<string, string> = {
  'adhar-devi-temple-mount-abu': 'Photo: DivyaDarshanam',
  'kapaleshwar-temple-nashik': 'Photo: DivyaDarshanam',
  'karneshwar-dham': 'Photo: DivyaDarshanam',
  'morya-gosavi-mangalmurti-chinchwad': 'Photo: DivyaDarshanam',
  'shitaladevi-temple-mahim-mumbai': 'Photo: DivyaDarshanam',
  'sri-mulavasam': 'Historic painting of Lokeshvara, shown for illustration',
}

const enc = (f: string) => encodeURIComponent(f).replace(/%2F/g, '/')
export const fixImageUrl = (f: ImageFix) => `https://commons.wikimedia.org/wiki/Special:FilePath/${enc(f.file)}?width=1280`
export const fixCreditUrl = (f: ImageFix) => `https://commons.wikimedia.org/wiki/File:${enc(f.file)}`

/** Fill in a temple's image when it has none, or only a Wikimedia link (the audited ones were dead). Stored own-storage images always win. */
export function applyImageFix<T extends Record<string, any>>(t: T): T {
  if (!t || typeof t.slug !== 'string') return t
  const f = TEMPLE_IMAGE_FIXES[t.slug]
  const ill = t.slug in LOCAL_TEMPLE_PHOTOS
  if (!f && !ill) return t
  const cur = String(t.blob_image_url || t.image_url || '')
  // A stored own-storage image wins, and so does a Wikimedia photo an admin picked after the audit (marked #ok).
  if (cur && (!/wikimedia|wikipedia/.test(cur) || cur.endsWith('#ok'))) return t
  if (!f) {
    ;(t as any).image_url = `/temples/${t.slug}.jpg`
    ;(t as any).image_credit = LOCAL_TEMPLE_PHOTOS[t.slug]
    ;(t as any).image_credit_url = '/about'
    return t
  }
  ;(t as any).image_url = fixImageUrl(f)
  ;(t as any).image_credit = `Photo: ${f.credit} / Wikimedia Commons (${f.licence})`
  ;(t as any).image_credit_url = fixCreditUrl(f)
  return t
}
