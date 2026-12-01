import type { PrasadRecipe } from '../types'

const recipe: PrasadRecipe = {
  id: 'puran-poli',
  name: 'Puran Poli',
  alsoCalled: 'Holige · Obbattu · Bobbatlu · Vedmi · पुरणपोळी',
  category: 'Sweet',
  summary: 'A soft flatbread stuffed with sweet dal. It is offered at Holi, Gudi Padwa, Ugadi and Pola.',
  meaning:
    'Few festival foods have as many names as this one. It is Puran Poli in Maharashtra, Holige or Obbattu in Karnataka, Bobbatlu in Andhra and Telangana, and Vedmi in Gujarat. The idea is the same everywhere. Chana or toor dal is cooked with jaggery and wrapped in a soft dough. But the texture, the flour and the dal change from home to home and from state to state. Maharashtra makes a thick, golden poli from a wheat-and-maida dough. Karnataka and Andhra make a thinner, softer one from a dough soaked in oil. Gujarat makes a milder poli from toor dal and a wheat dough with a lot of ghee. The puran (filling) is always cooked until it is dry enough to roll. A wet filling is the most common reason a poli tears. This festival bread needs patience. The dal is cooked, drained, cooked again with jaggery and then ground. The dough is rested for hours. Choose the version of your own region and family. Each one is correct for its own kitchen.',
  variants: [
    {
      id: 'maharashtra',
      region: 'Maharashtra',
      culture: 'Marathi households — Holi, Gudi Padwa, Pola',
      title: 'Puran Poli',
      intro:
        'This is a thick, soft, golden poli. It has a heavy puran of chana dal and jaggery, with a light taste of cardamom and nutmeg. The dough is made from wheat and maida. It is eaten with a little ghee poured on top and a bowl of katachi amti.',
      story:
        'In Maharashtra the puran poli is the sweet of the Hindu year. It is made for Holi, when a poli is offered to the Holika Dahan fire. It is made for Gudi Padwa, and for Pola, when the bullocks are honoured. It is also made for many family occasions, weddings and thread ceremonies. The famous Marathi saying “Holi re Holi, puranachi poli” shows how closely the sweet is tied to the spring festival. In many households the first poli is placed before the household deity. No one eats until it has been offered.\n\nThe Marathi poli is special because it is thick. Its filling is sweet and heavy, and not wet at all. Chana dal is cooked until soft and drained fully. It is mixed with jaggery and cooked again until it becomes a stiff paste. Then it is passed through a puran-yantra (a cone-shaped mill with a handle), so that it becomes very smooth. The traditional dough uses maida with a little whole-wheat flour and plenty of oil. It is kneaded into a very soft dough and rested for hours.\n\nThe water drained from the cooked dal is never thrown away. It is used to make katachi amti, a thin, spicy and sour lentil soup. The soup is served with the poli for balance, so sweet, sour and spicy are on the same plate. This pair is a mark of a Marathi puran poli meal. Ghee is poured on the hot poli at the table. Some families also eat it with warm milk.',
      serves: '8 polis',
      prep: '40 min',
      cook: '30 min',
      equipment: [
        'Pressure cooker (3–5 litre) — cooks chana dal soft but still whole in 15–20 minutes. An open pot works but takes an hour.',
        'Heavy-bottomed wide pan (kadai) — to dry the puran evenly. A thin pan burns the jaggery and the paste turns bitter.',
        'Puran-yantra or potato masher — the yantra gives the smoothest puran. A masher works with extra effort, and so does a food mill. Do not use a blender, because it makes the puran pasty.',
        'Rolling pin (belan) and flat board — use a thin pin with a light, even touch to get a thin poli.',
        'Iron or non-stick tava — heavy cast-iron gives the best golden spots. Keep it at medium heat, not hot.',
        'Large plate with a rim — to rest the oiled dough, covered with a damp cloth.',
      ],
      ingredients: [
        {
          group: 'Puran',
          items: [
            '1 cup (200 g) chana dal — washed 2–3 times and soaked 1 hour. Split chana dal gives the right texture. Do not use whole chickpeas.',
            '1 cup (200 g) grated jaggery — use a little less if the jaggery is dark and has a strong taste. Kolhapuri jaggery is the favourite.',
            '1/2 tsp (1 g) cardamom powder — freshly ground. It gives the main smell.',
            '1/2 tsp (1 g) nutmeg powder — grated from a whole nutmeg if possible. It is the special Marathi taste.',
            '1 tsp (5 g) ghee — stops the puran from sticking and makes it shine.',
            '1/4 tsp saffron strands (optional) — soaked in 1 tbsp warm milk. It gives colour and a festival smell.',
          ],
        },
        {
          group: 'Dough',
          items: [
            '1 cup (130 g) maida (refined flour) — makes the poli soft. Sift it so the dough has no lumps.',
            '1/2 cup (60 g) fine whole-wheat flour — adds strength and taste, so the poli does not tear.',
            '2 tbsp (30 ml) oil, plus extra for resting — use an oil with no strong taste. The layer of oil on top lets the dough rest without drying.',
            '1/4 tsp turmeric — gives the traditional golden colour.',
            '1 pinch salt — balances the sweet filling.',
            'Warm water to knead, about 1/2 cup (120 ml) — add it little by little. The dough should be softer than chapati dough.',
            'Ghee for roasting and serving — about 3 tbsp. Real ghee is part of the taste.',
            'Dry rice flour or wheat flour for dusting — about 1/4 cup. Keep it near you for rolling.',
          ],
        },
      ],
      mise: [
        'Soak the chana dal for 1 hour while you knead the dough. The dal soaks and the dough rests at the same time.',
        'Knead the dough at least 1 hour ahead (3–4 hours is best). Cover it with a thin layer of oil so it stays soft.',
        'Grate the jaggery fine, so that it melts quickly into the dal without lumps.',
        'Keep a small bowl of oil, a bowl of dusting flour, a rolling board and the tava ready before you start rolling.',
        'Keep a bowl ready for the water from the cooked dal. You will need it for katachi amti.',
      ],
      method: [
        {
          title: 'Cook the chana dal',
          text: 'Drain the soaked dal. Pressure-cook it with 3 cups of fresh water for 3 whistles (about 15 minutes) on medium heat. Let the pressure come down on its own. The dal should be fully soft. A grain should crush easily when you press it between your fingers. But the grains should still hold their shape.',
          why: 'Dal that is soft enough mixes smoothly into the puran. Under-cooked dal leaves hard bits that tear the poli.',
          cue: 'The dal grains crush when you press them with two fingers. The dal has not turned into a paste in the cooker.',
        },
        {
          title: 'Drain the dal completely and save the water',
          text: 'Place a colander (a bowl with holes) over a bowl and pour in the dal. Let it drain for 10 minutes. Press it gently with a spoon until no water drips. Keep the drained water, because katachi amti is made from it. The drained dal should feel dry and crumbly.',
          why: 'Any water left in the dal makes the puran wet. Then the poli will tear when you roll it. This is the most important step of all.',
          cue: 'Squeeze a handful of dal in your palm. It breaks into soft crumbs, and no water comes out between your fingers.',
        },
        {
          title: 'Cook the puran with jaggery',
          text: 'Put the drained dal and grated jaggery in a heavy-bottomed pan. Cook on medium heat and stir all the time with a flat spoon. The jaggery melts and the mixture first becomes runny. Then it thickens. Keep stirring and scraping the bottom for 8–10 minutes. Stop when it becomes a dry lump that pulls away from the pan.',
          why: 'The melted jaggery gives out water. You must cook this water away to get a stiff puran. If the puran stays loose, it leaks through the dough.',
          cue: 'A spoon stands straight up in the middle of the mixture. When you drag the paste, it leaves a clean path on the bottom of the pan.',
        },
        {
          title: 'Flavour and mill the puran',
          text: 'Switch off the heat. Stir in the ghee, cardamom, nutmeg and saffron milk. While the mixture is still warm, pass it through a puran-yantra. Or mash it hard with a potato masher until it is smooth. Spread it on a plate and let it cool until it is just warm.',
          why: 'Milling removes all lumps, so the filling spreads smoothly inside the dough. The spices go in after cooking, so that their smell is not lost.',
          cue: 'The puran is smooth, thick and evenly golden-brown. It rolls into a ball without cracking.',
        },
        {
          title: 'Knead and rest the dough',
          text: 'Mix the maida, wheat flour, turmeric and salt. Add 2 tbsp oil and enough warm water to make a very soft, slightly sticky dough. Knead for 8–10 minutes, pressing with the heel of your palm. Stop when the dough is stretchy and smooth. Coat it with a thin layer of oil, cover it and rest it for at least 1 hour.',
          why: 'Resting relaxes the gluten (the stretchy part of the flour). Then the dough stretches around the puran. It does not spring back or tear. The layer of oil stops the surface from drying.',
          cue: 'Pull off a piece of dough. It stretches into a thin, see-through sheet without breaking.',
        },
        {
          title: 'Stuff the dough',
          text: 'Divide the puran into 8 equal lemon-sized balls. Divide the dough into 8 slightly smaller balls. Flatten a dough ball into a cup about 3 inches wide. Keep it thicker in the centre and thinner at the edges. Place a puran ball in the middle. Pull the edges up and over, so that the filling is fully covered. Pinch to seal and flatten it a little. Pinch off any extra dough at the top.',
          why: 'The dough should weigh about half as much as the puran. This gives the well-known thin shell and plenty of filling. A good seal stops the puran from coming out while you roll.',
          cue: 'The stuffed ball is smooth and has no cracks. It feels evenly heavy when you hold it in your palm.',
        },
        {
          title: 'Roll the poli',
          text: 'Dip the ball in dry flour on both sides. Place it on a floured board with the sealed side down. Press gently with your fingers to flatten it. Then roll from the centre outward in light, short strokes. Turn the poli after every few strokes. Roll it into a 6–7 inch circle of even thickness. Do not press hard. Let the pin do the work.',
          why: 'Rolling from the centre outward spreads the puran evenly. Heavy pressure pushes the filling to the edges and tears the shell.',
          cue: 'The poli is round and evenly thin. You can faintly see the golden puran through the dough, but none of it breaks through.',
        },
        {
          title: 'Roast on the tava',
          text: 'Heat the tava on medium heat. Place the poli on it carefully. Cook for 30–40 seconds until small bubbles form. Then flip it and cook the other side until golden spots appear. Flip once more and press gently with a cloth to cook the edges. Brush both sides with ghee. Each poli takes about 2–3 minutes in all.',
          why: 'Medium heat cooks the filling fully while the outside browns. A hot tava burns the poli before the puran is warm. A cool tava dries the poli out.',
          cue: 'Light golden-brown spots appear on both sides. The poli puffs up a little, and you smell ghee and cardamom.',
        },
      ],
      offering:
        'It is offered as naivedyam at Holika Dahan, where a poli is thrown into the fire. It is also offered at Gudi Padwa, and on Bail Pola it is fed to bullocks.',
      ritual: [
        'Make the first puran poli of the day only after a bath, and do not taste it. Keep it aside on a clean plate.',
        'Place the poli on a banana leaf or a clean plate with a spoonful of ghee. For Holika Dahan, add a coconut, a handful of grain and some flowers to the offering plate.',
        'At Holika Dahan, walk around the unlit pile of wood three times. Then offer the poli, coconut and flowers into the fire, and pray that all that is bad may burn away. For Gudi Padwa, offer the poli to the household deity and show it to the raised gudi.',
        'On Bail Pola, first worship the decorated bullocks with turmeric, kumkum and garlands. Then feed a small poli to each one.',
        'After the offering, give out the polis as prasad. Start with the eldest in the family. Then eat the meal together with katachi amti.',
      ],
      serving:
        'Serve the polis hot with a big spoon of ghee, warm milk and katachi amti. This is the spiced lentil soup made from the drained dal water. Some families also serve rice, papad and a sweet-sour mango pickle. Plan for 2 polis for each adult. A traditional Marathi festival lunch also has varan-bhaat, batata bhaji and kurdai.',
      storage:
        'Wrapped in a clean cloth, polis stay soft for 1 day at room temperature. They keep for 3 days in the fridge. Reheat them on a hot tava with a little ghee. The puran keeps for 1 week in the fridge, and you can freeze it for 1 month. Do not store polis in a closed box while they are warm. The steam makes them wet and limp.',
      troubleshooting: [
        {
          problem: 'The poli tears while rolling and the puran spills out',
          fix: 'The puran is too wet or the dough shell is too thin. Cook the puran longer, until it becomes a stiff lump. Use a little more dough in the shell. Roll with light strokes and dust with plenty of flour.',
        },
        {
          problem: 'The poli turns hard and chewy',
          fix: 'The dough was too stiff, or the heat was too low when you roasted it. Knead with a little more water and oil, and rest the dough longer. Roast on medium heat. Wrap the cooked polis in a cloth while they are warm.',
        },
        {
          problem: 'The puran tastes bitter or burnt',
          fix: 'It stuck to the pan while cooking. Use a heavy-bottomed pan, stir all the time and lower the heat. If you notice a slight burnt smell, move the part that is not burnt to a fresh pan.',
        },
        {
          problem: 'The poli puffs up and bursts',
          fix: 'Air was trapped inside while rolling. Press out the air with your fingers as you seal the stuffed ball. If the poli swells like a balloon on the tava, prick it lightly.',
        },
      ],
      variations: [
        'Toor dal version: some families use toor dal instead of chana dal. It gives a slightly lighter puran with a less nutty taste.',
        'Sugar instead of jaggery: use 3/4 cup sugar instead of jaggery for a lighter colour and a milder sweetness. This version is common in Pune.',
        'Whole-wheat poli: for a healthier dough, use only whole-wheat flour (atta) with 3 tbsp of oil, and knead it very soft. The poli is slightly darker and heavier.',
        'Fasting (vrat) adaptation: this is not a fasting dish, because most fasts do not allow chana dal and wheat. Offer a sweet made from sabudana or rajgira instead.',
        'Vegan: use coconut oil in place of ghee for roasting. The dough already uses oil. Use almond milk in place of the saffron milk.',
        'Jain-friendly: the recipe has no onion, garlic or root vegetables. It is suitable as it is.',
      ],
      tips: [
        'The puran must be dry. A wet puran leaks and makes the poli tear.',
        'Rest the dough in oil. This is the secret of a soft poli that is not chewy.',
        'Keep the filling balls and dough balls almost the same size. This gives a thin, even poli.',
        'Always save the dal water. It becomes katachi amti, which is traditionally served with the poli.',
        'Roll on a lightly floured board and work quickly. A dry board and a hot tava spoil a good poli.',
      ],
      differs: 'Wheat-and-maida dough. Chana dal. Nutmeg and cardamom. Eaten with katachi amti.',
    },
    {
      id: 'karnataka-holige',
      region: 'Karnataka',
      culture: 'Kannada households — Yugadi, Varamahalakshmi, Gowri-Ganesha',
      title: 'Holige / Obbattu',
      intro:
        'Karnataka’s holige is thin and soft, and its filling is softer and more moist. The dough is mostly maida, soaked in oil for hours. There are two main fillings. Hoorana holige has chana dal and jaggery. Kayi holige has coconut and jaggery.',
      story:
        'In Karnataka the stuffed sweet flatbread is called holige or obbattu. It is a must at Yugadi (the Kannada new year), at Varamahalakshmi vrata and at Gowri-Ganesha. It is also a must at weddings and housewarmings. Yugadi is not complete without holige. It is served with ghee and a spoonful of coconut milk, or with a bowl of sweet, thin kheer. The word holige is widely used in Bengaluru and the Old Mysore region. In northern Karnataka people often say obbattu.\n\nThe Karnataka holige is thinner and softer than the Maharashtrian one, and it breaks more easily. The dough is made mostly from maida with a little fine semolina. A lot of oil is poured over it. Then it rests for several hours and becomes very smooth and stretchy. Because the dough is soaked in oil, the holige is not rolled with a pin. It is patted out by hand on an oiled banana leaf or plastic sheet, just as a roti is flattened by hand. This gives a thin, almost see-through pancake. It is cooked on a griddle (tava) with ghee.\n\nTwo fillings are common. Hoorana holige uses chana dal cooked with jaggery, often with a little poppy seed. Kayi holige uses fresh coconut and jaggery. It is juicier and smells nicer. The choice depends on the family. Families from Mysuru and Bengaluru usually make hoorana holige for festivals. Coastal and Malnad households prefer kayi holige. Both are eaten with ghee. Many families also serve it with haalu, a thin coconut milk sweetened with jaggery.',
      serves: '10 holiges',
      prep: '45 min + 3 hrs resting',
      cook: '30 min',
      equipment: [
        'Pressure cooker — to make the chana dal soft quickly.',
        'Heavy-bottomed kadai — to cook the filling dry without sticking.',
        'Wet grinder or mixer-grinder — to grind the cooked dal and jaggery into a smooth hoorana. You can also use a puran-yantra.',
        'Banana leaf or a thick plastic sheet (zip-lock bag cut open) — to pat out the holige. Oil it first, so that the soft dough does not stick.',
        'Flat iron or non-stick tava — heat it on medium heat before you roast.',
      ],
      ingredients: [
        {
          group: 'Hoorana (dal filling)',
          items: [
            '1 cup (200 g) chana dal, cooked firm — washed, soaked 30 minutes and pressure-cooked for 3 whistles. It should be soft but not mushy. Drain it fully.',
            '1 cup (200 g) powdered jaggery — use clean, golden jaggery. Karnataka cooks like mandya (sugar-cane) jaggery for its gentle taste.',
            '1/2 cup (45 g) grated dry coconut (optional) — adds richness and a roasted taste. If you have no dry coconut, use fresh, but cook the filling a little longer.',
            '1/2 tsp (1 g) cardamom — freshly ground. It gives the main smell.',
            '1 tsp (3 g) poppy seeds, roasted — gives a light crunch and the traditional taste.',
          ],
        },
        {
          group: 'Dough',
          items: [
            '1.5 cups (200 g) maida — sifted. This is the main flour for a smooth, soft holige.',
            '1/4 cup (40 g) fine rava (semolina) — gives a slight bite. It also helps the holige turn a little crisp on the griddle.',
            '1/4 tsp turmeric — a pinch for the golden colour.',
            '1/2 cup (120 ml) sesame (gingelly) oil — the traditional choice. Its smell is part of the holige. Use refined oil if you want no strong taste.',
            'Water and a pinch of salt — to knead. Warm water gives a softer dough.',
            'Ghee for roasting — about 3 tbsp. Brush each holige as it comes off the tava.',
          ],
        },
      ],
      mise: [
        'Knead the dough at least 3 hours before you plan to make holige. Then dip it fully in oil or cover it with oil. This long rest makes the dough soft enough to pat.',
        'Cook the chana dal and drain it fully. Let it cool before you grind it with jaggery.',
        'Oil a banana leaf or plastic sheet. Keep a small bowl of oil next to you to grease your fingers.',
        'Roast the poppy seeds and grate the dry coconut before you start cooking the filling.',
        'Heat the tava only when you are ready to roast the first holige.',
      ],
      method: [
        {
          title: 'Cook the chana dal',
          text: 'Wash the dal and soak it for 30 minutes. Pressure-cook it with 2.5 cups of water for 3 whistles. When the pressure drops, drain the dal in a colander (a bowl with holes) for 10 minutes to remove all the water. Keep the water for saaru (a thin lentil soup).',
          why: 'Well-drained dal gives a dry filling that sits neatly inside a thin holige. Any water left behind makes the hoorana sticky, and it is then hard to cook dry.',
          cue: 'The dal is soft enough to crush between your fingers. It crumbles when you press it in your fist.',
        },
        {
          title: 'Grind the dal and jaggery',
          text: 'Place the drained dal and powdered jaggery in a grinder. Grind in short bursts for 20–30 seconds into a coarse paste. Do not add any water. Or you can mash both together with a potato masher.',
          why: 'Grinding the jaggery and dal together mixes them evenly. Do not add water. It would make the paste too wet.',
          cue: 'The paste looks like a thick, coarse brown dough. You cannot see any whole dal grains.',
        },
        {
          title: 'Cook the hoorana until dry',
          text: 'Move the paste to a heavy kadai. Cook on medium-low heat for 8–10 minutes and stir all the time. Add the dry coconut and poppy seeds near the end. Keep cooking until the mixture is thick and dry and leaves the sides of the pan.',
          why: 'The paste stays raw until the water from the jaggery dries up. A dry hoorana is the secret of a holige that spreads out without leaking.',
          cue: 'A spoon pulled across the pan leaves a clear path. The mixture forms a ball when you gather it.',
        },
        {
          title: 'Add cardamom and cool',
          text: 'Switch off the heat and mix in the cardamom. Spread the mixture on a plate and let it cool to room temperature. Divide it into 10 equal balls (about 2 tablespoons each). Roll each one between your palms until it is smooth.',
          why: 'Warm hoorana makes the dough too soft. Then you cannot shape the balls at all.',
          cue: 'The balls are smooth and firm. They hold their shape and have no cracks.',
        },
        {
          title: 'Prepare the oil-soaked dough',
          text: 'Mix the maida, rava, turmeric and salt. Add warm water little by little and knead for 8–10 minutes into a very soft, sticky dough. Pour the oil over the dough and cover it. Rest it for at least 3 hours, or overnight. Before you use it, knead it gently once more in the oil.',
          why: 'The long rest in oil fully relaxes the gluten (the stretchy part of the flour). The oil also makes the dough slippery. So you can stretch it thin by hand and you do not need a rolling pin.',
          cue: 'The dough is very smooth and shiny. Pull a small piece, and it stretches into a thin sheet without tearing.',
        },
        {
          title: 'Stuff the holige',
          text: 'Take a ball of dough, a little smaller than the hoorana ball. Oil your fingers and flatten it into a 3-inch cup. Place a ball of hoorana in the middle. Bring the edges together over it and seal tightly. Press it flat between your palms.',
          why: 'A well-sealed ball stops the filling from coming out when you pat it flat.',
          cue: 'The stuffed ball is round and smooth. It has no tears, and no filling shows.',
        },
        {
          title: 'Pat the holige thin',
          text: 'Place the stuffed ball on the oiled banana leaf. With oiled fingers, pat it from the centre outward and turn the leaf as you go. Make a thin circle about 6–7 inches wide. Be gentle, because the dough is very soft. If it sticks, oil your fingers again.',
          why: 'Patting by hand is gentler than a rolling pin, and it keeps the filling evenly spread. The oiled surface stops the dough from sticking.',
          cue: 'The holige is a thin, even, round disc. You can faintly see the golden filling through the dough.',
        },
        {
          title: 'Roast with ghee',
          text: 'Heat the tava on medium heat. Turn the leaf over carefully, so that the holige lands on the tava. Then peel the leaf away. Cook for 1 minute, until small bubbles form on the surface. Turn it over with a thin spatula and cook the other side for another minute. Brush both sides with ghee.',
          why: 'Medium heat cooks the filling gently. A hot tava makes the thin dough brown before the inside is warm.',
          cue: 'Light brown spots appear on both sides. The edges are dry, and the holige smells of ghee and cardamom.',
        },
      ],
      offering:
        'It is offered to the deity first on Yugadi, Varamahalakshmi and Gowri–Ganesha festivals. It is served with ghee, sugar and a thin coconut milk.',
      ritual: [
        'Cook the holige after a ritual bath, in a clean kitchen. Keep the first one aside for the deity and do not taste it.',
        'On Yugadi, place the holige on a banana leaf at the household altar. Keep it beside the bevu-bella (neem and jaggery mixture), fruits and a small bowl of ghee.',
        'For Varamahalakshmi, place the holige before the decorated kalasha along with other sweets and fruits. Light a lamp and offer incense.',
        'To offer the naivedya, sprinkle water around the leaf, fold your hands and say the deity’s name. Keep the leaf in front of the deity for a few minutes while the aarti is performed.',
        'Give out the holige as prasad. Serve elders first, then children, then neighbours and guests. Many families give a holige to married women with tamboola (betel leaf, fruit, turmeric and kumkum).',
      ],
      serving:
        'Serve it warm with a big spoon of ghee. Add a bowl of thin sweetened coconut milk (haalu) or sugar. At Yugadi, serve holige together with bevu-bella, mango pachadi, kosambari, rice and saaru. Plan for 2–3 holiges for each adult.',
      storage:
        'Keep holige in a closed box lined with a cloth. They stay soft for 2 days at room temperature, and for 1 week in the fridge. Reheat them on a tava with ghee. The hoorana keeps for 5 days in the fridge. The oiled dough keeps overnight.',
      troubleshooting: [
        {
          problem: 'The dough is too sticky to pat out',
          fix: 'Use more oil on your fingers and rest the dough longer. A dough rested in oil for at least 3 hours is much easier to handle than a dough made the same day.',
        },
        {
          problem: 'The holige tears while patting',
          fix: 'The shell is too thin at the edges, or the filling is too wet. Pat from the centre outward with very light pressure. Cook the hoorana until it is dry.',
        },
        {
          problem: 'The holige is hard when cooled',
          fix: 'It was roasted for too long. Use medium heat and cook only until light brown spots form. Store it wrapped in a cloth while it is warm.',
        },
        {
          problem: 'The filling tastes raw or starchy',
          fix: 'The hoorana was not cooked long enough. Put it back in the pan. Cook until it is dry and smells of browned jaggery. Then cool it before you use it.',
        },
      ],
      variations: [
        'Kayi holige: in place of the dal, cook 2 cups of fresh grated coconut with 1 cup of jaggery until thick. Add cardamom. This holige is more moist and smells nicer.',
        'Toor dal holige: use 1 cup toor dal in place of chana dal. The filling is lighter and less sweet. It is popular in northern Karnataka.',
        'Wheat holige: for a healthier holige, knead 1.5 cups of whole-wheat flour with 2 tbsp of oil and rest it overnight.',
        'Sugar holige: use 3/4 cup of sugar in place of jaggery for a lighter colour. Some temples prefer this version.',
        'Vegan: use coconut oil to brush the holige. The recipe has no other animal ingredients.',
        'Jain-friendly: no onion, garlic or root vegetables. It is suitable as it is.',
      ],
      tips: [
        'The oil-soaked dough is stretchy. Pat the holige, don’t roll it.',
        'For kayi holige, replace the dal with 2 cups grated coconut cooked with jaggery.',
        'A rested dough is the key. Plan the holige a day ahead if you can.',
        'Use a very thin spatula to flip the holige. It breaks easily.',
      ],
      differs: 'Soft, thin, patted by hand on a leaf. Coconut or dal filling. Oil-soaked dough.',
    },
    {
      id: 'andhra-bobbatlu',
      region: 'Andhra Pradesh & Telangana',
      culture: 'Telugu households — Ugadi, Varalakshmi Vratam, Sankranti',
      title: 'Bobbatlu (Bakshalu / Polelu)',
      intro:
        'The Telugu bobbattu is thin and almost see-through. It has a soft sweet filling of chana dal and jaggery, or of toor dal. The dough is maida with oil, and it is rested. It is patted on a banana leaf. It is eaten with ghee or hot milk.',
      story:
        'Bobbatlu is the best-known sweet of Telugu festivals. Some districts also call it bakshalu or polelu. It is made for Ugadi, for Varalakshmi Vratam and for Sankranti. It is also made for weddings, where it is a sign of welcome to guests. A mother-in-law who makes soft, thin bobbatlu is seen as a good cook. The skill of patting them out on a banana leaf passes from one generation to the next.\n\nThe poornam (filling) is made from chana dal and jaggery. Some households use toor dal for a lighter sweetness, or mix a little grated coconut into the filling. A pinch of dry ginger powder is a special Telugu touch. It lifts the sweetness and helps digestion. The dough is a mixture of maida, a little fine rava and plenty of oil. It is kneaded very soft and rested for two or more hours. The rest is very important. The dough takes in the oil and becomes very stretchy. It can then be stretched into a very thin sheet around the filling.\n\nBobbatlu are not rolled. A ball of stuffed dough is placed on an oiled banana leaf and patted with the fingers into a thin disc. Then it is lifted and laid on a hot tava. This flatbread is thinner and paler than Maharashtra’s puran poli, and it has more ghee. Telugu families often eat it with a spoon of ghee and a cup of hot milk. Some crumble it into milk and eat it as a sweet dish.',
      serves: '10 bobbatlu',
      prep: '40 min + 2 hrs resting',
      cook: '30 min',
      equipment: [
        'Pressure cooker — to cook the chana dal until it is soft but still whole.',
        'Heavy-bottomed kadai — to cook the poornam dry and stir it without burning.',
        'Banana leaf or oiled plastic sheet — a banana leaf gives the traditional pattern and stops sticking. Wipe it and oil it lightly before use.',
        'Flat tava — an iron or non-stick one, heated to medium.',
        'Thin steel spatula — to lift and flip the bobbattu, which breaks easily.',
      ],
      ingredients: [
        {
          group: 'Filling (poornam)',
          items: [
            '1 cup (200 g) chana dal — washed and soaked 30 minutes. Split chana dal gives the nutty, traditional taste.',
            '1 cup (200 g) grated jaggery — choose clean light jaggery. Dark jaggery makes the filling taste bitter.',
            '1/2 tsp (1 g) cardamom powder — freshly ground for a strong smell.',
            '1/4 tsp dry ginger powder (sonti) — optional, but it gives the clear Telugu taste and helps digestion.',
            '2 tsp (10 g) ghee — for a shiny filling that does not stick.',
          ],
        },
        {
          group: 'Dough',
          items: [
            '1.5 cups (200 g) maida — sifted, for a smooth dough.',
            '1 tbsp (10 g) fine rava — makes the edges a little crisp.',
            '4 tbsp (60 ml) oil, plus 1/4 cup (60 ml) for resting — the dough rests fully covered in oil. Use a light oil such as sesame or sunflower.',
            'A pinch of salt and turmeric — salt balances the sweetness and turmeric gives a pale gold colour.',
            'Water as needed — about 1/2 cup (120 ml). Warm water makes a softer dough.',
            'Ghee for roasting — 3 tbsp. Brush it over each bobbattu as it cooks.',
          ],
        },
      ],
      mise: [
        'Mix and knead the dough 2 hours before cooking. Cover it with oil so that it does not dry.',
        'Cook the chana dal and drain it well. Then let it cool.',
        'Cut banana leaf squares about 9 inches wide and wipe them with a damp cloth.',
        'Keep a bowl of oil, the leaf, a thin spatula and the heated tava ready.',
        'Measure and mix the spices. Then you can add them as soon as the filling is dry.',
      ],
      method: [
        {
          title: 'Cook the chana dal',
          text: 'Soak the dal for 30 minutes and drain it. Pressure-cook it with 2.5 cups of water for 3 whistles. When the pressure drops, drain the dal fully in a colander (a bowl with holes) for 10 minutes. Keep the cooking water to use in a rasam or sambar.',
          why: 'Well-drained dal means the filling is not wet and the bobbattu does not tear.',
          cue: 'The dal is soft but holds its shape. You see no water collecting in the colander.',
        },
        {
          title: 'Grind to a coarse paste',
          text: 'Place the drained dal in a mixer or grinder. Grind in short bursts for a few seconds, without any water, until you get a coarse, crumbly paste. Move it to a heavy kadai.',
          why: 'A coarse paste cooks evenly with jaggery. It gives the filling a pleasant, slightly grainy feel and not a pasty one.',
          cue: 'The dal looks like crumbly coarse flour, not a smooth paste.',
        },
        {
          title: 'Cook the poornam',
          text: 'Add the grated jaggery to the dal. Cook on medium-low heat for 10–12 minutes and stir all the time. The jaggery will melt and make the mixture wet. Then it will slowly thicken. Go on until the lump is dry and leaves the pan, and you smell browned jaggery.',
          why: 'The water must dry up. Only then can you stuff the filling and pat it thin.',
          cue: 'The mixture forms a firm ball when you gather it. The spoon leaves a clear line behind it.',
        },
        {
          title: 'Season and shape the filling',
          text: 'Mix in the cardamom, dry ginger and ghee. Let the mixture cool. Then divide it into 10 equal balls, each about the size of a small lemon. Roll them smooth with your palms.',
          why: 'Cooling makes the filling firm. A cool filling does not melt the dough when you stuff it.',
          cue: 'The balls are smooth and hold together without crumbling.',
        },
        {
          title: 'Make and rest the dough',
          text: 'Mix the maida, rava, salt and turmeric. Add 4 tbsp oil. Add warm water, a little at a time, and knead for 10 minutes into a very soft, smooth dough. Pour 1/4 cup of oil over it. Cover it and rest it for at least 2 hours.',
          why: 'The oil softens the gluten (the stretchy part of the flour). Then the dough stretches as thin as a skin around the filling and does not tear.',
          cue: 'The dough is soft, shiny and almost stretchy like rubber. A small piece stretches into a see-through sheet.',
        },
        {
          title: 'Stuff the dough',
          text: 'Take a lemon-sized ball of dough. Flatten it with oiled fingers into a 3-inch disc. Place a ball of poornam in the centre. Pull the edges up and over the filling and seal them. Pinch off the extra dough. Flatten the ball a little between your palms.',
          why: 'The dough should cover the filling fully. Any gap becomes a leak when you flatten the bobbattu.',
          cue: 'The stuffed ball is smooth and round with no tears.',
        },
        {
          title: 'Pat the bobbattu thin',
          text: 'Put the stuffed ball on an oiled banana leaf. With oiled fingers, pat it gently from the centre outward and turn the leaf as you work. Stop when you have a thin circle of about 7 inches. Keep your fingers oiled all the time, and do not hurry.',
          why: 'Patting spreads the filling evenly. It makes the bobbattu as thin as it should be without breaking the shell.',
          cue: 'The disc is even and almost see-through at the edges. The golden filling shows faintly through the dough.',
        },
        {
          title: 'Cook on the tava',
          text: 'Heat the tava on medium heat. Lift the leaf and turn it over, so that the bobbattu falls on the tava. Peel the leaf off. Cook for about 1 minute and pour a little ghee on it. Flip it with a thin spatula and cook the other side for another minute. It should be pale golden brown with lighter spots.',
          why: 'Medium heat dries the surface a little, so the bobbattu stays soft but is not raw. Flipping it only once keeps it soft.',
          cue: 'The bobbattu has light brown spots. It is soft to touch and smells of ghee and cardamom.',
        },
      ],
      offering:
        'It is offered at Ugadi and Varalakshmi Vratam with payasam and pulihora. At Sankranti it is given to the guests.',
      ritual: [
        'Make the bobbatlu after a bath, in a clean kitchen. Keep the first one for the deity and do not taste it.',
        'Arrange the bobbatlu on a banana leaf in front of the deity, with a bowl of ghee, payasam, pulihora and fruit. Place a whole coconut and betel leaves beside them.',
        'Light a lamp and incense. To offer the naivedya, sprinkle water around the leaf and fold your hands. Say the deity’s name, or say the prayer your family follows.',
        'Keep the offering in front of the deity during the aarti. Then remove it and serve it as prasad.',
        'At Varalakshmi Vratam, give bobbatlu with tamboolam (betel leaf, areca nut, turmeric, kumkum, fruit) to the married women who visit.',
      ],
      serving:
        'Serve bobbatlu warm and brushed with ghee. Serve them with a cup of hot milk or a bowl of thin sweetened coconut milk. At festivals they are part of a bigger meal with pulihora, payasam, vada and gutti vankaya curry. Plan for 2 for each adult.',
      storage:
        'Keep bobbatlu in a closed steel box lined with a cloth. They stay soft for 2–3 days at room temperature. You can keep them in the fridge for up to 5 days. Reheat them on a tava with a little ghee. The poornam can stay in the fridge for 1 week.',
      troubleshooting: [
        {
          problem: 'The bobbattu is hard and dry',
          fix: 'The dough did not rest long enough, or the heat was too high. Rest it in oil for 2+ hours and cook on medium heat. Wrap warm bobbatlu in a cloth, so that the steam keeps them soft.',
        },
        {
          problem: 'The filling squeezes out through the dough',
          fix: 'The shell is too thin or the filling is too wet. Use a thicker layer of dough at the place where you seal it. Cook the filling until it is fully dry.',
        },
        {
          problem: 'The dough sticks to the banana leaf',
          fix: 'The leaf or your fingers did not have enough oil. Oil both well. Wipe the leaf dry before you oil it.',
        },
        {
          problem: 'The bobbattu tears when flipped',
          fix: 'Use a thin metal spatula and flip quickly in one move. Make sure the first side is lightly cooked and dry before you turn it.',
        },
      ],
      variations: [
        'Toor dal bobbatlu: use toor dal instead of chana dal. The filling is milder and less nutty.',
        'Coconut bobbatlu (kobbari bobbatlu): in place of the dal, cook 2 cups of freshly grated coconut with 1 cup of jaggery. This version is moist and smells nice.',
        'Poornam boorelu: do not make a flatbread. Shape the same filling into balls, dip them in a rice-and-urad batter and deep-fry them. This is a Telugu festival favourite.',
        'Sugar bobbatlu: use 3/4 cup of sugar in place of jaggery for a lighter colour.',
        'Vegan: use coconut oil in place of the ghee, both in the filling and for roasting.',
        'Jain-friendly: the recipe has no onion, garlic or root vegetables.',
      ],
      tips: [
        'Don’t knead the dough with force. It should be as soft as an earlobe.',
        'The poli stays soft for a day when it is wrapped in cloth.',
        'Use plenty of oil on your fingers and the leaf. The soft dough needs it.',
        'Use a thin metal spatula. A thick one tears the bobbattu, which breaks easily.',
      ],
      differs: 'Thin and see-through. Maida only. A taste of ghee and dry ginger.',
    },
    {
      id: 'gujarat-vedmi',
      region: 'Gujarat',
      culture: 'Gujarati Vaishnava and Jain households',
      title: 'Vedmi / Puran Poli',
      intro:
        'Gujarat’s puran poli uses toor dal and is less sweet, with nutmeg and cardamom. The dough is wheat with a little maida and a lot of ghee. It is served at festivals and weddings with a hot kadhi.',
      story:
        'In Gujarat, the stuffed sweet roti is called vedmi (also vedhmi or puranpoli). It is one of the most important festival foods of the Gujarati kitchen. It is made on Janmashtami, on Dussehra and during the month of Shravan. It is also made at weddings, thread ceremonies and family celebrations. In a Gujarati festival thali, vedmi is often the main item. A bowl of hot, sweet-sour kadhi and a spoonful of ghee come with it.\n\nTwo things make Gujarati vedmi different from the Maharashtrian and Karnataka versions. First, the filling is made from toor dal (arhar dal) and not chana dal. This gives a lighter, creamier filling with a milder taste. Second, it is usually less sweet. Many Gujarati cooks use a mixture of jaggery and sugar, or only sugar. They add plenty of nutmeg and cardamom.\n\nThe dough is also different. It is mostly whole-wheat flour with a smaller amount of maida. A lot of ghee is worked into it, and this ghee is called moyan. It makes the poli rich, soft and a little flaky. Because of the ghee, the poli is eaten without any extra topping, but a spoon of ghee is always offered. Many Gujarati families are vegetarian Vaishnavas or Jains. So the vedmi has no onion, garlic or root vegetable, and it is made with very great care for cleanliness.',
      serves: '8 polis',
      prep: '35 min',
      cook: '30 min',
      equipment: [
        'Pressure cooker — to cook the toor dal until very soft.',
        'Heavy-bottomed pan — to cook the filling dry and stir it easily.',
        'Rolling pin and board — a thin pin gives you more control and a thin vedmi.',
        'Two oiled plastic sheets (or parchment) — roll between them to stop sticking and to keep the shell whole.',
        'Iron tava — to roast with ghee on medium heat.',
      ],
      ingredients: [
        {
          group: 'Filling',
          items: [
            '1 cup (200 g) toor dal — washed well. Choose unpolished toor dal for a better smell.',
            '1 cup (200 g) grated jaggery, or 3/4 cup (150 g) sugar — jaggery gives a darker colour and a deeper taste. Sugar gives a lighter, milder filling. Many families use half and half.',
            '1/2 tsp (1 g) cardamom powder — freshly ground, so that it smells nice.',
            '1/2 tsp (1 g) nutmeg powder — a must for the Gujarati taste.',
            '2 tsp (10 g) ghee — for richness and shine.',
          ],
        },
        {
          group: 'Dough',
          items: [
            '1.5 cups (190 g) whole-wheat flour — fine atta gives a soft dough.',
            '1/2 cup (65 g) maida — makes the dough lighter, so the vedmi is soft.',
            '3 tbsp (45 g) ghee (moyan) — rubbed into the flour until it looks like breadcrumbs. This makes the poli soft and flaky.',
            'A pinch of salt — balances the sweetness.',
            'Warm water to knead — about 1/2 cup (120 ml). Add it little by little.',
            'Ghee for roasting and serving — about 4 tbsp.',
          ],
        },
      ],
      mise: [
        'Wash the toor dal 2–3 times. Pressure-cook it with 3 cups of water for 3 whistles, until very soft.',
        'Make the dough and rest it for 30 minutes under a damp cloth.',
        'Grate the jaggery fine, or powder the sugar.',
        'Grind the cardamom and grate the nutmeg fresh.',
        'Cut two plastic sheets or butter paper squares for rolling.',
      ],
      method: [
        {
          title: 'Cook and drain the toor dal',
          text: 'Pressure-cook the washed toor dal with 3 cups of water and a pinch of turmeric for 3 whistles. After the pressure drops, drain the dal in a colander (a bowl with holes) for 10 minutes. Save the water for kadhi or dal. Press the dal gently to remove any water that is left.',
          why: 'Toor dal holds more water than chana dal, so you must drain it well. A wet filling makes the vedmi tear.',
          cue: 'The dal mashes easily with a spoon. No water comes out when you press it.',
        },
        {
          title: 'Cook the filling dry',
          text: 'Place the drained dal and jaggery (or sugar) in a heavy pan. Cook on medium-low heat and stir all the time for 8–10 minutes. Stop when the mixture becomes dry and leaves the sides of the pan. Be patient. The sugar first turns to liquid, and then the mixture takes it in again.',
          why: 'The melted sugar gives out water. This step dries that water, so that you can roll the filling inside the dough.',
          cue: 'A spoon pulled through the mixture leaves a clear path. The whole lump moves as a single ball.',
        },
        {
          title: 'Flavour and mash the filling',
          text: 'Switch off the heat. Stir in the cardamom, nutmeg and ghee. Mash the mixture with a potato masher until it is smooth and no whole grains are left. Cool it fully and divide it into 8 equal balls.',
          why: 'The spices go in at the end, so that they keep their smell. Mashing gives a smooth filling that spreads evenly.',
          cue: 'The filling is smooth and thick. It rolls into a ball without sticking to your palm.',
        },
        {
          title: 'Make the dough',
          text: 'Mix the whole-wheat flour, maida and salt. Rub in the ghee with your fingertips for 2–3 minutes. The mixture should look like breadcrumbs and hold together when you squeeze it. Add warm water little by little and knead into a smooth, soft dough. Rest it for 30 minutes.',
          why: 'Rubbing in the ghee coats the flour. This makes the poli soft and flaky, not chewy.',
          cue: 'The dough is soft and smooth. It springs back slowly when you press it, and it does not stick to your hands.',
        },
        {
          title: 'Stuff the dough',
          text: 'Divide the dough into 8 balls, each slightly smaller than a filling ball. Flatten a dough ball into a cup. Place a filling ball in the centre and pull the edges together over it. Seal it and pinch off the extra dough. Flatten it gently between your palms.',
          why: 'A smaller dough ball keeps the shell thin. Sealing stops the filling from leaking.',
          cue: 'The stuffed ball is round and smooth with no cracks.',
        },
        {
          title: 'Roll the vedmi',
          text: 'Place the stuffed ball between two lightly oiled plastic sheets, or on a floured board. Roll gently from the centre outward into a 6-inch circle. Press evenly and turn the sheet as you go. If it sticks, dust it lightly with wheat flour.',
          why: 'Rolling between oiled sheets stops sticking and protects the thin shell, which breaks easily.',
          cue: 'The vedmi is a thin, even circle with no tears. You can just see the golden filling.',
        },
        {
          title: 'Roast with ghee',
          text: 'Heat the tava on medium heat. Peel off the top sheet and lay the vedmi on the tava. Then peel off the bottom sheet. Cook for 1 minute, flip it, and brush it with ghee. Flip once more and cook until both sides are golden brown with darker spots. This takes about 3 minutes in all.',
          why: 'Medium heat cooks the filling fully and makes the surface gently crisp. Ghee gives taste and keeps the vedmi soft.',
          cue: 'Golden spots appear on both sides. The edges look dry, and the vedmi smells of ghee and cardamom.',
        },
      ],
      offering:
        'It is offered to the deity with ghee during Janmashtami, Dussehra and Shravan. The sweet–sour meal follows the offering.',
      ritual: [
        'Make the vedmi only after a bath, in a clean kitchen. Keep the first one aside for the deity before anyone in the family tastes it.',
        'Arrange the vedmi on a clean plate with a bowl of ghee and other sweets. Place it in front of the household deity (for Janmashtami, in front of Bal Krishna).',
        'Light the lamp and incense. To offer the naivedya, sprinkle water around the plate, fold your hands and say the deity’s name.',
        'Keep the plate in front of the deity for a few minutes while the aarti is performed.',
        'Give the vedmi to the family as prasad, starting with the elders. Share it with neighbours and guests.',
      ],
      serving:
        'Serve vedmi hot with a spoon of ghee and a bowl of hot Gujarati kadhi. Serve dal-bhaat, shaak, farsan and papad with it. It is often eaten as part of the main meal and not as a separate sweet dish. Plan for 2 for each adult.',
      storage:
        'Vedmi keeps well for 2 days at room temperature in a covered container. It keeps for 5 days in the fridge. Reheat it on a tava with a little ghee. The filling can stay in the fridge for 1 week.',
      troubleshooting: [
        {
          problem: 'The vedmi breaks while rolling',
          fix: 'The filling is too wet or the dough is too dry. Cook the filling until it is fully dry. Add a spoon more of warm water to the dough. Roll between oiled sheets.',
        },
        {
          problem: 'The vedmi is too sweet',
          fix: 'Next time, use only 3/4 cup of jaggery or sugar. Use a little more nutmeg and cardamom to balance the taste.',
        },
        {
          problem: 'The vedmi is hard and dry',
          fix: 'The dough needed more ghee, or the heat was too high. Rub in the full 3 tbsp of ghee and cook on medium heat. Wrap the vedmi in a cloth after roasting.',
        },
        {
          problem: 'The filling sticks to the pan',
          fix: 'Stir all the time with a flat spoon and lower the heat. Use a heavy-bottomed pan.',
        },
      ],
      variations: [
        'Chana dal vedmi: use chana dal instead. The filling is nuttier and closer to the Maharashtrian style.',
        'Sugar vedmi: use only sugar for a lighter, pale filling.',
        'Dry-fruit vedmi: mix 2 tbsp of chopped almonds and cashews into the filling.',
        'Whole-wheat only: leave out the maida and use 2 cups of whole-wheat flour with 3 tbsp of ghee.',
        'Vegan: use coconut oil in place of ghee in the dough and for roasting.',
        'Jain-friendly: the recipe has no onion, garlic or root vegetables. It is suitable as it is.',
      ],
      tips: [
        'Roll the poli between two oiled sheets of plastic. This makes it thin and even.',
        'The ghee in the dough is what makes the vedmi soft. Do not use less.',
        'Toor dal must be drained very well. Do not skip that step.',
        'Serve it hot, with kadhi, for the true Gujarati taste.',
      ],
      differs: 'Toor dal. Wheat-ghee dough. Served with kadhi.',
    },
  ],
}

export default recipe
