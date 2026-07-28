// Mirrors backend public response DTOs under org.ashram.*.dto.

export interface Book {
  id: number
  slug: string
  title: string
  titleHi: string | null
  author: string | null
  authorHi: string | null
  description: string | null
  descriptionHi: string | null
  coverImageUrl: string | null
  category: string | null
  categoryHi: string | null
  language: string | null
  languageHi: string | null
  publishedYear: number | null
  externalUrl: string | null
  pageCount: number
  processingStatus: string
  publishedAt: string | null
}

export interface BookPage {
  pageNumber: number
  imageUrl: string
  width: number | null
  height: number | null
}

export interface Video {
  id: number
  slug: string
  title: string
  titleHi: string | null
  description: string | null
  descriptionHi: string | null
  provider: string
  videoUrl: string
  thumbnailUrl: string | null
  category: string | null
  categoryHi: string | null
  durationSeconds: number | null
  publishedAt: string | null
}

export interface AshramEvent {
  id: number
  slug: string
  title: string
  titleHi: string | null
  description: string | null
  descriptionHi: string | null
  location: string | null
  locationHi: string | null
  startAt: string
  endAt: string | null
  coverImageUrl: string | null
  registrationEnabled: boolean
  capacity: number | null
  publishedAt: string | null
}

export interface GalleryImage {
  id: number
  title: string | null
  titleHi: string | null
  caption: string | null
  captionHi: string | null
  imageUrl: string
  album: string | null
  albumHi: string | null
  sortOrder: number
}

export interface Page {
  id: number
  slug: string
  title: string
  titleHi: string | null
  body: string | null
  bodyHi: string | null
  publishedAt: string | null
}

export interface Banner {
  id: number
  imageUrl: string
  heading: string | null
  headingHi: string | null
  subtext: string | null
  subtextHi: string | null
  linkUrl: string | null
  linkLabel: string | null
  linkLabelHi: string | null
  sortOrder: number
}

export interface Sadguru {
  id: number
  name: string
  nameHi: string | null
  description: string | null
  descriptionHi: string | null
  photoUrl: string
  sortOrder: number
}

export interface EventRegistrationRequest {
  name: string
  email: string
  phone?: string
  guests?: number
  message?: string
}

export interface ContactMessageRequest {
  name: string
  email: string
  subject?: string
  message: string
}

export interface NewsletterSubscribeRequest {
  email: string
}
