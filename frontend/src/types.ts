export type BookStatus = 'want' | 'reading' | 'done'

export type Genre =
  | 'fantasy'
  | 'science'
  | 'detective'
  | 'classic'
  | 'history'
  | 'other'

export interface Book {
  id: string
  title: string
  author: string
  status: BookStatus
  rating: number
  genre: Genre
}

export const STATUS_LABELS: Record<BookStatus, string> = {
  want: 'Хочу прочитать',
  reading: 'Читаю',
  done: 'Прочитано'
}

export const GENRE_LABELS: Record<Genre, string> = {
  fantasy: 'Фэнтези',
  science: 'Наука',
  detective: 'Детектив',
  classic: 'Классика',
  history: 'История',
  other: 'Другое'
}