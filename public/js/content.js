// Page text. Same facts as the December 23 pages; edit here.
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
export const PAGES = {
 "worlds": {
  "title": "Worlds",
  "h1": "Ten worlds.",
  "lead": "Each world is an egg with its own place inside. The Hub Plaza has one portal to each of the others.",
  "note": "Worlds are still being designed and built, so details can change.",
  "actions": [],
  "sections": [
   {
    "h": "The first ten",
    "p": "",
    "blocks": [
     {
      "cards": [
       {
        "k": "planned",
        "s": "Planned",
        "t": "Hub Plaza",
        "b": "Where everyone arrives.",
        "m": "Look inside",
        "a": "worlds-hub-plaza"
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "Private Room",
        "b": "A room that is yours.",
        "m": "Look inside",
        "a": "worlds-private-room"
       },
       {
        "k": "building",
        "s": "Being built",
        "t": "Desert Egg",
        "b": "The driving world.",
        "m": "Look inside",
        "a": "worlds-desert"
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "City of Brass",
        "b": "A city of riddles.",
        "m": "Look inside",
        "a": "worlds-city-of-brass"
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "Dealership",
        "b": "Used and classic cars.",
        "m": "Look inside",
        "a": "worlds-dealership"
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "Fashion District",
        "b": "Clothes and brand stores.",
        "m": "Look inside",
        "a": "worlds-fashion-district"
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "Streamer Studio",
        "b": "Broadcast from inside.",
        "m": "Look inside",
        "a": "worlds-streamer-studio"
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "Christmas Snow Globe",
        "b": "A winter market in a globe.",
        "m": "Look inside",
        "a": "worlds-christmas-snow-globe"
       },
       {
        "k": "planned",
        "s": "Planned",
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
    "h": "Coming after",
    "p": "These show as locked eggs until they open.",
    "blocks": [
     {
      "list": [
       "Oak Forest",
       "Shooting Range",
       "Garden",
       "New Year's Countdown",
       "Aurora Glass",
       "Sky Falls",
       "The Atelier"
      ]
     }
    ]
   }
  ],
  "end": [
   [
    "Things to do",
    "experiences"
   ],
   [
    "Create your own",
    "creators"
   ]
  ]
 },
 "worlds-hub-plaza": {
  "title": "World: Hub Plaza",
  "h1": "Hub Plaza",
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
       "An info pavilion that teaches the basics",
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
    "Next: Private Room",
    "worlds-private-room"
   ],
   [
    "All worlds",
    "worlds"
   ]
  ]
 },
 "worlds-private-room": {
  "title": "World: Private Room",
  "h1": "Private Room",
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
    "Next: Desert Egg",
    "worlds-desert"
   ],
   [
    "All worlds",
    "worlds"
   ]
  ]
 },
 "worlds-desert": {
  "title": "World: Desert Egg",
  "h1": "Desert Egg",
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
       "A loop road",
       "A start and finish pit",
       "Low flying over the trees"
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
    "Next: City of Brass",
    "worlds-city-of-brass"
   ],
   [
    "All worlds",
    "worlds"
   ]
  ]
 },
 "worlds-city-of-brass": {
  "title": "World: City of Brass",
  "h1": "City of Brass",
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
       "Three streets to search",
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
    "Next: Dealership",
    "worlds-dealership"
   ],
   [
    "All worlds",
    "worlds"
   ]
  ]
 },
 "worlds-dealership": {
  "title": "World: Dealership",
  "h1": "Dealership",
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
       "A test drive lane to the desert",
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
    "Next: Fashion District",
    "worlds-fashion-district"
   ],
   [
    "All worlds",
    "worlds"
   ]
  ]
 },
 "worlds-fashion-district": {
  "title": "World: Fashion District",
  "h1": "Fashion District",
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
    "Next: Streamer Studio",
    "worlds-streamer-studio"
   ],
   [
    "All worlds",
    "worlds"
   ]
  ]
 },
 "worlds-streamer-studio": {
  "title": "World: Streamer Studio",
  "h1": "Streamer Studio",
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
       "A main stage and audience",
       "A green room and photo booth",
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
    "Next: Christmas Snow Globe",
    "worlds-christmas-snow-globe"
   ],
   [
    "All worlds",
    "worlds"
   ]
  ]
 },
 "worlds-christmas-snow-globe": {
  "title": "World: Christmas Snow Globe",
  "h1": "Christmas Snow Globe",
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
  "lead": "A tall reading hall with books that are free to share, and books given by the people who hold their rights.",
  "note": "",
  "actions": [],
  "sections": [
   {
    "h": "What's inside",
    "p": "",
    "blocks": [
     {
      "list": [
       "A reading hall",
       "A story circle",
       "A donation desk, later"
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
       "An atrium",
       "A first room of masterpieces",
       "Guided visits, later"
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
    "Next: Hub Plaza",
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
        "t": "Explore",
        "b": "Walk through portals from one world to the next.",
        "m": "See the worlds",
        "a": "worlds"
       },
       {
        "k": "building",
        "s": "Being built",
        "t": "Drive",
        "b": "Get in a car, start it, hear it and take it round a mountain loop.",
        "m": "About cars",
        "a": "cars"
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "Solve riddles",
        "b": "The first enigma in the City of Brass wins you the Brass Blade.",
        "m": "The City of Brass",
        "a": "worlds-city-of-brass"
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "Trading floor",
        "b": "A loud floor to talk markets. Nothing is bought or sold there.",
        "m": ""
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
        "b": "Share a session and talk, with a mute button.",
        "m": ""
       },
       {
        "k": "building",
        "s": "Being built",
        "t": "Your own room",
        "b": "Invite guests in with your key.",
        "m": "The Private Room",
        "a": "worlds-private-room"
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "Watch a show",
        "b": "Sit in the audience while a streamer broadcasts from inside.",
        "m": "Streamer Studio",
        "a": "worlds-streamer-studio"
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
        "b": "Walk in and look at products from every side.",
        "m": "About stores",
        "a": "stores"
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "Library",
        "b": "Free books in a quiet hall, with a story circle.",
        "m": "The Library",
        "a": "worlds-library"
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "Museum",
        "b": "Art at full size, starting with works museums share for free.",
        "m": "The Museum",
        "a": "worlds-museum"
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
    "See progress",
    "progress"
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
        "m": "Fashion District",
        "a": "worlds-fashion-district"
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "Brand stores",
        "b": "The first one or two brands at launch, more after.",
        "m": "Bring your brand",
        "a": "sellers"
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "Clothing",
        "b": "Seen on your avatar, in your size.",
        "m": "About clothing",
        "a": "clothing"
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "Cars",
        "b": "A showroom linked to real cars for sale.",
        "m": "About cars",
        "a": "cars"
       },
       {
        "k": "later",
        "s": "Later",
        "t": "Furniture at home",
        "b": "Place a piece in your own room through the headset before you buy.",
        "m": ""
       },
       {
        "k": "later",
        "s": "Later",
        "t": "Groceries",
        "b": "Pick up food in a store and have it delivered, with a partner.",
        "m": ""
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
        "t": "Walk in",
        "b": "Choose a store on the street.",
        "s": ""
       },
       {
        "t": "Look closely",
        "b": "Walk around products and see their size.",
        "s": ""
       },
       {
        "t": "Try it",
        "b": "See clothing on your avatar.",
        "k": "planned",
        "s": "Planned"
       },
       {
        "t": "Buy",
        "b": "Pay, and the seller sends it to you.",
        "k": "building",
        "s": "Being built"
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
  "lead": "Cars in Faberland are for looking at closely, sitting in and driving.",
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
        "b": "Gauges come alive and each car starts in its own way.",
        "m": ""
       },
       {
        "k": "building",
        "s": "Being built",
        "t": "Hear it",
        "b": "Every car gets its own engine sound.",
        "m": ""
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "Change gear",
        "b": "Grab the stick on cars that come with a manual gearbox.",
        "m": ""
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "Change the paint",
        "b": "See the same car in other colours.",
        "m": ""
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "Roof and wings",
        "b": "Moving parts move, as on the real car.",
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
        "m": "Desert Egg",
        "a": "worlds-desert"
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "The Dealership",
        "b": "Used and classic cars, each linked to a real one for sale.",
        "m": "Dealership",
        "a": "worlds-dealership"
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
    "All worlds",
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
        "m": ""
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
       }
      ]
     },
     {
      "note": "A 3D fit shows how a garment hangs. It does not promise how the real one fits you."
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
    "h": "Rights and terms",
    "p": "",
    "blocks": [
     {
      "note": "Only send things you have the right to sell. Seller terms, fees and payouts will be published before selling opens."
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
    "Tell us your idea",
    "creators"
   ],
   [
    "See our worlds",
    "worlds"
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
        "b": "Choose a size and a style.",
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
    "Faberland Estates",
    "eggs"
   ],
   [
    "How it works",
    "how-it-works"
   ]
  ]
 },
 "eggs": {
  "title": "Faberland Estates",
  "h1": "A world, not only a storefront.",
  "lead": "A Faberland Estate is a private world under your own name. It starts as an egg that opens onto your land.",
  "note": "Nothing is for sale on this page. Prices and terms are not set.",
  "actions": [
   [
    "Tell us you're interested",
    "contact"
   ]
  ],
  "sections": [
   {
    "h": "The eggs",
    "p": "The glass designs so far. Names can change.",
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
    "Our worlds",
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
  "title": "How to play",
  "h1": "Put on the headset. Walk in.",
  "lead": "Faberland is made for Meta Quest. Here is every way in and where each one stands.",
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
    "h": "Ways in",
    "p": "",
    "blocks": [
     {
      "cards": [
       {
        "k": "now",
        "s": "In testing",
        "t": "Windows PC and Quest",
        "b": "Your computer does the work and you wear the headset, connected with Meta Quest Link.",
        "m": "For testers",
        "a": "download"
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "Quest on its own",
        "b": "No computer and no cable.",
        "m": ""
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "From the cloud",
        "b": "A stronger computer elsewhere does the work and streams it to your headset.",
        "m": ""
       }
      ]
     },
     {
      "note": "There is no web browser version."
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
        "t": "Sign in once",
        "b": "One account for every world and store.",
        "k": "building",
        "s": "Being built"
       },
       {
        "t": "Pick an avatar",
        "b": "Choose who you are inside.",
        "k": "building",
        "s": "Being built"
       },
       {
        "t": "Arrive at the Hub Plaza",
        "b": "The info pavilion shows you how to move and what is open.",
        "s": ""
       },
       {
        "t": "Walk through a portal",
        "b": "Each one leads to another world.",
        "s": ""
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
        "Meta Quest Link, by cable or wireless."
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
    "See the worlds",
    "worlds"
   ],
   [
    "Questions",
    "faq"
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
        "b": "Played on a Quest headset over Link. Needs a password.",
        "m": "Open the tester page",
        "a": "testers"
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "Windows PC, public",
        "b": "The same, open to everyone.",
        "m": ""
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "Meta Quest",
        "b": "Runs on the headset alone.",
        "m": ""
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
  "lead": "Faberland is a virtual world you visit with a headset. It has worlds to explore and streets of stores you can walk into.",
  "note": "Faberland is in testing.",
  "actions": [],
  "sections": [
   {
    "h": "If you're visiting",
    "p": "",
    "blocks": [
     {
      "steps": [
       {
        "t": "Get in",
        "b": "Testers run it on a Windows PC and wear a Meta Quest over Link.",
        "k": "now",
        "s": "In testing"
       },
       {
        "t": "Arrive",
        "b": "You start in the Hub Plaza and pick a portal.",
        "s": ""
       },
       {
        "t": "Look closely",
        "b": "Things are 3D. Walk around them and see them at their size.",
        "s": ""
       },
       {
        "t": "Buy",
        "b": "Choose, pay, and the seller sends it to you.",
        "k": "building",
        "s": "Being built"
       }
      ]
     }
    ]
   },
   {
    "h": "If you're selling",
    "p": "",
    "blocks": [
     {
      "steps": [
       {
        "t": "Take a space",
        "b": "48 spaces at published monthly prices, from $53 to $95.",
        "s": ""
       },
       {
        "t": "Send your products",
        "b": "A 3D model, or accurate measurements with photos.",
        "k": "planned",
        "s": "Planned"
       },
       {
        "t": "Approve them",
        "b": "Check every item in virtual reality.",
        "k": "planned",
        "s": "Planned"
       },
       {
        "t": "Open and sell",
        "b": "Your store goes live once you and Faberland have both approved it.",
        "k": "planned",
        "s": "Planned"
       }
      ]
     }
    ]
   },
   {
    "h": "Who can enter a place",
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
   }
  ],
  "end": [
   [
    "What sellers send",
    "sellers"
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
        "b": "Played on a Quest over Link, by invited testers.",
        "m": ""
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
        "t": "Accounts and avatars",
        "b": "Sign in once and choose who you are.",
        "m": ""
       },
       {
        "k": "building",
        "s": "Being built",
        "t": "Portals and keys",
        "b": "Decide who can enter a place.",
        "m": ""
       },
       {
        "k": "building",
        "s": "Being built",
        "t": "Cars",
        "b": "Gauges, doors, engine sound and the driving loop.",
        "m": ""
       },
       {
        "k": "building",
        "s": "Being built",
        "t": "Stores and checkout",
        "b": "Buying inside a store, in test mode for now.",
        "m": ""
       },
       {
        "k": "building",
        "s": "Being built",
        "t": "Playing together",
        "b": "Shared sessions with voice.",
        "m": ""
       },
       {
        "k": "building",
        "s": "Being built",
        "t": "AI connection",
        "b": "Ask your assistant about Faberland.",
        "m": "Connect",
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
        "t": "The ten worlds",
        "b": "From the Hub Plaza to the Museum.",
        "m": "See them",
        "a": "worlds"
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "Seller uploads",
        "b": "Send files and approve items online.",
        "m": ""
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "Cloud and standalone",
        "b": "Play without a PC.",
        "m": ""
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
        "s": "Later",
        "t": "Furniture in your room",
        "b": "See a piece at home through the headset.",
        "m": ""
       },
       {
        "k": "later",
        "s": "Later",
        "t": "Groceries",
        "b": "Shop for food with a delivery partner.",
        "m": ""
       },
       {
        "k": "later",
        "s": "Later",
        "t": "More worlds",
        "b": "Forest, garden, sky and more.",
        "m": ""
       }
      ]
     }
    ]
   }
  ],
  "end": [
   [
    "Ask us",
    "contact"
   ],
   [
    "Download",
    "download"
   ]
  ]
 },
 "showcase": {
  "title": "Pictures",
  "h1": "What it looks like.",
  "lead": "Pictures from the current VR build. It is still changing.",
  "note": "",
  "actions": [],
  "sections": [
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
        "A Meta Quest. Testing today also needs a Windows PC, connected over Link."
       ],
       [
        "Can I use it in a web browser?",
        "No."
       ],
       [
        "Can I visit with friends?",
        "Yes, up to four can share a session."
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
  "sections": [],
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
        "m": "Download",
        "a": "download"
       },
       {
        "s": "",
        "t": "Sell",
        "b": "Get your products ready.",
        "m": "What to send",
        "a": "sellers"
       },
       {
        "s": "",
        "t": "Your AI",
        "b": "Connect your assistant to Faberland.",
        "m": "Connect",
        "a": "connect-ai"
       },
       {
        "k": "planned",
        "s": "Planned",
        "t": "Your rooms and worlds",
        "b": "Rooms and worlds of your own will show here.",
        "m": ""
       },
       {
        "s": "",
        "t": "Help",
        "b": "Ask us anything, or ask to have your account deleted.",
        "m": "Contact",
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
  "h1": "Tester access",
  "lead": "",
  "note": "",
  "actions": [],
  "sections": [],
  "end": []
 }
}
export const PLOTS = {"1": [65, "Market", "Medium", 1], "2": [58, "Market", "Medium", 1], "3": [72, "Market", "Medium", 1], "4": [55, "Market", "Medium", 0], "5": [68, "Market", "Medium", 1], "6": [62, "Market", "Medium", 1], "7": [59, "Market", "Medium", 0], "8": [75, "Market", "Medium", 1], "9": [53, "Market", "Medium", 1], "10": [70, "Market", "Medium", 1], "11": [64, "Market", "Medium", 1], "12": [57, "Market", "Medium", 1], "13": [73, "Central", "Small", 1], "14": [56, "Central", "Small", 1], "15": [69, "Central", "Small", 1], "16": [78, "Central", "Small", 1], "17": [71, "Central", "Small", 1], "18": [80, "Central", "Small", 1], "19": [67, "Central", "Small", 1], "20": [76, "Central", "Small", 1], "21": [74, "Central", "Small", 0], "22": [79, "Central", "Small", 1], "23": [81, "Central", "Small", 0], "24": [66, "Central", "Large", 1], "25": [77, "Central", "Large", 1], "26": [72, "Central", "Large", 1], "27": [75, "Central", "Large", 1], "28": [82, "Central", "Large", 1], "29": [65, "Arts", "Small", 1], "30": [78, "Arts", "Small", 0], "31": [85, "Arts", "Medium", 1], "32": [88, "Arts", "Small", 1], "33": [90, "Arts", "Medium", 1], "34": [83, "Arts", "Small", 1], "35": [87, "Arts", "Medium", 1], "36": [84, "Arts", "Small", 1], "37": [89, "Arts", "Medium", 1], "38": [92, "Arts", "Small", 1], "39": [82, "Arts", "Small", 1], "40": [86, "Arts", "Small", 1], "41": [85, "Arts", "Small", 0], "42": [88, "Arts", "Small", 1], "43": [91, "Arts", "Small", 1], "44": [84, "Arts", "Medium", 1], "45": [87, "Arts", "Small", 1], "46": [83, "Arts", "Medium", 1], "47": [89, "Arts", "Small", 1], "48": [95, "Arts", "Small", 1]}
