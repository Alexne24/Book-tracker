import { render, screen } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'

import App from './App'
import { login, resetAuthForTests } from './store/auth'
import { resetBooksForTests } from './store/books'

beforeEach(() => {
  resetAuthForTests()
  resetBooksForTests()
})

it('shows login page when not authenticated', () => {
  render(
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <App />
    </BrowserRouter>
  )
  expect(screen.getByRole('heading', { name: 'Вход' })).toBeInTheDocument()
})

it('renders library page at root route when authenticated', () => {
  login('Тест')
  render(
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <App />
    </BrowserRouter>
  )
  expect(screen.getByText('Моя коллекция')).toBeInTheDocument()
})