import type {PhotoName} from './photos'

// The WIRE editions shown on the main site (wireforum.org).
// Phase 1 preview: kept in code. Phase 2 moves this into a Sanity "Edition"
// document so editors can add a year without a code change.

// Main contact shown across the site. Change it here.
export const CONTACT_EMAIL = 'unodc-wire@un.org'

export type Edition = {
  year: string
  ordinal: string
  city: string
  country: string
  start?: string
  end?: string
  status: 'upcoming' | 'held'
  host: string
  image: PhotoName
  summary: string
}

export const EDITIONS: Edition[] = [
  {
    year: '2027',
    ordinal: '11th',
    city: 'Hong Kong',
    country: 'China',
    status: 'upcoming',
    host: 'Hosted by Hong Kong Customs',
    image: 'turtle',
    summary: 'Hong Kong Customs announced at the close of WIRE 2026 that it will host the next WIRE. Dates and details will follow.',
  },
  {
    year: '2026',
    ordinal: '10th',
    city: 'Nairobi',
    country: 'Kenya',
    start: '2026-11-03',
    end: '2026-11-06',
    status: 'held',
    host: 'UNODC and the Office of the Director of Public Prosecutions of Kenya',
    image: 'elephant',
    summary: '153 participants from 55 countries and territories met for four days of sessions and over 100 restricted access meetings.',
  },
]

export const editionPath = (e: Edition) => `/${e.year}`
export const latestHeld = EDITIONS.find((e) => e.status === 'held')!
export const nextEdition = EDITIONS.find((e) => e.status === 'upcoming')

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
export const editionDates = (e: Edition) => {
  if (!e.start || !e.end) return 'Dates to be announced'
  const [y, m1, d1] = e.start.split('-').map(Number)
  const [, m2, d2] = e.end.split('-').map(Number)
  return m1 === m2 ? `${d1} to ${d2} ${MONTHS[m1 - 1]} ${y}` : `${d1} ${MONTHS[m1 - 1]} to ${d2} ${MONTHS[m2 - 1]} ${y}`
}

// WIRE 2026 results, from the final report and its evaluation (102 responses).
export const WIRE_2026 = {
  facts: [
    {value: '153', label: 'participants'},
    {value: '55', label: 'countries and territories'},
    {value: '100+', label: 'restricted access meetings'},
    {value: '4', label: 'days in Nairobi'},
  ],
  regions: [
    {label: 'Africa', pct: 42},
    {label: 'Asia', pct: 31},
    {label: 'Europe', pct: 4},
    {label: 'North America', pct: 3},
    {label: 'Pacific', pct: 2},
    {label: 'Middle East', pct: 1},
  ],
  agencies: [
    {label: 'Police', pct: 29},
    {label: 'Wildlife, forestry and environment', pct: 27},
    {label: 'Customs', pct: 23},
    {label: 'Prosecutors', pct: 19},
    {label: 'Judges', pct: 2},
  ],
  // Sector of all participants (final report, section 3). Private sector (1%) is shown with civil society.
  sectors: [
    {label: 'Government agencies', pct: 83, color: '#1f8a70'},
    {label: 'International organizations', pct: 10, color: '#c9892f'},
    {label: 'Civil society and private sector', pct: 7, color: '#3f78b8'},
  ],
  // Final report participant list (154 people), matched to registration answers for gender and
  // first-time attendance: 113 of the 154 matched (75 men, 38 women; 80 first-timers).
  // Replace with final figures if UNODC has them for all 153 participants.
  gender: {women: 34, men: 66, base: 'participants'},
  firstTime: 71,
  satisfaction: [
    {label: 'Relevance of topics', pct: 95},
    {label: 'Networking opportunities', pct: 95},
    {label: 'Facilitation by UNODC staff', pct: 95},
    {label: 'Agenda', pct: 94},
    {label: 'Mix of participants', pct: 93},
    {label: 'Overall organization', pct: 92},
    {label: 'Speakers and panelists', pct: 92},
    {label: 'Interpretation', pct: 89},
    {label: 'Bilateral meetings (days 3 and 4)', pct: 88},
  ],
  headline: [
    {value: 100, label: 'expect WIRE 2026 to have a direct impact on their work'},
    {value: 98, label: 'want to attend future WIRE meetings'},
    {value: 75, label: 'named the bilateral and multilateral meetings as a key benefit'},
  ],
}
