// Mirrors backend public response DTOs under org.ashram.*.dto.

export interface Book {
  id: number
  slug: string
  title: string
  author: string | null
  description: string | null
  coverImageUrl: string | null
  category: string | null
  language: string | null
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
  description: string | null
  provider: string
  videoUrl: string
  thumbnailUrl: string | null
  category: string | null
  durationSeconds: number | null
  publishedAt: string | null
}

export interface Teaching {
  id: number
  slug: string
  title: string
  excerpt: string | null
  body: string | null
  coverImageUrl: string | null
  author: string | null
  tags: string | null
  publishedAt: string | null
}

export interface AshramEvent {
  id: number
  slug: string
  title: string
  description: string | null
  location: string | null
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
  caption: string | null
  imageUrl: string
  album: string | null
  sortOrder: number
}

export interface Page {
  id: number
  slug: string
  title: string
  body: string | null
  publishedAt: string | null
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
