import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'

import { addBook, resetBooksForTests, setRating } from '../store/books'

import { RecommendationsPage } from './RecommendationsPage'

beforeEach(() => {
  resetBooksForTests()
})

it('shows hint when no favorite genres', () => {
  render(
    <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <RecommendationsPage />
    </MemoryRouter>
  )
  expect(screen.getByText(/Поставьте высокую оценку/)).toBeInTheDocument()
})

it('recommends books by favorite genre', () => {
  const fav = addBook({ title: 'Дюна', author: 'Герберт', status: 'done', genre: 'science' })

  if (!fav.ok) throw new Error('add failed')

  setRating(fav.book.id, 5)
  addBook({ title: 'Солярис', author: 'Лем', status: 'want', genre: 'science' })

  render(
    <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <RecommendationsPage />
    </MemoryRouter>
  )
  expect(screen.getByText('Солярис')).toBeInTheDocument()
  expect(screen.getByText(/Жанры, которые вам нравятся/)).toBeInTheDocument()
  expect(screen.queryByText('Дюна')).toBeNull()
})