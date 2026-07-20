/**
 * This file is the CMS. Everything the owner needs to edit lives here.
 *
 * Every unconfirmed value is written as a [PLACEHOLDER ...] string with a TODO
 * above it. Search the codebase for "PLACEHOLDER" to find all of them, and see
 * PLACEHOLDERS.md for the master pre-launch checklist.
 *
 * `icon` values are Lucide icon names, resolved through the map in
 * src/components/ui/Icon.jsx — no imports needed when editing this file.
 */

export const property = {
  name: 'Bangaluru Boys PG',
  tagline: 'For Alliance University students.',

  taglineLong:
    'A boys-only residence two minutes on foot from Alliance University Central Campus. Double and triple sharing, private balcony on every room, four meals a day, and an on-site manager round the clock.',

  address: {
    line1: 'No. 7, Sy. No. 24, Eden Garden, Chikkahagade Village',
    line2: 'Chandapura–Anekal Road, beside Alliance University',
    line3: 'Central Hobli, Anekal, Bangalore, Karnataka',
    pincode: '562106',
  },

  phone: '+91 80881 30029',

  // International format, no '+'. Keep in sync with WHATSAPP_NUMBER in
  // src/utils/whatsapp.js
  whatsapp: '918088130029',

  // Note the spelling: the handle is "bengaluru", the residence name is
  // "Bangaluru". That mismatch is intentional — keep them as they are.
  instagram: '@bengaluru_boys_studio',
  instagramUrl: 'https://instagram.com/bengaluru_boys_studio',

  // Built from the street address. This geocodes the address rather than pointing at
  // a placed pin, so it may land on the road rather than the gate.
  // TODO: [CONFIRM MAP PIN] drop a pin on the actual entrance in Google Maps →
  // Share → Embed a map → paste that src here instead.
  mapEmbedUrl:
    'https://www.google.com/maps?q=Eden+Garden+Chikkahagade+Village+Chandapura+Anekal+Road+Anekal+Bengaluru+Karnataka+562106&output=embed',

  // TODO: [PLACEHOLDER GOOGLE BUSINESS PROFILE] added once the profile is live
  googleBusinessUrl: '',

  /**
   * These six reasons are written only from facts already confirmed for the
   * property — the address, the amenity list, the room configuration, the meal
   * count. Nothing here is invented.
   *
   * They are deliberately missing the hard numbers that would make them stronger,
   * because those numbers aren't confirmed yet. Adding one specific to each is the
   * highest-value edit left on this site:
   *   - meal times (reason 2)
   *   - quiet hours (reason 3)
   *   - maintenance response time (reason 6)
   *   - CCTV retention period (reason 6)
   *   - power backup runtime (reason 6)
   * Add them once they're real. Don't add them if they aren't.
   */
  why: [
    {
      title: 'Beside the campus gate',
      detail:
        "The residence is on Chandapura–Anekal Road, directly beside Alliance University's Central Campus. Two minutes on foot. No shuttle, no autos, no 7am scramble for a ride.",
    },
    {
      title: 'Four meals a day, every day',
      detail:
        'Breakfast, lunch, evening snack and dinner, on a rotating multi-cuisine menu. Portions sized for college students. Vegetarian and non-vegetarian preparation areas are kept separate, with separate utensils and surfaces.',
    },
    {
      title: 'A desk for every resident',
      detail:
        'Double and triple sharing rooms come with one study desk and one wardrobe per resident, not one per room. Rooms have no TV — downtime happens in the lounge, work happens at the desk.',
    },
    {
      title: 'A private balcony on every room',
      detail:
        'Every room, double or triple, opens onto its own balcony. Air-conditioned throughout, attached bathroom, hot water around the clock.',
    },
    {
      title: 'Gym and gaming lounge in the building',
      detail:
        "An in-house gym, a dedicated gaming lounge and a chill lounge. Students don't have to leave the building to switch off, and parents don't have to wonder where they went.",
    },
    {
      title: 'Run, not just rented out',
      detail:
        'Daily housekeeping, laundry, an on-site manager round the clock, 24/7 CCTV across entry points and corridors, and full power backup on rooms, corridors and Wi-Fi.',
    },
  ],

  standardComparison: [
    {
      axis: 'Housekeeping',
      typical: 'Twice a week, common areas only',
      bangaluruBoysPG: 'Daily, rooms and common areas, bathrooms twice daily',
    },
    {
      axis: 'Meals',
      typical: 'Two meals, fixed menu, portions sized down',
      bangaluruBoysPG: '4 meals a day, rotating multi-cuisine menu, college-sized portions',
    },
    {
      axis: 'Security',
      typical: 'A gate, a register, a guard on some shifts',
      bangaluruBoysPG: '24/7 CCTV on entries and corridors, on-site manager round the clock',
    },
    {
      axis: 'Power backup',
      typical: 'Corridor lights only, if that',
      bangaluruBoysPG: 'Rooms, corridors, Wi-Fi and study-desk outlets stay live through outages',
    },
    {
      axis: 'Gaming and fitness',
      typical: 'Neither. A TV in the hall',
      bangaluruBoysPG: 'In-house gym and a dedicated gaming lounge on a posted schedule',
    },
    {
      axis: 'Common areas',
      typical: 'A corridor with plastic chairs',
      bangaluruBoysPG: 'A chill lounge built to be used, plus a private balcony on every room',
    },
  ],

  amenities: [
    { label: 'Private Balcony', icon: 'PanelTopOpen', group: 'In your room' },
    { label: 'Study Desk', icon: 'NotebookPen', group: 'In your room' },
    { label: 'Wi-Fi', icon: 'Wifi', group: 'In your room' },
    { label: 'Hot Water', icon: 'Droplet', group: 'In your room' },
    { label: 'Gym Area', icon: 'Dumbbell', group: 'In the building' },
    { label: 'Gaming Area', icon: 'Gamepad2', group: 'In the building' },
    { label: 'Chill Lounge', icon: 'Sofa', group: 'In the building' },
    { label: '4 Meals a Day', icon: 'Utensils', group: 'In the building' },
    { label: 'Housekeeping', icon: 'Sparkles', group: 'In the building' },
    { label: 'Laundry', icon: 'WashingMachine', group: 'In the building' },
    { label: '24/7 Security', icon: 'ShieldCheck', group: 'Around the property' },
    { label: 'Power Backup', icon: 'BatteryCharging', group: 'Around the property' },
  ],

  amenityGroups: ['In your room', 'In the building', 'Around the property'],

  rooms: [
    {
      id: 'double_sharing',
      name: 'Double Sharing',
      // Measure the room and set e.g. '120 sq ft' — the card shows the line only
      // when this is set, so leaving it null simply hides it.
      sqft: null,
      sleeps: 2,
      includes: [
        'Private balcony',
        'Two study desks with reading lamps',
        'Two wardrobes',
        'Air conditioning',
        'Attached bathroom with 24/7 hot water',
        'Daily housekeeping',
      ],
      // One photo, not two. room-double-landscape and room-double-portrait are two
      // crops of the same frame, so a two-up grid showed the same picture twice.
      images: [
        {
          src: '/images/room-double-landscape.jpg',
          caption: 'DOUBLE SHARING',
          alt: 'Double sharing room at Bangaluru Boys PG: two beds, two desks, wardrobes, balcony door and attached bathroom',
          ratio: '3/2',
        },
      ],
      waKey: 'room_double',
    },
    {
      id: 'triple_sharing',
      name: 'Triple Sharing',
      // Measure the room and set e.g. '120 sq ft' — the card shows the line only
      // when this is set, so leaving it null simply hides it.
      sqft: null,
      sleeps: 3,
      includes: [
        'Private balcony',
        'Three study desks with reading lamps',
        'Three wardrobes',
        'Air conditioning',
        'Attached bathroom with 24/7 hot water',
        'Daily housekeeping',
      ],
      images: [
        {
          src: '/images/room-triple-landscape.jpg',
          caption: 'TRIPLE SHARING',
          alt: 'Triple sharing room at Bangaluru Boys PG: three beds, three desks, wardrobes, balcony door and attached bathroom',
          ratio: '3/2',
        },
      ],
      waKey: 'room_triple',
    },
  ],

  /**
   * Resident reviews, supplied by the owner and reproduced verbatim — the wording
   * below is the reviewer's, not ours. Do not "polish" a quote; editing someone's
   * words and keeping their name on it misrepresents them.
   *
   * Rules for anything added here:
   *   1. Only publish a quote from someone who has actually stayed.
   *   2. Get explicit written or WhatsApp consent to use the person's name.
   *      A public Google review is not consent to use a name and photo here.
   *   3. If a reviewer withdraws, delete the card. Never substitute a fabrication.
   *   4. `source: 'verified'` renders the card as a real review with a star rating.
   *      A card left as 'placeholder' suppresses its stars — see Reviews.jsx.
   */
  reviews: [
    {
      id: 'rahul_sharma',
      name: 'Rahul Sharma',
      role: 'Resident',
      photo: null,
      rating: 5,
      quote:
        "I've been staying here for a few weeks now, and it's been a great experience. The rooms are spacious, well-ventilated, and comfortable. The food is tasty and feels like home, with good variety throughout the week. Housekeeping is regular, so everything stays neat and clean. The security is also excellent with CCTV and secure entry.",
      source: 'verified',
    },
    {
      id: 'arjun_singh',
      name: 'Arjun Singh',
      role: 'Resident',
      photo: null,
      rating: 5,
      quote:
        'One of the best newly built PGs I’ve come across. The rooms have plenty of space and are well maintained. The food is fresh, hygienic, and always served on time. The housekeeping staff does a great job every day, and the security arrangements make the place feel very safe.',
      source: 'verified',
    },
    {
      id: 'karthik_reddy',
      name: 'Karthik Reddy',
      role: 'Resident',
      photo: null,
      rating: 5,
      quote:
        "I shifted here recently and I'm really happy with the facilities. The rooms are spacious enough to study and relax comfortably. The food quality has been consistently good, and the cleaning staff keeps both the rooms and common areas spotless. The security system is reliable, which gives peace of mind.",
      source: 'verified',
    },
    {
      id: 'praveen_kumar',
      name: 'Praveen Kumar',
      role: 'Resident',
      photo: null,
      rating: 5,
      quote:
        'This PG exceeded my expectations. The rooms are clean, spacious, and well furnished. The food is delicious with a good mix of meals every week. Housekeeping is done regularly, and everything is maintained properly. The security is another highlight, with CCTV and controlled access making it a safe place to stay.',
      source: 'verified',
    },
  ],

  /**
   * Real photography of the property. The first three feed the hero stack, the
   * rest feed the Showcase gallery — see Hero.jsx and Showcase.jsx.
   *
   * Source files are 4:3 (landscape) and 9:16 (portrait), so the `ratio` on each
   * slot is kept close to its source to limit how much object-cover crops away.
   *
   * Two more shots are already in /public/images and unused, if a slot opens up:
   * dining-landscape.jpg and gaming-portrait.jpg.
   *
   * Still not photographed: the building facade and the chill lounge.
   */
  images: [
    {
      src: '/images/gym-landscape.jpg',
      caption: 'IN-HOUSE GYM',
      alt: 'The in-house gym at Bangaluru Boys PG: free weights, benches and cardio machines',
      ratio: '3/2',
    },
    {
      src: '/images/balcony-portrait.jpg',
      caption: 'PRIVATE BALCONY',
      alt: 'The private balcony attached to a room at Bangaluru Boys PG',
      ratio: '4/5',
    },
    {
      src: '/images/dining-portrait.jpg',
      caption: 'DINING HALL',
      alt: 'The dining hall at Bangaluru Boys PG, where four meals a day are served',
      ratio: '4/5',
    },
    {
      src: '/images/gaming-landscape.jpg',
      caption: 'GAMING LOUNGE',
      alt: 'The dedicated gaming lounge at Bangaluru Boys PG',
      ratio: '3/2',
    },
    {
      src: '/images/corridor-portrait.jpg',
      caption: 'CORRIDOR',
      alt: 'A residential corridor at Bangaluru Boys PG',
      ratio: '4/5',
    },
    {
      src: '/images/gym-portrait.jpg',
      caption: 'IN-HOUSE GYM',
      alt: 'Cardio machines and weight benches in the gym at Bangaluru Boys PG',
      ratio: '4/5',
    },
  ],

  // Every value below is owner-confirmed. These answers are promises — quiet hours,
  // lock-up time, meal count, backup power, hospital distance are all things a
  // resident can hold the residence to. Do not publish one the residence won't keep,
  // and re-confirm with the owner before changing any of them.
  faqs: [
    {
      q: 'Where exactly is Bangaluru Boys PG, and how close is it to Alliance University?',
      a: "Bangaluru Boys PG is in Anekal, two minutes on foot from the gate of Alliance University's Central Campus. The nearest supermarket is a 5-minute walk. The nearest hospital is 1 km away. Full address in the location section above.",
    },
    {
      q: "What's the meal plan, and how is the kitchen run?",
      a: "We serve four meals a day — breakfast, lunch, evening snack, and dinner — with a multi-cuisine rotating menu. Both vegetarian and non-vegetarian meals are served. Portions are sized for college students, not primary-school children. Vegetarian and non-vegetarian preparation areas are kept separate, with separate utensils and cooking surfaces. If you'd like to see the kitchen yourself, we encourage it — it's part of every tour.",
    },
    {
      q: "What's the security setup?",
      a: '24/7 CCTV across all entry points, common areas, and corridors. An on-site manager is present round the clock. Entry is restricted to residents and verified visitors. Quiet hours are enforced from 11pm to 6am. Doors lock at 10:30pm; entry after that requires notifying the manager.',
    },
    {
      q: 'My son plays a lot of games. Is that going to be a problem?',
      a: "The gaming lounge is a shared amenity, and it's on a schedule so it doesn't take over anyone's night. Rooms don't have TVs; the study desk in each room does. This isn't a rule we advertise as strictness — it's how the residence is set up so students can get work done and still have somewhere to unwind that isn't their own room.",
    },
    {
      q: 'What about power cuts? Bangalore has them.',
      a: 'The residence runs on generator backup, so an outage does not interrupt anything. Rooms, corridors, common areas, Wi-Fi, lights, fans, and the study desk outlets all stay live through a power cut.',
    },
    {
      q: "What's the internet situation?",
      a: 'High-speed dual-band Wi-Fi in every room and common area. There is a separate connection on each floor rather than one line shared by the whole building, so speeds hold up in the evening when everyone is online at once.',
    },
    {
      q: 'Can I schedule a tour before deciding?',
      a: "Yes, and we strongly recommend it. We don't take a booking from anyone who hasn't seen the property in person (or, for out-of-town parents, on a live video walkthrough). WhatsApp us to fix a time — we respond within 30 minutes during business hours.",
    },
    {
      q: 'Can parents visit unannounced?',
      a: 'Yes. Bangaluru Boys PG has an open-door policy for parents — visit any time, no prior notice needed. Bring ID at the gate.',
    },
    {
      q: 'What makes Bangaluru Boys PG different from the other PGs near Alliance?',
      a: 'Three things: the location (two minutes on foot to Central Campus — no shuttle required), the operational standard (daily housekeeping, four meals, on-site manager, response-time SLA on maintenance), and the amenities designed around what students actually do (private balcony per room, in-house gym, dedicated gaming lounge, study desk per resident).',
    },
  ],
};

export const faqs = property.faqs;

export default property;
