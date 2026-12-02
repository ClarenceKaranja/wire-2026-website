// Presentations shown at WIRE 2026, published as PDF with the speaker's agreement.
// Files live in public/documents/2026/presentations/. Add one entry per file.
export interface Presentation {
  day: 1 | 2 | 3 | 4
  title: string
  presenter: string
  organization: string
  file: string // file name inside public/documents/2026/presentations/
  sizeMb: number
  pages?: number
}

export const PRESENTATIONS_2026: Presentation[] = []
