import { faker } from '@faker-js/faker';

export type EventCategory = 'Cultural' | 'Music' | 'Food & Drink' | 'Sport' | 'Workshop' | 'Festival';
export type RsvpStatus = 'going' | 'interested' | null;

export interface EventHost {
  name: string;
  initials: string;
  avatarColor: { bg: string; text: string };
  role: string;
  bio: string;
}

export interface EventAttendee {
  name: string;
  initials: string;
  avatarColor: { bg: string; text: string };
}

export interface CaribbeanEvent {
  id: string;
  title: string;
  description: string;
  fullDescription: string;
  date: string;
  time: string;
  endTime: string;
  location: string;
  address: string;
  category: EventCategory;
  imageUrl: string;
  host: EventHost;
  attendees: EventAttendee[];
  capacity: number;
  rsvpStatus: RsvpStatus;
  price: string;
  isPast: boolean;
}

const avatarColors = [
  { bg: '#e49038', text: '#ffffff' },
  { bg: '#3e494a', text: '#ffffff' },
  { bg: '#5b8fa8', text: '#ffffff' },
  { bg: '#7bb8c8', text: '#3e494a' },
  { bg: '#8dbfcc', text: '#3e494a' },
];

const RAW_EVENTS = [
  {
    title: 'Carnival Mas Camp Preview Night',
    description: "An exclusive behind-the-scenes evening inside this year's most talked-about mas camp — costume reveals, live steel pan, and rum cocktails from local distilleries.",
    fullDescription: "Step behind the velvet rope and into the heart of carnival creation. This preview evening opens the doors of one of Port of Spain's most celebrated mas camps for an intimate night of costume reveals, live performance, and community.\n\nWatch as master costume designers walk you through the themes and craftsmanship behind this year's sections. A live steel pan ensemble will fill the camp with the unmistakable rhythms of Trinidad, while craft rum from a local distillery flows freely.\n\nThis is carnival at its most authentic — not the road, not the stage, but the workshop where the magic is born. Dress in your most vibrant colours and come ready to celebrate.",
    date: '2026-05-17',
    time: '19:00',
    endTime: '23:00',
    location: "Queen's Park Savannah, Port of Spain",
    address: "Queen's Park Savannah, Port of Spain, Trinidad & Tobago",
    category: 'Cultural' as EventCategory,
    imageUrl: 'https://picsum.photos/seed/ev-carnival/1200/600',
    hostName: 'Marlon Joseph',
    hostRole: 'Mas Camp Director',
    hostBio: 'Marlon has been designing mas costumes for over 20 years and leads one of the most innovative camps in Port of Spain.',
    capacity: 120,
    rsvpStatus: 'going' as RsvpStatus,
    price: 'Free',
    isPast: false,
  },
  {
    title: 'Steel Pan Workshop: Roots of Rhythm',
    description: 'An immersive half-day workshop tracing the origins and techniques of the steelpan — from the oil drum yards of 1940s Trinidad to the concert stages of today.',
    fullDescription: "The steelpan is the only acoustic instrument invented in the 20th century, and its story begins right here in the Caribbean. This half-day workshop brings you into direct contact with the instrument, its history, and the community that built it.\n\nLed by master pannist Darius Williams, sessions will cover the history of pan from its origins in the yards of Laventille, note placement and tuning fundamentals, and ensemble play. You'll leave having played your first melody on a real tenor pan.\n\nNo musical experience is required. Instruments are provided. This workshop is suitable for all ages — bring your curiosity and your family.",
    date: '2026-05-24',
    time: '10:00',
    endTime: '14:00',
    location: 'Bridgetown Bandstand, Barbados',
    address: 'National Cultural Foundation, Bridgetown, Barbados',
    category: 'Workshop' as EventCategory,
    imageUrl: 'https://picsum.photos/seed/ev-steelpan/1200/600',
    hostName: 'Darius Williams',
    hostRole: 'Pannist & Educator',
    hostBio: 'Darius is a founding member of the Bridgetown Symphonic Pan Orchestra and has taught the instrument across five Caribbean islands.',
    capacity: 40,
    rsvpStatus: 'going' as RsvpStatus,
    price: 'BBD 35',
    isPast: false,
  },
  {
    title: 'Soca & Rum: A Pairing Evening',
    description: 'Five decades of soca paired with five expressions of Caribbean craft rum. An evening that explores music and spirits as a single cultural story.',
    fullDescription: "Music and rum have always told the same story in the Caribbean. This curated evening takes that relationship seriously — pairing five expressions of craft Caribbean rum with five eras of soca music, from the early calypso crossover of the 1970s to the EDM-infused releases of today.\n\nEach pairing is introduced by a short spoken piece from cultural journalist Celeste Beaumont, followed by listening time and guided tasting notes. Rum expressions are drawn from distilleries in Trinidad, Barbados, and Martinique.\n\nTickets are limited to 60 guests to maintain an intimate, conversation-friendly atmosphere. Light Caribbean small plates are included.",
    date: '2026-06-03',
    time: '19:30',
    endTime: '22:30',
    location: 'La Galleria, Fort-de-France',
    address: 'Rue Victor Hugo, Fort-de-France, Martinique',
    category: 'Food & Drink' as EventCategory,
    imageUrl: 'https://picsum.photos/seed/ev-rum/1200/600',
    hostName: 'Celeste Beaumont',
    hostRole: 'Cultural Journalist',
    hostBio: 'Celeste writes about Caribbean food, music, and culture for regional and international publications, with a focus on cultural memory.',
    capacity: 60,
    rsvpStatus: null as RsvpStatus,
    price: 'EUR 45',
    isPast: false,
  },
  {
    title: 'Junkanoo Dawn Parade',
    description: "Experience the electric energy of a Junkanoo procession as the sun rises over Nassau beach — cowbells, goatskin drums, and hand-crafted costumes.",
    fullDescription: "Junkanoo doesn't wait for a polite hour. The parade begins at first light, when the darkness of Bay Street gives way to a wall of sound and colour that has defined Bahamian culture for centuries.\n\nThis community procession takes place along Cable Beach at sunrise, led by the founding members of the Roots Junkanoo Group. Watch as costumed performers bring the traditional themes of African heritage, Bahamian history, and island pride to life in handmade crepe paper and cardboard constructions that represent hundreds of hours of work.\n\nSpectators are encouraged to wear white. After the procession, a communal breakfast of boiled fish and johnnycake will be served on the beach.",
    date: '2026-06-14',
    time: '05:30',
    endTime: '08:30',
    location: 'Cable Beach, Nassau',
    address: 'Cable Beach, Nassau, Bahamas',
    category: 'Festival' as EventCategory,
    imageUrl: 'https://picsum.photos/seed/ev-junkanoo/1200/600',
    hostName: 'Kai Solomon',
    hostRole: 'Junkanoo Group Leader',
    hostBio: 'Kai is a third-generation Junkanoo practitioner and one of the founding members of the Roots Junkanoo Group in Nassau.',
    capacity: 200,
    rsvpStatus: 'going' as RsvpStatus,
    price: 'Free',
    isPast: false,
  },
  {
    title: 'Caribbean Heritage Photography Exhibition',
    description: "A group exhibition featuring documentary photographers from across the region capturing everyday Caribbean life — intimate portraits, village markets, and disappearing landscapes.",
    fullDescription: "This exhibition brings together twelve photographers from eight Caribbean islands, united by a single brief: photograph what you are afraid of losing.\n\nThe results are a cross-section of contemporary Caribbean life that the tourism brochure never shows. Church ladies in Sunday white walking red dirt roads. Fishing boats pulled high on beaches that are slowly shrinking. Children learning dances that their grandparents invented.\n\nThe exhibition runs for three weeks at the National Gallery in Kingston, with a special opening night featuring remarks by three of the photographers, a short documentary screening, and a reception catered by a local community kitchen.\n\nAll prints are for sale, with 40% of proceeds supporting the participating photographers' community projects.",
    date: '2026-06-22',
    time: '18:00',
    endTime: '21:00',
    location: 'National Gallery, Kingston',
    address: '12 Ocean Boulevard, Kingston, Jamaica',
    category: 'Cultural' as EventCategory,
    imageUrl: 'https://picsum.photos/seed/ev-gallery/1200/600',
    hostName: 'Andre Campbell',
    hostRole: 'Curator & Photographer',
    hostBio: 'Andre is a documentary photographer and curator based in Kingston, whose work has been exhibited across the Caribbean, Europe, and North America.',
    capacity: 150,
    rsvpStatus: 'interested' as RsvpStatus,
    price: 'Free',
    isPast: false,
  },
  {
    title: 'Beach Lime & BBQ Cook-Off',
    description: 'The most laid-back cook-off in the Caribbean. Bring your best jerk, pelau, or bake and shark — judgment is by the people, prizes are in pride.',
    fullDescription: "This is not a competition with judges and score sheets. The Beach Lime & Cook-Off runs on the oldest Caribbean principle: everyone eats, and the best food speaks for itself.\n\nSet up your station on Reduit Beach from 10am. Cook what you know. Share what you make. The crowd votes with their feet — the station that runs out first wins.\n\nFamilies, individuals, and community groups are all welcome. There are no categories and no entry fee. The only requirement is that your dish uses at least one locally grown ingredient. Drinks, music, and beach volleyball will round out the afternoon.",
    date: '2026-07-05',
    time: '10:00',
    endTime: '17:00',
    location: 'Reduit Beach, Rodney Bay',
    address: 'Reduit Beach, Rodney Bay, St. Lucia',
    category: 'Food & Drink' as EventCategory,
    imageUrl: 'https://picsum.photos/seed/ev-bbq/1200/600',
    hostName: 'Rhea Thomas',
    hostRole: 'Community Organiser',
    hostBio: 'Rhea runs community food events across St. Lucia and is the founder of the Gros Islet Night Market.',
    capacity: 300,
    rsvpStatus: null as RsvpStatus,
    price: 'Free',
    isPast: false,
  },
  {
    title: 'Reggae Sundowner at Fort Clarence',
    description: 'Three local reggae acts, a limestone cliff above the sea, and a sky that turns every shade of orange. An intimate outdoor concert as the sun goes down.',
    fullDescription: "Fort Clarence Beach sits at the end of a long road that most visitors never take. That's exactly why it was chosen for this concert.\n\nAs the sun descends toward the horizon, three artists from the Kingston independent music scene take the stage in a short, intimate format — no pyrotechnics, no festival crowds, just musicians and a few hundred people who found their way here.\n\nThe lineup features Jahkim (acoustic roots), Sister Yvette (conscious reggae), and the Warehouse Collective (dub and jazz). Each set runs 40 minutes. Between sets, local vendors serve jerk, festival, and cold Red Stripe.\n\nGates open at 16:30. No re-entry after the first set begins.",
    date: '2026-07-18',
    time: '17:00',
    endTime: '21:30',
    location: 'Fort Clarence Beach, Kingston',
    address: 'Fort Clarence Beach Park, Portmore, Jamaica',
    category: 'Music' as EventCategory,
    imageUrl: 'https://picsum.photos/seed/ev-reggae/1200/600',
    hostName: 'Nadine Clarke',
    hostRole: 'Music Promoter',
    hostBio: 'Nadine has been promoting independent Caribbean music events for 15 years, focused on intimate venues and emerging artists.',
    capacity: 250,
    rsvpStatus: 'interested' as RsvpStatus,
    price: 'JMD 1500',
    isPast: false,
  },
  {
    title: 'Calypso Storytelling Circle',
    description: 'Three master calypsonians tell stories through song — love, politics, and the texture of island life — in an intimate seated format with no stage between artist and audience.',
    fullDescription: "Calypso was always conversation. Before radio, before television, the calypsonian was journalist, commentator, historian, and comedian rolled into one — and the tent was the place where the community heard the truth about itself.\n\nThis evening revives that tradition. Three artists — Lord Superior, Singing Sandra (tribute performance), and young calypsonian Indira Maharaj — perform in a circle format with 80 seated audience members. No barrier, no stage, no amplification beyond a single shared microphone.\n\nBetween performances, a short spoken introduction gives context for each artist's work and the traditions they draw from. The evening closes with an open discussion about the future of calypso as a living art form.",
    date: '2026-07-26',
    time: '19:00',
    endTime: '22:00',
    location: "Naparima Bowl, San Fernando",
    address: 'Naparima Bowl, Harris Promenade, San Fernando, Trinidad',
    category: 'Cultural' as EventCategory,
    imageUrl: 'https://picsum.photos/seed/ev-calypso/1200/600',
    hostName: 'Priya Ramsaran',
    hostRole: 'Arts Programmer',
    hostBio: 'Priya is a cultural programmer and critic based in South Trinidad, specialising in the preservation of oral and musical traditions.',
    capacity: 80,
    rsvpStatus: null as RsvpStatus,
    price: 'TTD 80',
    isPast: false,
  },
  // Past events
  {
    title: 'Blue Mountain Trail Run',
    description: 'A 15km trail run through the coffee farms of the Blue Mountains, finishing with a guided cupping session at a heritage estate.',
    fullDescription: "The Blue Mountains at dawn are something else entirely. This trail run began at the Holywell Recreational Area and wound through coffee farms, bamboo groves, and misty ridgelines before descending to Craighton Estate for a guided rum and coffee tasting.\n\nOver 180 runners registered, with participants from Jamaica, Trinidad, Barbados, and the UK. The fastest finisher completed the course in 1 hour 14 minutes; the last runner arrived to a full breakfast and a standing ovation.\n\nThe event raised JMD 240,000 for the Jamaica Conservation and Development Trust.",
    date: '2026-03-08',
    time: '06:00',
    endTime: '12:00',
    location: 'Holywell Recreational Area, Blue Mountains',
    address: 'Holywell Recreational Area, Blue Mountains, Jamaica',
    category: 'Sport' as EventCategory,
    imageUrl: 'https://picsum.photos/seed/ev-trail/1200/600',
    hostName: 'Desmond Murray',
    hostRole: 'Trail Running Club Founder',
    hostBio: 'Desmond founded the Blue Mountain Trail Running Club in 2019 and organises seasonal trail events across the Jamaican highlands.',
    capacity: 200,
    rsvpStatus: null as RsvpStatus,
    price: 'JMD 2000',
    isPast: true,
  },
  {
    title: 'Papiamentu & Patois Language Exchange',
    description: 'A conversational exchange for speakers and learners of Caribbean creole languages — structured rounds of Papiamentu, Patois, and Antillean Creole.',
    fullDescription: "The Caribbean is one of the world's most linguistically rich regions, and most of that richness exists in the creole languages that never made it into the schoolbook. This language exchange brought together speakers and learners for an afternoon of structured conversation rounds.\n\nTables were organised by language pair. Participants rotated every 25 minutes, guided by a simple card with conversation prompts translated into each language. By the end of the afternoon, most participants had attempted at least three languages they'd never spoken before.\n\nThe event attracted 45 participants from 11 countries, and a second event is planned for later in the year.",
    date: '2026-03-22',
    time: '14:00',
    endTime: '18:00',
    location: 'Rif Fort Cultural Centre, Willemstad',
    address: 'Rif Fort, Willemstad, Curaçao',
    category: 'Workshop' as EventCategory,
    imageUrl: 'https://picsum.photos/seed/ev-language/1200/600',
    hostName: 'Yolanda Baptiste',
    hostRole: 'Linguist & Language Activist',
    hostBio: 'Yolanda is a linguist and language activist based in Guadeloupe, with a focus on the documentation and revitalisation of Caribbean creole languages.',
    capacity: 60,
    rsvpStatus: null as RsvpStatus,
    price: 'Free',
    isPast: true,
  },
  {
    title: "Island Film Screening: 'Salt & Soul'",
    description: "The award-winning short film collection from the 2025 Trinidad & Tobago Film Festival, followed by a Q&A with three of the directors.",
    fullDescription: "The Trinidad & Tobago Film Festival has long been the region's most important showcase for Caribbean cinema, and this collection of shorts from the 2025 programme represents some of the strongest work the festival has seen.\n\nThe programme featured eight short films ranging from documentary to animation, with subjects including the night fishing communities of Icacos, the queer dancehall scene in Kingston, and a Martinican family's annual journey to their ancestral village.\n\nAfter the screening, three directors joined the audience for a wide-ranging conversation about funding, distribution, and the challenge of making Caribbean stories for Caribbean audiences.",
    date: '2026-04-05',
    time: '18:30',
    endTime: '21:30',
    location: 'Trinidad Theatre Workshop, Port of Spain',
    address: '38 Belmont Circular Road, Port of Spain, Trinidad',
    category: 'Cultural' as EventCategory,
    imageUrl: 'https://picsum.photos/seed/ev-film/1200/600',
    hostName: 'Marlon Joseph',
    hostRole: 'Film Programmer',
    hostBio: 'Marlon programmes film events across Trinidad and curates the annual Caribbean Short Film Showcase in collaboration with the Film Festival.',
    capacity: 100,
    rsvpStatus: null as RsvpStatus,
    price: 'TTD 50',
    isPast: true,
  },
  {
    title: 'Vintage Rum Festival',
    description: 'Heritage Caribbean rums poured alongside their makers — distillery founders, master blenders, and independent bottlers gathered for one afternoon in Bridgetown.',
    fullDescription: "Some rums are never meant for the general market. They sit in warehouses for decades, accumulating depth and history, until a blender decides the time is right. The Vintage Rum Festival brings those bottles out into daylight.\n\nThis year's festival featured 22 expressions from 11 distilleries across Barbados, Trinidad, Jamaica, Guyana, and Martinique, with ages ranging from 12 to 35 years. Distillery representatives and independent bottlers were present at each station to share the story of each rum.\n\nOver 200 attendees joined across the afternoon session, with a separate masterclass for 30 enthusiasts featuring a vertical tasting of Foursquare's exceptional cask selection.",
    date: '2026-04-12',
    time: '13:00',
    endTime: '18:00',
    location: 'Foursquare Distillery, St. Philip',
    address: 'Foursquare Rum Distillery, St. Philip, Barbados',
    category: 'Food & Drink' as EventCategory,
    imageUrl: 'https://picsum.photos/seed/ev-rumfest/1200/600',
    hostName: 'Kezia Browne',
    hostRole: 'Rum Writer & Educator',
    hostBio: 'Kezia is a rum educator and writer based in Bridgetown, author of "Cane & Time: A Guide to Caribbean Rum," and host of the Islands in a Glass podcast.',
    capacity: 220,
    rsvpStatus: null as RsvpStatus,
    price: 'BBD 120',
    isPast: true,
  },
];

function generateEvents(): CaribbeanEvent[] {
  faker.seed(55);

  return RAW_EVENTS.map((ev, i) => {
    const hostInitials = ev.hostName.split(' ').map((n) => n[0]).join('');
    const attendeeCount = faker.number.int({ min: 12, max: ev.capacity - 10 });

    const attendees: EventAttendee[] = Array.from({ length: Math.min(attendeeCount, 8) }, () => {
      const first = faker.person.firstName();
      const last = faker.person.lastName();
      return {
        name: `${first} ${last}`,
        initials: `${first[0]}${last[0]}`,
        avatarColor: avatarColors[faker.number.int({ min: 0, max: 4 })],
      };
    });

    return {
      id: faker.string.uuid(),
      title: ev.title,
      description: ev.description,
      fullDescription: ev.fullDescription,
      date: ev.date,
      time: ev.time,
      endTime: ev.endTime,
      location: ev.location,
      address: ev.address,
      category: ev.category,
      imageUrl: ev.imageUrl,
      host: {
        name: ev.hostName,
        initials: hostInitials,
        avatarColor: avatarColors[i % avatarColors.length],
        role: ev.hostRole,
        bio: ev.hostBio,
      },
      attendees,
      capacity: ev.capacity,
      rsvpStatus: ev.rsvpStatus,
      price: ev.price,
      isPast: ev.isPast,
    };
  });
}

export const caribbeanEvents = generateEvents();
