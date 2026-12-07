import { useState } from 'react'

import { useNavigate } from 'react-router-dom'

import { login, useAuthState } from '../store/auth'

import styles from './pages.module.css'

export function LoginPage() {
  const { authed, name } = useAuthState()
  const [input, setInput] = useState('')
  const [error, setError] = useState<string | null>(null)
  const navigate = useNavigate()

  function handleSubmit(e: React.FormEvent<HTMLFormElement>): void {
    e.preventDefault()
    setError(null)

    if (!input.trim()) {
      setError('Введите имя')

      return
    }

    login(input)
    navigate('/')
  }

  if (authed) {
    return (
      <div className={styles.page}>
        <h1 className={styles.title}>Вход</h1>
        <p className={styles.text}>Вы вошли как {name || 'пользователь'}.</p>
      </div>
    )
  }

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Вход</h1>
      <p className={styles.text}>Введите имя, чтобы войти.</p>
      <form className={styles.form} onSubmit={handleSubmit}>
        <input
          className={styles.input}
          placeholder="Имя"
          aria-label="Имя"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button className={styles.button} type="submit">
          Войти
        </button>
      </form>
      {error && (
        <p className={styles.error} role="alert">
          {error}
        </p>
      )}
    </div>
  )
}