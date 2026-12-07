export type BookStatus = 'want' | 'reading' | 'done'

export interface Book {
  id: string
  title: string
  author: string
  status: BookStatus
  rating: number
}

export const STATUS_LABELS: Record<BookStatus, string> = {
  want: 'Хочу прочитать',
  reading: 'Читаю',
  done: 'Прочитано'
}