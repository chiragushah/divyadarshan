import type { PrasadRecipe } from '../types'

const recipe: PrasadRecipe = {
  id: 'kosambari',
  name: 'Kosambari & Vadapappu',
  alsoCalled: 'Kosumalli · Soaked-moong salad · ಕೋಸಂಬರಿ · వడపప్పు',
  category: 'Savoury',
  summary: 'A salad of raw soaked moong dal that is served with panakam on Rama Navami.',
  meaning:
    'Kosambari (Karnataka) and vadapappu (Andhra) are the same idea. Split moong dal is soaked and eaten raw as a cooling salad that is rich in protein. It is offered with panakam at Rama Navami and Narasimha Jayanti. Both festivals come in the hottest weeks of the year, and the tradition is clearly a practical one. There is a drink of jaggery and ginger, a salad of soaked dal, and sometimes spiced buttermilk. Together they cool the body after the long morning fast and the midday heat. The two states make it differently. Karnataka turns it into a fresh, lemony salad with cucumber, carrot and coconut and a quick tempering (tadka). Andhra keeps it very plain. It has soaked dal, ginger, green chilli and salt, and nothing that needs a flame. It is not cooked, so people think of it as very pure for naivedyam. It is made only on the day and never before.',
  variants: [
    {
      id: 'karnataka-kosambari',
      region: 'Karnataka',
      culture: 'Kannada households — Rama Navami, Narasimha Jayanti',
      title: 'Kosambari',
      intro:
        'Soaked moong dal with cucumber, carrot, fresh coconut and coriander. Lemon gives it taste, and it gets a tempering of mustard and green chilli.',
      story:
        'Kosambari is one of the oldest festival salads of Karnataka. It is made at Rama Navami and at Narasimha Jayanti. Some homes make it at Sri Krishna Jayanthi too. It is also served at weddings and upanayanas. There it sits in a small heap on the banana leaf next to the payasa. In Kannada households it almost always comes with two drinks. One is panaka (the jaggery-ginger drink). The other is neer mosaru or majjige (spiced buttermilk). The three together are the classic Rama Navami offering.\n\nThe dal itself is never fried. Split yellow moong dal is soaked until it is soft enough to bite. Then it is mixed raw with the other things. This is why you must wash the dal with care and drain it dry. There is no cooking step to correct the water, the salt or the raw taste. The cook depends on fresh things. These are grated cucumber and carrot, coconut scraped that morning, and a lemon squeezed at the last minute.\n\nAndhra’s vadapappu is very plain and tastes mostly of ginger. Karnataka’s kosambari is brighter and has more colour. It has a short oil tempering of mustard, green chilli and curry leaves. Families in Mysuru, Udupi and Bengaluru each have their small habits. Some add a spoon of raw mango in season. Some add a few pomegranate seeds. Some add a pinch of asafoetida to the tempering.',
      serves: '4 servings (about 2 cups)',
      prep: '10 min + 2 hrs soaking',
      cook: '2 min',
      equipment: [
        'Steel or glass bowl, 1.5 litre — these do not react with lemon juice, so the juice does not get a metal taste',
        'Fine-mesh sieve — lets the soaked dal drain fully. Wet dal makes a watery salad',
        'Box grater (medium holes) — gives shreds of cucumber and carrot that stay crisp and do not turn mushy',
        'Small tempering ladle (tadka pan) — for a 30-second oil tempering',
      ],
      ingredients: [
        {
          group: 'The salad',
          items: [
            '1/2 cup (about 100 g) split yellow moong dal (hesaru bele) — the split kind without skin. Whole green moong takes much longer to turn soft',
            '1/2 cup (60 g) grated cucumber — squeeze it lightly in your palm to remove extra water, or the salad turns soupy',
            '1/4 cup (30 g) grated carrot — gives sweetness and colour. Use the side of the grater that makes thin shreds',
            '1/4 cup (25 g) fresh grated coconut — freshly scraped coconut tastes sweeter. Frozen coconut works if you thaw it fully and drain it',
            '2 tbsp finely chopped coriander leaves — gives a fresh taste. Wash the leaves and shake them dry first',
            '1 tbsp fresh lemon juice (about half a lemon) — it must be fresh. Bottled juice tastes flat',
            '1/2 tsp salt, or to taste — add only at the end so that the dal does not give out water',
          ],
        },
        {
          group: 'The tempering (oggarane)',
          items: [
            '1 tsp coconut or sunflower oil — coastal Karnataka uses coconut oil, and it smells lovely',
            '1/2 tsp mustard seeds — they must pop. Fresh seeds pop well, but old ones stay silent',
            '1 green chilli, slit or chopped — this decides how hot the salad is. Remove the seeds for a milder salad',
            '5–6 curry leaves — tear them as you put them in so that they give out their oil',
            'A tiny pinch of asafoetida (hing), optional — helps the body digest the raw dal. Leave it out in a strict no-hing household',
          ],
        },
      ],
      mise: [
        'Wash the moong dal in three changes of water until the water runs clear. Then soak it in plenty of cool water for 2 hours. Do not soak longer, or it turns slimy.',
        'Grate the cucumber, carrot and coconut just before you put the salad together. Keep them in separate bowls so that nothing turns watery.',
        'Squeeze the lemon and chop the chilli and coriander. Keep the curry leaves and mustard next to the stove for the tempering.',
        'Wash and dry your bowl and serving ladle. For a naivedyam, keep a clean steel plate or banana leaf ready for the offering.',
      ],
      method: [
        {
          title: 'Soak the dal',
          text: 'Wash the split moong dal under running water. Rub it gently between your fingers until the water runs clear. Cover it with cool water, at least three times as much as the dal. Leave it for 2 hours at room temperature and do not touch it. In very hot weather, soak it in the fridge so that the dal does not start to ferment (turn sour).',
          why: 'Soaking does the work of cooking. It makes the dal soft and removes the raw taste. If you skip it or cut it short, the pieces stay hard and chalky.',
          cue: 'a grain pressed between thumb and finger gets crushed easily but still has a little bite. It has swollen to about one-and-a-half times its dry size.',
        },
        {
          title: 'Drain completely',
          text: 'Pour the dal into a fine sieve and let it drain for 5–10 minutes. Shake the sieve every two minutes or so. If the dal still looks shiny, spread it on a clean cotton cloth for another 2–3 minutes. Move it to a dry mixing bowl.',
          why: 'Any water left on the dal comes out when you add salt. This makes the salad watery and makes the lemon and coconut taste weak.',
          cue: 'the grains look dull and separate. They are not shiny or stuck together. The bottom of the sieve has stopped dripping.',
        },
        {
          title: 'Prepare the vegetables',
          text: 'Grate the cucumber on the medium holes. Press it very gently between your palms to take out about a tablespoon of water. Grate the carrot on the finer side. Keep both in separate bowls for now. Scrape the fresh coconut and chop the coriander fine.',
          why: 'Cucumber is more than 90 per cent water. Pressing it removes the extra water. If you leave the water in, the salad turns soupy within minutes.',
          cue: 'the grated cucumber holds together in your palm as loose, damp shreds. It is not a dripping pulp.',
        },
        {
          title: 'Combine the salad base',
          text: 'Add the cucumber, carrot, coconut and coriander to the drained dal. Toss lightly with a spoon or your fingertips for about 30 seconds. Lift from the bottom, so that everything mixes without getting crushed. Do not add salt or lemon yet.',
          why: 'Gentle tossing keeps the vegetables crisp. Hard stirring breaks them down. Salt and sour things go in last because they pull out water.',
          cue: 'the colours are spread evenly. You see yellow dal with bits of orange and green, and no lumps of coconut.',
        },
        {
          title: 'Make the tempering',
          text: 'Heat the oil in a small tadka pan on medium heat for about 30 seconds. Add the mustard seeds and wait until they pop and crackle. Then add the slit green chilli and curry leaves, and after them a pinch of hing. The curry leaves spit, so stay away from the pan for the 10–15 seconds they take to turn crisp. Switch off the heat at once.',
          why: 'The hot oil brings out the taste of mustard, chilli and curry leaf, because their taste mixes into fat. If the pan is too hot, the mustard burns and turns bitter.',
          cue: 'the mustard seeds have stopped popping. The curry leaves are crisp and shine like glass. The kitchen smells nutty and fresh.',
        },
        {
          title: 'Dress the salad',
          text: 'Pour the warm tempering, with all its oil, over the salad. Add the lemon juice and sprinkle the salt. Toss gently two or three times, only until everything is coated. Taste a spoonful and correct it. It should be lightly sour and mildly salty, with a gentle heat. At the end you should taste the sweetness of coconut and carrot.',
          why: 'Add the salt and lemon after the tempering. Then the dal takes in the taste but has little time to give out water. Too much mixing makes the salad wet.',
          cue: 'the salad shines lightly with oil. There is no pool of liquid at the bottom of the bowl.',
        },
        {
          title: 'Rest briefly and plate',
          text: 'Cover the bowl and leave the kosambari for 5 minutes so that the tastes settle. Spoon it into a small steel bowl or onto a fresh banana leaf in a neat heap. Decorate with a few coriander leaves and a little extra coconut.',
          why: 'A short rest lets the lemon soften the raw taste of the dal. A long rest, more than about an hour, lets the salt pull out water.',
          cue: 'a spoonful tastes rounded. It is not sharply sour or raw. The dal is soft but still has a pleasant crunch.',
        },
      ],
      offering:
        'It is offered with panaka and majjige at midday on Rama Navami, at the hour of Rama’s birth. On Narasimha Jayanti it is offered in the evening.',
      ritual: [
        'Make the kosambari fresh on the morning of the festival, in a clean kitchen. Do this after your bath and before you eat anything yourself. Do not taste from the serving bowl.',
        'Place a small portion in a clean steel or silver bowl (or on a banana leaf) before the picture or idol of Rama. Place the bowl of panaka and a glass of majjige beside it.',
        'Sprinkle a few drops of water around the offering as a sign of making it pure. Show a lit lamp and incense while the family sings or chants the Rama stotra or the Ramaraksha.',
        'Offer a tulsi leaf with the naivedyam. Let the offering rest before the deity for a few minutes while you say a short prayer.',
        'Give the kosambari in small portions to each family member and to visiting neighbours. At community celebrations, give it to everyone who comes, children first. People receive it in the right palm or on a leaf plate.',
      ],
      serving:
        'Serve it at room temperature in small portions of two or three tablespoons, on a leaf or in a small cup. Serve a glass of panaka and a glass of spiced buttermilk with it. At a full festive meal, a spoonful sits at the side of the banana leaf, next to the payasa and the vada.',
      storage:
        'It is best eaten within 2–3 hours of making. If you must, keep the dal, vegetables and coconut separately in the fridge for a day, without salt or lemon. Mix them just before serving. Do not freeze it. Do not carry the mixed salad on a long journey in hot weather.',
      troubleshooting: [
        {
          problem: 'The salad is watery',
          fix: 'The dal was not drained fully, or the cucumber was not pressed. Drain the dal on a cloth and squeeze the cucumber. Add salt only at the very end.',
        },
        {
          problem: 'The dal tastes raw or chalky',
          fix: 'It was soaked for too short a time, or in cold water. Soak for at least 2 hours. In cool weather use lukewarm water for the first 30 minutes.',
        },
        {
          problem: 'The dal tastes sour or smells fermented',
          fix: 'It was soaked too long in warm weather. Soak it in the fridge, and never for more than 3–4 hours.',
        },
        {
          problem: 'The tempering tastes bitter',
          fix: 'The mustard or curry leaves got burnt. Keep the heat medium and switch off as soon as the leaves turn crisp. If it has turned black, make a fresh tempering.',
        },
      ],
      variations: [
        'In the mango season, add 1–2 tablespoons of finely chopped raw mango and use less lemon. This is common in coastal Karnataka around Ugadi and Rama Navami.',
        'For a Jain or no-hing household, leave out the asafoetida. In some traditions Jain households also do not eat carrot. They may use only cucumber, coconut and soaked dal.',
        'Vegan and good for fasting: the recipe is naturally vegan. For a strict ekadashi vrat, leave out the dal and mustard. Use only cucumber, coconut and lemon with rock salt.',
        'Add a spoonful of pomegranate seeds or finely chopped green mango for crunch and a sour taste. These are family touches and not rules.',
        'Some families use soaked chana dal in place of half the moong dal for a firmer bite. Soak the chana dal for 4 hours.',
      ],
      tips: [
        'Salt last. Even one minute of salt on the dal pulls water out. Add it as you toss and serve.',
        'Use the split yellow moong dal without skin (moong dal dhuli). The green kind with skin stays hard when raw.',
        'Make small amounts. Kosambari is a fresh salad and cannot be made ahead. Its crunch is what makes it special.',
        'Serve it with panaka. The sweet-sour drink and the savoury salad balance each other.',
      ],
      differs: 'Bright and full of colour. It has cucumber, carrot, coconut, lemon and a mustard–chilli tempering.',
    },
    {
      id: 'andhra-vadapappu',
      region: 'Andhra Pradesh & Telangana',
      culture: 'Telugu households — Sri Rama Navami',
      title: 'Vadapappu',
      intro:
        'Plain soaked moong dal with ginger, green chilli and salt, and sometimes a little coconut. It is very simple and bare.',
      story:
        'Vadapappu means “vada dal”. It is the simple offering of Telugu Rama Navami. It is only split moong dal, soaked in water until soft. Then green chilli, a little fresh ginger and salt are added. In Bhadrachalam, the Sita Rama Kalyanam is celebrated at noon on Rama Navami. Vadapappu and panakam are given to the thousands who come to the ceremony. The same pair is made in nearly every Telugu home and temple that day.\n\nThe name comes from the dal, which is also used to make vadas. The dish is almost always served with panakam, the jaggery-and-ginger drink. Together they are called the Rama Navami prasadam. The dal gives plain, cooling protein. The panakam gives sweetness, heat and ginger. Each is incomplete without the other.\n\nKarnataka’s kosambari is different. Vadapappu has no cucumber, no carrot, and no oil tempering. It is made without a flame, so it can be made for a crowd. It is meant to taste of dal, ginger and chilli. Some households add a spoon of grated coconut or a squeeze of lemon. But the strict version is only dal, green chilli, ginger and salt.',
      serves: '4 servings (about 1.5 cups)',
      prep: '5 min + 2 hrs soaking',
      cook: 'None',
      equipment: [
        'Steel or copper-lined vessel, 1 litre — for soaking. Do not use aluminium, because it reacts with the damp dal',
        'Fine sieve or colander — drains the dal. Wet dal spoils the feel of the dish',
        'Small mortar and pestle (or knife and board) — to crush ginger and chilli so that their taste spreads through the dal',
        'Clean spoon of steel or wood — a metal spoon does no harm here. But a clean spoon kept only for this keeps the offering pure',
      ],
      ingredients: [
        {
          group: 'The vadapappu',
          items: [
            '1/2 cup (about 100 g) split yellow moong dal (pesara pappu) — the split kind without skin. Wash it well before soaking',
            '1 tsp finely grated or minced fresh ginger — gives warmth and helps digestion. Peel it first and chop it very fine so that there are no chewy bits',
            '1 green chilli, finely minced — use more or less to your taste. Remove the seeds for a mild offering that suits children',
            '2 tbsp fresh grated coconut, optional — gives a mild sweetness. Leave it out for the strictest version',
            '1/2 tsp salt, or to taste — add last, just before serving',
            '1 tsp fresh lemon juice, optional — makes the taste brighter and balances the sweet panakam that is served with it',
          ],
        },
        {
          group: 'To finish',
          items: [
            'A few fresh coriander leaves, optional — only to decorate. Some households leave them out of the offering',
            'A tulsi leaf — placed on top of the naivedyam as a sign of offering to Rama',
          ],
        },
      ],
      mise: [
        'Wash the dal in 3–4 changes of water. Soak it in clean water for about 2 hours and no longer.',
        'Wash and dry your hands, the bowl and the spoon well. Vadapappu is eaten raw, so everything must be clean.',
        'Peel the ginger. Chop the ginger and green chilli very fine on a clean board just before mixing.',
        'Keep the panakam ready beside it. The two are offered and served together.',
      ],
      method: [
        {
          title: 'Wash the dal thoroughly',
          text: 'Put the dal in a bowl and cover it with cool water. Rub it gently with your fingertips. Pour off the cloudy water. Do this 3–4 times until the water runs clear. Take care to remove any husk or stone.',
          why: 'This dal is eaten raw, so any dust or husk stays in the final dish. Careful washing is the only cleaning step.',
          cue: 'the last rinse water is nearly clear and no husk floats in it.',
        },
        {
          title: 'Soak for about two hours',
          text: 'Cover the washed dal with fresh, cool water, about three times as much as the dal. Leave it at room temperature for about 2 hours and do not touch it. In hot weather, soak it in the fridge or in a cool part of the kitchen.',
          why: 'Soaking makes the grain swell and turn soft, so you can eat it without cooking. Too little soaking leaves it hard. Too much makes it slimy or sour.',
          cue: 'a grain breaks easily between thumb and fingernail. It has no hard white centre.',
        },
        {
          title: 'Drain very well',
          text: 'Pour the dal into a fine sieve or colander and let it drain for at least 10 minutes. Shake it now and then. For the best result, spread the dal on a clean cotton cloth for 3–4 minutes. The cloth takes up the last of the water.',
          why: 'Salt pulls water out of the dal. If the dal is already wet, the vadapappu turns watery and loses its taste.',
          cue: 'the grains are separate and dull. Nothing drips when you tilt the sieve.',
        },
        {
          title: 'Crush the ginger and chilli',
          text: 'Peel the ginger first to remove its bitter skin. On a clean board, chop the ginger and green chilli very fine. Then crush them lightly with the back of a spoon or in a mortar to bring out the juices.',
          why: 'Crushing brings out the natural oils of the ginger and chilli. Then the taste spreads through the dal, and you do not get bites of raw ginger.',
          cue: 'the paste looks moist. It smells sharply of ginger and chilli.',
        },
        {
          title: 'Mix the dal with the seasoning',
          text: 'Put the drained dal in a clean bowl. Add the crushed ginger and chilli. Add the coconut too, if you are using it. Mix with a spoon for about 20 seconds, lifting gently from the bottom, so that every grain is lightly coated. Do not add salt yet.',
          why: 'Gentle mixing keeps the soft grains whole. Salt goes in after tasting, so that the dal does not turn watery while it waits.',
          cue: 'the grains have bits of green and pale ginger on them. They smell gently nice and there are no lumps.',
        },
        {
          title: 'Salt and lemon at the last minute',
          text: 'Just before offering, sprinkle the salt. Add the lemon juice too, if you are using it. Toss lightly just two or three times and taste. It should be lightly salty, with a little heat from the chilli. It should have a fresh, clean taste of dal and ginger.',
          why: 'Adding salt at the last moment keeps the dal firm and juicy to bite. It also stops water from coming out.',
          cue: 'a spoonful has enough salt but is not wet. It stays in a loose heap and no water collects around it.',
        },
        {
          title: 'Plate for naivedyam',
          text: 'Spoon the vadapappu into a clean steel bowl or onto a fresh leaf, and make a small heap. Place a single tulsi leaf on top. Keep it covered with a clean cloth until the time of offering.',
          why: 'The cover keeps dust and flies away from the offering. It also stops the top from drying.',
          cue: 'the heap is neat and moist. The tulsi leaf sits on top and stays fresh.',
        },
      ],
      offering:
        'It is offered with panakam at noon on Rama Navami, as at the Sita Rama Kalyanam in Bhadrachalam. Then it is shared among everyone present.',
      ritual: [
        'On the morning of Rama Navami, take a bath and light the lamp at the home altar. Make the vadapappu and panakam fresh before you break your fast.',
        'Put the vadapappu in a clean bowl on a banana leaf or plate. Place it in front of the picture or idol of Sri Rama, with the bowl of panakam beside it.',
        'Noon is the time of Rama’s birth. At noon, show the lamp and incense and ring the bell. Say the Rama stotra or sing a bhajan. Many families read a few verses of the Ramayana or listen to the kalyanam.',
        'Offer a tulsi leaf and sprinkle a small spoon of water around the plate. Keep the naivedyam before the deity for a few minutes of silent prayer.',
        'Give out the vadapappu in the right palm or in leaf cups, with a small cup of panakam. Give it first to children and elders, then to neighbours and visitors.',
      ],
      serving:
        'Serve a small heap of two or three tablespoons in the palm or in a leaf cup. Always serve a cup of chilled panakam with it. At temples it is handed out in a leaf cup to long lines of devotees. Eat it the same day it is made.',
      storage:
        'Vadapappu is best made and eaten within 2–3 hours. Do not store it. If you need to get ready early, keep the soaked and drained dal in a covered container in the fridge for up to 4 hours. Mix in the ginger, chilli and salt just before serving.',
      troubleshooting: [
        {
          problem: 'The dal is watery in the bowl',
          fix: 'It was not drained well, or the salt was added too early. Drain it on a cloth and add salt only at the last minute.',
        },
        {
          problem: 'The dal has a raw, beany taste',
          fix: 'The soaking was too short, or the dal is old. Soak for the full 2 hours and buy fresh dal. A little ginger and lemon also help.',
        },
        {
          problem: 'It smells slightly sour',
          fix: 'The dal fermented while soaking in a warm kitchen. Soak it in the fridge and for a shorter time. Throw it away if it smells strongly sour.',
        },
        {
          problem: 'Bites of raw ginger are too sharp',
          fix: 'Chop the ginger finer or grate it, and use a little less. The ginger taste should stay in the background and not take over.',
        },
      ],
      variations: [
        'Many households add 2 tablespoons of grated fresh coconut and a few drops of lemon juice. This is common in coastal Andhra.',
        'Some add a pinch of crushed black pepper or a little cumin. These are family habits and not rules.',
        'For vrat or no-chilli households, leave out the green chilli. Use a little crushed pepper for warmth.',
        'For a Jain-friendly version, leave out the ginger (a root vegetable). Use a pinch of hing and a little pepper.',
        'It is vegan by nature. Telangana families may serve it with a spoonful of fresh buttermilk on the side.',
      ],
      tips: [
        'Keep it simple. Vadapappu is loved because it is plain. Do not be tempted to add more spices.',
        'Use clean, dry vessels and clean hands. The dal is not cooked, so cleanliness matters most.',
        'Serve it with panakam and never alone. The sweet drink balances the chilli and ginger.',
        'Make only as much as you will serve, because it does not keep.',
      ],
      differs: 'Very plain. It has only soaked dal, ginger, chilli and salt, with no oil tempering and no vegetables.',
    },
  ],
}

export default recipe
