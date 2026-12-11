import { useSyncExternalStore } from 'react'

import type { Book, BookStatus, Genre } from '../types'

const STORAGE_KEY = 'book-tracker:books'

type Listener = () => void

let books: Book[] = load()
const listeners = new Set<Listener>()

function load(): Book[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)

    return raw ? (JSON.parse(raw) as Book[]) : []
  } catch {
    return []
  }
}

function persist(): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(books))
}

function emit(): void {
  listeners.forEach((l) => l())
}

function subscribe(listener: Listener): () => void {
  listeners.add(listener)

  return () => listeners.delete(listener)
}

function getSnapshot(): Book[] {
  return books
}

function uid(): string {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    return crypto.randomUUID()
  }

  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
}

export function useBooks(): Book[] {
  return useSyncExternalStore(subscribe, getSnapshot)
}

export interface AddBookInput {
  title: string
  author: string
  status: BookStatus
  genre: Genre
}

export type AddBookResult =
  | { ok: true; book: Book }
  | { ok: false; reason: 'duplicate' }

export function addBook(input: AddBookInput): AddBookResult {
  const title = input.title.trim()
  const author = input.author.trim()
  const exists = books.some(
    (b) =>
      b.title.toLowerCase() === title.toLowerCase() &&
      b.author.toLowerCase() === author.toLowerCase()
  )

  if (exists) {
    return { ok: false, reason: 'duplicate' }
  }

  const book: Book = {
    id: uid(),
    title,
    author,
    status: input.status,
    rating: 0,
    genre: input.genre
  }

  books = [...books, book]
  persist()
  emit()

  return { ok: true, book }
}

export function getBook(id: string): Book | undefined {
  return books.find((b) => b.id === id)
}

export function setRating(id: string, rating: number): void {
  const clamped = Math.max(0, Math.min(5, Math.round(rating)))

  books = books.map((b) => (b.id === id ? { ...b, rating: clamped } : b))
  persist()
  emit()
}

export function removeBook(id: string): void {
  books = books.filter((b) => b.id !== id)
  persist()
  emit()
}

export interface UpdateBookInput {
  title?: string
  author?: string
  status?: BookStatus
  rating?: number
  genre?: Genre
}

export type UpdateBookResult =
  | { ok: true }
  | { ok: false; reason: 'duplicate' | 'not_found' }

export function updateBook(id: string, patch: UpdateBookInput): UpdateBookResult {
  const current = books.find((b) => b.id === id)

  if (!current) {
    return { ok: false, reason: 'not_found' }
  }

  const nextTitle = patch.title !== undefined ? patch.title.trim() : current.title
  const nextAuthor = patch.author !== undefined ? patch.author.trim() : current.author
  const exists = books.some(
    (b) =>
      b.id !== id &&
      b.title.toLowerCase() === nextTitle.toLowerCase() &&
      b.author.toLowerCase() === nextAuthor.toLowerCase()
  )

  if (exists) {
    return { ok: false, reason: 'duplicate' }
  }

  books = books.map((b) => {
    if (b.id !== id) {
      return b
    }

    return {
      ...b,
      title: nextTitle,
      author: nextAuthor,
      status: patch.status !== undefined ? patch.status : b.status,
      rating:
        patch.rating !== undefined
          ? Math.max(0, Math.min(5, Math.round(patch.rating)))
          : b.rating,
      genre: patch.genre !== undefined ? patch.genre : b.genre
    }
  })
  persist()
  emit()

  return { ok: true }
}

export function resetBooksForTests(): void {
  books = []
  localStorage.removeItem(STORAGE_KEY)
  emit()
}