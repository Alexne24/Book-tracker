import { login, logout, resetAuthForTests, useAuth } from './auth'

beforeEach(() => resetAuthForTests())

describe('auth store', () => {
  it('login sets flag and name', () => {
    login('Иван')

    expect(localStorage.getItem('book-tracker:auth')).toBe('1')
    expect(localStorage.getItem('book-tracker:user-name')).toBe('Иван')
  })

  it('logout clears flag and name', () => {
    login('Иван')
    logout()

    expect(localStorage.getItem('book-tracker:auth')).toBeNull()
    expect(localStorage.getItem('book-tracker:user-name')).toBeNull()
  })

  it('useAuth is a function', () => {
    expect(typeof useAuth).toBe('function')
  })
})