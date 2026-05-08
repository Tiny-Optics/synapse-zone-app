import { faker } from '@faker-js/faker';

export type CommunityCategory =
  | 'Art & Heritage'
  | 'Island Traditions'
  | 'Learning Resources'
  | 'Event Planning'
  | 'Travel Stories';

export interface CommunityAuthor {
  id: string;
  name: string;
  initials: string;
  location: string;
  avatarColor: { bg: string; text: string };
  joinYear: number;
  bio: string;
}

export interface CommunityReply {
  id: string;
  author: CommunityAuthor;
  content: string;
  date: string;
  likes: number;
}

export interface CommunityPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: CommunityCategory;
  author: CommunityAuthor;
  location: string;
  date: string;
  imageUrl?: string;
  likes: number;
  replies: CommunityReply[];
  featured: boolean;
}

const avatarColors = [
  { bg: '#e49038', text: '#ffffff' },
  { bg: '#3e494a', text: '#ffffff' },
  { bg: '#5b8fa8', text: '#ffffff' },
  { bg: '#7bb8c8', text: '#3e494a' },
  { bg: '#8dbfcc', text: '#3e494a' },
];

const AUTHORS_RAW = [
  { name: 'Marcus Alleyne', location: 'Port of Spain, Trinidad', joinYear: 2023, bio: 'Photographer and cultural researcher documenting everyday Caribbean life.' },
  { name: 'Kezia Joseph', location: 'Bridgetown, Barbados', joinYear: 2022, bio: 'Cultural programme producer and oral history archivist.' },
  { name: 'Desmond Murray', location: 'Kingston, Jamaica', joinYear: 2023, bio: 'Reggae musician and independent music producer.' },
  { name: 'Celeste Beaumont', location: 'Fort-de-France, Martinique', joinYear: 2024, bio: 'Educator and Creole language advocate at the Université des Antilles.' },
  { name: 'Rhea Thomas', location: 'Castries, St. Lucia', joinYear: 2022, bio: 'Gallery director and documentary photography curator.' },
  { name: 'Andre Beckford', location: 'Kingston, Jamaica', joinYear: 2024, bio: 'Events organiser and community builder across the Caribbean.' },
  { name: 'Yolanda Baptiste', location: 'Pointe-à-Pitre, Guadeloupe', joinYear: 2023, bio: 'Culinary historian and food writer specialising in Antillean cuisine.' },
  { name: 'Kai Solomon', location: 'Nassau, Bahamas', joinYear: 2023, bio: 'Music promoter and independent label founder.' },
  { name: 'Nadine Clarke', location: 'Montego Bay, Jamaica', joinYear: 2024, bio: 'Travel writer and eco-tourism advocate.' },
  { name: 'Theo Celestine', location: 'Roseau, Dominica', joinYear: 2022, bio: 'Historian and specialist in Eastern Caribbean folklore.' },
  { name: 'Priya Ramsaran', location: 'Chaguanas, Trinidad', joinYear: 2023, bio: 'Food blogger and home chef preserving Indo-Caribbean recipes.' },
  { name: 'Omar Browne', location: 'Speightstown, Barbados', joinYear: 2024, bio: 'Marine photographer and coastal conservation advocate.' },
];

function initials(name: string) {
  return name.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2);
}

const POSTS_RAW: Omit<CommunityPost, 'id' | 'author' | 'replies'>[] = [
  {
    title: 'The Disappearing Art of Hand-Painted Signage in Port of Spain',
    excerpt: 'Walking down Charlotte Street used to mean passing a dozen sign painters at work. Today, most have closed their shops. What happened, and who is still keeping the craft alive?',
    content: 'Walking down Charlotte Street in Port of Spain used to mean passing a dozen sign painters at work in their open shopfronts — brushes loaded with enamel, stencils taped to plywood, a radio somewhere in the back. The smell of turpentine was as familiar as the roti shops next door.\n\nToday, most of those shops are gone. Digital printing arrived in the 1990s and was cheaper, faster, and required no apprenticeship. By 2010, hand-painted signage had become a rarity. The men who made it a living are now in their 60s and 70s, and few have passed on the trade.\n\nI\'ve spent the last six months trying to document the ones who remain. There are perhaps eight active sign painters left in Trinidad who work entirely by hand. The most prolific is a man named Bertrand Gonzales, who has worked out of a yard in Belmont for 44 years. His client list is a who\'s who of old Port of Spain commerce — rum shops, parlours, roti shops, dry goods stores.\n\nBertrand\'s technique is startlingly precise. He uses no projector, no grid — just a brush, a steady hand, and forty years of muscle memory. He can paint a 4-foot letter in under three minutes and charges TT$800 for a standard shop front sign. "Digital cheaper," he told me, "but nobody walking past a digital sign and stop to look."',
    category: 'Art & Heritage',
    location: 'Port of Spain, Trinidad',
    date: '2026-04-28',
    imageUrl: 'https://picsum.photos/seed/signage/800/450',
    likes: 47,
    featured: true,
  },
  {
    title: 'Keeping Pelau Authentic: Lessons from My Grandmother\'s Kitchen',
    excerpt: 'The difference between a good pelau and a great one isn\'t the recipe — it\'s the burnt rice at the bottom, the fresh coconut milk, and the patience to not lift the lid.',
    content: 'My grandmother made pelau every Sunday for forty years. She never wrote the recipe down. When I asked her once to walk me through it, she handed me a wooden spoon and said, "Watch."\n\nThe first thing I noticed: she never measured anything. A "good" amount of salted pigeon peas, a "proper" piece of sugar for burning, coconut milk she pressed herself from a grated dry coconut. The rice was parboiled — briefly — before going in. She seasoned the chicken with green seasoning two days before. Not the morning of. Two days.\n\nThe burnt pot bottom — what we call the "bun bun" in Trinidad — is not an accident. It\'s the mark of a cook who knows exactly how long to leave it. Grandmother\'s bun bun was always perfect: caramelised, smoky, slightly sweet from the coconut. I have never once managed to replicate it on a gas stove. She cooked on wood.\n\nI\'ve been trying to document her methods before they\'re lost entirely. The challenge is that a lot of what she does exists below the level of instruction — she knows when the coconut milk is hot enough not by a thermometer but by a sound. She knows when the rice has taken on enough colour by a smell.\n\nIf anyone else is working on preserving these kinds of embodied food traditions, I\'d love to compare notes. There has to be a way to translate this into something the next generation can learn from.',
    category: 'Island Traditions',
    location: 'Siparia, Trinidad',
    date: '2026-04-22',
    imageUrl: undefined,
    likes: 89,
    featured: false,
  },
  {
    title: 'Two Weeks Through the Windwards: A Budget Travel Journal',
    excerpt: 'St. Vincent to Grenada by inter-island ferry, with stops in Bequia, Mustique, Carriacou, and Petite Martinique. Here\'s what it cost, what worked, and what I\'d do differently.',
    content: 'The Windward Islands are not set up for budget travel. The ferry schedules are infrequent, the guest houses are small and rarely listed on booking platforms, and getting between islands without a charter is an exercise in patience. But it\'s absolutely worth doing.\n\nI flew into St. Vincent, stayed three nights in Kingstown, then took the Bequia Express to Bequia. Bequia is small enough to walk across in an afternoon and beautiful enough to stay for a week. I stayed four nights for EC$80/night at a family-run guesthouse in Port Elizabeth. No WiFi, no air conditioning, no problem.\n\nFrom Bequia I hitched a ride on a local fishing boat to Mustique for the day — not to see the celebrity villas, which you can\'t see anyway — but to walk the island\'s coast path and swim at Macaroni Beach, which is genuinely one of the best beaches I\'ve encountered anywhere.\n\nThe journey south to Carriacou and Petite Martinique is where it gets truly off-grid. The Osprey ferry runs three days a week and takes four to six hours depending on weather. Carriacou is known for its traditional wooden boat building — the Carriacou Regatta Festival is held every August and is one of the great events of the Caribbean calendar.\n\nTotal cost for 14 days including flights: approximately EC$3,200 (USD$1,185). More details on accommodation and transport in the thread below.',
    category: 'Travel Stories',
    location: 'St. Vincent & The Grenadines',
    date: '2026-05-01',
    imageUrl: 'https://picsum.photos/seed/windwards/800/450',
    likes: 63,
    featured: true,
  },
  {
    title: 'What the Mainstream Crop Over Guides Always Get Wrong',
    excerpt: 'Every year the same articles appear: "Best bars for Crop Over", "Hotels to book", "What to wear." They all miss the point of what makes Crop Over extraordinary.',
    content: 'Crop Over is a harvest festival. It was created to mark the end of the sugarcane cutting season, and for most of its history it was a celebration by and for the working class of Barbados. The jump-up, the tuk band, the landship performances — these emerged from that history.\n\nThe mainstream travel coverage of Crop Over focuses almost exclusively on the Grand Kadooment parade — the costumes, the bands, the jump-up. That\'s the Instagram part. It\'s real and it\'s spectacular. But it\'s the end of six weeks of cultural events that most visitors never attend.\n\nThe Pic-O-De-Crop competition is Crop Over\'s true heart. It\'s a calypso competition that crowns the best social commentary of the year. The lyrics are sharp, political, and often hilarious. The tents run from late June through July and tickets are affordable. The Grand Kadooment crowd is larger; the tent crowd is louder.\n\nHarmonites and Tropical Hut are the two main calypso tents and have been for decades. Attending one of their nights — a weeknight, in a covered outdoor venue, with a rum punch and a plate of pudding and souse — is more authentically Barbadian than any "cultural experience" in the tourist brochures.\n\nIf you\'re planning to visit for Crop Over, build a week around the tents, the Cohobblopot show, and the decorated bicycle competitions in Speightstown. The Grand Kadooment is the last day of a long season, not the whole of it.',
    category: 'Island Traditions',
    location: 'Bridgetown, Barbados',
    date: '2026-04-15',
    imageUrl: undefined,
    likes: 112,
    featured: false,
  },
  {
    title: 'Planning Our First Community Mas Camp: Six Things We Learned',
    excerpt: 'We decided to produce a small Carnival band for the first time this year. We had no idea what we were getting into. Here\'s everything we wish someone had told us.',
    content: 'We started planning in September thinking we had plenty of time. Carnival is February. We were wrong about having plenty of time.\n\nThe first thing we learned: costume production is the long pole. The costume designer we hired needs at minimum 12 weeks from approved sketch to finished piece. If you want to change anything after the fabric is ordered, you\'re paying for two sets of materials. Lock your design decisions early, even if it feels premature.\n\nSecond: the sequencing of logistics is everything. Securing a mas camp space comes before securing costume makers, because you need an address for deliveries and a space for fittings. We found our space in October and should have found it in August.\n\nThird: wire your headpiece frames yourself if you can. Outsourcing this was our biggest budget overrun. A skilled wireman charges per piece and rightly so — it\'s skilled work — but if you have three people who can learn basic wire bending, you save significantly on a run of 30+ headpieces.\n\nFourth: food on fitting days is not optional. People come for fittings after work. They\'re hungry. If you don\'t feed them, they leave before the fitting is done. This sounds obvious. We still learned it the hard way in week one.\n\nFifth: the music vehicle is the most expensive single line item. Budget for it early. Don\'t assume it\'s cheaper to share.\n\nSixth: it\'s worth everything. Band launch night, watching people put on your costumes for the first time, the road on Carnival Tuesday — nothing else comes close.',
    category: 'Event Planning',
    location: 'Port of Spain, Trinidad',
    date: '2026-03-10',
    imageUrl: 'https://picsum.photos/seed/mas-planning/800/450',
    likes: 78,
    featured: true,
  },
  {
    title: 'Caribbean Literature Reading List for 2026',
    excerpt: 'Seventeen books — novels, poetry collections, essays — that anyone serious about understanding the region should read. Updated with five 2025 additions.',
    content: 'The Caribbean literary tradition is one of the richest in the world and one of the most consistently under-taught outside the region. This list is a starting point, not a syllabus. There\'s no ranking — read in whatever order finds you.\n\nFor fiction, the anchors are still CLR James\'s "Minty Alley" (1936) and George Lamming\'s "In the Castle of My Skin" (1953). Both are Trinidadian and Barbadian respectively, both deal with the texture of working-class Caribbean life, and both are more readable than their academic reputations suggest. Edwidge Danticat\'s "Breath, Eyes, Memory" remains essential for understanding the Haitian experience.\n\nFor poetry: Derek Walcott\'s collected poems if you\'re serious, "Dream on Monkey Mountain" if you want his theatre. Kamau Brathwaite\'s "The Arrivants" trilogy is harder but transformative. Claudia Rankine\'s "Citizen" is not Caribbean literature in the traditional sense but sits in conversation with it.\n\nFor non-fiction: CLR James\'s "Beyond a Boundary" on cricket and colonialism; Frantz Fanon\'s "The Wretched of the Earth"; Stuart Hall\'s "Familiar Stranger" for the Jamaican-British perspective.\n\n2025 additions: Monique Roffey\'s "The Mermaid of Black Conch" (already a few years old but newly in paperback), and Ingrid Persaud\'s "Love After Love." Both are Trinidad-set, both are excellent.\n\nFull annotated list available as a PDF — happy to share in the comments.',
    category: 'Learning Resources',
    location: 'Castries, St. Lucia',
    date: '2026-03-25',
    imageUrl: undefined,
    likes: 94,
    featured: false,
  },
  {
    title: 'Photographing Carnival in Natural Light: A Practical Guide',
    excerpt: 'The costumes are designed for noon sun. The best photographs are made at 6am and 5pm. How to reconcile these facts, and what gear actually matters on the road.',
    content: 'Carnival photography has one fundamental problem: the light is almost never right when the action is at its peak. Midday sun produces harsh shadows across elaborate headdresses, bleached-out sequins, and squinting faces. But the road is fullest between 10am and 3pm.\n\nThe solution is to work the edges of the day. J\'Ouvert is early morning chaos — dark, oily, smelling of mud and engine grease, nothing like the polished costume bands — and it produces extraordinary photographs if you can work in low light. A fast lens (f/1.8 or faster) and a camera that handles high ISO well will get you further than any flash setup.\n\nFor the costume bands in full daylight, the best frames come from getting low. Photograph against the sky, not against the crowd. A wide angle from waist height with a costume above you and blue sky behind gives you depth and scale. Most carnival photographers stand at eye level and shoot directly at their subjects. Go lower and you immediately separate yourself from the crowd.\n\nThe golden hour sessions — the last 90 minutes before sunset, when the bands are tired and the atmosphere is more intimate — produce a completely different set of photographs. The quality of Caribbean sunset light on sequinned costume fabric is something that no strobe can replicate.\n\nFor gear: one body, two lenses (35mm and 85mm or equivalent), spare batteries, a dry bag for your camera. Rain can arrive at any point. The only photographer who gets wet is the one who didn\'t bring protection.',
    category: 'Learning Resources',
    location: 'Port of Spain, Trinidad',
    date: '2026-02-18',
    imageUrl: 'https://picsum.photos/seed/carnival-photo/800/450',
    likes: 56,
    featured: true,
  },
  {
    title: 'Teaching My Children Patois in a Digital Age',
    excerpt: 'My parents spoke Patois to each other but English to us. I understood everything and could say almost nothing. I\'m determined not to repeat that with my own children.',
    content: 'Language transmission in Caribbean families has always been complicated. Patois, Creole, and the various forms of nation language were spoken at home but rarely in school, and parents who wanted their children to succeed in colonial and post-colonial education often made a deliberate choice to use "standard" English with them.\n\nMy parents were part of that generation. They spoke Patois to each other fluently — it was the language of their intimacy, of argument, of laughter — but with us, always English. I absorbed enough to understand most of what was said around me, but I can\'t hold a conversation.\n\nWith my own children, I\'ve made a different choice. The challenge is that I\'m also not fluent enough to be their primary teacher. We\'re learning together, and the resources that exist are scattered and inconsistent.\n\nWhat has worked: Michel Thomas-style audio courses where they exist; connection with my children\'s great-aunt in Castries, who agrees to speak only Patois on our video calls; a WhatsApp group with three other parents in the same situation where we share materials and practise with each other.\n\nWhat hasn\'t worked: apps. The existing apps either focus on Haitian Creole (related but different) or are so vocabulary-focused that they skip grammar and idiomatic expression entirely.\n\nI\'d love to hear from others who are doing this, especially those with children under 10. What resources have you actually found useful?',
    category: 'Island Traditions',
    location: 'Roseau, Dominica',
    date: '2026-04-02',
    imageUrl: undefined,
    likes: 71,
    featured: false,
  },
  {
    title: 'The Best Roti in Trinidad: A Considered and Highly Opinionated Guide',
    excerpt: 'I have eaten roti from Chaguanas to Arima and back. I have opinions. Here they are.',
    content: 'This is not an objective review. There is no objective review of roti. Roti is personal, regional, generational, and a direct measure of how much your roti maker cares about you.\n\nWith that said, here are the places I return to.\n\nIn Port of Spain: Ali\'s on Circular Road in Woodbrook for the best buss-up-shut in the city. The dhalpuri is also exceptional, but the buss-up-shut is the reason to go. Get there before 1pm or it will be sold out. Do not ask for extra pepper unless you mean it.\n\nIn San Fernando: Ma Dass on Coffee Street, open since 1968. The building is falling apart and the plastic chairs are sticky and the roti is as good as any I\'ve eaten anywhere. Saheena sold separately, worth getting.\n\nIn Chaguanas: I will get letters for this, but Haji Hassanali on Edinburg Road. The curry duck roti is better than it has any right to be and the doubles they serve before noon are remarkable.\n\nHonorable mention: the unassuming blue and white van that parks near the Maracas Bay car park on Sunday mornings from about 8am. I don\'t know the name of the person who runs it. I don\'t think it has a name. The bake and shark is technically not roti but it is better than most roti I\'ve eaten, and it deserves to be on this list.',
    category: 'Island Traditions',
    location: 'Chaguanas, Trinidad',
    date: '2026-05-03',
    imageUrl: undefined,
    likes: 133,
    featured: false,
  },
  {
    title: 'Sea Moss Harvesting in St. Lucia: A Tradition Worth Protecting',
    excerpt: 'Sea moss has gone global. In St. Lucia, it\'s been a village tradition for generations. The global demand is changing that relationship with the sea in ways that worry the harvesters.',
    content: 'For as long as anyone in Canaries can remember, the village women have gone to the rocks at low tide to harvest sea moss. It was a supplemental income at best — dried and sold locally for making punch de crème and sea moss drink, used at home as a tonic for children and the elderly.\n\nThe global wellness market discovered sea moss around 2018. By 2021, Canaries was receiving bulk orders from distributors in the United Kingdom, the United States, and Canada. The prices tripled. Then quintupled. Then the rocks started looking different.\n\nI spoke with three sea moss harvesters over two visits to Canaries. Their observations were consistent: the density of sea moss on the accessible rocks has decreased noticeably over five years. The harvest takes longer. They have to go further.\n\nSt. Lucia\'s Fisheries Division has begun monitoring sea moss populations, but regulation of wild harvest is complex — the traditional harvesters have customary rights to the coastal areas they work, and there is no licensing system. The distributors buying at scale are not the village women; they\'re intermediaries who aggregate from multiple harvesters across several communities.\n\nAquaculture is being explored. The Canaries Sea Moss Farmers\' Cooperative, founded in 2023, is running a pilot farm in an offshore enclosure. It\'s early days. The results are promising. But the cost of setting up the infrastructure is beyond most individual harvesters, and the cooperative needs external investment to scale.\n\nThis story is playing out across the Caribbean wherever traditional coastal resources have become globally commodified. It deserves more attention.',
    category: 'Art & Heritage',
    location: 'Canaries, St. Lucia',
    date: '2026-03-14',
    imageUrl: 'https://picsum.photos/seed/seamoss/800/450',
    likes: 58,
    featured: true,
  },
  {
    title: 'Sourcing Ingredients for Caribbean Cooking Outside the Caribbean',
    excerpt: 'A practical guide to finding shadow beni, pigeon peas, green bananas, and other essentials when you\'re cooking Caribbean food in the UK, Canada, or the US.',
    content: 'The first challenge of Caribbean cooking abroad is the herbs. Shadow beni — the herb that makes Trinidadian green seasoning what it is — is not the same as cilantro, is not a substitute for cilantro, and cannot be replaced by cilantro. In the UK it\'s sometimes available as "culantro" in Afro-Caribbean food shops in Brixton, Peckham, and Tottenham. In Toronto it\'s easier — look in the West Indian shops along Eglinton West. In New York, Flatbush and Crown Heights.\n\nPigeon peas are more straightforward. Dried pigeon peas are available in most South Asian grocery stores as "toor dal" — they\'re the same legume and interchangeable. Canned pigeon peas are found in Caribbean grocery stores and increasingly in mainstream supermarkets in diverse cities.\n\nGreen bananas and green plantains are the same story: look for African or Caribbean grocery stores. In their absence, unripe plantains from Latin grocery stores work well for most applications. True green bananas are harder to find outside specialist shops.\n\nThe most underrated source: community Facebook groups. "Caribbean Cooking UK," "West Indian in Toronto," and similar groups have members who maintain running lists of where to find specific ingredients locally. They\'re more current than any published guide.\n\nFor those who can\'t find ingredients locally, dried and packaged versions of many Caribbean seasonings are available online. Chief Brand and Chatak are reliable. The fresh versions are always better, but a well-made bottled green seasoning is not a compromise to be ashamed of.',
    category: 'Island Traditions',
    location: 'Bridgetown, Barbados',
    date: '2026-04-08',
    imageUrl: undefined,
    likes: 44,
    featured: false,
  },
];

const REPLIES_RAW: { authorIndex: number; content: string; likes: number }[][] = [
  // Post 0: Signage
  [
    { authorIndex: 1, content: 'Thank you for this. I photographed Bertrand\'s shop front last year and the sign above it is still one of my favourite images I\'ve ever made. His use of Speedball brushes is completely distinctive — you can recognise his hand from across the street.', likes: 12 },
    { authorIndex: 9, content: 'Dominica has a similar story — there was a man in Roseau called Clem who painted every rum shop sign in the valley. He died in 2019 and no one learned from him. Deeply regrettable.', likes: 8 },
    { authorIndex: 4, content: 'Is there any documentation effort underway? I\'d be happy to share this at the gallery — we have archive space and wall space for this kind of work.', likes: 15 },
  ],
  // Post 1: Pelau
  [
    { authorIndex: 6, content: 'The bun bun point is everything. In Guadeloupe we call it the gratin and it\'s considered the best part of any rice dish. My grandmother used to fight us for it.', likes: 23 },
    { authorIndex: 10, content: 'I\'ve been working on the same project with my grandmother\'s curry recipes — the Indo-Caribbean cooking tradition is disappearing just as fast. Would love to compare methods.', likes: 17 },
    { authorIndex: 2, content: 'Wood stove cooking changes everything. I\'m convinced the temperature control of a wood fire produces something that gas simply can\'t replicate, and no food scientist I\'ve talked to can fully explain why.', likes: 9 },
    { authorIndex: 8, content: 'Your grandmother\'s two-day seasoning note is gold. I\'ve always done overnight and wondered why mine never quite hits. Trying two days next Sunday.', likes: 31 },
  ],
  // Post 2: Travel
  [
    { authorIndex: 7, content: 'The Carriacou Regatta tip is spot on. I went three years ago and it remains the most authentically Caribbean event I\'ve attended. The boat building in Harvey Vale is extraordinary.', likes: 14 },
    { authorIndex: 11, content: 'Macaroni Beach on Mustique is genuinely one of the most beautiful beaches in the world. Glad someone is writing about it for reasons other than the celebrity angle.', likes: 19 },
    { authorIndex: 3, content: 'For anyone planning this route — the Osprey ferry in high season fills up. Book the tickets as early as you possibly can. We missed one and it set the whole trip back by two days.', likes: 22 },
  ],
  // Post 3: Crop Over
  [
    { authorIndex: 1, content: 'This needs to be the official guide for every journalist who\'s ever written "Barbados\' Crop Over is basically Caribbean Carnival." It is not. It has its own complete identity.', likes: 28 },
    { authorIndex: 5, content: 'The Harmonites tent is where I go every year without fail. The quality of the calypso writing has been consistently excellent for the last decade and it never gets the coverage it deserves.', likes: 16 },
  ],
  // Post 4: Mas Camp
  [
    { authorIndex: 0, content: 'The wire bending point is the one I wish I\'d read before our first band. We outsourced everything and the budget overruns on headpieces alone nearly shut us down in week three.', likes: 25 },
    { authorIndex: 7, content: 'The music vehicle line is so true it hurts. We budgeted for a split truck and ended up having to go full vehicle at three weeks out. Plan for the full cost from the beginning.', likes: 18 },
    { authorIndex: 10, content: 'What was your total band count for the first year? We\'re looking at starting with 30–40 people and wondering if that\'s a viable number for the vehicle cost to make sense.', likes: 7 },
  ],
  // Post 5: Reading List
  [
    { authorIndex: 4, content: 'The Kamau Brathwaite recommendation deserves its own post. "The Arrivants" changed how I think about language and Caribbean identity. It\'s not easy reading but it\'s not supposed to be.', likes: 21 },
    { authorIndex: 9, content: 'Would add Earl Lovelace\'s "The Dragon Can\'t Dance" to any list about Trinidad specifically. It captures the yard culture and the steel pan movement in a way nothing else does.', likes: 33 },
    { authorIndex: 3, content: 'Patrick Chamoiseau\'s "Texaco" for anyone interested in Martinique and the Creole language literary tradition. The structure of the novel itself enacts what it\'s describing.', likes: 14 },
  ],
  // Post 6: Photography
  [
    { authorIndex: 0, content: 'The "get low" advice is something I tell every student I work with. Carnival photography from standing height looks like every other Carnival photograph. Go to the ground and you find something different.', likes: 19 },
    { authorIndex: 2, content: 'J\'Ouvert is where the real work is. The light is difficult, the subjects are unpredictable, and the conditions are miserable. Every single time it produces my best photographs of the season.', likes: 24 },
  ],
  // Post 7: Patois
  [
    { authorIndex: 3, content: 'We are doing exactly this in Martinique with Antillean Creole. The great-aunt method works. Immersion through a trusted elder is irreplaceable. Apps will never substitute for it.', likes: 26 },
    { authorIndex: 9, content: 'The Dominican Creole situation is similar. There are perhaps 5,000 fluent native speakers left, almost all over 60. The documentation effort is urgent. UNESCO has it classified as endangered.', likes: 18 },
    { authorIndex: 1, content: 'The WhatsApp group idea is brilliant and I\'m going to steal it. Would you be willing to open it up to more members or start a Synapse Zone channel for this?', likes: 12 },
    { authorIndex: 6, content: 'For children under 10: music works better than grammar. Get them singing in the language before you worry about conjugation. They\'ll absorb structure naturally through song.', likes: 37 },
  ],
  // Post 8: Roti
  [
    { authorIndex: 10, content: 'Ali\'s on Circular Road is untouchable. I moved to London three years ago and I still dream about that buss-up-shut. Nothing in Brixton has come close.', likes: 41 },
    { authorIndex: 5, content: 'The Maracas van is legendary and I am very glad someone put it in writing. It needs its own Google Maps pin.', likes: 29 },
  ],
  // Post 9: Sea Moss
  [
    { authorIndex: 4, content: 'This is the environmental story that needs a longer investigation. The coastal commons problem in the Caribbean is real and almost entirely invisible in policy discussions.', likes: 15 },
    { authorIndex: 11, content: 'The aquaculture pilot is promising but the infrastructure cost barrier is the same one that stops most Caribbean small-scale fishing communities from transitioning to more sustainable practices.', likes: 11 },
  ],
  // Post 10: Ingredients
  [
    { authorIndex: 6, content: 'The Facebook group recommendation is legitimately the most useful practical advice in this post. "Caribbean Cooking UK" has saved me from so many substitution disasters.', likes: 9 },
    { authorIndex: 2, content: 'For shadow beni in cities without Caribbean grocery stores: Vietnamese grocery stores sometimes stock it as "ngò gai." Not exactly the same but close enough for most purposes.', likes: 22 },
    { authorIndex: 8, content: 'The Chief brand dried seasoning is genuinely good and I say this as someone who spent 30 years making everything from scratch. Some battles are worth picking.', likes: 16 },
  ],
];

function generateCommunity(): { authors: CommunityAuthor[]; posts: CommunityPost[] } {
  faker.seed(66);

  const authors: CommunityAuthor[] = AUTHORS_RAW.map((a, i) => ({
    id: faker.string.uuid(),
    name: a.name,
    initials: initials(a.name),
    location: a.location,
    avatarColor: avatarColors[i % avatarColors.length],
    joinYear: a.joinYear,
    bio: a.bio,
  }));

  const posts: CommunityPost[] = POSTS_RAW.map((raw, i) => {
    const author = authors[i % authors.length];
    const replies: CommunityReply[] = (REPLIES_RAW[i] || []).map((r) => ({
      id: faker.string.uuid(),
      author: authors[r.authorIndex % authors.length],
      content: r.content,
      date: faker.date.recent({ days: 20, refDate: new Date(raw.date) }).toISOString().split('T')[0],
      likes: r.likes,
    }));
    return { ...raw, id: faker.string.uuid(), author, replies };
  });

  return { authors, posts };
}

const { posts, authors } = generateCommunity();
export { posts as communityPosts, authors as communityAuthors };

export const categoryMeta: Record<CommunityCategory, { description: string; color: { bg: string; text: string } }> = {
  'Art & Heritage': { description: 'Visual art, craft, music, and the preservation of cultural heritage across the region.', color: { bg: '#e49038', text: '#ffffff' } },
  'Island Traditions': { description: 'Food, language, folklore, festival traditions, and the practices that define Caribbean identity.', color: { bg: '#5b8fa8', text: '#ffffff' } },
  'Learning Resources': { description: 'Books, guides, courses, and educational materials for deepening your knowledge.', color: { bg: '#3e494a', text: '#ffffff' } },
  'Event Planning': { description: 'Advice, lessons, and collaboration for producing community events.', color: { bg: '#7bb8c8', text: '#3e494a' } },
  'Travel Stories': { description: 'First-hand accounts of island travel, hidden spots, and honest guides to the region.', color: { bg: '#8dbfcc', text: '#3e494a' } },
};
