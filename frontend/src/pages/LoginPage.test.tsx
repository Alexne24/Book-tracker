import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'

import { resetAuthForTests } from '../store/auth'

import { LoginPage } from './LoginPage'

beforeEach(() => resetAuthForTests())

it('logs in and navigates to /', async () => {
  render(
    <MemoryRouter
      initialEntries={['/login']}
      future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
    >
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/" element={<div>home</div>} />
      </Routes>
    </MemoryRouter>
  )
  await userEvent.type(screen.getByLabelText('Имя'), 'Иван')
  await userEvent.click(screen.getByText('Войти'))
  expect(screen.getByText('home')).toBeInTheDocument()
})

it('shows error for empty name', async () => {
  render(
    <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <LoginPage />
    </MemoryRouter>
  )
  await userEvent.click(screen.getByText('Войти'))
  expect(await screen.findByRole('alert')).toHaveTextContent('Введите имя')
})