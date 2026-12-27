export interface Project {
  /** Unique, lowercase, no spaces. */
  id: string
  name: string
  /** New categories appear in the filters automatically. */
  category: string
  downloadUrl: string
  /** File in public/thumbnails. Leave out to show the logo instead. */
  thumbnail?: string

  // Optional. Only add details you know are correct.
  description?: string
  unityVersion?: string
  creator?: string
  license?: string
}

export const projects: Project[] = [
  {
    id: 'scary-gorilla-tag-horror',
    name: 'Scary Gorilla Tag Horror',
    category: 'VR Horror',
    downloadUrl: 'https://drive.google.com/file/d/12TP4q6k-y7SC-4WpvwKR4q5sZIjRYBMM/view?usp=drive_link',
    thumbnail: 'scary-gorilla-tag-horror.svg',
  },
  {
    id: 'open-source-gilla',
    name: 'Open Source Gilla',
    category: 'VR',
    downloadUrl: 'https://drive.google.com/file/d/10xP5s1EtxyE3xA2w7BuqPvRgJ58-Oz3W/view?usp=drive_link',
    thumbnail: 'open-source-gilla.svg',
  },
  {
    id: 'big-scary-level-10',
    name: 'Big Scary Level 10',
    category: 'Horror',
    downloadUrl: 'https://drive.google.com/file/d/1qfFRhWg0wIAXDbTRkdQ0J4zZBxuTxUrk/view?usp=drive_link',
    thumbnail: 'big-scary-level-10.svg',
  },
]
