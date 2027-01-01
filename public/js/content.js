// Page text. Edit here.
export const pathOf = id => id === 'home' ? '/' : id.startsWith('worlds-') ? '/worlds/' + id.slice(7) : '/' + id
export const idOf = path => path.replace(/^\/+|\/+$/g, '').replace(/^worlds\//, 'worlds-') || 'home'
// Pages that became part of another one. Their old addresses still work.
export const MOVED = {"portals":"hub","avatars":"experiences","together":"experiences","games":"experiences","events":"experiences","spaces":"map","clothing":"shop","items":"stores","at-home":"stores","paying":"shop","cloud":"get-started","headset":"get-started","download":"get-started","progress":"how-it-works","faq":"contact","cookies":"privacy"}
// What the browser tab and search results call each page. The heading on the page itself is its h1.
const TITLES = {worlds: 'Eighteen virtual reality worlds', experiences: 'Things to do in a VR city', stores: 'Virtual stores you walk into', shop: 'Clothing shop', cars: 'Virtual cars to start and drive', sellers: 'Sell your products in VR', creators: 'Build your own VR world', 'connect-ai': 'Connect your AI assistant by MCP', 'get-started': 'How to play on Meta Quest', showcase: 'Pictures of the worlds', company: 'Visser Studio Inc., Montreal', safety: 'Safety, blocking and reporting', map: 'Virtual store spaces to rent', hub: 'The Hub and its seventeen portals', privacy: 'Privacy and cookies', contact: 'Contact, questions and answers'}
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
    "h": "All of them",
    "p": "",
    "blocks": [
     {
      "cards": [
       {
        "k": "planned",
        "s": "Planned",
        "t": "The Hub",
        "b": "Where everyone arrives.",
        "m": "",
        "a": "worlds-hub-plaza",
        "pic": "hub-plaza"
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "Room 101",
        "b": "A room that is yours.",
        "m": "",
        "a": "worlds-private-room",
        "pic": "private-room"
       },
       {
        "k": "building",
        "s": "Being built",
        "t": "The Desert",
        "b": "The driving world.",
        "m": "",
        "a": "worlds-desert",
        "pic": "desert"
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "The City of Brass",
        "b": "A city of riddles.",
        "m": "",
        "a": "worlds-city-of-brass",
        "pic": "city-of-brass"
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "The Dealership",
        "b": "Used and classic cars.",
        "m": "",
        "a": "worlds-dealership",
        "pic": "dealership"
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "The Fashion District",
        "b": "Clothes and brand stores.",
        "m": "",
        "a": "worlds-fashion-district",
        "pic": "fashion-district"
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "Streamer World",
        "b": "Broadcast from inside.",
        "m": "",
        "a": "worlds-streamer-studio",
        "pic": "streamer-studio"
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "The Snow Globe",
        "b": "A winter market in a globe.",
        "m": "",
        "a": "worlds-christmas-snow-globe",
        "pic": "christmas-snow-globe"
       },
       {
        "k": "building",
        "s": "Being built",
        "t": "The Library",
        "b": "Free books, read together.",
        "m": "",
        "a": "worlds-library",
        "pic": "library"
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "The Museum",
        "b": "Art at full size.",
        "m": "",
        "a": "worlds-museum",
        "pic": "museum"
       },
       {
        "k": "later",
        "s": "Coming later",
        "t": "The Oak Forest",
        "b": "A quiet road through the trees.",
        "m": "",
        "a": "worlds-oak-forest",
        "pic": "oak-forest"
       },
       {
        "k": "later",
        "s": "Coming later",
        "t": "Nine Rings",
        "b": "Lanes, targets and a score.",
        "m": "",
        "a": "worlds-shooting-range",
        "pic": "shooting-range"
       },
       {
        "k": "later",
        "s": "Coming later",
        "t": "The Garden",
        "b": "Classes and calm by the water.",
        "m": "",
        "a": "worlds-garden",
        "pic": "garden"
       },
       {
        "k": "later",
        "s": "Coming later",
        "t": "The Last Second",
        "b": "Midnight, all together.",
        "m": "",
        "a": "worlds-new-years-countdown",
        "pic": "new-years-countdown"
       },
       {
        "k": "later",
        "s": "Coming later",
        "t": "Aurora Glass",
        "b": "Ice towers under northern lights.",
        "m": "",
        "a": "worlds-aurora-glass",
        "pic": "aurora-glass"
       },
       {
        "k": "later",
        "s": "Coming later",
        "t": "Sky Falls",
        "b": "Islands that pour into the clouds.",
        "m": "",
        "a": "worlds-sky-falls",
        "pic": "sky-falls"
       },
       {
        "k": "later",
        "s": "Coming later",
        "t": "The Atelier",
        "b": "A clockwork workshop inside an egg.",
        "m": "",
        "a": "worlds-the-atelier",
        "pic": "the-atelier"
       },
       {
        "k": "later",
        "s": "Coming later",
        "t": "The Ever Mall",
        "b": "A mall with no last floor.",
        "m": "",
        "a": "worlds-ever-mall",
        "pic": "ever-mall"
       }
      ]
     }
    ]
   }
  ],
  "end": []
 },
 "hub": {
  "title": "The Hub and its portals",
  "h1": "One Hub. Seventeen portals.",
  "lead": "Every world has a door here. Pick one.",
  "note": "",
  "actions": [],
  "sections": [
   {
    "h": "Who may come in?",
    "p": "",
    "blocks": [
     {
      "demo": "keys"
     }
    ]
   }
  ],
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
  "lead": "Pick one. You land in the spot.",
  "note": "",
  "actions": [],
  "sections": [
   {
    "h": "Play",
    "p": "",
    "blocks": [
     {
      "cards": [
       {
        "k": "building",
        "s": "Being built",
        "t": "Drive the hairpins",
        "b": "",
        "m": "",
        "a": "worlds-desert",
        "pic": "desert",
        "spot": 1
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "Solve a riddle",
        "b": "",
        "m": "",
        "a": "worlds-city-of-brass",
        "pic": "city-of-brass",
        "spot": 1
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "Skate",
        "b": "",
        "m": "",
        "a": "worlds-christmas-snow-globe",
        "pic": "christmas-snow-globe",
        "spot": 2
       },
       {
        "k": "later",
        "s": "Coming later",
        "t": "Take aim",
        "b": "",
        "m": "",
        "a": "worlds-shooting-range",
        "pic": "shooting-range",
        "spot": 0
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "Argue about markets",
        "b": "A loud floor with no real trades.",
        "m": "",
        "a": "worlds-hub-plaza",
        "pic": "hub-plaza",
        "spot": 2
       },
       {
        "k": "later",
        "s": "Coming later",
        "t": "Watch the clock heart",
        "b": "",
        "m": "",
        "a": "worlds-the-atelier",
        "pic": "the-atelier",
        "spot": 1
       }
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
       {
        "k": "planned",
        "s": "Planned",
        "t": "Watch a show",
        "b": "",
        "m": "",
        "a": "worlds-streamer-studio",
        "pic": "streamer-studio",
        "spot": 0
       },
       {
        "k": "later",
        "s": "Coming later",
        "t": "Count to midnight",
        "b": "",
        "m": "",
        "a": "worlds-new-years-countdown",
        "pic": "new-years-countdown",
        "spot": 0
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "Your own room",
        "b": "",
        "m": "",
        "a": "worlds-private-room",
        "pic": "private-room",
        "spot": 1
       }
      ]
     }
    ]
   },
   {
    "h": "Slow down",
    "p": "",
    "blocks": [
     {
      "cards": [
       {
        "k": "building",
        "s": "Being built",
        "t": "Read a book",
        "b": "",
        "m": "",
        "a": "worlds-library",
        "pic": "library",
        "spot": 0
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "See the art",
        "b": "",
        "m": "",
        "a": "worlds-museum",
        "pic": "museum",
        "spot": 0
       },
       {
        "k": "later",
        "s": "Coming later",
        "t": "Walk in the trees",
        "b": "",
        "m": "",
        "a": "worlds-oak-forest",
        "pic": "oak-forest",
        "spot": 1
       },
       {
        "k": "later",
        "s": "Coming later",
        "t": "Stretch",
        "b": "",
        "m": "",
        "a": "worlds-garden",
        "pic": "garden",
        "spot": 0
       },
       {
        "k": "later",
        "s": "Coming later",
        "t": "Watch the sky",
        "b": "",
        "m": "",
        "a": "worlds-aurora-glass",
        "pic": "aurora-glass",
        "spot": 2
       },
       {
        "k": "later",
        "s": "Coming later",
        "t": "Cross a waterfall",
        "b": "",
        "m": "",
        "a": "worlds-sky-falls",
        "pic": "sky-falls",
        "spot": 2
       }
      ]
     }
    ]
   },
   {
    "h": "With friends",
    "p": "",
    "blocks": [
     {
      "cards": [
       {
        "k": "building",
        "s": "Being built",
        "t": "Voice",
        "b": "People near you sound near.",
        "m": "",
        "i": "voice"
       },
       {
        "k": "building",
        "s": "Being built",
        "t": "Chat",
        "b": "When you would rather type.",
        "m": "",
        "i": "chat"
       },
       {
        "k": "building",
        "s": "Being built",
        "t": "Squads",
        "b": "Up to six. Split up, then rejoin.",
        "m": "",
        "i": "group"
       },
       {
        "k": "building",
        "s": "Being built",
        "t": "Your avatar",
        "b": "One you, in every world.",
        "m": "",
        "i": "person"
       },
       {
        "k": "building",
        "s": "Being built",
        "t": "Guests",
        "b": "Let friends into your room.",
        "m": "",
        "i": "key"
       },
       {
        "k": "building",
        "s": "Being built",
        "t": "Mute and block",
        "b": "You decide who you hear.",
        "m": "",
        "i": "mute"
       }
      ]
     },
     {
      "note": "Tested with up to four people so far."
     }
    ]
   }
  ],
  "end": []
 },
 "stores": {
  "title": "Stores",
  "h1": "Stores you walk into.",
  "lead": "",
  "note": "Rented stores cannot take payments yet.",
  "actions": [],
  "sections": [
   {
    "h": "Look around",
    "p": "",
    "blocks": [
     {
      "cards": [
       {
        "k": "building",
        "s": "Being built",
        "t": "Clothing",
        "b": "Our own line, printed to order.",
        "m": "",
        "a": "shop",
        "pic": "fashion-district"
       },
       {
        "k": "building",
        "s": "Being built",
        "t": "Cars",
        "b": "Sit in, start it, drive it.",
        "m": "",
        "a": "cars",
        "pic": "dealership"
       },
       {
        "k": "",
        "s": "",
        "t": "Spaces to rent",
        "b": "48 spaces, from $53 a month.",
        "m": "",
        "a": "map",
        "pic": "ever-mall"
       },
       {
        "k": "",
        "s": "",
        "t": "Sell with us",
        "b": "Send it, see it, approve it.",
        "m": "",
        "a": "sellers",
        "pic": "the-atelier"
       }
      ]
     }
    ]
   },
   {
    "h": "On the way",
    "p": "",
    "blocks": [
     {
      "cards": [
       {
        "k": "building",
        "s": "Being built",
        "t": "Pay on your phone",
        "b": "Scan a code in the headset, pay on a Stripe page.",
        "m": "",
        "i": "phone"
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "Try it on",
        "b": "Your avatar wears it first.",
        "m": "",
        "i": "shirt"
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "Virtual items",
        "b": "Outfits, car paint, things for your room.",
        "m": "",
        "i": "gift"
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "Two in one",
        "b": "Buy the hoodie, your avatar gets one too.",
        "m": "",
        "i": "pair"
       },
       {
        "k": "later",
        "s": "Coming later",
        "t": "Furniture",
        "b": "Stand next to the sofa in your own room before you buy it.",
        "m": "",
        "i": "sofa"
       },
       {
        "k": "later",
        "s": "Coming later",
        "t": "Groceries",
        "b": "Fill a basket by hand. A partner store packs it.",
        "m": "",
        "i": "basket"
       }
      ]
     }
    ]
   }
  ],
  "end": []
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
       {
        "t": "Pick a piece",
        "b": "Colour and size.",
        "s": ""
       },
       {
        "t": "Pay on Stripe",
        "b": "Full price first, delivery included.",
        "s": ""
       },
       {
        "t": "We print it",
        "b": "",
        "s": ""
       },
       {
        "t": "Follow it home",
        "b": "On your order page.",
        "s": ""
       }
      ]
     }
    ]
   },
   {
    "h": "Sizes, returns and delivery",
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
       ],
       [
        "Delivery",
        "You see the full price before you pay, delivery included. A print shop makes and sends each piece."
       ],
       [
        "Your card",
        "Stripe handles it. We never see the number."
       ]
      ]
     }
    ]
   }
  ],
  "end": [
   [
    "Look inside the store",
    "worlds-fashion-district"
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
 "cars": {
  "title": "Cars",
  "h1": "Get in and start it.",
  "lead": "",
  "note": "Being built now. The list of cars can change.",
  "actions": [],
  "sections": [
   {
    "h": "Where you drive",
    "p": "",
    "blocks": [
     {
      "cards": [
       {
        "k": "building",
        "s": "Being built",
        "t": "The Desert loop",
        "b": "",
        "m": "",
        "a": "worlds-desert",
        "pic": "desert",
        "spot": 1
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "The Dealership",
        "b": "",
        "m": "",
        "a": "worlds-dealership",
        "pic": "dealership",
        "spot": 1
       },
       {
        "k": "later",
        "s": "Coming later",
        "t": "The forest road",
        "b": "",
        "m": "",
        "a": "worlds-oak-forest",
        "pic": "oak-forest",
        "spot": 1
       }
      ]
     }
    ]
   },
   {
    "h": "In the car",
    "p": "",
    "blocks": [
     {
      "cards": [
       {
        "k": "building",
        "s": "Being built",
        "t": "Every door opens",
        "b": "Walk around it first.",
        "m": "",
        "i": "door"
       },
       {
        "k": "building",
        "s": "Being built",
        "t": "Start it",
        "b": "The gauges come alive.",
        "m": "",
        "i": "power"
       },
       {
        "k": "building",
        "s": "Being built",
        "t": "Hear it",
        "b": "Every car has its own sound.",
        "m": "",
        "i": "voice"
       },
       {
        "k": "building",
        "s": "Being built",
        "t": "Change gear",
        "b": "Stick or paddles.",
        "m": "",
        "i": "gear"
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "Paint it",
        "b": "Another colour, same light.",
        "m": "",
        "i": "brush"
       },
       {
        "k": "building",
        "s": "Being built",
        "t": "Your garage",
        "b": "Saved for next time.",
        "m": "",
        "i": "home"
       }
      ]
     }
    ]
   }
  ],
  "end": [
   [
    "Sell cars with us",
    "contact"
   ]
  ]
 },
 "map": {
  "title": "Spaces to rent",
  "h1": "Spaces to rent",
  "lead": "Tap a number to see its size and monthly price.",
  "note": "In testing. Rentals run in test mode until launch.",
  "actions": [],
  "sections": [
   {
    "h": "What you get",
    "p": "",
    "blocks": [
     {
      "cards": [
       {
        "k": "",
        "s": "",
        "t": "A room of your own",
        "b": "Bigger inside than outside, if you like.",
        "m": "",
        "i": "home"
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "Redesigns",
        "b": "Send a Blender file for a new season.",
        "m": "",
        "i": "brush"
       },
       {
        "k": "",
        "s": "",
        "t": "No building costs",
        "b": "No power, no cleaning, no closing time.",
        "m": "",
        "i": "coin"
       }
      ]
     }
    ]
   }
  ],
  "end": [
   [
    "Sell with us",
    "sellers"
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
    "Tell us what you sell",
    "sellers"
   ],
   [
    "See the spaces",
    "map"
   ]
  ],
  "sections": [
   {
    "h": "From your files to your store",
    "p": "",
    "blocks": [
     {
      "steps": [
       {
        "t": "Send",
        "b": "Files or measurements.",
        "s": ""
       },
       {
        "t": "Checks",
        "b": "",
        "s": ""
       },
       {
        "t": "Build",
        "b": "We bring your design in.",
        "s": ""
       },
       {
        "t": "Your approval",
        "b": "Nothing sells until you say yes.",
        "s": ""
       },
       {
        "t": "Our review",
        "b": "Rights and content.",
        "s": ""
       },
       {
        "t": "On sale",
        "b": "",
        "s": ""
       }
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
       {
        "k": "planned",
        "s": "Planned",
        "t": "Change while open",
        "b": "No restart, people stay inside.",
        "m": "",
        "i": "swap"
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "Be seen from the street",
        "b": "A panel can be a portal to you.",
        "m": "",
        "i": "portal"
       },
       {
        "k": "building",
        "s": "Being built",
        "t": "Sell for real",
        "b": "Visitors pay on their phone.",
        "m": "",
        "i": "phone"
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "Hold an event",
        "b": "Open a collection with a crowd.",
        "m": "",
        "i": "stage"
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "Get paid directly",
        "b": "Less a share for Faberland, published before selling opens.",
        "m": "",
        "i": "coin"
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "Redesign it",
        "b": "Every version is kept. The last one can be put back.",
        "m": "",
        "i": "brush"
       }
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
  "end": []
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
       {
        "k": "building",
        "s": "Being built",
        "t": "The shell",
        "b": "Your design, for real.",
        "m": ""
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "The land",
        "b": "A place to fill.",
        "m": ""
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "The door",
        "b": "You choose who comes in.",
        "m": ""
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "The day and the night",
        "b": "It opens by morning.",
        "m": ""
       }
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
       {
        "t": "Pick an egg",
        "b": "Try it today.",
        "s": ""
       },
       {
        "t": "Name it",
        "b": "",
        "s": ""
       },
       {
        "t": "Choose who enters",
        "b": "Everyone, a list, a key or renters.",
        "s": ""
       },
       {
        "t": "Place your pieces",
        "b": "From an approved kit.",
        "s": ""
       },
       {
        "t": "Preview",
        "b": "Walk through it alone.",
        "s": ""
       },
       {
        "t": "Publish",
        "b": "After our review.",
        "s": ""
       }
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
  "end": []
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
       {
        "t": "Open your assistant's settings",
        "b": "Find connectors or MCP servers.",
        "s": ""
       },
       {
        "t": "Add a new one",
        "b": "Paste the address.",
        "s": ""
       },
       {
        "t": "Ask",
        "b": "\"What do I need to sell a hoodie?\"",
        "s": ""
       }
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
   ]
  ]
 },
 "get-started": {
  "title": "Play",
  "h1": "Put on the headset. Walk in.",
  "lead": "Made for Meta Quest. Opens July 1, 2027, at 11:11 AM, Montreal time.",
  "note": "",
  "actions": [
   [
    "Tester download",
    "testers"
   ],
   [
    "Ask to test",
    "get-started"
   ]
  ],
  "sections": [
   {
    "h": "Three ways in",
    "p": "",
    "blocks": [
     {
      "cards": [
       {
        "k": "now",
        "s": "In testing",
        "t": "Your own PC",
        "b": "By cable or over Wi-Fi. The sharpest picture.",
        "m": "",
        "i": "pc"
       },
       {
        "k": "now",
        "s": "In testing",
        "t": "This website, in VR",
        "b": "Open this page in your headset's browser, then press Enter VR.",
        "m": "",
        "i": "headset"
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "From the cloud",
        "b": "A strong computer far away runs the city. Your Quest shows it. Not open yet.",
        "m": "",
        "i": "cloud"
       }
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
   },
   {
    "h": "Install on a PC",
    "p": "",
    "fold": 1,
    "blocks": [
     {
      "steps": [
       {
        "t": "Download",
        "b": "Enter your password on the tester page and get the file.",
        "s": ""
       },
       {
        "t": "Unpack",
        "b": "Put the folder somewhere with free space.",
        "s": ""
       },
       {
        "t": "Connect your Quest",
        "b": "Start Meta Quest Link and put on the headset.",
        "s": ""
       },
       {
        "t": "Start Faberland",
        "b": "Open the app in the folder, then look into the headset.",
        "s": ""
       }
      ]
     },
     {
      "note": "If your invitation gives different steps, follow those."
     }
    ]
   },
   {
    "h": "Your first visit",
    "p": "",
    "blocks": [
     {
      "steps": [
       {
        "k": "building",
        "s": "Being built",
        "t": "Sign in once",
        "b": "",
        "m": ""
       },
       {
        "k": "building",
        "s": "Being built",
        "t": "Pick an avatar",
        "b": "",
        "m": ""
       },
       {
        "k": "building",
        "s": "Being built",
        "t": "Choose your way in",
        "b": "",
        "m": ""
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "Arrive at the Hub",
        "b": "",
        "m": ""
       },
       {
        "k": "building",
        "s": "Being built",
        "t": "Walk through a portal",
        "b": "",
        "m": ""
       }
      ]
     }
    ]
   },
   {
    "h": "New to virtual reality?",
    "p": "",
    "fold": 1,
    "blocks": [
     {
      "list": [
       "Clear some floor, or sit down.",
       "Walk before you fly.",
       "Take a break if you feel unwell."
      ]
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
  "end": []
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
       {
        "k": "building",
        "s": "Being built",
        "t": "Front door",
        "b": "One sign-in, then you choose your way in.",
        "m": "How to play",
        "a": "get-started",
        "w": 0
       },
       {
        "k": "now",
        "s": "In testing",
        "t": "On your own PC",
        "b": "Your PC runs it, your Quest shows it.",
        "m": "The Windows version",
        "a": "get-started",
        "w": -1
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "From the cloud",
        "b": "Streamed to your Quest, with no PC.",
        "m": "About streaming",
        "a": "get-started",
        "w": -2
       },
       {
        "k": "building",
        "s": "Being built",
        "t": "One shared world",
        "b": "Everyone stands in the same place.",
        "m": "Playing together",
        "a": "experiences",
        "w": -3
       }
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
       {
        "k": "building",
        "s": "Being built",
        "t": "Eighteen eggs",
        "b": "A different place in each.",
        "m": "See the worlds",
        "a": "worlds",
        "w": 2
       },
       {
        "k": "building",
        "s": "Being built",
        "t": "Portals and keys",
        "b": "Doors, and who may use them.",
        "m": "About portals",
        "a": "hub",
        "w": 1
       },
       {
        "k": "building",
        "s": "Being built",
        "t": "Avatars",
        "b": "Choose who you are.",
        "m": "About avatars",
        "a": "experiences",
        "w": 5
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "Library",
        "b": "Free books and story time.",
        "m": "The Library",
        "a": "worlds-library",
        "w": 8
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "Museum",
        "b": "Art at full size.",
        "m": "The Museum",
        "a": "worlds-museum",
        "w": 9
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "Games and riddles",
        "b": "Starting with the Brass Blade.",
        "m": "Games",
        "a": "experiences",
        "w": 3
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "Shows and events",
        "b": "Streamers, tours and a countdown.",
        "m": "Shows and events",
        "a": "experiences",
        "w": 6
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "Panels you fly into",
        "b": "A billboard that is a door.",
        "m": "About portals",
        "a": "hub",
        "w": -4
       }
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
       {
        "k": "building",
        "s": "Being built",
        "t": "Cars",
        "b": "Sit in, start it, drive it.",
        "m": "About the cars",
        "a": "cars",
        "w": 4
       },
       {
        "k": "building",
        "s": "Being built",
        "t": "Clothing",
        "b": "On your avatar, then at your door.",
        "m": "About clothing",
        "a": "shop",
        "w": 5
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "Virtual items",
        "b": "Clothes, paint and furniture.",
        "m": "Virtual items",
        "a": "stores",
        "w": 16
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "Sellers and brands",
        "b": "48 spaces with published prices.",
        "m": "Sell with us",
        "a": "sellers",
        "w": -5
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "An egg of your own",
        "b": "Try the first part here.",
        "m": "Design your egg",
        "a": "eggs",
        "w": -6
       },
       {
        "k": "later",
        "s": "Coming later",
        "t": "Furniture in your room",
        "b": "Seen through your phone.",
        "m": "Shop from home",
        "a": "stores",
        "w": 1
       },
       {
        "k": "later",
        "s": "Coming later",
        "t": "Groceries",
        "b": "Brought by a partner.",
        "m": "Shop from home",
        "a": "stores",
        "w": 7
       }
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
       {
        "k": "building",
        "s": "Being built",
        "t": "Playing together",
        "b": "Voice, chat, friends and squads.",
        "m": "Playing together",
        "a": "experiences",
        "w": 0
       },
       {
        "k": "building",
        "s": "Being built",
        "t": "Paying and delivery",
        "b": "One cart, paid on your phone.",
        "m": "How paying works",
        "a": "shop",
        "w": -5
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "Stores that change by themselves",
        "b": "New stock with no download.",
        "m": "For sellers",
        "a": "sellers",
        "w": 5
       },
       {
        "k": "building",
        "s": "Being built",
        "t": "One account",
        "b": "Your things, in every egg.",
        "m": "My account",
        "a": "account",
        "w": 1
       },
       {
        "k": "now",
        "s": "In testing",
        "t": "Testing",
        "b": "Invited testers play first.",
        "m": "Where we are",
        "a": "how-it-works",
        "w": -1
       },
       {
        "k": "building",
        "s": "Being built",
        "t": "Safe for everyone",
        "b": "Mute, block and report.",
        "m": "Safety",
        "a": "safety",
        "w": 8
       }
      ]
     }
    ]
   }
  ],
  "end": [
   [
    "How to play",
    "get-started"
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
    "h": "Open an album",
    "p": "",
    "blocks": [
     {
      "cards": [
       {
        "k": "",
        "s": "",
        "t": "The Dealership",
        "b": "",
        "m": "",
        "pic": "dealership",
        "look": 1
       },
       {
        "k": "",
        "s": "",
        "t": "The Ever Mall",
        "b": "",
        "m": "",
        "pic": "ever-mall",
        "look": 1
       },
       {
        "k": "",
        "s": "",
        "t": "The Fashion District",
        "b": "",
        "m": "",
        "pic": "fashion-district",
        "look": 1
       },
       {
        "k": "",
        "s": "",
        "t": "The Library",
        "b": "",
        "m": "",
        "pic": "library",
        "look": 1
       },
       {
        "k": "",
        "s": "",
        "t": "The Hub",
        "b": "",
        "m": "",
        "pic": "hub-plaza",
        "look": 1
       },
       {
        "k": "",
        "s": "",
        "t": "Room 101",
        "b": "",
        "m": "",
        "pic": "private-room",
        "look": 1
       },
       {
        "k": "",
        "s": "",
        "t": "The Desert",
        "b": "",
        "m": "",
        "pic": "desert",
        "look": 1
       },
       {
        "k": "",
        "s": "",
        "t": "The City of Brass",
        "b": "",
        "m": "",
        "pic": "city-of-brass",
        "look": 1
       },
       {
        "k": "",
        "s": "",
        "t": "Streamer World",
        "b": "",
        "m": "",
        "pic": "streamer-studio",
        "look": 1
       },
       {
        "k": "",
        "s": "",
        "t": "The Snow Globe",
        "b": "",
        "m": "",
        "pic": "christmas-snow-globe",
        "look": 1
       },
       {
        "k": "",
        "s": "",
        "t": "The Museum",
        "b": "",
        "m": "",
        "pic": "museum",
        "look": 1
       },
       {
        "k": "",
        "s": "",
        "t": "The Oak Forest",
        "b": "",
        "m": "",
        "pic": "oak-forest",
        "look": 1
       },
       {
        "k": "",
        "s": "",
        "t": "Nine Rings",
        "b": "",
        "m": "",
        "pic": "shooting-range",
        "look": 1
       },
       {
        "k": "",
        "s": "",
        "t": "The Garden",
        "b": "",
        "m": "",
        "pic": "garden",
        "look": 1
       },
       {
        "k": "",
        "s": "",
        "t": "The Last Second",
        "b": "",
        "m": "",
        "pic": "new-years-countdown",
        "look": 1
       },
       {
        "k": "",
        "s": "",
        "t": "Aurora Glass",
        "b": "",
        "m": "",
        "pic": "aurora-glass",
        "look": 1
       },
       {
        "k": "",
        "s": "",
        "t": "Sky Falls",
        "b": "",
        "m": "",
        "pic": "sky-falls",
        "look": 1
       },
       {
        "k": "",
        "s": "",
        "t": "The Atelier",
        "b": "",
        "m": "",
        "pic": "the-atelier",
        "look": 1
       }
      ]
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
      "a": []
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
      "a": []
     }
    ]
   }
  ],
  "end": []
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
       {
        "s": "",
        "t": "Sylla Guillaume Mugabo",
        "b": "President and CTO.",
        "m": ""
       },
       {
        "s": "",
        "t": "Vincent Trudel Akotehin",
        "b": "Secretary and COO.",
        "m": ""
       },
       {
        "s": "",
        "t": "Cisse Mugabo",
        "b": "Financial strategy and planning.",
        "m": ""
       }
      ]
     }
    ]
   }
  ],
  "end": [
   [
    "Write to us",
    "contact"
   ]
  ]
 },
 "contact": {
  "title": "Contact",
  "h1": "Contact us.",
  "lead": "We answer by email.",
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
        "When does it open?",
        "July 1, 2027, at 11:11 AM, Montreal time. Testers can come in before."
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
        "Not yet. It is made for a headset. A view for the computer is being built."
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
    ],
    "fold": 1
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
    ],
    "fold": 1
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
        "If it arrives damaged or wrong, yes: write to us within 30 days. If it never arrives, we refund it. Pieces are made to order, so we cannot swap a size."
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
    ],
    "fold": 1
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
    ],
    "fold": 1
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
    ],
    "fold": 1
   }
  ],
  "end": []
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
       {
        "k": "building",
        "s": "Being built",
        "t": "Mute",
        "b": "You no longer hear them.",
        "m": "",
        "i": "mute"
       },
       {
        "k": "building",
        "s": "Being built",
        "t": "Block",
        "b": "They cannot reach you.",
        "m": "",
        "i": "block"
       },
       {
        "k": "building",
        "s": "Being built",
        "t": "Report",
        "b": "It goes to our team.",
        "m": "",
        "i": "flag"
       },
       {
        "k": "building",
        "s": "Being built",
        "t": "Leave",
        "b": "Your room is one step away.",
        "m": "Portals and keys",
        "i": "exit"
       }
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
       {
        "k": "planned",
        "s": "Planned",
        "t": "People who watch over it",
        "b": "",
        "m": "",
        "i": "eye"
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "An age rating",
        "b": "",
        "m": "",
        "i": "age"
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "Full terms",
        "b": "Reviewed by a lawyer.",
        "m": "The terms today",
        "i": "doc"
       }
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
       "If your parcel never arrives, write to us and we refund it."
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
  "title": "Privacy and cookies",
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
   },
   {
    "h": "Cookies",
    "p": "We use only the cookies needed to sign you in and keep a payment going.",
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
    "Cookies",
    "privacy"
   ],
   [
    "Contact",
    "contact"
   ]
  ]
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
