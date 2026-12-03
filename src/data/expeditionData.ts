export interface ItineraryDay {
  id: string;
  dayLabel: string;
  title: string;
  description: string;
  elevation?: string;
}

export interface UpcomingDeparture {
  id: string;
  title: string;
  dates: string;
  duration: string;
  pricePkr: number;
  seatsLeft: number;
  departurePoint: string;
  highlight: string;
}

export type ServiceInquiryKind =
  | 'departures'
  | 'fleet'
  | 'custom'
  | 'corporate';

export const ASSETS = {
  heroKarakoram: '/src/assets/images/hero_karakoram_ridge_1796296440734.jpg',
  skarduLake: '/src/assets/images/tour_skardu_lake_1796296439513.jpg',
  groupExpedition: '/src/assets/images/service_group_expedition_1796296441557.jpg',
  customTransport: '/src/assets/images/service_custom_transport_1796296440651.jpg',
} as const;

export const FEATURED_EXPEDITION = {
  id: 'skardu-deosai-dec-2026',
  shortTitle: 'Skardu & Deosai Trek',
  fullTitle: 'Skardu, Shigar & Deosai Plains',
  seasonLabel: 'WINTER EXPEDITION 2026',
  departureBanner: 'NEXT DEPARTURE · 18 DECEMBER 2026',
  datesShort: '18–22 Dec',
  datesLong: '18–22 December',
  pricePerPerson: 30500,
  initialSeatsLeft: 4,
  specs: [
    { label: 'DURATION', value: '5 Days' },
    { label: 'GROUP SIZE', value: 'Max 25 Guests' },
    { label: 'MAX ALTITUDE', value: '4,150 m' },
    { label: 'DEPARTURE', value: 'FCCU' },
  ],
  inclusions: [
    'Dedicated Toyota Coaster & 4x4 Jeeps for Basho and Deosai',
    'Vetted boutique valley lodges & heritage stays across Skardu & Shigar',
    'Daily breakfast, trail lunches, and traditional Balti dinners',
    'Certified Humraah expedition lead, first-aid kit & all entry permits',
  ],
};

export const ITINERARY_DAYS: ItineraryDay[] = [
  {
    id: 'days-01-02',
    dayLabel: 'DAYS 01–02',
    title: 'Lahore to Skardu via Karakoram Highway',
    description:
      'Morning departure from FCCU Lahore in private Toyota Coasters, overnight stop along the Indus in Chilas, and arrival in Skardu by afternoon with sunset tea at Upper Kachura Lake.',
    elevation: '2,228 m',
  },
  {
    id: 'day-03',
    dayLabel: 'DAY 03',
    title: 'Shigar Fort, Katpana Desert & Manthokha',
    description:
      'Guided architectural walk through 17th-century Shigar Fort, afternoon hike to Manthokha Waterfall in Kharmang, and stargazing across the Katpana Cold Desert dunes.',
    elevation: '2,300 m',
  },
  {
    id: 'day-04',
    dayLabel: 'DAY 04',
    title: 'Basho Valley & Deosai Plateau Jeep Traverse',
    description:
      '4x4 Prado ascent through pine-lined Basho Valley and across the Deosai plains to Sheosar Lake, with a hot field lunch prepared by our camp crew.',
    elevation: '4,150 m',
  },
  {
    id: 'day-05',
    dayLabel: 'DAY 05',
    title: 'Return to Lahore',
    description:
      'Scenic return drive back to Lahore (with optional domestic flight upgrade from Skardu Airport), arriving by 8:30 PM.',
    elevation: '217 m',
  },
];

export const UPCOMING_DEPARTURES: UpcomingDeparture[] = [
  {
    id: 'skardu-dec',
    title: 'Skardu, Shigar & Deosai Plains',
    dates: '18–22 December 2026',
    duration: '5 Days',
    pricePkr: 30500,
    seatsLeft: 4,
    departurePoint: 'FCCU, Lahore',
    highlight: 'Upper Kachura Lake, Shigar Fort & 4x4 Basho traverse',
  },
  {
    id: 'hunza-jan',
    title: 'Hunza Winter Blossom & Khunjerab',
    dates: '15–20 January 2027',
    duration: '6 Days',
    pricePkr: 36000,
    seatsLeft: 9,
    departurePoint: 'Lahore & Islamabad',
    highlight: 'Attabad Lake, Altit Fort & Passu Cones',
  },
  {
    id: 'swat-feb',
    title: 'Malam Jabba & Kumrat Alpine Retreat',
    dates: '12–15 February 2027',
    duration: '4 Days',
    pricePkr: 24500,
    seatsLeft: 11,
    departurePoint: 'FCCU, Lahore',
    highlight: 'Pine ridge hikes, Ushu Forest & bonfire evenings',
  },
];

export const TRUST_METRICS = [
  {
    stat: '1,400+',
    title: 'Travelers guided north',
    description:
      'Across 65+ seasonal departures with zero stranded vehicles or surprise route fees.',
  },
  {
    stat: '100%',
    title: 'Vetted local stays',
    description:
      'Every lodge, guesthouse, and camp is inspected in person before we put guests in it.',
  },
  {
    stat: '24/7',
    title: 'On-ground dispatch',
    description:
      'Direct WhatsApp support from our Islamabad and Gilgit coordinators throughout your journey.',
  },
];
