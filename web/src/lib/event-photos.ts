// Photographs taken at WIRE 2026 (C's "Best Photos" selection), as WebP at 800 and 1600 px wide
// in public/images/event-2026/. Restricted access meeting photos (days 3 and 4) are held back
// and are not in this list or in public/ until C approves them.
export interface EventPhoto {
  name: string
  alt: string
  caption: string
  day: 1 | 2 | 3 | 4
  ratio: number
}

export const EVENT_PHOTOS_2026: EventPhoto[] = [
  {name: '0a0a5492', day: 1, ratio: 1.5, alt: 'Delegates from Namibia, Bangladesh and other countries seated at the opening session', caption: 'Delegates at the opening session'},
  {name: '20261104-140741', day: 2, ratio: 1.333, alt: 'The Director General of Kenya Wildlife Service presenting on stage in front of a large screen', caption: 'The Director General of Kenya Wildlife Service presents the Kenya model'},
  {name: '0a0a5541', day: 1, ratio: 1.5, alt: 'Delegates from the Central African Republic, Guinea and Togo listening with interpretation headsets', caption: 'Delegations follow the sessions with interpretation'},
  {name: '20261104-161057', day: 2, ratio: 0.75, alt: 'Three participants smiling together outdoors in Nairobi National Park', caption: 'Visit to Nairobi National Park'},
  {name: '20261104-110537', day: 2, ratio: 1.333, alt: 'A speaker from Malaysia presenting key success factors in wildlife crime prosecution', caption: 'Panel 5: success stories in wildlife crime prosecution'},
  {name: '0a0a5499', day: 1, ratio: 1.5, alt: 'Participants listening attentively in the Victoria Ballroom', caption: 'Participants during Day 1'},
  {name: '20261104-120439', day: 2, ratio: 1.333, alt: 'A prosecutor from Kenya presenting on technology, intelligence and evidence-led prosecution', caption: 'Kenya’s Office of the Director of Public Prosecutions on Panel 5'},
  {name: '0a0a5564', day: 1, ratio: 1.5, alt: 'A participant listening during a panel discussion', caption: 'Listening in on the panels'},
  {name: '20261104-140954', day: 2, ratio: 1.333, alt: 'Kenya Wildlife Service officers in uniform seated on stage', caption: 'Kenya Wildlife Service officers on stage'},
  {name: '20261104-120746', day: 2, ratio: 1.333, alt: 'A wide view of participants at round tables in the ballroom', caption: 'The plenary room on Day 2'},
  {name: '20261104-121119', day: 2, ratio: 1.333, alt: 'A speaker on corruption prevention, shown on the large screen above the stage', caption: 'Panel 5 on prosecution and judicial cooperation'},
  {name: 'muv-3064', day: 1, ratio: 1.5, alt: 'Three delegates seated together at the conference', caption: 'Delegates at WIRE 2026'},
]

export const eventPhotoSrc = (name: string, width: 800 | 1600 = 1600) => `/images/event-2026/${name}-${width}.webp`
export const eventPhotoSrcSet = (name: string) => `${eventPhotoSrc(name, 800)} 800w, ${eventPhotoSrc(name, 1600)} 1600w`
