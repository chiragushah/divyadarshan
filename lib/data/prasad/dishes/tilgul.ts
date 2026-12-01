import type { PrasadRecipe } from '../types'

const recipe: PrasadRecipe = {
  id: 'tilgul',
  name: 'Til-Gul Sweets',
  alsoCalled: 'Tilgul · Tilachi Vadi · Ellu Bella · Til Chikki · तिळगुळ',
  category: 'Sweet',
  summary: 'Sweets of sesame and jaggery, made for Makar Sankranti and Uttarayan.',
  meaning:
    'Makar Sankranti comes in the cold season, and sesame and jaggery warm the body. A Marathi saying goes, “til-gul ghya, god god bola”. It means: take the sweets and speak sweetly. The festival marks the day the sun turns northwards. The foods of the day suit the season. Sesame is rich in oil and gives heat. Jaggery is the raw sugar of the sugarcane harvest. Maharashtra rolls them into soft ladoos, and people exchange them with the greeting. Gujarat pours them as a thin brittle (chikki). People eat it on the roof during Uttarayan, the kite festival. Karnataka mixes ellu-bella. This is a dry mix of sesame, peanuts, fried gram, coconut and jaggery cubes. People carry it on a decorated plate from house to house. The three are made in different ways and taste different. But all three carry the same message of friendship and a new beginning.',
  variants: [
    {
      id: 'maharashtra-ladoo',
      region: 'Maharashtra',
      culture: 'Marathi households — Makar Sankranti',
      title: 'Tilache Ladoo',
      intro:
        'These sesame balls are soft and crunchy at the same time. Jaggery syrup holds them together, and cardamom gives the flavour. A small plate is offered to Surya. People exchange the balls with the greeting “Til-gul ghya”.',
      story:
        'In Maharashtra, Makar Sankranti is the day of til-gul. In the days before the festival, Marathi kitchens fill with the smell of roasting sesame. Families often make several kinds. There is tilache ladoo, and tilachi vadi (a flat barfi). There is also halwa, which is sesame beads coated with sugar. These beads are known as halwyache dagine. Children wear them at the Bor Nahan ceremony.\n\nExchanging the sweets is as important as the sweets. Married women hold haldi-kumkum gatherings through the month after Sankranti. Every guest leaves with til-gul and a small gift. People say that old family quarrels are forgotten on this day. The greeting means “take this til-gul and speak sweet words”. It is a simple way to start the new season on good terms.\n\nThe ladoo is the simplest form. A well-made tilache ladoo is not hard like a rock. It is crisp at the first bite, and then it melts. It holds together without a lot of syrup. All of this depends on cooking the jaggery to the right stage. The recipe below explains this in detail.',
      serves: '15–18 ladoos (about 25 g each)',
      prep: '15 min',
      cook: '20 min',
      equipment: [
        'Heavy-bottomed kadai or pan — jaggery syrup burns quickly in a thin pan and turns bitter',
        'Wide steel plate or tray — to cool the roasted sesame, and to rest the mixture while you shape',
        'Small steel bowl of cold water — to test the syrup stage. You drop a little syrup into it',
        'Wooden spoon or steel ladle — for mixing. Wood does not carry heat to your hand',
        'Small bowl of ghee — to grease your palms so that the hot mixture does not stick',
      ],
      ingredients: [
        {
          group: 'Sesame mixture',
          items: [
            '1 cup (150 g) white sesame seeds — they can be with or without the skin, but choose fresh, white seeds with no dusty smell. Old sesame tastes bitter',
            '1/4 cup roasted peanuts, coarsely crushed — rub off the skins. Crush them to the size of rice grains so that they do not turn oily',
            '2 tbsp dry coconut, grated and toasted — adds sweetness and volume. Toast it lightly until it just turns pale',
          ],
        },
        {
          group: 'Jaggery syrup',
          items: [
            '1 cup (about 200 g) chopped jaggery — a soft golden jaggery gives a mild taste. Do not use one that is rock-hard or very dark. Chop it fine so that it melts evenly',
            '2 tbsp water — only enough to start the melting. With too much water, the syrup takes longer to reach the right stage',
            '1 tsp ghee — stops sticking and gives a shine',
            '1/2 tsp cardamom powder — crushed fresh from green cardamom seeds, for a nice smell',
          ],
        },
        {
          group: 'For shaping',
          items: [
            '1 tbsp ghee, extra — to grease your palms. You cannot shape the ladoos with dry hands',
          ],
        },
      ],
      mise: [
        'Roast the sesame, peanuts and coconut. Spread them on a plate so that they cool. Do this first. The syrup is made at the very end.',
        'Chop the jaggery into small pieces so that it all melts at the same speed. Large pieces burn on the outside before the middle melts.',
        'Fill a small bowl with cold water. Keep it next to the stove for testing the syrup.',
        'Grease a plate with a little ghee. Keep a bowl of ghee ready for your palms.',
        'Make sure all the ingredients are measured and kept in a row. Once the syrup is ready, you will have about a minute before it starts to set.',
      ],
      method: [
        {
          title: 'Dry roast the sesame',
          text: 'Put the sesame seeds in a dry kadai on low heat. Stir all the time for 3–4 minutes. Do not use oil. The seeds will start to pop and turn very pale gold. Then move them to a plate. Spread them in a thin layer so that they stop cooking.',
          why: 'Roasting takes away the raw, slightly bitter taste. It gives the nutty flavour that makes til-gul. If you leave the seeds in the hot pan, they keep cooking. They turn bitter and brown.',
          cue: 'The seeds make a soft popping sound and smell sweet and nutty. They turn from white to the colour of pale sand. A seed pressed between the fingers crumbles easily.',
        },
        {
          title: 'Toast the coconut and mix the dry ingredients',
          text: 'In the same pan, toast the grated dry coconut for a minute on low heat. Stop when it just changes colour. Put the cooled sesame, crushed peanuts, coconut and cardamom in a wide bowl. Mix them with your fingers.',
          why: 'Toasting dries the surface of the coconut, so it does not make the ladoos soggy. Mix everything before the syrup is ready. Then you can add the syrup in one pour.',
          cue: 'The coconut smells sweet and milky and turns a very light cream colour. The mixture looks evenly dotted.',
        },
        {
          title: 'Melt the jaggery',
          text: 'In a clean heavy pan, put the chopped jaggery, 2 tablespoons of water and 1 teaspoon of ghee. Place it on medium-low heat. Stir until the jaggery has melted, about 3–4 minutes. Then let it bubble gently and do not stir.',
          why: 'A little water lets the jaggery melt without sticking and burning. Stirring after it has melted can make it turn grainy. Gentle heat stops burning, which would make the syrup bitter.',
          cue: 'The syrup turns shiny and runny. The bubbles are large at first. Then they become smaller and thicker.',
        },
        {
          title: 'Cook to the soft-ball stage',
          text: 'Keep the syrup bubbling on medium-low heat for 4–6 minutes. After 4 minutes, start testing. Drop a small spoonful of syrup into the bowl of cold water. Then pick it up with your fingers and roll it. At soft-ball stage it forms a ball that is firm but still soft and easy to bend. At hard-ball stage it is stiff and does not flatten.',
          why: 'Soft-ball syrup is cooked just enough to bind the sesame. It does not make the ladoos rock-hard. If the syrup is cooked too little, the ladoos fall apart. If it is cooked too much, they become like stone.',
          cue: 'A drop in cold water forms a ball. The ball flattens slightly between your fingers and does not stick. The syrup falls off the spoon in thick threads. The bubbles are slow and shiny.',
        },
        {
          title: 'Pour the syrup over the sesame mixture',
          text: 'Switch off the heat at once. Pour the syrup over the sesame mixture in a thin stream. Mix quickly with a wooden spoon. Turn and fold for about 30 seconds, until every seed is coated.',
          why: 'The syrup starts to set as soon as it cools. So the speed of mixing decides whether the ladoos bind. If you are slow, you get lumps and patches of dry seed.',
          cue: 'No dry seeds are left. The mixture is shiny and sticky. It holds together when you press it between two spoons.',
        },
        {
          title: 'Grease your palms and shape the ladoos',
          text: 'Wait about 20–30 seconds so that the mixture is cool enough to touch. It should be hot but not painful. Then grease your palms with ghee. Take a heaped tablespoon and press it firmly between your palms. Roll it into a ball about the size of a walnut. Place it on the greased plate. Work quickly. If the mixture hardens, warm it again over very low heat for 30 seconds.',
          why: 'Pressing firmly pushes the air out and packs the ladoo tight, so it holds. If the mixture is too hot, it burns your hands. If it is too cool, it will not bind.',
          cue: 'The ladoo is smooth and keeps its round shape without cracking. It does not crumble when you lift it.',
        },
        {
          title: 'Rest and set',
          text: 'Leave the ladoos uncovered on the plate for at least 30 minutes, until they are fully set and cool. Do not stack them while they are warm. Then store them in an airtight tin.',
          why: 'The syrup hardens only as it cools to room temperature. If you handle the ladoos earlier, they lose their shape and stick together.',
          cue: 'The ladoos feel firm and dry on the outside. They make a dull knock when you tap them.',
        },
      ],
      offering:
        'The ladoos are offered to Surya and Shani. They are gifted with the “Til-gul ghya” greeting, along with haldi–kumkum for women.',
      ritual: [
        'On the morning of Makar Sankranti, take a bath. It is good to put a few sesame seeds in the water. Wear fresh clothes. They are often black or dark, as is the Maharashtrian custom.',
        'Place two or three tilache ladoos on a clean steel plate with a flower and a small lamp. Keep the plate before the image of Surya. Or offer them at the tulsi vrindavan, facing east.',
        'Offer water to the rising sun (arghya). Then offer the ladoos with folded hands. Pray for health and prosperity for the year. Sesame offered to Shani (Saturn) is also linked to the day.',
        'After the offering, give the first ladoo to the eldest member of the family. Say “Til-gul ghya, god god bola” (take the sweet and speak sweetly) and touch their feet.',
        'Exchange ladoos with neighbours and relatives with the same greeting. Married women invite each other to haldi-kumkum gatherings. There, each guest gets a ladoo, haldi-kumkum and a small gift.',
        'Children’s halwa-bead jewellery and sugar sweets are given on the same day. A share of the sweets is also given to those who cannot afford them.',
      ],
      serving:
        'Serve at room temperature, one or two ladoos per person. Use a small plate, or wrap them in a piece of banana leaf. The ladoos are rich and heavy, so people eat them slowly. They go well with a cup of hot tea or warm milk on a cold morning. They are gifted in small boxes with the greeting.',
      storage:
        'Store in an airtight steel or glass container at room temperature for 2–3 weeks. Keep them away from damp. If they soften in humid weather, warm them in a dry pan for a minute on low heat. If they have turned too hard, microwave one for 5–8 seconds before eating.',
      troubleshooting: [
        {
          problem: 'The ladoos are rock-hard and hurt your teeth',
          fix: 'The syrup was cooked past soft-ball stage. Next time stop earlier, and test more often with the cold-water method. To save a batch, crumble it. Warm it with a little ghee and a spoon of jaggery syrup, and shape it again.',
        },
        {
          problem: 'The ladoos fall apart when shaped',
          fix: 'The syrup was cooked too little, or you used too little of it. Put the mixture back in the pan. Add 2 tablespoons of jaggery syrup that is cooked a little longer, and shape again.',
        },
        {
          problem: 'The syrup turned into a grainy lump',
          fix: 'You stirred it too much after it melted, or there was no water. Add 2 tablespoons of water and warm gently until it is clear. Then carry on cooking to the right stage.',
        },
        {
          problem: 'The ladoos taste bitter',
          fix: 'The sesame was roasted too much, or the jaggery burnt. Roast sesame only until pale gold. Keep the jaggery at medium-low heat in a heavy pan.',
        },
        {
          problem: 'The mixture hardens before you can shape it',
          fix: 'Warm it in the pan for 20–30 seconds on the lowest flame while stirring. Then shape quickly with greased hands.',
        },
      ],
      variations: [
        'Add 2 tablespoons of roasted gram (daliya) powder or besan to the mix. This gives a softer ladoo with a nuttier taste.',
        'For a festive version, use chopped almonds or cashews in place of peanuts. For people with allergies, leave out the nuts fully.',
        'Tilachi vadi: pour the same mixture onto a greased plate. Flatten it with a greased katori to 1 cm thickness. Cut it into squares while it is warm.',
        'For a vrat version, check your family’s custom. Sesame, jaggery and ghee are generally accepted. But avoid peanuts if your fast does not allow them.',
        'Vegan version: use coconut oil instead of ghee, both for greasing and in the syrup. The flavour is slightly different.',
        'Jain-friendly: all ingredients are plant-based. But buy the jaggery and sesame from a seller your family trusts. Skip any additions such as chocolate or processed ingredients.',
      ],
      tips: [
        'Learn the cold-water test. It is the one skill that makes every syrup-based sweet come out right.',
        'Do not leave the jaggery syrup alone on the stove. It goes from perfect to burnt in under a minute.',
        'Work in a warm room if you can. In cold weather, the mixture hardens before you finish shaping.',
        'Keep a small bowl of ghee near you and grease your palms again often.',
        'Make the ladoos a day before Sankranti. They taste better after resting for a day.',
      ],
      differs: 'Rolled ladoo. Soft-ball syrup. Peanuts and coconut.',
    },
    {
      id: 'gujarat-chikki',
      region: 'Gujarat',
      culture: 'Gujarati households — Uttarayan',
      title: 'Tal ni Chikki',
      intro:
        'This is a thin, crunchy brittle of roasted sesame set in hard jaggery syrup. It is cut into diamond shapes. People eat it during the kite festival along with undhiyu and jalebi.',
      story:
        'Uttarayan is Gujarat’s Makar Sankranti. For two days, the sky over Ahmedabad, Surat and Vadodara is full of kites. Families stand on the rooftops and fly kites from morning until the sun goes down. They eat on the roof, with sticky fingers. There is undhiyu with puri, jalebi with fafda, sugarcane and boiled peanuts. And there is tal ni chikki, the brittle of sesame and jaggery.\n\nChikki is the easiest festival sweet to carry. It does not melt in the sun. You can eat it with one hand and hold a kite string with the other. It gives quick energy through the cold morning. People believe that sesame warms the body in winter. Only jaggery, cooked to a hard crack, holds the two ingredients together.\n\nThe Maharashtrian ladoo is soft and uses a lighter syrup. The Gujarati chikki is cooked hotter, spread thin and broken into pieces. To make it well, you must reach the right temperature. You must also work quickly while the jaggery syrup is still hot.',
      serves: '20 pieces',
      prep: '10 min',
      cook: '15 min',
      equipment: [
        'Heavy-bottomed pan — the jaggery syrup gets so hot that it burns in a thin pan in seconds',
        'Large steel plate, thali or marble slab greased with ghee — you pour the brittle onto it. Without ghee, the chikki will stick fast to the surface',
        'Greased rolling pin (belan) or flat steel katori — to roll the hot mixture thin. Tools without ghee will stick',
        'Sharp knife or pizza cutter, greased — to mark cut lines on the chikki while it is warm',
        'Bowl of cold water — to test the syrup for the hard-crack stage',
      ],
      ingredients: [
        {
          group: 'The brittle',
          items: [
            '1 cup (about 150 g) white sesame seeds — pick fresh seeds. Roast them just before use for the best flavour',
            '3/4 cup (150 g) jaggery, chopped — use a firm, golden jaggery. Very soft or sticky jaggery has water in it and will not set crisp',
            '1 tsp ghee, plus extra for greasing — stops the syrup from sticking to the pan and gives a smooth finish',
            '1/2 tsp dry ginger powder or cardamom powder (optional) — ginger gives the traditional warming taste. Use only a little',
          ],
        },
      ],
      mise: [
        'Grease the plate or slab with plenty of ghee. Grease the rolling pin and knife too, and keep them close to you.',
        'Dry roast the sesame in a pan until it just turns pale gold. Keep it ready in a bowl next to the stove.',
        'Chop the jaggery into small, even pieces about the size of peas, so that it melts quickly.',
        'Fill a small bowl with cold water to test the syrup. Keep a spoon beside it.',
        'Work in a dry, cool room if you can. Humid air makes the chikki sticky and not crisp.',
      ],
      method: [
        {
          title: 'Roast the sesame',
          text: 'Put the sesame in a dry pan on low heat. Stir for 3–4 minutes, until it starts to pop and turns the lightest gold. Pour it onto a plate at once and keep it nearby. Do not let it turn deep brown.',
          why: 'Sesame cooks more when you mix it into the hot syrup. If it is already dark, the chikki tastes bitter. If it is raw, the chikki tastes like grass.',
          cue: 'The seeds crackle softly and smell sweet and nutty. A seed crushed between your fingers is crisp and pale gold inside.',
        },
        {
          title: 'Melt the jaggery with ghee',
          text: 'Put the chopped jaggery and ghee in a heavy pan on low heat. Stir gently until the jaggery melts into a smooth, shiny liquid. This takes about 3 minutes. Let it start to bubble.',
          why: 'Low heat at the start melts the jaggery without burning its edges. Ghee reduces sticking. It also gives the finished chikki a clean, shiny surface.',
          cue: 'The jaggery has melted fully. The bubbles are large, slow and pale amber (golden-brown).',
        },
        {
          title: 'Cook to the hard-crack stage',
          text: 'Raise the heat to medium. Let the syrup boil for 4–5 minutes and do not stir. It will foam up, and the bubbles will turn smaller and thicker. Start testing after 4 minutes. Drop a little syrup in the cold water. It should harden at once into a brittle thread. The thread should snap cleanly when you bend it.',
          why: 'The hard-crack stage is above 140 degrees Celsius. The syrup has very little water at this stage, so the chikki will set crisp. A softer stage gives sticky, chewy chikki that sticks to the teeth.',
          cue: 'A drop in cold water sets into a hard thread. It snaps like glass between the fingers. It does not stick to your teeth when you bite it.',
        },
        {
          title: 'Add the spice and the sesame',
          text: 'Turn off the heat. Add the ginger or cardamom powder and the roasted sesame seeds all at once. Stir very quickly for about 10 seconds. Fold the sesame through the syrup until it is evenly coated.',
          why: 'The syrup starts to set within seconds after it leaves the heat. If you are fast, every seed is coated before the mixture hardens into a block.',
          cue: 'The sesame is fully coated. The mixture moves as one shiny lump. No loose seeds sit at the bottom.',
        },
        {
          title: 'Pour and roll thin',
          text: 'Pour the mixture onto the greased plate at once. Use the greased rolling pin or the base of a greased katori. Press and roll the mixture quickly into a thin sheet about 4–5 mm thick. Work from the centre outwards. Work fast, and finish within 30–45 seconds.',
          why: 'The chikki sets very fast. Thin chikki is crisp and light. Thick chikki is hard and heavy to bite.',
          cue: 'The sheet is an even, thin layer. It is shiny and has no bare patches. It is still warm and bends a little.',
        },
        {
          title: 'Score into diamonds',
          text: 'Mark the cut lines while the sheet is still warm and just firm enough to hold a cut. Use a greased knife or pizza cutter. Mark diamond or square pieces, about 2 inches wide. Press the knife down firmly, but do not move it back and forth like a saw.',
          why: 'Once it is fully cool, the chikki is too brittle to cut cleanly. It will break into bits. Marking it while warm makes clean lines to break along.',
          cue: 'The knife leaves a clean line that does not close up again. The sheet is firm but still bends slightly.',
        },
        {
          title: 'Cool and break apart',
          text: 'Leave the chikki alone for 15–20 minutes, until it is fully cool and hard. Then break it along the marked lines. Put the pieces in a dry, airtight container at once. This way the damp air does not take away the crisp snap.',
          why: 'Chikki takes in water from the air quickly. Cool it fully and seal it to keep the crisp snap.',
          cue: 'The pieces come apart with a clean snap. A piece broken in half looks like glass inside, with the seeds packed evenly.',
        },
      ],
      offering:
        'The chikki is offered to Surya on Uttarayan morning. It is also given to relatives with kites and sugarcane.',
      ritual: [
        'On the morning of Uttarayan, take a bath. Stand facing east and offer water (arghya) to the rising sun with folded hands.',
        'Place a few pieces of tal ni chikki on a clean plate with sugarcane, boiled peanuts and a piece of jaggery. Set the plate before the household deity or the image of the sun.',
        'Offer the plate with a short prayer. Ask for good health and prosperity through the sun’s northward journey. Light a ghee lamp and show it to the deity.',
        'After the offering, give the chikki to everyone, starting with the eldest. Exchange pieces with neighbours on the rooftops.',
        'Many families give grain, sesame, jaggery and blankets to those in need on this day. They believe that charity at Uttarayan is multiplied. A few pieces of chikki are often added.',
      ],
      serving:
        'Serve at room temperature in small pieces. Put them in a steel bowl, or wrap them in paper for the roof. People eat it with tea, undhiyu-puri or jalebi during the day. Break it into bite-size pieces for children and elders.',
      storage:
        'It stays crisp for 3–4 weeks in an airtight steel or glass tin. Keep the tin in a cool, dry place. Put a small piece of butter paper between the layers to stop sticking. If it softens in humid weather, warm the pieces in a low oven or dry pan for two minutes. Then cool them again.',
      troubleshooting: [
        {
          problem: 'The chikki is chewy and sticks to your teeth',
          fix: 'The syrup did not reach the hard-crack stage. Next time boil it longer, and test in cold water until it snaps. To fix it, put the mixture back in a pan with a spoon of jaggery. Cook until it is crisp.',
        },
        {
          problem: 'It is too dark and bitter',
          fix: 'The jaggery was cooked too far and turned too brown. Lower the heat and test sooner. Use a lighter golden jaggery.',
        },
        {
          problem: 'The mixture hardens before you can roll it',
          fix: 'Work faster, and keep everything greased and ready. If it sets, put the plate in a very low oven for two minutes to soften it. Then roll.',
        },
        {
          problem: 'The chikki becomes soft after a day',
          fix: 'It took in water from the air. Always store it in an airtight container in a dry place. Do not make it on very humid days.',
        },
        {
          problem: 'It breaks into powder when you cut it',
          fix: 'It was left too long. Mark the cut lines while it is warm. If it has already hardened, just break it into uneven pieces. They taste the same.',
        },
      ],
      variations: [
        'Add 1/4 cup crushed roasted peanuts or chopped cashews for a mixed chikki. Use less sesame so that the amount of jaggery stays right for the mix.',
        'Use black sesame for a stronger flavour. Some families mix black and white sesame in equal parts.',
        'Add 2 tablespoons of dry coconut slices for a milder, sweeter brittle.',
        'For a chikki that suits a vrat (fast), use only sesame, jaggery and ghee. Leave out ginger if your fast does not allow it.',
        'Vegan version: use coconut oil to grease the plate and in the pan. The taste changes slightly.',
      ],
      tips: [
        'Practise the cold-water test before you start. It decides whether the chikki is brittle or sticky.',
        'Keep your hands away from the hot syrup. It is hotter than boiling water.',
        'Grease the rolling pin and knife well before the syrup is ready.',
        'Make chikki on a dry day. Rain and humid air spoil it.',
        'Do not stir the syrup while it boils. Stirring can make it turn grainy.',
      ],
      differs: 'Thin brittle cooked to hard-crack, cut in diamonds.',
    },
    {
      id: 'karnataka-ellu-bella',
      region: 'Karnataka',
      culture: 'Kannada households — Sankranti',
      title: 'Ellu-Bella (Sankranti mix)',
      intro:
        'This is a dry mixture, not a sweet held together with syrup. It has roasted sesame, peanuts, fried gram, dry coconut slices and jaggery cubes. It is served on a decorated plate with sugarcane pieces and small sugar figures (sakkare achchu).',
      story:
        'In Karnataka, Makar Sankranti is Suggi, the harvest festival. The special food of the day is ellu-bella, a plate of sesame and jaggery. It is carried from house to house. Girls and women wear new clothes and go out with a decorated plate or a small steel box. It holds ellu-bella, a piece of sugarcane, a banana and sometimes a sakkare achchu. This is a little sugar figure, made in a mould, in the shape of a deity or an animal. They exchange plates with neighbours and relatives. They say “ellu bella thindu olle maathaadi”. It means: eat the sesame and jaggery and speak kindly.\n\nThe mix is not cooked together. It is put together from separate ingredients. So it is also easy to get right. There is no syrup to burn and no stage to reach. Each ingredient has its own role. Sesame is for warmth. Peanuts and fried gram are for protein. Dry coconut is for sweetness. Jaggery cubes give the sweet, mild bite.\n\nIt is a very personal recipe. Every family has its own amounts. Some add dried dates, cashews or roasted chana. The ritual, more than the recipe, is what makes it Sankranti. You prepare the plate, decorate it and deliver it.',
      serves: '10 people (about 1/4 cup each)',
      prep: '20 min',
      cook: '10 min',
      equipment: [
        'Heavy kadai or pan — to dry roast the sesame and peanuts evenly without burning',
        'Large mixing bowl — big enough to toss the mix without spilling',
        'Small sharp knife and board — to cut the jaggery into small, even cubes and slice the coconut thin',
        'Decorated steel plate or tray — the mix is carried and given on a plate decorated with a banana leaf or rangoli',
        'Airtight jar — to store the finished mix and keep it dry',
      ],
      ingredients: [
        {
          group: 'The roasted mix',
          items: [
            '1/2 cup (75 g) white sesame seeds — roast them fresh. The seeds should smell sweet and nutty, not oily',
            '1/2 cup roasted peanuts, skins removed — buy unsalted, shelled peanuts and roast them yourself for the cleanest taste',
            '1/2 cup fried gram (hurigadale/putani) — ready-made, crisp and white. Check that it is dry and not stale',
          ],
        },
        {
          group: 'The sweet and dry coconut',
          items: [
            '1/2 cup dry coconut (kopra), cut into thin slivers — choose firm white copra. Slice it thin so that each piece is crisp',
            '1/2 cup jaggery, cut into tiny cubes — a firm, golden jaggery that holds its shape. Very soft jaggery will make the mix stick in lumps',
            '1/2 tsp cardamom powder — grind the seeds fresh. It adds the festive smell',
          ],
        },
        {
          group: 'For the plate',
          items: [
            '1 tbsp sugar-candy figurines (sakkare achchu), optional — traditional sugar shapes made in moulds, sold at festival time. They are for decoration and sweetness',
            'A few small pieces of sugarcane and 1 banana per plate — traditionally given with ellu-bella and eaten together',
          ],
        },
      ],
      mise: [
        'Cut the jaggery into very small cubes, about the size of a peppercorn. Keep it in a separate bowl so that it does not stick in lumps.',
        'Slice the dry coconut into thin slivers with a sharp knife. A piece that is a little dried is easier to slice neatly.',
        'Rub the roasted peanuts between your palms to take off the skins. Blow the loose skins away.',
        'Wash and dry the plate, the banana leaf and any decorations. Ellu-bella is prepared the night before. It is arranged on the morning of the festival.',
        'Keep all the roasted ingredients on a plate until they cool fully. Mix them only after that, or the jaggery will soften.',
      ],
      method: [
        {
          title: 'Roast the sesame',
          text: 'Heat a dry kadai on low heat and add the sesame. Stir all the time for 3–4 minutes, until the seeds crackle softly and turn pale gold. Pour them onto a plate at once so that they stop cooking.',
          why: 'Sesame roasts quickly. It goes from pale to bitter in seconds. Taking it out of the hot pan stops the cooking.',
          cue: 'The seeds smell sweet and nutty and are lightly golden. A seed crushed between your fingers is crisp.',
        },
        {
          title: 'Roast the peanuts',
          text: 'In the same pan on low heat, roast the peanuts for 5–6 minutes. Stir often. Stop when the skins crack and puff up and the peanuts smell toasted. Cool them a little, rub off the skins and blow the skins away.',
          why: 'Peanuts need more time than sesame to roast fully. Peanuts roasted too little are soft and taste raw. Skins left on make the mix bitter and dusty.',
          cue: 'The peanuts split along the middle line. They are golden inside and snap crisply when you bite them.',
        },
        {
          title: 'Toast the coconut slivers',
          text: 'Toast the thin coconut slivers in a dry pan on low heat for 1–2 minutes. Keep tossing them. Stop when they just start to smell nice and the edges turn very light brown. Take them out at once.',
          why: 'Dry coconut is already dry. A short toast brings out its sweetness. Too much toasting makes it bitter and brittle.',
          cue: 'The slivers smell sweet and milky. The edges are a very light brown, and the rest stays mostly white.',
        },
        {
          title: 'Cool everything completely',
          text: 'Spread the sesame, peanuts, fried gram and coconut on a large plate. Leave them for 15–20 minutes and stir once or twice. They must be fully cold to the touch. Press a handful in your palm to check that no warmth is left.',
          why: 'Warm ingredients will soften the jaggery cubes and make the mix sticky. Cold ingredients keep the mix dry and loose for days.',
          cue: 'All the ingredients feel cool and dry on your palm. You feel no heat when you hold a handful.',
        },
        {
          title: 'Combine the dry ingredients',
          text: 'Put the sesame, peanuts, fried gram, toasted coconut and cardamom in a large bowl. Toss gently with your hands or a spoon, lifting from the bottom. Stop when the mix looks even all over.',
          why: 'Mix the dry ingredients first, so that the flavours spread evenly before the jaggery goes in. Gentle mixing also keeps the soft fried gram from getting crushed.',
          cue: 'Every handful shows a mix of white, brown and cream pieces. No single ingredient stands out more than the others.',
        },
        {
          title: 'Add the jaggery cubes last',
          text: 'Add the tiny jaggery cubes to the cooled mix and toss lightly. Do not press or rub. If the cubes start to stick together, sprinkle a pinch of the sesame on them to separate them.',
          why: 'Jaggery picks up water from the air and from warm ingredients. Add it last, to a cool mix. This keeps the cubes separate and the mix dry.',
          cue: 'Each cube stays separate. The mix flows freely when you lift it with a spoon.',
        },
        {
          title: 'Arrange the plate',
          text: 'Line a steel plate with a clean banana leaf or paper. Heap the ellu-bella in the centre. Arrange the sugarcane pieces, banana and sakkare achchu around it. Cover it with a clean cloth until the offering.',
          why: 'How the plate looks is part of the tradition, because the plate is carried from house to house. The cover protects it from dust and damp.',
          cue: 'The plate looks bright and full. The white, brown and gold colours stand out against the green leaf.',
        },
      ],
      offering:
        'The mix is offered to Surya and the household deity. Then it is given to neighbours with the greeting “Ellu bella thindu olle maathaadi”.',
      ritual: [
        'On the morning of Sankranti, take a bath and wear new or clean clothes. Draw a rangoli at the door and light a lamp at the tulsi.',
        'Place the plate of ellu-bella with sugarcane and banana before the household deity and before the sun, facing east. Offer a handful of the mix, a piece of sugarcane and the banana.',
        'Offer a small share of the mix to the cattle, or to a cow if there is one, because Suggi is also a harvest festival. A share is kept aside for the poor.',
        'Pray with folded hands for the family’s health and a good harvest. Show the lamp to the deity and the sun.',
        'Fill small plates or boxes for gifting. Girls and women take them to neighbours and relatives. They exchange them with the greeting “ellu bella thindu olle maathaadi”.',
        'Accept the plates given to you with both hands. Return an empty plate only after you put something in it.',
      ],
      serving:
        'Serve a handful on a small plate or in a paper cone, with a piece of sugarcane and a slice of banana. People eat it as a snack, a few bites at a time. It is enjoyed at tea time. For guests, offer a spoonful with a piece of sugarcane.',
      storage:
        'Store in an airtight jar for up to 2 weeks in a cool, dry place. If the weather is humid, keep the jaggery cubes separate and add them just before serving. If the mix softens, spread the nuts and seeds on a pan and warm for two minutes. Then cool them and mix again.',
      troubleshooting: [
        {
          problem: 'The jaggery cubes stick together in lumps',
          fix: 'The mix was warm or the jaggery was soft. Cool all the ingredients fully, cut the cubes smaller, and add them last. Sprinkle a little sesame on them to keep them separate.',
        },
        {
          problem: 'The mix tastes bitter',
          fix: 'The sesame or coconut was roasted too much. Roast on low heat. Take them off the heat the moment they turn pale gold.',
        },
        {
          problem: 'The peanuts are soft and chewy',
          fix: 'They were roasted too little, or they took in water from the air. Roast them again for a few minutes. Cool them fully before mixing.',
        },
        {
          problem: 'The mix becomes damp after a few days',
          fix: 'It was stored while warm, or in a humid place. Always cool it fully and use an airtight jar. Add a dry muslin (thin cotton) bag of rice grains to soak up the damp.',
        },
      ],
      variations: [
        'Add dried dates cut into small pieces, dried figs or raisins. They make the mix richer and more festive.',
        'Some Kannada households add roasted fox nuts (makhana) or roasted chana dal in place of fried gram.',
        'In North Karnataka, the mix may have thin pieces of fresh coconut and a few cashews along with the sesame.',
        'For a version without nuts, leave out the peanuts. Use roasted pumpkin seeds or more fried gram in their place.',
        'For a vegan version, no changes are needed. The mix is naturally plant-based and is made without ghee.',
        'Sakkare achchu: you may not find the sugar figures made in moulds. Then put a few pieces of rock sugar (kalkandu) on the plate. They decorate the plate and add sweetness in the same way.',
      ],
      tips: [
        'Keep everything fully dry. Water is what spoils this mix.',
        'Cut the jaggery cubes smaller than you think you should. Big pieces are hard to chew with the peanuts.',
        'Make extra. The plate is meant to be shared and filled again through the day.',
        'If you can, mix it a day ahead. The flavours come together, and it travels well.',
        'Use a clean, dry spoon for serving. Never put wet hands into the jar.',
      ],
      differs: 'A dry mix with no syrup. Sugarcane and sakkare achchu on the plate.',
    },
  ],
}

export default recipe
