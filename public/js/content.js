// Page text. Edit here.
export const pathOf = id => id === 'home' ? '/' : id.startsWith('worlds-') ? '/worlds/' + id.slice(7) : '/' + id
export const idOf = path => path.replace(/^\/+|\/+$/g, '').replace(/^worlds\//, 'worlds-') || 'home'
// What the browser tab and search results call each page. The heading on the page itself is its h1.
const TITLES = {worlds: 'Eighteen virtual reality worlds', experiences: 'Things to do in a VR city', portals: 'Portals between VR worlds', avatars: 'Choose your VR avatar', together: 'Meet your friends in VR', games: 'VR games and riddles', events: 'Shows and events in VR', stores: 'Virtual stores you walk into', shop: 'Clothing shop', spaces: 'Rent a virtual store space', cars: 'Virtual cars to start and drive', clothing: 'Virtual clothing try-on', items: 'Virtual items for avatars, cars and rooms', 'at-home': 'Shop for your home in VR', paying: 'Paying and delivery', sellers: 'Sell your products in VR', creators: 'Build your own VR world', 'connect-ai': 'Connect your AI assistant by MCP', 'get-started': 'How to play on Meta Quest', cloud: 'Streaming VR without a gaming PC', headset: 'Hands, eyes and comfort in VR', download: 'Download the tester version', progress: 'What is built and what comes next', showcase: 'Pictures of the worlds', company: 'Visser Studio Inc., Montreal', faq: 'Questions and answers', safety: 'Safety, blocking and reporting', map: 'City map and space prices'}
export const titleOf = id => id === 'home' ? 'Faberland: a virtual reality city for Meta Quest' : `${id === 'account' ? 'My account' : TITLES[id] || PAGES[id].h1.replace(/\.$/, '') + (/^worlds-/.test(id) ? ', a VR world' : '')} | Faberland`
// How long a space can be rented: months paid for, days given, percent off. The server charges from this same table.
export const TERMS = { month: [1, 30, 0], quarter: [3, 90, 10], year: [12, 365, 20] }
export const totalCents = (price, term) => Math.round(price * TERMS[term][0] * (100 - TERMS[term][2]))
// Real footage of the finished worlds. Put the files in public/media and add one line for each world, for example
//   desert: { video: 'media/desert.mp4', still: 'media/desert.webp' },
// That world's page then gets a "See the real place" button: the camera flies into the egg and the real place opens up. Only a still works too.
// "video" is an MP4 (H.264, 16:9, no sound needed), "still" a WebP or JPG of the same moment.
export const FOOTAGE = {}
// Pictures of an egg that has been designed: name of the file in img/<world>/ (name.webp and a small name-s.webp) and what it shows.
export const PICS = {"library":[["day","By day"],["night","By night"],["book","The open book"],["hall","The reading hall"],["hall-night","The hall at night"],["arrival","Where you arrive"],["oak","Story time under the oak"],["above","From above"],["cut","Cut in half"]],
"hub-plaza":[["day","By day"],["night","By night"],["a01","The Seventeen"],["a02","The Sunflower"],["a05","The Shouting Bowl"],["a10","Notice Stalk"],["a03","The Question Mark"],["a04","The Handshake"],["a06","The Nine Doors"],["a07","The Unwrapping"],["a08","Valet Under the Seeds"],["n01","The Seventeen, at night"],["n01","The Seventeen, at night"],["above","The egg from above"],["cut","The egg cut in half"]],
"private-room":[["day","By day"],["night","By night"],["a01","The Door"],["a02","The Cube Within"],["a04","The Wall of You"],["a03","The Terrace"],["a05","The Lift"],["a06","The Hatch"],["a07","The Fitting Mirror"],["n02","The Cube Within, at night"],["n04","The Wall of You, at night"],["above","The egg from above"],["cut","The egg cut in half"]],
"desert":[["day","By day"],["night","By night"],["a01","The Slipstream"],["a03","First Leaf"],["a05","Third Leaf"],["a07","The Sundial"],["a02","The Knot"],["a04","Second Leaf"],["a06","Nine Rings Range"],["a08","The Mirage"],["a09","Last Billboard"],["n01","The Slipstream, at night"],["n02","The Knot, at night"],["above","The egg from above"],["cut","The egg cut in half"]],
"city-of-brass":[["day","By day"],["night","By night"],["a01","The Square"],["a02","The Clock Gate"],["a06","The Vault"],["a07","Liar's Row"],["a03","Fountain of Brass Fish"],["a04","Lantern Bazaar"],["a05","The Golden Arch"],["a08","Museum of Failed Keys"],["a09","Clockmaker's Shop"],["n02","The Clock Gate, at night"],["n04","Lantern Bazaar, at night"],["above","The egg from above"],["cut","The egg cut in half"]],
"dealership":[["day","By day"],["night","By night"],["a14","The Leap"],["a01","The Endless Garage"],["a04","Floating Cars"],["a05","The One-Sided Road"],["a02","The Landing"],["a03","The Comb of Names"],["a06","The Shrinking Gate"],["a07","Five Turntables"],["a08","Five Listing Posts"],["n01","The Endless Garage, at night"],["n02","The Landing, at night"],["above","The egg from above"],["cut","The egg cut in half"]],
"fashion-district":[["day","By day"],["night","By night"],["a01","The Gown"],["a02","The Train"],["a03","The Size Room"],["a13","The Emperor's Shop"],["a04","Unemployed"],["a05","The Unboxing"],["a06","The Grand Boulevard"],["a07","Seven Streets"],["a08","Three Crescents"],["n01","The Gown, at night"],["n02","The Train, at night"],["above","The egg from above"],["cut","The egg cut in half"]],
"streamer-studio":[["day","By day"],["night","By night"],["a01","The Iris"],["a02","Tower One"],["a05","Four Streets"],["a09","Stunt Ring"],["a03","Tower Two"],["a04","Tower Three"],["a06","The Snack Street"],["a07","Go Live Desk"],["a08","Green Room"],["n01","The Iris, at night"],["n05","Four Streets, at night"],["above","The egg from above"],["cut","The egg cut in half"]],
"christmas-snow-globe":[["day","By day"],["night","By night"],["a01","The Tree"],["a02","The Market"],["a03","Mirror Rink"],["a08","Complaints to Santa"],["a04","Gift House"],["a05","Sled Hill"],["a06","The Sorting Office"],["a07","Snowball Fort"],["a09","Eleven Eleven"],["n01","The Tree, at night"],["n02","The Market, at night"],["above","The egg from above"],["cut","The egg cut in half"]],
"museum":[["day","By day"],["night","By night"],["a01","Rooms 1 to 9"],["a02","Rooms 10 to 16"],["a04","The Curl"],["a09","The Guard"],["a03","Room 17"],["a05","Study Room"],["a06","The Gift Shop You Must Exit Through"],["a07","Art Handling"],["a08","Nine Vaults"],["n02","Rooms 10 to 16, at night"],["n04","The Curl, at night"],["above","The egg from above"],["cut","The egg cut in half"]],
"oak-forest":[["day","By day"],["night","By night"],["a01","The Crown Lodge"],["a02","The Forest Road"],["a03","The Twist"],["a04","The Needle Tower"],["a05","The Hollow"],["a06","Ranger Post"],["a07","The Post Oak"],["a08","Drive-in"],["a09","Four Clearings"],["n01","The Crown Lodge, at night"],["n02","The Forest Road, at night"],["above","The egg from above"],["cut","The egg cut in half"]],
"shooting-range":[["day","By day"],["night","By night"],["a01","The Bullseye"],["a02","The Armoury"],["a03","Long Shot"],["a06","Darts Pub"],["a04","The Dojo"],["a05","Scoreboard"],["a07","Silent Cup"],["n01","The Bullseye, at night"],["n01","The Bullseye, at night"],["above","The egg from above"],["cut","The egg cut in half"]],
"garden":[["day","By day"],["night","By night"],["a01","The Lotus"],["a04","The Breathing Hill"],["a05","Canopy Perch"],["a10","Shy Corner"],["a02","The Pond"],["a03","Eight Paths"],["a06","Tea for Nine"],["a07","The Potting Shed"],["a08","The Weeping Wall"],["n01","The Lotus, at night"],["n02","The Pond, at night"],["above","The egg from above"],["cut","The egg cut in half"]],
"new-years-countdown":[["day","By day"],["night","By night"],["a01","The Flat Clock"],["a03","Three Terraces"],["a04","Twelve Barges"],["a05","Wish Wall"],["a02","The Riser"],["a06","Regret Shredder"],["a07","Time Zone Bar"],["a08","The Encore Gate"],["a09","Drop-off"],["n01","The Flat Clock, at night"],["n02","The Riser, at night"],["above","The egg from above"],["cut","The egg cut in half"]],
"aurora-glass":[["day","By day"],["night","By night"],["a01","The Longest Shard"],["a03","The Mirror"],["a04","The Observatory"],["a07","Ice Hotel"],["a02","Twelve Shards"],["a05","The Warm Room"],["a06","The Echo"],["a08","Lost Mittens"],["n01","The Longest Shard, at night"],["n03","The Mirror, at night"],["above","The egg from above"],["cut","The egg cut in half"]],
"sky-falls":[["day","By day"],["night","By night"],["a01","Four"],["a04","Twelve"],["a06","Falls Lookout"],["a07","Behind the Water"],["a02","Six"],["a03","Eight"],["a05","Twenty"],["a08","Six Bridges"],["a09","Barrel Service"],["n02","Six, at night"],["n04","Twelve, at night"],["above","The egg from above"],["cut","The egg cut in half"]],
"the-atelier":[["day","By day"],["night","By night"],["a01","The Reveal"],["a03","The Clock Heart"],["a04","The Long Spiral"],["a05","Egg Bench"],["a02","Magic Square"],["a06","The Setters"],["a07","First Edition"],["a08","Archive of Bad Ideas"],["a09","Car Lift"],["n01","The Reveal, at night"],["n03","The Clock Heart, at night"],["above","The egg from above"],["cut","The egg cut in half"]],
"ever-mall":[["day","By day"],["night","By night"],["a01","The Crossing"],["a13","The Upper Spirals"],["a14","The Lower Spirals"],["a15","The Thread"],["a02","Loop West"],["a03","Loop East"],["a04","Room to Try"],["a05","See It at Home"],["a06","The Cold Street"],["n02","Loop West"],["n12","The Drum, at night"],["above","The egg from above"],["cut","The egg cut in half"]]}
export const PAGES = {
 "worlds": {
  "title": "Worlds",
  "h1": "Eighteen worlds.",
  "lead": "Each world is an egg with its own place inside.",
  "note": "",
  "actions": [],
  "sections": [
   {
    "h": "The first ten",
    "p": "",
    "blocks": [
     {
      "cards": [
       { "k": "planned", "s": "Planned", "t": "The Hub", "b": "Where everyone arrives.", "m": "Look inside", "a": "worlds-hub-plaza" },
       { "k": "planned", "s": "Planned", "t": "Room 101", "b": "A room that is yours.", "m": "Look inside", "a": "worlds-private-room" },
       { "k": "building", "s": "Being built", "t": "The Desert", "b": "The driving world.", "m": "Look inside", "a": "worlds-desert" },
       { "k": "planned", "s": "Planned", "t": "The City of Brass", "b": "A city of riddles.", "m": "Look inside", "a": "worlds-city-of-brass" },
       { "k": "planned", "s": "Planned", "t": "The Dealership", "b": "Used and classic cars.", "m": "Look inside", "a": "worlds-dealership" },
       { "k": "planned", "s": "Planned", "t": "The Fashion District", "b": "Clothes and brand stores.", "m": "Look inside", "a": "worlds-fashion-district" },
       { "k": "planned", "s": "Planned", "t": "Streamer World", "b": "Broadcast from inside.", "m": "Look inside", "a": "worlds-streamer-studio" },
       { "k": "planned", "s": "Planned", "t": "The Snow Globe", "b": "A winter market in a globe.", "m": "Look inside", "a": "worlds-christmas-snow-globe" },
       { "k": "building", "s": "Being built", "t": "The Library", "b": "Free books, read together.", "m": "Look inside", "a": "worlds-library" },
       { "k": "planned", "s": "Planned", "t": "The Museum", "b": "Art at full size.", "m": "Look inside", "a": "worlds-museum" }
      ]
     }
    ]
   },
   {
    "h": "Then eight more",
    "p": "",
    "blocks": [
     {
      "cards": [
       { "k": "later", "s": "Coming later", "t": "The Oak Forest", "b": "A quiet road through the trees.", "m": "Look inside", "a": "worlds-oak-forest" },
       { "k": "later", "s": "Coming later", "t": "Nine Rings", "b": "Lanes, targets and a score.", "m": "Look inside", "a": "worlds-shooting-range" },
       { "k": "later", "s": "Coming later", "t": "The Garden", "b": "Classes and calm by the water.", "m": "Look inside", "a": "worlds-garden" },
       { "k": "later", "s": "Coming later", "t": "The Last Second", "b": "Midnight, all together.", "m": "Look inside", "a": "worlds-new-years-countdown" },
       { "k": "later", "s": "Coming later", "t": "Aurora Glass", "b": "Ice towers under northern lights.", "m": "Look inside", "a": "worlds-aurora-glass" },
       { "k": "later", "s": "Coming later", "t": "Sky Falls", "b": "Islands that pour into the clouds.", "m": "Look inside", "a": "worlds-sky-falls" },
       { "k": "later", "s": "Coming later", "t": "The Atelier", "b": "A clockwork workshop inside an egg.", "m": "Look inside", "a": "worlds-the-atelier" },
       { "k": "later", "s": "Coming later", "t": "The Ever Mall", "b": "A mall with no last floor.", "m": "Look inside", "a": "worlds-ever-mall" }
      ]
     }
    ]
   }
  ],
  "end": [
   [
    "The Hub and its portals",
    "hub"
   ],
   [
    "Design your own",
    "eggs"
   ]
  ]
 },
 "hub": {
  "title": "The Hub and its portals",
  "h1": "One Hub. Seventeen portals.",
  "lead": "Every world has a door here. Pick one.",
  "note": "",
  "actions": [],
  "sections": [],
  "end": []
 },
 "worlds-hub-plaza": {
  "idea": "A flower of light 89 metres tall with seventeen ribs, one for each world. The portals around it stand like seeds in a sunflower.",
  "title": "World: The Hub",
  "h1": "The Hub",
  "lead": "A flower of light shows you the way to every world.",
  "note": "",
  "actions": [],
  "sections": [
   {
    "h": "What's inside",
    "p": "",
    "blocks": [
     {
      "list": [
       "The Seventeen, a flower that shows you the way",
       "The Sunflower, with a portal to every world",
       "The Shouting Bowl, for loud market talk with no real trades",
       "The Notice Stalk, with what's on today"
      ]
     },
     {
      "status": [
       "planned",
       "Planned"
      ]
     }
    ]
   }
  ],
  "end": [
   [
    "Next: Room 101",
    "worlds-private-room"
   ],
   [
    "All worlds",
    "worlds"
   ]
  ]
 },
 "worlds-private-room": {
  "idea": "A glass house 13 metres wide on a cliff of air. The room behind its door is 55 metres long.",
  "title": "World: Room 101",
  "h1": "Room 101",
  "lead": "One door on a pier in the clouds. It knows your key.",
  "note": "",
  "actions": [],
  "sections": [
   {
    "h": "What's inside",
    "p": "",
    "blocks": [
     {
      "list": [
       "The Door, which knows your key",
       "The Cube Within, your living space",
       "The Wall of You, with the things you own",
       "The Eleventh Room, which isn't on the plan"
      ]
     },
     {
      "status": [
       "planned",
       "Planned"
      ]
     }
    ]
   }
  ],
  "end": [
   [
    "Next: The Desert",
    "worlds-desert"
   ],
   [
    "All worlds",
    "worlds"
   ]
  ]
 },
 "worlds-desert": {
  "idea": "From the air the road is one endless line with three leaves: hairpins, fast curves and a high ridge.",
  "title": "World: The Desert",
  "h1": "The Desert",
  "lead": "Eleven hairpins, fast curves and one endless road.",
  "note": "",
  "actions": [],
  "sections": [
   {
    "h": "What's inside",
    "p": "",
    "blocks": [
     {
      "list": [
       "The Slipstream, for the start, the finish and your lap times",
       "The Staircase, eleven hairpins in a row",
       "The Spine, blind crests along the ridge",
       "The Sundial, a lookout that shades the hour"
      ]
     },
     {
      "status": [
       "building",
       "Being built"
      ]
     }
    ]
   }
  ],
  "end": [
   [
    "Next: The City of Brass",
    "worlds-city-of-brass"
   ],
   [
    "All worlds",
    "worlds"
   ]
  ]
 },
 "worlds-city-of-brass": {
  "idea": "A brass city that runs like a clock, where the streets are the riddle. When the hour strikes, the whole city moves one notch.",
  "title": "World: The City of Brass",
  "h1": "The City of Brass",
  "lead": "A clockwork city where the streets are the riddle.",
  "note": "",
  "actions": [],
  "sections": [
   {
    "h": "What's inside",
    "p": "",
    "blocks": [
     {
      "list": [
       "The Square, where solvers meet",
       "The Clock Gate, the first enigma",
       "The Vault, for those who solved it",
       "Liar's Row, where one doorman always lies"
      ]
     },
     {
      "status": [
       "planned",
       "Planned"
      ]
     }
    ]
   }
  ],
  "end": [
   [
    "Next: The Dealership",
    "worlds-dealership"
   ],
   [
    "All worlds",
    "worlds"
   ]
  ]
 },
 "worlds-dealership": {
  "idea": "The car has 126 ribs, one for each maker. Every floor of the garage is a little smaller than the one above it, so there is room for every car.",
  "title": "World: The Dealership",
  "h1": "The Dealership",
  "lead": "A white car, 52 metres long, leaping out of the egg.",
  "note": "Not partnered with any brand shown.",
  "actions": [],
  "sections": [
   {
    "h": "What's inside",
    "p": "",
    "blocks": [
     {
      "list": [
       "The Leap, a building shaped as a car",
       "The Endless Garage, floor under floor",
       "Floating cars, to compare what you picked",
       "The One-Sided Road, once around the building"
      ]
     },
     {
      "status": [
       "planned",
       "Planned"
      ]
     }
    ]
   }
  ],
  "end": [
   [
    "Next: The Fashion District",
    "worlds-fashion-district"
   ],
   [
    "All worlds",
    "worlds"
   ]
  ]
 },
 "worlds-fashion-district": {
  "idea": "The gown is Faberland's own store, and its silk train is the runway. No two doors on the street match.",
  "title": "World: The Fashion District",
  "h1": "The Fashion District",
  "lead": "180 small museums around a store shaped as a gown.",
  "note": "Not partnered with any brand shown.",
  "actions": [],
  "sections": [
   {
    "h": "What's inside",
    "p": "",
    "blocks": [
     {
      "list": [
       "The Gown, Faberland's flagship",
       "The Train, a runway for shows and new drops",
       "The Size Room, where only shoes in your size push out of the wall",
       "The Emperor's Shop, which looks empty"
      ]
     },
     {
      "status": [
       "planned",
       "Planned"
      ]
     }
    ]
   }
  ],
  "end": [
   [
    "Next: Streamer World",
    "worlds-streamer-studio"
   ],
   [
    "All worlds",
    "worlds"
   ]
  ]
 },
 "worlds-streamer-studio": {
  "idea": "A city under a sky of live screens, where every streamer has a house that could only be theirs.",
  "title": "World: Streamer World",
  "h1": "Streamer World",
  "lead": "A city under a sky of live screens.",
  "note": "Not partnered with any brand shown.",
  "actions": [],
  "sections": [
   {
    "h": "What's inside",
    "p": "",
    "blocks": [
     {
      "list": [
       "The Iris, the main stage",
       "The Towers, three of them, full of live streams",
       "The Houses, four streets with 34 of them",
       "The Stunt Ring, for cars and bad ideas"
      ]
     },
     {
      "status": [
       "planned",
       "Planned"
      ]
     }
    ]
   }
  ],
  "end": [
   [
    "Next: The Snow Globe",
    "worlds-christmas-snow-globe"
   ],
   [
    "All worlds",
    "worlds"
   ]
  ]
 },
 "worlds-christmas-snow-globe": {
  "idea": "A village around a tree 89 metres tall. The tree is one ribbon wound eleven times, and the ribbon is the sled run.",
  "title": "World: The Snow Globe",
  "h1": "The Snow Globe",
  "lead": "A winter village around a tree 89 metres tall.",
  "note": "",
  "actions": [],
  "sections": [
   {
    "h": "What's inside",
    "p": "",
    "blocks": [
     {
      "list": [
       "The Tree, with a lift inside and a sled run outside",
       "The Market, six stalls for gifts",
       "The Mirror Rink, for skating",
       "Complaints to Santa, a very long queue with nobody in it"
      ]
     },
     {
      "status": [
       "planned",
       "Planned"
      ]
     }
    ]
   }
  ],
  "end": [
   [
    "Next: The Library",
    "worlds-library"
   ],
   [
    "All worlds",
    "worlds"
   ]
  ]
 },
 "worlds-library": {
  "title": "World: The Library",
  "h1": "The Library",
  "lead": "An open book, 89 metres tall, in a lake of ink.",
  "note": "",
  "actions": [],
  "sections": [
   {
    "h": "What's inside",
    "p": "",
    "blocks": [
     {
      "list": [
       "The Hall, with free books to start with",
       "The Bookmark, which shows you the way in",
       "The Oak, for story time",
       "The Letterbox, which you walk into"
      ]
     },
     {
      "status": [
       "building",
       "Being built"
      ]
     }
    ]
   }
  ],
  "end": [
   [
    "Next: The Museum",
    "worlds-museum"
   ],
   [
    "All worlds",
    "worlds"
   ]
  ]
 },
 "worlds-museum": {
  "idea": "Seventeen rooms wind outwards in a golden spiral, each bigger than the last by the same ratio, with a garden in the curl.",
  "title": "World: The Museum",
  "h1": "The Museum",
  "lead": "Seventeen rooms in a golden spiral, each bigger than the last.",
  "note": "",
  "actions": [],
  "sections": [
   {
    "h": "What's inside",
    "p": "",
    "blocks": [
     {
      "list": [
       "Rooms 1 to 9, free for everyone",
       "Rooms 10 to 16, for living artists",
       "The Curl, a sculpture garden",
       "The Guard, who knows something"
      ]
     },
     {
      "status": [
       "planned",
       "Planned"
      ]
     }
    ]
   }
  ],
  "end": [
   [
    "Next: The Oak Forest",
    "worlds-oak-forest"
   ],
   [
    "All worlds",
    "worlds"
   ]
  ]
 },
 "worlds-oak-forest": {
  "idea": "A quiet forest with a real road through it, and a lodge that grew instead of being built.",
  "title": "World: The Oak Forest",
  "h1": "The Oak Forest",
  "lead": "A quiet road under the oaks, and a lodge that grew.",
  "note": "",
  "actions": [],
  "sections": [
   {
    "h": "What's inside",
    "p": "",
    "blocks": [
     {
      "list": [
       "The Crown Lodge, with a fire to talk around",
       "The Forest Road, for slow drives",
       "The Twist, a bridge over the creek",
       "The Needle Tower, above the trees"
      ]
     },
     {
      "status": [
       "later",
       "Coming later"
      ]
     }
    ]
   }
  ],
  "end": [
   [
    "Next: Nine Rings",
    "worlds-shooting-range"
   ],
   [
    "All worlds",
    "worlds"
   ]
  ]
 },
 "worlds-shooting-range": {
  "idea": "A target you can walk into. The building is nine rings, each a little lower than the last, and you play from the middle.",
  "title": "World: Nine Rings",
  "h1": "Nine Rings",
  "lead": "A target you can walk into.",
  "note": "",
  "actions": [],
  "sections": [
   {
    "h": "What's inside",
    "p": "",
    "blocks": [
     {
      "list": [
       "The Bullseye, the main range",
       "The Armoury, where you pick your gear",
       "Long Shot, with targets far out over the clouds",
       "The Darts Pub, for a slower game"
      ]
     },
     {
      "status": [
       "later",
       "Coming later"
      ]
     }
    ]
   }
  ],
  "end": [
   [
    "Next: The Garden",
    "worlds-garden"
   ],
   [
    "All worlds",
    "worlds"
   ]
  ]
 },
 "worlds-garden": {
  "idea": "A lotus of sixteen glass petals up to 34 metres tall, with a garden of things that help you breathe.",
  "title": "World: The Garden",
  "h1": "The Garden",
  "lead": "A glass lotus that opens as you stand.",
  "note": "",
  "actions": [],
  "sections": [
   {
    "h": "What's inside",
    "p": "",
    "blocks": [
     {
      "list": [
       "The Lotus, for yoga and quiet classes",
       "The Breathing Hill, which rises and falls six times a minute",
       "The Canopy Perch, for the view",
       "The Shy Corner, with a plant that listens"
      ]
     },
     {
      "status": [
       "later",
       "Coming later"
      ]
     }
    ]
   }
  ],
  "end": [
   [
    "Next: The Last Second",
    "worlds-new-years-countdown"
   ],
   [
    "All worlds",
    "worlds"
   ]
  ]
 },
 "worlds-new-years-countdown": {
  "idea": "An arena built around one second. The crowd stands on the numbers, and at midnight a twelve-sided lantern rises.",
  "title": "World: The Last Second",
  "h1": "The Last Second",
  "lead": "An arena built around one second.",
  "note": "",
  "actions": [],
  "sections": [
   {
    "h": "What's inside",
    "p": "",
    "blocks": [
     {
      "list": [
       "The Flat Clock, one count for everyone",
       "The Terraces, for friends, squads and everyone",
       "The Barges, twelve of them, full of fireworks",
       "The Wish Wall, for the year to come"
      ]
     },
     {
      "status": [
       "later",
       "Coming later"
      ]
     }
    ]
   }
  ],
  "end": [
   [
    "Next: Aurora Glass",
    "worlds-aurora-glass"
   ],
   [
    "All worlds",
    "worlds"
   ]
  ]
 },
 "worlds-aurora-glass": {
  "idea": "Thirteen splinters of ice on a mirror, under a moving green sky. No two faces of a tower are parallel.",
  "title": "World: Aurora Glass",
  "h1": "Aurora Glass",
  "lead": "Ice towers on a mirror, under a moving green sky.",
  "note": "",
  "actions": [],
  "sections": [
   {
    "h": "What's inside",
    "p": "",
    "blocks": [
     {
      "list": [
       "The Longest Shard, with a room at the top",
       "The Mirror, for skating on the sky",
       "The Observatory, with a sky guide",
       "The Ice Hotel, nine rooms for a night"
      ]
     },
     {
      "status": [
       "later",
       "Coming later"
      ]
     }
    ]
   }
  ],
  "end": [
   [
    "Next: Sky Falls",
    "worlds-sky-falls"
   ],
   [
    "All worlds",
    "worlds"
   ]
  ]
 },
 "worlds-sky-falls": {
  "idea": "Five islands at five heights, each cut from one of the five perfect solids, with rivers falling over the edge.",
  "title": "World: Sky Falls",
  "h1": "Sky Falls",
  "lead": "Five islands, with rivers that fall into the clouds.",
  "note": "",
  "actions": [],
  "sections": [
   {
    "h": "What's inside",
    "p": "",
    "blocks": [
     {
      "list": [
       "Four, the island where you arrive",
       "Twelve, a temple with a riddle",
       "The Falls Lookout, a glass floor past the rim",
       "The Cave, behind the water"
      ]
     },
     {
      "status": [
       "later",
       "Coming later"
      ]
     }
    ]
   }
  ],
  "end": [
   [
    "Next: The Atelier",
    "worlds-the-atelier"
   ],
   [
    "All worlds",
    "worlds"
   ]
  ]
 },
 "worlds-the-atelier": {
  "idea": "Nine gears in the ratio of a magic square turn a single golden heart, and a gallery climbs the shell in one spiral.",
  "title": "World: The Atelier",
  "h1": "The Atelier",
  "lead": "Gears the size of houses turn a golden heart.",
  "note": "",
  "actions": [],
  "sections": [
   {
    "h": "What's inside",
    "p": "",
    "blocks": [
     {
      "list": [
       "The Reveal, a turning stage",
       "The Clock Heart, which chimes on the hour",
       "The Long Spiral, with every past collection",
       "The Egg Bench, where you try your own egg"
      ]
     },
     {
      "status": [
       "later",
       "Coming later"
      ]
     }
    ]
   }
  ],
  "end": [
   [
    "Next: The Ever Mall",
    "worlds-ever-mall"
   ],
   [
    "All worlds",
    "worlds"
   ]
  ]
 },
 "worlds-ever-mall": {
  "idea": "The whole egg is a mall for everything except fashion. The main court is a figure of eight, and from it the shops climb and sink without end, each turn a little smaller than the last.",
  "title": "World: The Ever Mall",
  "h1": "The Ever Mall",
  "lead": "A mall that climbs and sinks with no last floor.",
  "note": "Not partnered with any brand shown.",
  "actions": [],
  "sections": [
   {
    "h": "What's inside",
    "p": "",
    "blocks": [
     {
      "list": [
       "The Crossing, in the middle of the 8",
       "The Upper Spirals, climbing into the lid",
       "The Lower Spirals, sinking into the shell",
       "The Thread, a glass lift through it all"
      ]
     },
     {
      "status": [
       "later",
       "Coming later"
      ]
     }
    ]
   }
  ],
  "end": [
   [
    "Next: The Hub",
    "worlds-hub-plaza"
   ],
   [
    "All worlds",
    "worlds"
   ]
  ]
 },
 "experiences": {
  "title": "Things to do",
  "h1": "Things to do.",
  "lead": "More than shops.",
  "note": "",
  "actions": [],
  "sections": [
   {
    "h": "Play",
    "p": "",
    "blocks": [
     {
      "cards": [
       { "k": "building", "s": "Being built", "t": "Drive", "b": "Fifty corners in the desert.", "m": "About the cars", "a": "cars" },
       { "k": "building", "s": "Being built", "t": "Fly", "b": "Lift off and cross the city.", "m": "In the headset", "a": "headset" },
       { "k": "planned", "s": "Planned", "t": "Solve riddles", "b": "The first one wins you the Brass Blade.", "m": "Games and riddles", "a": "games" },
       { "k": "planned", "s": "Planned", "t": "Shout about markets", "b": "A loud floor with no real trades.", "m": "Games and riddles", "a": "games" }
      ]
     }
    ]
   },
   {
    "h": "Meet",
    "p": "",
    "blocks": [
     {
      "cards": [
       { "k": "building", "s": "Being built", "t": "Visit with friends", "b": "Talk as if you were side by side.", "m": "Playing together", "a": "together" },
       { "k": "planned", "s": "Planned", "t": "Your own room", "b": "Guests come in with your key.", "m": "Room 101", "a": "worlds-private-room" },
       { "k": "planned", "s": "Planned", "t": "Watch a show", "b": "Sit in the crowd.", "m": "Shows and events", "a": "events" }
      ]
     }
    ]
   },
   {
    "h": "Look around",
    "p": "",
    "blocks": [
     {
      "cards": [
       { "k": "building", "s": "Being built", "t": "Stores", "b": "See things from every side.", "m": "About stores", "a": "stores" },
       { "k": "planned", "s": "Planned", "t": "Library", "b": "Free books and story time.", "m": "The Library", "a": "worlds-library" },
       { "k": "planned", "s": "Planned", "t": "Museum", "b": "Art at full size.", "m": "The Museum", "a": "worlds-museum" },
       { "k": "building", "s": "Being built", "t": "Change your look", "b": "Pick an avatar and dress it.", "m": "About avatars", "a": "avatars" }
      ]
     }
    ]
   }
  ],
  "end": [
   [
    "See the worlds",
    "worlds"
   ],
   [
    "How it all fits",
    "how-it-works"
   ]
  ]
 },
 "portals": {
  "title": "Portals and keys",
  "h1": "Step through. You are there.",
  "lead": "You see the other side before you walk in.",
  "note": "",
  "actions": [],
  "sections": [
   {
    "h": "Four kinds of door",
    "p": "",
    "blocks": [
     {
      "cards": [
       { "k": "building", "s": "Being built", "t": "Between worlds", "b": "One in the Hub for every egg.", "m": "The Hub", "a": "worlds-hub-plaza" },
       { "k": "building", "s": "Being built", "t": "Into a store", "b": "The room can be bigger than its building.", "m": "About stores", "a": "stores" },
       { "k": "planned", "s": "Planned", "t": "Panels you fly into", "b": "Fly at a panel and land in its store.", "m": "" },
       { "k": "planned", "s": "Planned", "t": "Panels you drive into", "b": "Drive in and roll out in a garage.", "m": "About the cars", "a": "cars" }
      ]
     }
    ]
   },
   {
    "h": "You choose who comes in",
    "p": "Try a rule.",
    "blocks": [
     {
      "demo": "keys"
     }
    ]
   }
  ],
  "end": [
   [
    "See the Hub",
    "hub"
   ],
   [
    "Your own room",
    "worlds-private-room"
   ]
  ]
 },
 "avatars": {
  "title": "Avatars",
  "h1": "Choose who you are.",
  "lead": "One you, in every world.",
  "note": "",
  "actions": [],
  "sections": [
   {
    "h": "Make it yours",
    "p": "",
    "blocks": [
     {
      "cards": [
       { "k": "building", "s": "Being built", "t": "Pick one", "b": "Tall or small, simple or loud.", "m": "" },
       { "k": "planned", "s": "Planned", "t": "Dress it", "b": "Clothes from the stores stay on.", "m": "About clothing", "a": "clothing" },
       { "k": "planned", "s": "Planned", "t": "Finish the look", "b": "Watches, jewellery, bags, makeup.", "m": "" },
       { "k": "later", "s": "Coming later", "t": "Your own face", "b": "Made from a photo, if you want.", "m": "" },
       { "k": "later", "s": "Coming later", "t": "Your own moves", "b": "Steps that follow yours.", "m": "" }
      ]
     }
    ]
   },
   {
    "h": "Try something on",
    "p": "",
    "blocks": [
     {
      "steps": [
       { "s": "", "t": "Take it off the rail", "b": "", "m": "" },
       { "k": "planned", "s": "Planned", "t": "See it on you", "b": "Made to its real measurements.", "m": "" },
       { "k": "planned", "s": "Planned", "t": "Turn in the mirror", "b": "Or ask a friend.", "m": "" },
       { "k": "building", "s": "Being built", "t": "Keep it", "b": "The virtual one, or the real one sent home.", "m": "" }
      ]
     },
     {
      "note": "A 3D fit does not promise how the real one fits you."
     }
    ]
   }
  ],
  "end": [
   [
    "Virtual items",
    "items"
   ],
   [
    "Playing together",
    "together"
   ]
  ]
 },
 "together": {
  "title": "Playing together",
  "h1": "Better with people.",
  "lead": "Meet, talk, then go somewhere.",
  "note": "Tested with up to four people so far.",
  "actions": [],
  "sections": [
   {
    "h": "Talk",
    "p": "",
    "blocks": [
     {
      "cards": [
       { "k": "building", "s": "Being built", "t": "Voice", "b": "People near you sound near.", "m": "" },
       { "k": "building", "s": "Being built", "t": "Text chat", "b": "When you would rather type.", "m": "" },
       { "k": "building", "s": "Being built", "t": "Quick phrases", "b": "Say hello with one press.", "m": "" }
      ]
     }
    ]
   },
   {
    "h": "Go as a group",
    "p": "",
    "blocks": [
     {
      "cards": [
       { "k": "building", "s": "Being built", "t": "Friends", "b": "See who is in and join them.", "m": "" },
       { "k": "building", "s": "Being built", "t": "Squads", "b": "Up to six. Split up, then rejoin.", "m": "" },
       { "k": "building", "s": "Being built", "t": "Guests", "b": "Let friends into your room.", "m": "Portals and keys", "a": "portals" },
       { "k": "planned", "s": "Planned", "t": "Room for a crowd", "b": "Up to a thousand, across many worlds.", "m": "" }
      ]
     }
    ]
   },
   {
    "h": "Or have quiet",
    "p": "",
    "blocks": [
     {
      "cards": [
       { "k": "building", "s": "Being built", "t": "Mute, block, report", "b": "You decide who you hear.", "m": "Safety", "a": "safety" }
      ]
     }
    ]
   }
  ],
  "end": [
   [
    "Shows and events",
    "events"
   ],
   [
    "Games",
    "games"
   ]
  ]
 },
 "games": {
  "title": "Games and riddles",
  "h1": "Come and play.",
  "lead": "Some of it is on the walls. Some of it you have to find.",
  "note": "",
  "actions": [],
  "sections": [
   {
    "h": "Riddles",
    "p": "",
    "blocks": [
     {
      "cards": [
       { "k": "planned", "s": "Planned", "t": "The City of Brass", "b": "Solve the first enigma, win the Brass Blade.", "m": "The City of Brass", "a": "worlds-city-of-brass" },
       { "k": "later", "s": "Coming later", "t": "Five islands", "b": "A temple asks a question.", "m": "Sky Falls", "a": "worlds-sky-falls" },
       { "k": "later", "s": "Coming later", "t": "The clock heart", "b": "A puzzle of timing.", "m": "The Atelier", "a": "worlds-the-atelier" }
      ]
     }
    ]
   },
   {
    "h": "Games",
    "p": "",
    "blocks": [
     {
      "cards": [
       { "k": "building", "s": "Being built", "t": "The mountain loop", "b": "Fifty corners and a clock.", "m": "The Desert", "a": "worlds-desert" },
       { "k": "planned", "s": "Planned", "t": "The trading floor", "b": "Loud, with no real trades.", "m": "The Hub", "a": "worlds-hub-plaza" },
       { "k": "planned", "s": "Planned", "t": "Ice and sleds", "b": "A rink and a sled run.", "m": "The Snow Globe", "a": "worlds-christmas-snow-globe" },
       { "k": "later", "s": "Coming later", "t": "The range", "b": "Lanes, targets and a score.", "m": "Nine Rings", "a": "worlds-shooting-range" }
      ]
     },
     {
      "note": "What you win is yours to keep and show. It is not money."
     }
    ]
   }
  ],
  "end": [
   [
    "Playing together",
    "together"
   ],
   [
    "Things to do",
    "experiences"
   ]
  ]
 },
 "events": {
  "title": "Shows and events",
  "h1": "Take a seat, or take the stage.",
  "lead": "Watch together, or perform.",
  "note": "",
  "actions": [],
  "sections": [
   {
    "h": "For the audience",
    "p": "",
    "blocks": [
     {
      "cards": [
       { "k": "planned", "s": "Planned", "t": "Live from the Studio", "b": "In the stands, close to the stage.", "m": "Streamer World", "a": "worlds-streamer-studio" },
       { "k": "planned", "s": "Planned", "t": "Story time and book clubs", "b": "In the Library.", "m": "The Library", "a": "worlds-library" },
       { "k": "planned", "s": "Planned", "t": "Talks and tours", "b": "Through the Museum.", "m": "The Museum", "a": "worlds-museum" },
       { "k": "later", "s": "Coming later", "t": "The Last Second", "b": "Midnight, with fireworks.", "m": "Look inside", "a": "worlds-new-years-countdown" }
      ]
     }
    ]
   },
   {
    "h": "For streamers",
    "p": "",
    "blocks": [
     {
      "steps": [
       { "k": "planned", "s": "Planned", "t": "Place your camera", "b": "Or let it follow you.", "m": "" },
       { "k": "planned", "s": "Planned", "t": "Send it to OBS", "b": "A steady picture, not a shaking one.", "m": "" },
       { "k": "planned", "s": "Planned", "t": "Hide the names", "b": "One switch.", "m": "" },
       { "k": "planned", "s": "Planned", "t": "Go live", "b": "In the room and at home.", "m": "" }
      ]
     }
    ]
   }
  ],
  "end": [
   [
    "Put on your own event",
    "contact"
   ],
   [
    "Playing together",
    "together"
   ]
  ]
 },
 "stores": {
  "title": "Stores",
  "h1": "Stores you walk into.",
  "lead": "Walk in and look from every side.",
  "note": "Rented stores cannot take payments yet.",
  "actions": [
   [
    "Faberland clothing",
    "shop"
   ],
   [
    "Spaces to rent",
    "spaces"
   ],
   [
    "Sell with us",
    "sellers"
   ]
  ],
  "sections": [
   {
    "h": "Inside a store",
    "p": "",
    "blocks": [
     {
      "band": "img/store-interior.webp",
      "alt": "Inside a Faberland store, with shirts on display",
      "p": "Room to stand back and look.",
      "a": [
       [
        "More pictures",
        "showcase"
       ]
      ]
     }
    ]
   },
   {
    "h": "What you will find",
    "p": "",
    "blocks": [
     {
      "cards": [
       { "k": "planned", "s": "Planned", "t": "Faberland's own store", "b": "Shaped as a gown, in the Fashion District.", "m": "The Fashion District", "a": "worlds-fashion-district" },
       { "k": "planned", "s": "Planned", "t": "Brands and makers", "b": "Run by the people who make the things.", "m": "Bring your brand", "a": "sellers" },
       { "k": "building", "s": "Being built", "t": "Clothing", "b": "On your avatar, then at your door.", "m": "About clothing", "a": "clothing" },
       { "k": "building", "s": "Being built", "t": "Cars", "b": "Linked to real cars for sale.", "m": "About the cars", "a": "cars" },
       { "k": "planned", "s": "Planned", "t": "Virtual items", "b": "Outfits, car paint, furniture.", "m": "Virtual items", "a": "items" },
       { "k": "later", "s": "Coming later", "t": "Furniture and groceries", "b": "Seen at home first.", "m": "Shop from home", "a": "at-home" }
      ]
     }
    ]
   },
   {
    "h": "How it works",
    "p": "",
    "blocks": [
     {
      "steps": [
       { "s": "", "t": "Walk in", "b": "", "m": "" },
       { "s": "", "t": "Look closely", "b": "At its real size.", "m": "" },
       { "k": "planned", "s": "Planned", "t": "Try it", "b": "On your avatar.", "m": "" },
       { "k": "building", "s": "Being built", "t": "Pay on your phone", "b": "Scan the code in the headset.", "m": "" },
       { "k": "building", "s": "Being built", "t": "Get it", "b": "The seller sends it.", "m": "" }
      ]
     }
    ]
   }
  ],
  "end": [
   [
    "See the spaces",
    "map"
   ],
   [
    "How paying works",
    "paying"
   ],
   [
    "Help with a store",
    "contact"
   ]
  ]
 },
 "shop": {
  "title": "Shop",
  "h1": "Wear the city.",
  "lead": "Printed when you order, sent to your home.",
  "note": "",
  "actions": [],
  "sections": [
   {
    "h": "How it works",
    "p": "",
    "blocks": [
     {
      "steps": [
       { "t": "Pick a piece", "b": "Colour and size.", "s": "" },
       { "t": "Pay on Stripe", "b": "Full price first, delivery included.", "s": "" },
       { "t": "We print it", "b": "", "s": "" },
       { "t": "Follow it home", "b": "On your order page.", "s": "" }
      ]
     }
    ]
   },
   {
    "h": "Sizes, returns and prices",
    "p": "",
    "fold": 1,
    "blocks": [
     {
      "rows": [
       [
        "Sizes",
        "Open a piece and read \"About this piece\" before you choose. Made to order means we cannot swap a size."
       ],
       [
        "Damaged or wrong",
        "Write to us within 30 days of delivery with a photo. We replace it or give your money back, and you do not send it back."
       ],
       [
        "Prices",
        "In US dollars. Your country may charge import tax on a parcel from abroad."
       ]
      ]
     }
    ]
   }
  ],
  "end": [
   [
    "Clothing in the city",
    "clothing"
   ],
   [
    "Ask about an order",
    "contact"
   ]
  ]
 },
 "cart": {
  "title": "Cart",
  "h1": "Your cart.",
  "lead": "One moment.",
  "note": "",
  "actions": [],
  "sections": [],
  "end": [
   [
    "Back to the shop",
    "shop"
   ]
  ]
 },
 "order": {
  "title": "Your order",
  "h1": "Your order.",
  "lead": "One moment.",
  "note": "",
  "actions": [],
  "sections": [],
  "end": [
   [
    "Back to the shop",
    "shop"
   ]
  ]
 },
 "spaces": {
  "title": "Spaces to rent",
  "h1": "48 spaces. Published prices.",
  "lead": "A fixed monthly price for every space.",
  "note": "In testing. Rentals run in test mode until launch.",
  "actions": [
   [
    "See the plan",
    "map"
   ],
   [
    "Sell with us",
    "sellers"
   ]
  ],
  "sections": [
   {
    "h": "What you get",
    "p": "",
    "blocks": [
     {
      "cards": [
       { "s": "", "t": "A room of your own", "b": "Bigger inside than outside, if you like.", "m": "" },
       { "k": "planned", "s": "Planned", "t": "Redesigns", "b": "Send a Blender file for a new season.", "m": "" },
       { "s": "", "t": "No building costs", "b": "No power, no cleaning, no closing time.", "m": "" }
      ]
     }
    ]
   }
  ],
  "end": [
   [
    "Pick your space",
    "map"
   ]
  ]
 },
 "cars": {
  "title": "Cars",
  "h1": "Get in and start it.",
  "lead": "Open the door, sit down, wake it up.",
  "note": "Being built now. The list of cars can change.",
  "actions": [],
  "sections": [
   {
    "h": "In the car",
    "p": "",
    "blocks": [
     {
      "cards": [
       { "k": "building", "s": "Being built", "t": "Walk around it", "b": "Every door opens.", "m": "" },
       { "k": "building", "s": "Being built", "t": "Sit and start", "b": "The gauges come alive.", "m": "" },
       { "k": "building", "s": "Being built", "t": "Hear it", "b": "Every car has its own sound.", "m": "" },
       { "k": "building", "s": "Being built", "t": "Change gear", "b": "Stick or paddles.", "m": "" }
      ]
     }
    ]
   },
   {
    "h": "Make it yours",
    "p": "",
    "blocks": [
     {
      "cards": [
       { "k": "planned", "s": "Planned", "t": "Paint", "b": "Another colour, same light.", "m": "" },
       { "k": "planned", "s": "Planned", "t": "Inside", "b": "Seats and trim.", "m": "" },
       { "k": "later", "s": "Coming later", "t": "Wheels", "b": "From a rack in the garage.", "m": "" },
       { "k": "building", "s": "Being built", "t": "Your garage", "b": "Saved for next time.", "m": "" }
      ]
     }
    ]
   },
   {
    "h": "Where you drive",
    "p": "",
    "blocks": [
     {
      "cards": [
       { "k": "building", "s": "Being built", "t": "The Desert loop", "b": "Fifty corners.", "m": "The Desert", "a": "worlds-desert" },
       { "k": "planned", "s": "Planned", "t": "The Dealership", "b": "Each car linked to a real one.", "m": "The Dealership", "a": "worlds-dealership" },
       { "k": "later", "s": "Coming later", "t": "The forest road", "b": "Slow, green and quiet.", "m": "The Oak Forest", "a": "worlds-oak-forest" }
      ]
     }
    ]
   }
  ],
  "end": [
   [
    "Sell cars with us",
    "contact"
   ],
   [
    "See the worlds",
    "worlds"
   ]
  ]
 },
 "clothing": {
  "title": "Clothing",
  "h1": "See it on before you buy.",
  "lead": "Your avatar wears it, in your size.",
  "note": "Trying clothes on is not open yet.",
  "actions": [
   [
    "Faberland clothing",
    "shop"
   ]
  ],
  "sections": [
   {
    "h": "For visitors",
    "p": "",
    "blocks": [
     {
      "cards": [
       { "k": "building", "s": "Being built", "t": "Your avatar", "b": "Pick one, then dress it.", "m": "About avatars", "a": "avatars" },
       { "k": "planned", "s": "Planned", "t": "Your size", "b": "Made to real measurements.", "m": "" },
       { "k": "building", "s": "Being built", "t": "Faberland's own line", "b": "Printed to order.", "m": "Open the shop", "a": "shop" },
       { "k": "planned", "s": "Planned", "t": "Both of you wear it", "b": "Buy the hoodie, your avatar gets one too.", "m": "Virtual items", "a": "items" }
      ]
     },
     {
      "note": "A 3D fit does not promise how the real one fits you."
     }
    ]
   },
   {
    "h": "More than clothes",
    "p": "",
    "blocks": [
     {
      "cards": [
       { "k": "building", "s": "Being built", "t": "A hat to match", "b": "", "m": "" },
       { "k": "planned", "s": "Planned", "t": "Watches and jewellery", "b": "Hold out your wrist.", "m": "" },
       { "k": "planned", "s": "Planned", "t": "Bags", "b": "At their real size.", "m": "" },
       { "k": "later", "s": "Coming later", "t": "Makeup", "b": "Try, change your mind, try again.", "m": "" }
      ]
     }
    ]
   },
   {
    "h": "For makers: what to measure",
    "p": "",
    "fold": 1,
    "blocks": [
     {
      "note": "In centimetres, for every size you sell."
     },
     {
      "rows": [
       [
        "T-shirt, sweatshirt",
        "Chest, body length, shoulders, sleeve, hem"
       ],
       [
        "Hoodie",
        "The same, plus hood height and width"
       ],
       [
        "Jacket, coat",
        "Chest, shoulders, sleeve, back length, hem, collar, how it closes"
       ],
       [
        "Dress",
        "Bust, waist, hips, length from the shoulder, shoulder or strap width, hem"
       ],
       [
        "Trousers, shorts",
        "Waist, hips, thigh, inside leg, outside leg, leg opening"
       ],
       [
        "Cap",
        "Head size range, crown height, brim length"
       ]
      ]
     }
    ]
   }
  ],
  "end": [
   [
    "How to sell",
    "sellers"
   ],
   [
    "Stores",
    "stores"
   ]
  ]
 },
 "items": {
  "title": "Virtual items",
  "h1": "Things that live here.",
  "lead": "Made for Faberland, yours in every world.",
  "note": "Nothing is for sale on this page yet.",
  "actions": [],
  "sections": [
   {
    "h": "What there will be",
    "p": "",
    "blocks": [
     {
      "cards": [
       { "k": "planned", "s": "Planned", "t": "Clothes for your avatar", "b": "From quiet to impossible.", "m": "About avatars", "a": "avatars" },
       { "k": "planned", "s": "Planned", "t": "Paint for your car", "b": "Change it back any time.", "m": "About the cars", "a": "cars" },
       { "k": "planned", "s": "Planned", "t": "Things for your room", "b": "Furniture, lights and art.", "m": "Room 101", "a": "worlds-private-room" },
       { "k": "planned", "s": "Planned", "t": "The hoodie you bought", "b": "Its twin, for your avatar.", "m": "Open the shop", "a": "shop" },
       { "k": "planned", "s": "Planned", "t": "The Brass Blade", "b": "You cannot buy it. You win it.", "m": "Games and riddles", "a": "games" }
      ]
     }
    ]
   },
   {
    "h": "Always with you",
    "p": "",
    "blocks": [
     {
      "rows": [
       [
        "One inventory",
        "In every egg."
       ],
       [
        "One account",
        "On any headset or PC."
       ]
      ]
     }
    ]
   }
  ],
  "end": [
   [
    "Clothing",
    "clothing"
   ],
   [
    "Stores",
    "stores"
   ]
  ]
 },
 "at-home": {
  "title": "Shop from home",
  "h1": "See it in your own room first.",
  "lead": "Stand next to the sofa before you buy it.",
  "note": "Both come later, after the first stores.",
  "actions": [],
  "sections": [
   {
    "h": "Furniture, on your phone",
    "p": "",
    "blocks": [
     {
      "steps": [
       { "k": "later", "s": "Coming later", "t": "Choose it in a store", "b": "At its real size.", "m": "" },
       { "k": "later", "s": "Coming later", "t": "Open it on your phone", "b": "Point at the floor.", "m": "" },
       { "k": "later", "s": "Coming later", "t": "See it standing there", "b": "Move it, turn it.", "m": "" },
       { "k": "later", "s": "Coming later", "t": "Decide", "b": "", "m": "" }
      ]
     }
    ]
   },
   {
    "h": "Groceries, by hand",
    "p": "",
    "blocks": [
     {
      "steps": [
       { "k": "later", "s": "Coming later", "t": "Fill your basket", "b": "Or say what you need.", "m": "" },
       { "k": "later", "s": "Coming later", "t": "Watch the total", "b": "Only you can see it.", "m": "" },
       { "k": "later", "s": "Coming later", "t": "A partner packs it", "b": "A real shop near you.", "m": "" },
       { "k": "later", "s": "Coming later", "t": "It comes to your door", "b": "", "m": "" }
      ]
     }
    ]
   }
  ],
  "end": [
   [
    "Sell through it",
    "contact"
   ],
   [
    "Stores",
    "stores"
   ]
  ]
 },
 "paying": {
  "title": "Paying and delivery",
  "h1": "Pay once. It comes to you.",
  "lead": "One cart for every store.",
  "note": "Payments in the city run in test mode. No real money moves there yet.",
  "actions": [],
  "sections": [
   {
    "h": "In a store",
    "p": "",
    "blocks": [
     {
      "steps": [
       { "s": "", "t": "Put it in your cart", "b": "From any world.", "m": "" },
       { "k": "building", "s": "Being built", "t": "Scan the code", "b": "Your phone opens the cart.", "m": "" },
       { "k": "building", "s": "Being built", "t": "Pay on your phone", "b": "On a Stripe page.", "m": "" },
       { "k": "building", "s": "Being built", "t": "Follow it home", "b": "", "m": "" }
      ]
     }
    ]
   },
   {
    "h": "Delivery, returns and your card",
    "p": "",
    "fold": 1,
    "blocks": [
     {
      "rows": [
       [
        "Who sends it",
        "The seller. For Faberland clothing, a print shop makes and sends each piece."
       ],
       [
        "What it costs",
        "You see the full price before you pay, delivery included."
       ],
       [
        "If it is damaged or wrong",
        "Write to us within 30 days with a photo."
       ],
       [
        "Your card",
        "Stripe handles it. We never see the number."
       ]
      ]
     }
    ]
   },
   {
    "h": "On this website",
    "p": "",
    "blocks": [
     {
      "cards": [
       { "k": "building", "s": "Being built", "t": "Faberland clothing", "b": "Our own line.", "m": "Open the shop", "a": "shop" },
       { "k": "building", "s": "Being built", "t": "Spaces to rent", "b": "Pick one and pay once.", "m": "See the spaces", "a": "spaces" }
      ]
     }
    ]
   }
  ],
  "end": [
   [
    "Stores",
    "stores"
   ],
   [
    "Questions",
    "faq"
   ]
  ]
 },
 "sellers": {
  "title": "Sell",
  "h1": "Sell in Faberland.",
  "lead": "Send it, see it, approve it. Then it sells.",
  "note": "Sending files online is not open yet. Write to us first.",
  "actions": [
   [
    "Tell us about your products",
    "sellers"
   ],
   [
    "Spaces and prices",
    "spaces"
   ]
  ],
  "sections": [
   {
    "h": "From your files to your store",
    "p": "",
    "blocks": [
     {
      "steps": [
       { "t": "Send", "b": "Files or measurements.", "s": "" },
       { "t": "Checks", "b": "", "s": "" },
       { "t": "Build", "b": "We bring your design in.", "s": "" },
       { "t": "Your approval", "b": "Nothing sells until you say yes.", "s": "" },
       { "t": "Our review", "b": "Rights and content.", "s": "" },
       { "t": "On sale", "b": "", "s": "" }
      ]
     }
    ]
   },
   {
    "h": "What your store can do",
    "p": "",
    "blocks": [
     {
      "cards": [
       { "k": "planned", "s": "Planned", "t": "Change without a restart", "b": "While people are inside.", "m": "" },
       { "k": "planned", "s": "Planned", "t": "Be seen from the street", "b": "A panel can be a portal to you.", "m": "Panels and portals", "a": "portals" },
       { "k": "building", "s": "Being built", "t": "Sell for real", "b": "Visitors pay on their phone.", "m": "How paying works", "a": "paying" },
       { "k": "planned", "s": "Planned", "t": "Hold an event", "b": "Open a collection with a crowd.", "m": "Shows and events", "a": "events" },
       { "k": "planned", "s": "Planned", "t": "Straight to you", "b": "Paid directly, less a share for Faberland.", "m": "" },
       { "k": "planned", "s": "Planned", "t": "Every one is checked", "b": "A person looks at each advert.", "m": "" }
      ]
     }
    ]
   },
   {
    "h": "What to send",
    "p": "",
    "fold": 1,
    "blocks": [
     {
      "rows": [
       [
        "Clothing you designed in 3D",
        "Your Marvelous Designer file or ready design, and your sizes."
       ],
       [
        "Clothing with no 3D file",
        "Accurate measurements and photos. We rebuild it, and you approve it."
       ],
       [
        "Things you can hold",
        "Fruit, groceries and other objects: a 3D model at real size."
       ]
      ]
     },
     {
      "note": "Later you will be able to scan an object with your phone and upload it here yourself."
     }
    ]
   },
   {
    "h": "How to measure",
    "p": "",
    "fold": 1,
    "blocks": [
     {
      "rows": [
       [
        "T-shirt, sweatshirt",
        "Chest, body length, shoulders, sleeve, hem"
       ],
       [
        "Hoodie",
        "The same, plus hood height and width"
       ],
       [
        "Jacket, coat",
        "Chest, shoulders, sleeve, back length, hem, collar, how it closes"
       ],
       [
        "Dress",
        "Bust, waist, hips, length from the shoulder, shoulder or strap width, hem"
       ],
       [
        "Trousers, shorts",
        "Waist, hips, thigh, inside leg, outside leg, leg opening"
       ],
       [
        "Cap",
        "Head size range, crown height, brim length"
       ]
      ]
     },
     {
      "list": [
       "Measure in centimetres, with the garment laid flat, for every size you sell.",
       "Say what the fabric is and how much it stretches.",
       "Send front and back photos on a plain background, with close-ups of prints and fabric.",
       "Put a tape measure in at least one photo."
      ]
     }
    ]
   },
   {
    "h": "Redesign your store",
    "p": "",
    "fold": 1,
    "blocks": [
     {
      "steps": [
       { "t": "You send it", "b": "Every upload is kept as a new version.", "s": "" },
       { "t": "We apply and test it", "b": "We fit it into your space and test it in virtual reality.", "s": "" },
       { "t": "You look", "b": "We send pictures or a private test visit. Ask for changes or approve.", "s": "" },
       { "t": "It goes live", "b": "Your last version can be put back.", "s": "" }
      ]
     }
    ]
   },
   {
    "h": "Rights and terms",
    "p": "",
    "fold": 1,
    "blocks": [
     {
      "note": "Only send things you have the right to sell. Anyone can ask us to take an item down, and we look at every request."
     },
     {
      "note": "The share, the fees and the rules will be published before selling opens. Food can be shown now; selling it comes later, with a partner."
     }
    ]
   },
   {
    "h": "Tell us about your products",
    "p": "",
    "blocks": [
     {
      "form": [
       "AboutA questionI want to test FaberlandI want to sellI want to create a worldHelp with my storePartnership or pressReport a problem or take something down",
       "Your name",
       "Your email",
       "What do you want to sell?",
       "Leave this empty"
      ],
      "topic": "seller"
     }
    ]
   }
  ],
  "end": [
   [
    "Use your own AI",
    "connect-ai"
   ],
   [
    "Questions",
    "faq"
   ]
  ]
 },
 "creators": {
  "title": "Create a world",
  "h1": "Build a world of your own.",
  "lead": "A place under your own name.",
  "note": "The creator tools are not open yet. You can design the egg today.",
  "actions": [
   [
    "Design your egg",
    "eggs"
   ],
   [
    "Tell us your idea",
    "creators"
   ]
  ],
  "sections": [
   {
    "h": "How you will build it",
    "p": "",
    "blocks": [
     {
      "steps": [
       { "t": "Pick an egg", "b": "Try it today.", "s": "" },
       { "t": "Name it", "b": "", "s": "" },
       { "t": "Choose who enters", "b": "Everyone, a list, a key or renters.", "s": "" },
       { "t": "Place your pieces", "b": "From an approved kit.", "s": "" },
       { "t": "Preview", "b": "Walk through it alone.", "s": "" },
       { "t": "Publish", "b": "After our review.", "s": "" }
      ]
     }
    ]
   },
   {
    "h": "What you can put in it",
    "p": "",
    "blocks": [
     {
      "cards": [
       { "k": "planned", "s": "Planned", "t": "A place to meet", "b": "With voice and guests.", "m": "Playing together", "a": "together" },
       { "k": "planned", "s": "Planned", "t": "A store", "b": "Sell what you make.", "m": "For sellers", "a": "sellers" },
       { "k": "planned", "s": "Planned", "t": "A riddle", "b": "Hide something.", "m": "Games", "a": "games" },
       { "k": "planned", "s": "Planned", "t": "A stage", "b": "A class or a concert.", "m": "Shows and events", "a": "events" }
      ]
     }
    ]
   },
   {
    "h": "Tell us your idea",
    "p": "",
    "blocks": [
     {
      "form": [
       "AboutA questionI want to test FaberlandI want to sellI want to create a worldHelp with my storePartnership or pressReport a problem or take something down",
       "Your name",
       "Your email",
       "What would your world be?",
       "Leave this empty"
      ],
      "topic": "creator"
     }
    ]
   }
  ],
  "end": [
   [
    "See our worlds",
    "worlds"
   ],
   [
    "How it works",
    "how-it-works"
   ]
  ]
 },
 "eggs": {
  "title": "Design your egg",
  "h1": "Design your own egg.",
  "lead": "Colour, pattern, metal. Watch it change.",
  "note": "Nothing is for sale here. Prices and terms are not set.",
  "actions": [],
  "sections": [
   {
    "h": "Make one now",
    "p": "",
    "blocks": [
     {
      "demo": "egg"
     }
    ]
   },
   {
    "h": "Or start from an idea",
    "p": "Press one to put it on your egg.",
    "blocks": [
     {
      "demo": "ideas"
     }
    ]
   },
   {
    "h": "How we design ours",
    "p": "",
    "blocks": [
     {
      "demo": "made"
     }
    ]
   },
   {
    "h": "How yours becomes a world",
    "p": "",
    "blocks": [
     {
      "steps": [
       { "k": "building", "s": "Being built", "t": "The shell", "b": "Your design, for real.", "m": "" },
       { "k": "planned", "s": "Planned", "t": "The land", "b": "A place to fill.", "m": "" },
       { "k": "planned", "s": "Planned", "t": "The door", "b": "You choose who comes in.", "m": "" },
       { "k": "planned", "s": "Planned", "t": "The day and the night", "b": "It opens by morning.", "m": "" }
      ]
     }
    ]
   },
   {
    "h": "Send us your egg",
    "p": "Your design goes with the message.",
    "blocks": [
     {
      "form": [
       "",
       "What would your world be?",
       ""
      ],
      "topic": "creator"
     }
    ]
   }
  ],
  "end": [
   [
    "Create a world",
    "creators"
   ],
   [
    "See our worlds",
    "worlds"
   ]
  ]
 },
 "connect-ai": {
  "title": "Use your AI",
  "h1": "Ask your AI about Faberland.",
  "lead": "Works with any assistant that uses MCP.",
  "note": "",
  "actions": [],
  "sections": [
   {
    "h": "The address",
    "p": "",
    "blocks": [
     {
      "code": "https://faberland.online/api/mcp"
     }
    ]
   },
   {
    "h": "Connect it",
    "p": "",
    "blocks": [
     {
      "steps": [
       { "t": "Open your assistant's settings", "b": "Find connectors or MCP servers.", "s": "" },
       { "t": "Add a new one", "b": "Paste the address.", "s": "" },
       { "t": "Ask", "b": "\"What do I need to sell a hoodie?\"", "s": "" }
      ]
     }
    ]
   },
   {
    "h": "What it can do today",
    "p": "",
    "fold": 1,
    "blocks": [
     {
      "rows": [
       [
        "List the worlds",
        "And tell you what is in each one."
       ],
       [
        "List spaces to rent",
        "With size and monthly price."
       ],
       [
        "Explain how to sell",
        "What to send and which measurements to take."
       ],
       [
        "Send our team a message",
        "Only when you ask, with your own name and email."
       ]
      ]
     }
    ]
   },
   {
    "h": "Coming next",
    "p": "",
    "blocks": [
     {
      "cards": [
       { "k": "planned", "s": "Planned", "t": "Send your products", "b": "", "m": "" },
       { "k": "planned", "s": "Planned", "t": "Run the checks", "b": "", "m": "" },
       { "k": "planned", "s": "Planned", "t": "Ask for review", "b": "", "m": "" }
      ]
     },
     {
      "note": "It cannot touch money, see another seller's things, or publish without your yes and ours."
     }
    ]
   }
  ],
  "end": [
   [
    "What to send",
    "sellers"
   ],
   [
    "Questions",
    "faq"
   ]
  ]
 },
 "get-started": {
  "title": "Play",
  "h1": "Put on the headset. Walk in.",
  "lead": "Made for Meta Quest. Two ways in.",
  "note": "",
  "actions": [
   [
    "Download",
    "download"
   ],
   [
    "Create an account",
    "signup"
   ]
  ],
  "sections": [
   {
    "h": "Choose your way",
    "p": "",
    "blocks": [
     {
      "cards": [
       { "k": "now", "s": "In testing", "t": "Your own PC", "b": "By cable or over Wi-Fi.", "m": "Get the Windows version", "a": "download" },
       { "k": "planned", "s": "Planned", "t": "From the cloud", "b": "No gaming PC needed.", "m": "About streaming", "a": "cloud" }
      ]
     }
    ]
   },
   {
    "h": "Your first visit",
    "p": "",
    "blocks": [
     {
      "steps": [
       { "k": "building", "s": "Being built", "t": "Sign in once", "b": "", "m": "" },
       { "k": "building", "s": "Being built", "t": "Pick an avatar", "b": "", "m": "" },
       { "k": "building", "s": "Being built", "t": "Choose your way in", "b": "", "m": "" },
       { "k": "planned", "s": "Planned", "t": "Arrive at the Hub", "b": "", "m": "" },
       { "k": "building", "s": "Being built", "t": "Walk through a portal", "b": "", "m": "" }
      ]
     }
    ]
   },
   {
    "h": "What you need",
    "p": "",
    "fold": 1,
    "blocks": [
     {
      "rows": [
       [
        "Headset",
        "A Meta Quest. Testing uses a Quest 2."
       ],
       [
        "Computer",
        "A Windows PC able to run virtual reality."
       ],
       [
        "Connection",
        "Meta Quest Link by cable, or Air Link over good Wi-Fi."
       ],
       [
        "Controllers",
        "Both Quest controllers."
       ]
      ]
     }
    ]
   }
  ],
  "end": [
   [
    "In the headset",
    "headset"
   ],
   [
    "See the worlds",
    "worlds"
   ],
   [
    "Questions",
    "faq"
   ]
  ]
 },
 "cloud": {
  "title": "Play from the cloud",
  "h1": "No gaming PC? Stream it.",
  "lead": "A strong computer far away runs the city. Your Quest shows it.",
  "note": "Planned. Not open yet.",
  "actions": [
   [
    "Tell me when it opens",
    "contact"
   ],
   [
    "Play on a PC today",
    "get-started"
   ]
  ],
  "sections": [
   {
    "h": "How it will work",
    "p": "",
    "blocks": [
     {
      "steps": [
       { "k": "planned", "s": "Planned", "t": "Open the link", "b": "Nothing to install.", "m": "" },
       { "k": "planned", "s": "Planned", "t": "Sign in", "b": "", "m": "" },
       { "k": "planned", "s": "Planned", "t": "Step in", "b": "", "m": "" },
       { "k": "planned", "s": "Planned", "t": "Stay together", "b": "Same place as friends on a PC.", "m": "" }
      ]
     }
    ]
   },
   {
    "h": "Which way suits you",
    "p": "",
    "blocks": [
     {
      "cards": [
       { "k": "now", "s": "In testing", "t": "Your own PC", "b": "The sharpest picture.", "m": "Get the Windows version", "a": "download" },
       { "k": "planned", "s": "Planned", "t": "From the cloud", "b": "Only a headset and fast Wi-Fi.", "m": "" }
      ]
     }
    ]
   }
  ],
  "end": [
   [
    "How to play",
    "get-started"
   ],
   [
    "In the headset",
    "headset"
   ]
  ]
 },
 "headset": {
  "title": "In the headset",
  "h1": "Made for eyes and hands.",
  "lead": "Look around. Reach out. That is all.",
  "note": "",
  "actions": [],
  "sections": [
   {
    "h": "What you feel",
    "p": "",
    "blocks": [
     {
      "cards": [
       { "k": "building", "s": "Being built", "t": "Hands that show the way", "b": "What you can take lights up.", "m": "" },
       { "k": "building", "s": "Being built", "t": "A small tap", "b": "When you touch or grab.", "m": "" },
       { "k": "planned", "s": "Planned", "t": "Menus where you look", "b": "At a size you can read.", "m": "" },
       { "k": "building", "s": "Being built", "t": "Fly", "b": "Lift off and land on a roof.", "m": "" }
      ]
     }
    ]
   },
   {
    "h": "New to it?",
    "p": "",
    "blocks": [
     {
      "list": [
       "Clear some floor, or sit down.",
       "Walk before you fly.",
       "Take a break if you feel unwell."
      ]
     }
    ]
   }
  ],
  "end": [
   [
    "How to play",
    "get-started"
   ],
   [
    "The cars",
    "cars"
   ]
  ]
 },
 "download": {
  "title": "Download",
  "h1": "Download Faberland.",
  "lead": "For invited testers today. The public version comes later.",
  "note": "",
  "actions": [
   [
    "Tester download",
    "testers"
   ],
   [
    "Ask to be a tester",
    "download"
   ]
  ],
  "sections": [
   {
    "h": "Versions",
    "p": "",
    "blocks": [
     {
      "cards": [
       { "k": "now", "s": "In testing", "t": "Windows PC, for testers", "b": "Needs a password.", "m": "Tester download", "a": "testers" },
       { "k": "planned", "s": "Planned", "t": "Windows PC, for everyone", "b": "", "m": "" },
       { "k": "planned", "s": "Planned", "t": "From the cloud", "b": "Nothing to download.", "m": "About streaming", "a": "cloud" }
      ]
     }
    ]
   },
   {
    "h": "Install on a PC",
    "p": "",
    "fold": 1,
    "blocks": [
     {
      "steps": [
       { "t": "Download", "b": "Enter your password on the tester page and get the file.", "s": "" },
       { "t": "Unpack", "b": "Put the folder somewhere with free space.", "s": "" },
       { "t": "Connect your Quest", "b": "Start Meta Quest Link and put on the headset.", "s": "" },
       { "t": "Start Faberland", "b": "Open the app in the folder, then look into the headset.", "s": "" }
      ]
     },
     {
      "note": "If your invitation gives different steps, follow those."
     }
    ]
   },
   {
    "h": "Ask to be a tester",
    "p": "",
    "blocks": [
     {
      "form": [
       "AboutA questionI want to test FaberlandI want to sellI want to create a worldHelp with my storePartnership or pressReport a problem or take something down",
       "Your name",
       "Your email",
       "Your headset and computer",
       "Leave this empty"
      ],
      "topic": "tester"
     }
    ]
   }
  ],
  "end": [
   [
    "How to play",
    "get-started"
   ],
   [
    "Report a problem",
    "contact"
   ]
  ]
 },
 "how-it-works": {
  "title": "How it works",
  "h1": "How Faberland works.",
  "lead": "Pick any egg to see what it holds.",
  "note": "",
  "actions": [],
  "sections": [
   {
    "h": "Ways in",
    "p": "",
    "blocks": [
     {
      "cards": [
       { "k": "building", "s": "Being built", "t": "Front door", "b": "One sign-in, then you choose your way in.", "m": "How to play", "a": "get-started", "w": 0 },
       { "k": "now", "s": "In testing", "t": "On your own PC", "b": "Your PC runs it, your Quest shows it.", "m": "The Windows version", "a": "download", "w": -1 },
       { "k": "planned", "s": "Planned", "t": "From the cloud", "b": "Streamed to your Quest, with no PC.", "m": "About streaming", "a": "cloud", "w": -2 },
       { "k": "building", "s": "Being built", "t": "One shared world", "b": "Everyone stands in the same place.", "m": "Playing together", "a": "together", "w": -3 }
      ]
     }
    ]
   },
   {
    "h": "The world",
    "p": "",
    "blocks": [
     {
      "cards": [
       { "k": "building", "s": "Being built", "t": "Eighteen eggs", "b": "A different place in each.", "m": "See the worlds", "a": "worlds", "w": 2 },
       { "k": "building", "s": "Being built", "t": "Portals and keys", "b": "Doors, and who may use them.", "m": "About portals", "a": "portals", "w": 1 },
       { "k": "building", "s": "Being built", "t": "Avatars", "b": "Choose who you are.", "m": "About avatars", "a": "avatars", "w": 5 },
       { "k": "planned", "s": "Planned", "t": "Library", "b": "Free books and story time.", "m": "The Library", "a": "worlds-library", "w": 8 },
       { "k": "planned", "s": "Planned", "t": "Museum", "b": "Art at full size.", "m": "The Museum", "a": "worlds-museum", "w": 9 },
       { "k": "planned", "s": "Planned", "t": "Games and riddles", "b": "Starting with the Brass Blade.", "m": "Games", "a": "games", "w": 3 },
       { "k": "planned", "s": "Planned", "t": "Shows and events", "b": "Streamers, tours and a countdown.", "m": "Shows and events", "a": "events", "w": 6 },
       { "k": "planned", "s": "Planned", "t": "Panels you fly into", "b": "A billboard that is a door.", "m": "About portals", "a": "portals", "w": -4 }
      ]
     }
    ]
   },
   {
    "h": "The stores",
    "p": "",
    "blocks": [
     {
      "cards": [
       { "k": "building", "s": "Being built", "t": "Cars", "b": "Sit in, start it, drive it.", "m": "About the cars", "a": "cars", "w": 4 },
       { "k": "building", "s": "Being built", "t": "Clothing", "b": "On your avatar, then at your door.", "m": "About clothing", "a": "clothing", "w": 5 },
       { "k": "planned", "s": "Planned", "t": "Virtual items", "b": "Clothes, paint and furniture.", "m": "Virtual items", "a": "items", "w": 16 },
       { "k": "planned", "s": "Planned", "t": "Sellers and brands", "b": "48 spaces with published prices.", "m": "Sell with us", "a": "sellers", "w": -5 },
       { "k": "planned", "s": "Planned", "t": "An egg of your own", "b": "Try the first part here.", "m": "Design your egg", "a": "eggs", "w": -6 },
       { "k": "later", "s": "Coming later", "t": "Furniture in your room", "b": "Seen through your phone.", "m": "Shop from home", "a": "at-home", "w": 1 },
       { "k": "later", "s": "Coming later", "t": "Groceries", "b": "Brought by a partner.", "m": "Shop from home", "a": "at-home", "w": 7 }
      ]
     }
    ]
   },
   {
    "h": "What keeps it running",
    "p": "",
    "blocks": [
     {
      "cards": [
       { "k": "building", "s": "Being built", "t": "Playing together", "b": "Voice, chat, friends and squads.", "m": "Playing together", "a": "together", "w": 0 },
       { "k": "building", "s": "Being built", "t": "Paying and delivery", "b": "One cart, paid on your phone.", "m": "How paying works", "a": "paying", "w": -5 },
       { "k": "planned", "s": "Planned", "t": "Stores that change by themselves", "b": "New stock with no download.", "m": "For sellers", "a": "sellers", "w": 5 },
       { "k": "building", "s": "Being built", "t": "One account", "b": "Your things, in every egg.", "m": "My account", "a": "account", "w": 1 },
       { "k": "now", "s": "In testing", "t": "Testing", "b": "Invited testers play first.", "m": "Where we are", "a": "progress", "w": -1 },
       { "k": "building", "s": "Being built", "t": "Safe for everyone", "b": "Mute, block and report.", "m": "Safety", "a": "safety", "w": 8 }
      ]
     }
    ]
   }
  ],
  "end": [
   [
    "Where we are",
    "progress"
   ],
   [
    "Questions",
    "faq"
   ]
  ]
 },
 "progress": {
  "title": "Progress",
  "h1": "Where we are.",
  "lead": "No dates until we are sure of them.",
  "note": "",
  "actions": [],
  "sections": [
   {
    "h": "In testing",
    "p": "",
    "blocks": [
     {
      "cards": [
       { "k": "now", "s": "In testing", "t": "Windows version", "b": "", "m": "About the download", "a": "download" },
       { "k": "now", "s": "In testing", "t": "Spaces to rent", "b": "", "m": "See the spaces", "a": "map" }
      ]
     }
    ]
   },
   {
    "h": "Being built",
    "p": "",
    "blocks": [
     {
      "cards": [
       { "k": "building", "s": "Being built", "t": "Front door", "b": "", "m": "How to play", "a": "get-started" },
       { "k": "building", "s": "Being built", "t": "Portals and keys", "b": "", "m": "About portals", "a": "portals" },
       { "k": "building", "s": "Being built", "t": "Cars", "b": "", "m": "About the cars", "a": "cars" },
       { "k": "building", "s": "Being built", "t": "Playing together", "b": "", "m": "Playing together", "a": "together" },
       { "k": "building", "s": "Being built", "t": "Stores and checkout", "b": "", "m": "How paying works", "a": "paying" },
       { "k": "building", "s": "Being built", "t": "Safety tools", "b": "", "m": "Safety", "a": "safety" },
       { "k": "building", "s": "Being built", "t": "AI connection", "b": "", "m": "Use your AI", "a": "connect-ai" }
      ]
     }
    ]
   },
   {
    "h": "Planned",
    "p": "",
    "blocks": [
     {
      "cards": [
       { "k": "planned", "s": "Planned", "t": "The first ten worlds", "b": "", "m": "See the worlds", "a": "worlds" },
       { "k": "planned", "s": "Planned", "t": "Play from the cloud", "b": "", "m": "About streaming", "a": "cloud" },
       { "k": "planned", "s": "Planned", "t": "Seller uploads", "b": "", "m": "For sellers", "a": "sellers" },
       { "k": "planned", "s": "Planned", "t": "Shows and events", "b": "", "m": "Shows and events", "a": "events" },
       { "k": "planned", "s": "Planned", "t": "Games and riddles", "b": "", "m": "Games", "a": "games" },
       { "k": "planned", "s": "Planned", "t": "Virtual items", "b": "", "m": "Virtual items", "a": "items" },
       { "k": "planned", "s": "Planned", "t": "An egg of your own", "b": "", "m": "Try the designer", "a": "eggs" }
      ]
     }
    ]
   },
   {
    "h": "Later",
    "p": "",
    "blocks": [
     {
      "cards": [
       { "k": "later", "s": "Coming later", "t": "Eight more worlds", "b": "", "m": "See them", "a": "worlds" },
       { "k": "later", "s": "Coming later", "t": "Furniture and groceries", "b": "", "m": "Shop from home", "a": "at-home" },
       { "k": "later", "s": "Coming later", "t": "Your own face and moves", "b": "", "m": "About avatars", "a": "avatars" }
      ]
     }
    ]
   }
  ],
  "end": [
   [
    "How it all fits",
    "how-it-works"
   ],
   [
    "Download",
    "download"
   ],
   [
    "Ask us",
    "contact"
   ]
  ]
 },
 "showcase": {
  "title": "Pictures",
  "h1": "What it looks like.",
  "lead": "All of it is still changing.",
  "note": "",
  "actions": [],
  "sections": [
   {
    "h": "The Dealership",
    "p": "",
    "blocks": [
     {
      "pics": "dealership"
     }
    ]
   },
   {
    "h": "The Ever Mall",
    "p": "",
    "blocks": [
     {
      "pics": "ever-mall"
     }
    ]
   },
   {
    "h": "The Fashion District",
    "p": "",
    "blocks": [
     {
      "pics": "fashion-district"
     }
    ]
   },
   {
    "h": "The Library",
    "p": "",
    "blocks": [
     {
      "pics": "library"
     }
    ]
   },
   {
    "h": "The Hub",
    "p": "",
    "blocks": [
     {
      "pics": "hub-plaza"
     }
    ]
   },
   {
    "h": "Room 101",
    "p": "",
    "blocks": [
     {
      "pics": "private-room"
     }
    ]
   },
   {
    "h": "The Desert",
    "p": "",
    "blocks": [
     {
      "pics": "desert"
     }
    ]
   },
   {
    "h": "The City of Brass",
    "p": "",
    "blocks": [
     {
      "pics": "city-of-brass"
     }
    ]
   },
   {
    "h": "Streamer World",
    "p": "",
    "blocks": [
     {
      "pics": "streamer-studio"
     }
    ]
   },
   {
    "h": "The Snow Globe",
    "p": "",
    "blocks": [
     {
      "pics": "christmas-snow-globe"
     }
    ]
   },
   {
    "h": "The Museum",
    "p": "",
    "blocks": [
     {
      "pics": "museum"
     }
    ]
   },
   {
    "h": "The Oak Forest",
    "p": "",
    "blocks": [
     {
      "pics": "oak-forest"
     }
    ]
   },
   {
    "h": "Nine Rings",
    "p": "",
    "blocks": [
     {
      "pics": "shooting-range"
     }
    ]
   },
   {
    "h": "The Garden",
    "p": "",
    "blocks": [
     {
      "pics": "garden"
     }
    ]
   },
   {
    "h": "The Last Second",
    "p": "",
    "blocks": [
     {
      "pics": "new-years-countdown"
     }
    ]
   },
   {
    "h": "Aurora Glass",
    "p": "",
    "blocks": [
     {
      "pics": "aurora-glass"
     }
    ]
   },
   {
    "h": "Sky Falls",
    "p": "",
    "blocks": [
     {
      "pics": "sky-falls"
     }
    ]
   },
   {
    "h": "The Atelier",
    "p": "",
    "blocks": [
     {
      "pics": "the-atelier"
     }
    ]
   },
   {
    "h": "Inside a store",
    "p": "",
    "blocks": [
     {
      "band": "img/store-interior.webp",
      "alt": "Inside a Faberland store, with shirts on display",
      "p": "A room you can walk around in.",
      "a": [
       [
        "About stores",
        "stores"
       ]
      ]
     }
    ]
   },
   {
    "h": "The district from above",
    "p": "",
    "blocks": [
     {
      "band": "img/district-plan.webp",
      "alt": "The shopping district seen from above, with numbered spaces",
      "p": "Spaces on both sides of the central road.",
      "a": [
       [
        "See the spaces",
        "map"
       ]
      ]
     }
    ]
   }
  ],
  "end": [
   [
    "The worlds",
    "worlds"
   ]
  ]
 },
 "company": {
  "title": "Company",
  "h1": "Visser Studio Inc.",
  "lead": "A Montreal technology company, building Faberland since May 2023. Funded entirely by the founders.",
  "note": "Incorporated 21 February 2025.",
  "actions": [],
  "sections": [
   {
    "h": "The team",
    "p": "",
    "blocks": [
     {
      "cards": [
       { "s": "", "t": "Sylla Guillaume Mugabo", "b": "President and CTO.", "m": "" },
       { "s": "", "t": "Vincent Trudel Akotehin", "b": "Secretary and COO.", "m": "" },
       { "s": "", "t": "Cisse Mugabo", "b": "Financial strategy and planning.", "m": "" }
      ]
     }
    ]
   }
  ],
  "end": [
   [
    "Partnership or press",
    "contact"
   ],
   [
    "Contact us",
    "contact"
   ]
  ]
 },
 "faq": {
  "title": "Questions",
  "h1": "Questions.",
  "lead": "",
  "note": "",
  "actions": [],
  "sections": [
   {
    "h": "Visiting",
    "p": "",
    "blocks": [
     {
      "rows": [
       [
        "What is Faberland?",
        "A virtual world with places to explore and stores to walk into, built by Visser Studio Inc. in Montreal."
       ],
       [
        "What do I need?",
        "A Meta Quest. Testing today also needs a Windows PC, connected by Link cable or Air Link."
       ],
       [
        "Do I need a gaming PC?",
        "For now, yes. Streaming it from the cloud to a Quest with no PC is planned."
       ],
       [
        "Can I use it on a computer screen?",
        "No. It is made for a headset."
       ],
       [
        "Can I visit with friends?",
        "Yes. Shared visits are being tested with up to four people."
       ],
       [
        "Someone is bothering me.",
        "Mute or block them, then report them. The safety page explains how."
       ]
      ]
     }
    ]
   },
   {
    "h": "Your account",
    "p": "",
    "blocks": [
     {
      "rows": [
       [
        "Is there a password?",
        "No. We email you a code each time you log in."
       ],
       [
        "The code did not arrive.",
        "Check your junk folder, wait a minute, then ask for a new one."
       ],
       [
        "How do I delete my account?",
        "Send us a message from the contact page."
       ]
      ]
     }
    ]
   },
   {
    "h": "Clothing",
    "p": "",
    "blocks": [
     {
      "rows": [
       [
        "Do I need an account to buy?",
        "No. With one, your orders also show in your account."
       ],
       [
        "Can I return something?",
        "If it arrives damaged or wrong, yes: write to us within 30 days. Pieces are made to order, so we cannot swap a size."
       ],
       [
        "Where is my order?",
        "On the order page you saw after paying."
       ],
       [
        "Can my avatar wear it too?",
        "That is the plan: buy the real piece and your avatar gets the same one."
       ]
      ]
     }
    ]
   },
   {
    "h": "Renting and selling",
    "p": "",
    "blocks": [
     {
      "rows": [
       [
        "What does a space cost?",
        "From $53 to $95 a month, shown on each space."
       ],
       [
        "Can I upload products now?",
        "Not yet. The sellers page shows what to get ready."
       ],
       [
        "What if I have no 3D model of my clothing?",
        "Send accurate measurements and photos. We rebuild it, and you approve it."
       ],
       [
        "Can my AI do the uploading?",
        "Not yet. Today it can answer questions and send us a message."
       ]
      ]
     }
    ]
   },
   {
    "h": "Testing",
    "p": "",
    "blocks": [
     {
      "rows": [
       [
        "How do I join?",
        "Testing is by invitation. Ask on the download page."
       ],
       [
        "I was sent a password.",
        "Open the tester page and enter it to download the test version."
       ]
      ]
     }
    ]
   }
  ],
  "end": [
   [
    "Ask something else",
    "contact"
   ]
  ]
 },
 "safety": {
  "title": "Safety",
  "h1": "You decide who gets close.",
  "lead": "Your tools, and our rules.",
  "note": "",
  "actions": [
   [
    "Report a problem",
    "contact"
   ]
  ],
  "sections": [
   {
    "h": "In the moment",
    "p": "",
    "blocks": [
     {
      "cards": [
       { "k": "building", "s": "Being built", "t": "Mute", "b": "You no longer hear them.", "m": "" },
       { "k": "building", "s": "Being built", "t": "Block", "b": "They cannot reach you.", "m": "" },
       { "k": "building", "s": "Being built", "t": "Report", "b": "It goes to our team.", "m": "" },
       { "k": "building", "s": "Being built", "t": "Leave", "b": "Your room is one step away.", "m": "Portals and keys", "a": "portals" }
      ]
     }
    ]
   },
   {
    "h": "The rules",
    "p": "",
    "blocks": [
     {
      "list": [
       "Treat people the way you would face to face.",
       "No harassment, no hate and no threats.",
       "Nothing sexual, and nothing aimed at children.",
       "Do not pretend to be someone else.",
       "Sell only what you have the right to sell."
      ]
     },
     {
      "note": "We can remove content and end access for people who break them."
     }
    ]
   },
   {
    "h": "Before we open to everyone",
    "p": "",
    "blocks": [
     {
      "cards": [
       { "k": "planned", "s": "Planned", "t": "People who watch over it", "b": "", "m": "" },
       { "k": "planned", "s": "Planned", "t": "An age rating", "b": "", "m": "" },
       { "k": "planned", "s": "Planned", "t": "Full terms", "b": "Reviewed by a lawyer.", "m": "The terms today", "a": "terms" }
      ]
     }
    ]
   }
  ],
  "end": [
   [
    "Report a problem",
    "contact"
   ],
   [
    "Privacy",
    "privacy"
   ]
  ]
 },
 "terms": {
  "title": "Terms",
  "h1": "Terms.",
  "lead": "A plain summary while Faberland is in testing.",
  "note": "These terms will be reviewed by a lawyer and replaced before public launch.",
  "actions": [],
  "sections": [
   {
    "h": "Using Faberland",
    "p": "",
    "blocks": [
     {
      "list": [
       "Faberland is run by Visser Studio Inc., in Montreal.",
       "It is in testing. Features can change, stop or be removed.",
       "Test versions are for invited testers. Do not share your password or the file.",
       "Be respectful to other visitors. We can remove content or end access for abuse."
      ]
     }
    ]
   },
   {
    "h": "Renting a space",
    "p": "",
    "blocks": [
     {
      "list": [
       "Spaces are rented at the price and term shown at checkout.",
       "A rental is one payment for 30, 90 or 365 days. It does not renew by itself.",
       "Spaces remain the property of Visser Studio Inc. A rental gives the right to use one for the term."
      ]
     }
    ]
   },
   {
    "h": "Buying clothing",
    "p": "",
    "blocks": [
     {
      "list": [
       "Visser Studio Inc. sells the clothing. A print partner makes and sends it.",
       "The price shown before you pay includes delivery. It is in US dollars.",
       "Each piece is made for you, so it cannot be returned because you changed your mind or chose the wrong size, unless the law where you live says otherwise.",
       "If a piece arrives damaged or wrong, write to us within 30 days of delivery with a photo. We replace it or refund it.",
       "If a parcel does not arrive, write to us and we look into it with the print shop."
      ]
     }
    ]
   },
   {
    "h": "Selling and creating",
    "p": "",
    "blocks": [
     {
      "list": [
       "Only send things you have the right to use and sell.",
       "Seller terms, fees and payouts will be published before selling opens."
      ]
     }
    ]
   }
  ],
  "end": [
   [
    "Privacy",
    "privacy"
   ],
   [
    "Report a problem",
    "contact"
   ]
  ]
 },
 "privacy": {
  "title": "Privacy",
  "h1": "Privacy.",
  "lead": "We collect what we need to run the site and nothing to sell on.",
  "note": "This page will be reviewed by a lawyer before public launch.",
  "actions": [],
  "sections": [
   {
    "h": "What we collect",
    "p": "",
    "blocks": [
     {
      "rows": [
       [
        "Messages you send",
        "Your name, email, subject and message, from the contact forms or your AI assistant. Kept up to 12 months."
       ],
       [
        "Your account",
        "Your email and name, so you can sign in. Held by our sign-in provider, Supabase."
       ],
       [
        "Rentals and payments",
        "Your email, the space and the length of the rental. Stripe handles the payment details."
       ],
       [
        "Clothing orders",
        "What you bought, your email and the country. Stripe keeps your name, address and payment details. Printify, which prints and sends the clothing, gets your name, email and address. Pictures in the shop load from Printify."
       ],
       [
        "Visits",
        "Anonymous page and speed statistics from Vercel, our host."
       ],
       [
        "Abuse protection",
        "A scrambled form of your network address, for about 15 minutes, to limit repeated tries."
       ]
      ]
     }
    ]
   },
   {
    "h": "Your choices",
    "p": "",
    "blocks": [
     {
      "rows": [
       [
        "See or delete",
        "Ask us for a copy of what we hold about you, or to delete it, from the contact page."
       ],
       [
        "Selling your data",
        "We do not sell personal data."
       ]
      ]
     }
    ]
   }
  ],
  "end": [
   [
    "Cookies",
    "cookies"
   ],
   [
    "Contact",
    "contact"
   ]
  ]
 },
 "cookies": {
  "title": "Cookies",
  "h1": "Cookies.",
  "lead": "We use only the cookies needed to sign you in and keep a payment going.",
  "note": "",
  "actions": [],
  "sections": [
   {
    "h": "What is stored",
    "p": "",
    "blocks": [
     {
      "rows": [
       [
        "Signing in",
        "Keeps you logged in, for up to 30 days, or until you log out."
       ],
       [
        "Tester page",
        "Remembers that you entered the password, for 12 hours."
       ],
       [
        "Graphics",
        "Your browser remembers if you chose lighter graphics."
       ],
       [
        "Statistics",
        "Vercel's page statistics work without cookies."
       ]
      ]
     }
    ]
   }
  ],
  "end": [
   [
    "Privacy",
    "privacy"
   ]
  ]
 },
 "contact": {
  "title": "Contact",
  "h1": "Contact us.",
  "lead": "We answer by email.",
  "note": "",
  "actions": [],
  "sections": [],
  "end": []
 },
 "signup": {
  "title": "Sign up",
  "h1": "Create your account.",
  "lead": "For the website, the worlds and your store.",
  "note": "",
  "actions": [],
  "sections": [],
  "end": []
 },
 "login": {
  "title": "Log in",
  "h1": "Log in.",
  "lead": "We email you a code.",
  "note": "",
  "actions": [],
  "sections": [],
  "end": []
 },
 "account": {
  "title": "My account (sample)",
  "h1": "Hello, Alex.",
  "lead": "Signed in as sample@example.com.",
  "note": "This is a sample account, to show the page.",
  "actions": [],
  "sections": [
   {
    "h": "Your Faberland",
    "p": "",
    "blocks": [
     {
      "cards": [
       { "k": "planned", "s": "Planned", "t": "Your avatar", "b": "", "m": "About avatars", "a": "avatars" },
       { "k": "planned", "s": "Planned", "t": "Your things", "b": "", "m": "Virtual items", "a": "items" },
       { "k": "planned", "s": "Planned", "t": "Your rooms and keys", "b": "", "m": "Portals and keys", "a": "portals" },
       { "k": "planned", "s": "Planned", "t": "Your garage", "b": "", "m": "About the cars", "a": "cars" },
       { "k": "planned", "s": "Planned", "t": "Your friends", "b": "", "m": "Playing together", "a": "together" },
       { "k": "planned", "s": "Planned", "t": "Your worlds", "b": "", "m": "Create a world", "a": "creators" }
      ]
     }
    ]
   },
   {
    "h": "From here",
    "p": "",
    "blocks": [
     {
      "cards": [
       { "s": "", "t": "Play", "b": "", "m": "How to play", "a": "get-started" },
       { "s": "", "t": "Download", "b": "", "m": "Tester page", "a": "testers" },
       { "s": "", "t": "Shop", "b": "", "m": "Open the shop", "a": "shop" },
       { "s": "", "t": "Sell", "b": "", "m": "For sellers", "a": "sellers" },
       { "s": "", "t": "Your AI", "b": "", "m": "Set it up", "a": "connect-ai" },
       { "s": "", "t": "Help", "b": "", "m": "Write to us", "a": "contact" }
      ]
     }
    ]
   }
  ],
  "end": []
 },
 "map": {
  "title": "Spaces, seen from above",
  "h1": "Spaces to rent",
  "lead": "Tap a number to see its size and monthly price. This is a first plan of the shopping street.",
  "note": "",
  "actions": [
   [
    "List of spaces",
    "spaces"
   ]
  ],
  "sections": [],
  "end": []
 },
 "testers": {
  "title": "Testers: password",
  "h1": "Tester access.",
  "lead": "Enter the password you were sent.",
  "note": "",
  "actions": [],
  "sections": [],
  "end": []
 }
}
export const PLOTS = {"1": [65, "Market", "Medium", 1], "2": [58, "Market", "Medium", 1], "3": [72, "Market", "Medium", 1], "4": [55, "Market", "Medium", 0], "5": [68, "Market", "Medium", 1], "6": [62, "Market", "Medium", 1], "7": [59, "Market", "Medium", 0], "8": [75, "Market", "Medium", 1], "9": [53, "Market", "Medium", 1], "10": [70, "Market", "Medium", 1], "11": [64, "Market", "Medium", 1], "12": [57, "Market", "Medium", 1], "13": [73, "Central", "Small", 1], "14": [56, "Central", "Small", 1], "15": [69, "Central", "Small", 1], "16": [78, "Central", "Small", 1], "17": [71, "Central", "Small", 1], "18": [80, "Central", "Small", 1], "19": [67, "Central", "Small", 1], "20": [76, "Central", "Small", 1], "21": [74, "Central", "Small", 0], "22": [79, "Central", "Small", 1], "23": [81, "Central", "Small", 0], "24": [66, "Central", "Large", 1], "25": [77, "Central", "Large", 1], "26": [72, "Central", "Large", 1], "27": [75, "Central", "Large", 1], "28": [82, "Central", "Large", 1], "29": [65, "Arts", "Small", 1], "30": [78, "Arts", "Small", 0], "31": [85, "Arts", "Medium", 1], "32": [88, "Arts", "Small", 1], "33": [90, "Arts", "Medium", 1], "34": [83, "Arts", "Small", 1], "35": [87, "Arts", "Medium", 1], "36": [84, "Arts", "Small", 1], "37": [89, "Arts", "Medium", 1], "38": [92, "Arts", "Small", 1], "39": [82, "Arts", "Small", 1], "40": [86, "Arts", "Small", 1], "41": [85, "Arts", "Small", 0], "42": [88, "Arts", "Small", 1], "43": [91, "Arts", "Small", 1], "44": [84, "Arts", "Medium", 1], "45": [87, "Arts", "Small", 1], "46": [83, "Arts", "Medium", 1], "47": [89, "Arts", "Small", 1], "48": [95, "Arts", "Small", 1]}
