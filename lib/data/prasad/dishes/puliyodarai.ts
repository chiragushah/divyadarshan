import type { PrasadRecipe } from '../types'

const recipe: PrasadRecipe = {
  id: 'puliyodarai',
  name: 'Puliyodarai',
  alsoCalled: 'Pulihora · Puliyogare · Tamarind rice · புளியோதரை',
  category: 'Rice & Grain',
  summary: 'Sour tamarind rice, the classic Vaishnava temple prasadam of the South.',
  meaning:
    'Tamarind rice stays good for a day without a fridge. So it became the food of pilgrims and the favourite prasadam of temples. The idea is the same across the South. Rice is mixed with a cooked tamarind paste. The paste is sour, salty and a little sweet, and it smells nice from roasted spices. But each state makes it in its own way. Tamil Nadu’s puliyodarai is dark and rich with sesame oil. It is built on a freshly ground spice powder. Andhra’s pulihora is brighter and more yellow. It is hot with green chillies and ginger, and it has no ground masala at all. Karnataka’s puliyogare uses a coconut-and-sesame powder and is gently sweet. All three are offered to Vishnu, Venkateswara or Perumal and given out in leaf cups. None of them uses onion or garlic.',
  variants: [
    {
      id: 'tamil-nadu',
      region: 'Tamil Nadu',
      culture: 'Sri Vaishnava temples — Srirangam, Alagar Koil, Vaikuntha Ekadashi',
      title: 'Puliyodarai (Puliyogarai)',
      intro:
        'This rice is cooked in sesame (gingelly) oil with a freshly roasted spice powder. The powder has coriander seed, chana dal, red chilli, sesame and fenugreek. The cooked tamarind paste (pulikachal) stays good for weeks. So temples and homes make a lot of it at one time and mix it with rice when they need it.',
      story:
        'Puliyodarai is one of the oldest and best-loved prasadams of the Sri Vaishnava temples of Tamil Nadu. The word is Tamil. Puli means tamarind, and odarai (from sadam, rice) means mixed rice. At temples such as Srirangam and Alagar Koil, trained cooks make it in huge vessels in the madapalli (temple kitchen). It is offered to Perumal at the midday service. After that it is packed in donnai (small cups stitched from dried leaves) and given to devotees.\n\nThe dish is made in two parts. The first part is a dry spice powder. Coriander seed, dals, red chillies, sesame and fenugreek are roasted until they smell nutty, and then ground. The second part is the pulikachal, a thick paste. For this, tamarind is cooked in sesame oil with fried dals, peanuts and the spice powder until the oil floats on top. The oil and the tamarind keep the paste from spoiling, so it lasts for weeks. Pilgrims used to carry it on long walks. Rice is mixed with it only when needed. Then the rice is rested so that the taste goes deep into it.\n\nAndhra’s pulihora is bright and hot with fresh green chilli. The Tamil version is darker and deeper in taste. It smells nicer too, with a clear smell of sesame oil. Karnataka’s puliyogare uses coconut, but the Tamil version does not. It is a favourite on Vaikuntha Ekadashi, Purattasi Saturdays and every important Perumal utsavam.',
      serves: '4–5 servings (about 2 cups cooked rice plus extra pulikachal to store)',
      prep: '20 min',
      cook: '35 min',
      equipment: [
        'Heavy-bottomed kadai or iron pan — the tamarind cooks for a long time, and a thick base stops it from sticking and burning',
        'Small dry pan — to roast the spices for the powder one by one, on a low flame',
        'Spice grinder or mortar and pestle — the powder should be coarse, not fine like flour. This gives the right feel in the mouth',
        'Wide plate or tray (thattu) — spread the rice here to cool, so that the grains do not form lumps when you mix them',
        'Wooden or steel ladle — to stir the paste. Do not use a plastic spoon in hot oil',
      ],
      ingredients: [
        {
          group: 'Spice powder (puliyodarai podi)',
          items: [
            '2 tbsp coriander seeds — gives body and a light, lemon-like sweetness. Roast until a shade darker',
            '1 tbsp chana dal — adds a nutty taste and helps to make the powder thick. It should turn light gold',
            '1 tsp urad dal — gives a slightly creamy bite and a toasted smell',
            '6–8 dry red chillies — Byadgi or Guntur. Use fewer for a mild taste, because tamarind makes the heat feel sharper',
            '1 tsp white sesame seeds — adds oil and a nutty taste at the end. Roast until they just start to pop',
            '1/2 tsp fenugreek seeds — use a small amount only. More makes the paste bitter',
            '1/2 tsp black peppercorns — adds a warmth at the back of the throat. This is common in temple versions',
            'A pea-sized piece of compounded hing (asafoetida) — optional. Many Vaishnava households do not use it, so leave it out if your family does',
          ],
        },
        {
          group: 'Pulikachal and rice',
          items: [
            'Lemon-sized ball of tamarind (about 50 g) — choose seedless, soft, dark brown tamarind. It should not be too dry or full of threads',
            '1/4 cup (60 ml) gingelly (sesame) oil — the oil is the heart of the dish. Cold-pressed oil (nallennai) gives the true temple smell',
            '1 tsp mustard seeds — they should pop fully. This tells you the oil is hot enough',
            '2 tbsp chana dal and 1 tbsp urad dal — fry until golden. They stay crunchy in the finished rice',
            '2 tbsp peanuts — raw, with or without skin. They add a roasted crunch',
            '3 dry red chillies, 15 curry leaves — the curry leaves should be fresh and have no water on them, or they will spit in the oil',
            '1/2 tsp turmeric, 1/4 tsp hing — turmeric gives colour and protects the paste. Leave out the hing if your family does',
            '1 tbsp jaggery, salt — jaggery softens the sourness. Add salt to taste, and remember that the rice will need some too',
            '2 cups cooked rice, cooled and spread out — about 3/4 cup raw sona masuri or ponni rice, cooked until each grain is separate',
          ],
        },
      ],
      mise: [
        'Cook the rice ahead. Wash 3/4 cup raw rice and cook it with 1 1/2 cups water (about 1:2 by volume). Each grain should be soft but separate. Then spread the rice on a plate to cool. As it cools, the steam goes out and the grains stay dry.',
        'Soak the tamarind in 1 cup of warm water for 15–20 minutes. Squeeze it and strain it to get thick pulp. Throw away the threads and seeds.',
        'Measure everything for the tempering into small bowls: mustard, dals, peanuts, chillies and curry leaves. Then you can add them quickly when the oil is hot.',
        'Keep a clean, dry plate and a spoon ready for mixing. Keep an extra 1 tbsp sesame oil near you to coat the rice.',
      ],
      method: [
        {
          title: 'Roast the spices for the powder',
          text: 'Put a dry pan on a low flame. Roast the coriander seeds for about 2 minutes, then take them out. In the same pan, roast the chana dal and urad dal for 2 minutes until light golden. Then roast the red chillies for 30 seconds. Then roast the sesame, fenugreek and peppercorns for 30 seconds each. Keep stirring so that nothing gets dark in patches.',
          why: 'Each spice roasts at a different speed. Roasting them one by one gives every spice its best taste. If you hurry on a high flame, the fenugreek and sesame burn. Then the whole powder turns bitter.',
          cue: 'The room smells nutty and toasted. The dals are light gold and the sesame has just started to pop.',
        },
        {
          title: 'Grind to a coarse powder',
          text: 'Let the roasted spices cool for 10 minutes. Then grind them with the hing (if you are using it). Run the grinder in short bursts until the powder is coarse like sand. Do not grind it to a fine flour. Keep the powder in a dry jar. You will use about 3 tablespoons now.',
          why: 'Hot spices give out steam when you grind them. The powder then forms lumps and goes stale quickly. A coarse powder also gives the finished rice a pleasant feel in the mouth. And it does not burn in the paste.',
          cue: 'The powder looks like coarse brown sand, with tiny specks of sesame and chilli. It smells strongly of toasted coriander.',
        },
        {
          title: 'Extract the tamarind pulp',
          text: 'Squeeze the soaked tamarind with your fingers in the warm water. Then strain it through a sieve and press out every bit of pulp. You should have about 1/2 cup of thick, dark juice. Throw away the threads and seeds.',
          why: 'Thick pulp cooks down quickly and evenly. If the juice is thin, you must boil it for much longer. Then the tamarind may get overcooked and turn harsh and bitter.',
          cue: 'The pulp falls from a spoon in a slow, thick stream. It is the colour of strong coffee.',
        },
        {
          title: 'Temper the oil',
          text: 'Heat the sesame oil in a heavy kadai over medium heat for about a minute. Add the mustard seeds and let them pop fully. Then add the chana dal, urad dal and peanuts. Fry for 2 minutes, stirring, until golden. Add the red chillies and curry leaves and fry for 20 seconds. Tempering (tadka) means frying whole spices in hot oil to bring out their taste.',
          why: 'The dals and peanuts need time in the oil to turn crisp. Add them only after the mustard has popped. If the oil is not hot enough, the mustard stays bitter. The dals stay raw and chewy.',
          cue: 'The mustard has stopped popping. The dals are golden brown and the peanuts have turned a little pink. The curry leaves are crisp and see-through.',
        },
        {
          title: 'Add turmeric, hing and tamarind',
          text: 'Lower the flame. Add the turmeric and hing and stir for 5 seconds. At once pour in the tamarind pulp. Stand back, because it will spit. Then add the jaggery and salt. Bring it to a gentle simmer (cook on low heat with small bubbles).',
          why: 'Turmeric and hing burn in seconds in hot oil. So the tamarind goes in right after them to cool the pan. Adding the jaggery now balances the sourness before the paste gets thick and strong.',
          cue: 'The mixture boils with large, slow bubbles. At first it smells sharply sour. The smell gets softer as it simmers.',
        },
        {
          title: 'Cook the pulikachal until the oil separates',
          text: 'Cook on medium-low heat for 12–15 minutes. Stir every minute or two and scrape the base of the pan. The tamarind will thicken into a shiny paste. The oil will slowly rise to the top and collect at the edges. Do not hurry this step.',
          why: 'Cooking out the water is what keeps the paste from spoiling. It also softens the raw sourness of the tamarind. When the oil separates, the water is gone. If you stop earlier, the paste spoils quickly and tastes sharp.',
          cue: 'When you pull a spoon across the pan, it leaves a clear line. The paste comes away from the sides, and shiny oil sits on top.',
        },
        {
          title: 'Stir in the spice powder',
          text: 'Add 3 tablespoons of the freshly ground powder. Cook for 2 more minutes on low heat and stir all the time. Taste it. It should be sharply sour, spicy and a little salty. It should be slightly stronger than you want the final rice to taste. Take it off the heat. This is the finished pulikachal.',
          why: 'The powder needs a short time on the heat to lose its raw taste. But if you cook it too long, its nice smell goes away. The paste is made strong on purpose, because plain rice will make it milder.',
          cue: 'The paste smells of roasted coriander and sesame. The sharp sourness has turned into a deeper, warmer taste.',
        },
        {
          title: 'Mix with the rice',
          text: 'Spread the cooled rice on a wide plate and pour 1 tablespoon of sesame oil over it in a thin stream. Add 4–5 tablespoons of pulikachal. Mix gently with a spoon or your fingertips. Lift the rice and turn it, and do not mash it. Go on until every grain is coated. Taste it and add more paste or salt if needed.',
          why: 'Coating the rice with oil first stops the grains from sticking together. It also lets the paste spread evenly. Mashing breaks the grains and makes the rice soft and pasty.',
          cue: 'Every grain is evenly brown and shiny, with no white patches. You can see the dals and peanuts all through the rice.',
        },
        {
          title: 'Rest before serving',
          text: 'Cover the rice and leave it for 30 minutes to an hour at room temperature. Do this before you offer or serve it. Taste it again. If the rice has soaked everything up, add a spoon more of pulikachal or a drop of oil.',
          why: 'While the rice rests, the tamarind, oil and spices soak into the grains. Freshly mixed puliyodarai tastes sharp and dull. Rested puliyodarai tastes soft and full. This is why temple puliyodarai is always made ahead.',
          cue: 'The colour gets a little deeper. The grains look shiny but not wet. The smell of sesame oil and tamarind is much stronger.',
        },
      ],
      offering:
        'It is offered to Perumal at the uchi kaalam (noon) pooja. Then it is given to devotees in donnai (leaf cups).',
      ritual: [
        'After the rice has rested, put it in a clean vessel kept only for the deity. The vessel can be brass, bronze or lined with a leaf. Add a little ghee on top to make the rice shiny.',
        'Offer it at the midday pooja, on a banana leaf or a plate before the deity. Offer plain rice, ghee, fruit and a small cup of water with it. Place the vessel on a low stool, a plate or an altar, never straight on the bare floor.',
        'Chant the Vishnu Sahasranamam or the naivedyam verse ("Brahmaarpanam…") while a lamp is shown. The curtain may be closed for a minute. People believe the Lord takes the food in this time.',
        'Take a little of the offering aside as teertham-prasadam and place a tulsi leaf over it. Do not taste the offering before it has been served to the deity.',
        'Give it to devotees in donnai or on banana leaves. They take it with the right hand cupped and the left hand holding the wrist. Everyone present gets an equal share, whatever their place in society.',
      ],
      serving:
        'Serve it at room temperature on a banana leaf or in a leaf cup. Serve a little crisp urad appalam or a little curd rice on the side. A small spoon of plain curd (thayir) balances the sour taste. For a full Vaishnava meal, serve it with sweet pongal, vadai and a coconut chutney.',
      storage:
        'The pulikachal stays good for 3–4 weeks in the fridge. Keep it in a clean, dry glass jar, with a thin layer of sesame oil on top. Mixed rice stays good for 24 hours at room temperature in a closed container. It is best eaten the same day. Do not keep it in the fridge for long, because the rice becomes hard.',
      troubleshooting: [
        {
          problem: 'The rice tastes too sour',
          fix: 'Add another tablespoon of jaggery to the paste, or mix in a little more plain rice. The paste stays sharp if there is too much tamarind or too little cooking. A teaspoon of sesame oil on the rice also makes it milder.',
        },
        {
          problem: 'The paste tastes bitter or burnt',
          fix: 'The fenugreek, sesame or tamarind was cooked too much. You cannot fully save it. But you can make it milder. Add jaggery and a splash of fresh tamarind water, and cook for a short time. Next time, roast on lower heat and cook the paste only until the oil rises.',
        },
        {
          problem: 'The rice is mushy and sticky',
          fix: 'The rice was overcooked, or mixed while hot, or stirred too much. Cook the rice with 1:2 rice to water and spread it out to cool. Mix gently with a spoon or your fingertips.',
        },
        {
          problem: 'The paste has gone mouldy or sour in storage',
          fix: 'It was not cooked until the oil separated, or the jar was damp. Always cook out the water fully. Use a dry spoon every time you take some out.',
        },
      ],
      variations: [
        'Some households add a teaspoon of grated jaggery and a pinch of crushed pepper at the end. This gives a sweeter, sharper taste. Others leave out sugar fully.',
        'Use seeraga samba or ponni boiled rice in place of sona masuri if your family likes firmer grains. Do not use basmati. It is too long and dry.',
        'For a sattvic temple-style version, leave out the hing and use only ghee and sesame oil in the tempering. Many Vaishnava homes do this on Ekadashi and Saturdays.',
        'Vegan: the dish is already vegan. Just use a drop more sesame oil in place of the optional ghee on top.',
        'Jain-friendly: leave out the hing if your household does not allow it. Use fresh tamarind without any preservatives.',
      ],
      tips: [
        'Use gingelly oil. It gives the true temple smell that everyone knows. Refined oil gives a dull taste.',
        'Make the paste a day before you need the rice. The taste gets better with time, and mixing the rice is less work.',
        'Always taste the finished rice after resting, not before. Salt and sourness seem sharper at first.',
        'Never add water to the paste. Water makes it spoil sooner.',
      ],
      differs: 'Dark in colour. Made with a spice powder and a lot of sesame oil.',
    },
    {
      id: 'andhra-pulihora',
      region: 'Andhra Pradesh & Telangana',
      culture: 'Telugu households and temples — Ugadi, Sankranti, Venkateswara',
      title: 'Pulihora',
      intro:
        'This rice is brighter and fresher than the Tamil one. It is yellow with turmeric, and it has green chillies, ginger and peanuts. The paste is made of tamarind and jaggery. There is no ground spice powder. The taste comes from fresh chilli, ginger, curry leaves and well-browned dals.',
      story:
        'Pulihora is the best-known festival rice of the Telugu country. It is eaten on almost every auspicious occasion. These include Ugadi, Sankranti, Varalakshmi Vratam, house-warmings and Venkateswara festivals. The word means "sour rice" (puli is sour, hora is a form of annam, rice). It is also offered at temples as a naivedyam to Vishnu, Venkateswara and the village goddesses. It is a close relative of the tamarind rice of the Tirumala temple. But each kitchen has its own balance of tastes.\n\nThe special thing about Andhra pulihora is its fresh heat. Slit green chillies are fried in oil until the skin puffs up in spots. Very finely chopped ginger is added. Turmeric gives the rice a bright yellow colour. The tamarind paste (called pulihora gojju) is cooked just until thick, without any ground masala. A small piece of jaggery often makes it slightly sweeter. Many Telugu cooks also add a spoon of roasted peanut powder or a little fresh coconut on top. This gives a nice bite.\n\nIn Telangana the same dish is made a little drier and spicier, often with a pinch of red chilli powder. The Tamil puliyodarai is dark and deeply spiced. This one is lighter, more golden and less oily. It gets its taste from fresh ingredients.',
      serves: '4–5 servings',
      prep: '15 min',
      cook: '25 min',
      equipment: [
        'Wide kadai or heavy pan — it should have enough room to stir the paste. You can also mix the rice in the same pan if you wish',
        'Large plate or tray — spread the rice here to cool, so that the grains stay separate',
        'Sieve — to strain the tamarind pulp cleanly',
        'Mortar and pestle (optional) — to lightly crush the ginger and green chillies. Crushing brings out more taste than chopping alone',
      ],
      ingredients: [
        {
          items: [
            '2 cups cooked rice (from 3/4 cup raw), cooled — use sona masuri or any medium-grain rice cooked with 1:2 water. Do not use basmati',
            'Lemon-sized ball of tamarind, extracted to about 1/2 cup thick pulp — soak it in warm water for 15 minutes and squeeze it through a sieve',
            '1/4 cup (60 ml) sesame or groundnut oil — sesame is traditional and smells the nicest',
            '1 tsp mustard seeds, 1 tsp cumin seeds — mustard gives sharpness, and cumin gives a warmth that helps digestion. Both must pop before you go on',
            '2 tbsp chana dal, 1 tbsp urad dal, 2 tbsp peanuts — these give the rice its crunch. Fry them until they are deep golden',
            '4 green chillies, slit; 2 dry red chillies — green ones give sharp fresh heat, and red ones give colour and a deep smoky taste. Use as many as you can bear',
            '1 tsp finely grated or minced ginger — adds a clean, sharp taste that cuts through the sourness',
            '15 curry leaves — fresh leaves smell much nicer than dried ones',
            '1/2 tsp turmeric, a pinch of hing — turmeric colours the rice yellow. Some temple and Brahmin kitchens leave out the hing',
            '1 tsp jaggery, salt to taste — a little sweetness balances the tamarind. The salt should be slightly strong in the paste',
          ],
        },
      ],
      mise: [
        'Cook the rice with 1:2 rice to water. Then spread it on a tray and let it cool for at least 20 minutes, so that the top of the rice dries.',
        'Soak and strain the tamarind to get 1/2 cup thick pulp. Keep it by the stove.',
        'Slit the green chillies along their length and chop the ginger very finely. Keep the curry leaves dry and ready. Wet leaves make the hot oil spit.',
        'Measure all the tempering ingredients into small bowls. Once the oil is hot, there is no time to look for anything.',
      ],
      method: [
        {
          title: 'Heat the oil and pop the mustard',
          text: 'Heat the oil in a wide kadai over medium heat for about a minute. Add the mustard and cumin together. Wait until the mustard seeds crackle and jump. This usually takes 20–30 seconds. Lower the heat if they start to burn.',
          why: 'Mustard seeds that do not pop stay bitter and raw. When they pop, you know the oil is hot enough. Hot oil brings out the taste of every ingredient that follows.',
          cue: 'The seeds pop and fly. The cumin gets slightly darker, and the oil smells sharp and nutty.',
        },
        {
          title: 'Fry the dals and peanuts',
          text: 'Add the chana dal, urad dal and peanuts. Stir all the time for 2–3 minutes on medium-low heat, until all three are golden. The dals will turn from white to light brown. Small bubbles will show on the skin of the peanuts. Keep stirring so that nothing sticks.',
          why: 'Dals must cook in oil long enough to become crisp. If you fry them too little, they stay hard and chalky in the finished rice. If you fry them too much, they taste bitter.',
          cue: 'The dals are the colour of toasted bread. You hear a light crackle, and a roasted smell fills the kitchen.',
        },
        {
          title: 'Add chillies, ginger and curry leaves',
          text: 'Drop in the slit green chillies, red chillies, ginger and curry leaves. Fry for 30–45 seconds, stirring. The skin of the chillies should puff up in spots. The leaves should become crisp and see-through. Be careful, because curry leaves can spit.',
          why: 'Frying fresh chillies and ginger in hot oil softens their raw taste. It also fills the oil with heat. If you skip this, the rice will taste raw and harsh.',
          cue: 'The green chillies turn a darker green with puffed spots. The curry leaves rustle and curl when you stir.',
        },
        {
          title: 'Add turmeric and hing',
          text: 'Lower the flame. Add the turmeric and hing and stir for just 5 seconds. Then pour in the tamarind pulp at once. Stand back, because it will spit and give out steam.',
          why: 'Turmeric and hing burn in seconds in hot oil and turn bitter. Adding liquid right after them stops the burning and saves the taste.',
          cue: 'The oil turns a bright yellow-orange. The mixture boils the moment the tamarind touches it.',
        },
        {
          title: 'Cook the tamarind paste',
          text: 'Add the jaggery and salt and stir. Simmer (cook on low heat with small bubbles) on medium-low heat for 8–10 minutes. Stir every minute and scrape the base. Cook until the mixture is about half of what it was. It should be thick, and oil should start to show at the edges.',
          why: 'Cooking drives off the water and removes the raw taste of tamarind. A paste that is too watery makes the rice soggy. It also spoils quickly.',
          cue: 'The paste coats the back of a spoon. It looks shiny and dark, and the oil collects at the edges.',
        },
        {
          title: 'Cool the paste slightly',
          text: 'Switch off the heat and let the paste rest for 5 minutes. While it rests, taste it. It should be strong, sour-spicy and salty, because the rice will make it milder. Add more salt or jaggery now if needed.',
          why: 'If you pour very hot paste on rice, it steams the grains and makes them soft. A short rest stops the boiling. The paste is still thin enough to pour.',
          cue: 'The paste stops bubbling. It looks thick but still flows slowly from a spoon.',
        },
        {
          title: 'Fold the paste into the rice',
          text: 'Spread the cooled rice on a wide plate. Pour about three-quarters of the paste over it. Mix gently with a spoon. Lift the rice from the bottom and turn it, until the rice is evenly coloured. Add the remaining paste a spoon at a time, to taste.',
          why: 'Gentle mixing keeps each grain whole. Stirring or pressing breaks the rice and makes a sticky lump. Adding the paste little by little lets you control the final sourness.',
          cue: 'The rice is an even golden-yellow. Each grain is separate, and you can see the dals and peanuts.',
        },
        {
          title: 'Rest before serving',
          text: 'Cover the pulihora with a lid or plate and leave it for 20–30 minutes at room temperature. Before serving, loosen the rice gently and taste again. Add a pinch of salt if needed, or a few drops of fresh sesame oil for shine.',
          why: 'While it rests, the tamarind and spices soak into the rice. After half an hour the taste is clearly softer and less sharp.',
          cue: 'The rice is slightly moist but not wet. It tastes balanced: sour, spicy, salty and a little sweet.',
        },
      ],
      offering: 'It is offered at Ugadi, Sankranti and Venkateswara festivals, along with bobbatlu and payasam.',
      ritual: [
        'Take a bath first. Make the pulihora in a clean kitchen, with utensils kept only for puja. Do not taste it before it is offered.',
        'Place a portion in a silver, brass or steel bowl, or on a fresh banana leaf. Set it in front of the deity with a cup of water and a small spoon of ghee.',
        'Sprinkle a little water around the plate in a circle (the naivedyam parishechana). Chant the naivedyam mantra or simply say, "Sri Venkateswara Swamy naivedyam samarpayami."',
        'Offer incense and a lamp, and ring a small bell. Keep the food before the deity for a few minutes while you close your eyes in prayer.',
        'Give it out as prasadam on leaves or in cups. In temples, devotees take it in the right hand. At home, the youngest and the eldest are served first.',
      ],
      serving:
        'Serve it warm or at room temperature on a banana leaf. Serve it with a spoon of plain curd, a few papad or vadiyalu (rice fritters), and a sweet such as bobbatlu or payasam. In Telugu festival meals, pulihora is usually one item among many on the leaf. It is not the whole meal.',
      storage:
        'Keep it covered at room temperature for up to 8 hours, or in the fridge for a day. Sprinkle a little water and a drop of oil on it when you heat it again. The unmixed tamarind paste stays good for 2–3 weeks in the fridge in a clean, dry jar.',
      troubleshooting: [
        {
          problem: 'The rice sticks together in clumps',
          fix: 'The rice was too wet when cooked, or it was mixed while hot. Cook it with 1:2 water and spread it out to cool. Mix the paste in gently with a fork.',
        },
        {
          problem: 'It tastes flat',
          fix: 'The rice needs more salt, or the paste was not cooked long enough to become strong. Add salt and a teaspoon of paste, or squeeze in a few drops of lemon.',
        },
        {
          problem: 'The colour is pale, not golden-yellow',
          fix: 'There was too little turmeric, or it was added too early and it burnt. Next time, add 1/4 tsp more turmeric to the paste. Add it only when the oil is not too hot.',
        },
        {
          problem: 'The dals and peanuts are soft',
          fix: 'They were fried too little, or the rice was very wet. Fry them to a deeper golden colour. If you will keep the rice for hours, add them just before serving.',
        },
      ],
      variations: [
        'Telangana households often add a pinch of red chilli powder and a spoon of roasted sesame powder. This gives a drier, spicier version.',
        'Some cooks use grated raw mango in season (maamidikaya pulihora) in place of tamarind. It gives a fresh, sharper taste.',
        'For a milder temple-style version, leave out the red chillies. Use only two green chillies with the seeds taken out.',
        'Vegan: it is already vegan. Use oil in place of the optional ghee at the end.',
        'Fasting-friendly: leave out the dals and peanuts if you are keeping a strict fast. Many households do not eat cereals on Ekadashi anyway.',
      ],
      tips: [
        'Add the paste to cooled rice. Hot rice turns mushy.',
        'Use a sour tamarind with a firm dark colour. Pale, soft tamarind is weaker, and you need more of it.',
        'Fry the chillies properly. Raw green chilli is the common reason pulihora tastes "grassy".',
        'Put a teaspoon of fresh sesame oil on top before serving. It brings back the nice smell after resting.',
      ],
      differs: 'Fresh green chilli and ginger. No ground masala.',
    },
    {
      id: 'karnataka-puliyogare',
      region: 'Karnataka',
      culture: 'Kannada households and Melkote Cheluvanarayana temple',
      title: 'Puliyogare',
      intro:
        'Karnataka’s puliyogare is made with a gojju (paste) and a coconut-sesame powder (puliyogare pudi). It is nutty, mildly sweet and less oily than the Tamil version. It is the usual prasadam at many Vaishnava temples across the state.',
      story:
        'In Karnataka the tamarind rice is called puliyogare (also huliyogare in everyday Kannada). It is as closely linked to temples here as it is in Tamil Nadu. Melkote’s Cheluvanarayana Swamy temple is famous for it. The dish is served as a naivedyam at Vaishnava temples. It is also made at festivals such as Vaikuntha Ekadashi, Rama Navami and Gokulashtami. Visitors often buy jars of ready-made puliyogare gojju to take home.\n\nThe special mark of the Kannada cook is the powder. The Tamil version roasts coriander, dals and chillies. The Karnataka version also adds dry coconut and a little more sesame. So the powder is sweeter and creamier. The gojju is cooked in oil with mustard, peanuts and curry leaves. It is simmered with tamarind and a spoon of jaggery, and the powder goes in at the end. The gojju is usually stored and used as a base for many dishes. These include puliyogare and gojju-avalakki (poha). It is even mixed with curd rice.\n\nIt is less hot than Andhra pulihora, and it is not yellow. It is lighter than the Tamil version and has a mild coconut taste. Many Kannada households make a large batch of gojju before festivals and mix the rice as needed. This makes it very good for offering and for feeding many people.',
      serves: '4–5 servings',
      prep: '20 min',
      cook: '30 min',
      equipment: [
        'Heavy kadai — a thick base stops the tamarind from burning',
        'Dry roasting pan — to roast the spices for the powder on low heat',
        'Spice grinder — for the coconut-sesame powder. The dry jar of a mixer-grinder works well',
        'Wide plate — to cool the rice and mix it gently',
      ],
      ingredients: [
        {
          group: 'Powder',
          items: [
            '2 tbsp coriander seeds — roast until they smell nice and are a shade darker',
            '1 tbsp chana dal, 1 tbsp urad dal — roast until golden. They make the powder thick and tasty',
            '1 tbsp white sesame — roast for a short time only, because it burns fast',
            '3 tbsp dry coconut (kopra), grated — gives a gentle sweetness and a creamy feel. Roast until pale gold',
            '6 dry red chillies — Byadgi is traditional. It gives good colour and medium heat',
            '1/2 tsp fenugreek seeds — only a small pinch. Too much turns the gojju bitter',
          ],
        },
        {
          group: 'Gojju and rice',
          items: [
            '50 g tamarind, extracted into thick paste — soak in warm water for 15 minutes, then squeeze and strain',
            '3 tbsp oil — groundnut or sesame. Sesame smells nicer',
            '1 tsp mustard, 2 tbsp peanuts, 1 tbsp chana dal — for the tempering. Fry until crunchy',
            '15 curry leaves, 1/2 tsp turmeric — add the curry leaves dry. Turmeric colours the gojju',
            '1 tbsp jaggery, salt — jaggery is a mark of Karnataka’s version. It balances the sourness',
            '2 cups cooked rice — about 3/4 cup raw, cooked 1:2 and cooled fully',
          ],
        },
      ],
      mise: [
        'Cook the rice ahead and spread it on a plate to cool. The grains should be dry and separate.',
        'Soak the tamarind in warm water and take out the thick pulp. Keep it ready by the stove.',
        'Grate the dry coconut (kopra). Measure each spice into its own bowl before you start roasting.',
        'Wash the curry leaves and dry them fully, or they will spit in hot oil.',
      ],
      method: [
        {
          title: 'Roast the powder spices',
          text: 'Put a dry pan on low heat. Roast the coriander for 2 minutes. Then roast the chana dal and urad dal for 2 minutes until golden. Then roast the red chillies and fenugreek for 30 seconds. Last, roast the sesame and the dry coconut for about a minute each. Stir all the time.',
          why: 'Each ingredient needs a different time to roast. Roasting them one by one means the sesame does not burn and the dal does not stay raw. Either of these would spoil the whole batch of powder.',
          cue: 'The coconut turns pale gold and the dals are golden. The room smells like toasted nuts and coriander.',
        },
        {
          title: 'Grind the puliyogare powder',
          text: 'Let the roasted mixture cool fully for 10–15 minutes. Then grind it in a dry grinder to a fine but slightly coarse powder. Do not let it become a paste. Stop grinding when it looks like fine sand.',
          why: 'Warm coconut gives out oil and turns the powder into a lumpy paste. Cool the mixture and grind in short bursts. Then the powder stays dry, smells nice and can be stored.',
          cue: 'The powder is light brown and dry, and it flows freely. It has a nutty, sweet-spicy smell.',
        },
        {
          title: 'Temper the oil',
          text: 'Heat the oil in a heavy kadai on medium heat. Add the mustard and let it pop. Then add the peanuts and chana dal and fry for 2 minutes until golden. Add the curry leaves and fry for 20 seconds until crisp.',
          why: 'Tempering brings out the taste of the seeds and makes the dals crunchy. Fry the peanuts and dal until golden. Then they stay crunchy even after they are mixed with wet tamarind.',
          cue: 'The peanuts are lightly browned. The mustard has stopped popping, and the leaves are crisp.',
        },
        {
          title: 'Add turmeric and tamarind',
          text: 'Lower the heat to the lowest point. Add the turmeric and stir for just five seconds. At once pour in the tamarind paste, and stand back because it will spit. Add the jaggery and salt and stir well. Bring the mixture to a gentle, steady boil.',
          why: 'Turmeric burns quickly in dry hot oil, so the liquid goes in right after it. The jaggery now melts into the tamarind and takes away the sharpest sourness.',
          cue: 'The mixture bubbles steadily. The sour smell becomes slightly sweeter.',
        },
        {
          title: 'Cook the gojju until thick',
          text: 'Simmer (cook on low heat with small bubbles) on medium-low heat for 10–12 minutes. Stir every minute. Cook until the gojju gets thick and dark, and the oil rises to the top. Scrape the base often so that it does not stick.',
          why: 'When the water is cooked out, the gojju stores well and sticks to the rice. If it is watery, the rice becomes soggy and the taste is weak.',
          cue: 'The paste forms a thick lump that comes away from the sides. There is a shiny layer of oil around it.',
        },
        {
          title: 'Stir in the powder',
          text: 'Add 3–4 tablespoons of the puliyogare powder to the gojju and stir well. Cook for 3 minutes on low heat. The mixture will get thicker and will smell strongly of roasted coconut and spices.',
          why: 'The powder needs a short time on the heat to mix well with the tamarind. If you cook it too long, the coconut goes dark. If you cook it too little, it tastes raw and dusty.',
          cue: 'The gojju turns a deeper brown. It becomes thick and almost dry in the pan, and it smells sweet and nutty.',
        },
        {
          title: 'Mix the rice',
          text: 'Spread the cooled rice on a wide plate. Add 4–5 tablespoons of gojju and a teaspoon of oil. Mix gently with a spoon until the rice is evenly coloured. Taste it and add more gojju or salt.',
          why: 'Gentle mixing keeps the rice grains whole. You can always add more gojju, but you cannot take out extra gojju.',
          cue: 'The rice is an even dark brown with no white patches. It is shiny but not oily.',
        },
        {
          title: 'Rest and serve',
          text: 'Cover the puliyogare with a lid or plate. Rest it at room temperature for at least 30 minutes. An hour is best. In this time the grains slowly take in the taste. Loosen the rice lightly with a fork before offering, and taste once more for salt.',
          why: 'Like all tamarind rice, puliyogare gets better after resting. It tastes sharper and more raw if you serve it right away.',
          cue: 'The sourness gets softer. You can taste the sweetness and the coconut more, and the rice looks shiny.',
        },
      ],
      offering: 'It is offered at Melkote and at other Vaishnava temples of Karnataka.',
      ritual: [
        'Take a bath first. Make the puliyogare in vessels kept only for naivedyam. Do not taste it while cooking.',
        'Place a portion on a banana leaf or in a clean bronze or steel plate, with a spoon of ghee. Set it before the deity with water in a small cup.',
        'Sprinkle water around the plate. Say the naivedyam mantra, or simply "Sri Cheluvanarayana naivedyam samarpayami".',
        'Show incense and a lamp and ring the bell. Wait a few minutes for the offering to be accepted. Then take the plate away.',
        'Give it out as prasadam on leaf plates. At Melkote and similar temples, the prasadam is given in the cupped right palm or on a small leaf.',
      ],
      serving:
        'Serve it warm or at room temperature on a banana leaf. Serve curd rice, a little fried papad with salt and pepper, and a spoon of sweet payasam with it. In Karnataka it is often served with a simple cucumber kosambari.',
      storage:
        'The gojju stays good for up to 3 weeks in a clean, dry jar in the fridge. The powder stays good for 2–3 months in an airtight jar. Mixed rice is best eaten within 24 hours. Keep it in a closed container in a cool place in the room.',
      troubleshooting: [
        {
          problem: 'The gojju is too sour',
          fix: 'Add a little more jaggery and simmer for 3 minutes. A spoonful of freshly roasted powder also softens the sourness.',
        },
        {
          problem: 'The powder has become oily and lumpy',
          fix: 'The coconut was ground while warm, or it was ground for too long. Cool it fully and grind in short bursts. If it is already lumpy, dry roast it again for a short time and grind it again.',
        },
        {
          problem: 'The rice tastes bitter',
          fix: 'The fenugreek or sesame was burnt. Use less fenugreek (a little less than 1/2 tsp) and roast on low heat. If it is only a little bitter, add a little jaggery to fix it.',
        },
        {
          problem: 'The rice feels dry',
          fix: 'The rice soaked up all the gojju. Add a teaspoon of warm oil and a spoon more of gojju, and mix gently.',
        },
      ],
      variations: [
        'Add a spoon of grated fresh coconut on top for a juicier version. This is common on the coast of Karnataka.',
        'Use cashews in place of peanuts on festival days.',
        'Some temple kitchens leave out the dry coconut and add more sesame. This makes a stricter sattvic powder.',
        'Vegan: it is vegan as it is. Use oil in place of the ghee on top.',
        'Jain-friendly: leave out hing. Use fresh, unprocessed tamarind and jaggery that has nothing added to it.',
      ],
      tips: [
        'The gojju stays good for weeks, so make a double batch for the festival season.',
        'Cool the coconut powder fully before grinding, so that it does not form lumps.',
        'Make the rice a little saltier than you think it needs. Resting makes the taste milder.',
        'Use fresh curry leaves. They are what give the nice smell.',
      ],
      differs: 'Made with a coconut-sesame powder. Slightly sweeter.',
    },
  ],
}

export default recipe
