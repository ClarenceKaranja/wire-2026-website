// Photographs taken at WIRE 2026 (C's "Best Photos" selection), as WebP (quality 86) at 800, 1600 and 2400 px wide
// in public/images/event-2026/. Restricted access meeting photos (days 3 and 4) were approved by C
// (2026-12-02) on condition that captions and alt text name no countries or people.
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
  {name: '20261105-121912', day: 3, ratio: 1.333, alt: 'Participants in discussion around a table in a meeting room', caption: 'Restricted access meeting'},
  {name: '20261105-141046', day: 3, ratio: 0.75, alt: 'Participants seated around a table taking notes', caption: 'Restricted access meeting'},
  {name: '20261105-141059', day: 3, ratio: 1.333, alt: 'Participants in discussion at a round table beside a WIRE banner', caption: 'Restricted access meeting'},
  {name: '20261105-141133', day: 3, ratio: 1.333, alt: 'Two participants at a meeting table in front of a WIRE banner showing a gorilla', caption: 'Restricted access meeting'},
  {name: '20261105-141138', day: 3, ratio: 1.333, alt: 'Participants reviewing notes at a meeting table', caption: 'Restricted access meeting'},
  {name: '20261105-142106', day: 3, ratio: 1.333, alt: 'Participants gathered around a round table during a meeting', caption: 'Restricted access meeting'},
  {name: '20261105-142736', day: 3, ratio: 1.333, alt: 'Participants meeting in a room below the WIRE 2026 screen', caption: 'Restricted access meeting'},
  {name: '20261105-154019', day: 3, ratio: 1.333, alt: 'Participants in conversation at a round table beside a WIRE banner showing a lion', caption: 'Restricted access meeting'},
  {name: '20261105-155809', day: 3, ratio: 1.333, alt: 'A group of participants meeting around a round table', caption: 'Restricted access meeting'},
  {name: '20261106-091130', day: 4, ratio: 1.333, alt: 'A facilitator standing beside participants at a meeting table', caption: 'Restricted access meeting'},
  {name: '20261106-091249', day: 4, ratio: 1.333, alt: 'Participants meeting in a room below the WIRE 2026 screen', caption: 'Restricted access meeting'},
  {name: '20261106-091348', day: 4, ratio: 1.333, alt: 'Four participants in discussion at a meeting table', caption: 'Restricted access meeting'},
  {name: '20261106-091400', day: 4, ratio: 1.333, alt: 'Participants taking notes during a meeting', caption: 'Restricted access meeting'},
  {name: '20261106-091509', day: 4, ratio: 1.333, alt: 'A presenter showing an agenda slide to participants seated at long tables', caption: 'Restricted access meeting'},
  {name: 'muv-3064', day: 1, ratio: 1.5, alt: 'Three delegates seated together at the conference', caption: 'Delegates at WIRE 2026'},
]

export const eventPhotoSrc = (name: string, width: 800 | 1600 | 2400 = 1600) => `/images/event-2026/${name}-${width}.webp`
export const eventPhotoSrcSet = (name: string) => ([800, 1600, 2400] as const).map((w) => `${eventPhotoSrc(name, w)} ${w}w`).join(', ')
