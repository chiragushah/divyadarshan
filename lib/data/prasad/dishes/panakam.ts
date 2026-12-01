import type { PrasadRecipe } from '../types'

const recipe: PrasadRecipe = {
  id: 'panakam',
  name: 'Panakam',
  alsoCalled: 'Panaka · Panha · Pana · పానకం',
  category: 'Drink',
  summary: 'A cool drink of jaggery and ginger, offered on Rama Navami and Narasimha Jayanti.',
  meaning:
    'Panakam is the spring and summer offering of the South. It is cool, sweet and gently spicy. It is served beside kosambari at Rama Navami. Tradition says that cool drinks were served at Rama’s coronation, so people offer it to him. Narasimha, the fierce form of Vishnu, is also cooled with panakam. The recipe changes from state to state. Telangana uses pepper and dry ginger. Karnataka uses lemon. Maharashtra uses cooked raw mango. All three share one idea: unrefined sugar, a warming spice and a cooling liquid. The drink is served in small cups to everyone who comes to the house or temple. In this way people meet the heat of Chaitra and Vaishakha with generous giving.',
  variants: [
    {
      id: 'telangana-andhra',
      region: 'Telangana & Andhra Pradesh (Bhadrachalam)',
      culture: 'Telugu Vaishnava; Sri Rama Navami Kalyanam',
      title: 'Panakam (Bhadrachalam style)',
      intro:
        'This is the panakam given out at the Sita Rama Kalyanam in Bhadrachalam. Dry ginger (sonti) and crushed black pepper give it a gentle heat. It is served cool in small cups, with vadapappu (soaked moong) on the side.',
      story:
        'The Bhadrachalam temple stands on the Godavari in Telangana. Every Sri Rama Navami, the Sita Rama Kalyanam is performed there. Panakam is given to the huge crowds who come. Vadapappu and chalimidi (a sweet of jaggery and rice flour) are given with it. In Telugu homes the festival is called Sri Rama Navami. The panakam is made in the morning for the puja. Then it is served through the day to all who visit the house.\n\nThe drink is simple. Jaggery is melted in cold water. Dry ginger (sonti), cardamom and a little black pepper give it a nice smell. The water cools the body. The warming spices stop the body from getting too cold in the afternoon heat. It is usually made in a large clay pot or brass vessel. This keeps it cool in a natural way. It is poured with a ladle into small steel cups.\n\nThe panakam of Telangana and Andhra is different from the Karnataka and Maharashtra versions. It uses three spices, sonti, pepper and cardamom, and no lemon or fresh ginger. It is also usually served with vadapappu, a plain salad of soaked moong. So the festival food has a sweet, warm drink and also a cool food with protein.',
      serves: '6–8 glasses',
      prep: '10 min',
      cook: '5 min',
      equipment: [
        'A clay pot (kunda) or steel vessel — clay keeps the drink cool through the afternoon in a natural way. It is also the traditional vessel for serving.',
        'A fine steel strainer or muslin cloth — jaggery often has sand or fibre in it. People see a clear panakam as more pure.',
        'A small saucepan — to melt the jaggery gently if it is hard. You do not need to boil the whole drink.',
        'A ladle and small steel cups — for serving. Rinse the cups after each person.',
      ],
      ingredients: [
        {
          items: [
            '1 cup (200 g) powdered jaggery — use clean jaggery that is pale to golden. Very dark jaggery can taste burnt and make the drink brown',
            '4 cups (950 ml) cold filtered water — if you can, chill it in a clay pot for an hour first',
            '1 tsp dry ginger powder (sonti podi) — freshly ground powder smells much nicer than the tin from the shop',
            '1/2 tsp cardamom powder — grind only the seeds. The husk makes the drink bitter',
            '1/4 tsp freshly cracked black pepper — crack it roughly just before you use it, for the best sharp taste',
            '1 tsp lemon juice (optional) — a few drops make the taste brighter, but lemon is not part of the strictly traditional drink',
            '4 tulsi leaves for floating — an optional decoration. Wash them and pat them dry',
          ],
        },
      ],
      mise: [
        'Powder or grate the jaggery. Pick out by hand any stones or fibres that you can see.',
        'Chill the water. Or fill the clay pot an hour before, so that the pot cools the water.',
        'Grind the cardamom and crack the pepper just before you make the drink, so that they taste fresh.',
        'Wash the cups, ladle and strainer. Keep a clean cloth ready to cover the pot.',
      ],
      method: [
        {
          title: 'Dissolve the jaggery in warm water',
          text:
            'Put the powdered jaggery in a bowl with one cup of the water. Warm the water a little if needed. Stir with a spoon for about two minutes and press the lumps against the side. Stop when all the jaggery has melted into a smooth syrup.',
          why: 'Jaggery melts much faster in a little warm water than in a lot of cold water. This also means no gritty layer at the bottom of the finished drink.',
          cue: 'The syrup is smooth and amber (golden-brown). No lumps are left when you lift the spoon.',
        },
        {
          title: 'Strain the syrup',
          text:
            'Pour the jaggery syrup through a fine steel strainer or muslin cloth into the clay pot or serving vessel. Press gently with the spoon to get all the liquid out. The sand, fibres and dust stay behind.',
          why: 'Unrefined jaggery often has grit in it. Nobody wants to find grit in a cup of panakam given out at a festival.',
          cue: 'The strained syrup is clear and bright. The strainer holds only a little brown waste.',
        },
        {
          title: 'Add the cold water',
          text:
            'Pour the remaining three cups of cold water into the vessel. Stir for half a minute so that the syrup spreads evenly. Taste it. It should be nicely sweet, but not as sweet as syrup.',
          why: 'Add the water now, so that you can taste and correct the sweetness before the spices go in. The spices will change how sweet the drink seems.',
          cue: 'The drink is an even pale amber. There are no lines of heavy syrup at the bottom.',
        },
        {
          title: 'Whisk in the dry ginger',
          text:
            'Put the dry ginger powder in a small bowl. Add two spoonfuls of the panakam and mix it to a smooth paste. Pour the paste back and whisk the whole drink for a minute. Let it settle for a moment.',
          why: 'If you sprinkle dry ginger straight on cold liquid, it forms lumps and floats. Making a paste first spreads it evenly.',
          cue: 'There are no floating lumps. The drink has a light, warm, spicy smell.',
        },
        {
          title: 'Add cardamom and pepper',
          text:
            'Sprinkle in the cardamom powder and the crushed black pepper, and stir slowly. Taste again. The pepper should give a gentle warmth at the back of the throat, not a sharp heat.',
          why: 'Pepper is strong. Too much makes the drink hard for children to drink. Too little loses the special sharp taste of Bhadrachalam panakam.',
          cue: 'You smell cardamom first, then ginger. After a sip you feel a mild warmth on the tongue.',
        },
        {
          title: 'Adjust with lemon and rest',
          text:
            'Add a few drops of lemon juice, if you are using it, and stir once. Cover the pot with a clean cloth. Let the panakam rest for 15 minutes. The tastes mix together, and any fine bits sink to the bottom.',
          why: 'Sonti and pepper give out their taste slowly in cold liquid. Resting gives them the time to do this.',
          cue: 'After 15 minutes the drink tastes smoother. The sweetness and the spice are in balance.',
        },
        {
          title: 'Serve cool in small cups',
          text:
            'Ladle gently from the top of the pot into small steel cups. Leave the fine bits at the bottom behind. Float a tulsi leaf on each cup if you like. Hand out the cups with the right hand.',
          why: 'When you ladle from the top, you do not stir up the bits at the bottom. They would make the cups cloudy and taste gritty.',
          cue: 'Each cup is clear amber with a tulsi leaf floating on top. Cool drops of water form on the outside of the steel.',
        },
      ],
      offering:
        'It is offered with kosambari or vadapappu at noon on Rama Navami. Noon is the hour of Rama’s birth. It is served from a clean pot in small cups.',
      ritual: [
        'Fill a small steel cup with panakam. Place it on a banana leaf or plate before the pictures or idols of Rama, Sita, Lakshmana and Hanuman.',
        'Place the vadapappu and chalimidi beside it. Offer them with the words “Nivedayami” while a lamp burns on the left.',
        'At noon, the hour of Rama’s birth, perform the aarti. Show camphor to the offerings, then ring a small bell.',
        'Serve the elders and children first. Hand each one a cup with the right hand, and then a small spoon of vadapappu.',
        'Keep the pot at the door, so that visitors and people passing by can also be offered a cup. This open welcome is part of the festival.',
      ],
      serving:
        'Serve it chilled or at room temperature in small steel cups, about 100 ml per person. Serve a spoon of vadapappu on the side. In Bhadrachalam the panakam is served from large vessels to thousands of pilgrims. At home it is offered to every guest all through the day.',
      storage:
        'It is best on the day it is made. It keeps in the fridge for up to two days. But the taste of the spices gets weak, and in warm weather the jaggery may ferment slightly. Stir it well and taste it before serving.',
      troubleshooting: [
        {
          problem: 'The panakam is gritty.',
          fix: 'The jaggery was not strained. Pass the drink through a fine cloth and let it settle before you ladle it. Next time, always strain.',
        },
        {
          problem: 'It tastes bitter.',
          fix: 'The dry ginger was boiled or was old. Use fresh ginger powder and never boil it. Add a teaspoon of jaggery to balance the taste.',
        },
        {
          problem: 'Ginger and pepper clump on the surface.',
          fix: 'The spices were added dry to cold liquid. First make a paste with a little of the panakam, then whisk it back in.',
        },
        {
          problem: 'It is too sweet.',
          fix: 'Add another half cup of cold water and a few drops of lemon juice. Different brands of jaggery are not equally sweet.',
        },
      ],
      variations: [
        'Bhadrachalam-style offerings sometimes add a pinch of edible camphor (pachai karpooram) and a few strands of saffron.',
        'Some Andhra households mix jaggery with a spoon of sugar to get a lighter colour.',
        'For a vrat (fast): if your fast is strict, use only sendha-safe spices. Most Rama Navami fasts allow panakam, because it has no grains.',
        'Jain households may leave out pepper and ginger, as their custom says. Sweet jaggery water with cardamom is acceptable.',
        'Vegan and gluten-free: the drink is naturally both.',
      ],
      tips: [
        'Do not boil the ginger in the syrup. It turns bitter.',
        'Let the drink settle for 15 minutes before serving. The fine bits of jaggery fall to the bottom, and you can leave them behind.',
        'A clay pot keeps the drink cool without ice. This is the traditional way to serve it.',
      ],
      differs: 'Dry ginger and black pepper, with tulsi. Served with vadapappu.',
    },
    {
      id: 'karnataka',
      region: 'Karnataka',
      culture: 'Kannada Vaishnava and Madhva households',
      title: 'Panaka',
      intro:
        'The panaka of Karnataka has a brighter and more sour taste. It has fresh ginger juice and lemon, with cardamom and a little nutmeg. It is served with kosambari and majjige (buttermilk). The three together are called the “Rama Navami trio”.',
      story:
        'In Karnataka, many temples celebrate Rama Navami for nine days. The last day is marked by the Rama Pattabhisheka. At home, the main event is a noon puja. The offering after it is panaka, kosambari and majjige (spiced buttermilk). The three are seen as a very small meal: a sweet, a salad and a cooling drink. They are given to anyone who comes to the door.\n\nThe Kannada panaka is made with jaggery, water, fresh ginger juice and lemon. Cardamom, and sometimes nutmeg, gives it a nice smell. The sour lemon makes it different from the Telugu version. The fresh ginger gives a bright heat, not a smoky one. It feels lighter on the tongue, and it is refreshing in the heat of April.\n\nMadhva and Smartha households in Udupi, Bengaluru and Mysuru may differ in small ways. Some add a few pepper corns. Others add a leaf or two of tulsi. But the main rule stays the same. The drink should taste sweet first, then sour, then gently of ginger.',
      serves: '6–8 glasses',
      prep: '10 min',
      cook: 'None',
      equipment: [
        'A steel or brass vessel with lid — brass is traditional for festival offerings, and it keeps the drink clean.',
        'A grater and a small piece of muslin — to grate the ginger and squeeze out the juice without fibre.',
        'A fine strainer — to remove grit from the jaggery and any lemon seeds.',
        'Small steel tumblers — for serving. Each person gets one tumbler.',
      ],
      ingredients: [
        {
          items: [
            '3/4 cup (150 g) powdered jaggery — clean, golden jaggery works best. Do not use white jaggery that is bleached with chemicals',
            '4 cups (950 ml) water — cold and filtered. Room temperature is fine if the pot is clay',
            '1 tbsp fresh ginger juice — grate a 1-inch piece and squeeze it through muslin. Fresh juice tastes brighter than powder',
            '2 tbsp fresh lemon juice — from a real lemon, with the seeds strained out. Bottled juice tastes dull and like metal',
            '1/2 tsp cardamom powder — freshly ground from seeds',
            '1 pinch nutmeg or a drop of rosewater (optional) — gives a festive smell of flowers. Use very little',
            '1 pinch edible camphor (optional) — only if the label says edible (pachai karpooram). Leave it out if you are not sure',
          ],
        },
      ],
      mise: [
        'Wash the ginger and scrape off the skin with a spoon. Grate it finely just before you squeeze out the juice.',
        'Roll the lemons on the counter before you cut them, so that they give more juice. Remove the seeds.',
        'Powder the jaggery and remove any stones. Then warm half a cup of the water, ready to melt the jaggery.',
        'Rinse the vessel and tumblers. Keep a clean cloth ready to cover the vessel.',
      ],
      method: [
        {
          title: 'Dissolve the jaggery',
          text:
            'Put the powdered jaggery in a bowl and pour half a cup of lukewarm water over it. Stir for two minutes and press the lumps with the back of a spoon. It should become a smooth, thin syrup with no grains.',
          why: 'A little warm water melts the jaggery fully and quickly. Cold water leaves fine bits at the bottom.',
          cue: 'The syrup runs off the spoon in a thin amber (golden-brown) stream. When you scrape the bowl, you feel no grit.',
        },
        {
          title: 'Strain into the vessel',
          text:
            'Pour the syrup through a fine strainer into the serving vessel. Rinse the strainer with a little more water to catch the last of the sugar. Throw away the grit that is left behind.',
          why: 'Jaggery picks up dust and fibre while it is stored, and these go into the syrup. Straining gives a clean, clear panaka.',
          cue: 'The liquid in the vessel is clear and golden. Nothing floats in it.',
        },
        {
          title: 'Add the remaining water',
          text:
            'Pour in the rest of the water, about three and a half cups. Stir gently for thirty seconds until the syrup is spread evenly. Taste the mixture. Correct the sweetness with a little more jaggery or water before you add anything sour.',
          why: 'It is easier to correct the sweetness before you add the lemon. Sour tastes make the drink seem less sweet than it is.',
          cue: 'It tastes nicely sweet, like lightly sweetened water. The colour is a pale golden amber.',
        },
        {
          title: 'Stir in ginger juice',
          text:
            'Add the fresh ginger juice and stir for ten seconds, so that it spreads through the whole vessel. Taste a spoonful from the middle. You should get a clear, warm taste of ginger. It should fade gently and not burn the throat.',
          why: 'Ginger juice gives a heat and brightness that dry spices cannot give. Too much will hide the cardamom, so add it with care.',
          cue: 'A fresh, sharp smell of ginger rises from the top. A sip leaves a pleasant tingle.',
        },
        {
          title: 'Add lemon juice and cardamom',
          text:
            'Strain the lemon juice into the vessel. Add the cardamom powder and stir slowly. Taste again and correct it. The drink should be sweet first, then sour, then bright with ginger. The smell of cardamom should run through it all.',
          why: 'Lemon balances the heavy taste of jaggery. It makes the drink refreshing and not too sweet.',
          cue: 'The first taste is sweet. A clean sour taste follows. The taste left in the mouth smells nice.',
        },
        {
          title: 'Add the optional aromatics',
          text:
            'If you are using them, add a pinch of nutmeg or a drop of rosewater, and a tiny bit of edible camphor. Stir once only. Cover the vessel with a lid or a clean cloth, so that nothing falls in while it rests.',
          why: 'These small additions show that it is festival panaka, but they are strong. Added at the end, they give a nice smell and do not take over.',
          cue: 'When you lift the lid, a light flowery or cool smell rises. It is gentle and does not smell like medicine.',
        },
        {
          title: 'Rest and serve',
          text:
            'Let the panaka rest for 10–15 minutes, so that the tastes mix together. Ladle gently from the top into small steel tumblers. Do not take the fine bits at the bottom. Serve at once, while it is cool.',
          why: 'Resting makes the tastes smooth and lets the fine bits settle. Serving it cool keeps the lemon fresh.',
          cue: 'The drink tastes smooth and balanced. The ginger and lemon are no longer sharp.',
        },
      ],
      offering:
        'It is offered at the midday aarti along with kosambari, majjige and fruit. It is given first to the children and elders.',
      ritual: [
        'Fill a small tumbler with panaka. Place it on a plate before the pictures of Rama, Sita, Lakshmana and Hanuman.',
        'Place the kosambari in a small bowl and the majjige in another tumbler beside it. Offer all three with the words “Nivedayami”.',
        'At midday, the time of Rama’s birth, perform the aarti. Sing the Rama stuti and wave a camphor flame before the offerings.',
        'Take a tulsi leaf and place it on the panaka. Then lift the plate gently and show it to the deity.',
        'Serve the children and elders first, and hand out the tumblers with the right hand. Offer what is left to visitors.',
      ],
      serving:
        'Serve it in small tumblers, about 100 ml each. Give a spoon of kosambari on the side and a sip of majjige afterwards. In temples the three items are given from a single plate at the end of the noon aarti.',
      storage:
        'It is best the same day. Keep it covered in a cool place. It keeps in the fridge for up to a day, but lemon juice loses its fresh taste with time. Stir well before serving.',
      troubleshooting: [
        {
          problem: 'The panaka tastes harsh and sharp.',
          fix: 'There is too much ginger or lemon. Add a spoonful of melted jaggery and a little water to bring the tastes back into balance.',
        },
        {
          problem: 'It has a metallic or bitter taste.',
          fix: 'You used bottled lemon juice, or the white inner skin of the squeezed lemon got in. Use fresh juice and do not squeeze the lemon too hard.',
        },
        {
          problem: 'The drink is cloudy and full of fibre.',
          fix: 'The ginger juice was not strained. Pass the drink through a fine cloth. Next time, use muslin for the ginger.',
        },
      ],
      variations: [
        'Add a few crushed black peppercorns for a warmer taste, as some households in North Karnataka do.',
        'Add four tulsi leaves and one saffron strand for temple-style festival panaka.',
        'For a vrat (fast): the drink is generally allowed. Use fresh ginger and lemon. Leave out the nutmeg and rosewater if your fast is strict.',
        'Jain households often leave out ginger. A drink of lemon, jaggery and cardamom is a good choice in its place.',
        'Vegan and gluten-free: the drink is naturally both.',
      ],
      tips: [
        'Use only fresh lemon. Bottled juice makes the drink taste like metal.',
        'Measure the ginger juice. Too much makes the drink sharp.',
        'Taste before you add the lemon. Jaggery is not always equally sweet, and lemons are not always equally sour.',
      ],
      differs: 'Fresh ginger and lemon. No dry ginger or pepper.',
    },
    {
      id: 'maharashtra-kairi-panha',
      region: 'Maharashtra',
      culture: 'Marathi households — Chaitra Gauri, Gudi Padwa, Akshaya Tritiya',
      title: 'Kairi Panha (raw-mango panha)',
      intro:
        'Raw green mango is boiled and mashed into a thick pulp. It is sweetened with jaggery and then thinned with water. It is served at Chaitra Gauri haldi-kumkum, on Akshaya Tritiya and at Ram Navami. This is the season of mango.',
      story:
        'Raw green mangoes (kairi) come to Maharashtra in March and April. With them comes kairi panha, the best-loved summer cooler of the state. It is a part of Chaitra Gauri. In this month-long festival, women set up a swing with the Goddess Gauri and hold haldi-kumkum gatherings. Guests are given soaked chana, sprouts and a glass of panha. People also drink it on Akshaya Tritiya and offer it at Ram Navami.\n\nThe method is different from the clear Telugu and Kannada panakam. Here the mango is boiled whole until the skin wrinkles. Then the flesh is scraped out and mashed with jaggery and spices. This makes a thick concentrate (a strong base). It is thinned with water just before serving. The drink is sweet and sour and smells nice. Its colour is pale gold or saffron. It is thicker than water, more like a thin puree.\n\nThe flavours are cardamom, saffron and roasted cumin, not ginger and pepper. Many Maharashtrian households make a large batch of concentrate. They keep it in the fridge or freezer for the whole season. People believe it cools the body and protects against loo, the hot summer wind.',
      serves: '4–5 glasses',
      prep: '10 min',
      cook: '15 min',
      equipment: [
        'A medium pot with lid — to boil the whole mangoes. A pressure cooker also works (two whistles).',
        'A sieve and wooden spoon — to press the pulp through and remove fibre and stringy bits.',
        'A small bowl — to soak the saffron in warm milk or water.',
        'A tall jug — to thin and serve the panha, and to chill it in the fridge.',
      ],
      ingredients: [
        {
          items: [
            '2 medium raw green mangoes (about 400 g) — choose firm, sour, dark green ones that are not turning yellow. Sweet mangoes make a dull panha',
            '3/4 cup (150 g) grated or powdered jaggery — golden jaggery gives the traditional colour. Add or take away a tablespoon to suit your taste',
            '3 cups cold water — filtered, to thin the concentrate just before serving',
            '1/2 tsp cardamom powder — freshly ground, for a nice smell',
            '8–10 saffron strands soaked in 1 tbsp warm milk or water — soak for 10 minutes so that the colour comes out',
            '1/2 tsp roasted cumin powder (optional) — dry-roast the cumin lightly and powder it. It gives a deep savoury taste',
            'A pinch of salt — brings out the taste of the mango and balances the sweetness',
          ],
        },
      ],
      mise: [
        'Wash the mangoes well. If the skins are very tough, scrub them under running water.',
        'Soak the saffron in warm milk or water in a small bowl. Leave it for ten minutes.',
        'Grate or powder the jaggery and remove any stones.',
        'Dry roast a teaspoon of cumin seeds on low heat for one minute, until they smell nice. Cool them and grind to a powder.',
      ],
      method: [
        {
          title: 'Boil the mangoes whole',
          text:
            'Place the washed mangoes in a pot with enough water to half-cover them. Cover and boil on medium heat for 12 to 15 minutes, and turn them once. They are done when the skin wrinkles and the flesh feels soft when pressed.',
          why: 'Boiling the mangoes whole stops the pulp from getting watery. It also makes the skin easy to peel off afterwards.',
          cue: 'The skin is wrinkled and dull. A fork slides into the mango very easily.',
        },
        {
          title: 'Cool and peel',
          text:
            'Lift the mangoes out with a spoon and let them cool for 10 minutes. Peel off the skin with your fingers. It should come away easily. Hold each mango over a bowl and scrape off all the pulp with a spoon. Throw away the stone.',
          why: 'Cooling saves your fingers from burns. Peeling by hand, and not cutting the mango, keeps the flesh whole and wastes less.',
          cue: 'You have a bowl of thick, greenish pulp. Threads of fibre stick to the stone that you throw away.',
        },
        {
          title: 'Sieve the pulp',
          text:
            'Mash the pulp with a spoon. Then press it through a sieve into a clean pan. Scrape the underside of the sieve often, so that all the thick pulp drops through. Throw away the fibre that is left.',
          why: 'Mango fibre makes the drink stringy and unpleasant. Sieving gives a smooth panha.',
          cue: 'The pulp in the pan is smooth and thick, like a loose puree. It has no strings.',
        },
        {
          title: 'Cook with jaggery',
          text:
            'Add the grated jaggery to the pulp and place the pan on low heat. Stir for three minutes, until the jaggery melts fully and the mixture just starts to simmer (cook with small bubbles). Switch off the heat and let it cool.',
          why: 'Warming melts the jaggery quickly. It also takes away a little of the raw taste of the mango. Hard boiling would make the colour dark and the taste dull.',
          cue: 'The mixture is shiny and a little thicker. It smells sweet and sour, and the spoon feels no grit.',
        },
        {
          title: 'Add the flavourings',
          text:
            'When it is cool, stir in the cardamom, the saffron with its soaking milk, the cumin powder and a pinch of salt. Taste the concentrate. It should be very strongly sweet and sour, because you will thin it with water.',
          why: 'Add the cardamom and saffron when the pulp is cool. This keeps their gentle smell, which would be lost in the heat.',
          cue: 'A rich smell of saffron and cardamom rises from the bowl. The colour turns a warm yellow-gold.',
        },
        {
          title: 'Dilute with cold water',
          text:
            'Pour the concentrate into a tall jug. Add the cold water little by little and keep stirring. Stop when it is thin enough to drink, like thin cream. Taste it and add more water or jaggery if needed.',
          why: 'You add the water at the end, so that you can control how strong the drink is. Concentrate that is already thinned loses its taste quickly.',
          cue: 'The drink pours easily from the jug and coats the spoon thinly. The sweet and sour tastes are in balance.',
        },
        {
          title: 'Chill and serve',
          text:
            'Keep the jug in the fridge for at least one hour. Then stir well and pour into small glasses. Serve it cold. Float a saffron strand on top if you like. Offer a second round to anyone who asks.',
          why: 'Chilling makes the tastes softer and the panha more refreshing. Stirring before you pour mixes back any pulp that has settled.',
          cue: 'The glasses are lightly misted on the outside. The panha is cold and smooth.',
        },
      ],
      offering:
        'On Chaitra Gauri it is offered to Gauri along with soaked chana dal with raw mango (ambe dal), and it is served to every visitor. On Ram Navami it is offered to Rama and Hanuman.',
      ritual: [
        'On Chaitra Gauri, fill a small silver or steel cup with panha. Place it on a plate in front of the swing or idol of the Goddess Gauri.',
        'Offer it along with the soaked chana, a piece of fruit and a spoon of the haldi-kumkum. Say the words “Naivedyam samarpayami”.',
        'Perform the aarti. Then call the women of the neighbourhood for the haldi-kumkum ceremony.',
        'Apply haldi and kumkum to each woman’s forehead. Give her a small cup of panha, a spoon of soaked chana and a gift (vaan).',
        'On Ram Navami, offer the panha to Rama and Hanuman at noon. Then give it to all who visit the house.',
      ],
      serving:
        'Serve it chilled in small glasses, about 100 ml each. At Chaitra Gauri gatherings, serve soaked chana on the side. It is also served as a welcome drink on summer afternoons, with a pinch of roasted cumin sprinkled on top.',
      storage:
        'Keep the concentrate without adding water. It keeps in the fridge for up to three days in a clean glass jar. In the freezer, in ice-cube trays, it keeps for a couple of months. Thin only as much as you need.',
      troubleshooting: [
        {
          problem: 'The panha is too sour.',
          fix: 'The mangoes were very sour. Stir in a tablespoon more of melted jaggery and a spoon of water. Next time, use a slightly riper mango.',
        },
        {
          problem: 'It is stringy.',
          fix: 'The pulp was not sieved well. Press it through a finer sieve or a cloth to remove the fibre.',
        },
        {
          problem: 'The colour is dull brown.',
          fix: 'The jaggery was very dark or the pulp was cooked too long. Use golden jaggery and cook only until the jaggery melts.',
        },
        {
          problem: 'It tastes flat.',
          fix: 'A pinch of salt and a little more cardamom will bring the taste back. Freshly squeezed lemon juice can also brighten a dull concentrate.',
        },
      ],
      variations: [
        'Add a few mint leaves when you thin the drink. This cooling change is popular in Pune summers.',
        'Use sugar in place of jaggery for a lighter, more yellow panha.',
        'For a vrat (fast): leave out the cumin and salt if your fast does not allow them. You can use rock salt (sendha) in place of ordinary salt.',
        'Jain households can make the same drink without any change. It has no onion, garlic or root vegetables.',
        'Vegan and gluten-free: the drink is naturally both. Use water in place of milk for the saffron.',
      ],
      tips: [
        'Choose sour, very firm mangoes. Sweet mangoes make a dull panha.',
        'You can freeze the concentrate in cubes for the season.',
        'Stir the jug just before serving. The pulp settles quickly.',
      ],
      differs: 'Cooked raw mango with jaggery and saffron. No ginger.',
    },
  ],
}

export default recipe
