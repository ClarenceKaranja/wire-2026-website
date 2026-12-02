// Presentations shown at WIRE 2026, published as PDF with the speaker's agreement.
// Files live in public/documents/2026/presentations/. Add one entry per file.
export interface Presentation {
  day: 1 | 2 | 3 | 4
  title: string
  presenter?: string
  organization: string
  file: string // file name inside public/documents/2026/presentations/
  sizeMb: number
  pages?: number
}

// Reviewed before publishing: personal contact details, suspects' and defendants' names,
// vehicle plates and photos of suspects are blurred or covered. Slides marked restricted
// or confidential by their owners were left out.
export const PRESENTATIONS_2026: Presentation[] = [
  {day: 1, title: 'Objectives, administrative and logistic arrangements', organization: 'UNODC', file: 'wire-2026-objectives-and-arrangements.pdf', sizeMb: 0.3, pages: 3},
  {day: 1, title: 'Panel 1: Trends and threats in wildlife crime', organization: 'United for Wildlife, US Fish and Wildlife Service, UNODC', file: 'wire-2026-panel-1-trends-and-threats.pdf', sizeMb: 4.0, pages: 15},
  {day: 1, title: 'Panel 2: National taskforces tackling the illegal wildlife trade', organization: 'Uganda, Thailand, India, EMPACT and Sri Lanka', file: 'wire-2026-panel-2-national-taskforces.pdf', sizeMb: 2.8, pages: 14},
  {day: 1, title: 'Gender dynamics in wildlife and forest crime', organization: 'UNODC', file: 'wire-2026-gender-dynamics-study.pdf', sizeMb: 0.4, pages: 4},
  {day: 2, title: 'Panel 4: Wildlife trafficking payments, the Safaricom perspective', presenter: 'Mercy Mulei', organization: 'Safaricom', file: 'wire-2026-panel-4-safaricom.pdf', sizeMb: 1.2, pages: 7},
  {day: 2, title: 'Beyond borders: wildlife crime prosecution in Kenya', presenter: 'Mercy Katsivo', organization: 'Office of the Director of Public Prosecutions, Kenya', file: 'wire-2026-panel-5-kenya-odpp.pdf', sizeMb: 1.0, pages: 9},
  {day: 2, title: 'Success stories in wildlife crime prosecution in Sarawak', presenter: 'Leonard Baring', organization: 'Sarawak Forestry Corporation, Malaysia', file: 'wire-2026-panel-5-malaysia-sarawak.pdf', sizeMb: 5.3, pages: 12},
  {day: 2, title: 'Prosecution of wildlife cases by the Nigeria Customs Service', presenter: 'Michael Osong', organization: 'Nigeria Customs Service', file: 'wire-2026-panel-5-nigeria-customs.pdf', sizeMb: 0.2, pages: 12},
  {day: 2, title: 'Kévazingo Gate: a major forestry case in Gabon (French)', presenter: 'Périne Ada Obiang', organization: "Cour d'Appel Judiciaire d'Oyem, Gabon", file: 'wire-2026-panel-5-gabon-kevazingo.pdf', sizeMb: 3.2, pages: 14},
  {day: 2, title: 'Multi-agency cooperation against transnational wildlife crime: the Kenya model', presenter: 'Prof. Erustus Kanga, Director General', organization: 'Kenya Wildlife Service', file: 'wire-2026-kenya-wildlife-service.pdf', sizeMb: 5.7, pages: 43},
]
