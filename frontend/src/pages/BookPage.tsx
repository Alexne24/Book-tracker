import { useState } from 'react'

import { Link, useNavigate, useParams } from 'react-router-dom'

import { getBook, removeBook, setRating, updateBook, useBooks } from '../store/books'
import { GENRE_LABELS, STATUS_LABELS } from '../types'
import type { BookStatus, Genre } from '../types'

import styles from './pages.module.css'

const STATUSES: BookStatus[] = ['want', 'reading', 'done']
const GENRES: Genre[] = ['fantasy', 'science', 'detective', 'classic', 'history', 'other']

export function BookPage() {
  const { id } = useParams()
  const navigate = useNavigate()

  useBooks()
  const book = id ? getBook(id) : undefined

  const [editing, setEditing] = useState(false)
  const [title, setTitle] = useState(book?.title ?? '')
  const [author, setAuthor] = useState(book?.author ?? '')
  const [status, setStatus] = useState<BookStatus>(book?.status ?? 'want')
  const [genre, setGenre] = useState<Genre>(book?.genre ?? 'other')
  const [error, setError] = useState<string | null>(null)

  if (!book) {
    return (
      <div className={styles.page}>
        <div className={styles.card}>
          <h1 className={styles.title}>Книга не найдена</h1>
          <Link to="/">Вернуться в коллекцию</Link>
        </div>
      </div>
    )
  }

  function handleDelete(): void {
    if (!book) {
      return
    }

    removeBook(book.id)
    navigate('/')
  }

  function handleSave(e: React.FormEvent<HTMLFormElement>): void {
    e.preventDefault()

    if (!book) {
      return
    }

    if (!title.trim() || !author.trim()) {
      setError('Заполните название и автора')

      return
    }

    const result = updateBook(book.id, { title, author, status, genre })

    if (!result.ok) {
      setError(
        result.reason === 'duplicate'
          ? 'Такая книга уже есть в коллекции'
          : 'Книга не найдена'
      )

      return
    }

    setError(null)
    setEditing(false)
  }

  function handleCancel(): void {
    if (!book) {
      return
    }

    setTitle(book.title)
    setAuthor(book.author)
    setStatus(book.status)
    setGenre(book.genre)
    setError(null)
    setEditing(false)
  }

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        {editing ? (
          <form className={styles.form} onSubmit={handleSave}>
            <input
              className={styles.input}
              aria-label="Название"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
            <input
              className={styles.input}
              aria-label="Автор"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
            />
            <select
              className={styles.input}
              aria-label="Статус"
              value={status}
              onChange={(e) => setStatus(e.target.value as BookStatus)}
            >
              {STATUSES.map((s) => (
                <option key={s} value={s}>
                  {STATUS_LABELS[s]}
                </option>
              ))}
            </select>
            <select
              className={styles.input}
              aria-label="Жанр"
              value={genre}
              onChange={(e) => setGenre(e.target.value as Genre)}
            >
              {GENRES.map((g) => (
                <option key={g} value={g}>
                  {GENRE_LABELS[g]}
                </option>
              ))}
            </select>
            {error && (
              <p className={styles.error} role="alert">
                {error}
              </p>
            )}
            <div style={{ display: 'flex', gap: 8 }}>
              <button className={styles.buttonPrimary} type="submit">
                Сохранить
              </button>
              <button className={styles.buttonSecondary} type="button" onClick={handleCancel}>
                Отмена
              </button>
            </div>
          </form>
        ) : (
          <>
            <h1 className={styles.title}>{book.title}</h1>
            <p className={styles.text}>{book.author}</p>
            <p className={styles.text}>Жанр: {GENRE_LABELS[book.genre]}</p>
            <p className={styles.text}>Статус: {STATUS_LABELS[book.status]}</p>
            <p className={styles.text}>Рейтинг: {book.rating}/5</p>
          </>
        )}

        <div style={{ display: 'flex', gap: 4, alignItems: 'center', margin: '8px 0 16px' }}>
          {[1, 2, 3, 4, 5].map((n) => (
            <button
              key={n}
              onClick={() => setRating(book.id, n)}
              aria-label={`Поставить ${n}`}
              style={{
                fontSize: 22,
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                color: n <= book.rating ? '#c08a2e' : '#cdbfae',
                padding: 0,
                lineHeight: 1
              }}
            >
              {n <= book.rating ? '★' : '☆'}
            </button>
          ))}
          {book.rating > 0 && (
            <button className={styles.linkButton} onClick={() => setRating(book.id, 0)}>
              Сбросить
            </button>
          )}
        </div>

        <div style={{ display: 'flex', gap: 8, marginTop: 16 }}>
          {!editing && (
            <button className={styles.buttonSecondary} onClick={() => setEditing(true)}>
              Редактировать
            </button>
          )}
          <button className={styles.buttonDanger} onClick={handleDelete}>
            Удалить
          </button>
          <Link to="/" className={styles.linkButton} style={{ alignSelf: 'center' }}>
            Назад
          </Link>
        </div>
      </div>
    </div>
  )
}