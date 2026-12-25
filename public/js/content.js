// Page text. Edit here.
export const pathOf = id => id === 'home' ? '/' : id.startsWith('worlds-') ? '/worlds/' + id.slice(7) : '/' + id
export const idOf = path => path.replace(/^\/+|\/+$/g, '').replace(/^worlds\//, 'worlds-') || 'home'
export const titleOf = id => id === 'home' ? 'Faberland, a city you walk into' : `${id === 'account' ? 'My account' : PAGES[id].h1.replace(/\.$/, '')} | Faberland`
// How long a space can be rented: months paid for, days given, percent off. The server charges from this same table.
export const TERMS = { month: [1, 30, 0], quarter: [3, 90, 10], year: [12, 365, 20] }
export const totalCents = (price, term) => Math.round(price * TERMS[term][0] * (100 - TERMS[term][2]))
// Real footage of the finished worlds. Put the files in public/media and add one line for each world, for example
//   desert: { video: 'media/desert.mp4', still: 'media/desert.webp' },
// That world's page then gets a "See the real place" button: the camera flies into the egg and the real place opens up. Only a still works too.
// "video" is an MP4 (H.264, 16:9, no sound needed), "still" a WebP or JPG of the same moment.
export const FOOTAGE = {}
// Pictures of an egg that has been designed: name of the file in img/<world>/ (name.webp and a small name-s.webp) and what it shows.
export const PICS = { library: [["day", "The whole egg by day, with its lid open."], ["night", "At night the lid closes and the book lights the glass from inside."], ["book", "The open book. Its windows are set like lines of type."], ["hall", "The reading hall, with six rings of shelves."], ["hall-night", "The same hall at night."], ["arrival", "Where you arrive, at the foot of the red bookmark."], ["oak", "Story time, under the great oak."], ["above", "The city from above."], ["cut", "The egg cut in half, with the vault under the lake."]] }
export const PAGES = {
 "worlds": {
  "title": "Worlds",
  "h1": "Seventeen worlds.",
  "lead": "Each world is an egg with its own place inside. The Hub has a portal to each of the others.",
  "note": "Worlds are still being designed and built, so details can change.",
  "actions": [],
  "sections": [
{"h": "The first egg is designed", "p": "", "blocks": [{"band": "img/library/day.webp", "alt": "The Library egg, open in the clouds: a tower like an open book, a red ribbon and a green glass shell", "p": "The Library is an open book 89 metres tall, inside an egg of stained glass.", "a": [["Fly into The Library", "worlds-library"]]}]},
   {
    "h": "The first ten",
    "p": "Being designed and built now.",
    "blocks": [
     {
      "cards": [
       {
        "k": "planned",
        "s": "Planned",
        "t": "The Hub",
        "b": "Where everyone arrives.",
        "m": "Look inside",
        "a": "worlds-hub-plaza"
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "Room 101",
        "b": "A room that is yours.",
        "m": "Look inside",
        "a": "worlds-private-room"
       },
       {
        "k": "building",
        "s": "Being built",
        "t": "The Desert",
        "b": "The driving world.",
        "m": "Look inside",
        "a": "worlds-desert"
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "The City of Brass",
        "b": "A city of riddles.",
        "m": "Look inside",
        "a": "worlds-city-of-brass"
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "The Dealership",
        "b": "Used and classic cars.",
        "m": "Look inside",
        "a": "worlds-dealership"
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "The Fashion District",
        "b": "Clothes and brand stores.",
        "m": "Look inside",
        "a": "worlds-fashion-district"
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "Streamer World",
        "b": "Broadcast from inside.",
        "m": "Look inside",
        "a": "worlds-streamer-studio"
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "The Snow Globe",
        "b": "A winter market in a globe.",
        "m": "Look inside",
        "a": "worlds-christmas-snow-globe"
       },
       {
        "k": "building",
        "s": "Being built",
        "t": "The Library",
        "b": "Free books, read together.",
        "m": "Look inside",
        "a": "worlds-library"
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "The Museum",
        "b": "Art at full size.",
        "m": "Look inside",
        "a": "worlds-museum"
       }
      ]
     }
    ]
   },
   {
    "h": "Then seven more",
    "p": "They show as locked eggs until they open.",
    "blocks": [
     {
      "cards": [
       {
        "k": "later",
        "s": "Coming later",
        "t": "The Oak Forest",
        "b": "A quiet road through the trees.",
        "m": "Look inside",
        "a": "worlds-oak-forest"
       },
       {
        "k": "later",
        "s": "Coming later",
        "t": "Nine Rings",
        "b": "Lanes, targets and a score.",
        "m": "Look inside",
        "a": "worlds-shooting-range"
       },
       {
        "k": "later",
        "s": "Coming later",
        "t": "The Garden",
        "b": "Classes and calm by the water.",
        "m": "Look inside",
        "a": "worlds-garden"
       },
       {
        "k": "later",
        "s": "Coming later",
        "t": "The Last Second",
        "b": "Midnight, all together.",
        "m": "Look inside",
        "a": "worlds-new-years-countdown"
       },
       {
        "k": "later",
        "s": "Coming later",
        "t": "Aurora Glass",
        "b": "Ice towers under northern lights.",
        "m": "Look inside",
        "a": "worlds-aurora-glass"
       },
       {
        "k": "later",
        "s": "Coming later",
        "t": "Sky Falls",
        "b": "Islands that pour into the clouds.",
        "m": "Look inside",
        "a": "worlds-sky-falls"
       },
       {
        "k": "later",
        "s": "Coming later",
        "t": "The Atelier",
        "b": "A clockwork workshop inside an egg.",
        "m": "Look inside",
        "a": "worlds-the-atelier"
       }
      ]
     }
    ]
   }
  ],
  "end": [
   [
    "Portals and keys",
    "portals"
   ],
   [
    "Create your own",
    "creators"
   ]
  ]
 },
 "worlds-hub-plaza": {
  "idea": "A flower of light with seventeen ribs, one for each world. Your rib lights up and leads you to its portal.",
  "title": "World: The Hub",
  "h1": "The Hub",
  "lead": "The first place you land. It shows you around and has one portal to each of the other worlds.",
  "note": "",
  "actions": [],
  "sections": [
   {
    "h": "What's inside",
    "p": "",
    "blocks": [
     {
      "list": [
       "A ring of portals",
       "A pavilion that teaches the basics",
       "A trading floor for loud market talk, with no real trades",
       "A notice tower for events and new stores"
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
  "idea": "A glass cube on a cliff of air. The room behind its door is far bigger than the house.",
  "title": "World: Room 101",
  "h1": "Room 101",
  "lead": "An apartment with a terrace over the clouds. Only the key holder and their guests get in.",
  "note": "",
  "actions": [],
  "sections": [
   {
    "h": "What's inside",
    "p": "",
    "blocks": [
     {
      "list": [
       "An apartment and terrace",
       "A door that opens for your key",
       "A wall that shows things you own"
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
  "idea": "A driving road of fifty corners, tied in a knot across real desert hills.",
  "title": "World: The Desert",
  "h1": "The Desert",
  "lead": "A closed loop of fifty corners through desert hills, inspired by the great mountain roads.",
  "note": "",
  "actions": [],
  "sections": [
   {
    "h": "What's inside",
    "p": "",
    "blocks": [
     {
      "list": [
       "A loop of fifty corners",
       "A start and finish pit",
       "An oasis, and low flying over it"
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
  "idea": "A brass city that runs like a clock, where the streets are the riddle.",
  "title": "World: The City of Brass",
  "h1": "The City of Brass",
  "lead": "Streets and gates that hide enigmas. Solve the first one to win the Brass Blade, a sword you keep in Faberland.",
  "note": "",
  "actions": [],
  "sections": [
   {
    "h": "What's inside",
    "p": "",
    "blocks": [
     {
      "list": [
       "A square with a clock gate",
       "Streets to search, step by step",
       "A vault behind the gate"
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
  "idea": "One long ribbon that is floor, wall and roof, with cars parked all the way round.",
  "title": "World: The Dealership",
  "h1": "The Dealership",
  "lead": "A glass showroom. Walk around each car, open its doors, and find the real one it is linked to.",
  "note": "",
  "actions": [],
  "sections": [
   {
    "h": "What's inside",
    "p": "",
    "blocks": [
     {
      "list": [
       "Cars on turntables",
       "Doors that open, and paint you can change",
       "A link to each real car"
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
  "idea": "A flagship store shaped like a ball gown, and its train is the runway.",
  "title": "World: The Fashion District",
  "h1": "The Fashion District",
  "lead": "A curved street of storefronts around a runway, with Faberland's own store at the head of it.",
  "note": "",
  "actions": [],
  "sections": [
   {
    "h": "What's inside",
    "p": "",
    "blocks": [
     {
      "list": [
       "Faberland's flagship store",
       "Brand stores along both sides",
       "A fitting mirror"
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
  "idea": "A city under a sky of live screens, where every streamer has a house of their own.",
  "title": "World: Streamer World",
  "h1": "Streamer World",
  "lead": "A stage with soft light and a camera your viewers see through, with seats for a live audience.",
  "note": "",
  "actions": [],
  "sections": [
   {
    "h": "What's inside",
    "p": "",
    "blocks": [
     {
      "list": [
       "A stage, a big screen and an audience",
       "A camera that sends the picture to OBS",
       "A mode that hides player names"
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
  "idea": "A village inside a snow globe, with a tree you can slide down.",
  "title": "World: The Snow Globe",
  "h1": "The Snow Globe",
  "lead": "Snow falls only inside the egg. At night it is a snow globe, by day a bright winter market.",
  "note": "",
  "actions": [],
  "sections": [
   {
    "h": "What's inside",
    "p": "",
    "blocks": [
     {
      "list": [
       "A giant tree",
       "Market stalls",
       "An ice rink and a sled run"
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
  "lead": "An open book 89 metres tall, standing in a lake of ink. You walk in along the page that fell out, under a red silk bookmark.",
  "note": "",
  "actions": [],
  "sections": [
   {
    "h": "What's inside",
    "p": "",
    "blocks": [
     {
      "list": ["A reading hall with free books to start with","A red bookmark that shows you the way in","Story time under a great oak","A ring road, and a letterbox you walk into"]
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
  "idea": "A shell that adds a room each time it needs one, each bigger than the last.",
  "title": "World: The Museum",
  "h1": "The Museum",
  "lead": "Works that museums already share for free, then living artists who say yes.",
  "note": "",
  "actions": [],
  "sections": [
   {
    "h": "What's inside",
    "p": "",
    "blocks": [
     {
      "list": [
       "An atrium and a first room",
       "Living artists who say yes",
       "Talks and guided tours"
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
  "lead": "A forest road built like a real one, made for slow drives, low flying and an evening at the lodge.",
  "note": "",
  "actions": [],
  "sections": [
   {
    "h": "What's inside",
    "p": "",
    "blocks": [
     {
      "list": [
       "A road loop with a creek bridge",
       "A lodge with a fire to talk around",
       "A ranger tower above the trees"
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
  "idea": "A target you can walk into. The building is nine rings, and you play from the middle.",
  "title": "World: Nine Rings",
  "h1": "Nine Rings",
  "lead": "Pick a lane, aim and compare scores. What you use here stays here, so it never reaches the streets or the stores.",
  "note": "",
  "actions": [],
  "sections": [
   {
    "h": "What's inside",
    "p": "",
    "blocks": [
     {
      "list": [
       "An indoor hall with lanes",
       "Targets that reset and a score board",
       "An outdoor lane over the clouds"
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
  "idea": "A glass flower that opens in the morning, with a garden that helps you breathe.",
  "title": "World: The Garden",
  "h1": "The Garden",
  "lead": "Giant flowers, winding paths and a pond, for classes and quiet talks with other people.",
  "note": "",
  "actions": [],
  "sections": [
   {
    "h": "What's inside",
    "p": "",
    "blocks": [
     {
      "list": [
       "A glasshouse for yoga and breathing classes",
       "A stage by the pond",
       "A plant trail and a perch in the canopy"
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
  "idea": "An arena built around one second.",
  "title": "World: The Last Second",
  "h1": "The Last Second",
  "lead": "A night square with a giant clock. Everyone counts down together, the egg opens at twelve and the fireworks start.",
  "note": "",
  "actions": [],
  "sections": [
   {
    "h": "What's inside",
    "p": "",
    "blocks": [
     {
      "list": [
       "One clock for everyone",
       "Terraces on three levels",
       "Fireworks from the rim",
       "A wall for your wish"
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
  "idea": "Thirteen splinters of ice on a mirror, under a moving green sky.",
  "title": "World: Aurora Glass",
  "h1": "Aurora Glass",
  "lead": "Thin towers of glass and ice around a frozen lake, with northern lights moving across the open sky.",
  "note": "",
  "actions": [],
  "sections": [
   {
    "h": "What's inside",
    "p": "",
    "blocks": [
     {
      "list": [
       "Skating on a mirror lake",
       "A spire that glows with the lights",
       "An observatory with a sky guide"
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
  "idea": "Five islands at five heights, with rivers falling off the edge of the world.",
  "title": "World: Sky Falls",
  "h1": "Sky Falls",
  "lead": "Floating islands at golden hour, with rivers that run over the rim and fall into the clouds.",
  "note": "",
  "actions": [],
  "sections": [
   {
    "h": "What's inside",
    "p": "",
    "blocks": [
     {
      "list": [
       "Five islands and rope bridges",
       "A glass platform over the biggest fall",
       "A temple with a riddle"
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
  "idea": "The inside of a jewelled egg, where new worlds are made and shown.",
  "title": "World: The Atelier",
  "h1": "The Atelier",
  "lead": "The inside of a jewelled egg: gold, enamel and slow clockwork. New worlds and collections are shown here first.",
  "note": "",
  "actions": [],
  "sections": [
   {
    "h": "What's inside",
    "p": "",
    "blocks": [
     {
      "list": [
       "A turning stage for unveilings",
       "A gallery that climbs the shell",
       "A clock that chimes, and hides a puzzle"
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
  "lead": "Faberland is more than shops. These are the things you will be able to do there, and where each one stands.",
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
        "t": "Drive",
        "b": "Start a car, hear it and take it round a mountain loop.",
        "m": "About the cars",
        "a": "cars"
       },
       {
        "k": "building",
        "s": "Being built",
        "t": "Fly",
        "b": "Lift off and cross the city.",
        "m": "In the headset",
        "a": "headset"
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "Solve riddles",
        "b": "The first enigma in the City of Brass wins you the Brass Blade.",
        "m": "Games and riddles",
        "a": "games"
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "Shout about markets",
        "b": "A loud trading floor where nothing is really bought or sold.",
        "m": "Games and riddles",
        "a": "games"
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
        "k": "building",
        "s": "Being built",
        "t": "Visit with friends",
        "b": "Share a place and talk, with a mute button.",
        "m": "Playing together",
        "a": "together"
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "Your own room",
        "b": "Let guests in with your key.",
        "m": "Room 101",
        "a": "worlds-private-room"
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "Watch a show",
        "b": "Sit in the audience while a streamer performs.",
        "m": "Shows and events",
        "a": "events"
       }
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
       {
        "k": "building",
        "s": "Being built",
        "t": "Stores",
        "b": "Walk in and look at things from every side.",
        "m": "About stores",
        "a": "stores"
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "Library",
        "b": "Free books in a tall hall, and story time.",
        "m": "The Library",
        "a": "worlds-library"
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "Museum",
        "b": "Art at full size, with talks and tours.",
        "m": "The Museum",
        "a": "worlds-museum"
       },
       {
        "k": "building",
        "s": "Being built",
        "t": "Change your look",
        "b": "Pick an avatar and dress it.",
        "m": "About avatars",
        "a": "avatars"
       }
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
  "lead": "A portal is a door from one place to another. You see the other side before you walk in.",
  "note": "",
  "actions": [],
  "sections": [
   {
    "h": "Doors of every kind",
    "p": "",
    "blocks": [
     {
      "cards": [
       {
        "k": "building",
        "s": "Being built",
        "t": "Between worlds",
        "b": "A ring of portals in the Hub, and one back home in every egg.",
        "m": "The Hub",
        "a": "worlds-hub-plaza"
       },
       {
        "k": "building",
        "s": "Being built",
        "t": "Into a store",
        "b": "Walk in from the street. The room can be bigger than its building.",
        "m": "About stores",
        "a": "stores"
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "Panels you fly into",
        "b": "A panel on a building shows a store. Fly close, go through it, and you are inside.",
        "m": ""
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "Panels you drive into",
        "b": "Aim a car at the panel and roll out in a garage.",
        "m": "About the cars",
        "a": "cars"
       }
      ]
     }
    ]
   },
   {
    "h": "Who may come in",
    "p": "Each space, room or world has its own rule, set by its owner. Try one.",
    "blocks": [
     {
      "demo": "keys"
     },
     {
      "cards": [
       {
        "k": "building",
        "s": "Being built",
        "t": "Everyone",
        "b": "A public place. Anyone can walk in.",
        "m": ""
       },
       {
        "k": "building",
        "s": "Being built",
        "t": "A guest list",
        "b": "Only the people you name, for as long as you say.",
        "m": ""
       },
       {
        "k": "building",
        "s": "Being built",
        "t": "A key",
        "b": "Only people who hold it. You can make a key that cannot be passed on, and take it back.",
        "m": ""
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "Renters",
        "b": "A paid room, by the month or the year.",
        "m": ""
       }
      ]
     }
    ]
   },
   {
    "h": "A room of your own",
    "p": "",
    "blocks": [
     {
      "cards": [
       {
        "k": "planned",
        "s": "Planned",
        "t": "Room 101",
        "b": "An apartment with a terrace over the clouds. Your key opens it, and guests come in with you.",
        "m": "Look inside",
        "a": "worlds-private-room"
       }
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
    "Create a world",
    "creators"
   ]
  ]
 },
 "avatars": {
  "title": "Avatars",
  "h1": "Choose who you are.",
  "lead": "Your avatar walks, drives and shops with you. It is how other people know you in every world.",
  "note": "",
  "actions": [],
  "sections": [
   {
    "h": "Make it yours",
    "p": "",
    "blocks": [
     {
      "cards": [
       {
        "k": "building",
        "s": "Being built",
        "t": "Pick one",
        "b": "Start from a set of ready avatars, tall or small, simple or loud.",
        "m": ""
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "Dress it",
        "b": "Clothes from the stores go on your avatar, and stay on.",
        "m": "About clothing",
        "a": "clothing"
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "Finish the look",
        "b": "Watches, jewellery and bags to try on, then makeup.",
        "m": ""
       },
       {
        "k": "later",
        "s": "Coming later",
        "t": "Your own face",
        "b": "Make a face from a photo, if you want people to know you.",
        "m": ""
       },
       {
        "k": "later",
        "s": "Coming later",
        "t": "Your own moves",
        "b": "Shoulders, arms and steps that follow yours.",
        "m": ""
       }
      ]
     }
    ]
   },
   {
    "h": "Trying something on",
    "p": "",
    "blocks": [
     {
      "steps": [
       {
        "s": "",
        "t": "Take it off the rail",
        "b": "Or point at the one on display.",
        "m": ""
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "See it on you",
        "b": "Garments are made to their real measurements.",
        "m": ""
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "Turn in the mirror",
        "b": "Look from every side, and ask a friend.",
        "m": ""
       },
       {
        "k": "building",
        "s": "Being built",
        "t": "Keep it",
        "b": "Wear the virtual piece, or have the real one sent home.",
        "m": ""
       }
      ]
     },
     {
      "note": "A 3D fit shows how a garment hangs. It does not promise how the real one fits you."
     }
    ]
   },
   {
    "h": "One you, everywhere",
    "p": "",
    "blocks": [
     {
      "rows": [
       [
        "In every world",
        "Your avatar comes with you through each portal."
       ],
       [
        "On every device",
        "It is saved with your account, not with your computer."
       ],
       [
        "Around other people",
        "They see what you wear, and never your real name unless you share it."
       ]
      ]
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
  "lead": "Meet in the same place, talk as if you were side by side, then go somewhere together.",
  "note": "Shared visits are being tested with up to four people.",
  "actions": [],
  "sections": [
   {
    "h": "Talk",
    "p": "",
    "blocks": [
     {
      "cards": [
       {
        "k": "building",
        "s": "Being built",
        "t": "Voice",
        "b": "People near you sound near. One button mutes you, another mutes them.",
        "m": ""
       },
       {
        "k": "building",
        "s": "Being built",
        "t": "Text chat",
        "b": "For when you would rather type.",
        "m": ""
       },
       {
        "k": "building",
        "s": "Being built",
        "t": "Quick phrases",
        "b": "Say hello or \"follow me\" with one press, in a hurry or with no microphone.",
        "m": ""
       }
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
       {
        "k": "building",
        "s": "Being built",
        "t": "Friends",
        "b": "See who is in the city and join them.",
        "m": ""
       },
       {
        "k": "building",
        "s": "Being built",
        "t": "Squads",
        "b": "Up to six of you. Split up across different worlds, then rejoin with one press.",
        "m": ""
       },
       {
        "k": "building",
        "s": "Being built",
        "t": "Guests",
        "b": "Let friends into your room while you are there.",
        "m": "Portals and keys",
        "a": "portals"
       }
      ]
     }
    ]
   },
   {
    "h": "Always someone there",
    "p": "",
    "blocks": [
     {
      "cards": [
       {
        "k": "planned",
        "s": "Planned",
        "t": "One city for all",
        "b": "People on their own PC and people streaming from the cloud stand in the same street.",
        "m": "About streaming",
        "a": "cloud"
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "Open all night",
        "b": "A city that stays on, so you never arrive to an empty square.",
        "m": ""
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "Room for a crowd",
        "b": "Up to a thousand people, spread across many worlds.",
        "m": ""
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "It stays as you left it",
        "b": "Move a chair tonight and it is still there tomorrow.",
        "m": ""
       }
      ]
     }
    ]
   },
   {
    "h": "And when you want quiet",
    "p": "",
    "blocks": [
     {
      "cards": [
       {
        "k": "building",
        "s": "Being built",
        "t": "Mute, block, report",
        "b": "You decide who you hear and who sees you.",
        "m": "Safety",
        "a": "safety"
       }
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
  "lead": "Some of it is written on the walls. Some of it you have to find.",
  "note": "",
  "actions": [],
  "sections": [
   {
    "h": "Riddles",
    "p": "",
    "blocks": [
     {
      "cards": [
       {
        "k": "planned",
        "s": "Planned",
        "t": "The City of Brass",
        "b": "Search the streets for the first enigma. Solve it and the Brass Blade is yours to carry in Faberland.",
        "m": "The City of Brass",
        "a": "worlds-city-of-brass"
       },
       {
        "k": "later",
        "s": "Coming later",
        "t": "Five islands",
        "b": "A temple in Sky Falls asks a question about them.",
        "m": "Sky Falls",
        "a": "worlds-sky-falls"
       },
       {
        "k": "later",
        "s": "Coming later",
        "t": "The clock heart",
        "b": "The gears of The Atelier hide a puzzle of timing.",
        "m": "The Atelier",
        "a": "worlds-the-atelier"
       }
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
       {
        "k": "building",
        "s": "Being built",
        "t": "The mountain loop",
        "b": "Fifty corners in the desert, and a clock at the finish.",
        "m": "The Desert",
        "a": "worlds-desert"
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "The trading floor",
        "b": "Argue about markets as loudly as you like. Nothing is bought or sold there.",
        "m": "The Hub",
        "a": "worlds-hub-plaza"
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "Ice and sleds",
        "b": "A rink and a sled run inside the snow globe.",
        "m": "The Snow Globe",
        "a": "worlds-christmas-snow-globe"
       },
       {
        "k": "later",
        "s": "Coming later",
        "t": "The range",
        "b": "Lanes, targets that reset and a score board.",
        "m": "Nine Rings",
        "a": "worlds-shooting-range"
       }
      ]
     }
    ]
   },
   {
    "h": "What you win",
    "p": "",
    "blocks": [
     {
      "list": [
       "You keep it with your account and can show it in every world.",
       "It is for playing with. It is not money and cannot be cashed in."
      ]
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
  "lead": "Places to watch something together, and the tools for whoever is performing.",
  "note": "",
  "actions": [],
  "sections": [
   {
    "h": "For the audience",
    "p": "",
    "blocks": [
     {
      "cards": [
       {
        "k": "planned",
        "s": "Planned",
        "t": "Live from the Studio",
        "b": "Sit in the stands while a streamer performs in front of you.",
        "m": "Streamer World",
        "a": "worlds-streamer-studio"
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "Story time and book clubs",
        "b": "Someone reads, everyone listens, in the story circle of the Library.",
        "m": "The Library",
        "a": "worlds-library"
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "Talks and tours",
        "b": "An artist or a guide walks you through the Museum.",
        "m": "The Museum",
        "a": "worlds-museum"
       },
       {
        "k": "later",
        "s": "Coming later",
        "t": "The Last Second",
        "b": "One clock, one crowd, and fireworks when the egg opens at midnight.",
        "m": "Look inside",
        "a": "worlds-new-years-countdown"
       }
      ]
     }
    ]
   },
   {
    "h": "For streamers",
    "p": "You play in Faberland. Your viewers watch a proper picture, not a shaking headset view.",
    "blocks": [
     {
      "steps": [
       {
        "k": "planned",
        "s": "Planned",
        "t": "Place your camera",
        "b": "Put it where your viewers should stand, or let it follow you.",
        "m": ""
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "Send it to OBS",
        "b": "The picture arrives in the streaming software you already use.",
        "m": ""
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "Hide the names",
        "b": "One switch keeps other people's names off your stream.",
        "m": ""
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "Go live",
        "b": "Your audience in the room and your audience at home see the same show.",
        "m": ""
       }
      ]
     }
    ]
   },
   {
    "h": "Put on something of your own",
    "p": "A launch, a reading, a class, a concert.",
    "blocks": [
     {
      "cards": [
       {
        "s": "",
        "t": "Tell us your idea",
        "b": "Say what it is and how many people you expect. We answer by email.",
        "m": "Write to us",
        "a": "contact"
       }
      ]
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
    "Partnership or press",
    "contact"
   ]
  ]
 },
 "stores": {
  "title": "Stores",
  "h1": "Stores you walk into.",
  "lead": "Brands and makers take a space, fill it with their products, and visitors come in and look.",
  "note": "Rented stores cannot take payments yet. Faberland's own clothing has its own shop.",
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
      "p": "Shelves, rails and tables you can walk between, with room to stand back and look.",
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
       {
        "k": "planned",
        "s": "Planned",
        "t": "Faberland's own store",
        "b": "At the head of the Fashion District.",
        "m": "The Fashion District",
        "a": "worlds-fashion-district"
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "Brands and makers",
        "b": "Stores run by the people who make the things.",
        "m": "Bring your brand",
        "a": "sellers"
       },
       {
        "k": "building",
        "s": "Being built",
        "t": "Clothing",
        "b": "Seen on your avatar, then sent to your home.",
        "m": "About clothing",
        "a": "clothing"
       },
       {
        "k": "building",
        "s": "Being built",
        "t": "Cars",
        "b": "A showroom linked to real cars for sale.",
        "m": "About the cars",
        "a": "cars"
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "Virtual items",
        "b": "Outfits, car paint and furniture for your room in Faberland.",
        "m": "Virtual items",
        "a": "items"
       },
       {
        "k": "later",
        "s": "Coming later",
        "t": "Furniture and groceries",
        "b": "See a sofa in your own room, or fill a basket and have it brought to you.",
        "m": "Shop from home",
        "a": "at-home"
       }
      ]
     }
    ]
   },
   {
    "h": "How shopping works",
    "p": "",
    "blocks": [
     {
      "steps": [
       {
        "s": "",
        "t": "Walk in",
        "b": "Choose a store on the street.",
        "m": ""
       },
       {
        "s": "",
        "t": "Look closely",
        "b": "Walk around things and see their real size.",
        "m": ""
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "Try it",
        "b": "See clothing on your avatar.",
        "m": ""
       },
       {
        "k": "building",
        "s": "Being built",
        "t": "Pay on your phone",
        "b": "Scan the code you see in the headset and finish there.",
        "m": ""
       },
       {
        "k": "building",
        "s": "Being built",
        "t": "Get it",
        "b": "The seller sends it to you.",
        "m": ""
       }
      ]
     }
    ]
   }
  ],
  "end": [
   [
    "Open the map",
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
  "lead": "Faberland clothing for the real you. Each piece is printed when you order it, then sent to your home.",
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
        "b": "Choose the colour and the size.",
        "s": ""
       },
       {
        "t": "Pay on Stripe",
        "b": "You see the full price first, delivery included. No account needed.",
        "s": ""
       },
       {
        "t": "We print it",
        "b": "A print shop makes your piece and packs it.",
        "s": ""
       },
       {
        "t": "Follow it home",
        "b": "Your order page shows where it is.",
        "s": ""
       }
      ]
     }
    ]
   },
   {
    "h": "Good to know",
    "p": "",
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
  "lead": "Every space has a fixed monthly price, shown before you decide. Spaces closer to the entrance portal cost more, like a high street.",
  "note": "Faberland is in testing. Rentals run in test mode until launch.",
  "actions": [
   [
    "Open the map",
    "map"
   ],
   [
    "Sell with us",
    "sellers"
   ]
  ],
  "sections": [
   {
    "h": "With a space",
    "p": "",
    "blocks": [
     {
      "cards": [
       {
        "s": "",
        "t": "A room of your own",
        "b": "Laid out for your products. The inside can be bigger than the outside.",
        "m": ""
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "Redesigns",
        "b": "Change the look for a season. Send us a Blender file and we fit it in.",
        "m": ""
       },
       {
        "s": "",
        "t": "No building costs",
        "b": "No power, cleaning or building maintenance to pay.",
        "m": ""
       }
      ]
     }
    ]
   },
   {
    "h": "A shop on a street, or a space here",
    "p": "",
    "blocks": [
     {
      "rows": [
       [
        "Monthly rent",
        "A street shop often costs thousands. A Faberland space is $53 to $95."
       ],
       [
        "Staff",
        "A shop needs them in the store. Here they are optional."
       ],
       [
        "Hours",
        "A shop closes. A space does not."
       ],
       [
        "Reach",
        "A shop serves its neighbourhood. A space is open to anyone with a headset."
       ]
      ]
     },
     {
      "note": "Street shop costs are general industry ranges, not quotes."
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
  "lead": "Open the door, sit down and wake it up. These are cars to look at closely and to drive.",
  "note": "Cars are being built now. The list of cars can change before launch.",
  "actions": [],
  "sections": [
   {
    "h": "In the car",
    "p": "",
    "blocks": [
     {
      "cards": [
       {
        "k": "building",
        "s": "Being built",
        "t": "Walk around it",
        "b": "Open the doors and look at every side.",
        "m": ""
       },
       {
        "k": "building",
        "s": "Being built",
        "t": "Sit and start",
        "b": "Gauges come alive, and each car wakes up in its own way.",
        "m": ""
       },
       {
        "k": "building",
        "s": "Being built",
        "t": "Hear it",
        "b": "Every car gets its own engine sound, and it follows your trigger.",
        "m": ""
       },
       {
        "k": "building",
        "s": "Being built",
        "t": "Change gear",
        "b": "Move the stick yourself in a manual, or use the paddles.",
        "m": ""
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "Screens that work",
        "b": "The map in the dashboard shows Faberland, and tells you where you are in it.",
        "m": ""
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "Roof and wings",
        "b": "What moves on the real car moves here.",
        "m": ""
       }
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
       {
        "k": "planned",
        "s": "Planned",
        "t": "Paint",
        "b": "See the same car in another colour, in the same light.",
        "m": ""
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "Inside",
        "b": "Change the colour of the seats and the trim.",
        "m": ""
       },
       {
        "k": "later",
        "s": "Coming later",
        "t": "Wheels",
        "b": "Other rims, from a rack in the garage.",
        "m": ""
       },
       {
        "k": "building",
        "s": "Being built",
        "t": "Your garage",
        "b": "Cars you save are there next time.",
        "m": ""
       }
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
       {
        "k": "building",
        "s": "Being built",
        "t": "The Desert loop",
        "b": "Fifty corners through dry hills.",
        "m": "The Desert",
        "a": "worlds-desert"
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "The Dealership",
        "b": "Used and classic cars, each linked to a real one for sale.",
        "m": "The Dealership",
        "a": "worlds-dealership"
       },
       {
        "k": "later",
        "s": "Coming later",
        "t": "The forest road",
        "b": "Slow, green and quiet, with a bridge over the creek.",
        "m": "The Oak Forest",
        "a": "worlds-oak-forest"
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
  "lead": "The plan is simple: your avatar wears the clothing in your size, and you look from every side.",
  "note": "Trying clothing on your avatar is not open yet.",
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
       {
        "k": "building",
        "s": "Being built",
        "t": "Your avatar",
        "b": "Pick one, then dress it.",
        "m": "About avatars",
        "a": "avatars"
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "Your size",
        "b": "Garments are made to their real measurements.",
        "m": ""
       },
       {
        "k": "building",
        "s": "Being built",
        "t": "Faberland's own line",
        "b": "Our first designs, printed to order and sent to your home.",
        "m": "Open the shop",
        "a": "shop"
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "Both of you wear it",
        "b": "Buy the real hoodie and your avatar gets the same one.",
        "m": "Virtual items",
        "a": "items"
       }
      ]
     },
     {
      "note": "A 3D fit shows how a garment hangs. It does not promise how the real one fits you."
     }
    ]
   },
   {
    "h": "More than clothes",
    "p": "",
    "blocks": [
     {
      "cards": [
       {
        "k": "building",
        "s": "Being built",
        "t": "A hat to match",
        "b": "Newer designs come with a hat made for them.",
        "m": ""
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "Watches and jewellery",
        "b": "Hold out your wrist and look at it in the light.",
        "m": ""
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "Bags",
        "b": "See the real size against your avatar.",
        "m": ""
       },
       {
        "k": "later",
        "s": "Coming later",
        "t": "Makeup",
        "b": "Try a colour, change your mind, try another.",
        "m": ""
       }
      ]
     }
    ]
   },
   {
    "h": "For makers",
    "p": "With no 3D file, send measurements in centimetres for every size.",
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
  "lead": "An outfit for your avatar, a colour for your car, a lamp for your room. Made for Faberland, and yours in every world.",
  "note": "Nothing is for sale on this page yet.",
  "actions": [],
  "sections": [
   {
    "h": "What there will be",
    "p": "",
    "blocks": [
     {
      "cards": [
       {
        "k": "planned",
        "s": "Planned",
        "t": "Clothes for your avatar",
        "b": "From quiet to impossible.",
        "m": "About avatars",
        "a": "avatars"
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "Paint for your car",
        "b": "Colours and finishes you can change back.",
        "m": "About the cars",
        "a": "cars"
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "Things for your room",
        "b": "Furniture, lights and art for the walls of your own place.",
        "m": "Room 101",
        "a": "worlds-private-room"
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "The hoodie you bought",
        "b": "Order the real one and your avatar wears its twin.",
        "m": "Open the shop",
        "a": "shop"
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "The Brass Blade",
        "b": "You cannot buy this one. You win it.",
        "m": "Games and riddles",
        "a": "games"
       }
      ]
     }
    ]
   },
   {
    "h": "Keeping them",
    "p": "",
    "blocks": [
     {
      "rows": [
       [
        "In one place",
        "Everything you have shows in one inventory, in every egg."
       ],
       [
        "With your account",
        "Change your headset or your PC and it is all still there."
       ],
       [
        "In your own wallet",
        "Later, you will be able to keep items in a wallet of your own."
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
  "lead": "Furniture you can stand next to before you buy it, and groceries you pick yourself without leaving the house.",
  "note": "Both come later, after the first stores.",
  "actions": [],
  "sections": [
   {
    "h": "Furniture, through your phone",
    "p": "",
    "blocks": [
     {
      "steps": [
       {
        "k": "later",
        "s": "Coming later",
        "t": "Choose it in a store",
        "b": "Walk around it in Faberland, at its real size.",
        "m": ""
       },
       {
        "k": "later",
        "s": "Coming later",
        "t": "Open it on your phone",
        "b": "Point the camera at the floor where it should go.",
        "m": ""
       },
       {
        "k": "later",
        "s": "Coming later",
        "t": "See it standing there",
        "b": "Move it, turn it, and check the door still opens.",
        "m": ""
       },
       {
        "k": "later",
        "s": "Coming later",
        "t": "Decide",
        "b": "Order it, or let it vanish.",
        "m": ""
       }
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
       {
        "k": "later",
        "s": "Coming later",
        "t": "Fill your basket",
        "b": "Take things off the shelf, or say what you need.",
        "m": ""
       },
       {
        "k": "later",
        "s": "Coming later",
        "t": "Watch the total",
        "b": "Set a budget. Only you can see it, and what you have spent.",
        "m": ""
       },
       {
        "k": "later",
        "s": "Coming later",
        "t": "A partner packs it",
        "b": "A real shop near you puts your order together.",
        "m": ""
       },
       {
        "k": "later",
        "s": "Coming later",
        "t": "It comes to your door",
        "b": "You follow it on the way.",
        "m": ""
       }
      ]
     }
    ]
   },
   {
    "h": "Would you use it, or sell through it?",
    "p": "",
    "blocks": [
     {
      "cards": [
       {
        "s": "",
        "t": "Write to us",
        "b": "We are looking for furniture makers and grocery partners.",
        "m": "Partnership or press",
        "a": "contact"
       }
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
    "How paying works",
    "paying"
   ]
  ]
 },
 "paying": {
  "title": "Paying and delivery",
  "h1": "Pay once. It comes to you.",
  "lead": "One checkout for every store, and no card numbers typed in the air.",
  "note": "Payments inside the city run in test mode, so no real money moves there yet.",
  "actions": [],
  "sections": [
   {
    "h": "In a store",
    "p": "",
    "blocks": [
     {
      "steps": [
       {
        "s": "",
        "t": "Put it in your cart",
        "b": "From any store, in any world.",
        "m": ""
       },
       {
        "k": "building",
        "s": "Being built",
        "t": "Scan the code",
        "b": "A code shows in the headset. Your phone opens the same cart.",
        "m": ""
       },
       {
        "k": "building",
        "s": "Being built",
        "t": "Pay on your phone",
        "b": "On a Stripe page, with the total and the delivery in front of you.",
        "m": ""
       },
       {
        "k": "building",
        "s": "Being built",
        "t": "Follow it home",
        "b": "The seller sends it and you see where it is.",
        "m": ""
       }
      ]
     }
    ]
   },
   {
    "h": "Good to know",
    "p": "",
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
       {
        "k": "building",
        "s": "Being built",
        "t": "Faberland clothing",
        "b": "Our own line has its own shop.",
        "m": "Open the shop",
        "a": "shop"
       },
       {
        "k": "building",
        "s": "Being built",
        "t": "Spaces to rent",
        "b": "Pick a space, choose how long, and pay once.",
        "m": "See the spaces",
        "a": "spaces"
       }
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
  "lead": "Send us your products, see them in the city, approve them, then they go on sale.",
  "note": "Sending files online is not open yet. You can get your files ready now and tell us about your products below.",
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
    "h": "What to send",
    "p": "",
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
    "h": "From your files to your store",
    "p": "",
    "blocks": [
     {
      "steps": [
       {
        "t": "Send",
        "b": "Upload your files or measurements.",
        "s": ""
       },
       {
        "t": "Checks",
        "b": "Every file is checked before anyone opens it.",
        "s": ""
       },
       {
        "t": "Build",
        "b": "We bring your design in, or rebuild it from your numbers and photos.",
        "s": ""
       },
       {
        "t": "Your approval",
        "b": "Look at it in every size. Nothing sells until you approve.",
        "s": ""
       },
       {
        "t": "Our review",
        "b": "We check rights and content.",
        "s": ""
       },
       {
        "t": "On sale",
        "b": "Your item appears in your store.",
        "s": ""
       }
      ]
     },
     {
      "note": "Food can be shown in your store. Selling it comes later, with a partner."
     }
    ]
   },
   {
    "h": "Redesigning your store",
    "p": "Send a Blender file of your store or world.",
    "blocks": [
     {
      "steps": [
       {
        "t": "You send it",
        "b": "Every upload is kept as a new version.",
        "s": ""
       },
       {
        "t": "We apply and test it",
        "b": "We fit it into your space and test it in virtual reality.",
        "s": ""
       },
       {
        "t": "You look",
        "b": "We send pictures or a private test visit. Ask for changes or approve.",
        "s": ""
       },
       {
        "t": "It goes live",
        "b": "Your last version can be put back.",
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
        "t": "Change without a restart",
        "b": "New stock and a new look appear while people are inside.",
        "m": ""
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "Be seen from the street",
        "b": "A panel on a building can be a portal straight into your store.",
        "m": "Panels and portals",
        "a": "portals"
       },
       {
        "k": "building",
        "s": "Being built",
        "t": "Sell for real",
        "b": "Visitors pay on their phone, and you send the order.",
        "m": "How paying works",
        "a": "paying"
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "Hold an event",
        "b": "Open a collection with an audience in the room.",
        "m": "Shows and events",
        "a": "events"
       }
      ]
     }
    ]
   },
   {
    "h": "A panel in the city",
    "p": "Another way to be found, on a building or beside a road.",
    "blocks": [
     {
      "cards": [
       {
        "k": "planned",
        "s": "Planned",
        "t": "People can go through it",
        "b": "They fly or drive into the panel and arrive in your store.",
        "m": "Panels and portals",
        "a": "portals"
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "Every one is checked",
        "b": "A person looks at each advert before it goes up.",
        "m": ""
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "A price list for all",
        "b": "Prices will be published here, the same for everyone.",
        "m": ""
       }
      ]
     }
    ]
   },
   {
    "h": "Getting paid",
    "p": "",
    "blocks": [
     {
      "cards": [
       {
        "k": "planned",
        "s": "Planned",
        "t": "Straight to you",
        "b": "Each sale is paid to you directly, less a share for Faberland.",
        "m": ""
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "Terms you can read first",
        "b": "The share, the fees and the rules will be published before selling opens.",
        "m": ""
       }
      ]
     }
    ]
   },
   {
    "h": "Rights and terms",
    "p": "",
    "blocks": [
     {
      "note": "Only send things you have the right to sell. Anyone can ask us to take an item down, and we look at every request."
     }
    ]
   },
   {
    "h": "Tell us about your products",
    "p": "We will write back by email.",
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
  "lead": "A world is a place under your own name, separate from the shopping streets. Each one starts as an egg that opens.",
  "note": "The creator tools are not open yet. This is how they will work.",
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
        "b": "Choose its size, its glass and its engraving. You can try that part today.",
        "s": ""
       },
       {
        "t": "Name it",
        "b": "Give your world its name and look.",
        "s": ""
       },
       {
        "t": "Choose who enters",
        "b": "Everyone, a guest list, a key or renters.",
        "s": ""
       },
       {
        "t": "Place your pieces",
        "b": "Set buildings and objects from an approved kit, and give each a use.",
        "s": ""
       },
       {
        "t": "Preview",
        "b": "Walk through it before anyone else does.",
        "s": ""
       },
       {
        "t": "Publish",
        "b": "Send it for review. After approval, you publish it.",
        "s": ""
       }
      ]
     }
    ]
   },
   {
    "h": "Who can enter",
    "p": "Each space, room or world has its own rule, set by its owner.",
    "blocks": [
     {
      "cards": [
       {
        "s": "",
        "t": "Everyone",
        "b": "A public place. Anyone can walk in.",
        "m": ""
       },
       {
        "s": "",
        "t": "A guest list",
        "b": "Only the people you name, for as long as you say.",
        "m": ""
       },
       {
        "s": "",
        "t": "A key",
        "b": "Only people who hold the key you chose. You can make a key that can't be traded and can be taken back.",
        "m": ""
       }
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
       {
        "k": "planned",
        "s": "Planned",
        "t": "A place to meet",
        "b": "Your own square, with voice and guests.",
        "m": "Playing together",
        "a": "together"
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "A store",
        "b": "Sell what you make, inside a world you made.",
        "m": "For sellers",
        "a": "sellers"
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "A riddle",
        "b": "Hide something, and let people find it.",
        "m": "Games",
        "a": "games"
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "A stage",
        "b": "Hold a class, a reading or a concert.",
        "m": "Shows and events",
        "a": "events"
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
  "lead": "Every world starts as an egg. Choose the glass, cut the engraving, pick the metal, and watch it change in front of you.",
  "note": "Nothing is for sale on this page. Prices and terms are not set.",
  "actions": [],
  "sections": [
   {
    "h": "Make one now",
    "p": "It changes behind this panel as you choose.",
    "blocks": [
     {
      "demo": "egg"
     }
    ]
   },
   {
    "h": "What an egg becomes",
    "p": "A Faberland Estate is a private world under your own name.",
    "blocks": [
     {
      "steps": [
       {
        "k": "building",
        "s": "Being built",
        "t": "The glass",
        "b": "Your design becomes the shell of your world.",
        "m": ""
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "The land",
        "b": "It opens onto a place that is yours to fill.",
        "m": ""
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "The door",
        "b": "You choose who may come in: everyone, a list, or people with your key.",
        "m": ""
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "The day and the night",
        "b": "The top half opens in the morning and closes at night.",
        "m": ""
       }
      ]
     }
    ]
   },
   {
    "h": "Our own designs so far",
    "p": "Names can change.",
    "blocks": [
     {
      "cards": [
       {
        "s": "",
        "t": "Bronze",
        "b": "Deep engraving.",
        "m": ""
       },
       {
        "s": "",
        "t": "Obsidian",
        "b": "Black glass, hairline etching.",
        "m": ""
       },
       {
        "s": "",
        "t": "Ocean",
        "b": "Blue to green, flowing lines.",
        "m": ""
       },
       {
        "s": "",
        "t": "Ember",
        "b": "Red to amber, looping relief.",
        "m": ""
       },
       {
        "s": "",
        "t": "Crimson",
        "b": "Dark red, fractured surface.",
        "m": ""
       },
       {
        "s": "",
        "t": "Smoke",
        "b": "Grey glass, ribbon engraving.",
        "m": ""
       },
       {
        "s": "",
        "t": "Verdant",
        "b": "Green glass, gilt roundels.",
        "m": ""
       },
       {
        "s": "",
        "t": "Flame",
        "b": "Smoked glass, gilt arcs.",
        "m": ""
       },
       {
        "s": "",
        "t": "Rose",
        "b": "Pink glass, concentric relief.",
        "m": ""
       }
      ]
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
  "lead": "Add Faberland to your AI assistant with MCP, the standard many assistants use to connect to other services.",
  "note": "",
  "actions": [],
  "sections": [
   {
    "h": "The address",
    "p": "Add it as a remote MCP server, sometimes called a custom connector.",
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
        "b": "Find connectors, tools or MCP servers.",
        "s": ""
       },
       {
        "t": "Add a new one",
        "b": "Paste the address above. No sign-in is needed for what is there today.",
        "s": ""
       },
       {
        "t": "Ask",
        "b": "For example: what do I need to send to sell a hoodie in Faberland?",
        "s": ""
       }
      ]
     }
    ]
   },
   {
    "h": "What it can do today",
    "p": "",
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
    "p": "These need you to sign in, so your files stay yours.",
    "blocks": [
     {
      "cards": [
       {
        "k": "planned",
        "s": "Planned",
        "t": "Send your products",
        "b": "Drafts, measurements, 3D files and photos.",
        "m": ""
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "Run the checks",
        "b": "File checks and a fit test across sizes.",
        "m": ""
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "Ask for review",
        "b": "See previews and send an item to us when you are happy.",
        "m": ""
       }
      ]
     },
     {
      "note": "Your AI will not be able to publish without your approval and ours, touch money or payouts, see another seller's things, or delete what is live."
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
  "lead": "Faberland is made for Meta Quest. There is one front door and two ways through it.",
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
    "h": "Two ways in",
    "p": "Same city, same people, whichever you choose.",
    "blocks": [
     {
      "cards": [
       {
        "k": "now",
        "s": "In testing",
        "t": "Your own PC",
        "b": "Your Windows PC does the work and the Quest is your screen, by Link cable or Air Link over Wi-Fi.",
        "m": "Get the Windows version",
        "a": "download"
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "From the cloud",
        "b": "No gaming PC. A strong computer far away does the work and streams it to your Quest.",
        "m": "About streaming",
        "a": "cloud"
       }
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
       {
        "k": "building",
        "s": "Being built",
        "t": "Sign in once",
        "b": "One account for every world and store.",
        "m": ""
       },
       {
        "k": "building",
        "s": "Being built",
        "t": "Pick an avatar",
        "b": "Choose who you are inside. You can change your mind later.",
        "m": ""
       },
       {
        "k": "building",
        "s": "Being built",
        "t": "Choose your way in",
        "b": "Your PC, or the cloud.",
        "m": ""
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "Arrive at the Hub",
        "b": "The pavilion shows you how to move and what is open.",
        "m": ""
       },
       {
        "k": "building",
        "s": "Being built",
        "t": "Walk through a portal",
        "b": "Each one leads to another world.",
        "m": ""
       }
      ]
     }
    ]
   },
   {
    "h": "What you need",
    "p": "For the test version today.",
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
  "lead": "A strong computer somewhere else runs the city. Your Quest shows it, inside the browser it already has.",
  "note": "This is planned. It is not open yet.",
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
       {
        "k": "planned",
        "s": "Planned",
        "t": "Open the link",
        "b": "In the browser on your Quest. There is nothing to install.",
        "m": ""
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "Sign in",
        "b": "The same account as everywhere else.",
        "m": ""
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "Step in",
        "b": "The page fills your view and you are standing in the city.",
        "m": ""
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "Stay together",
        "b": "Friends who play on their own PC are in the same place as you.",
        "m": ""
       }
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
       {
        "k": "now",
        "s": "In testing",
        "t": "Your own PC",
        "b": "The sharpest picture and the quickest answer to your hands. You need a Windows PC that runs virtual reality.",
        "m": "Get the Windows version",
        "a": "download"
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "From the cloud",
        "b": "Nothing to buy beyond the headset. You need fast, steady Wi-Fi close to you.",
        "m": ""
       }
      ]
     }
    ]
   },
   {
    "h": "What the headset still does",
    "p": "Some things must not wait for the internet.",
    "blocks": [
     {
      "cards": [
       {
        "k": "planned",
        "s": "Planned",
        "t": "Your head",
        "b": "When you turn, the picture turns at once. The Quest corrects it by itself.",
        "m": ""
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "Your menus",
        "b": "Menus and a car's dashboard are drawn in the headset, so they stay sharp.",
        "m": ""
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "Your hands",
        "b": "Hand markers and vibration answer straight away.",
        "m": ""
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
  "lead": "You look around by turning your head and pick things up by reaching for them. The rest should stay out of your way.",
  "note": "",
  "actions": [],
  "sections": [
   {
    "h": "What you feel",
    "p": "",
    "blocks": [
     {
      "cards": [
       {
        "k": "building",
        "s": "Being built",
        "t": "Hands that show the way",
        "b": "A marker shows where your hand points, and what you can take lights up.",
        "m": ""
       },
       {
        "k": "building",
        "s": "Being built",
        "t": "A small tap",
        "b": "The controller vibrates when you touch, grab or press something.",
        "m": ""
       },
       {
        "k": "building",
        "s": "Being built",
        "t": "An engine in your fingers",
        "b": "Squeeze the trigger and the engine note rises with it.",
        "m": ""
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "Menus where you look",
        "b": "Settings, map and friends open in front of you, at a size you can read.",
        "m": ""
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "Your own buttons",
        "b": "Set the controls the way you like them.",
        "m": ""
       },
       {
        "k": "building",
        "s": "Being built",
        "t": "Fly",
        "b": "Lift off, cross the city and land on a roof.",
        "m": ""
       }
      ]
     }
    ]
   },
   {
    "h": "A steady picture",
    "p": "Smooth motion matters more than anything else in a headset.",
    "blocks": [
     {
      "rows": [
       [
        "The goal",
        "72 pictures a second, held steady, with four people in the same place."
       ],
       [
        "After that",
        "80 and 90 pictures a second, on headsets that can show them."
       ],
       [
        "Your PC",
        "Lighter settings for smaller machines."
       ]
      ]
     }
    ]
   },
   {
    "h": "If you are new to it",
    "p": "",
    "blocks": [
     {
      "list": [
       "Clear some floor, and sit down if you prefer.",
       "Start in the Hub and walk before you fly.",
       "Take a break the moment you feel unwell. The city will still be there."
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
  "lead": "Testers can download the Windows version now with the password they were sent. The public version is not out yet.",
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
       {
        "k": "now",
        "s": "In testing",
        "t": "Windows PC, for testers",
        "b": "Played on a Quest by Link cable or Air Link. Needs a password.",
        "m": "Tester download",
        "a": "testers"
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "Windows PC, for everyone",
        "b": "The same, with no password.",
        "m": ""
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "From the cloud",
        "b": "Nothing to download. It opens in the Quest's own browser.",
        "m": "About streaming",
        "a": "cloud"
       }
      ]
     }
    ]
   },
   {
    "h": "Install on a PC",
    "p": "",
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
    "h": "Ask to be a tester",
    "p": "Tell us which headset and computer you have.",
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
  "lead": "One world, two ways in: your own gaming PC, or a Quest that streams it from the cloud. Pick any egg to see what it holds.",
  "note": "A full egg is in testing. Half full is being built. An empty one is planned.",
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
        "b": "One sign-in and your avatar. Then you choose: play on your own PC, or from the cloud.",
        "m": "How to play",
        "a": "get-started",
        "w": 0
       },
       {
        "k": "now",
        "s": "In testing",
        "t": "On your own PC",
        "b": "The city runs on your Windows PC and your Quest is the screen, by cable or over Wi-Fi.",
        "m": "The Windows version",
        "a": "download",
        "w": -1
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "From the cloud",
        "b": "A strong computer somewhere else runs the city and streams it to your Quest, inside its own browser.",
        "m": "About streaming",
        "a": "cloud",
        "w": -2
       },
       {
        "k": "building",
        "s": "Being built",
        "t": "One shared world",
        "b": "Whichever way you come in, you stand in the same place as everyone else.",
        "m": "Playing together",
        "a": "together",
        "w": -3
       }
      ]
     }
    ]
   },
   {
    "h": "The world",
    "p": "Places to be, and people to be there with.",
    "blocks": [
     {
      "cards": [
       {
        "k": "building",
        "s": "Being built",
        "t": "Seventeen eggs",
        "b": "Every world is an egg: a driving desert, a city of riddles, a library, a museum and more.",
        "m": "See the worlds",
        "a": "worlds",
        "w": 2
       },
       {
        "k": "building",
        "s": "Being built",
        "t": "Portals and keys",
        "b": "Doors between worlds, and rules for who may come in. A private room opens only for your key.",
        "m": "About portals",
        "a": "portals",
        "w": 1
       },
       {
        "k": "building",
        "s": "Being built",
        "t": "Avatars",
        "b": "Choose who you are, then wear the clothes, watches and bags you find in the stores.",
        "m": "About avatars",
        "a": "avatars",
        "w": 5
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "Library",
        "b": "Free books, story time, book clubs and a desk for giving books.",
        "m": "The Library",
        "a": "worlds-library",
        "w": 8
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "Museum",
        "b": "Art at full size, living artists, talks and tours.",
        "m": "The Museum",
        "a": "worlds-museum",
        "w": 9
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "Games and riddles",
        "b": "The City of Brass, the Brass Blade and a trading floor with no real trades.",
        "m": "Games",
        "a": "games",
        "w": 3
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "Shows and events",
        "b": "A studio for streamers, a camera for their viewers and a midnight countdown.",
        "m": "Shows and events",
        "a": "events",
        "w": 6
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "Panels you fly into",
        "b": "A panel on a building or along a road can be a portal. Go through it and you land in the store it shows.",
        "m": "About portals",
        "a": "portals",
        "w": -4
       }
      ]
     }
    ]
   },
   {
    "h": "The stores",
    "p": "Rooms you walk around in, with things you can really buy.",
    "blocks": [
     {
      "cards": [
       {
        "k": "building",
        "s": "Being built",
        "t": "Cars",
        "b": "Sit in, start it, hear it and drive it. Then change the paint, the inside and the wheels.",
        "m": "About the cars",
        "a": "cars",
        "w": 4
       },
       {
        "k": "building",
        "s": "Being built",
        "t": "Clothing",
        "b": "See a piece on your avatar, then get the real one sent home.",
        "m": "About clothing",
        "a": "clothing",
        "w": 5
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "Virtual items",
        "b": "Clothes, car paint and furniture that live in Faberland.",
        "m": "Virtual items",
        "a": "items",
        "w": 16
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "Sellers and brands",
        "b": "People and brands with stores of their own, on 48 spaces with published prices.",
        "m": "Sell with us",
        "a": "sellers",
        "w": -5
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "An egg of your own",
        "b": "Choose the glass, the engraving and what is inside. You can already try the first part here.",
        "m": "Design your egg",
        "a": "eggs",
        "w": -6
       },
       {
        "k": "later",
        "s": "Coming later",
        "t": "Furniture in your room",
        "b": "Point your phone at the floor and see the sofa standing there.",
        "m": "Shop from home",
        "a": "at-home",
        "w": 1
       },
       {
        "k": "later",
        "s": "Coming later",
        "t": "Groceries",
        "b": "Fill a basket, watch the total, and a partner brings it to your door.",
        "m": "Shop from home",
        "a": "at-home",
        "w": 7
       }
      ]
     }
    ]
   },
   {
    "h": "What keeps it running",
    "p": "The parts you only notice when they are missing.",
    "blocks": [
     {
      "cards": [
       {
        "k": "building",
        "s": "Being built",
        "t": "Playing together",
        "b": "Voice with a mute button, text chat, friends, and a squad of six that can split up and rejoin.",
        "m": "Playing together",
        "a": "together",
        "w": 0
       },
       {
        "k": "building",
        "s": "Being built",
        "t": "Paying and delivery",
        "b": "One checkout for every store. You finish on your phone, and the seller sends it.",
        "m": "How paying works",
        "a": "paying",
        "w": -5
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "Stores that change by themselves",
        "b": "New stock, new looks and even new eggs appear without a new download.",
        "m": "For sellers",
        "a": "sellers",
        "w": 5
       },
       {
        "k": "building",
        "s": "Being built",
        "t": "One account",
        "b": "Your avatar, your things and your friends are there in every egg.",
        "m": "My account",
        "a": "account",
        "w": 1
       },
       {
        "k": "now",
        "s": "In testing",
        "t": "Testing",
        "b": "Invited testers play each new build before anyone else.",
        "m": "Where we are",
        "a": "progress",
        "w": -1
       },
       {
        "k": "building",
        "s": "Being built",
        "t": "Safe for everyone",
        "b": "Mute, block and report, and clear rules for all.",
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
  "lead": "What is in testing, what is being built, and what comes after. No dates until we are sure of them.",
  "note": "",
  "actions": [],
  "sections": [
   {
    "h": "In testing",
    "p": "",
    "blocks": [
     {
      "cards": [
       {
        "k": "now",
        "s": "In testing",
        "t": "Windows version",
        "b": "Played on a Quest by Link, by invited testers.",
        "m": "About the download",
        "a": "download"
       },
       {
        "k": "now",
        "s": "In testing",
        "t": "Spaces and map",
        "b": "48 spaces with prices, on a map you can zoom into.",
        "m": "Open the map",
        "a": "map"
       }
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
       {
        "k": "building",
        "s": "Being built",
        "t": "Front door",
        "b": "Sign in once, choose who you are and how you play.",
        "m": "How to play",
        "a": "get-started"
       },
       {
        "k": "building",
        "s": "Being built",
        "t": "Portals and keys",
        "b": "Doors between places, and who may use them.",
        "m": "About portals",
        "a": "portals"
       },
       {
        "k": "building",
        "s": "Being built",
        "t": "Cars",
        "b": "Gauges, doors, engine sound and the driving loop.",
        "m": "About the cars",
        "a": "cars"
       },
       {
        "k": "building",
        "s": "Being built",
        "t": "Playing together",
        "b": "Voice, chat, friends and squads.",
        "m": "Playing together",
        "a": "together"
       },
       {
        "k": "building",
        "s": "Being built",
        "t": "Stores and checkout",
        "b": "Buying inside a store, in test mode for now.",
        "m": "How paying works",
        "a": "paying"
       },
       {
        "k": "building",
        "s": "Being built",
        "t": "Safety tools",
        "b": "Mute, block and report.",
        "m": "Safety",
        "a": "safety"
       },
       {
        "k": "building",
        "s": "Being built",
        "t": "AI connection",
        "b": "Ask your assistant about Faberland.",
        "m": "Use your AI",
        "a": "connect-ai"
       }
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
       {
        "k": "planned",
        "s": "Planned",
        "t": "The first ten worlds",
        "b": "From the Hub to the Museum.",
        "m": "See the worlds",
        "a": "worlds"
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "Play from the cloud",
        "b": "Stream it to a Quest, with no gaming PC.",
        "m": "About streaming",
        "a": "cloud"
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "Seller uploads",
        "b": "Send files and approve items online.",
        "m": "For sellers",
        "a": "sellers"
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "Shows and events",
        "b": "A studio, a camera for viewers, talks and story time.",
        "m": "Shows and events",
        "a": "events"
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "Games and riddles",
        "b": "Starting with the City of Brass.",
        "m": "Games",
        "a": "games"
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "Virtual items",
        "b": "Clothes, paint and furniture that live here.",
        "m": "Virtual items",
        "a": "items"
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "An egg of your own",
        "b": "A place to design one and fill it.",
        "m": "Try the designer",
        "a": "eggs"
       }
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
       {
        "k": "later",
        "s": "Coming later",
        "t": "Seven more worlds",
        "b": "Forest, garden, northern lights and more.",
        "m": "See them",
        "a": "worlds"
       },
       {
        "k": "later",
        "s": "Coming later",
        "t": "Furniture and groceries",
        "b": "Seen in your room through your phone, or brought to your door.",
        "m": "Shop from home",
        "a": "at-home"
       },
       {
        "k": "later",
        "s": "Coming later",
        "t": "Your own face and moves",
        "b": "Avatars that look and move like you.",
        "m": "About avatars",
        "a": "avatars"
       }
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
  "lead": "The design of the first egg, and pictures from the current VR build. All of it is still changing.",
  "note": "",
  "actions": [],
  "sections": [
{"h": "The first egg: The Library", "p": "The design of the first world, by day and at night.", "blocks": [{"pics": "library"}]},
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
        "Open the map",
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
  "lead": "We are a Montreal technology company building Faberland. Development began in May 2023 and was funded entirely by the founders.",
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
        "b": "President and CTO. Platform architecture and 3D production.",
        "m": ""
       },
       {
        "s": "",
        "t": "Vincent Trudel Akotehin",
        "b": "Secretary and COO. Corporate administration, business development and communications.",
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
  "lead": "Short answers about visiting, accounts, selling and testing.",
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
   ],
   [
    "How it works",
    "how-it-works"
   ]
  ]
 },
 "safety": {
  "title": "Safety",
  "h1": "You decide who gets close.",
  "lead": "Faberland is full of other people. These are the tools and the rules that keep it pleasant.",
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
        "b": "One press and you no longer hear them.",
        "m": ""
       },
       {
        "k": "building",
        "s": "Being built",
        "t": "Block",
        "b": "They cannot talk to you, follow you or join you.",
        "m": ""
       },
       {
        "k": "building",
        "s": "Being built",
        "t": "Report",
        "b": "Tell us what happened. It goes to our team, with who and where.",
        "m": ""
       },
       {
        "k": "building",
        "s": "Being built",
        "t": "Leave",
        "b": "Your room is one step away, and it opens only for your key.",
        "m": "Portals and keys",
        "a": "portals"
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
        "b": "A team that reads reports and acts on them.",
        "m": ""
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "An age rating",
        "b": "Set before the public launch, and shown here.",
        "m": ""
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "Full terms",
        "b": "Reviewed by a lawyer.",
        "m": "The terms today",
        "a": "terms"
       }
      ]
     }
    ]
   },
   {
    "h": "Your information",
    "p": "",
    "blocks": [
     {
      "cards": [
       {
        "s": "",
        "t": "Privacy",
        "b": "What we keep, why, and how to have it deleted.",
        "m": "Read it",
        "a": "privacy"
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
  "lead": "One form for everything: questions, selling, testing, partnerships and problems.",
  "note": "",
  "actions": [],
  "sections": [],
  "end": []
 },
 "signup": {
  "title": "Sign up",
  "h1": "Create your account.",
  "lead": "One account for the website, the worlds and your store.",
  "note": "",
  "actions": [],
  "sections": [{"h": "What one account does", "p": "", "blocks": [{"cards": [{"k": "building", "s": "Being built", "t": "Opens every world", "b": "The same name and the same things, whichever door you use.", "m": "Portals and keys", "a": "portals"}, {"s": "", "t": "Keeps your orders", "b": "Clothing you buy here, and where each parcel is.", "m": "Open the shop", "a": "shop"}, {"s": "", "t": "Holds your spaces", "b": "The places you rent, and the day each one ends.", "m": "See the spaces", "a": "spaces"}, {"k": "planned", "s": "Planned", "t": "Remembers your avatar", "b": "Your look, your garage and your room, on any headset.", "m": "About avatars", "a": "avatars"}]}]}],
  "end": []
 },
 "login": {
  "title": "Log in",
  "h1": "Log in.",
  "lead": "Enter your email and we send you a code.",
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
    "p": "What you have in the city will show here.",
    "blocks": [
     {
      "cards": [
       {
        "k": "planned",
        "s": "Planned",
        "t": "Your avatar",
        "b": "How you look in every world.",
        "m": "About avatars",
        "a": "avatars"
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "Your things",
        "b": "Clothes, car paint, furniture and what you won.",
        "m": "Virtual items",
        "a": "items"
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "Your rooms and keys",
        "b": "Places that open for you, and who else may come in.",
        "m": "Portals and keys",
        "a": "portals"
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "Your garage",
        "b": "The cars you saved, in the colours you chose.",
        "m": "About the cars",
        "a": "cars"
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "Your friends",
        "b": "Who is in the city now.",
        "m": "Playing together",
        "a": "together"
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "Your worlds",
        "b": "Worlds you build under your own name.",
        "m": "Create a world",
        "a": "creators"
       }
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
       {
        "s": "",
        "t": "Play",
        "b": "How to get in and what you need.",
        "m": "How to play",
        "a": "get-started"
       },
       {
        "s": "",
        "t": "Download",
        "b": "The tester version, with your password.",
        "m": "Tester page",
        "a": "testers"
       },
       {
        "s": "",
        "t": "Shop",
        "b": "Faberland clothing for the real you.",
        "m": "Open the shop",
        "a": "shop"
       },
       {
        "s": "",
        "t": "Sell",
        "b": "Get your products ready.",
        "m": "For sellers",
        "a": "sellers"
       },
       {
        "s": "",
        "t": "Your AI",
        "b": "Connect your assistant to Faberland.",
        "m": "Set it up",
        "a": "connect-ai"
       },
       {
        "s": "",
        "t": "Help",
        "b": "Ask us anything, or ask to have your account deleted.",
        "m": "Write to us",
        "a": "contact"
       }
      ]
     }
    ]
   }
  ],
  "end": []
 },
 "map": {
  "title": "Map",
  "h1": "The city map.",
  "lead": "Turn the city, zoom in, and tap any numbered space to see its size and monthly price.",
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
  "lead": "Enter the password you were sent and the Windows build is yours to download.",
  "note": "",
  "actions": [],
  "sections": [],
  "end": []
 }
}
export const PLOTS = {"1": [65, "Market", "Medium", 1], "2": [58, "Market", "Medium", 1], "3": [72, "Market", "Medium", 1], "4": [55, "Market", "Medium", 0], "5": [68, "Market", "Medium", 1], "6": [62, "Market", "Medium", 1], "7": [59, "Market", "Medium", 0], "8": [75, "Market", "Medium", 1], "9": [53, "Market", "Medium", 1], "10": [70, "Market", "Medium", 1], "11": [64, "Market", "Medium", 1], "12": [57, "Market", "Medium", 1], "13": [73, "Central", "Small", 1], "14": [56, "Central", "Small", 1], "15": [69, "Central", "Small", 1], "16": [78, "Central", "Small", 1], "17": [71, "Central", "Small", 1], "18": [80, "Central", "Small", 1], "19": [67, "Central", "Small", 1], "20": [76, "Central", "Small", 1], "21": [74, "Central", "Small", 0], "22": [79, "Central", "Small", 1], "23": [81, "Central", "Small", 0], "24": [66, "Central", "Large", 1], "25": [77, "Central", "Large", 1], "26": [72, "Central", "Large", 1], "27": [75, "Central", "Large", 1], "28": [82, "Central", "Large", 1], "29": [65, "Arts", "Small", 1], "30": [78, "Arts", "Small", 0], "31": [85, "Arts", "Medium", 1], "32": [88, "Arts", "Small", 1], "33": [90, "Arts", "Medium", 1], "34": [83, "Arts", "Small", 1], "35": [87, "Arts", "Medium", 1], "36": [84, "Arts", "Small", 1], "37": [89, "Arts", "Medium", 1], "38": [92, "Arts", "Small", 1], "39": [82, "Arts", "Small", 1], "40": [86, "Arts", "Small", 1], "41": [85, "Arts", "Small", 0], "42": [88, "Arts", "Small", 1], "43": [91, "Arts", "Small", 1], "44": [84, "Arts", "Medium", 1], "45": [87, "Arts", "Small", 1], "46": [83, "Arts", "Medium", 1], "47": [89, "Arts", "Small", 1], "48": [95, "Arts", "Small", 1]}
