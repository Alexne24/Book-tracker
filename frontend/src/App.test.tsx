import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'

import App from './App'
import { login, resetAuthForTests } from './store/auth'
import { resetBooksForTests } from './store/books'

beforeEach(() => {
  resetAuthForTests()
  resetBooksForTests()
})

it('shows login page when not authenticated', () => {
  render(
    <MemoryRouter
      initialEntries={['/']}
      future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
    >
      <App />
    </MemoryRouter>
  )
  expect(screen.getByRole('heading', { name: 'Вход' })).toBeInTheDocument()
})

it('renders library page at root route when authenticated', () => {
  login('Тест')
  render(
    <MemoryRouter
      initialEntries={['/']}
      future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
    >
      <App />
    </MemoryRouter>
  )
  expect(screen.getByRole('heading', { name: 'Моя коллекция' })).toBeInTheDocument()
})