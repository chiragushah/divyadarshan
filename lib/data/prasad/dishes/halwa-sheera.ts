import type { PrasadRecipe } from '../types'

const recipe: PrasadRecipe = {
  id: 'halwa-sheera',
  name: 'Halwa, Sheera & Kada Prasad',
  alsoCalled: 'Karah Prasad · Sheera · Shiro · Satyanarayana Prasadam · कड़ाह प्रसाद',
  category: 'Sweet',
  summary: 'Halwa of roasted semolina or wheat flour, with ghee and sugar. It is the prasad of gurdwaras and Satyanarayana puja.',
  meaning:
    'Three communities share one idea. Wheat is browned slowly in ghee. Then sweet water turns it into a soft, shiny halwa. In a Sikh gurdwara it is kada prasad (karah prasad). It is made from whole-wheat flour, ghee and sugar in equal parts. It is the one offering that every person who enters the hall receives. They take it in cupped hands, whatever their background. In Maharashtra and Gujarat it is the sheera of the Satyanarayan puja. By tradition it is measured in the sava (one and a quarter) measure, which stands for plenty. In Andhra Pradesh it is a godhuma rava prasadam of broken wheat, ghee, sugar and cardamom. It is made at Annavaram and in homes across the Godavari districts. The steps are alike: roast, add liquid, cook off the water, and finish with ghee. But the grain, the measure and the prayers around it are different. So the three have separate recipes below.',
  variants: [
    // ───────────────────────────── SIKH KADA PRASAD ─────────────────────────────
    {
      id: 'sikh-kada-prasad',
      region: 'Punjab & Sikh gurdwaras everywhere',
      culture: 'Sikh tradition — Baisakhi, Gurpurab, Hola Mohalla',
      title: 'Kada (Karah) Prasad',
      intro:
        'This prasad uses whole-wheat flour, desi ghee and sugar in exactly equal parts by weight. The flour is roasted until deep golden. Then hot sugar water is mixed in to hold it together. It is offered at the Guru Granth Sahib and given to every person present.',
      story:
        'Kada prasad is the sacred food of the Sikh congregation. It is prepared whenever the Guru Granth Sahib is opened for a service. This may be at the Golden Temple, a small village gurdwara or an akhand path at home. A bowl of karah prasad is placed before the Guru. At the end of the service it is given to everyone in the sangat. Receiving it is not a favour. In the Sikh tradition, all people share the same food equally. Caste, wealth and faith do not matter. This sharing is a living form of the Guru’s teaching of equality.\n\nThe recipe is kept simple on purpose. By tradition it is given as equal parts: one part flour, one part ghee, one part sugar, and about four parts water. Many sevadars (volunteers) remember it by the number “one, one, one, four”. The prasad is prepared by Amritdhari Sikhs or by sevadars. They bathe and cover their heads first. They recite Waheguru or the Japji Sahib while they stir. So the cooking is also a form of seva, service. Nothing else is added. There is no cardamom and there are no nuts. This way the offering is the same everywhere in the world.\n\nThe cooking needs full attention. The flour must be roasted in ghee slowly, so that it turns a deep, even brown without burning. Then boiling syrup is mixed in. The syrup spits strongly when it meets the hot roasted flour. The finished kada should be shiny and soft, with ghee showing at the edges. It is always served warm.',
      serves: '12–15 handfuls (about 750 g prasad)',
      prep: '10 min',
      cook: '25 min',
      equipment: [
        'Heavy flat-bottomed iron karahi or thick steel pot — the traditional “karah” gives the dish its name. A thick base roasts the flour evenly without burning',
        'Long-handled steel spoon (karchhi) — keeps your hands and face away from the spitting when the syrup meets the roasted flour',
        'Separate small pan for the syrup — the sugar and water must be boiling hot when you add them, so you make them at the same time',
        'Clean steel thaal (large plate) or bowl for the offering — in a gurdwara it is covered with a clean cloth until the ardas',
      ],
      ingredients: [
        {
          group: 'Equal parts by weight',
          items: [
            '1 cup (about 120 g) atta, whole-wheat flour — fine chakki atta gives the deep nutty taste. Do not use maida (refined flour). It turns sticky like glue',
            '1/2 cup plus 1 tbsp (about 120 g) pure desi ghee — the ghee must weigh the same as the flour. This is what makes the halwa shiny and not sticky',
            '1/2 cup plus 2 tbsp (about 120 g) sugar — plain white sugar. It melts clean and keeps the colour of the roasted flour',
            '2 cups (480 ml) water — this is the “four” in one-one-one-four. Hot water stops the roasted flour from turning into hard lumps',
          ],
        },
      ],
      mise: [
        'Weigh the flour, ghee and sugar on a kitchen scale. Measuring cups are fine. But the equal-weight rule is what makes kada work, so weigh if you can.',
        'Bathe, cover your head and wash your hands. In a gurdwara kitchen the cooks also stay quiet and prayerful while cooking.',
        'Boil the water with the sugar in a small pan until the sugar melts. Then keep it on low heat with small bubbles (a gentle simmer) next to the stove. It must be hot when it goes into the roasted flour.',
        'Keep a lid or a large plate nearby. Use it to cover the karahi for a short time if the mixture spits too much.',
        'Keep a clean steel thaal or bowl ready for the offering, with a clean cloth to cover it.',
      ],
      method: [
        {
          title: 'Melt the ghee',
          text:
            'Place the karahi on medium-low heat and add all of the ghee. Let it melt fully and warm it for a minute. Drop a pinch of flour into it. It should sizzle gently. Do not let the ghee smoke.',
          why: 'The ghee must be hot enough to start roasting the flour as soon as it goes in. But smoking ghee tastes burnt and spoils the flavour.',
          cue: 'The ghee is clear and shining. A pinch of flour sizzles slowly and does not brown at once.',
        },
        {
          title: 'Add the atta and begin roasting',
          text:
            'Pour in the flour all at once and stir quickly to break any lumps. Lower the heat to low. The mixture will look like wet sand at first. Keep stirring all the time with the karchhi for the first 5 minutes. Sweep the whole base of the pan as you stir.',
          why: 'Stirring all the time stops the flour at the base from burning before the top has started to cook.',
          cue: 'The mixture is a loose, pale, sandy paste. It starts to smell like warm bread.',
        },
        {
          title: 'Roast slowly to a deep golden brown',
          text:
            'Keep stirring on low heat for 12–15 minutes. The paste will become looser. It will turn from pale cream to golden, and then to a deep, even brown. Do not hurry. The flour at the edge may darken faster than the centre. If so, lift the pan off the heat for a short time and stir.',
          why: 'All the flavour of kada comes from roasting the flour. Flour roasted too little tastes raw and pasty. Flour roasted too much tastes bitter.',
          cue: 'The mixture turns a rich brown, like toasted wheat, and has a deep nutty smell. The ghee starts to separate slightly at the edges.',
        },
        {
          title: 'Bring the sugar syrup to a rolling boil',
          text:
            'While the flour roasts, make sure the sugar syrup is bubbling hot. Just before you add it, stand back and keep your face turned away. The syrup should be bubbling fully when it meets the roasted flour.',
          why: 'Cold or lukewarm syrup cools the roasted flour suddenly. Then the flour can turn lumpy and sticky and will not be smooth.',
          cue: 'The syrup is clear, with small steady bubbles. The sugar has melted fully.',
        },
        {
          title: 'Add the syrup in a thin stream',
          text:
            'Turn the heat to low. Stand back and hold the karchhi in one hand. With the other hand, pour the hot syrup into the roasted flour in a slow, steady stream. Stir all the time as you pour. It will spit and steam strongly for several seconds. Keep stirring until the spitting stops.',
          why: 'Hot syrup spits strongly when it hits hot ghee. A thin stream and steady stirring stop lumps and keep the mixture smooth.',
          cue: 'The roasted flour loosens into a thick, shiny liquid with no pockets of dry flour. The noise falls to a gentle bubbling.',
        },
        {
          title: 'Cook off the moisture',
          text:
            'Keep stirring on low heat for 4–6 minutes. The mixture will thicken suddenly. It will start to pull away from the sides of the karahi and come together into one soft lump. Ghee will rise at the edges. Stop when it forms a single shiny lump and no pools of liquid are left.',
          why: 'Cooking off the extra water makes kada soft and fudge-like, so that it holds together. If you stop too early, it stays wet. If you stop too late, it becomes stiff.',
          cue: 'The halwa leaves the sides of the pan cleanly and gathers around the spoon. The top has a shine of ghee.',
        },
        {
          title: 'Rest, cover and offer',
          text:
            'Turn off the heat. Cover the karahi with a clean cloth or lid for five minutes. Then move the kada into the clean thaal. Smooth the top gently with the back of the spoon. Cover it with a clean cloth and carry it to the place of offering.',
          why: 'Resting lets the grains settle and the ghee spread evenly. The cover protects the offering until the ardas.',
          cue: 'The kada is shiny, deep brown and soft, but it holds its shape. There is a thin ring of ghee at the edges.',
        },
      ],
      offering:
        'The kada is placed before the Guru Granth Sahib during the service, covered with a cloth. It is blessed during the ardas. After that the granthi touches it with a kirpan or says a prayer. Then it is given to everyone present.',
      ritual: [
        'Prepare the kada after a bath, with your head covered. Keep your mind on the Guru’s name. Sevadars commonly recite Waheguru or the Japji Sahib while cooking.',
        'Carry the covered kada to the diwan (hall). Place it near the Guru Granth Sahib, on a clean cloth. In gurdwaras it is often made in the langar kitchen, and volunteers bring it in.',
        'At the end of the service, the congregation stands for the ardas, the prayer of request. The granthi or a leader recites it with the kada in front of the Guru.',
        'After the ardas, the cover is removed. The granthi touches the kada with a kirpan (small sword) while praying. This is the formal act that makes it sacred.',
        'Then the kada is served to all with a spoon into cupped hands. The receiver holds both palms together (right over left). They accept with a bow and eat it right away. Nobody refuses.',
      ],
      serving:
        'Serve it warm into cupped hands or onto a leaf plate. The usual share is about two tablespoons (a small handful). In a gurdwara, the first shares go to the five Beloved Ones (Panj Piare) if they are present. Then all are served, and rank makes no difference. At home, the kada is also shared with neighbours.',
      storage:
        'Kada is made with ghee and sugar, so it keeps well. It lasts 2–3 days at room temperature in a covered container, and up to a week in the fridge. Before serving again, warm it gently in a pan with a spoon of ghee.',
      troubleshooting: [
        {
          problem: 'The kada is lumpy with pockets of white flour.',
          fix: 'The syrup went in too fast or was not hot enough. Break the lumps with the back of a spoon. Put the pan back on low heat and stir hard for two to three minutes. Next time pour a thin stream.',
        },
        {
          problem: 'The kada is pale and tastes raw.',
          fix: 'The flour was not roasted long enough. Put the pan back on low heat with a spoon of ghee. Stir for five more minutes until it is browned. This will save most batches.',
        },
        {
          problem: 'The kada is hard and stiff when cooled.',
          fix: 'It was cooked too long after the syrup went in. Warm it with 2–3 tablespoons of hot water and a spoon of ghee. Stir until it is soft.',
        },
        {
          problem: 'The kada tastes bitter or burnt.',
          fix: 'The flour browned too fast. If only the base is burnt, move the good part to a clean pan and do not scrape the base. Next time roast on lower heat and stir steadily.',
        },
      ],
      variations: [
        'Some households add a small pinch of cardamom. But gurdwara kada is kept plain by tradition. The recipe here is the gurdwara one.',
        'In some Punjabi homes, jaggery (gur) syrup is used in place of sugar. It gives a darker karah prasad with an earthy taste. Keep the equal-parts rule.',
        'For a smaller amount at home, use 1/2 cup flour, 1/4 cup plus 1 tbsp ghee, 1/4 cup plus 2 tsp sugar and 1 cup water. The one-one-one-four rule works for any size.',
        'In some regions the kada is made with coarse atta, or a mix of atta and semolina. But the standard gurdwara recipe uses plain atta.',
        'For a vegan household, the ghee must stay because the tradition requires it. Nothing else is used in its place for the gurdwara offering.',
      ],
      tips: [
        'Remember “one, one, one, four”. Then you can make kada in any amount.',
        'Keep your face turned away when the syrup goes in. The spitting can burn you.',
        'Patience while roasting decides the flavour. The colour should be like toasted wheat, not dark.',
      ],
      differs: 'Atta, ghee and sugar 1:1:1. Plain, with no spices or fruit.',
    },

    // ───────────────────────────── MAHARASHTRA / GUJARAT SHEERA ─────────────────────────────
    {
      id: 'maharashtra-gujarat-sheera',
      region: 'Maharashtra & Gujarat',
      culture: 'Marathi and Gujarati households — Satyanarayan puja',
      title: 'Satyanarayan Sheera (sava-measure prasad)',
      intro:
        'Fine semolina is roasted in ghee and cooked in milk and water with sugar. Cardamom and banana give the flavour. It is made in the sava (one-and-a-quarter) measure for the Satyanarayan puja.',
      story:
        'In the Satyanarayan puja, the Lord is worshipped as Truth. Marathi and Gujarati homes perform it on the full moon, at a housewarming, at a wedding or at the start of new work. Its prasad is a sheera made of semolina. In Gujarati it is called sheero. The measure matters. The ingredients are taken in sava, “one and a quarter”. So 1¼ cups each of semolina, ghee, sugar and milk are used. The extra quarter stands for a little more than enough, which is a blessing. Families have kept this tradition for generations.\n\nThe prasad is made fresh for the puja. In many homes a small piece of banana is mixed in. A tulsi leaf is placed on top after the offering. In some families, five fruits and the panchamrita are offered with it.\n\nMaking it is a good lesson in patience. The semolina has to be roasted slowly in ghee. It should smell of toasted nuts and turn a pale gold. The milk and water are added hot, in the amount the semolina can soak up. Then the sheera is steamed for a short time under a lid. This lets every grain swell fully before the sugar goes in.',
      serves: '8–10 people (about 5–6 cups)',
      prep: '10 min',
      cook: '25 min',
      equipment: [
        'Heavy-bottomed kadai or wide steel pan — an even base roasts the semolina without browning it in patches',
        'Small saucepan for the hot milk and water — hot liquid stops lumps and does not cool the pan suddenly',
        'Flat wooden spoon (ladle) — the flat edge scrapes the base and keeps the sheera moving',
        'Lid that fits the kadai — for the short steaming step that finishes cooking the grains',
      ],
      ingredients: [
        {
          group: 'Sava measure — 1¼ of each',
          items: [
            '1¼ cups fine semolina (sooji/rava) — fine, not coarse, gives a smooth sheera. The “fine” kind is sold as bombay rava',
            '1¼ cups ghee, desi — the sava measure is traditional. Use only 3/4 cup if you want a lighter sheera, but it will be less shiny',
            '1¼ cups sugar — use only 1 cup if the banana is very ripe',
            '1¼ cups milk — full-fat milk makes the sheera soft',
            '2½ cups water — double the measure of milk. The semolina needs both to cook fully',
          ],
        },
        {
          group: 'For flavour',
          items: [
            '1 ripe banana, mashed — traditional in many Marathi homes. It keeps the sheera moist and adds a gentle fruity sweetness',
            '1 tsp freshly ground cardamom — added at the end for a nice smell',
            '2 tbsp raisins and 2 tbsp cashew halves — fried in ghee for crunch',
            '8–10 saffron strands in 1 tbsp warm milk — optional, for colour and smell',
            'A few tulsi leaves — for the offering on top, not cooked into the sheera',
          ],
        },
      ],
      mise: [
        'Measure all the ingredients before you start. The sava measure is very exact, so use the same cup for every measure.',
        'Heat the milk and water together in a saucepan until steam just rises. Then keep it hot. Hot liquid is very important for a smooth sheera.',
        'Mash the banana with a fork and keep it ready. If it is not very ripe, it will not mix into the sheera.',
        'Fry the cashews and raisins in 1 tablespoon of the ghee until golden. Keep them aside.',
        'Wash the tulsi leaves. Place them on a clean plate next to the stove for the offering.',
      ],
      method: [
        {
          title: 'Roast the semolina in ghee',
          text:
            'Heat the rest of the ghee in the kadai on low heat. Add the semolina and stir all the time for 8–10 minutes. It should turn a pale golden colour and smell nutty. The grains should look dry and separate. Do not use higher heat to hurry it.',
          why: 'Roasting takes away the raw flour taste and gives the sheera its nutty flavour. If you rush, the outside browns and the centre stays raw.',
          cue: 'The semolina turns from white to pale gold and smells of toasted nuts. The grains flow freely like sand.',
        },
        {
          title: 'Add the hot milk and water',
          text:
            'Stand back. Pour the hot milk and water into the semolina in a slow stream, and stir all the time. It will spit and rise. Keep stirring until the mixture is smooth and the spitting stops.',
          why: 'Hot liquid stops lumps. When you add it slowly and stir, each grain takes in the liquid evenly.',
          cue: 'The mixture is a smooth, thick porridge without any dry pockets.',
        },
        {
          title: 'Steam under a lid',
          text:
            'Lower the heat to the lowest setting. Cover the kadai with a lid and let the semolina steam for 3–4 minutes. Do not open it. Then take off the lid and stir once. The grains should be swollen and should have taken in almost all the liquid.',
          why: 'Steaming cooks the semolina all the way through. So the sheera is soft and not gritty.',
          cue: 'Taste a grain. It has no hard centre. The sheera looks fluffy and thick.',
        },
        {
          title: 'Add the mashed banana and the sugar',
          text:
            'Stir in the mashed banana and then the sugar. The sheera will loosen as the sugar melts. Cook on low heat for 4–5 minutes and stir all the time. Stop when the mixture thickens again and starts to leave the sides.',
          why: 'Sugar pulls water out, so it is added after the grain is cooked. The banana gives thickness and flavour.',
          cue: 'The sugar has melted fully. The sheera is shiny and pulls away from the sides of the pan.',
        },
        {
          title: 'Add cardamom and the fried nuts',
          text:
            'Stir in the cardamom and the saffron milk, if you are using it. Add the fried cashews and raisins with their ghee. Mix well. Cook for one more minute on the lowest heat and keep stirring, so that everything spreads evenly.',
          why: 'Spices with a nice smell are added at the end, so that the smell stays. The ghee from the nuts adds a last shine.',
          cue: 'The sheera smells strongly of cardamom and ghee. Golden nuts are spread all through it.',
        },
        {
          title: 'Check the finish and rest',
          text:
            'Turn off the heat. The sheera should be soft and a little loose, because it becomes firm as it stands. If it is too dry, stir in 2–3 tablespoons of hot milk. Cover it and let it rest for 5 minutes.',
          why: 'Semolina keeps soaking up liquid as it stands. So it is better to finish a little looser than you want.',
          cue: 'It sits in a soft heap on the spoon and slowly spreads.',
        },
        {
          title: 'Offer with tulsi',
          text:
            'Move a share into the offering plate or bowl. Smooth the top and place a tulsi leaf on it. Cover it with a clean cloth until the puja reaches the time of naivedya. Keep the rest warm.',
          why: 'The tulsi leaf is the mark of an offering to Vishnu. It is added after cooking, not during cooking.',
          cue: 'The plate is neat and warm, with a single green leaf on the sheera.',
        },
      ],
      offering:
        'The sheera is offered to Lord Satyanarayana in the evening puja, along with panchamrita, fruit and betel. Then it is given to all who attended.',
      ritual: [
        'Prepare the sheera after a bath and before the puja starts, in a clean kitchen. Make it in the sava measure if you follow the tradition.',
        'Set the sheera on a banana leaf or in a clean bowl on the puja altar. Keep it next to the Satyanarayana photo or idol, with panchamrita, fruits, betel leaf and nut.',
        'The five chapters of the Satyanarayana katha are read or heard. After that, offer the naivedya with a short prayer. Place a tulsi leaf on each item.',
        'Perform the aarti with the lamp. Then take the naivedya from the altar as prasad.',
        'Give the prasad to every person present and to neighbours. No one should leave without it. It is eaten before the meal.',
      ],
      serving:
        'Serve it warm in small bowls or on leaf plates, a spoonful per person, before the meal. Serve the panchamrita and fruit with it. About 1/3 cup per person is a generous share.',
      storage:
        'The sheera has milk and banana in it, so eat it the same day. Leftovers keep in the fridge for a day. Warm them with a splash of hot milk and a spoon of ghee.',
      troubleshooting: [
        {
          problem: 'The sheera has lumps.',
          fix: 'The liquid was added too fast or was not hot enough. Press the lumps with the back of the spoon over low heat. Add a little more hot milk if needed.',
        },
        {
          problem: 'The sheera is sticky and gummy.',
          fix: 'It was cooked too long after the liquid went in, or the semolina was roasted too little. Loosen it with hot milk and a spoon of ghee. Next time roast longer.',
        },
        {
          problem: 'The sheera is dry and crumbly.',
          fix: 'There was too little liquid. Sprinkle 1/4 cup hot milk, cover and steam for two minutes.',
        },
        {
          problem: 'It tastes raw.',
          fix: 'The semolina was not roasted enough. Put it back on low heat and stir for 3–4 minutes with a spoon of ghee.',
        },
      ],
      variations: [
        'Gujarati sheero often has a pinch of nutmeg in place of the banana. It also uses a little more milk, which makes a softer sheero.',
        'Some Marathi families use pineapple pieces in place of banana for a fruity sheera.',
        'In some villages, jaggery syrup is used in place of sugar. Strain it and add it at the end of cooking.',
        'For a fasting day, use rajgira (amaranth) flour or sabudana in place of semolina.',
        'You can make a version with less ghee by using 3/4 cup ghee. But the traditional offering is the sava measure.',
      ],
      tips: [
        'Use the same cup for every measure, so that the sava measure stays correct.',
        'Use hot liquid, pour slowly and stir all the time. These three things stop every common problem.',
        'Never put tulsi into the pan. Add it only as the leaf for the offering.',
      ],
      differs: 'Semolina with banana. Milk and water. Tulsi on top.',
    },

    // ───────────────────────────── ANDHRA ANNAVARAM ─────────────────────────────
    {
      id: 'andhra-annavaram',
      region: 'Andhra Pradesh (Annavaram-style)',
      culture: 'Telugu Vaishnava — Satyanarayana Swamy vratam',
      title: 'Godhuma Rava Prasadam',
      intro:
        'This prasadam is made of broken wheat (godhuma rava). It is cooked in ghee and jaggery or sugar syrup with cardamom. This is the style offered to Annavaram Sri Veera Venkata Satyanarayana Swamy.',
      story:
        'The Satyanarayana Swamy temple at Annavaram stands on the Ratnagiri hill near the Pampa river, in the East Godavari district. It is among the most visited Vishnu shrines of Andhra Pradesh. Couples come from across the Telugu states to perform the Satyanarayana vratam there. The prasadam given at the temple is famous. It is a soft broken-wheat sweet that smells nice. It is wrapped in a leaf of the local tree and given to every devotee.\n\nGodhuma rava is broken wheat. It is coarser than semolina. It is firm and chewy, with a nutty, earthy flavour. Telugu families also perform the Satyanarayana vratam at home, on the full moon and on family occasions. They make the prasadam with the same grain. The wheat is roasted in ghee and then cooked softly in sweet water, as in the other regional recipes. But broken wheat needs more liquid and more patience than semolina.\n\nA good Annavaram-style prasadam is moist but not wet. You can see the whole grains of wheat. It smells of ghee and cardamom. The sweetness is mild and does not hide the taste of the grain.',
      serves: '8 servings (about 4 cups)',
      prep: '10 min (+ 20 min soaking)',
      cook: '35 min',
      equipment: [
        'Heavy-bottomed kadai or wide pot — broken wheat needs even heat from the base during the long cooking',
        'Pressure cooker (optional) — you can use it to soften the wheat quickly before you sweeten it',
        'Ladle with a flat edge — to stir and scrape the base',
        'Lid — for the steaming step that makes the grains swell',
      ],
      ingredients: [
        {
          group: 'For the prasadam',
          items: [
            '1 cup (about 160 g) godhuma rava (broken or cracked wheat, dalia) — choose the medium size. Fine wheat turns pasty',
            '1/2 cup ghee — plenty of ghee gives the shine and the temple smell',
            '3/4 cup sugar or 1 cup grated jaggery — Annavaram prasadam is usually made sweet with sugar. Jaggery gives a darker prasadam with an earthy taste',
            '3 cups water — wheat soaks up a lot of water. Hot water is added after roasting',
            '1/2 cup milk (optional) — makes the prasadam softer and richer',
          ],
        },
        {
          group: 'For flavour',
          items: [
            '1 tsp freshly ground cardamom — a main flavour of this prasadam',
            '2 tbsp cashews and 1 tbsp raisins — fried in ghee for a crunch',
            '1 tbsp grated fresh or dried coconut (optional) — for a mild sweetness',
            'A pinch of edible camphor (optional) — a temple touch. Use only the kind that is safe to eat',
          ],
        },
      ],
      mise: [
        'Rinse the broken wheat quickly under running water and drain it. Let it sit for 20 minutes to soften slightly.',
        'Heat the water (and the milk, if you are using it) until hot but not boiling. Keep it next to the stove.',
        'If you are using jaggery, melt it in 1/2 cup hot water. Strain it through a fine sieve and keep it warm.',
        'Fry the cashews and raisins in 1 tablespoon of ghee. Then keep them aside.',
        'Crush the cardamom seeds in a mortar until they are a fine powder.',
      ],
      method: [
        {
          title: 'Roast the wheat in ghee',
          text:
            'Heat the rest of the ghee in the kadai on low heat. Drain the soaked wheat well and add it. Stir for 6–8 minutes. It should smell nutty and turn a light golden colour. The grains should look dry and separate.',
          why: 'Roasting browns the outside of the grain. This adds a nutty flavour. It also helps the grains keep their shape and not turn to paste.',
          cue: 'The wheat smells of toasted nuts. The grains move freely in the ghee.',
        },
        {
          title: 'Add hot water and cover',
          text:
            'Pour in the hot water (and milk) carefully while stirring. It will spit. Bring it to a gentle boil. Then lower the heat to low, cover and cook for 15–18 minutes. Stir once or twice. The wheat should be soft and should have taken in most of the liquid.',
          why: 'Broken wheat is hard. It needs steady, moist heat to cook all the way through. Cooking it plain before you sweeten it makes sure it softens fully.',
          cue: 'Press a grain between your fingers. It is soft all the way through, with no white centre.',
        },
        {
          title: 'Check the moisture before sweetening',
          text:
            'Take off the lid and look at the pan. The wheat should be soft, with a little liquid left. If it is dry and still firm, add 1/2 cup hot water. Cover and cook 5 minutes more. If it is too wet, cook without the lid for a minute or two.',
          why: 'Sugar and jaggery stop the wheat from getting softer. So the wheat must be fully cooked and have the right amount of liquid before they go in.',
          cue: 'The wheat is soft and swollen. It sits in a thin layer of liquid and does not float in it.',
        },
        {
          title: 'Add the sugar or jaggery',
          text:
            'Stir in the sugar, or pour in the strained jaggery syrup. The mixture will loosen. Cook without the lid on low heat for 6–8 minutes and stir all the time. Stop when it thickens and starts to leave the sides of the pan.',
          why: 'The sugar or jaggery melts into the liquid that is left, and then the liquid cooks off. This makes the prasadam moist, and it still holds together.',
          cue: 'No pools of liquid are left. The surface shines, and the prasadam gathers around the spoon.',
        },
        {
          title: 'Add cardamom, coconut and nuts',
          text:
            'Stir in the cardamom and coconut. Add the fried cashews and raisins with their ghee. Add the edible camphor, if you are using it. Cook for one more minute on low heat and keep stirring, so that everything mixes evenly.',
          why: 'Spices with a nice smell are added last, so that they keep their smell. The ghee from the nuts gives a last shine.',
          cue: 'The prasadam smells strongly of cardamom and ghee. You can see the golden nuts.',
        },
        {
          title: 'Rest and settle',
          text:
            'Turn off the heat, cover the pan and leave it for 10 minutes. The wheat grains will soak up the last of the liquid and swell. If it looks dry, loosen it with a spoon of hot milk.',
          why: 'Broken wheat keeps soaking up liquid as it rests. So this last pause makes it soft in the right way.',
          cue: 'The prasadam is soft, moist and shiny. Each grain can be seen.',
        },
        {
          title: 'Shape and present the offering',
          text:
            'Spoon the warm prasadam into a clean bowl or onto a fresh leaf. Press it lightly with the back of a spoon to make a neat heap. Put a few fried cashews on top. Wipe the rim clean and cover with a cloth until the offering.',
          why: 'A neat, clean plate shows respect. The cover keeps the offering safe until the time of naivedyam.',
          cue: 'The heap is shiny and holds its shape without sinking. The rim of the bowl is clean.',
        },
      ],
      offering:
        'The prasadam is placed on a leaf and offered to Satyanarayana Swamy during the vratam. Then it is shared. At Annavaram the prasadam is sold and given wrapped in a leaf.',
      ritual: [
        'Prepare the prasadam after a bath and in a clean kitchen. This is usually done early in the morning of the vratam.',
        'Place it on a fresh leaf or in a clean bowl before the Satyanarayana Swamy picture or idol. Keep fruit, coconut and betel with it.',
        'After reading or hearing the katha, offer the naivedyam with a short prayer. Then show the camphor aarti.',
        'Give the prasadam on small leaf plates to the family and the guests. Serve the elders and the youngest first.',
        'Those who have taken the vratam eat the prasadam first. After that they break their fast with a meal.',
      ],
      serving:
        'Serve it warm on a leaf or in a small bowl, a few spoonfuls per person. Serve panchamrita or fruit with it. It is eaten before the vratam meal. A share of 1/2 cup is more than enough.',
      storage:
        'It keeps for a day at room temperature and up to three days in the fridge. To heat it again, add a splash of milk and a spoon of ghee. Stir until it is soft.',
      troubleshooting: [
        {
          problem: 'The wheat is still hard after the sugar or jaggery has gone in.',
          fix: 'It was not cooked enough. Add 1/2 cup hot water, cover and cook on low heat for 10 minutes more.',
        },
        {
          problem: 'The prasadam is pasty and sticky.',
          fix: 'The wheat was too fine or was cooked too long. Mix in a spoon of ghee and cook without the lid for a little time to dry it. Use a medium size of broken wheat next time.',
        },
        {
          problem: 'The prasadam is dry.',
          fix: 'Sprinkle hot milk, cover and steam for 3 minutes until the grains soften.',
        },
        {
          problem: 'It tastes raw or floury.',
          fix: 'The wheat was roasted too little. Roast longer next time. To save this batch, cook 3–4 minutes more with a spoon of ghee.',
        },
      ],
      variations: [
        'Some Telugu homes make the prasadam with a mix of wheat rava and moong dal. This adds protein and flavour.',
        'A version with jaggery has a deeper colour and flavour. Strain the jaggery well to remove any dirt or grit.',
        'Pressure-cooker shortcut: roast the wheat in the cooker, add the water and cook for 2 whistles. Then sweeten it and finish without the lid.',
        'For a fasting version, use rajgira or samak rice instead of wheat.',
        'Some people add a pinch of nutmeg in place of camphor.',
      ],
      tips: [
        'Choose a medium broken wheat. Wheat that is too fine becomes pasty, and wheat that is too coarse stays hard.',
        'Cook the wheat fully before the sugar or jaggery goes in. Sugar stops it from getting softer.',
        'Use plenty of ghee. It is what makes the temple style.',
      ],
      differs: 'Broken wheat and jaggery. Thick and dark. Served on a leaf.',
    },
  ],
}

export default recipe
