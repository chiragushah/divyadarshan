import type { RecipeVariant } from './types'
import type { DietTag } from './diet'
// Additional regional versions, appended to the dish's own variants by index.ts. Facts cross-checked; quantities for several are untested home-cook scalings.
export const EXTRA_VARIANTS: Record<string, RecipeVariant[]> = {
  "pana": [
    {
      "id": "odisha-adhara-pana",
      "region": "Odisha (Puri)",
      "culture": "Jagannath temple servitors; Rath Yatra (Adhara Pana ritual on the chariots)",
      "title": "Adhara Pana (home-scale)",
      "intro": "This is a thick, milky drink with spices. It has sweetened milk and chhena, banana, mango, orange, coconut and parched rice. Pepper, cardamom, clove and nutmeg go in at the end. In Puri this drink is poured for the deities on their chariots. This recipe is a home version made from the published ingredient list.",
      "story": "Adhara means lip and pana means drink. In Puri the ritual comes a day after Suna Besha, on Asadha Shukla Dwadashi. One scholar quoted by ETV Bharat gives the thirteenth day instead. Servitors lift large earthen pots of pana up the three chariots. They raise the pots until they reach the lips of Jagannath, Balabhadra and Subhadra. There are nine pots, three for each chariot, and each is about a metre tall. The potters of Kumbharpada take at least a month to make them. The water comes from the well of Chauni Matha.\n\nThe drink is described as a mixture of milk, milk cream, cheese (chhena), unrefined sugar, molasses, ripe banana, pepper, camphor and nutmeg, with other spices. After the offering the pots are broken. Temple accounts say the pana is not for devotees or servitors. It is for the minor guardian deities of the chariots (Rath Rakhyak, also called Parsva Devatas). It is also for the unseen beings who are believed to stay on the chariots. One travel article describes the pana differently and says it is shared with devotees. So the accounts do not all agree.\n\nThe temple drink is not usually shared with devotees. So this home recipe is a devotional version for the home. The quantities are a halved household recipe published by Lost Recipes of Odisha. In the ritual below, you offer a small cup at home and share the rest with the family.",
      "serves": "10 small glasses (about 2 litres)",
      "prep": "35 min + 1 hr chilling",
      "cook": "None",
      "equipment": [
        "Large steel or earthen pot - a clay pot keeps the drink cool",
        "Whisk and a fine strainer",
        "Grater and a masher",
        "Brass or steel glasses to serve"
      ],
      "ingredients": [
        {
          "group": "Base",
          "items": [
            "1 litre (4 cups) water - cool, boiled and cooled",
            "250 g (1 1/4 cups) powdered crystal sugar or yellow jaggery - strain it if you use jaggery",
            "250 ml (1 cup) full-fat milk - boiled and cooled completely",
            "125 g fresh chhena - crumbled very fine",
            "50 g khoya - grated"
          ]
        },
        {
          "group": "Fruit and body",
          "items": [
            "2 ripe bananas - mashed smooth",
            "1 ripe mango - about 150 g pulp",
            "Juice of 1 small orange",
            "1/2 apple - finely grated",
            "2 tbsp raisins",
            "1/4 cup grated fresh coconut",
            "1 cm ginger - finely grated",
            "50 g khai (parched rice) - lightly crushed",
            "100 g roasted chickpea flour (chhatua) - sifted"
          ]
        },
        {
          "group": "Spices",
          "items": [
            "1/4 tsp black pepper powder",
            "4 green cardamom pods - seeds ground",
            "2 cloves - ground",
            "1 pinch nutmeg powder",
            "1 grain-sized piece edible (pacha) camphor - optional, and use no more than a grain"
          ]
        }
      ],
      "mise": [
        "Boil the milk and let it cool fully.",
        "Crumble the chhena fine and grate the khoya.",
        "Mash the bananas and mango pulp separately.",
        "Sift the chhatua and crush the parched rice.",
        "Grind the spices."
      ],
      "method": [
        {
          "title": "Melt the sugar or jaggery",
          "text": "Stir the sugar or jaggery into the water until it melts fully. Strain the water if you used jaggery.",
          "why": "The sugar must melt before the milk, chhena and khoya go in. If not, the drink will stay gritty.",
          "cue": "The liquid is clear with no crystals at the bottom."
        },
        {
          "title": "Add banana, coconut, ginger and rice",
          "text": "Stir in the mashed bananas, coconut, ginger and crushed parched rice. Mix well.",
          "why": "The banana makes the drink thick. The rice gives it a light bite.",
          "cue": "The base looks thick and slightly cloudy."
        },
        {
          "title": "Add milk, chhena and khoya",
          "text": "Pour in the cooled milk. Then add the chhena and khoya. Stir gently in circles with a ladle or whisk.",
          "why": "Add the cold milk, chhena and khoya only after the base is ready. Then the milk does not split (break into white lumps and thin water).",
          "cue": "Fine chhena crumbs float all through the drink. There are no hard lumps."
        },
        {
          "title": "Add the fruit",
          "text": "Gently stir in the mango pulp, orange juice, apple and raisins. The milk is already in. So add the juice slowly and keep stirring. Then the sour juice does not split the milk.",
          "why": "Fruit gives the drink its sweetness and its nice smell.",
          "cue": "The drink is an even pale golden colour with small bits of fruit."
        },
        {
          "title": "Thicken with chhatua",
          "text": "Add the chhatua in three parts and whisk each part until smooth. If the drink is too thick, add up to 250 ml cold water.",
          "why": "Adding it in parts stops lumps from forming.",
          "cue": "The drink coats a spoon thinly and pours slowly."
        },
        {
          "title": "Season",
          "text": "Stir in the pepper, cardamom, clove and nutmeg. Add the grain of camphor if you are using it. Taste the drink and add more sugar or spice if needed.",
          "why": "The spices give the pana a warm and cooling taste at the end.",
          "cue": "It smells sweet like perfume. There is a light taste of pepper at the end."
        },
        {
          "title": "Chill",
          "text": "Pour the pana into an earthen pot or a covered jug. Chill it for at least 1 hour. Stir well before serving.",
          "why": "Chilling mixes the tastes together and makes the drink a little thicker.",
          "cue": "The drink is cold and thick, and it smells nice."
        }
      ],
      "offering": "In Puri the drink is offered on the chariots on Asadha Shukla Dwadashi, after Suna Besha. At home, a family can offer a small clay cup before Jagannath during Rath Yatra week. This is a family version of the ritual.",
      "ritual": [
        "Make the pana fresh on the day and pour a little into a small clay cup.",
        "Place the cup in front of the Jagannath image with a lamp and a tulsi leaf. Offer it with a short prayer.",
        "Afterwards, share the rest with the family. This is a home version of the ritual. The temple's own pana at Puri is not generally given out to devotees."
      ],
      "serving": "Serve cold in small glasses of about 200 ml.",
      "storage": "It is best on the same day. Keep it covered in the fridge for up to one day. Do not leave it out in the heat.",
      "troubleshooting": [
        {
          "problem": "The drink split into lumps.",
          "fix": "The milk was warm or the orange juice went in too quickly. Cool the milk fully and stir the juice in gently."
        },
        {
          "problem": "It is gritty.",
          "fix": "The sugar did not melt or the chhena was not fine enough. Melt the sugar first and crumble the chhena very fine."
        },
        {
          "problem": "Too thick.",
          "fix": "Add cold water or milk a few tablespoons at a time."
        },
        {
          "problem": "Lumpy chhatua.",
          "fix": "Sift it and whisk it in portions."
        }
      ],
      "variations": [
        "If you cannot get khoya, use extra chhena in its place.",
        "Leave out the camphor if you are not sure where it comes from."
      ],
      "tips": [
        "Cool everything before mixing.",
        "Use fresh fruit.",
        "The camphor must be edible grade. Use only a grain."
      ],
      "differs": "Puri's Adhara Pana is a thick, spiced drink of milk, chhena and fruit for the chariot deities. It is different from the bael drink of Pana Sankranti, the new year."
    }
  ],
  "khaja": [
    {
      "id": "bihar-silao",
      "region": "Bihar (Silao, Nalanda)",
      "culture": "Halwai (Sah) sweet-makers of Silao; Dussehra, Diwali and Chhath festive sweet",
      "title": "Silao Khaja",
      "intro": "This is Bihar's GI-tagged khaja, from Silao in Nalanda district. Many very thin sheets of dough are joined with a paste of ghee and flour. They are rolled into a log, sliced and fried slowly. The warm pieces are dipped in a sticky sugar syrup flavoured with cardamom and aniseed. This is a home-scale version of the published method.",
      "story": "Silao is a village in Nalanda district, between Rajgir and Nalanda. Its khaja received a Geographical Indication tag in 2018. The Incredible India tourism site notes a local belief. It says the people of Silao offered the sweet to the Buddha as he travelled from Rajgir to Nalanda. The Incredible India page says the sweet has 12 to 16 very thin sheets of dough. It says Silao's climate and water make it crisp. The Sahs community of halwais is usually named as the makers of the original recipe (Slurrp).\n\nThe Better India reports that the 1872-73 visit and research of the archaeologist J. D. Beglar is linked to the GI tag. It also mentions the 12th-century Sanskrit text Manasollasa, which describes a fried sweet called khajjaka. It links the khaja served at Puri's Jagannath temple to this wider family of sweets too. These origin stories are claims. They are not settled history.\n\nSlurrp says khaja is a regular sweet at Dussehra, Diwali and Chhath. The recipe below follows the published outline at home scale. The outline is ghee-flour paste between thin sheets, then a rolled log, sliced, fried and dipped warm in syrup. Our home version uses six sheets. That is fewer than the 12-16 described for the village sweet.",
      "serves": "8-10 people (about 20 pieces)",
      "prep": "50 min + 20 min resting",
      "cook": "1 hr 15 min (frying in 4-5 batches)",
      "equipment": [
        "Long rolling pin and a smooth work surface - you must roll the sheets as thin as paper",
        "Wide, deep kadai - gives the pieces room to puff up and float",
        "Sharp knife - a clean cut keeps the layers open",
        "Slotted spoon and a wire rack - to drain before and after the syrup",
        "Plate greased with ghee - put the syrup-coated khaja on it so that it does not stick"
      ],
      "ingredients": [
        {
          "group": "Dough",
          "items": [
            "3 cups (375 g) maida - this fine white flour gives thin, pale sheets",
            "3 tbsp (45 g) melted ghee - rubbed into the flour so that the fried dough is crisp and crumbly",
            "1/2 tsp salt - brings out the sweetness",
            "About 2/3 cup (150 ml) cold water - add a little at a time to make a firm dough"
          ]
        },
        {
          "group": "Layering paste",
          "items": [
            "2 tbsp (30 g) ghee, at room temperature - it keeps the sheets apart",
            "2 tbsp (15 g) maida - whisked into the ghee (makes about 4 tbsp of paste)"
          ]
        },
        {
          "group": "Frying",
          "items": [
            "About 1 litre ghee or refined oil - enough for the pieces to float. Ghee gives the traditional smell"
          ]
        },
        {
          "group": "Syrup",
          "items": [
            "1 1/2 cups (300 g) sugar - cooked to a sticky syrup",
            "3/4 cup (180 ml) water",
            "1/2 tsp cardamom powder - freshly ground",
            "1/2 tsp fennel (saunf) powder - the Incredible India page lists aniseed among Silao khaja's flavours",
            "1 pinch black pepper powder (optional) - used in some published home versions"
          ]
        }
      ],
      "mise": [
        "Whisk the 2 tbsp ghee and 2 tbsp maida for the paste until smooth, like soft butter.",
        "Grind the cardamom. Roast the aniseed and powder it.",
        "Grease a large plate with ghee. The syrup-coated khaja will set on it.",
        "Set a wire rack over a tray near the stove."
      ],
      "method": [
        {
          "title": "Make a firm dough",
          "text": "Mix the maida and salt. Pour in the melted ghee and rub with your fingertips until the flour looks like damp breadcrumbs. Add cold water a spoonful at a time. Knead for 6-8 minutes into a smooth, firm dough. It should be stiffer than chapati dough. Cover and rest for 20 minutes.",
          "why": "The ghee stops the dough from turning stretchy, so the layers break crisply when you bite them. A firm dough rolls thin without tearing.",
          "cue": "The dough is smooth and does not stick to your hands. If you press a dent in it, the dent comes back slowly."
        },
        {
          "title": "Make the layering paste",
          "text": "Whisk the 2 tbsp ghee with the 2 tbsp maida into a smooth paste that spreads easily. Keep it at room temperature.",
          "why": "The paste stops the sheets from sticking to each other in the hot fat. This is what makes them open into layers.",
          "cue": "It spreads like soft butter and holds its shape on a spoon."
        },
        {
          "title": "Roll thin sheets",
          "text": "Divide the dough into 6 equal balls (about 95 g each). Roll each ball into a square of about 28 cm by 28 cm. Roll it as thin as you can, about 1 mm, and dust it lightly with maida. Cover the rolled sheets with a cloth while you work.",
          "why": "Thin sheets are the special mark of Silao khaja. Thick sheets give a heavy, tight khaja that feels like dough.",
          "cue": "You can faintly see the shape of your hand through the sheet. It does not tear when you lift it."
        },
        {
          "title": "Stack with paste",
          "text": "Lay one sheet down. Spread about 1 tbsp of paste thinly, right to the edges. Cover with a second sheet and spread another tablespoon. Put a third plain sheet on top. Repeat with the other three sheets to make a second stack. This uses about 4 tbsp of paste in all.",
          "why": "Each sheet needs paste on its face. If not, the layers will stick together as one.",
          "cue": "Each stack is smooth, with no bare patches. It is three sheets thick."
        },
        {
          "title": "Roll into logs",
          "text": "Start from one edge and roll each stack tightly into a log. The log should be about 28 cm long and 3.5 cm thick. Press out the air as you roll. Dab the end with water to seal it.",
          "why": "A tight roll keeps all the layers touching, so they puff up together.",
          "cue": "The log is firm and even. It has no gaps at the ends."
        },
        {
          "title": "Slice and press",
          "text": "Trim about 1.5 cm off each end. Cut each log into 10 slices with a sharp knife, each about 2.5 cm thick (20 pieces in all). Stand each slice with the spiral face up. Press it with your palm to about 1.5 cm thick, so that the spiral spreads.",
          "why": "A sharp cut keeps the layers open. Pressing makes the piece even, so it fries evenly.",
          "cue": "Each piece shows a clear tight spiral of thin layers."
        },
        {
          "title": "Fry slowly",
          "text": "Heat the ghee or oil in the kadai on medium-low for 5 minutes (about 130-140 C). Test with a pinch of dough. It should sink, then rise slowly with tiny bubbles. Slide in 4-5 pieces and fry for 10-12 minutes. Turn them gently, until the layers lift and the khaja is an even pale gold. Drain on the rack and cool for 5 minutes. Repeat with the remaining pieces.",
          "why": "Low heat cooks the inner layers before the outside turns brown. Fat that is too hot leaves a dark shell and a raw centre.",
          "cue": "The pieces float and the layers have opened like a fan. The bubbling is slow and steady."
        },
        {
          "title": "Make the syrup",
          "text": "Melt the sugar in the water over medium heat. Then boil for 8-10 minutes until the syrup is sticky. Pull a drop between your finger and thumb. It should make a thread that holds. Stir in the cardamom, aniseed and pepper, and keep the syrup on the lowest heat. If it thickens too much, stir in a spoonful of hot water.",
          "why": "A thick, sticky syrup coats the khaja and does not soak in. This keeps the khaja crisp.",
          "cue": "A thin thread forms and the syrup coats the back of a spoon."
        },
        {
          "title": "Dip and set",
          "text": "While the khaja is still warm, slip each piece into the warm syrup for 20-30 seconds. Turn it once. Lift it out and let the extra syrup drip off. Set it on the greased plate. Leave for 30-40 minutes until the sugar coating turns dull and crisp.",
          "why": "When the khaja is warm, the syrup sticks to it well. A long soak makes the layers soft.",
          "cue": "The surface has a thin, dry crust of sugar. You can still see the layers."
        }
      ],
      "offering": "This is a festive sweet of Bihar, made for Dussehra, Diwali and Chhath. It is offered at home as an ordinary festival naivedya. The sources we checked do not record any special temple rite for Silao khaja.",
      "ritual": [
        "Bathe and wear clean clothes. Place a few pieces on a clean plate or banana leaf before the household deity. If you make it for Chhath, place it before the Chhath altar.",
        "Light a lamp and add a tulsi leaf. Offer the khaja with a short prayer.",
        "Let it stand for a few minutes. Then share it with the family, elders first, and with neighbours."
      ],
      "serving": "Serve at room temperature, one or two pieces each, with tea. By tradition, Silao khaja is packed in boxes and given as a gift.",
      "storage": "It keeps in an airtight tin for about 1-2 weeks in dry weather. This is our estimate, as the sources give no figure. If it turns soft in damp weather, heat it for 5 minutes in a 120 C oven to make it crisp again.",
      "troubleshooting": [
        {
          "problem": "The khaja is flat and hard.",
          "fix": "The dough was too soft or the sheets were too thick. Or the paste did not cover some patches. Roll thinner and spread the paste to the edges."
        },
        {
          "problem": "Brown outside and raw inside.",
          "fix": "The fat was too hot. Keep it on medium-low and fry longer."
        },
        {
          "problem": "The layers stuck together.",
          "fix": "The paste was too thin or the log was cut with a blunt knife. Use a sharp knife and press down. Do not drag the knife."
        },
        {
          "problem": "It went soft after the syrup dip.",
          "fix": "The syrup was too thin or the dip was too long. Cook the syrup until it is sticky. Dip for no more than 30 seconds."
        }
      ],
      "variations": [
        "Some published home recipes add a pinch of cinnamon to the syrup (Slurrp lists cinnamon and black pepper).",
        "Skip the syrup. Roll the warm fried pieces in powdered sugar for a drier khaja (our adaptation).",
        "Jain: make it as written. It has no root vegetables. Use ghee or oil as your family practice allows."
      ],
      "tips": [
        "Thin sheets matter the most. Take your time to roll.",
        "Keep the heat low when you fry.",
        "Cool the fried khaja for 5 minutes before the syrup.",
        "Set the syrup-coated khaja on a greased plate, or it will stick."
      ],
      "differs": "Silao khaja is the GI-tagged Nalanda version. It is described with 12-16 very thin sheets, ghee-flour paste and a sugar syrup with cardamom and aniseed. Puri khaja is a separate Odisha temple tradition of the same family."
    },
    {
      "id": "andhra-madatha-kaja",
      "region": "Andhra Pradesh (Tapeswaram and Kakinada, East Godavari)",
      "culture": "Telugu households and sweet-makers of the Godavari delta; weddings, Diwali and festivals",
      "title": "Madatha Kaja",
      "intro": "Telugu kaja is a close relative of khaja. A single thin sheet of dough is brushed with ghee and rolled into a log. The log is sliced and the pieces are pressed flat. They are fried very slowly and dipped for a short time in a light one-string syrup with cardamom and lemon. Madatha kaja is the layered, folded form. It is drier than gottam kaja and becomes firmer over time.",
      "story": "Kakinada kaja is said to date to 1891. In that year Chittipeddi Kotaiah, who had come from China Parimi near Tenali, started a sweet shop in Kakinada. The shop continues as Kotaiah Sweets (The Hans India, Wikipedia). Two forms are described. Gottam kaja is hollow and shaped like a tube, with syrup inside. Madatha kaja is made of folded layers of dough that hold syrup between them. Wikipedia says madatha kaja is also called Tapeswaram kaja. It comes from Tapeswaram village in East Godavari district. Wikipedia also says Tapeswaram kaja and Kakinada kaja are slightly different, but people often mix them up.\n\nCooking from Heart describes madatha kaja as a festive sweet. It is often served at Telugu weddings, celebrations and Diwali. The same source says madatha means fold in Telugu. The sources we checked do not record a temple rite or prasad tradition for kaja. So this version is included as a regional relative of Puri khaja. It is not a named temple offering.\n\nThe recipe below follows that published home method. It has a dough rubbed with ghee, and one thin sheet brushed with ghee and rolled into a log. Then come slow frying and a short dip.",
      "serves": "5-6 people (about 20 pieces)",
      "prep": "35 min + 20 min resting",
      "cook": "25 min",
      "equipment": [
        "Rolling pin and a smooth work surface",
        "Wide, shallow pan for frying - lets the pieces spread",
        "Second pan for the syrup",
        "Sharp knife - clean cuts show the layers",
        "Slotted spoon"
      ],
      "ingredients": [
        {
          "group": "Dough",
          "items": [
            "1 1/2 cups (190 g) maida - plus extra for dusting",
            "1 1/2 tbsp (20 g) ghee, room temperature - rubbed in to make the kaja crisp",
            "1 pinch salt",
            "2 pinches baking soda (optional) - makes the kaja puff up lighter",
            "About 1/3 cup (80 ml) water - add it little by little"
          ]
        },
        {
          "group": "Layering",
          "items": [
            "2 tsp ghee - brushed over the rolled sheet",
            "1 tbsp maida - dusted over the ghee"
          ]
        },
        {
          "group": "Frying",
          "items": [
            "About 750 ml oil - for deep frying. You can use ghee"
          ]
        },
        {
          "group": "Syrup",
          "items": [
            "3/4 cup (150 g) sugar",
            "1/2 cup (120 ml) water",
            "1/4 tsp cardamom powder",
            "1/2 tsp lemon juice - stops the sugar from turning back into grains"
          ]
        }
      ],
      "mise": [
        "Make the dough first, so that it can rest.",
        "Measure the syrup ingredients. Then you can start the syrup while the first batch fries.",
        "Dust the work surface with maida."
      ],
      "method": [
        {
          "title": "Make the dough",
          "text": "Mix the maida and salt, and the baking soda if you are using it. Rub in the ghee until the flour is crumbly. Add water a little at a time and knead into a soft dough that bends easily. Cover and rest for 20 minutes. Then knead for 2 minutes.",
          "why": "Resting makes the dough less tight, so it rolls very thin.",
          "cue": "The dough is smooth and soft. It springs back slowly when pressed."
        },
        {
          "title": "Roll one thin sheet",
          "text": "Dust the surface with flour. Roll the dough into a large thin rectangle of about 40 cm by 30 cm. Make it as thin as you can (about 2 mm). Trim the rough edges to make them straight.",
          "why": "One thin sheet, rolled up, gives the many layers.",
          "cue": "The sheet is even, with straight edges. It does not tear when you lift it."
        },
        {
          "title": "Spread ghee and roll",
          "text": "Brush 2 tsp ghee over the sheet and dust it lightly with maida. Roll it up tightly from the 30 cm edge. Seal the last edge with a few drops of water.",
          "why": "Ghee between the folds keeps the layers apart when you fry them.",
          "cue": "The log is tight and has the same thickness all along."
        },
        {
          "title": "Even the log and slice",
          "text": "Roll the log gently on the surface with both hands. This makes it even and stretches it to about 45-50 cm. Then trim the ends. Cut the log into pieces about 2.5 cm (1 inch) thick. Press each piece lightly with your finger. Then roll once, gently, with the pin to show the layers.",
          "why": "Pressing the pieces flat helps the layers open and cook right through.",
          "cue": "Each piece shows a clear spiral of layers and does not fall apart."
        },
        {
          "title": "Make the syrup",
          "text": "Melt the sugar in the water over medium heat. Stir until the syrup is clear. Boil for 5-7 minutes. Then pull a drop between your finger and thumb. It should make a single thin thread. Take the pan off the heat and stir in the cardamom and lemon juice. Keep the syrup warm. If it thickens, stir in a teaspoon of water and heat it gently again.",
          "why": "One-string syrup coats the kaja but does not soak in and make it soft.",
          "cue": "A single, short thread forms between your thumb and first finger."
        },
        {
          "title": "Fry on the lowest heat",
          "text": "Heat the oil on the lowest flame. Test with a pinch of dough. It should rise slowly, not at once. Add 5-6 pieces. They take about 2 minutes to puff up. Then fry for 5-7 minutes more, turning now and then, until golden brown. If the pieces rise at once or bubble hard, switch off the heat for 2-3 minutes.",
          "why": "Slow frying cooks the layers right through and keeps the colour even.",
          "cue": "The pieces puff up slowly and turn an even golden brown."
        },
        {
          "title": "Dip for a short time",
          "text": "Lift the kaja with a slotted spoon and drain it for a moment. Drop it into the warm syrup. It should hiss and bubble. Turn it to coat all sides and lift it out after about 1 minute.",
          "why": "A short dip gives a shiny coat. A long soak makes it dull.",
          "cue": "The kaja is shiny but still crisp."
        },
        {
          "title": "Dry",
          "text": "Spread the kaja on a plate. Leave it until it comes to room temperature and the syrup coat sets.",
          "why": "The syrup coat must dry to give the crisp finish.",
          "cue": "The surface feels dry when you touch it."
        }
      ],
      "offering": "This is a festive sweet of coastal Andhra, made for weddings, Diwali and celebrations. At home it can be offered as ordinary festival naivedya. The sources we checked do not record any special temple rite for it.",
      "ritual": [
        "Make it on the morning of the festival. Place a few pieces on a clean plate before the household deity.",
        "Light a lamp and offer the kaja with a short prayer. Afterwards, share it with the family."
      ],
      "serving": "Serve at room temperature with tea or coffee, two pieces each.",
      "storage": "It keeps in an airtight container for up to 15 days.",
      "troubleshooting": [
        {
          "problem": "The kaja is hard.",
          "fix": "The dough was too stiff or the log was pressed too tightly. Keep the dough soft and roll the sheet very thin."
        },
        {
          "problem": "Brown but raw inside.",
          "fix": "The oil was too hot. Fry on the lowest flame."
        },
        {
          "problem": "Soft and wet after the dip.",
          "fix": "The syrup was too thin or the soak was too long. Keep the syrup at one string and dip for 1 minute."
        },
        {
          "problem": "The sugar turned back into grains.",
          "fix": "Add lemon juice to the syrup and warm it gently. Add a teaspoon of water if it thickens."
        }
      ],
      "variations": [
        "Gottam kaja is the hollow, tube-shaped relative. It holds the syrup inside the shell and uses a different rolling method.",
        "Some cooks fry in ghee for a richer taste."
      ],
      "tips": [
        "Roll the sheet into one long log. Do not shape each piece one by one.",
        "Keep the syrup warm and at one string.",
        "Do not soak for longer than a minute."
      ],
      "differs": "Andhra's madatha kaja is a single sheet brushed with ghee and rolled into a log. It is fried on the lowest heat and dipped for a short time in a light lemon-cardamom syrup."
    }
  ],
  "laddu": [
    {
      "id": "gujarat-churma",
      "region": "Gujarat & Rajasthan",
      "culture": "Gujarati and Marwari households — Ganesh Chaturthi, Diwali",
      "title": "Churma na Ladva (Gor Churma Laddu)",
      "intro": "This is not a gram-flour or boondi laddu. Coarse wheat dough is shaped into thick fingers (muthia) and fried slowly in ghee. The muthia are crushed to a sandy churma. Melted jaggery and more ghee hold it together. It is a simple village-style sweet, crumbly, with a strong taste of wheat.",
      "story": "Cookery writers describe churma laddu as a sweet of Gujarat and Rajasthan. It is made for Ganesh Chaturthi and Diwali. One Gujarati account adds Holi and weddings. It is offered as bhog to Lord Ganesha. In Gujarati homes it is served with a thali of dal, vegetable curry and rice. In Rajasthan the same churma is eaten with dal-baati.\n\nThe method is what makes this sweet what it is. Ghee is rubbed into coarse wheat dough, and the dough is shaped into thick muthia. The muthia are fried on a low flame until cooked right through. They are cooled completely and then crushed. The published recipes stress that the muthia must be cool before they are ground. They also say that coarse flour gives the grainy crumb.\n\nGor (jaggery), mixed with ghee, holds the laddu together. It makes the laddu darker than sugar versions, with a deeper burnt-sugar taste. Some cooks add nuts, poppy seeds or sugar candy. But one Gujarati account says the traditional recipe has no dry fruit.",
      "serves": "6-7 people (12 laddus of about 60 g)",
      "prep": "25 min",
      "cook": "45 min",
      "equipment": [
        "Small deep heavy kadai (20-22 cm) - holds the ghee deep enough to fry the muthia evenly without burning",
        "Slotted spoon — to lift the muthia out and drain them",
        "Mixer-grinder or heavy mortar — to crush the cooled muthia to a coarse crumb. A rolling pin and clean cloth also work",
        "Wide steel plate or parat — for mixing the churma with jaggery by hand",
        "Small saucepan — to melt the jaggery without water"
      ],
      "ingredients": [
        {
          "group": "Muthia (dough)",
          "items": [
            "2½ cups (320 g) coarse whole-wheat flour (karkara atta) — coarse flour gives the grainy churma. If you can get only fine atta, replace 3 tbsp of it with fine semolina",
            "¼ cup (50 g) ghee, melted — rubbed in to make the dough crisp and crumbly",
            "About ½ cup (120 ml) lukewarm water — add it little by little. The dough must be stiff",
            "Ghee or oil for frying, about 2 cups (400 ml) - comes about halfway up the muthia in a small deep kadai. You turn them as they fry. Strain the rest and use it again"
          ]
        },
        {
          "group": "To bind and flavour",
          "items": [
            "1 cup (about 200 g) grated jaggery (gor) — dark, soft jaggery melts best. Remove any grit",
            "⅓ cup (70 g) ghee - plus 1 tbsp more if the mixture feels dry",
            "2 tbsp chopped almonds — optional but traditional in many homes",
            "2 tbsp chopped cashews",
            "2 tbsp raisins",
            "½ tsp cardamom powder",
            "A pinch of freshly grated nutmeg (jaiphal)",
            "2 tbsp white poppy seeds (khus khus) — for coating the laddus"
          ]
        }
      ],
      "mise": [
        "Grate the jaggery and pick out any stones or threads.",
        "Chop the almonds and cashews. Keep the raisins ready.",
        "Dry-roast the poppy seeds for 30 seconds on low heat. They should smell nice but not change colour. Tip them onto a plate.",
        "Line a plate with kitchen paper to drain the fried muthia.",
        "Keep a bowl of ghee close by to grease your palms while shaping."
      ],
      "method": [
        {
          "title": "Make the stiff dough",
          "text": "Mix the coarse flour with ¼ cup melted ghee. Rub it between your palms until the flour holds together when you squeeze it. Add the lukewarm water a spoonful at a time. Knead for 3–4 minutes into a firm, stiff dough. Cover and rest for 10 minutes.",
          "why": "Rubbing in the ghee keeps the fried dough crisp and crumbly. Too much water makes it hard and heavy, and then it will not crumble well.",
          "cue": "The dough is firm and does not stick to your hands. A fingerprint stays in it and does not spring back."
        },
        {
          "title": "Shape the muthia",
          "text": "Divide the dough into 12 parts. Shape each part into a thick, long dumpling, about 7 cm long and 3 cm thick. Press it firmly in your palm, so that the surface has a few natural cracks.",
          "why": "Thick pieces fry into a crust with a soft centre. Thin pieces go hard and give a dusty churma.",
          "cue": "Each muthia is tightly pressed, with no loose crumbs. It has small cracks on the surface."
        },
        {
          "title": "Fry on very low heat",
          "text": "Heat the ghee in the kadai on low heat. It is ready when a pinch of dough sinks and then rises slowly with a few bubbles. Slide in 4-5 muthia at a time. Fry for 12-15 minutes until deep golden brown. Turn them every 3 minutes so that all sides brown. Prick one with a knife near the end.",
          "why": "High heat browns the outside, but the centre stays raw and sticky. Slow frying cooks the wheat right through. This is what makes the churma crumble and taste nutty.",
          "cue": "The surface is deep golden and crisp. A knife pushed into the centre comes out clean and dry."
        },
        {
          "title": "Drain and cool completely",
          "text": "Lift the muthia onto the paper-lined plate. Leave them for 30 minutes, until they feel cool and firm when you touch them.",
          "why": "If you crush them hot, the churma sticks together like a paste. Then the jaggery makes the mixture heavy.",
          "cue": "A muthia breaks with a clean snap. There is no steam or warmth left inside."
        },
        {
          "title": "Crush to churma",
          "text": "Break the muthia into pieces. Grind them in a mixer in short bursts, or pound them in a mortar. You want a coarse, sandy crumb with a few small grains. Pass it through a coarse strainer and crush any large pieces again.",
          "why": "A coarse, uneven crumb keeps the laddu light. A fine powder makes it sticky like paste.",
          "cue": "The churma looks like moist breadcrumbs, mostly the size of rice grains. It sticks together lightly when you press it."
        },
        {
          "title": "Roast the nuts and melt the jaggery",
          "text": "Heat ⅓ cup ghee in a small pan on low heat. Add the almonds and cashews and roast for 1½ minutes until pale gold. Then add the raisins and cook until they puff, about 20 seconds. Lift everything out with a slotted spoon. Add the grated jaggery to the same ghee. Warm it on the lowest heat for 2–3 minutes and stir. Stop as soon as it melts into a smooth liquid. Switch off at once.",
          "why": "The jaggery should only melt. Do not cook it to a syrup. Jaggery cooked too long sets hard, and the laddus become like rock when cool.",
          "cue": "The jaggery and ghee make a shiny, light brown liquid that pours easily. It has no lumps and has not turned darker."
        },
        {
          "title": "Mix everything",
          "text": "Tip the churma onto the steel plate. Add the cardamom, nutmeg and roasted nuts. Pour the warm jaggery-ghee mixture over it. Mix with a spoon first. Use your hands when it is cool enough to touch. Add 1 tbsp more melted ghee if it feels dry.",
          "why": "Warm jaggery coats the grains evenly. If it goes cold, it cannot hold the crumb together.",
          "cue": "Press a pinch in your palm. It holds its shape and does not crumble when you open your hand."
        },
        {
          "title": "Shape and coat",
          "text": "While the mixture is still warm, grease your palms lightly with ghee. Take about 60 g of the mixture, press it firmly and roll it into a round laddu. Roll each laddu in the toasted poppy seeds. Rest the laddus on a plate for 1 hour.",
          "why": "Firm pressing is what holds the laddu together. If you wait until the mixture is cold, you cannot shape it. The rest gives the jaggery time to set.",
          "cue": "The laddus are round and keep their shape when you lift them. After an hour they feel dry and firm."
        }
      ],
      "offering": "The laddus are offered as bhog to Lord Ganesha, especially on Ganesh Chaturthi, and at Diwali puja. Place two or three laddus on a leaf or small plate. Then share them as prasad.",
      "ritual": [
        "Bathe and wear clean clothes. Make the laddus before the puja and do not taste them.",
        "Place two or three laddus on a clean steel plate or banana leaf. Add a tulsi leaf or a few durva blades if the family follows that custom.",
        "After the aarti, place the plate before the deity. Sprinkle a little water around it. Offer it with a short prayer while the lamp is lit.",
        "Leave it for a few minutes and then take it as prasad. Give it to everyone present and to neighbours, starting with the eldest."
      ],
      "serving": "Serve at room temperature, one laddu per person, on a festive thali or on its own. In Rajasthani homes crumbled churma is also eaten with dal-baati. But as prasad it is always shaped.",
      "storage": "Keep in an airtight container at room temperature for up to a week. It keeps best in the cooler months. In hot weather keep it in the fridge. Bring it back to room temperature before serving.",
      "troubleshooting": [
        {
          "problem": "The laddus fall apart when I shape them.",
          "fix": "The mixture is too dry or too cool. Add 1–2 tbsp warm melted ghee and press harder. Or warm the whole plate again for a short time over a pan of hot water."
        },
        {
          "problem": "The laddus are hard.",
          "fix": "The jaggery was cooked to a syrup, or there was too little ghee. Next time, melt the jaggery only until it is liquid. Keep the ghee at ⅓ cup."
        },
        {
          "problem": "The churma tastes raw or sticky like paste.",
          "fix": "The muthia were fried too fast or were too large. Fry on low heat for the full 12–15 minutes and test with a knife."
        },
        {
          "problem": "The mixture is greasy and will not hold.",
          "fix": "Too much ghee was added at once. Add a few tablespoons of extra churma or roasted fine semolina and mix again."
        }
      ],
      "variations": [
        "Some published recipes add 1-2 tbsp roasted gram flour (besan) and semolina to the dough for a better bite.",
        "An oven-baked version (Archana's Kitchen) bakes the dough balls at 180 C for 20-30 minutes and does not fry them. It is lighter but different.",
        "Add 2 tbsp sugar candy pieces (mishri) for crunch, or add sun-dried coconut. With coconut the laddus keep for a shorter time.",
        "Some cooks use sugar instead of jaggery for a paler laddu."
      ],
      "tips": [
        "Coarse flour matters more than any other choice. Fine flour gives a sticky laddu.",
        "Fry on low heat and test the centre with a knife.",
        "Cool the churma fully. Then add jaggery that is warm, not hot.",
        "Do not add water to the jaggery.",
        "For Jain or no-onion-garlic offerings: as written, the recipe has no onion, garlic or root vegetables."
      ],
      "differs": "Wheat churma held together with jaggery and ghee. It has no gram flour, no boondi and no sugar syrup."
    }
  ],
  "narkel-naru-sandesh": [
    {
      "id": "assam-narikol-laru",
      "region": "Assam",
      "culture": "Assamese households — Magh (Bhogali) Bihu",
      "title": "Narikol Laru",
      "intro": "Assam's coconut laddu is the simplest of this family of sweets. Fresh coconut is dry-roasted in an open pan, sweetened with sugar and rolled while warm. There is no khoa, no chhena and no flour. It is pale and soft, and it tastes of coconut. The ghee is optional. Made without ghee, it is the only vegan version of this dish.",
      "story": "Narikol means coconut in Assamese and laru is the Assamese form of laddu. Laru is one of the foods usually made for Magh Bihu. This is the harvest festival of mid-January, also called Bhogali Bihu (bhog means feast). The evening before is called Uruka. On Uruka, homes make laru, pitha, sira (flattened rice) and doi (curd) for the next day. Narikol laru is also said to be made regularly in Assamese homes, not only at Bihu.\n\nOn Bihu morning people light the meji, a stack of logs, bamboo or hay. They pray for a safe home fire and a good year. Published accounts list pitha and other foods among the offerings. No source we found describes a special rite for laru. So the offering below is left to your family's custom.\n\nPublished recipes use grated coconut and sugar, and one adds optional semolina. Many homes use jaggery in place of sugar. But we did not find this written in any source, so it is given only as an untested variation.",
      "serves": "14–16 laru",
      "prep": "15 min",
      "cook": "20 min",
      "equipment": [
        "Heavy kadai or non-stick pan — use an open pan so that the water can dry off",
        "Flat wooden spatula",
        "Plate for cooling"
      ],
      "ingredients": [
        {
          "group": "Laru",
          "items": [
            "2 cups lightly packed (200 g) finely grated fresh coconut — white flesh only. Brown skin turns the laru grey and bitter",
            "1/2 cup (100 g) sugar",
            "2–3 green cardamom pods, powdered (about 1/4 tsp) — optional",
            "1 tsp ghee — optional, and it makes the dish non-vegan"
          ]
        }
      ],
      "mise": [
        "Grate the coconut finely, white flesh only. Squeeze it lightly if it is wet.",
        "Powder the cardamom.",
        "Grease your palms lightly, or keep a bowl of water to wet them."
      ],
      "method": [
        {
          "title": "Warm the pan",
          "text": "Heat a heavy pan on low to medium heat. Add the ghee, if you are using it. Then add the coconut.",
          "why": "If the pan is too hot, the coconut turns brown before it dries.",
          "cue": "Fine steam rises and you begin to smell the coconut."
        },
        {
          "title": "Dry the coconut",
          "text": "Stir without stopping for 5–7 minutes. The raw smell should fade and the coconut should feel lighter and drier. Keep it white or only just golden.",
          "why": "Dry out the water first. Then the sugar holds the coconut together and does not turn into syrup.",
          "cue": "The coconut shreds look dry. They stay apart and do not stick together."
        },
        {
          "title": "Add the sugar",
          "text": "Add the sugar. It melts into a wet, shiny mixture in about 2 minutes. Keep stirring on low heat.",
          "why": "The sugar must melt into the coconut's own water. A hot pan turns it back into hard grains.",
          "cue": "The mixture looks shiny and wet."
        },
        {
          "title": "Cook until it holds together",
          "text": "Cook for 6–10 minutes more and keep stirring. The mixture will thicken and come together as one lump that leaves the sides of the pan. Take a little on a spoon, cool it for 30 seconds and roll it. It should hold its shape.",
          "why": "If you cook it too little, the mixture falls apart. If you cook it too long, it turns hard like toffee.",
          "cue": "A cooled pinch rolls into a ball that holds its shape."
        },
        {
          "title": "Add cardamom and shape",
          "text": "Stir in the cardamom and take the pan off the heat. While the mixture is still warm, roll about 1 tablespoon at a time into firm balls. Wet or grease your palms as you work. If the mixture becomes firm, warm it for a short time on the stove.",
          "why": "The mixture sets as it cools. So you must shape it while it is warm.",
          "cue": "The balls are smooth and even, with no cracks."
        },
        {
          "title": "Cool completely",
          "text": "Set the laru on a plate. Cool them for 30 minutes before you offer or store them.",
          "why": "If you store warm laru in a box, they become damp and turn soft.",
          "cue": "The laru feel cool and firm when you touch them."
        }
      ],
      "offering": "Laru is shared with the Bihu feast and with visitors. No source records an offering that is only for laru. If your family places sweets before the shrine, set a few aside without tasting them.",
      "ritual": [
        "Make the laru before the feast. If your family offers sweets at the home shrine, set a few aside without tasting them.",
        "Offer a short prayer in your family's way. Then serve elders and visitors, with tea.",
        "Customs are different in each family and region. Follow your elders."
      ],
      "serving": "Serve at room temperature with pitha and tea.",
      "storage": "Keep in an airtight container for about a day in cool weather. In the fridge they keep for 4–5 days. Bring them to room temperature before serving.",
      "troubleshooting": [
        {
          "problem": "The laru crumble.",
          "fix": "The mixture was not cooked enough. Put it back on low heat for a minute or two and stir. Then test again. If it is very dry, sprinkle a teaspoon of water."
        },
        {
          "problem": "The laru are hard.",
          "fix": "The mixture was cooked too long. Next time test a pinch before you take it off the heat."
        },
        {
          "problem": "The laru are grey.",
          "fix": "Brown coconut skin got into the mixture. Use only white flesh."
        }
      ],
      "variations": [
        "Jaggery version (untested here): melt about 120 g (2/3 cup) grated jaggery with 2 tbsp water and strain it. Cook it down until it holds a roll. The laru are brown and softer.",
        "Desiccated coconut: soak 120 g (1 1/2 cups) for 15 minutes in about 100 ml warm water or milk. Cook for less time.",
        "Roll the laru in extra desiccated coconut."
      ],
      "tips": [
        "Use fresh coconut.",
        "Do not hurry the first drying stage.",
        "Shape while warm."
      ],
      "differs": "Assam's laru is plain coconut and sugar roasted in an open pan. It has no jaggery syrup and no ghee, and no chhena sweet is served with it."
    }
  ],
  "diwali-faral": [
    {
      "id": "goa-godshe-fov",
      "region": "Goa",
      "culture": "Goan Hindu (Saraswat and other Konkani) households — Diwali morning",
      "title": "Kalayle Fov and Rosantle Fov (Godshe Fov)",
      "intro": "In Goa the Diwali morning plate is based on fov, flattened rice, and not on fried faral. There are two well-loved sweet kinds. Kalayle fov is washed fov mixed by hand with fresh coconut and jaggery. Rosantle fov is fov soaked in coconut milk sweetened with jaggery. Nothing is fried and nothing is cooked for long.",
      "story": "In Goa, fov (flattened rice) is the main breakfast on Diwali. It is eaten after the morning puja, and families make it in many forms. Goan food writing lists sweet kalayle (godh) fov, mixed by hand with coconut and jaggery. It also lists rosantle fov, made with coconut milk and jaggery. Turmeric leaves are sometimes soaked in it for their smell. Then there is batat fov (potato, coconut, green chilli, coriander). There are milk, buttermilk, curd and kokum versions too. Leftover fov is soaked overnight in coconut milk and jaggery. It is eaten the next morning as kitkitayille fov.\n\nFood writers report Goan accounts that link fov to Krishna. Sudama brought him poha, the only gift he could afford. And after Krishna defeated Narakasura, people are said to have made him poha to celebrate.\n\nPublished recipes give few quantities for these. One example for kalayle is 1 cup fov, 1/2 cup coconut and 2 1/2 tbsp jaggery. For a cooked rosantle, an example is 1 cup fov to 400 ml coconut milk and 4 tbsp jaggery. The quantities below are scaled for a home cook. Each family changes them by hand and by the thickness of its fov.",
      "serves": "4–5 people (one small bowl each of both versions)",
      "prep": "25 min",
      "cook": "5 min",
      "equipment": [
        "Wide mixing bowl — you must mix the fov gently so that it does not break",
        "Grater or coconut scraper — fresh coconut is the most important part of both versions",
        "Blender and fine muslin (thin cotton cloth) — to squeeze out thick coconut milk for the rosantle version",
        "Small saucepan — to melt the jaggery"
      ],
      "ingredients": [
        {
          "group": "Kalayle fov (dry, hand-mixed)",
          "items": [
            "1 cup (about 80 g) thick fov (thick flattened rice) — jaadi/brown fov is traditional. Thin poha turns to paste",
            "1/2 cup (45 g) freshly grated coconut — fresh only. Desiccated coconut does not make the fov moist",
            "1/4 cup (50 g) grated jaggery — soft, clean jaggery that melts with a few drops of water",
            "1/4 tsp cardamom powder — freshly ground",
            "1 pinch salt — brings out the sweetness"
          ]
        },
        {
          "group": "Rosantle fov (in coconut milk)",
          "items": [
            "1 cup (about 80 g) thick fov",
            "1 cup (90 g) freshly grated coconut — ground and squeezed for milk",
            "1 cup (240 ml) warm water — to grind the coconut. It gives about 1 1/4 cups (275 ml) thick milk",
            "1/4 cup (50 g) grated jaggery — melted with 2 tbsp water",
            "1/4 tsp cardamom powder",
            "1 pinch salt"
          ]
        }
      ],
      "mise": [
        "Soak each portion of fov separately in cool water for 2–3 minutes. Then drain well in a sieve. Never soak for longer.",
        "Grate all the coconut (1 1/2 cups in total) and divide it as above.",
        "Melt the 2 portions of jaggery separately (see method) and strain out any grit.",
        "Keep two clean serving bowls ready, one for each version."
      ],
      "method": [
        {
          "title": "Soak and drain the fov for both versions",
          "text": "Put each cup of fov in a bowl and cover it with cool water for 2–3 minutes. Then drain it in a sieve and leave it for 5 minutes. Published recipes soak thick fov for about 3–5 minutes. Thin poha needs only a quick rinse.",
          "why": "Thick fov is hard. A short soak makes it soft, but the centre stays firm. So it does not turn to paste.",
          "cue": "The flakes feel damp and bend easily. They are not wet or slimy."
        },
        {
          "title": "Melt the jaggery",
          "text": "For the kalayle fov, put 1/4 cup (50 g) jaggery in a small pan and sprinkle 1 tablespoon of water over it. Warm it on the lowest heat for 2 minutes and stir, until it becomes a loose syrup. For the rosantle fov, melt the second 1/4 cup (50 g) jaggery with 2 tablespoons of water in the same way. Strain it.",
          "why": "Jaggery melted into a syrup coats the fov evenly. Raw grated jaggery leaves some patches sweet and some patches plain.",
          "cue": "The syrup is fully liquid and pours easily. It has no lumps."
        },
        {
          "title": "Make the kalayle fov",
          "text": "Put the drained fov in a bowl. Add the coconut, cardamom and salt. Pour the jaggery syrup over it. Mix with your fingertips for about 1 minute, lifting from the bottom. Cover and rest for 10 minutes.",
          "why": "During the rest, the flakes soak up the syrup. If you eat the fov at once, it is hard and the sweetness stays on the outside.",
          "cue": "The flakes are shiny and soft. They stick together lightly when you squeeze them in your fist."
        },
        {
          "title": "Squeeze out the coconut milk",
          "text": "Grind the 1 cup (90 g) coconut with 1 cup (240 ml) warm water in a blender for 1 minute. Squeeze it through muslin and press hard. You will get about 1 1/4 cups (275 ml) of thick milk.",
          "why": "Thin, watery milk makes the dish like soup. This rosantle should be creamy.",
          "cue": "The milk is solid white, and you cannot see through it. It coats the back of a spoon."
        },
        {
          "title": "Sweeten the milk",
          "text": "Stir the melted jaggery, cardamom and salt into the coconut milk. Taste it. It should be clearly sweet, because the fov will make it less sweet.",
          "why": "If you flavour the milk first, you can correct the taste before the fov soaks it up.",
          "cue": "The milk is smooth and pale brown, and it smells of cardamom."
        },
        {
          "title": "Soak the fov in the milk",
          "text": "Add the drained fov to the milk and fold it in once. Leave it for 10–15 minutes and do not stir any more.",
          "why": "The flakes must swell slowly. Stirring breaks them.",
          "cue": "The flakes have swollen and taken in most of the milk. But they still have a little bite."
        },
        {
          "title": "Serve at once",
          "text": "Serve after the offering, in small bowls. Serve the kalayle fov at room temperature. Serve the rosantle fov at room temperature or slightly chilled.",
          "why": "Both become stiff within an hour. The rosantle keeps soaking up milk and goes thick.",
          "cue": "If the rosantle has thickened, loosen it with 2 tablespoons of coconut milk or water."
        }
      ],
      "offering": "The fov is offered in small bowls after the morning puja on Diwali morning. Then it is eaten as the Diwali breakfast. Some households also place a portion outside for ancestors.",
      "ritual": [
        "After the oil bath and morning prayers, place a small bowl each of kalayle fov and rosantle fov before the household deity. Light a lamp. Do this if it is your family's custom.",
        "Some Goan households place some prepared fov outside as an offering to ancestors.",
        "There is a separate custom on tulsi lagin, a later day that is also called vhadli Diwali. Dry fov, sugarcane, raw tamarind, amla and coconut pieces are mixed and thrown towards the tulsi plant. Children try to catch them. The rest is shared as prasad. Follow your own family's practice.",
        "Serve elders first, then everyone."
      ],
      "serving": "Serve in small bowls as a breakfast course with tea. Set the dry and the milk versions side by side.",
      "storage": "It is best within 2–3 hours. You can soak leftover fov overnight in coconut milk and jaggery. Eat it the next morning, as kitkitayille fov. Do not keep the kalayle version for more than a day. Fresh coconut spoils quickly in warm weather.",
      "troubleshooting": [
        {
          "problem": "The fov is hard in the middle.",
          "fix": "The fov was too thick or the rest was too short. Rest it for another 10 minutes. Or sprinkle 1–2 tablespoons of warm milk or water and mix."
        },
        {
          "problem": "The rosantle fov is like soup.",
          "fix": "The coconut milk was too thin or the fov was too wet. Next time grind with less water. Or let it stand for 10 more minutes, and the fov will take up more liquid."
        },
        {
          "problem": "The fov turned to paste.",
          "fix": "You used thin poha or soaked it too long. Use thick fov and soak for no more than 3 minutes."
        }
      ],
      "variations": [
        "Cooked rosantle: simmer (cook on low heat with small bubbles) 1 cup fov with about 400 ml coconut milk and 4 tbsp jaggery. Add cardamom and a pinch of salt as it boils. Serve warm (one published method).",
        "Batat fov for the savoury side of the plate: fry mustard seeds, green chilli, coriander and curry leaves in hot oil as a tempering. Add boiled potato and coconut. This is not jain.",
        "Doodhantle fov: 1 cup fov in 2 1/2 cups milk with 4 tsp sugar, 4 crushed cardamoms and a pinch of salt. Serve warm or cold (Goya recipe). Not vegan."
      ],
      "tips": [
        "Fresh coconut matters more than anything else here.",
        "Serve within hours. Fov becomes stiff as it stands.",
        "Do not use thin poha for a long soak."
      ],
      "differs": "Goa's Diwali breakfast is based on flattened rice (fov), made with fresh coconut and jaggery. It is not fried faral."
    },
    {
      "id": "goa-tikshe-fov",
      "region": "Goa",
      "culture": "Goan Hindu households — Diwali faral",
      "title": "Tikshe Fov (Chikkiche Godh Fov)",
      "intro": "This is Goa's own kind of chivda. Crisp fried flattened rice is held together with a thick cooked jaggery syrup, hot with pepper and chilli. Then lots of peanuts, roasted chana dal, sesame and dry coconut are mixed in. It is sticky, sweet and sharp all at once, and it keeps for weeks.",
      "story": "Tikshe means spicy or sharp. Goan food writers describe tikshe fov as a sticky, spicy fov made with jaggery. Many people want it at Diwali. Home cooks make it and sell it with other faral items. Goya's article calls it a favourite and lists it among the Diwali fov dishes.\n\nTo make it, thick fov is fried until it puffs. A jaggery syrup with chilli and pepper is cooked until it forms a firm ball. Then the fov is mixed into the syrup with roasted chana dal, peanuts, sesame and coconut. The proportions here follow the home recipe published by Goya (Manorathi Madkaikar). This recipe also appears on Bongong. It notes that you cannot use ordinary jaggery in place of Goan sticky jaggery (chikki godh).",
      "serves": "12–15 people (about 4 cups)",
      "prep": "20 min",
      "cook": "50 min",
      "equipment": [
        "Deep kadai — to fry the fov in 2 cups of oil",
        "Heavy-bottomed wide pan — jaggery with spices sticks and burns quickly",
        "Small grinder or mortar — for the chilli paste",
        "Bowl of cold water — to test the jaggery"
      ],
      "ingredients": [
        {
          "group": "Fov and add-ins",
          "items": [
            "2/3 cup (about 55 g) thick flat rice (fov)",
            "1/2 cup roasted chana dal (about 65 g)",
            "1/2 cup roasted, peeled peanuts (about 70 g)",
            "1/4 cup (35 g) sesame seeds — toasted if raw",
            "1/2 cup (40 g) dry desiccated coconut",
            "2 cups (480 ml) oil — for frying the fov. Most of it is drained away"
          ]
        },
        {
          "group": "Spice paste and jaggery",
          "items": [
            "10 dried red chillies — use only 5–6 for a milder snack",
            "1/2 tsp black peppercorns",
            "1/4 tsp methi (fenugreek) seeds",
            "5 g raw asafoetida (a small lump) — or 1/4 tsp powder",
            "3 green chillies — fried until slightly brown",
            "1/4 kg (250 g) hard sticky jaggery (chikkiche godh) — dark, firm jaggery that sets to a ball",
            "1/2 tsp salt",
            "1/2 tsp turmeric powder",
            "Juice of 1/2 lime"
          ]
        }
      ],
      "mise": [
        "Roast the chana dal and peanuts and let them cool. Peel the peanuts.",
        "Grate or break the jaggery into small pieces.",
        "Before you start the jaggery, keep the grinder, a bowl of cold water, a lined tray and a clean spoon ready.",
        "Slit the green chillies lengthwise."
      ],
      "method": [
        {
          "title": "Fry the fov until puffed",
          "text": "Heat 2 cups of oil in a kadai to 170–180 degrees C (a flake rises in 2 seconds). Fry the fov in two or three batches, for 5–10 seconds each. It should puff and turn pale. Drain on paper towels.",
          "why": "The fov must puff and dry out. Then it stays crisp inside the sticky syrup.",
          "cue": "The flakes swell, float and turn white. A fried flake breaks with a clean snap."
        },
        {
          "title": "Fry the spices",
          "text": "Take 1 tbsp of the same oil. Fry the dried red chillies, peppercorns, fenugreek and asafoetida in it on low heat for about 1 minute, until they smell nice. Take care not to burn the fenugreek.",
          "why": "Frying brings the taste of the spices out into the oil. It also softens the raw taste of the chilli.",
          "cue": "A sharp, roasted smell rises and the chillies turn a little darker."
        },
        {
          "title": "Grind to a paste",
          "text": "Grind the fried spices with 1/4 cup (60 ml) water to a fine paste.",
          "why": "A smooth paste spreads evenly through the jaggery. Rough bits burn.",
          "cue": "A thick, brick-red paste."
        },
        {
          "title": "Fry the green chillies and melt the jaggery",
          "text": "Heat 1 tbsp oil in a heavy pan. Fry the slit green chillies until slightly brown. Lower the heat, add the jaggery and stir until it melts.",
          "why": "Browned chillies give the syrup a roasted, hot taste.",
          "cue": "The jaggery is a smooth liquid with no lumps."
        },
        {
          "title": "Cook the spiced jaggery",
          "text": "Add the spice paste, turmeric and salt. Cook on low heat for 20–30 minutes, stirring often, until sticky. To test, drop a little into cold water. It should form a ball and not melt away. If it melts away, keep cooking.",
          "why": "The syrup must reach the hard-ball stage. If it is not cooked enough, the snack stays sticky and never turns crisp.",
          "cue": "A drop in water forms a firm ball that does not melt."
        },
        {
          "title": "Finish the syrup",
          "text": "Stir in the lime juice and desiccated coconut and cook for 2–3 minutes. Switch off the heat.",
          "why": "Lime balances the sweetness. It also keeps the syrup loose enough to coat everything.",
          "cue": "The mixture is thick and shiny. It falls slowly off the spoon."
        },
        {
          "title": "Mix in the nuts, dal and fov",
          "text": "At once add the sesame, chana dal and peanuts, and then the fried fov. Mix quickly with a flat spoon until everything is coated. Spread on a lined tray and cool completely. Break it into small lumps.",
          "why": "The syrup sets as it cools. Mix fast, or it hardens in lumps.",
          "cue": "Everything is coated. The small lumps turn crisp as they cool."
        }
      ],
      "offering": "It is placed on the faral platter and shared with family and visitors. Offer it before the household deity if that is your family's custom.",
      "ritual": [
        "Set a small portion of tikshe fov on the faral plate with the other sweets and savouries.",
        "Offer the plate before the household deity with a lamp, if that is your family's custom.",
        "Share the faral with family first, then neighbours and visitors."
      ],
      "serving": "Serve in small bowls on the faral platter with tea. Eat only a little at a time. It is hot and sweet.",
      "storage": "Cool it completely. Store it in an airtight tin in a cool place for up to a month, as the source recipe says.",
      "troubleshooting": [
        {
          "problem": "The fov turns soft and sticky.",
          "fix": "The jaggery was not cooked enough or the fov was not fried dry. Cook the jaggery to the firm-ball stage and fry the fov until crisp."
        },
        {
          "problem": "It is too hot.",
          "fix": "Use 5–6 dried chillies and 1–2 green chillies. The full quantity is very hot."
        },
        {
          "problem": "The jaggery hardened before mixing.",
          "fix": "Warm the pan on low heat for 30 seconds and mix fast. Measure everything before you start."
        }
      ],
      "variations": [
        "Use fewer chillies for children.",
        "Add cashews or raisins at the end (not in the published recipe)."
      ],
      "tips": [
        "Test the jaggery in cold water. Do not go by time alone.",
        "Keep everything you will mix in ready before the syrup is done.",
        "Use Goan chikki godh or another hard, sticky jaggery. Soft jaggery stays sticky.",
        "Hot jaggery burns the skin badly. Keep children away while it cooks."
      ],
      "differs": "Goa's tikshe fov holds fried flattened rice together with jaggery made hot with chilli. It is the sticky relative of dry chivda."
    }
  ],
  "sunthavda": [
    {
      "id": "dry-powder-janmashtami",
      "region": "Maharashtra",
      "culture": "Marathi households - Janmashtami (Gokulashtami) and pooja naivedya",
      "title": "Sunthwada (dry-powder kind)",
      "intro": "This is a fine, dry mix with no ghee. Dry ginger, roasted fennel, sesame, poppy seeds and coriander seed are ground with dry dates, nuts and two kinds of sugar. Then crushed dry coconut and raisins are mixed in. It is a soft, sandy powder that smells nice. You serve it with a spoon and do not roll it. It is clearly lighter and less oily than the crumble roasted in ghee.",
      "story": "In Maharashtra, home cooks describe sunthwada as a customary naivedya for Krishna's Janmashtami puja. Some say the puja is not complete without it. It is served in small amounts because dry ginger is strong.\n\nThis form is made from roasted whole spices and seeds, not from ginger fried in ghee. Everything is roasted separately, cooled, ground and mixed. So the whole mix keeps for weeks, and you can make it days before the festival. It uses dry dates (kharik) and rock sugar, so it is gently sweet.\n\nEach household uses different amounts of ginger, seeds and sugar. The quantities below join the two published home versions into a mild, balanced mix.",
      "serves": "15-20 small spoonfuls (about 175 g / 1 1/4 cups)",
      "prep": "15 min",
      "cook": "12 min",
      "equipment": [
        "Heavy dry pan or tawa - to roast each ingredient separately on low heat",
        "Spice grinder or mixer jar - to powder the seeds, ginger and sugar. Grind in short bursts so that the dates do not turn to paste",
        "Wide plate - to cool every roasted ingredient fully before grinding",
        "Airtight steel or glass jar - the mix is dry and must stay dry"
      ],
      "ingredients": [
        {
          "group": "Roast separately",
          "items": [
            "8 almonds - whole",
            "8 cashews - whole",
            "1/4 cup (40 g) dry dates (kharik), pitted and chopped - they turn soft and puff a little. They give sweetness and hold the powder together",
            "1 tbsp fennel seeds (saunf) - the mildest sweet smell in the mix",
            "1 tbsp poppy seeds (khaskhas) - white. Roast only until they begin to smell nice",
            "1 tsp sesame seeds",
            "1 tsp coriander seeds",
            "1/2 cup (40 g) dry desiccated or sliced dry coconut (kopra) - kept coarse, not ground"
          ]
        },
        {
          "group": "Grind and mix",
          "items": [
            "1 1/2 tbsp dry ginger powder (sunth) - fresh powder with a strong smell. Old powder tastes dusty",
            "2 tbsp powdered sugar - fine, so that it mixes well with the seeds",
            "1 tbsp rock sugar (mishri), broken - when ground it gives a crisp, cool sweetness",
            "5 green cardamom pods, seeds only (about 1/2 tsp) - softens the sharp taste of ginger",
            "1 tbsp raisins - added whole at the end",
            "1 tsp chironji (charoli) - optional. Whole, added at the end"
          ]
        }
      ],
      "mise": [
        "Remove the date pits and chop the dates. Wash and dry the raisins.",
        "Break the rock sugar into small pieces, so that the grinder blade can catch it.",
        "Keep six small plates ready. Each ingredient is roasted and cooled separately.",
        "Wipe the grinder jar completely dry. Any water will make the powder form lumps."
      ],
      "method": [
        {
          "title": "Roast the nuts",
          "text": "Heat the dry pan on low. Roast the almonds and cashews together for 3-4 minutes and shake the pan. Stop when they smell roasted and the cashews turn pale gold. Tip them onto a plate.",
          "why": "Roasting makes the taste of the nuts stronger. It also dries them, so they grind to a powder and not to an oily paste.",
          "cue": "The cashews are light gold. The almonds make a soft cracking sound when you press them."
        },
        {
          "title": "Roast the dates",
          "text": "Use the same pan on low heat. Stir the chopped dates for about 2 minutes. They should turn soft, puff a little and smell sweet like cooked sugar. Move them to a plate.",
          "why": "Warm dates grind more evenly and are less sticky. If they get too hot, they turn hard and burn.",
          "cue": "The pieces are soft and shiny, not dark or hard."
        },
        {
          "title": "Roast the seeds",
          "text": "Roast the fennel, coriander seed, sesame and poppy seeds one after the other. Roast each for 30-60 seconds on low heat and stir all the time. Poppy and sesame take the least time. Cool each on a plate.",
          "why": "Each seed begins to smell nice at a different time. If you roast them all together, the small ones burn before the large ones are ready.",
          "cue": "Fennel and coriander smell sweet and warm. Sesame is pale gold. Poppy seeds begin to crackle softly."
        },
        {
          "title": "Roast the coconut",
          "text": "Roast the dry coconut for 1-2 minutes on low heat, until it is only just golden. Cool it on a plate. Crush it between your palms into small flakes and keep it aside.",
          "why": "A light roast brings out the sweetness. Coconut turns dark quickly and becomes bitter.",
          "cue": "The flakes are cream-gold and smell of roasted coconut."
        },
        {
          "title": "Grind the base",
          "text": "Wait until everything is fully cool. Put the nuts, fennel, coriander seed, sesame, poppy seeds, cardamom seeds, dry ginger, rock sugar and powdered sugar in the grinder. Grind in 4-5 short bursts until the mix is a fine, sandy powder. Add the roasted dates and grind 2-3 times more, only to break them in.",
          "why": "Sugar and seeds grind best together. Add the dates last, so that they do not make the powder lumpy. Short bursts stop the nuts from giving out oil.",
          "cue": "The powder is an even pale brown and feels dry. It has tiny bits of date and no damp lumps."
        },
        {
          "title": "Mix in the coconut and raisins",
          "text": "Tip the powder into a wide bowl. Add the crushed coconut, raisins and chironji. Mix well with a dry spoon for a minute.",
          "why": "The coconut and raisins give some bite in the fine powder.",
          "cue": "Raisins and coconut flakes are spread evenly through the mix."
        },
        {
          "title": "Taste and balance",
          "text": "Taste a pinch. If the ginger is too sharp, stir in another 1-2 tablespoons of crushed coconut or a teaspoon of powdered sugar. Store the mix in a dry jar.",
          "why": "Dry ginger can be much stronger in one packet than in another. The ginger should warm the mouth, not sting.",
          "cue": "The first taste is sweet and nutty. A slow, gentle warmth comes at the end."
        }
      ],
      "offering": "It is offered as naivedya during the Janmashtami puja, with other Krishna foods. Then it is given out in small spoonfuls.",
      "ritual": [
        "Make the sunthwada a day ahead and keep it covered in its jar.",
        "On Janmashtami, spoon about 2-3 tablespoons into a small clean bowl. Place it before Krishna with the other naivedya.",
        "After the offering, give each person a small spoonful in the palm. Keep the portions small because of the dry ginger."
      ],
      "serving": "Serve one teaspoon to one tablespoon per person on a leaf, in a small cup or straight into the palm. Nothing needs to be served with it.",
      "storage": "It keeps for 2 weeks in an airtight jar at room temperature, away from damp and sun. Do not keep it in the fridge. Water drops form there and make it lumpy.",
      "troubleshooting": [
        {
          "problem": "The powder is lumpy and oily.",
          "fix": "The nuts were ground too long or the dates were added too early. Grind in short bursts and add the dates last. Mix in 1 tbsp more crushed coconut to soak up the oil."
        },
        {
          "problem": "It is too hot with ginger.",
          "fix": "Add crushed coconut and powdered sugar to make it milder. Next time use 1 tbsp ginger."
        },
        {
          "problem": "It has little taste.",
          "fix": "The spices were not roasted enough or the ginger is old. Dry-roast the fennel a little longer and buy fresh ginger powder."
        },
        {
          "problem": "It has gone soft after a few days.",
          "fix": "Damp got in. Roast the powder again on a dry pan for a minute on low heat. Cool it fully and store it in a drier jar."
        }
      ],
      "variations": [
        "You can use sugar only (no mishri). Use 3 tbsp powdered sugar in total.",
        "Add 1 tbsp dried watermelon seeds or pistachios, as published in other home versions.",
        "Use extra almonds in place of cashews if you like.",
        "It has no onion, garlic, grain or ghee. So it suits fasting households whose rules allow dry ginger, dates and nuts."
      ],
      "tips": [
        "Cool every roasted item completely before grinding. Warm seeds turn the powder into a paste.",
        "Keep the coconut coarse, not powdered, so that the mix has some bite.",
        "Grind in short bursts. The grinder jar heats up and turns the nuts oily.",
        "Serve small portions, because dry ginger is strong."
      ],
      "differs": "This kind is ground dry and has no ghee. It is made from roasted seeds, dates and two sugars, not from ginger roasted in ghee with jaggery."
    }
  ],
  "labra": [
    {
      "id": "bangladesh",
      "region": "Bangladesh (East Bengal tradition)",
      "culture": "Bangladeshi Hindu households and puja mandaps - Durga Puja bhog",
      "title": "Bhoger Labra (Bangladesh style)",
      "intro": "A ghee-cooked labra of gourds, papaya, pumpkin and roots, spiced with ginger and cumin-coriander paste, then finished with a separate panch phoron and red chilli tempering (phoron). It uses more gourds and papaya than the usual Kolkata pandal labra, and some cooks add coconut.",
      "story": "Bangladeshi newspapers describe labra as a mixed vegetable dish made for puja, cooked without onion or garlic because it is a puja dish. UNB says it is offered to the goddesses as prasad; The Daily Star lists it on a puja menu with khichuri and says it is also eaten through the year, mostly at breakfast with rooti, paratha or luchi.\n\nThe two printed recipes draw on a wide range of vegetables: pumpkin, aubergine, green papaya, pointed gourd, ridge gourd, radish, cauliflower and carrot in one, and potato, sweet potato, taro, pumpkin, radish, carrot, raw banana, ridge gourd, cauliflower, cabbage, spinach and broad beans in the other. Fat is ghee in one and about 1/4 cup mustard oil with a spoon of ghee near the end in the other. Both use a cumin-based spice paste, panch phoron, bay leaf and dry red chilli, and neither uses onion or garlic.\n\nThe version below follows the first, ghee-led recipe, with coconut and mustard-oil frying from the second noted in the variations. The printed recipes give few quantities, so the amounts here are reasoned out for a family-size pot and untested.",
      "serves": "8 servings",
      "prep": "35 min",
      "cook": "40 min",
      "equipment": [
        "Wide heavy kadai or pot with a lid - the vegetables must cook in their own steam",
        "Small tadka pan - for the final panch phoron tempering",
        "Sharp knife and board - cut every vegetable into similar 3 cm pieces",
        "Mortar or grinder - for the ginger, cumin, coriander and optional coconut paste"
      ],
      "ingredients": [
        {
          "group": "Vegetables (about 1.5 kg after peeling)",
          "items": [
            "250 g pumpkin, peeled, in 3 cm cubes - sweet, breaks down to thicken the gravy",
            "200 g brinjal (1 medium), in 3 cm cubes - soak in salt water so it keeps its colour",
            "150 g green papaya, peeled, in 3 cm cubes - mild and absorbent",
            "150 g pointed gourd (potol, 4 small), peeled in strips and halved - holds its shape",
            "150 g ridge gourd (1), peeled and cut in 3 cm pieces - releases water, so cook it last",
            "100 g radish, in thick half-moons",
            "100 g carrot (1 medium), in thick rounds",
            "150 g sweet potato, in 3 cm cubes",
            "200 g cauliflower (about 10 florets) - medium florets, not tiny",
            "100 g broad beans, strings removed, in 3 cm pieces"
          ]
        },
        {
          "group": "Paste and spices",
          "items": [
            "1 tbsp ginger paste - the only pungent aromatic, in place of onion and garlic",
            "1 tsp ground cumin (or cumin paste)",
            "1 tsp ground coriander (or coriander paste)",
            "1/2 tsp turmeric",
            "1/2 tsp red chilli powder - optional, for mild heat",
            "1/3 cup (30 g) grated fresh coconut - optional; grind with 2 tbsp water to a smooth paste",
            "2 bay leaves (tejpata)",
            "2 whole dry red chillies",
            "1 1/2 tsp salt",
            "1 tsp sugar"
          ]
        },
        {
          "group": "Fat and phoron",
          "items": [
            "3 tbsp ghee, divided - 2 tbsp for cooking, 1 tbsp for the phoron",
            "1 tsp panch phoron - equal parts fenugreek, nigella, cumin, fennel and black mustard seeds",
            "1 dry red chilli for the phoron",
            "1 tsp ghee, raw, to finish"
          ]
        }
      ],
      "mise": [
        "Cut all vegetables to a similar size and keep them in three bowls: hard (pumpkin, sweet potato, carrot, radish, papaya), medium (pointed gourd, cauliflower, beans), soft (brinjal, ridge gourd).",
        "Soak the brinjal in lightly salted water for 10 minutes, then drain and pat dry.",
        "Mix the ginger paste, cumin, coriander, turmeric and chilli powder with 2 tbsp water into a paste; grind the coconut separately if using.",
        "Keep the panch phoron and the extra red chilli in a small bowl next to the stove.",
        "Kitchen rule for bhog: no onion or garlic and no tasting from the cooking spoon."
      ],
      "method": [
        {
          "title": "Temper the pot",
          "text": "Heat 2 tbsp ghee in the kadai on medium. Add the bay leaves and 2 dry red chillies and let them sizzle for 20 seconds until fragrant.",
          "why": "Warming whole aromatics in ghee flavours the fat that every vegetable will absorb.",
          "cue": "The bay leaves darken slightly and the chillies change colour."
        },
        {
          "title": "Start the hard vegetables",
          "text": "Add pumpkin, sweet potato, carrot, radish and papaya. Stir for 4-5 minutes on medium heat so the edges pick up a little ghee but do not brown.",
          "why": "Dense vegetables need the longest; coating them in ghee first keeps their shape later.",
          "cue": "The cubes look glossy and the raw smell has gone."
        },
        {
          "title": "Add the paste",
          "text": "Stir in the spice paste and cook for 2 minutes, stirring so it does not catch. Sprinkle a few drops of water if it sticks. Add the salt and sugar.",
          "why": "Cooking the ginger and ground spices removes their raw edge.",
          "cue": "The paste smells fragrant, not raw, and clings to the vegetables."
        },
        {
          "title": "Add the medium and soft vegetables",
          "text": "Add pointed gourd, cauliflower, broad beans, brinjal and ridge gourd. Add 1/2 cup warm water, mix gently, cover tightly and cook on low heat for 15-20 minutes, stirring gently once or twice.",
          "why": "The soft vegetables release a lot of water; covering lets everything steam in its own juices.",
          "cue": "The hard vegetables yield to a fork and the gravy has turned thick and golden."
        },
        {
          "title": "Add the coconut and reduce",
          "text": "If using coconut, stir in the paste now. Uncover and cook 5-8 minutes on medium heat, stirring carefully, until the gravy clings to the vegetables rather than pooling.",
          "why": "Coconut sweetens and thickens; the open pot evaporates excess water.",
          "cue": "A spoon pulled through the pan leaves a clear line for a moment."
        },
        {
          "title": "Make the phoron",
          "text": "In the small pan, heat 1 tbsp ghee on medium. Add the panch phoron and the remaining red chilli. When the seeds crackle and smell nutty, about 20-30 seconds, pour the phoron straight over the labra.",
          "why": "The fresh tempering gives the aroma, which long cooking would otherwise lose.",
          "cue": "The seeds crackle in the ghee and the chilli darkens just before it burns."
        },
        {
          "title": "Finish",
          "text": "Cover and let the pot rest 2 minutes, then fold gently once. Check salt and sugar, and top with 1 tsp raw ghee.",
          "why": "Resting lets the phoron flavour spread; folding gently keeps the vegetables whole.",
          "cue": "Steam smells of ghee and toasted seeds; the vegetables remain in distinct pieces."
        }
      ],
      "offering": "Described in Bangladeshi newspapers as a puja dish offered to the goddesses as prasad; served on the bhog menu alongside khichuri.",
      "ritual": [
        "Cook labra the morning of the bhog in a kitchen kept free of onion and garlic.",
        "Place a portion on a clean plate beside the khichuri and other bhog items.",
        "Offer it before the Goddess with the other items, then serve as prasad.",
        "Leftovers are eaten with rooti or luchi at the next meal."
      ],
      "serving": "Serve hot beside bhoger khichuri, or with luchi, paratha or rooti. A portion is about 3/4 cup.",
      "storage": "Keeps 2 days in the refrigerator in a covered container. Reheat gently with a splash of water; the vegetables soften further.",
      "troubleshooting": [
        {
          "problem": "The labra is watery.",
          "fix": "Too much water was added or the pot was not reduced uncovered. Cook uncovered for 5-8 minutes on medium heat, or mash a few pumpkin pieces into the gravy."
        },
        {
          "problem": "The vegetables are mushy.",
          "fix": "All were added together and overcooked. Add soft vegetables later and keep the heat low next time."
        },
        {
          "problem": "The phoron tastes bitter.",
          "fix": "Panch phoron burned. Cook it only 20-30 seconds on medium heat; remove the pan from the flame as soon as the seeds crackle."
        },
        {
          "problem": "The labra tastes flat.",
          "fix": "The salt or sugar is low or the spice paste was not cooked out. Add 1/4 tsp salt and 1/2 tsp sugar and simmer 2 minutes."
        }
      ],
      "variations": [
        "Fry the first stage in mustard oil (about 1/4 cup), as the second printed Bangladeshi recipe does, and finish with ghee.",
        "Add taro (kochu) and a handful of spinach for a greener, thicker labra.",
        "Skip coconut for a lighter version; add it for a richer gravy.",
        "Ghee-cooked, it is vegetarian but not vegan; root vegetables mean it is not Jain."
      ],
      "tips": [
        "Cut vegetables large and of similar size.",
        "Add vegetables in stages, hardest first.",
        "Never skip the separate phoron - that is where the fragrance comes from.",
        "Use only a little water; the vegetables supply the rest."
      ],
      "differs": "Bangladeshi version: ghee, more gourds and papaya, cumin-coriander paste, optional coconut and a separate panch phoron tempering, against the potato-and-cauliflower pandal labra of West Bengal."
    }
  ],
  "dalma": [
    {
      "id": "odisha-habisa-kartika",
      "region": "Odisha (Puri and across the state)",
      "culture": "Kartika Habisa vow - habisyalis and Odia Hindu households in the holy month of Kartika",
      "title": "Habisa Dalma",
      "intro": "A pale, gentle moong dalma made without turmeric, potato, onion, garlic or mustard oil, cooked with raw banana, yam, saru and pumpkin, and finished with ghee, roasted cumin and fresh coconut. The sour note, where it is available, comes from elephant apple (oou).",
      "story": "Kartika is described as the most auspicious month for Odia Hindus. Many keep the Habisa vow, eating a single pure vegetarian meal a day, and many women, the habisyalis, travel to Puri to stay near Lord Jagannath for the month. Habisa dalma is described as the centrepiece of the Kartika meal and the trademark dish of the month.\n\nThe rules are stricter than for everyday dalma. Published accounts state that onion, garlic, mustard oil, turmeric and potato are left out; the recipes here use ghee and unroasted moong dal. The meal is built around ghee rice, a thin or semi-thick habisa dalma, boiled elephant apple with chilli (oou khata), a crushed lime-chilli relish and agasti saga bhaja.\n\nBecause the dish is meant to be plain, it relies on the vegetables for sweetness and body and on ghee and cumin for aroma. A few households temper at the start, others pour the ghee tempering over at the end; both are documented.",
      "serves": "4-5 servings",
      "prep": "20 min",
      "cook": "50 min",
      "equipment": [
        "Heavy-bottomed pot or earthen handi with lid - traditionally boiled, not pressure-cooked",
        "Small ladle or tadka pan - for the ghee tempering",
        "Dry pan and mortar - for roasting and crushing the cumin",
        "Wooden spoon - for gentle mashing"
      ],
      "ingredients": [
        {
          "group": "Dal and vegetables",
          "items": [
            "3/4 cup (150 g) yellow moong dal, unroasted, washed 2-3 times and soaked 30 minutes - the soaked dal cooks soft with the vegetables",
            "1 medium raw banana (about 150 g), peeled, in 3 cm cubes - keep in water so it does not darken",
            "2 saru (taro, about 100 g), peeled, in 3 cm cubes",
            "100 g elephant-foot yam (olua), peeled, in 3 cm cubes - rinse well",
            "100 g pumpkin, peeled, in 3 cm cubes",
            "2 small pieces elephant apple (oou), fresh or dried - optional; gives the traditional tang",
            "1 tsp grated ginger",
            "1 tsp salt, or to taste",
            "4 cups (950 ml) water"
          ]
        },
        {
          "group": "Tempering and finish",
          "items": [
            "2 tbsp ghee, for tempering - natural cow ghee",
            "2 dry red chillies, broken",
            "2 bay leaves",
            "1 tsp cumin seeds",
            "A pinch of hing (asafoetida)",
            "1/3 cup (30 g) fresh grated coconut - added at the end",
            "1 tsp roasted cumin powder - dry-roast cumin seeds until fragrant, then crush",
            "1 tbsp ghee, raw, to finish",
            "1 tbsp chopped coriander leaves, to garnish"
          ]
        }
      ],
      "mise": [
        "Soak the moong dal for 30 minutes; drain.",
        "Peel and cube all vegetables; hold the banana and yam in cold water.",
        "Roast 1 tsp cumin seeds in a dry pan for 30 seconds, then crush.",
        "Keep the Habisa rules in mind: no turmeric, no potato, no onion or garlic, no mustard oil."
      ],
      "method": [
        {
          "title": "Temper the pot",
          "text": "Heat 2 tbsp ghee in the heavy pot on medium-low. Add the broken red chillies, bay leaves and cumin and let them sizzle for about 20 seconds, until the cumin darkens and smells nutty. Add the hing and ginger for 10 seconds.",
          "why": "Fixing the aromatics in ghee first means they flavour the whole pot, as in the Odia household method.",
          "cue": "Cumin turns a shade darker and the pot smells sweetly of ghee; nothing is burnt."
        },
        {
          "title": "Add the dal",
          "text": "Add the drained moong dal and stir for 1 minute so the grains are coated in ghee.",
          "why": "Coating keeps the grains separate and gives a fuller flavour.",
          "cue": "The dal looks glossy and smells lightly toasted."
        },
        {
          "title": "Add water and begin boiling",
          "text": "Pour in 4 cups water, add the salt and bring to a boil on high. Skim any froth, then lower to medium-low and cook uncovered for 10 minutes.",
          "why": "Dal needs a head start before the vegetables, which are denser than they look.",
          "cue": "The dal is half-soft and beginning to swell."
        },
        {
          "title": "Add the vegetables",
          "text": "Add yam, saru, raw banana, pumpkin and the elephant apple if using. Cover and cook on low for 30-35 minutes, stirring gently every 8 minutes, until the yam is fully tender.",
          "why": "Yam and saru are slowest; keeping the heat low lets the vegetables soften without breaking.",
          "cue": "A fork slides into the yam and the pumpkin starts to dissolve into the dal."
        },
        {
          "title": "Mash lightly",
          "text": "Press a few cubes of pumpkin and banana against the side of the pot with the back of the spoon. Add up to 1/2 cup hot water if the dal is too thick.",
          "why": "A little mashed vegetable gives body without any flour or thickener.",
          "cue": "The dal is thick but pourable, like a loose porridge."
        },
        {
          "title": "Finish with coconut and cumin",
          "text": "Turn off the heat. Stir in the grated coconut and the roasted cumin powder. Let it sit uncovered for 3 minutes.",
          "why": "Adding aromatic items off the heat keeps them fresh.",
          "cue": "The surface smells of cumin and coconut."
        },
        {
          "title": "Add ghee and serve",
          "text": "Stir in 1 tbsp raw ghee, check the salt and scatter coriander on top. Serve hot.",
          "why": "Raw ghee is added last for fragrance and a silky texture.",
          "cue": "The dalma shines with ghee and the vegetable pieces are soft but whole."
        }
      ],
      "offering": "Eaten as the main dish of the single Habisa meal during Kartika; households observing the vow worship Lord Jagannath during the month.",
      "ritual": [
        "Cook habisa in a clean kitchen with no onion, garlic, turmeric, potato or mustard oil.",
        "Serve it with ghee rice, oou khata, lime-chilli relish and agasti saga bhaja as the single meal of the day, as described in published accounts.",
        "Observers eat only this one meal each day through the month."
      ],
      "serving": "Serve hot over steamed rice topped with ghee, with boiled elephant apple and chilli on the side. A portion is about 1 cup.",
      "storage": "Best the day it is made. Refrigerate up to 2 days; thin with hot water when reheating and add a spoon of fresh ghee.",
      "troubleshooting": [
        {
          "problem": "The dal stays hard while the vegetables turn mushy.",
          "fix": "The dal was not soaked or the vegetables were added too soon. Soak at least 30 minutes and give the dal a 10-minute start."
        },
        {
          "problem": "The dalma is bland.",
          "fix": "Habisa is meant to be mild, but check the salt and make sure the cumin was roasted. Add a pinch of sugar and an extra spoon of ghee."
        },
        {
          "problem": "Yam makes the mouth itch.",
          "fix": "Rinse yam well after peeling and cook it fully; a spoon of lime juice or elephant apple helps."
        },
        {
          "problem": "The dal catches on the bottom.",
          "fix": "The heat was too high. Cook on low, stir gently from the base, and add hot water."
        }
      ],
      "variations": [
        "Some households pour a ghee-cumin-chilli tempering over the finished dal instead of tempering at the start.",
        "Add a pinch of black pepper with the roasted cumin, as in the Kalinga TV version.",
        "Without elephant apple, a few drops of lime juice give a faint tang.",
        "Not vegan (ghee); yam and saru are roots, so it is not Jain."
      ],
      "tips": [
        "Use unroasted moong dal.",
        "Boil rather than pressure-cook - the texture is different and the vegetables hold up.",
        "Leave out turmeric, potato and mustard oil to stay true to Habisa.",
        "Add coconut and cumin powder after turning off the heat."
      ],
      "differs": "Kartika version: moong dal, no turmeric or potato, a ghee-cumin finish and elephant apple, against the toor-dal temple and household dalma with a seasoned chhunka."
    }
  ],
  "gopalkala": [
    {
      "id": "karnataka-mosaru-avalakki",
      "region": "Karnataka (also Andhra and Telangana as Atukula Daddojanam)",
      "culture": "Kannada households - Gokulashtami naivedya",
      "title": "Mosaru Avalakki",
      "intro": "Thick poha softened in water, folded into whisked curd with fresh coconut, and finished with a hot ghee tempering of mustard, urad dal, chana dal, cashews, curry leaves and chilli. It is creamy and savoury-sweet rather than cold and chunky like the Maharashtrian version, and is eaten the moment it is made.",
      "story": "Mosaru avalakki, literally curd and flattened rice, is a Kannada dish linked to Gokulashtami. One home-cook account says it is the dish her mother made on Gokulashtami and calls it useful food for festival fasting days. Its Andhra and Telangana counterpart is atukula daddojanam, and one source names Gopalkala as Maharashtra's version of the same kind of offering.\n\nCompared with Gopalkala, there is no cucumber or peanut as standard, and the curd dish is finished with a ghee tempering of mustard, dal, cashew and curry leaves. Some families add a little milk to loosen the curd, and a few add ginger, green chilli and pomegranate.\n\nBecause poha absorbs curd quickly, the dish is made just before it is eaten, within minutes.",
      "serves": "3-4 servings (about 3 cups)",
      "prep": "20 min",
      "cook": "5 min",
      "equipment": [
        "Colander - to drain the soaked poha",
        "Wide mixing bowl - steel or glass; avoid aluminium with curd",
        "Small tadka pan or ladle - for the ghee tempering",
        "Whisk - to make the curd smooth"
      ],
      "ingredients": [
        {
          "group": "Base",
          "items": [
            "1 cup (80 g) thick poha (avalakki) - thick flakes only; thin flakes dissolve in curd",
            "1 cup (250 g) fresh curd (mosaru), mildly sour - sour curd overwhelms the dish",
            "2-4 tbsp milk, to loosen if needed",
            "1/3 cup (30 g) fresh grated coconut",
            "1 1/2 tsp sugar - balances the sourness",
            "3/4 tsp salt, or to taste"
          ]
        },
        {
          "group": "Tempering (oggarane)",
          "items": [
            "2 tsp ghee",
            "1/2 tsp mustard seeds",
            "1 tsp urad dal",
            "1 tsp chana dal",
            "8 cashews, broken",
            "1 dry red chilli, broken, or 1 green chilli, chopped",
            "1/2 tsp grated ginger",
            "A pinch of hing (asafoetida)",
            "8-10 curry leaves",
            "1 tbsp chopped coriander leaves, to garnish",
            "2 tbsp pomegranate pearls - optional"
          ]
        }
      ],
      "mise": [
        "Whisk the curd with sugar and salt until smooth; keep it cool.",
        "Measure all the tempering ingredients into one small bowl.",
        "Have the grated coconut and chopped coriander ready.",
        "Wash the poha only when you are ready to mix."
      ],
      "method": [
        {
          "title": "Soften the poha",
          "text": "Rinse the poha in a colander under running water for 20-30 seconds, just until the flakes feel soft. Drain for 5-10 minutes, shaking occasionally. If they are still firm, sprinkle with 2 tablespoons of water and leave 5 minutes.",
          "why": "Thick poha needs moisture to soften without becoming mush; draining stops it turning soggy.",
          "cue": "The flakes bend without breaking and no puddle remains in the colander."
        },
        {
          "title": "Mix the curd and poha",
          "text": "Place the drained poha in a wide bowl. Add the whisked curd, grated coconut and 2 tablespoons of milk and fold gently with a spoon for 1 minute.",
          "why": "Gentle folding keeps the flakes whole; the milk makes the curd flow.",
          "cue": "The mixture is creamy, with a spoon-drop consistency and no dry flakes."
        },
        {
          "title": "Heat the ghee",
          "text": "Heat the ghee in the small pan on medium. Add mustard seeds and wait until they pop, about 20 seconds.",
          "why": "Mustard must pop to release its flavour; unpopped seeds are bitter.",
          "cue": "The seeds crackle and jump."
        },
        {
          "title": "Fry the dals and cashews",
          "text": "Add urad dal, chana dal and cashews. Stir for 40-60 seconds until golden. Add the chilli, ginger, hing and curry leaves and stir 10 seconds.",
          "why": "The dals add crunch and a nutty note; they burn in seconds.",
          "cue": "The dals and cashews are light gold; curry leaves are crisp."
        },
        {
          "title": "Cool the tempering briefly",
          "text": "Rest the pan for 1-2 minutes off the heat.",
          "why": "Very hot tempering can split the curd.",
          "cue": "The sizzling has stopped but the ghee is still warm."
        },
        {
          "title": "Combine",
          "text": "Pour the tempering over the poha and curd and fold gently. Add the coriander and, if you like, pomegranate. Taste and adjust salt and sugar.",
          "why": "Folding keeps the poha intact.",
          "cue": "The tempering is evenly through the white mixture and smells of ghee and curry leaf."
        },
        {
          "title": "Serve at once",
          "text": "Serve within 10 minutes. If the mixture has thickened, loosen with a spoon of milk or curd.",
          "why": "Poha continues to absorb liquid and goes pasty on standing.",
          "cue": "Still creamy and slightly loose."
        }
      ],
      "offering": "Made for Gokulashtami; offered to Krishna in households that do so, then eaten as prasad.",
      "ritual": [
        "Prepare the dish just before the puja.",
        "Place a small portion in a clean bowl or on a leaf before Krishna.",
        "Afterwards serve everyone a spoonful as prasad and eat the rest within a few minutes."
      ],
      "serving": "Serve at room temperature in small bowls with a pinch of coriander. It is also a light meal on its own.",
      "storage": "Best eaten within 15 minutes. Do not store; the poha turns mushy and the curd sours.",
      "troubleshooting": [
        {
          "problem": "The poha is mushy.",
          "fix": "Poha was too thin or soaked too long. Use thick poha and rinse only briefly."
        },
        {
          "problem": "The mixture is dry.",
          "fix": "Poha has absorbed the curd. Stir in 2-3 tbsp curd or milk."
        },
        {
          "problem": "The curd split.",
          "fix": "Tempering was too hot. Let it cool 1-2 minutes before pouring."
        },
        {
          "problem": "It tastes sour.",
          "fix": "The curd was too tangy. Add 1/2 tsp sugar and a spoon of milk."
        }
      ],
      "variations": [
        "Add milk to the curd and ginger, green chilli and pomegranate, as some families do.",
        "Andhra style (atukula daddojanam) is the regional counterpart; its details differ and are not covered here.",
        "Add a handful of grapes or raisins for sweetness.",
        "Contains ginger, so not Jain; vegetarian, no onion or garlic."
      ],
      "tips": [
        "Use thick poha.",
        "Mix at the last minute.",
        "Let the tempering cool a little before pouring.",
        "Keep it loose; poha thickens as it stands."
      ],
      "differs": "Karnataka: tempered with ghee, mustard and dals, with coconut and no cucumber or pomegranate as standard; Maharashtra's Gopalkala is a raw, chilled mix of vegetables and fruit."
    }
  ],
  "tahiri-akha": [
    {
      "id": "kashmiri-pandit-tahar",
      "region": "Kashmir (Kashmiri Pandit households and diaspora)",
      "culture": "Kashmiri Pandit households - Monjhar (first day of Pausha), birthdays and auspicious days",
      "title": "Tahar (Taeher)",
      "intro": "Plain yellow rice: long-grain rice cooked with a little turmeric, drained and steamed, then mixed with mustard oil and coarse salt just before serving. It is not sweet and has no vegetables or spices, and it is served beside dum aloo and other Kashmiri dishes.",
      "story": "Kashmiri Pandit accounts describe Tahar as yellow rice cooked on auspicious days: tithi birthdays and the festival of Monjhar, held on the first day after the lunar month of Margashirsha ends, as Pausha begins. The rice is cooked specially for the household deity (Griha Devta / Ghar Devta) and then shared with family and neighbours; the day is believed to bring luck and success to the family.\n\nOn birthdays, Rana Safvi writes, Tahar is offered first to God and to animals, and is the main prasad of the day. It is usually served with dum aloo, chaman kaliya (paneer in a turmeric curd gravy) or nadru yakhni, and mustard oil and coarse salt are mixed in before serving.\n\nThe Kashmiri Overseas Association page spells the festival rice as taeher, and describes it as yellow cooked rice mixed with mustard.",
      "serves": "4 servings (about 4 cups cooked rice)",
      "prep": "25 min (including soaking)",
      "cook": "20 min",
      "equipment": [
        "Heavy pot with a tight lid - for the steam (dum) stage",
        "Colander - for draining the part-cooked rice",
        "Small pan - to smoke the mustard oil",
        "Flat tawa or griddle - to place under the pot for gentle dum heat"
      ],
      "ingredients": [
        {
          "group": "Rice",
          "items": [
            "1 1/2 cups (300 g) long-grain basmati rice - washed until the water runs clear",
            "6 cups (1.4 litres) water, for boiling",
            "1/2 tsp turmeric powder - enough for a clear yellow; more turns the rice bitter"
          ]
        },
        {
          "group": "Finish",
          "items": [
            "2 tbsp mustard oil - heated until it smokes to remove its raw smell; use ghee if mustard oil is not accepted",
            "1 tsp coarse salt (or to taste) - mixed in after cooking, as in the Kashmiri practice"
          ]
        }
      ],
      "mise": [
        "Wash the rice 3-4 times and soak for 20 minutes; drain.",
        "Bring the 6 cups of water to a boil with the turmeric.",
        "Put the mustard oil in a small pan and keep it near the stove; open a window, as it smokes.",
        "Place a tawa on the burner for the dum stage."
      ],
      "method": [
        {
          "title": "Boil the water with turmeric",
          "text": "Bring 6 cups water to a rolling boil in the heavy pot. Stir in the turmeric.",
          "why": "Colouring the water first makes the grains evenly yellow.",
          "cue": "The water is bright yellow and boiling hard."
        },
        {
          "title": "Cook the rice to 70 percent",
          "text": "Add the soaked, drained rice and boil on medium-high for 5-7 minutes, stirring once after 1 minute. Press a grain: it should be soft outside with a hard white thread in the centre.",
          "why": "Draining at 70 percent keeps each grain separate and lets the steam finish it.",
          "cue": "A grain breaks easily between fingers but still has a firm core."
        },
        {
          "title": "Drain",
          "text": "Drain the rice in the colander for 30 seconds and return it to the pot, spreading it evenly.",
          "why": "Excess water makes the rice sticky.",
          "cue": "No water pools at the bottom of the pot."
        },
        {
          "title": "Steam (dum)",
          "text": "Cover tightly (wrap the lid in a cloth if it is loose). Put the pot on the tawa on the lowest heat for 5 minutes, then switch off and rest 5 minutes covered.",
          "why": "The trapped steam finishes the cooking and makes the grains fluffy.",
          "cue": "The grains are tender, dry and separate, with a soft fragrance."
        },
        {
          "title": "Smoke the mustard oil",
          "text": "Heat the mustard oil in the small pan until it just smokes and turns pale, about 1-2 minutes. Take it off the heat and let it cool for 5 minutes.",
          "why": "Smoking removes the raw pungency of mustard oil; it must cool or it will scorch the rice.",
          "cue": "The oil smokes lightly and smells nutty, not sharp."
        },
        {
          "title": "Mix and finish",
          "text": "Fluff the rice with a fork. Drizzle the cooled oil over it, add the coarse salt and toss gently. Taste for salt.",
          "why": "Mixing oil and salt after cooking is the traditional finish; fluffing with a fork protects the grains.",
          "cue": "The grains are glossy, evenly yellow and unbroken."
        }
      ],
      "offering": "Cooked as a household offering to the Griha Devta on Monjhar and on birthdays, offered to God first and shared with family and neighbours.",
      "ritual": [
        "Cook Tahar early on the day (the first day of Pausha for Monjhar).",
        "Place a portion before the household deity; on birthdays set a little aside for birds and animals.",
        "Serve the rest to the family and share a portion with neighbours."
      ],
      "serving": "Serve warm with dum aloo, chaman kaliya or nadru yakhni and a spoon of curd. A portion is about 1 cup.",
      "storage": "Best the same day. Refrigerate up to 1 day and steam to reheat.",
      "troubleshooting": [
        {
          "problem": "The rice is mushy.",
          "fix": "It was over-boiled. Drain at 70 percent and keep the dum short."
        },
        {
          "problem": "The colour is pale or patchy.",
          "fix": "Turmeric was added late or not stirred. Add it to the boiling water and stir."
        },
        {
          "problem": "It tastes raw or sharp.",
          "fix": "The mustard oil was not smoked. Heat until it smokes lightly and cool before mixing."
        },
        {
          "problem": "The rice tastes bitter.",
          "fix": "Too much turmeric. Use 1/2 tsp for 1 1/2 cups rice."
        }
      ],
      "variations": [
        "Ghee in place of mustard oil for a milder finish.",
        "Bongong's 1-cup recipe uses 1/4 tsp turmeric per cup of rice; scale accordingly.",
        "Free of onion and garlic; vegan with mustard oil; not suitable for strict fasting because it uses rice."
      ],
      "tips": [
        "Wash and soak the rice for separate grains.",
        "Drain at 70 percent.",
        "Cool the smoked oil before mixing.",
        "Add salt at the end, as the Kashmiri practice does."
      ],
      "differs": "Kashmir: plain turmeric rice with mustard oil and no sweetener or vegetables, versus the Sindhi sweet and vegetable tahiri."
    }
  ]
}

// Keyed 'dish/variant'.
export const EXTRA_DIET: Record<string, DietTag[]> = {
  "pana/odisha-adhara-pana": [
    "no-onion-garlic"
  ],
  "khaja/bihar-silao": [
    "jain",
    "no-onion-garlic"
  ],
  "khaja/andhra-madatha-kaja": [
    "jain",
    "no-onion-garlic"
  ],
  "laddu/gujarat-churma": [
    "jain",
    "no-onion-garlic"
  ],
  "narkel-naru-sandesh/assam-narikol-laru": [
    "jain",
    "vegan",
    "vrat",
    "no-onion-garlic"
  ],
  "diwali-faral/goa-godshe-fov": [
    "jain",
    "vegan",
    "no-onion-garlic"
  ],
  "diwali-faral/goa-tikshe-fov": [
    "jain",
    "vegan",
    "no-onion-garlic"
  ],
  "sunthavda/dry-powder-janmashtami": [
    "vegan",
    "vrat",
    "no-onion-garlic"
  ],
  "labra/bangladesh": [
    "no-onion-garlic"
  ],
  "dalma/odisha-habisa-kartika": [
    "no-onion-garlic"
  ],
  "gopalkala/karnataka-mosaru-avalakki": [
    "no-onion-garlic"
  ],
  "tahiri-akha/kashmiri-pandit-tahar": [
    "vegan",
    "no-onion-garlic"
  ]
}
