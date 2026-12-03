import { render, screen } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'

import App from './App'

describe('App', () => {
  it('renders library page at root route', () => {
    render(
      <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <App />
      </BrowserRouter>
    )

    expect(screen.getByText('Моя коллекция')).toBeInTheDocument()
  })
})