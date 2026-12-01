import type { PrasadRecipe } from '../types'

const recipe: PrasadRecipe = {
  id: 'sweet-pongal',
  name: 'Sweet Pongal',
  alsoCalled: 'Sakkarai Pongal · Chakkera Pongali · Sihi Pongal · சர்க்கரைப் பொங்கல்',
  category: 'Rice & Grain',
  summary: 'New rice and moong dal cooked soft and sweetened with jaggery and ghee. This is the harvest prasad of the South.',
  meaning:
    'Pongal means “to boil over”. The sweet pongal of the harvest festival is meant to do just that. Milk and rice rise in the new pot and spill over the rim. The family greets this with the shout “Pongalo Pongal!”. It is a dish of the first rice and the first jaggery of the season. It is offered to Surya, the sun, before anyone eats. The three southern states cook it with the same basic things: rice, moong dal, jaggery, ghee and cardamom. But each cooks it in its own way. Tamil sakkarai pongal is the classic one. It is cooked in milk, dark with jaggery, and soft enough to eat with a spoon. Andhra chakkera pongali has more ghee and nuts. It is often cooked in a pressure cooker for large gatherings and temple offerings. Karnataka’s sihi pongal is eaten at Makara Sankranti. It is a little drier and has a lighter smell. It sits next to khara pongal on the festival plate. In each one, the sweetness comes from jaggery and not sugar. This is because the newly harvested sugarcane is what the day is about.',
  variants: [
    // ───────────────────────────── TAMIL NADU ─────────────────────────────
    {
      id: 'tamil-sakkarai',
      region: 'Tamil Nadu',
      culture: 'Tamil households — Thai Pongal, temple prasadam',
      title: 'Sakkarai Pongal',
      intro:
        'Soft rice and roasted moong dal are cooked in milk and water. They are sweetened with strained jaggery. Cashews and raisins fried in ghee, and cardamom, go in at the end. On Thai Pongal it is cooked outdoors in a new clay pot.',
      story:
        'Thai Pongal falls in mid-January. This is when the sun enters Makara (Capricorn) and the rice harvest comes home. Tamil families clean the house and draw a kolam at the doorstep. At sunrise, they set a new clay pot on a brick or firewood hearth in the courtyard. Turmeric plant and ginger leaves are tied at the neck of the pot, and sugarcane stalks stand beside it. Milk is poured in. When it foams up and spills over the rim, everyone cheers “Pongalo Pongal!”. This is a sign that the coming year will overflow with good fortune.\n\nSakkarai pongal is the sweet of the day. It is cooked from the new rice, with a measure of moong dal that is roasted until it smells nutty. It is sweetened with jaggery, never sugar. The new jaggery pressed from the fresh sugarcane is part of the celebration. Ghee, cashews, raisins and cardamom finish the dish. Many Tamil temples, including Srirangam and Palani, serve the same recipe as their daily naivedyam.\n\nA good sakkarai pongal is soft and shiny. The rice should be fully cooked and melting. The dal should be so soft that it disappears into the rice. The jaggery syrup is mixed in at the end, so that it does not make the grain hard. The pongal is first offered to Surya in the open courtyard. Only then is it eaten.',
      serves: '6–8 servings',
      prep: '15 min',
      cook: '40 min',
      equipment: [
        'New clay pot (pongal paanai), or a heavy steel vessel — the pot is part of the festival. A thick base also stops sticking while the milk rises',
        'Wood or gas hearth in the open courtyard — this is traditional, but a home stove works',
        'Long wooden ladle (karandi) — to stir the rice without breaking the grains',
        'Small pan for roasting dal and frying nuts — keeps the dal and nuts separate from the main pot',
      ],
      ingredients: [
        {
          group: 'For the pongal',
          items: [
            '1/2 cup (100 g) raw rice, preferably new-crop raw rice (pachai arisi) — new rice cooks softer and sweeter. Any short-grain raw rice will do',
            '2 tbsp (30 g) split moong dal, yellow — roasted first for a nutty taste',
            '3 cups full-fat milk and 1 cup water — milk makes it soft and creamy. The water helps the rice cook through',
            '3/4 cup (150 g) powdered or grated jaggery — dark Tamil jaggery (vellam) is best. Strain it before use',
            '1/4 cup water — to melt the jaggery',
          ],
        },
        {
          group: 'For the finish',
          items: [
            '3 tbsp ghee — a good amount makes the pongal shiny and rich',
            '10 cashews, broken, and 1 tbsp raisins — fried in ghee for crunch',
            '1/2 tsp ground cardamom — freshly ground from green pods',
            '1 tbsp dried coconut slivers (optional) — fried with the cashews for a toasted bite',
            'A pinch of edible camphor (pachai karpooram), optional — gives a temple smell. Use only the kind that is safe to eat',
          ],
        },
      ],
      mise: [
        'Wash the rice and dal together in two changes of water. Drain well and leave for 10 minutes.',
        'Dry-roast the washed dal in a small pan on low heat for 2–3 minutes. Stop when it smells nutty and just starts to colour. Cool.',
        'Melt the jaggery in 1/4 cup hot water and boil it for one minute. Then strain it through a fine sieve to remove sand. Keep it warm.',
        'Fry the cashews, raisins and coconut slivers in 1 tablespoon of ghee in a small pan until golden. Set aside.',
        'If you cook outdoors, set up the hearth and clean the courtyard. Keep the sugarcane, turmeric plant and kolam ready before you light the fire.',
      ],
      method: [
        {
          title: 'Roast the dal',
          text:
            'Put the washed and drained moong dal in a dry pan on low heat. Roast it for 2–3 minutes and stir all the time. Stop when it smells nutty and its colour gets lighter. Do not let it brown. Tip it out to cool.',
          why: 'Roasting gives the dal a sweet, toasted smell. It also helps the dal cook soft and creamy. Without roasting it turns sticky and tastes raw.',
          cue: 'The dal smells like toasted nuts. The grains look dry and pale gold.',
        },
        {
          title: 'Heat the milk and water in the pot',
          text:
            'Pour the milk and water into the pongal pot and set it on medium heat. Bring it to a boil and watch closely. When the milk rises and spills over the rim, call out “Pongalo Pongal!”. Then lower the heat.',
          why: 'The spilling over is the most important ritual moment of the day. Lowering the heat after this stops a messy overflow. It also keeps the milk from burning.',
          cue: 'White foam lifts above the rim, then sinks as the heat drops.',
        },
        {
          title: 'Add the rice and dal',
          text:
            'Add the washed rice and roasted dal to the hot milk. Stir well once to separate the grains. Cook on low heat for 25–30 minutes and stir every 3–4 minutes. The rice should be soft and the dal should melt into it. Add a splash of hot water if it thickens too soon.',
          why: 'When the rice and dal cook together on low heat, they break down evenly. They become soft and creamy.',
          cue: 'The rice is mushy when pressed. The mixture looks like a thick, loose porridge.',
        },
        {
          title: 'Mash lightly',
          text:
            'With the back of the ladle, mash the cooked rice and dal against the side of the pot 8–10 times. Do not make it a smooth purée (paste). The pongal should be soft, and you should still see a few grains.',
          why: 'A little mashing brings out the starch. This makes the pongal creamy and thick enough to carry the jaggery.',
          cue: 'The mixture holds together softly and flows slowly from the ladle.',
        },
        {
          title: 'Fold in the jaggery syrup',
          text:
            'Lower the heat as far as it will go. Pour the strained jaggery syrup in slowly while you stir. Cook for 8–10 minutes and stir all the time. Stop when the pongal thickens again and the raw smell of jaggery turns into a sweet, cooked smell.',
          why: 'Jaggery makes rice hard, so it goes in only after the rice is fully soft. Straining the syrup first removes sand.',
          cue: 'The colour turns a warm golden brown. The pongal sticks to the ladle in a shiny layer.',
        },
        {
          title: 'Add ghee, cardamom and camphor',
          text:
            'Stir in 2 tablespoons of ghee, a spoon at a time. Then add the cardamom and the pinch of edible camphor, if you are using it. Cook for 2 minutes more, so that the ghee mixes in and the pongal turns shiny.',
          why: 'Ghee gives sakkarai pongal its well-known shine and richness. Adding it at the end keeps its smell strong.',
          cue: 'A thin layer of ghee shines on the surface. The pot smells of cardamom and cooked jaggery.',
        },
        {
          title: 'Add the fried nuts',
          text:
            'Tip the fried cashews, raisins and coconut slivers into the pot, with all their ghee. Mix them in gently. Switch off the heat and cover the pot for 5 minutes.',
          why: 'Adding the nuts last keeps them crunchy. It also gives a nice smell on top.',
          cue: 'You can see golden cashews and plump raisins all through the pongal.',
        },
        {
          title: 'Check the consistency',
          text:
            'After resting, check the thickness. The pongal should be soft and just flowing, like a thick porridge. It gets thicker as it cools. If it is too thick, stir in a few spoons of hot milk. Taste for sweetness and change it only if needed.',
          why: 'Pongal becomes firm as it stands. So serve it a little looser than you want it to be in the end.',
          cue: 'It falls off the spoon in a thick, slow ribbon.',
        },
      ],
      offering:
        'It is offered first to Surya Bhagavan in the courtyard, on a banana leaf, with sugarcane, turmeric and fruits. Then it is shared with the family and neighbours, and with cattle on Mattu Pongal.',
      ritual: [
        'At sunrise, clean the courtyard, draw a kolam and set the new pot on the hearth. Tie turmeric and ginger plants round the neck of the pot. Place sugarcane stalks beside it.',
        'Light the hearth facing east, so that the sun’s first rays fall on the pot. Pour in the milk and wait for it to overflow. Then call out “Pongalo Pongal!” together.',
        'Cook the sakkarai pongal in the open and finish it with ghee and cardamom. Do not taste it first.',
        'Place a portion on a banana leaf in front of the sun, with the sugarcane, bananas, coconut and betel leaves. Offer it with folded hands and a short prayer to Surya.',
        'After the offering, share the pongal first with the elders, then with the family and neighbours. Keep a portion aside for cattle and birds on the following days.',
      ],
      serving:
        'Serve warm on a banana leaf or in a small steel bowl. Top it with extra ghee and a few cashews. It is eaten as the first food of the festival morning, with khara pongal by its side. At the full meal it is eaten with sambar and vada. A portion of 1/2 cup is plenty.',
      storage:
        'It is best on the same day. It keeps at room temperature for 6–8 hours and in the fridge for 2 days. Reheat it with a splash of hot milk and a spoon of ghee, and stir until soft.',
      troubleshooting: [
        {
          problem: 'The rice is still firm after the jaggery went in.',
          fix: 'The rice was not soft enough before you added the jaggery. Add 1/2 cup hot milk, cover and cook on low heat for 10 minutes. Then check again.',
        },
        {
          problem: 'The pongal is too sweet or not sweet enough.',
          fix: 'Too sweet: stir in a few spoons of hot milk and a little cooked rice if you have it. Not sweet enough: melt another 2 tablespoons of jaggery, strain it and mix it in.',
        },
        {
          problem: 'It tastes of raw jaggery.',
          fix: 'The syrup was not cooked into the pongal long enough. Cook another 5 minutes on low heat and stir. Stop when it has a sweet, cooked smell.',
        },
        {
          problem: 'The pongal has set hard.',
          fix: 'It thickens as it cools. Warm it with hot milk and a spoon of ghee, and stir until loose.',
        },
      ],
      variations: [
        'Some households use only water and no milk. This gives a lighter, more traditional temple version.',
        'Add a spoon of grated fresh coconut with the cashews for extra sweetness.',
        'You can use sugar in place of half the jaggery for a paler pongal. But this is less traditional.',
        'A pressure cooker version: cook the rice, dal and milk for 4 whistles and mash. Then finish with jaggery on the stove.',
        'For a vrat version, use samak rice or barnyard millet in place of rice.',
      ],
      tips: [
        'Always strain the jaggery. The sand and dirt in it spoil the pongal.',
        'Add the jaggery only after the rice is fully soft.',
        'Use plenty of ghee. Sakkarai pongal is meant to be rich.',
      ],
      differs: 'Cooked in milk and water. Loose and shiny. Has cashews, coconut and camphor.',
    },

    // ───────────────────────────── ANDHRA ─────────────────────────────
    {
      id: 'andhra-chakkera',
      region: 'Andhra Pradesh & Telangana',
      culture: 'Telugu households — Ratha Saptami, Sankranti',
      title: 'Chakkera Pongali',
      intro:
        'The Telugu sweet pongal has more ghee and nuts than the Tamil version. It is often made with a little more dal. It is always made for Sankranti and as temple prasadam, most of all for large gatherings.',
      story:
        'In Andhra Pradesh and Telangana, Sankranti is celebrated for three days: Bhogi, Sankranti and Kanuma. The sweet of the festival is chakkera pongali (“sugar pongal”), though it is almost always made with jaggery. It is cooked on the main day. It is offered to the sun and the household deity, and given to relatives and neighbours.\n\nTelugu chakkera pongali usually has more ghee than the pongal of nearby states. It has plenty of cashews and raisins, and sometimes dried coconut. It is usually cooked a little drier, so that it sits in a soft heap on the plate. Temples such as Simhachalam, Srisailam and Tirumala make the same dish in very large amounts in bronze vessels. It is handed to devotees. The plentiful ghee gives it the temple smell that everyone knows.\n\nFor large batches, many cooks use a pressure cooker to soften the rice and dal. Then they finish with the jaggery on the stove. This makes the cooking fast, and the pongali is still creamy. The dish goes with pulihora and garelu at the Sankranti meal.',
      serves: '6–8 servings',
      prep: '15 min',
      cook: '35 min',
      equipment: [
        'Pressure cooker, 3 litre — cooks the rice and dal quickly and makes them creamy',
        'Heavy-bottomed kadai or wide pot — to finish the pongali with jaggery on steady, even heat',
        'Wooden ladle — for mashing and stirring',
        'Small pan — to fry the nuts in ghee',
      ],
      ingredients: [
        {
          group: 'For the pongali',
          items: [
            '1/2 cup (100 g) raw rice — new-crop if possible. A short-grain raw rice mashes easily',
            '1/4 cup (50 g) split moong dal — a little more dal than in Tamil pongal, to make it creamy and thick',
            '3 cups water and 1 cup milk — the milk makes it soft and gives a milky sweetness',
            '1 cup (200 g) grated jaggery — Telugu pongali is clearly sweet. Use 3/4 cup for a milder version',
            '1/3 cup water — to melt the jaggery',
          ],
        },
        {
          group: 'For the finish',
          items: [
            '4 tbsp ghee — Andhra pongali is rich. This is not too much for the quantity',
            '12 cashews, broken, and 2 tbsp raisins — fried in ghee',
            '2 tbsp dried coconut slivers — toasted in ghee for a nutty crunch',
            '1/2 tsp ground cardamom — freshly ground',
            '1 pinch of nutmeg or edible camphor — optional. It adds the temple smell',
          ],
        },
      ],
      mise: [
        'Wash the rice and dal together and drain. Dry-roast the dal alone for 2 minutes on low heat until it smells nice. Then mix it with the rice.',
        'Melt the jaggery in 1/3 cup hot water. Strain it through a fine sieve and keep it warm.',
        'Fry the cashews, raisins and coconut in 1 tablespoon of ghee until golden, and set aside.',
        'Grind the cardamom seeds fresh in a mortar.',
        'Heat the milk until warm. Cold milk added to the rice would stop it cooking evenly.',
      ],
      method: [
        {
          title: 'Pressure-cook the rice and dal',
          text:
            'Put the rice, roasted dal, water and milk in the cooker. Close the lid and cook for 4 whistles on medium heat (about 15 minutes). Then turn off the heat and let the pressure come down on its own. Open the lid only when the pressure has fully dropped.',
          why: 'The pressure cooker makes the rice and dal soft and creamy in a short time. Letting the pressure drop on its own stops hot food from splashing out.',
          cue: 'The grains are completely soft. The food in the cooker looks like a thick, loose porridge.',
        },
        {
          title: 'Mash well',
          text:
            'Open the cooker and mash the rice and dal firmly with a wooden ladle. It should be mostly smooth, with a few grains left. Move it to the heavy kadai and place it on low heat.',
          why: 'Mashing makes the pongali creamy. It also helps the jaggery mix evenly into it.',
          cue: 'The mixture is thick and even. You can see only a few rice grains.',
        },
        {
          title: 'Add the jaggery syrup',
          text:
            'Pour the strained jaggery syrup in slowly and stir all the time. The mixture will become loose. Cook on low heat for 8–10 minutes, stirring. Stop when it thickens again and turns a deep golden brown.',
          why: 'Cooking the jaggery into the pongali removes its raw taste and makes it a little brown and sweet. Stirring stops it from sticking, because jaggery burns easily.',
          cue: 'The pongali pulls away from the sides when you stir it. It smells of warm cooked jaggery.',
        },
        {
          title: 'Add ghee in portions',
          text:
            'Add 3 tablespoons of ghee one spoon at a time, and stir after each spoon. The pongali will turn shiny and a little looser. Cook for 3 minutes more, so that the ghee is fully soaked in.',
          why: 'If you add ghee slowly, it mixes in smoothly and does not separate. This richness is the mark of the Telugu version.',
          cue: 'The surface shines like a mirror. A ring of ghee shows at the edges of the kadai.',
        },
        {
          title: 'Season with cardamom',
          text:
            'Sprinkle in the cardamom. Add the nutmeg or edible camphor, if you are using it. Stir well and cook for 1 minute more. Keep the heat low, so that the nice smells do not burn off.',
          why: 'Spices added at the end keep their oils and their smell.',
          cue: 'The kitchen smells strongly of cardamom and ghee.',
        },
        {
          title: 'Fold in the fried nuts',
          text:
            'Add the fried cashews, raisins and coconut together with all of their ghee. Mix them in gently, so that the nuts stay whole. Then switch off the heat. Cover the pot for a few minutes, so that the tastes settle.',
          why: 'Gentle mixing keeps the nuts crunchy. It also keeps them spread through the pongali, so they do not sink.',
          cue: 'Golden cashews and plump raisins appear in every spoonful.',
        },
        {
          title: 'Rest and set',
          text:
            'Cover the kadai and leave it for 10 minutes. The pongali will thicken and settle. It should now sit in a soft heap. If it is too stiff, stir in 2–3 tablespoons of hot milk.',
          why: 'As the pongali rests, the starch keeps soaking up liquid. This makes it soft and thick enough to hold a heap.',
          cue: 'It sits in a soft heap on the spoon and then slowly spreads.',
        },
      ],
      offering:
        'It is offered to Surya and the household deity on Sankranti, and as prasadam in Telugu temples. A portion is shared with neighbours and relatives, as is the custom at the festival.',
      ritual: [
        'On Sankranti morning, take a bath and draw a muggu (rangoli) at the door. Set up the puja space with the picture of Surya or the household deity.',
        'Cook the pongali after the muggu is complete and before anyone eats. Taste it only after the offering.',
        'Place a portion on a banana leaf or in a clean bowl with fruit, sugarcane, coconut and betel. Face the rising sun and offer it with a short prayer.',
        'Show camphor aarti and ring the bell once. Keep the naivedyam in front of the deity for a few minutes.',
        'Give out the prasadam, starting with the elders, and share it with neighbours. Many families send a bowl to friends and relatives.',
      ],
      serving:
        'Serve warm in small bowls or on leaf plates with an extra spoon of ghee. At the festival meal it is served with pulihora, garelu and vegetable curries. A portion of 1/2 cup is plenty.',
      storage:
        'It keeps for a day at room temperature and up to 3 days in the fridge. Reheat it with a spoon of hot milk and a little ghee, and stir until soft.',
      troubleshooting: [
        {
          problem: 'The pongali is too sticky and heavy.',
          fix: 'It is overcooked or has too little liquid. Add hot milk, a few tablespoons at a time, and stir on low heat until it is loose.',
        },
        {
          problem: 'The jaggery tastes burnt or bitter.',
          fix: 'The heat was too high. Lower the heat and stir all the time. If it is burnt, it is better to start again, because you cannot hide the taste.',
        },
        {
          problem: 'The ghee has separated and floats.',
          fix: 'It was added too fast. Stir quickly with a splash of hot milk to mix it back in. Next time add it a spoon at a time.',
        },
        {
          problem: 'The rice is gritty.',
          fix: 'The rice was not cooked enough before you added the jaggery. Add 1/2 cup hot milk, cover and cook 10 minutes more.',
        },
      ],
      variations: [
        'Some Telugu homes soak the rice and dal for 20 minutes to make the cooking time shorter.',
        'Some temple versions use a little dry ginger powder or a few saffron strands.',
        'Telangana homes sometimes use only water and no milk for a lighter version.',
        'Use sugar in place of half the jaggery for a lighter colour.',
        'For a vrat version, use samak rice or barnyard millet in place of rice.',
      ],
      tips: [
        'The extra dal is what makes it creamy and thick. Do not skip roasting it.',
        'Add ghee slowly, so that it mixes in and does not separate.',
        'Jaggery burns fast, so keep the heat low once you add it.',
      ],
      differs: 'Made with milk. Firmer. Has nutmeg.',
    },

    // ───────────────────────────── KARNATAKA ─────────────────────────────
    {
      id: 'karnataka-sihi',
      region: 'Karnataka',
      culture: 'Kannada households — Sankranti, Gowri–Ganesha',
      title: 'Sihi Pongal',
      intro:
        'Karnataka’s sweet pongal is called sihi pongal (“sweet pongal” in Kannada). It is lighter and a little drier than the pongal of nearby states, and its smell is gentler. It is served on Sankranti along with the savoury khara pongal.',
      story:
        'In Karnataka, Makara Sankranti is the festival of the harvest. It is also the day to exchange ellu-bella, a mix of sesame, jaggery, fried peanuts and dried coconut. People give it with the greeting “Ellu bella thindu olle maathaadi”. This means “eat sesame and jaggery, and speak only good words”. Along with this, cooks make a pair of pongals. Khara pongal is the savoury one with pepper. Sihi pongal is the sweet one. The two are offered together and eaten together.\n\nKannada sihi pongal is gentler than the Tamil version. It is usually cooked with more rice and less dal. It uses mostly water, with only a little milk. It gets its smell from cardamom and a little edible camphor or nutmeg. The jaggery is added as a clear syrup. The finished dish is a little drier, so it holds its shape on a banana leaf or a plate.\n\nThis pongal is also offered in many Karnataka temples as the daily naivedya, such as at Melkote and Sringeri. There it is cooked in large vessels and served on leaf plates. Sometimes a fried cashew is pressed on top.',
      serves: '6 servings',
      prep: '15 min',
      cook: '35 min',
      equipment: [
        'Heavy-bottomed vessel or uruli — a thick base cooks the rice gently without sticking',
        'Wooden ladle — to stir the rice without breaking the grain too much',
        'Small pan — to roast the dal and fry the nuts',
        'Fine strainer — to strain sand and bits out of the jaggery syrup',
      ],
      ingredients: [
        {
          group: 'For the sihi pongal',
          items: [
            '3/4 cup (150 g) raw rice — a short-grain raw rice, new crop if you can find it',
            '1/4 cup (50 g) split moong dal — roasted first. The smaller share of dal gives a lighter pongal',
            '3 cups water and 1/2 cup milk — mostly water, for the traditional lightness. The little milk makes it softer',
            '3/4 cup (150 g) powdered jaggery — Karnataka jaggery (achchu bella) is mild. Use more or less to your taste',
            '1/3 cup water — to melt the jaggery',
          ],
        },
        {
          group: 'For the finish',
          items: [
            '3 tbsp ghee — enough to make it shiny without making it heavy',
            '8–10 cashews and 1 tbsp raisins — fried in ghee',
            '1 tbsp dry coconut slivers — fried with the nuts, traditional in Karnataka',
            '1/2 tsp cardamom powder — freshly ground',
            'A tiny pinch of edible camphor or nutmeg — optional. Use only a very little',
          ],
        },
      ],
      mise: [
        'Wash the rice and dal together and drain well. Roast the dal separately in a dry pan for 2 minutes until it smells nice.',
        'Melt the jaggery in 1/3 cup hot water and boil it for one minute. Then strain it and keep it warm.',
        'Fry the cashews, raisins and coconut slivers in 1 tablespoon of ghee until golden. Set aside.',
        'Grind the cardamom seeds and keep them ready.',
        'Prepare the banana leaf or serving plate. Sihi pongal is shaped and served as soon as it is ready.',
      ],
      method: [
        {
          title: 'Cook the rice and dal',
          text:
            'Put the washed rice, roasted dal, water and milk in the heavy vessel. Bring to a boil on medium heat. Then lower the heat, cover and cook for 25 minutes. Stir every 5–6 minutes. The rice should be very soft and the mixture should look like porridge.',
          why: 'Cooking the rice and dal together on low heat makes them soft evenly. The lid keeps the water in, so the grains do not dry out.',
          cue: 'The grains turn mushy when you press them lightly. The dal has mixed into the rice.',
        },
        {
          title: 'Mash lightly',
          text:
            'Take off the lid and mash the mixture 6–8 times with the back of the ladle. The pongal should stay soft with some whole grains left in it. Never make it fully smooth. This way it will hold its shape later on the plate.',
          why: 'A little mashing brings out the starch, so the pongal holds its shape on the plate. Too much mashing makes it like a paste.',
          cue: 'The mixture holds together, but you can still see separate soft grains.',
        },
        {
          title: 'Add the jaggery syrup',
          text:
            'Lower the heat as far as it will go. Pour in the strained jaggery syrup slowly and stir all the time. Cook for 6–8 minutes. Stop when the pongal thickens again and the raw jaggery smell changes to a soft, sweet cooked smell.',
          why: 'Jaggery added early would stop the rice from getting soft. So it goes in only once the rice is soft. The extra cooking removes the raw taste.',
          cue: 'The colour turns golden brown. The pongal starts to leave the sides of the vessel.',
        },
        {
          title: 'Add ghee and aromatics',
          text:
            'Stir in 2 tablespoons of ghee. Then add the cardamom and the pinch of camphor or nutmeg, if you are using it. Cook for 2 minutes, stirring, until the ghee is soaked in and the surface shines.',
          why: 'Ghee makes the pongal rich and shiny. Cardamom and camphor give the smell you notice first. This smell fades if you cook them too long.',
          cue: 'A light shine of ghee shows on the surface. The pot smells of cardamom.',
        },
        {
          title: 'Fold in the nuts and coconut',
          text:
            'Add the fried cashews, raisins and coconut slivers together with all of their ghee. Mix gently, so that they stay whole. Then switch off the heat. Cover the pot for a few minutes, so that the tastes settle.',
          why: 'Adding these last keeps the nuts crunchy and the coconut toasted.',
          cue: 'You can see golden nuts and coconut slivers in every spoonful.',
        },
        {
          title: 'Rest to firm up',
          text:
            'Cover the vessel and let it stand for 10 minutes. The pongal will become a little firmer and easier to shape. If it feels too stiff, stir in two spoons of hot milk.',
          why: 'The pongal keeps soaking up liquid as it rests. Sihi pongal is meant to be a little firmer than the Tamil version.',
          cue: 'It holds a soft shape on the spoon and does not run.',
        },
        {
          title: 'Serve in a neat mound',
          text:
            'Spoon the pongal onto a banana leaf or plate and shape it into a neat heap. Press a fried cashew on top and pour a little ghee over it. Make the offering first. Then serve it at once next to khara pongal.',
          why: 'Serving sihi and khara pongal together is the Sankranti custom. A neat plate suits the festival.',
          cue: 'The heap is shiny and holds its shape. It has a golden cashew on top.',
        },
      ],
      offering:
        'It is offered to Surya and the household deity on Makara Sankranti, with khara pongal, ellu-bella, sugarcane and fruit. It is also offered as naivedya in temples such as Melkote.',
      ritual: [
        'On Sankranti morning, take a bath and draw a rangoli at the door. Prepare the puja space with a picture of Surya or the household deity.',
        'Cook both the khara and sihi pongal. Offer them without tasting them first.',
        'Place portions on banana leaves in front of the deity, along with ellu-bella, sugarcane pieces, bananas and betel leaves. Offer them with a short prayer.',
        'Show the camphor aarti. Keep the naivedya in place for a few minutes before you take it as prasada.',
        'Exchange ellu-bella with neighbours and say the greeting “Ellu bella thindu olle maathaadi”. Share the pongal with family and guests.',
      ],
      serving:
        'Serve warm on banana leaf or in a small bowl, with khara pongal and coconut chutney on the side. The usual portion is 1/2 cup of sihi pongal per person.',
      storage:
        'It is best eaten the same day. It keeps for a day at room temperature and 2 days in the fridge. Reheat it with a spoon of hot milk and a little ghee.',
      troubleshooting: [
        {
          problem: 'The pongal is too stiff.',
          fix: 'It was overcooked or has cooled. Stir in two to three spoons of hot milk on low heat until it is loose.',
        },
        {
          problem: 'The pongal tastes plain or flat.',
          fix: 'Add a little more cardamom and a spoon of ghee. Check that there is enough jaggery. Another spoon of syrup helps.',
        },
        {
          problem: 'There are white jaggery bits or dirt in it.',
          fix: 'The syrup was not strained. Next time strain it through a fine sieve or cloth before you add it.',
        },
        {
          problem: 'The rice is hard in the centre.',
          fix: 'It was not cooked enough before the jaggery went in. Add 1/2 cup hot water, cover and cook 10 minutes more.',
        },
      ],
      variations: [
        'Some Kannadiga homes add a few drops of rose water or a pinch of saffron for festival days.',
        'A coconut version adds 2 tablespoons of grated fresh coconut with the jaggery.',
        'Temples often cook the pongal in water only, without milk, for the daily naivedya.',
        'For a vrat version, use samak rice or barnyard millet in place of the rice.',
        'You can use sugar in place of half the jaggery for a lighter colour.',
      ],
      tips: [
        'Keep the share of dal small for the lighter Karnataka style.',
        'Serve sihi and khara pongal together. The difference between sweet and savoury is part of the dish.',
        'Use only a tiny pinch of camphor, and only the kind that is safe to eat.',
      ],
      differs: 'Cooked in water. Has a taste of coconut.',
    },
  ],
}

export default recipe
