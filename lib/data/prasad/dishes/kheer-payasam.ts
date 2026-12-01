import type { PrasadRecipe } from '../types'

const recipe: PrasadRecipe = {
  id: 'kheer-payasam',
  name: 'Kheer & Payasam',
  alsoCalled: 'Payesh · Payasa · Pradhaman · Khiri · खीर',
  category: 'Sweet',
  summary: 'A pudding of milk and rice (or rice flakes, or vermicelli). It is the most common festival prasad in India.',
  meaning:
    'The idea is the same, but there are six different dishes. In the North, kheer is rice cooked for a long time in full-fat milk, until the milk itself turns creamy. In Bengal, payesh is made with tiny Gobindobhog rice that smells nice, and with bay leaf. In winter it also has nolen gur, the smoky date-palm jaggery. In Kerala, ada pradhaman is a jaggery pudding of rice flakes. It is cooked in coconut milk pressed three times from the coconut, with no dairy milk at all. In Tamil Nadu, paal payasam is cooked very slowly, until the milk turns brown and sweet and becomes a pale rose-gold. Odisha cooks khiri from the first rice of the harvest. Buddhist pilgrims at Bodh Gaya make again the plain milk-rice that the village girl Sujata offered before the Enlightenment. The meaning stays the same everywhere. Milk and rice are the first pure foods. So a pudding made of both is what a family offers when it wants to say thank you. Sharad Purnima kheer is left under the moon. Onam’s pradhaman is the last dish of the sadya. Many families make kheer the first sweet of any new beginning.',
  variants: [
    // ───────────────────────────── NORTH INDIA ─────────────────────────────
    {
      id: 'north-sharad-purnima',
      region: 'North India',
      culture: 'Vaishnava households — Sharad Purnima, Dev Uthani, Diwali',
      title: 'Chandra-Amrit Kheer (Sharad Purnima kheer)',
      intro:
        'Rice is cooked for a long time in full-fat milk until it is creamy. It is flavoured with cardamom and saffron. On Sharad Purnima night it is placed under the full moon. Tradition says the moonlight turns it to amrit.',
      story:
        'Sharad Purnima is the full moon of the month of Ashwin (October). People believe that on this night the moon shines with all sixteen of its phases, and that its rays carry healing power. Families across Uttar Pradesh, Rajasthan, Madhya Pradesh, Bihar and Gujarat cook a large pot of kheer in the evening. They cover it with a thin cloth and leave it on a roof, balcony or courtyard. The moonlight falls on it there all night. It is said that Krishna performed the Maha Raas with the gopis on this night. It is also said that Lakshmi walks the earth on this night and asks “Ko jagarti?”. This means: who is awake?',
      // second and third paragraphs follow
      serves: '6–8 servings',
      prep: '10 min (+ 30 min soaking)',
      cook: '55 min, then overnight in moonlight',
      equipment: [
        'Heavy-bottomed pot or kadai, 3–4 litre — a thick base spreads the heat. Then the milk does not stick and turn brown at the bottom',
        'Long flat-edged wooden or steel spoon — you can scrape the base and sides cleanly with it. Scraping is the main work in making kheer',
        'Fine muslin or a clean thin cotton cloth — keeps insects out while the kheer sits under the moon. Moonlight and air still pass through it',
        'Small steel bowl for soaking saffron — saffron gives its colour best in a little warm milk. It does not work as well when you add it dry',
      ],
      ingredients: [
        {
          group: 'For the kheer',
          items: [
            '1.5 litres full-fat milk — buffalo milk gives the creamiest kheer, but full-cream cow milk also works well. Do not use toned milk. It will not thicken',
            '1/4 cup (50 g) basmati or any aromatic short-grain rice — broken basmati is traditional. It melts into the milk and makes it thick',
            '1 tbsp ghee — coats the rice grains so that they stay separate. It also gives a light nutty taste',
            '1/2 cup (100 g) sugar, or to taste — add it late. Sugar added early makes the rice take longer to turn soft',
            '1/2 tsp freshly ground green cardamom — grind the seeds just before you use them. Ready-made powder loses its smell quickly',
          ],
        },
        {
          group: 'For flavour and finish',
          items: [
            '10–12 saffron strands soaked in 2 tbsp warm milk — gives the light golden colour and the well-known festival smell',
            '2 tbsp blanched, sliced almonds — blanching (soaking in hot water) takes off the bitter skin and keeps the slices pale',
            '1 tbsp chironji or pistachios, chopped — chironji (charoli) is the classic kheer nut of North India. Pistachios are a good replacement',
            '1 tbsp raisins — they turn soft in the hot kheer and give small bites of sweetness',
            '1 tsp rose water or 2 drops kewra (optional) — add it after you take the pot off the heat, so that the nice smell does not cook away',
          ],
        },
      ],
      mise: [
        'Wash the rice in two or three changes of water, until the water is nearly clear. Then soak it in clean water for 30 minutes and drain it well. Soaking makes the grain soft, so it cooks evenly and breaks down into the milk.',
        'Blanch the almonds: keep them in hot water for 5 minutes. Then slip off the skins and cut the almonds into thin slices.',
        'Soak the saffron in warm milk in a small bowl. Leave it near the stove so that the colour comes out while you cook.',
        'Rinse the cooking pot with cold water and leave it wet. A thin layer of water on the base means the milk sticks less when you first pour it in.',
        'Choose the place for the moonlight: a clear roof, balcony or courtyard. Clean the spot. Keep the muslin ready, with a heavy plate or ladle to hold it down against the wind.',
      ],
      method: [
        {
          title: 'Fry the rice in ghee',
          text:
            'Heat the ghee in the rinsed heavy pot on low heat. Add the drained rice and stir gently for two minutes. The grains should look a little cloudy and smell lightly of toasted nuts. Do not let them turn brown. You only want a light coating of ghee.',
          why: 'Grains coated in ghee take in milk more evenly and do not stick together into a paste. The gentle toasting also removes any raw, starchy smell.',
          cue: 'The rice changes from see-through to chalky white, and you smell something sweet and nutty. The rice takes no other colour.',
        },
        {
          title: 'Add the milk and bring it up slowly',
          text:
            'Pour in the milk and raise the heat to medium. Stir about once every minute until the milk comes to a gentle boil, about 8–10 minutes. As soon as the first bubbles rise, turn the heat to low. Never leave the pot alone at this stage. Milk froths up and flows over very quickly.',
          why: 'When the milk heats slowly, the proteins in it do not burn on the base. A skin also forms on top. You can stir this skin back in, and it makes the kheer thick.',
          cue: 'Small bubbles appear around the edge of the pot, and a thin film of cream starts to form on top. The milk smells sweet and lightly cooked, never burnt.',
        },
        {
          title: 'Simmer patiently, scraping as you go',
          text:
            'Keep the heat low so that the milk only just bubbles. This is called simmering. Every 3–4 minutes, scrape the creamy layer from the sides and base back into the milk. Carry on for 40–45 minutes. The milk will slowly reduce by about a third. The rice will swell, and the colour will change from white to a pale ivory.',
          why: 'Scraping the cooked milk solids back in is what makes kheer thick and rich. If you rush it on high heat, you get a thin, watery pudding and a burnt base.',
          cue: 'Press a grain of rice between your finger and thumb. It should mash easily. The kheer coats the back of the spoon in a thin, creamy layer.',
        },
        {
          title: 'Crush a few grains to thicken',
          text:
            'When the rice is soft, press the back of your spoon against the side of the pot. Crush a spoonful of rice grains into the milk. Do this 5–6 times around the pot. This lets out starch from the rice. Simmer for 3–4 minutes more.',
          why: 'A little starch makes the kheer smooth and thick. You do not need to add flour or condensed milk, which do not belong in a prasad.',
          cue: 'The kheer looks clearly thicker and less see-through. When you drag the spoon across the base, it leaves a line for a moment.',
        },
        {
          title: 'Add the sugar and cardamom',
          text:
            'Add the sugar in two parts. Stir after each part until it melts. The kheer will become thinner again for a minute. This is normal. Add the cardamom powder and simmer for another 5 minutes. Stir often so that the sugar does not stick to the base.',
          why: 'Sugar pulls water out of rice grains. If you add it before they are soft, the rice stays hard in the middle. Adding it at the end also lets you judge the sweetness correctly.',
          cue: 'When you lift a spoonful, you see no grains of sugar. The kheer pours slowly from the spoon like a ribbon.',
        },
        {
          title: 'Fold in the saffron and the nuts',
          text:
            'Switch off the heat. Stir in the saffron with the milk it was soaked in. Then gently mix in the sliced almonds, the chironji or pistachios, and the raisins. Add the rose water or kewra last, only a few drops, and stir once.',
          why: 'Saffron and rose water have a gentle smell. Boiling would make it weak. Off the heat, they give their smell to the kheer and it does not cook away.',
          cue: 'The kheer turns a soft golden-ivory colour. The room smells of saffron and cardamom.',
        },
        {
          title: 'Cool completely before the moon',
          text:
            'Let the kheer cool in the pot without a lid. Stir it every ten minutes, until it is just warm to the touch, about 45 minutes. Pour it into a clean steel or brass vessel and cover it with the thin muslin. Then carry it to the place in the moonlight.',
          why: 'If you cover hot kheer, steam turns to water on the cloth and drips back. This spoils the texture, and the kheer does not keep as long. Stirring while it cools stops a thick skin from forming.',
          cue: 'The kheer is thick, but you can still pour it. No steam rises from the top when you lift the cloth.',
        },
        {
          title: 'Place it under the moon and keep vigil',
          text:
            'Put the vessel where the moonlight falls on it directly. Put weights on the edges of the muslin against the wind. Leave it untouched through the night. Many families stay awake and sing devotional songs. This practice gives the night its name, jagran. Bring the kheer in before sunrise.',
          why: 'The moonlight is the whole purpose of the offering. Tradition asks for a thin cloth and a vessel open to the sky. The cloth also keeps the food safe.',
          cue: 'By dawn the kheer is fully cool and a thin skin has formed. Stir the skin back in before serving.',
        },
      ],
      offering:
        'It is offered to Lakshmi and Krishna on Sharad Purnima, and eaten after it has sat in the moonlight. Families usually take the first spoonful at dawn. Some take it at moonrise, if the kheer has cooled enough.',
      ritual: [
        'After sunset, clean the spot where the deity’s image or picture is kept. Light a ghee lamp and offer fresh flowers and a few tulsi leaves. Offer the freshly cooked kheer in a small bowl to Lakshmi and to Krishna (or Vishnu). Pray for the health and prosperity of the household.',
        'Many households stay awake through the night. They sing bhajans, chant the names of Lakshmi or Krishna, or read the story of the Maha Raas. People understand the question “who is awake?” as a call to the family to stay alert and thankful.',
        'Place the kheer where the moonlight can reach it, covered with a thin cloth. Some families also keep a needle and a fine thread beside it. They thread the needle by moonlight, for the sake of good eyesight. This is a folk custom, and it differs from house to house.',
        'At dawn, or after a short rest, bring the kheer in. Offer a little to the deity again. Then give a spoonful to every member of the household and to the neighbours. Receive it in the right palm, with respect.',
        'By tradition, elders eat first from the moonlit kheer, and children get theirs next. The leftover kheer is finished the same day.',
      ],
      serving:
        'Serve it in small steel or earthen bowls, lightly warm or at room temperature. Put a few thin slices of nuts on top. In many families it is eaten with puri on the morning of Sharad Purnima. Nothing sour or salty is served with it. A portion of 3–4 tablespoons per person is plenty, because it is rich.',
      storage:
        'The kheer has milk in it, so finish it within a day. If you must keep it, put it in the fridge after the night vigil and eat it within 24 hours. It becomes thick when cold. Add a little warm milk to make it thinner before serving.',
      troubleshooting: [
        {
          problem: 'The kheer has brown specks and a burnt smell.',
          fix: 'The heat was too high, or you did not scrape the base. Do not stir the burnt bits in. Pour the good kheer carefully into a fresh pot and leave the burnt layer behind. Finish cooking on low heat.',
        },
        {
          problem: 'The kheer is thin and watery even after an hour.',
          fix: 'Either the milk was low-fat, or the heat was too low to reduce it. Raise the heat to medium for 10 minutes and stir all the time. Crush a few more grains of rice to make it thick.',
        },
        {
          problem: 'The rice is still hard but the milk has become thick.',
          fix: 'The rice was not soaked, or the sugar went in too early. Add 1/2 cup hot milk. Cover and simmer on the lowest heat until the grains turn soft. Add more sugar only at the end.',
        },
        {
          problem: 'A tough skin forms on top as it cools.',
          fix: 'Stir every ten minutes while it cools. Cover it only when it is lukewarm. If a skin forms, lift it off gently or whisk it into the kheer with a spoon.',
        },
      ],
      variations: [
        'Some Rajasthani and Gujarati families add a spoon of khoya or thickened condensed milk to make it richer. The plain milk version given here is the more traditional temple style.',
        'For a vrat (fasting) version, use 1/4 cup samak (barnyard millet) or soaked sabudana in place of the rice. Make it without rock salt. Leave out the raisins if your fast does not allow dried fruit.',
        'To use less sugar, replace half of it with grated jaggery. Add the jaggery after the kheer has cooled a little, so that the milk does not split.',
        'For a vegan household kheer, use thick coconut milk and add a little more rice. But this is not the traditional Sharad Purnima version.',
        'Jain households cook this without onion or garlic, as it is here. They usually finish the kheer before sunset on the next day.',
      ],
      tips: [
        'The long, slow simmer is what makes the kheer rich. Plan for 90 minutes in all and do not hurry it.',
        'A pinch of cardamom is better than a spoonful. Its smell should stay in the background and not be the main taste.',
        'You may have no moonlight on the day, because of cloud or rain, or because you live in a flat in a building. Then cook and offer the kheer the same way and serve it fresh. The prayer and the intention stay the same.',
      ],
      differs: 'Lots of milk, basmati rice and saffron. Kept out in moonlight.',
    },

    // ───────────────────────────── BENGAL ─────────────────────────────
    {
      id: 'bengal-payesh',
      region: 'West Bengal',
      culture: 'Bengali households — Durga Puja, Lakshmi Puja, Poila Boishakh',
      title: 'Payesh (Gobindobhog payesh)',
      intro:
        'Bengal’s payesh is made with Gobindobhog rice, bay leaves and cardamom. This rice is small and sticky, and it smells nice. In winter the payesh is sweetened with nolen gur (date-palm jaggery). At other times sugar is used.',
      story:
        'The Bengali word payesh comes from the Sanskrit payasa, which means “made of milk”. No Bengali celebration is complete without it. A bowl of payesh marks a child’s first rice-eating ceremony (annaprashan). A birthday begins with it. On Durga Puja, the bhog is the holy meal offered to the goddess. It ends with a spoon of payesh after the khichuri and labra. Payesh is the last dish of nearly every Bengali feast.\n\nTwo things make it special. The first is Gobindobhog. It is a small, short-grained white rice that smells nice, grown in the Bardhaman and Hooghly districts. It is sticky when cooked and smells lightly of ghee. It is used for payesh and for bhog khichuri. The second is nolen gur. This is the dark, nice-smelling jaggery made from date-palm sap in the cold months of Poush and Magh. A winter payesh sweetened with nolen gur tastes of caramel and smoke. People count it among the great seasonal joys of Bengal.\n\nBengali cooks keep the payesh a little thinner and more runny than the north Indian kheer. They flavour it with just a bay leaf (tejpata) and a few cardamom pods. Nuts and raisins are optional, and are always used in small amounts. This is the version offered to Durga on Ashtami and Dashami, and to Lakshmi at Kojagori Lakshmi Puja.',
      serves: '6 servings',
      prep: '10 min',
      cook: '50 min',
      equipment: [
        'Heavy-bottomed deep pot, 3 litre — Bengali payesh is stirred from the base often, and a thick bottom stops it from burning',
        'Wooden spoon with a flat edge — scrapes the base and sides without scratching the pan',
        'Small frying pan — to fry the cashews and raisins in ghee separately, so that they stay crisp and golden',
        'Fine strainer — in winter, to strain the nolen gur if it has bits of palm fibre or crystals',
      ],
      ingredients: [
        {
          group: 'For the payesh',
          items: [
            '1.25 litres full-fat milk — cow milk is the usual choice. Boil it once and cool it a little before you add gur, so that it does not split',
            '1/4 cup (50 g) Gobindobhog rice — short and sticky, and it smells nice. If you cannot get it, use kalijira or any short-grain aromatic rice. Never use long-grain basmati',
            '1 tsp ghee — only a small amount, to coat the rice and bring out its smell',
            '1 bay leaf (tejpata) — the Indian bay leaf, which smells like cinnamon. It gives Bengali payesh its special flavour',
            '2 green cardamom pods — crushed lightly, so that the seeds can give their oil to the milk',
          ],
        },
        {
          group: 'For sweetening and finish',
          items: [
            '1/3 cup (65 g) sugar, or 1/2 cup (about 100 g) nolen gur — use the gur only in winter. Add either one at the end of cooking',
            '1 tbsp cashews and 1 tbsp raisins — each fried in ghee for a few seconds. They give a toasted bite next to the soft pudding',
            '1 tsp ghee for frying the nuts — pure desi ghee is traditional',
          ],
        },
      ],
      mise: [
        'Wash the Gobindobhog rice gently and drain it fully. Spread it on a plate for 15 minutes. Rice that is a little dry takes in milk without turning to mush, and it keeps its nice smell.',
        'Break the cashews in halves. Wash the raisins and pat them dry, so that they do not splutter in the ghee.',
        'If you are using nolen gur, break it into small pieces with a spoon and keep it close by. Do not melt it ahead of time.',
        'Boil the milk once and keep a lid ready. The payesh needs good, fresh milk with a full layer of cream.',
        'Keep a little hot water close by. Use it to rinse the pot if the milk starts to stick at the bottom.',
      ],
      method: [
        {
          title: 'Flavour the ghee',
          text:
            'Heat 1 teaspoon of ghee in the pot on low heat. Add the bay leaf and crushed cardamom and let them sizzle for 20 seconds. The bay leaf will give out a smell like cinnamon. Do not let the ghee smoke or the bay leaf turn black.',
          why: 'Whole spices give their smell to hot ghee, because the smell mixes with fat. If they burn, they turn bitter and the whole payesh tastes harsh.',
          cue: 'The kitchen smells sweet and warm. The bay leaf becomes a little darker but does not turn brown.',
        },
        {
          title: 'Fry the rice briefly',
          text:
            'Add the drained rice and stir it for a minute on low heat, so that every grain is coated with the flavoured ghee. The rice should stay white and not take any colour. This also seals the grains a little, so they stay whole while cooking.',
          why: 'Gobindobhog is a delicate rice. A minute in ghee stops the grain from breaking up too early. It also carries the taste of bay leaf and cardamom into the rice.',
          cue: 'The grains look shiny and smell of ghee and cinnamon. They are still white.',
        },
        {
          title: 'Add the milk and bring to a boil',
          text:
            'Pour in the milk, raise the heat to medium and bring it to a boil. Stir from the bottom every minute. When it boils, turn the heat down to the lowest setting. If your burner runs hot, keep a wide gap between the pot and the flame, or use a heat-diffuser plate.',
          why: 'Stirring from the bottom stops the milk solids from sticking and burning. Burnt milk would give the payesh a bitter, smoky taste.',
          cue: 'A creamy foam rises to the edge of the pot and goes down when you stir. The milk smells sweet.',
        },
        {
          title: 'Simmer until the rice breaks down',
          text:
            'Let the payesh simmer gently for 35–40 minutes. Simmering means cooking on low heat with small bubbles. Stir from the bottom every 3–4 minutes and scrape the sides. The milk reduces by about a quarter. The rice swells and starts to break, and the payesh turns a soft ivory colour.',
          why: 'In the slow simmer, starch comes out of the rice into the milk. This gives the payesh its creamy, slightly sticky feel, with nothing added to thicken it.',
          cue: 'The rice grains are very soft and some are broken. The payesh coats the back of a spoon but still runs freely. It is thinner than north Indian kheer.',
        },
        {
          title: 'Sweeten with sugar or with gur',
          text:
            'For sugar: add it now, stir until it melts, and simmer for 3–5 minutes. For nolen gur: switch off the heat and let the milk stop bubbling for a full two minutes. Then stir in the broken gur little by little until it melts. Do not bring payesh with gur back to a strong boil.',
          why: 'Jaggery is slightly sour (acidic). If you add it to boiling milk, the milk splits into small grainy bits. Cooling the payesh to just below boiling stops this.',
          cue: 'With gur, the payesh turns a pale caramel-brown. With sugar, it stays ivory. It tastes smoothly sweet and does not feel gritty.',
        },
        {
          title: 'Fry the cashews and raisins',
          text:
            'Heat 1 teaspoon of ghee in a small pan. Fry the cashews on low heat for about 30 seconds, until they are pale gold. Then add the raisins and wait 10–15 seconds for them to swell and puff up. Pour everything into the payesh, along with the ghee.',
          why: 'Frying in ghee makes the nuts crisp and gives them a nice smell. Then you can still taste them clearly in the soft pudding.',
          cue: 'The cashews turn light gold and the raisins puff up like tiny balloons.',
        },
        {
          title: 'Rest and adjust the thickness',
          text:
            'Take out the bay leaf and cardamom pods if you wish. Let the payesh rest for 10 minutes, because it becomes thicker as it cools. If it becomes too thick, stir in a few tablespoons of hot milk to make it thinner. Taste for sweetness once more.',
          why: 'Rice pudding keeps taking in liquid as it cools. Resting shows you the true final thickness before you offer it.',
          cue: 'When you lift a spoon, the payesh flows off slowly like a soft ribbon and settles smooth.',
        },
      ],
      offering:
        'It is offered to Durga on Ashtami and Dashami, and to Lakshmi at Kojagori Lakshmi Puja. It is also part of the annabhog thali at the pandal. It is the first sweet at a child’s annaprashan.',
      ritual: [
        'Cook the payesh after a bath, in a clean kitchen. Do not taste it or put a finger into it. Many families use a separate pot kept only for bhog.',
        'Pour a portion into a clean bowl. This is often a kansa (bell-metal) bowl. Place it in the thali with the khichuri, labra, fries and chutney that make up the bhog. If the bhog is for Vishnu or Lakshmi, place a tulsi leaf on the bowl.',
        'Offer the bhog before the deity, with the priest’s mantras or with the family’s own simple offering. The plate stays there for a few minutes. In that time the family sits quietly, or the aarti is done.',
        'After the offering, the payesh is given out from the bhog thali as prasad. It goes first to the women and elders, then to everyone present. In Durga Puja pandals it is shared with anyone who joins the queue, from any community.',
        'At a child’s annaprashan, the maternal uncle (the mother’s brother) traditionally feeds the first spoon of payesh to the baby, with the family blessing.',
      ],
      serving:
        'Serve it warm in small bowls or in a bell-metal katori, with fried nuts on top. In summer, for Poila Boishakh, payesh can also be served chilled. Serve it after the khichuri and labra, never before. It is the last sweet of the meal. A small bowl per person is enough, because the payesh is rich.',
      storage:
        'The payesh has fresh milk in it. So eat it the same day, or keep it in a covered container in the fridge for up to a day. It becomes much thicker as it cools. Warm it gently with a spoon of milk before serving. Do not freeze it.',
      troubleshooting: [
        {
          problem: 'The milk split into small grains after you added nolen gur.',
          fix: 'The payesh was too hot, or the gur was sour (acidic). Strain what you can. Next time cool the payesh a little more and stir the gur in one spoonful at a time. Some cooks use a teaspoon of baking soda. But it changes the taste and is not traditional.',
        },
        {
          problem: 'The payesh tastes dull and has very little smell.',
          fix: 'The rice was not Gobindobhog, or the spices were old. Use fresh bay leaf and cardamom. At the end, off the heat, add freshly ground cardamom seeds.',
        },
        {
          problem: 'The rice has turned to a paste.',
          fix: 'The heat was too high, or the rice was washed and left wet for too long. Next time dry the rice for 15 minutes and keep the simmer low. You can make a pasty payesh thinner with hot milk.',
        },
        {
          problem: 'There is a burnt smell on the base.',
          fix: 'Stop stirring the bottom. Pour the unburnt payesh into a new pot and carry on cooking on lower heat.',
        },
      ],
      variations: [
        'In Bengal’s winter, some families add a spoon of khejur gur (date-palm jaggery) syrup and a few pieces of fresh coconut. This makes a coconut payesh.',
        'Some homes crumble khoa kheer (thickened milk) into the milk. Others first reduce the milk to half. Both give a thicker payesh called ‘ghono payesh’.',
        'One Poila Boishakh version uses a handful of broken vermicelli, or ‘semai’, in place of rice. This payesh is closer to sevaiyan.',
        'A payesh for a vrat (fast) can be made without rice. Roast makhana (fox nuts) in ghee and simmer them in the milk with sugar.',
        'If you avoid refined sugar, use only nolen gur or date syrup. Add it at the end, as described above.',
      ],
      tips: [
        'Gobindobhog and basmati are not the same, and one cannot replace the other. If you cannot find Gobindobhog, a short aromatic rice is better than a long grain.',
        'Never boil payesh after adding gur. Take it off the heat, let it settle, and then stir the gur in.',
        'Use good full-fat milk. Payesh is simple, and the milk is the main flavour.',
      ],
      differs: 'Gobindobhog rice, tejpata and nolen gur. A little thinner.',
    },

    // ───────────────────────────── KERALA ─────────────────────────────
    {
      id: 'kerala-ada-pradhaman',
      region: 'Kerala',
      culture: 'Malayali households — Onam Sadya, Vishu, temple vazhipadu',
      title: 'Ada Pradhaman',
      intro:
        'This is a jaggery payasam made with rice flakes (ada) and coconut milk pressed three times. It is finished with coconut bits and cashews fried in ghee. It is dark amber and shiny, and it is the grand last dish of the Onam sadya.',
      story:
        'In Kerala the word pradhaman means “the foremost”, and ada pradhaman has that place among payasams. It is cooked for Onam, for Vishu and for weddings. It is also a temple vazhipadu offering to Vishnu and Bhagavathy. At a sadya it is served on the banana leaf after the rice and sambar. A second, lighter payasam such as palada often comes after it, and then rice with buttermilk.\n\nThe unusual thing about ada pradhaman is that it has no dairy milk at all. Its richness comes from coconut milk. The milk is pressed three times from the same grated coconut. The thin third milk is used to cook the ada. The medium second milk makes it thick. The thick first milk is added at the very end, when the pot is no longer boiling. Using coconut milk in these stages is the main skill of the dish. It is why a home pradhaman can taste as deep as a temple one.\n\nThe ada itself is a thin sheet of rice batter. It is steamed in a banana leaf, dried and broken into pieces. Shops sell it in packets as “ada” or “rice ada”. The sweetener is dark Kerala jaggery, often a kind that is like molasses. It gives the pradhaman its deep brown colour. Cardamom, dry ginger and a little cumin make the well-known Kerala flavour. Thin coconut pieces fried in ghee (thenga kothu) give crunch.',
      serves: '8 servings',
      prep: '30 min',
      cook: '1 hr',
      equipment: [
        'Uruli or a wide heavy-bottomed bronze or steel vessel — Kerala cooks use the uruli. Its wide base and sloping sides cook jaggery and coconut milk evenly',
        'Muslin cloth and a large bowl — to squeeze the coconut milk out of the grated coconut and to strain the jaggery',
        'Mixer-grinder — to grind the grated coconut with a little warm water, so that you can press out the milk',
        'Long wooden ladle (thavi) — to stir the pradhaman all the time without scraping the base too hard',
      ],
      ingredients: [
        {
          group: 'For the pradhaman',
          items: [
            '1/2 cup (about 100 g) rice ada — sold as ‘ada’ or ‘rice ada’ in Kerala shops. Choose small pieces if you can, because they cook faster',
            '300 g dark jaggery — Kerala-style is best, dark and a little smoky. If you use a lighter kind, add 25 g more for colour',
            '3 cups thin coconut milk (third extract) — pressed from the already squeezed coconut with 3 cups water',
            '1.5 cups medium coconut milk (second extract) — from the same coconut with 1.5 cups warm water',
            '1 cup thick coconut milk (first extract) — squeezed with only 1 cup of warm water. It is the richest of the three',
          ],
        },
        {
          group: 'For the seasoning and finish',
          items: [
            '2 tbsp ghee — Kerala payasam uses plenty of desi ghee for its nice smell',
            '1/3 cup coconut pieces (thenga kothu), thin slivers — fry until golden for a toasted bite',
            '2 tbsp cashews and 1 tbsp raisins — fried in the same ghee',
            '1 tsp ground cardamom — use the seeds of fresh green cardamom, ground fine',
            '1/2 tsp dry ginger powder (chukku) — gives the special warmth of Kerala cooking and balances the sweetness',
            '1/4 tsp cumin powder — optional, but traditional in Malabar kitchens. It completes the spice mix',
          ],
        },
      ],
      mise: [
        'Grate 2 large coconuts, or about 4 cups of fresh coconut. If you cannot get fresh coconut, frozen grated coconut can work. Thaw it fully first.',
        'Take out the milk in three stages. First, blend the coconut with 1 cup warm water and squeeze it through muslin. This is the thick first milk. Blend the pulp again with 1.5 cups warm water for the second milk. Blend it once more with 3 cups water for the thin third milk. Keep the three in separate bowls and label them.',
        'Soak the ada in warm water for 15 minutes. Then drain and rinse it. If the pieces are large, break them into 1–2 cm bits.',
        'Melt the jaggery with 1/2 cup water in a small pan and bring it to a boil. Strain it through muslin to remove sand and dirt. Keep the syrup warm.',
        'Fry the coconut slivers, cashews and raisins in 1 tablespoon of ghee in a small pan. Keep them aside.',
      ],
      method: [
        {
          title: 'Soak and rinse the ada',
          text:
            'Keep the ada in a bowl of warm (not boiling) water for 15 minutes, until it bends easily. Rinse it under running water and drain it. Check that no piece has a hard, see-through centre. You can split large pieces by hand into smaller bits.',
          why: 'Ada turns hard once jaggery is added. So it must be soft before it meets the syrup. Rinsing washes off the dusty starch on its surface.',
          cue: 'The ada bends without cracking. It has changed from stiff sheets that break easily to pale, rubbery pieces.',
        },
        {
          title: 'Strain and boil the jaggery syrup',
          text:
            'Melt the jaggery with half a cup of water on low heat. Stir until it has melted fully. Pour it through a fine muslin into the uruli, and throw away any sand or fibre. Bring the strained syrup to a gentle boil for 3–4 minutes.',
          why: 'Raw jaggery often has sand, bits of cane and crystals in it. Straining gives a clean, shiny pradhaman. Boiling makes the syrup a little thicker.',
          cue: 'The syrup bubbles with large, slow bubbles and smells of caramel. Nothing gritty is left on the cloth.',
        },
        {
          title: 'Cook the ada in the syrup',
          text:
            'Add the soaked ada to the boiling syrup. Cook on medium heat for 10 minutes and stir often. The ada takes in the jaggery and changes from pale to deep brown. If the syrup becomes too thick, add a splash of the thin coconut milk.',
          why: 'The ada is cooked in jaggery before the coconut milk goes in. This way it takes on colour and sweetness. After the coconut milk is added, the ada’s texture would not change much.',
          cue: 'The ada turns a see-through amber colour. It feels soft and slippery when you press it between your fingers.',
        },
        {
          title: 'Add the thin (third) milk and reduce',
          text:
            'Pour in 3 cups of third coconut milk. Keep the heat at medium and simmer for 15–20 minutes. Simmering means cooking with small bubbles. Stir every minute or two. Stop when the liquid has reduced by about half and the pradhaman is thick. Do not cover the pot.',
          why: 'The thin milk is cooked first because it can take long simmering. As it reduces, the sweetness and taste grow stronger, and the ada finishes cooking.',
          cue: 'Slow, shiny bubbles rise on the surface. The pradhaman sticks to the ladle in a thick layer.',
        },
        {
          title: 'Add the medium (second) milk',
          text:
            'Pour in the second milk and turn the heat down to medium-low. Simmer for 10 minutes and stir all the time. The pradhaman is thick enough when the ladle leaves a path as you drag it across the base. Add the cardamom, dry ginger and cumin now.',
          why: 'The second milk has more fat and will split if it boils hard. Lower heat keeps it smooth. Spices added now give their flavour to the pradhaman without losing their smell.',
          cue: 'The surface is silky and a thin shine of oil appears. The colour becomes a rich, deeper brown.',
        },
        {
          title: 'Finish with the thick (first) milk off the boil',
          text:
            'Turn the heat down to the lowest and stir in the thick first milk. Warm it for just 2 minutes and stir all the time. Then switch off the heat. The pradhaman should be warm, not boiling, when the first milk goes in. It will look thin, but it becomes thicker as it cools.',
          why: 'The first coconut milk is the richest and the most delicate. If it boils, it splits into oil and lumps, and the smooth texture is spoiled.',
          cue: 'The pradhaman turns creamy and shiny, with a light beige colour on top. No oil floats in separate pools.',
        },
        {
          title: 'Add the fried coconut, cashews and ghee',
          text:
            'Pour the fried coconut slivers, cashews and raisins into the pradhaman, with all their ghee. Stir gently once. Let it rest for 10 minutes before serving. In this time the flavours settle and the pradhaman becomes a little thicker.',
          why: 'Adding these at the end keeps the coconut crisp and nice-smelling. The ghee carries the smell through the whole dish.',
          cue: 'The surface shines with small pools of golden ghee. The coconut bits float whole.',
        },
      ],
      offering:
        'It is served as the last course of the Onam sadya on a banana leaf. It is also offered at temple vazhipadu for Maha Vishnu and Bhagavathy. Families make it for Vishu and for weddings too.',
      ritual: [
        'Cook the pradhaman after a bath, in a clean kitchen. In many Kerala homes the cook does not taste it before it is offered.',
        'Put the pradhaman in a bell-metal or brass vessel, or in a clean bowl. Place it before the lit nilavilakku (traditional lamp) in the pooja room. Put a spoonful on a tulsi leaf or a piece of banana leaf. Offer it to Vishnu or the household deity with a short prayer.',
        'At the Onam sadya, a small first serving of the pradhaman may be offered to Onathappan or to the family’s ancestors. This is done before the family starts eating. Check the custom of your family.',
        'Serve the pradhaman from the vessel with a ladle, onto the banana leaf. It comes at the end of the sadya, after the main courses. Guests eat it with a small spoon or from a cupped leaf.',
        'At temples, devotees order the payasam as a vazhipadu offering. The priest offers a portion to the deity and gives it back as prasadam in a leaf cup.',
      ],
      serving:
        'Serve it warm or at room temperature, in small steel katoris or on the banana leaf with a spoon. It is usually the last or second-last course of a sadya. Plain rice with buttermilk comes after it. Give a small portion, about 3–4 tablespoons per person, because the pradhaman is very rich.',
      storage:
        'It has coconut milk in it, so eat it the same day. If you must keep it, cover it and keep it in the fridge for up to a day. Warm it gently with a splash of water or coconut milk, and do not let it boil. It becomes much thicker when cold.',
      troubleshooting: [
        {
          problem: 'The coconut milk has split and there are oily blobs on top.',
          fix: 'The pradhaman was boiled after the first milk went in. Take it off the heat, cool it a little, and whisk it hard. If it has split badly, blend a ladleful with a spoon of warm water and stir it back in.',
        },
        {
          problem: 'The ada is still hard in the centre.',
          fix: 'It was not soaked long enough, or it went into the jaggery before it was soft. Add 1/2 cup hot water and simmer a little longer before you add the thick milk. Jaggery makes ada slow to soften, so soak it well first.',
        },
        {
          problem: 'The pradhaman tastes bitter or smoky.',
          fix: 'The jaggery burned on the base. Pour the pradhaman into a fresh vessel without scraping the bottom. In future, stir all the time and keep the heat medium.',
        },
        {
          problem: 'It is too thin after cooling.',
          fix: 'The third milk was not reduced enough. Warm it gently. Next time, simmer a few more minutes before the first milk goes in. Or stir in a spoon of rice flour mixed in cold water. This is a shortcut used in homes.',
        },
      ],
      variations: [
        'In Malabar, some cooks add a spoon of sugar with the jaggery to make the colour lighter. Central Kerala likes to use only jaggery.',
        'A palada pradhaman uses small sheets of rice flakes cooked in milk and sugar, not in jaggery and coconut milk. It is served as the second payasam at the sadya.',
        'Some temple versions use a little more ghee and no cumin. Others add a pinch of edible camphor. Use only camphor that is sold for eating.',
        'For a quick home version, when you cannot press the milk three times, use canned coconut milk. Mix 400 ml with 1.5 cups water for the cooking stage. Use 100 ml as it is for the finish.',
        'For a vegan household, fry the coconut and cashews in coconut oil in place of ghee.',
      ],
      tips: [
        'The three-stage coconut milk method is the heart of this dish. Keep the bowls separate. Add them in order, from the thinnest to the thickest.',
        'Never add the first milk to a boiling pradhaman. Turn the heat down first and stir all the time.',
        'The pradhaman becomes much thicker as it stands. Serve it a little thinner than you finally want it to be.',
      ],
      differs: 'Coconut milk and jaggery. Rice flakes. No dairy milk.',
    },

    // ───────────────────────────── TAMIL NADU ─────────────────────────────
    {
      id: 'tamil-paal-payasam',
      region: 'Tamil Nadu',
      culture: 'Tamil households — Varalakshmi Vratam, Karthigai, Puthandu',
      title: 'Paal Payasam',
      intro:
        'In Tamil Nadu’s milk payasam, milk and sugar cook slowly until they turn brown and sweet. This gives a pale pink-gold colour. The payasam is rich, made thick with a little rice, and flavoured with cardamom and cashews fried in ghee.',
      story:
        'Paal payasam means “milk payasam”. Tamil households make this pudding on the days that matter: Varalakshmi Vratam, Karthigai Deepam, Puthandu, a first birthday, a housewarming. Temple kitchens in Tamil Nadu serve it in huge vessels at Srirangam, Madurai and Srivilliputhur. There, Andal’s tradition links milk-based offerings to Vishnu. A family cook often judges the payasam by its colour. A pale rose-gold means the milk was reduced with patience. A snow-white payasam means it was rushed.\n\nThe colour comes from slow cooking. Milk simmers with sugar for an hour or more. In that time the milk sugars (lactose) and proteins slowly turn brown. The milk becomes a light pink and gets a very sweet, nutty flavour. Some cooks make this faster. They first turn a spoon of sugar brown in the pan. The traditional way uses only time and patience.\n\nPaal payasam uses less rice than the north Indian kheer. The rice is cooked separately until very soft and then mashed before it meets the milk. So the finished payasam is smoother and flows more easily. It is flavoured with cardamom, a little edible camphor, and cashews and raisins fried in ghee.',
      serves: '6 servings',
      prep: '10 min',
      cook: '55 min',
      equipment: [
        'Heavy-bottomed uruli or thick steel pot, 3 litre — the thick base lets the milk turn brown and sweet slowly without sticking',
        'Pressure cooker or small saucepan — to cook the rice fully soft before it goes into the milk',
        'Wooden spoon — to stir without scratching, and to crush rice against the side',
        'Small pan for frying the nuts — to fry the cashews and raisins golden in ghee',
      ],
      ingredients: [
        {
          group: 'For the payasam',
          items: [
            '1 litre full-fat milk — whole milk with good fat. Tamil homes also use creamy buffalo milk',
            '1/4 cup (50 g) raw rice, preferably a raw ponni or sona masuri — a short or medium grain that mashes easily when cooked',
            '1/4 cup water + 1/2 cup of the milk — for cooking the rice until it is fully soft',
            '1/2 cup (100 g) sugar — add after the milk has reduced. Change the amount to your taste',
            '1/2 tsp cardamom powder — freshly ground from green pods',
          ],
        },
        {
          group: 'For finishing',
          items: [
            '1 tbsp ghee — for frying the nuts',
            '8 cashews, broken — they turn pale gold when fried and give crunch',
            '1 tbsp raisins — fry until they puff up',
            '1 pinch edible camphor (pachai karpooram), optional — gives a temple-style smell. It must be the kind sold for eating, as ‘pachai karpooram’. Use only a tiny amount',
          ],
        },
      ],
      mise: [
        'Wash the rice well and drain it. Soaking for 15 minutes helps it cook faster. But you must still mash the cooked rice almost to a paste.',
        'Measure the milk and keep 1/2 cup aside for cooking the rice.',
        'Crush the cardamom seeds in a mortar until fine.',
        'Break the cashews and wash the raisins. Then they are ready to fry when the payasam is done.',
        'Keep a wide steel plate or a heat-diffuser close by. Very low heat is important for the last stages.',
      ],
      method: [
        {
          title: 'Cook the rice until very soft',
          text:
            'Put the washed rice, 1/4 cup water and 1/2 cup milk in a small pot or pressure cooker. In a cooker, cook for 3 whistles (about 12 minutes). In a covered pot, simmer on low heat for 25 minutes. The grains should be fully soft and almost falling apart.',
          why: 'The rice is cooked separately in a little milk so that the grains are soft before they go into the big pot of milk. Then the payasam turns out smooth and not grainy.',
          cue: 'When you press the rice grains between two fingers, they squash fully. There is no hard centre.',
        },
        {
          title: 'Mash the rice',
          text:
            'When the cooker has let out its pressure, mash the rice and milk roughly. Use the back of a ladle or a masher. Stop when about half the grains are broken. Do not use a blender. Some grains should stay whole.',
          why: 'Breaking the rice lets out starch. The starch makes the payasam thick in a natural way and gives it a silky feel.',
          cue: 'The mixture looks like a thick porridge. You can still see some whole grains.',
        },
        {
          title: 'Bring the milk to a boil',
          text:
            'Pour the rest of the milk into the heavy pot. Bring it to a boil on medium heat and stir every minute. When it starts to foam, turn the heat to low. Keep the milk at a slow simmer, with only small bubbles. Never let it boil hard.',
          why: 'Gentle heat stops the milk from burning and lets it reduce evenly. A hard boil would foam over and spoil the colour.',
          cue: 'A thin layer of cream forms on top. Tiny bubbles move around the edges of the pot.',
        },
        {
          title: 'Add the mashed rice and simmer',
          text:
            'Stir the mashed rice into the simmering milk. Cook on low heat for 20–25 minutes. Stir every 2–3 minutes and scrape the sides. The payasam will slowly become thick. It will lose its bright white colour and start to turn creamy ivory.',
          why: 'This long simmer reduces the milk and starts the browning that makes paal payasam special. Regular scraping puts the cooked cream from the sides back into the milk.',
          cue: 'The payasam has clearly reduced and coats the back of the spoon. It has a soft ivory-beige colour.',
        },
        {
          title: 'Add the sugar and brown it slowly',
          text:
            'Add the sugar and stir until it melts. Carry on simmering on the lowest heat for 15–20 minutes, and stir every two minutes or so. As the sugar and milk cook together, the payasam slowly changes to a light rose-gold. Do not raise the heat to make this faster.',
          why: 'Sugar and milk slowly turn brown together (this is called the Maillard reaction). This gives the payasam its pink colour and a sweetness like caramel. On higher heat it would burn before it gets its colour.',
          cue: 'The payasam has changed from white to a pale pink-gold. It smells of cooked milk that has turned brown and sweet.',
        },
        {
          title: 'Flavour with cardamom and camphor',
          text:
            'Stir in the cardamom powder. Add the pinch of edible camphor, if you are using it. Cook for 2 more minutes. The payasam should be a little thinner than you finally want, because it becomes thicker as it cools.',
          why: 'Flavourings added at the end keep their smell. Edible camphor is very strong, so use only a pinch.',
          cue: 'The kitchen smells of cardamom, with a light, cooling smell like a temple.',
        },
        {
          title: 'Fry the cashews and raisins and combine',
          text:
            'Heat the ghee in a small pan. Fry the cashews for 30 seconds until they are pale gold. Then add the raisins and fry for another 10–15 seconds, until they puff up. Pour everything into the payasam, with the ghee, and stir once. Switch off the heat.',
          why: 'Nuts fried in ghee stay crunchy and carry a rich smell. Adding them with their ghee gives the payasam a shine at the end.',
          cue: 'The cashews are light golden and the raisins are fully puffed.',
        },
      ],
      offering:
        'It is offered with other sweets at Varalakshmi Vratam and given to women as tamboolam. It is also offered to Chitragupta at Chitra Pournami, and at Karthigai Deepam.',
      ritual: [
        'Make the payasam after a bath, in a clean kitchen. This is usually done early on the festival morning, before you eat anything else.',
        'Put a portion in a silver or brass cup or a bowl. Place it in front of the deity on a banana leaf or small plate, next to the other naivedyam items. Sprinkle a few drops of water around it. Offer it while you chant the family’s usual prayer, or simply say “Swami, please accept”.',
        'Show the lit camphor or lamp (deepa aradhana). Keep the naivedyam in front of the deity for a few minutes. Then take it away as prasadam.',
        'At Varalakshmi Vratam, give each visiting woman a spoon of payasam. Give it along with kumkum, turmeric, a betel leaf, a fruit and a blouse piece (tamboolam).',
        'The family eats from the offered portion at the main meal. Serve the elders first, then the others.',
      ],
      serving:
        'Serve it warm or at room temperature in small steel or brass cups, with a few ghee-fried cashews on top. In Tamil festival meals the payasam comes near the end. It is served after the main courses and before the buttermilk or curd rice. A cup of 4–5 tablespoons is a generous serving.',
      storage:
        'Eat it the same day. Keep leftovers in a covered container in the fridge for up to 24 hours. It becomes thick when cold. Add a spoonful of hot milk to make it thinner and warm it gently before serving.',
      troubleshooting: [
        {
          problem: 'The payasam has stayed white and has not changed colour.',
          fix: 'It needs more time on low heat after the sugar goes in. Simmer for another 10–15 minutes, stir, and be patient. Some cooks brown a teaspoon of sugar in a dry pan and add it, to bring the colour faster.',
        },
        {
          problem: 'The payasam has brown specks or a burnt smell.',
          fix: 'The heat was too high. Pour the unburnt part into a fresh pot without scraping the bottom. Cook on the lowest heat.',
        },
        {
          problem: 'The rice is grainy and the payasam is not smooth.',
          fix: 'The rice was not cooked enough before it went in. Mash more rice against the side of the pot and simmer longer. Add a little hot milk if it is too thick.',
        },
        {
          problem: 'The milk in the payasam split (curdled).',
          fix: 'This usually happens when the milk was old or sour. Use fresh milk, and do not add lemon or sour fruit. If the payasam has split badly, it cannot be saved.',
        },
      ],
      variations: [
        'Some Chettinad and Brahmin households add a spoon of khoya or condensed milk to save time. The traditional version depends on time alone.',
        'Semiya (vermicelli) payasam uses roasted vermicelli in place of rice. It is cooked straight in the milk in about 10 minutes.',
        'For a vrat version, use sabudana (tapioca pearls) in place of rice. Soak it and cook it in the milk.',
        'A vegan version uses a mix of coconut milk and almond milk in place of milk, and the rice is cooked in water first. The taste is different, but many households accept it as an offering.',
        'In some families, a spoon of milk soaked with saffron is added at the end on festival days.',
      ],
      tips: [
        'The patience is the recipe. Plan for at least an hour of cooking. You need not stand over the pot, but you must stay near it.',
        'Use very little edible camphor, or leave it out. Too much is bitter and unsafe.',
        'Judge the colour in daylight. It should look like pale rose-gold, not brown.',
      ],
      differs: 'Cooked until pink-gold. Very smooth. Cardamom and camphor.',
    },

    // ───────────────────────────── ODISHA ─────────────────────────────
    {
      id: 'odisha-khiri',
      region: 'Odisha',
      culture: 'Odia households — Nuakhai, Raja, temple bhog',
      title: 'Khiri (Nua Anna Khiri)',
      intro:
        'Odia khiri is a simple, pure kheer of milk and rice. It is made at Nuakhai from the rice of the new harvest. It is flavoured with cardamom, kewra and a little camphor. It is offered to the family deity (Samaleswari in western Odisha) with the first rice of the year.',
      story:
        'Nuakhai means “eating the new rice”. It is the harvest festival of western Odisha. Farming families celebrate it in Sambalpur, Bargarh, Balangir, Kalahandi and nearby districts, and in Chhattisgarh. Astrologers fix a lucky moment for it, called the nua lagna. At that moment the first rice of the new crop is cooked and offered to the village deity. Only then is it eaten. In western Odisha the deity is Maa Samaleswari. In other places it may be the household deity or Lord Jagannath. After the offering, every family member bows to the elders for blessings. The whole village greets each other with “Nuakhai Juhar”.\n\nKhiri is the sweet that goes with this first rice. It is a simple dish, and it is not as thick or reduced as the northern kheer. The rice is cooked straight in the milk and sweetened with sugar. It is flavoured lightly with cardamom and a few drops of kewra (screwpine) water. Kewra is a common flavouring in Odisha’s temple sweets. Cashews and raisins are added in small amounts.\n\nIn the Jagannath temple at Puri, khiri is also one of the sweet bhogs offered to the deities. Many Odia homes cook it for Raja, the festival of the monsoon, and for family celebrations. The secret of a good khiri is fresh rice from the new crop. It cooks softer and sweeter than old rice.',
      serves: '6 servings',
      prep: '10 min',
      cook: '50 min',
      equipment: [
        'Heavy-bottomed pot, 3 litre — Odia khiri is cooked slowly and the base must not burn',
        'Earthen pot (handi), if available — traditional for the Nuakhai offering. It gives a special earthy smell, but a steel pot also works',
        'Wooden ladle — stirs the milk from the base without scratching',
        'Small pan for frying the cashews — keeps the nuts crisp in ghee',
      ],
      ingredients: [
        {
          group: 'For the khiri',
          items: [
            '1 litre full-fat milk — fresh and full-cream. The milk is the main flavour',
            '1/4 cup (50 g) new-crop rice — aromatic short-grain. New rice holds more water and cooks soft and sweet. If you cannot get it, use any good short-grain rice',
            '1/3 cup (65 g) sugar — add at the end, and change the amount to your taste',
            '2 cardamom pods, crushed — gives a gentle smell that is not too strong',
          ],
        },
        {
          group: 'For finishing',
          items: [
            '2 tbsp cashews and 1 tbsp raisins — only a small amount. Odia khiri does not have a lot of nuts',
            '1 tsp ghee — for frying the cashews and raisins',
            '2–3 drops of kewra water — kewra is very strong. Two or three drops are enough to give a nice smell to the whole pot',
          ],
        },
      ],
      mise: [
        'Wash the new rice gently in two changes of water and soak it for 20 minutes. New rice is delicate. Do not rub it hard.',
        'Crush the cardamom pods lightly to split the skins, so that the seeds give out their flavour.',
        'Keep a clean banana leaf or earthen bowl aside for the offering. Nuakhai offerings are traditionally made on a leaf.',
        'Wash the cashews and raisins, and pat them dry.',
        'Keep the sugar measured and ready. Odia cooks add it only when the rice is fully cooked.',
      ],
      method: [
        {
          title: 'Bring the milk to a boil with the rice',
          text:
            'Pour the milk into the pot, add the drained rice, and put it on medium heat. Stir every minute until the milk comes to a boil, about 8 minutes. As soon as the first bubbles rise, turn the heat to low. Stay near the stove at this stage.',
          why: 'When the rice starts in cold milk, the grain takes in the milk slowly. This makes the rice creamy. Stirring stops it from sticking to the bottom.',
          cue: 'Small bubbles form around the edge and a thin skin of cream forms. The milk smells sweet and the rice floats loosely.',
        },
        {
          title: 'Simmer gently for the rice to soften',
          text:
            'Cook without a lid on the lowest heat for 35–40 minutes. This slow cooking with small bubbles is called simmering. Stir every 3–4 minutes and scrape the sides and base. Add the crushed cardamom pods after the first 15 minutes. The rice will slowly swell and turn soft. The milk will reduce by about a quarter.',
          why: 'Slow simmering cooks the rice without breaking it up too early, and it slowly thickens the milk. Cardamom added partway through gives its flavour without turning bitter.',
          cue: 'The rice grains are soft when you press them. The milk looks creamy and a little thicker, and it coats the spoon.',
        },
        {
          title: 'Check the rice',
          text:
            'Take a few grains out on a spoon and cool them for a moment. Press them between your fingers. They should crush easily, with no hard centre. If they are still hard, add 1/2 cup of hot milk and simmer for another 5–10 minutes.',
          why: 'Sugar makes rice slow to soften. So the rice must be fully cooked before the sugar goes in.',
          cue: 'The grains squash fully when you press them lightly.',
        },
        {
          title: 'Add the sugar',
          text:
            'Add the sugar and stir until it melts. Simmer for 5 minutes more on low heat and stir all the time. The khiri will become thin for a minute and then thick again. Taste it. Add a spoon more sugar only if it is needed.',
          why: 'It is easier to set the sweetness at the end. Melted sugar also brings out the natural sweetness of the new rice.',
          cue: 'You cannot see any grains of sugar. The khiri pours slowly when you lift a spoon.',
        },
        {
          title: 'Fry the cashews and raisins',
          text:
            'Heat the ghee in a small pan. Fry the cashews for about 30 seconds until they are pale gold. Then add the raisins and cook for about 15 seconds, until they puff up. Stir them into the khiri along with the ghee.',
          why: 'Frying in ghee gives the nuts a deeper taste. It also keeps them crisp when they go into the soft khiri.',
          cue: 'The cashews are light gold, the raisins are plump, and the ghee smells nutty.',
        },
        {
          title: 'Add the kewra water off the heat',
          text:
            'Switch off the heat. Sprinkle 2–3 drops of kewra water over the khiri and stir once. Do not add more. Kewra is very strong and can hide the gentle taste of new rice.',
          why: 'The smell of kewra escapes easily. In boiling milk it is lost quickly. Off the heat, it gives its smell to the whole pot.',
          cue: 'A light smell of flowers rises from the pot. It is not harsh like perfume.',
        },
        {
          title: 'Rest before offering',
          text:
            'Let the khiri rest for 10 minutes and stir it once or twice. It becomes thicker as it stands. Pour the first portion into the clean leaf or earthen bowl for the offering.',
          why: 'Resting lets the starch set and the smells settle. A bowl that has cooled a little is also easier to carry and handle for the offering.',
          cue: 'The khiri becomes as thick as a thin custard. A light skin starts to form.',
        },
      ],
      offering:
        'At Nuakhai the new rice is first offered to the deity as “Nua anna”, along with this khiri. Then the family eats it together, and the elders bless the young.',
      ritual: [
        'Cook the nua anna (new rice) and the khiri at the lucky time announced locally for the nua lagna. Women usually cook the offering after a bath, in a clean kitchen.',
        'Place the nua anna and a bowl of khiri on a fresh leaf (sal or banana). Keep it before the household deity or at the village shrine. In western Odisha the offering is made to Maa Samaleswari, with ritual items such as new grains, sweets and fruits.',
        'The head of the household offers the nua with folded hands. The family sits quietly or says a prayer, and thanks the deity for the harvest.',
        'After the offering, each family member takes a little of the nua. Then they bow to the elders (“Nuakhai Juhar”) and receive their blessing. Younger members touch the feet of elders, and friends greet each other.',
        'The family sits together to eat the first meal made from the new crop, with the khiri as the sweet. They share the food with neighbours.',
      ],
      serving:
        'Serve it warm in small bowls or leaf cups, with the Nuakhai meal of new rice, dal and vegetables. You can also chill the khiri and serve it as a dessert later in the day. A portion of 3–4 tablespoons per person is traditional.',
      storage:
        'Eat it the same day. Keep leftovers covered in the fridge for up to 24 hours. Warm it gently with a spoon of milk, because the khiri becomes thick as it cools.',
      troubleshooting: [
        {
          problem: 'The khiri is too thin and watery.',
          fix: 'Simmer for another 10–15 minutes on low heat and keep stirring. Or crush a spoonful of rice against the side of the pot to let out starch.',
        },
        {
          problem: 'The rice turned mushy and the khiri is like a paste.',
          fix: 'The heat was too high or the rice was cooked too long. Add hot milk to make it thinner. Next time keep the flame very low and check the rice early.',
        },
        {
          problem: 'The kewra water is too strong in the dish.',
          fix: 'Too much was added. Add a little more hot milk and a spoonful of sugar to the khiri to balance it. Next time, use only 2 drops.',
        },
        {
          problem: 'There is a burnt smell.',
          fix: 'Do not scrape the base. Move the unburnt khiri to a fresh pot and carry on cooking on low heat.',
        },
      ],
      variations: [
        'Some families cook the khiri with a spoon of jaggery in place of sugar, to match the village style. They add it after the milk has cooled a little.',
        'A temple-style version adds a few drops of edible camphor and a pinch of nutmeg.',
        'In coastal Odisha, people may add a pinch of saffron and a few chopped pistachios for festivals.',
        'For fasting days, use samak (barnyard millet) or sabudana in place of the rice.',
        'Families who cannot get new rice use the best fresh rice they can find. The offering is still accepted.',
      ],
      tips: [
        'New rice cooks quickly. Check it earlier than you would check old rice.',
        'Kewra water is very strong. Use only a few drops.',
        'Use only a few nuts. Odia khiri should taste of milk and rice.',
      ],
      differs: 'Rice from the new harvest and kewra. Very simple flavouring.',
    },

    // ───────────────────────────── BODH GAYA ─────────────────────────────
    {
      id: 'sujata-kheer',
      region: 'Bihar (Bodh Gaya) — Buddhist tradition',
      culture: 'Buddhist pilgrims; Buddha Purnima',
      title: 'Sujata’s Kheer (milk-rice)',
      intro:
        'On the day before the Enlightenment, a village girl named Sujata offered milk-rice to Siddhartha. On Buddha Purnima, Buddhists at Bodh Gaya make this simple offering again, with no spices.',
      story:
        'Buddhist tradition tells this story. Siddhartha Gautama spent six years in severe ascetic practice, a life of great hardship and self-denial. He became very weak. Then he accepted a bowl of milk-rice from a young woman named Sujata. She was the daughter of a village headman near Uruvela (now Bodh Gaya in Bihar). The food gave him back his strength. The next day he sat under the Bodhi tree and attained enlightenment. The meal reminds people that the Buddha taught the Middle Way. This is the path between too much comfort and too much self-denial.\n\nEvery year at Buddha Purnima (Vesak), and on other Buddhist occasions, pilgrims and communities of monks and nuns cook milk-rice. They do this at Bodh Gaya and in other places, in memory of Sujata’s offering. The dish is called kheer in Hindi, and payasa in Pali and Sanskrit. It is kept simple on purpose: rice and milk, cooked slowly and sweetened lightly. There are no fried nuts, no saffron and no perfumes. The purpose of the offering is humility and nourishment.\n\nThe dish has different forms in different Buddhist countries. Sri Lankan kiribath (milk rice) is cooked in coconut milk and cut into diamond shapes. Thai and Burmese communities make sweet rice cooked in coconut milk. The version here follows the Bihar tradition of milk-rice made with dairy milk, as offered at Bodh Gaya.',
      serves: '6 servings',
      prep: '5 min',
      cook: '45 min',
      equipment: [
        'Clean, heavy-bottomed pot — kept for food only. Many communities of monks and nuns use a pot kept only for offerings',
        'Long wooden spoon — to stir the milk slowly from the base so that it does not burn',
        'Small clean bowl and spoon for the offering — the bowl should be plain. Brass, steel, clay or ceramic is best',
        'Banana leaf or clean cloth — to place under the offering bowl on the shrine',
      ],
      ingredients: [
        {
          group: 'For the milk-rice',
          items: [
            '1 litre full-fat milk — fresh, plain cow milk, which is the traditional ingredient',
            '1/4 cup (50 g) rice — a good, simple short-grain white rice. You do not need an aromatic kind',
            '2 tbsp honey or jaggery — add it off the heat, after the kheer has cooled a little. Then honey keeps its goodness and jaggery does not split the milk',
            'A pinch of cardamom (optional) — traditional offerings often have no spices, so use only a pinch, or none',
          ],
        },
      ],
      mise: [
        'Wash the rice in two changes of water and drain it. Do not soak it for long. A quick rinse is enough.',
        'Wash your hands. Make sure the pot, spoon and bowl are clean. Many Buddhists start cooking with a quiet, mindful moment and the wish to offer the food.',
        'Measure the honey or jaggery and keep it ready. But do not add it until the kheer has cooled a little.',
        'Get the place for the offering ready: a clean plate, a lit lamp, flowers and incense in front of the Buddha image.',
      ],
      method: [
        {
          title: 'Bring the milk to a boil',
          text:
            'Pour the milk into the clean pot. Heat it on medium for about 6–8 minutes, until it starts to rise. Stir now and then. As soon as it comes to a boil, lower the heat so that the milk only just bubbles. Stay with the pot. Milk can boil over in seconds.',
          why: 'Heating the milk first makes it safe and a little thicker for the rice. Lowering the heat quickly stops it from burning.',
          cue: 'A creamy foam rises to the edge of the pot and sinks when you stir.',
        },
        {
          title: 'Add the rice',
          text:
            'Add the rinsed rice to the hot milk and stir well. Keep the heat low so that the milk simmers very gently, with small bubbles. Stir for the first two minutes. This stops the grains from sticking together or sinking to the bottom.',
          why: 'When rice goes into hot milk, the grains stay separate at first. So they cook evenly.',
          cue: 'The rice floats and spreads through the milk. The milk stays a clear creamy white.',
        },
        {
          title: 'Simmer slowly, stirring',
          text:
            'Cook for 35–40 minutes on low heat. Stir every 3–4 minutes and scrape the base and sides. The rice will swell, turn soft and start to break. The milk will become thick and reduce by a quarter. Add a spoon of hot milk if it gets too thick.',
          why: 'Slow cooking pulls the starch out of the rice into the milk. This makes it thick in a natural way, with nothing added.',
          cue: 'The rice is soft when you press it. The milk coats the spoon in a light creamy layer.',
        },
        {
          title: 'Taste and check the texture',
          text:
            'Take a spoonful, cool it, and taste it. The rice should be fully soft, with no hard centre. The milk-rice should be as thick as thin porridge. If it is thin, simmer for a few minutes more. If it is thick, add a splash of hot milk.',
          why: 'This is the last time you can change the texture before you add the sweetener. Sweetness can hide rice that is not fully cooked.',
          cue: 'The grains squash easily, and the milk-rice flows slowly from the spoon.',
        },
        {
          title: 'Cool slightly, then sweeten',
          text:
            'Switch off the heat and let the milk-rice stand for 10 minutes. It should stop bubbling and be just hot, not boiling. Stir in the honey or jaggery one spoonful at a time, until it is gently sweet. Add the pinch of cardamom if you are using it.',
          why: 'Honey loses its gentle flavour when boiled. Jaggery can split the milk if you add it to a boiling pot. Sweetening off the heat avoids both problems.',
          cue: 'The honey or jaggery melts in and the milk does not split. The milk-rice looks smooth and pale golden.',
        },
        {
          title: 'Serve into a clean bowl for the offering',
          text:
            'Ladle the first portion into the plain offering bowl. Wipe the rim with a clean cloth and place the bowl on a small banana leaf or plate. Do not taste from the offering bowl. The rest stays covered in the pot until the offering is made.',
          why: 'The offering is made before anyone eats, as a way of giving thanks. Keeping the offering portion clean is a sign of respect.',
          cue: 'The bowl is neat and warm, and there are no drips on the rim.',
        },
        {
          title: 'Let it cool before sharing',
          text:
            'After the offering, let the rest of the milk-rice cool for another 10 minutes. Then it is comfortable to eat, most of all for children and elders. Stir it once gently before serving.',
          why: 'Very hot milk-rice can burn the mouth. A short rest also lets the flavour settle.',
          cue: 'The milk-rice is gently warm, and no steam rises when you stir it.',
        },
      ],
      offering:
        'It is offered in a simple bowl before the Buddha, along with flowers, lamps and incense. Then it is shared with everyone gathered there.',
      ritual: [
        'Begin with a moment of quiet thought or a short verse of thanks. Many communities remember Sujata’s offering and the Middle Way as they cook.',
        'Place the bowl of milk-rice on a clean shrine or table in front of the Buddha image. Keep lit lamps, fresh flowers and incense with it. Communities of monks and nuns may chant the verses of homage to the Triple Gem (Buddham saranam gacchami).',
        'Offer the bowl with both hands and bow a little. Leave it before the image for a few minutes of silent thought.',
        'Where a sangha is present, invite the monks and nuns to receive the first portion (dana). Then share it with the other pilgrims and visitors, who are not monks or nuns.',
        'The milk-rice is given out in small bowls or leaf cups. People receive it with both hands and eat it together mindfully. They feel thankful to the donor and the cook.',
      ],
      serving:
        'Serve it warm in small bowls with a spoon. Keep it plain. At Bodh Gaya, milk-rice is often given to pilgrims in disposable bowls during the Buddha Purnima celebrations. A portion of 3–4 tablespoons per person is a generous serving.',
      storage:
        'Eat it the same day. Do not leave cooked milk-rice out for long, above all in warm weather. Put leftovers in a covered container in the fridge quickly, and keep them for up to 24 hours. Warm it gently before serving.',
      troubleshooting: [
        {
          problem: 'The milk-rice is too thin.',
          fix: 'Simmer for 10 minutes more on low heat and keep stirring. Or mash a spoonful of rice against the side to let out starch.',
        },
        {
          problem: 'The honey has made the milk-rice taste bitter or thin.',
          fix: 'The milk-rice was too hot when the honey went in. Next time let it cool more before you sweeten it, and use a lighter honey.',
        },
        {
          problem: 'The milk-rice split when jaggery was added.',
          fix: 'The mixture was too hot. Next time cool it more. Melt the jaggery into a syrup first and then add it.',
        },
        {
          problem: 'There is a layer of rice stuck to the base.',
          fix: 'The heat was too high. Pour out the good milk-rice without scraping, and soak the pot.',
        },
      ],
      variations: [
        'Some communities use jaggery in place of honey. This fits the village setting of Sujata’s offering.',
        'Sri Lankan Buddhists make kiribath. This is rice cooked in coconut milk with a pinch of salt and cut into diamond shapes. It is eaten on auspicious (lucky) days and at Vesak.',
        'Tibetan Buddhist communities offer a dish of rice and butter called dresil on festival days. It is sweetened with sugar and raisins.',
        'Vegan households can use thick rice milk or coconut milk and cook the rice in it. But this is a modern change.',
        'In summer, the milk-rice may be served chilled with a little extra honey.',
      ],
      tips: [
        'Keep the dish simple. Its purpose is humility and thankfulness, not richness.',
        'Use clean vessels kept only for food and offerings.',
        'Share the milk-rice freely, because dana (giving) is the heart of this observance.',
      ],
      differs: 'No spices. Honey added off the heat.',
    },
  ],
}

export default recipe
