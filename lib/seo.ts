// What search engines and shared links are told about each page. Say only what is true today: "planned" and "being built" stay in.
import { PAGES, PICS, titleOf, pathOf } from "@/lib/content"
import { SITE_URL } from "@/lib/site"

const ABOUT: Record<string, string> = {
  home: "Faberland is a virtual reality city made for Meta Quest, with eighteen worlds to explore and stores you walk into. In testing now, built in Montreal.",
  worlds: "See the eighteen worlds planned for Faberland, a VR city for Meta Quest. Each one is an egg with its own place inside, from a desert road to a glass mall.",
  experiences: "Drive, fly, solve riddles and visit with friends: what you will be able to do in Faberland, a VR city for Meta Quest, and where each part stands today.",
  portals: "How portals will work in Faberland: doors between VR worlds that show you the other side before you walk in, and keys that decide who may enter.",
  avatars: "Your Faberland avatar walks, drives and shops with you in every world. See how you will choose one, dress it and keep it wherever you go.",
  together: "Meet friends in Faberland, talk as if you were side by side and travel as a group. Shared visits in VR are being tested with up to four people.",
  games: "Riddles, driving and games planned for Faberland, a VR city for Meta Quest. The first enigma waits in the City of Brass and wins you the Brass Blade.",
  events: "Shows, streams and gatherings planned for Faberland: places in VR to watch something together, and the tools for whoever is on stage.",
  stores: "Virtual stores made to walk into with a Meta Quest: look at things in their real size, then pay on your phone. The first ones are being built.",
  shop: "Clothing from Faberland for the real you, printed when it is ordered and sent to your home. The shop is still being set up.",
  spaces: "Rent a store space in Faberland, a VR city for Meta Quest. 48 spaces with a fixed monthly price, from $53 to $95. Rentals run in test mode until launch.",
  cars: "Virtual cars for Faberland: open the door, sit down, start the engine and drive. They are being built now for Meta Quest.",
  clothing: "The plan for trying clothing on in VR: your avatar wears the piece in your size and you look from every side. Not open yet.",
  items: "Outfits for your avatar, colours for your car and lamps for your room: the virtual items planned for Faberland. Nothing is for sale yet.",
  "at-home": "Furniture you can stand next to in your own room and groceries you pick by hand in VR. Both are planned for Faberland, after the first stores.",
  paying: "How paying and delivery work in Faberland: one checkout for every store and no card numbers typed in the air. Payments in the city are in test mode.",
  sellers: "Bring your products into a virtual store in Faberland. See which files, photos and measurements to get ready, how review works, and tell us what you sell.",
  creators: "A place of your own in Faberland, separate from the shopping streets. See how building a VR world will work, and send us your idea.",
  eggs: "Design a Faberland egg in 3D in your browser. Choose the enamel, the pattern and the metal, and watch it change in front of you.",
  "connect-ai": "Add Faberland to your AI assistant by MCP. It can list the worlds, look up spaces and prices, explain how to sell and send us a message.",
  "get-started": "What you need to play Faberland: a Meta Quest and, during testing, a Windows PC. See the two ways in and what a first visit is like.",
  cloud: "The plan for playing Faberland with no gaming PC: a strong computer elsewhere runs the city and your Meta Quest shows it in its browser. Not open yet.",
  headset: "How Faberland feels in a Meta Quest: look around by turning your head, reach for things with your hands, and keep a steady picture. Tips if VR is new to you.",
  download: "Testers can download the Windows version of Faberland with the password they were sent. See how to install it, and how to ask to be a tester.",
  "how-it-works": "How Faberland works, in one 3D map: two ways in, eighteen worlds, the stores and what keeps it running. See what is in testing and what is planned.",
  progress: "Where Faberland stands: what is in testing, what is being built, what is planned and what comes later. No dates until we are sure of them.",
  showcase: "Pictures of the eighteen Faberland worlds and of the current VR build. Everything you see is still changing.",
  company: "Visser Studio Inc. is the Montreal technology company building Faberland, a VR city for Meta Quest. Development began in May 2023, funded by its founders.",
  faq: "Short answers about Faberland: what you need to visit, how accounts work, renting a space, selling, and joining the test.",
  safety: "How Faberland will keep VR pleasant: the tools to mute, block, report or leave that are being built, and the rules everyone follows.",
  terms: "The terms for using Faberland, renting a space, buying clothing and selling, in plain words, while it is in testing.",
  privacy: "What Faberland collects, why, how long it is kept, and how to ask for a copy or have it deleted.",
  cookies: "The few cookies Faberland uses: to keep you signed in and to remember tester access. Page statistics work without cookies.",
  contact: "Write to the Faberland team in Montreal about selling, testing, partnerships or a problem. One form for everything.",
  hub: "The Hub of Faberland in 3D, with a portal to each of the seventeen other worlds around it. Pick one and step through.",
  map: "The 48 spaces for rent in Faberland, on a 3D plan. Tap a number to see its size and monthly price.",
}
const STATE: Record<string, string> = { building: "Being built for Faberland, a VR city on Meta Quest.", planned: "Planned for Faberland, a VR city on Meta Quest.", later: "Coming later to Faberland, a VR city on Meta Quest." }
const world = (id: string) => (id.startsWith("worlds-") ? id.slice(7) : "")

export function aboutOf(id: string) {
  const p = PAGES[id]
  return ABOUT[id] ?? (world(id) ? `${p.lead} ${STATE[p.sections[0].blocks.flatMap((b) => b.status ?? [])[0]]}` : p?.lead || titleOf(id))
}

/** The picture a shared link shows: 1200 by 630, made by the page's own egg. */
export const shareOf = (id: string) => ({ url: `${SITE_URL}/img/share/${world(id) || "faberland"}.jpg`, alt: world(id) ? `${PAGES[id].h1}, an egg with a world inside, on the clouds.` : "Decorated eggs, each with a world inside, floating above the clouds." })

/** Every picture a page shows, for the image part of the sitemap. */
export const picturesOf = (id: string) => (PICS[world(id)] ?? []).map(([file]) => `${SITE_URL}/img/${world(id)}/${file}.webp`)

const at = (id: string) => SITE_URL + (id === "home" ? "/" : pathOf(id))
const MAKER = { "@type": "Organization", "@id": `${SITE_URL}/#maker`, name: "Visser Studio Inc.", url: `${SITE_URL}/company`, logo: `${SITE_URL}/img/mark-star.png`, foundingDate: "2025-02-21", address: { "@type": "PostalAddress", addressLocality: "Montreal", addressRegion: "QC", addressCountry: "CA" } }

/** The same facts the page shows, in the form search engines read (schema.org). No prices, ratings or products: nothing is on sale yet. */
export function factsOf(id: string) {
  const out: object[] = []
  if (id === "home") out.push({ "@type": "WebSite", "@id": `${SITE_URL}/#site`, name: "Faberland", url: at("home"), description: aboutOf("home"), inLanguage: "en", publisher: { "@id": MAKER["@id"] } })
  if (id === "home" || id === "company") out.push(MAKER)
  if (world(id)) out.push({ "@type": "BreadcrumbList", itemListElement: ["home", "worlds", id].map((k, i) => ({ "@type": "ListItem", position: i + 1, name: k === "home" ? "Faberland" : k === "worlds" ? "Worlds" : PAGES[id].h1, item: at(k) })) })
  if (id === "contact") out.push({ "@type": "FAQPage", mainEntity: PAGES.contact.sections.flatMap((s) => s.blocks.flatMap((b) => b.rows ?? [])).map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) })
  return out.length ? `<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@graph": out }).replace(/</g, "\\u003c")}</script>` : ""
}
