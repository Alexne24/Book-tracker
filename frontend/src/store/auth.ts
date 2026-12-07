import { useSyncExternalStore } from 'react'

const KEY = 'book-tracker:auth'
const NAME_KEY = 'book-tracker:user-name'

type Listener = () => void

interface AuthState {
  authed: boolean
  name: string
}

let state: AuthState = {
  authed: localStorage.getItem(KEY) === '1',
  name: localStorage.getItem(NAME_KEY) ?? ''
}

const listeners = new Set<Listener>()

function subscribe(l: Listener): () => void {
  listeners.add(l)

  return () => listeners.delete(l)
}

function getSnapshot(): AuthState {
  return state
}

function emit(): void {
  listeners.forEach((l) => l())
}

export function useAuthState(): AuthState {
  return useSyncExternalStore(subscribe, getSnapshot)
}

export function useAuth(): boolean {
  return useSyncExternalStore(subscribe, getSnapshot).authed
}

export function login(name: string): void {
  const trimmed = name.trim()

  state = { authed: true, name: trimmed }
  localStorage.setItem(KEY, '1')
  localStorage.setItem(NAME_KEY, trimmed)
  emit()
}

export function logout(): void {
  state = { authed: false, name: '' }
  localStorage.removeItem(KEY)
  localStorage.removeItem(NAME_KEY)
  emit()
}

export function resetAuthForTests(): void {
  state = { authed: false, name: '' }
  localStorage.removeItem(KEY)
  localStorage.removeItem(NAME_KEY)
  emit()
}