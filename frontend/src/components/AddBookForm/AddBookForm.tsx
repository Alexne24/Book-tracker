import { useState } from 'react'

import { addBook } from '../../store/books'
import { STATUS_LABELS } from '../../types'
import type { BookStatus } from '../../types'

import styles from './AddBookForm.module.css'

interface AddBookFormProps {
  onAdded?: () => void
}

const STATUSES: BookStatus[] = ['want', 'reading', 'done']

export function AddBookForm({ onAdded }: AddBookFormProps) {
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [status, setStatus] = useState<BookStatus>('want')
  const [error, setError] = useState<string | null>(null)

  function handleSubmit(e: React.FormEvent<HTMLFormElement>): void {
    e.preventDefault()
    setError(null)

    if (!title.trim() || !author.trim()) {
      setError('Заполните название и автора')

      return
    }

    const result = addBook({ title, author, status })

    if (!result.ok) {
      setError('Такая книга уже есть в коллекции')

      return
    }

    setTitle('')
    setAuthor('')
    setStatus('want')
    onAdded?.()
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} aria-label="Добавить книгу">
      <input
        placeholder="Название"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        aria-label="Название"
      />
      <input
        placeholder="Автор"
        value={author}
        onChange={(e) => setAuthor(e.target.value)}
        aria-label="Автор"
      />
      <select
        value={status}
        onChange={(e) => setStatus(e.target.value as BookStatus)}
        aria-label="Статус"
      >
        {STATUSES.map((s) => (
          <option key={s} value={s}>
            {STATUS_LABELS[s]}
          </option>
        ))}
      </select>
      <button type="submit">Сохранить</button>
      {error && (
        <p role="alert" className={styles.error}>
          {error}
        </p>
      )}
    </form>
  )
}