import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'

import { addBook, resetBooksForTests } from '../store/books'

import { RecommendationsPage } from './RecommendationsPage'

beforeEach(() => resetBooksForTests())

it('shows empty hint when collection is empty', () => {
  render(
    <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <RecommendationsPage />
    </MemoryRouter>
  )
  expect(screen.getByText(/Пока нечего рекомендовать/)).toBeInTheDocument()
})

it('lists want-to-read books', () => {
  addBook({ title: '1984', author: 'Оруэлл', status: 'want' })
  render(
    <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <RecommendationsPage />
    </MemoryRouter>
  )
  expect(screen.getByText('1984')).toBeInTheDocument()
})