import { useState } from 'react'

import { BookCard } from '@book-tracker/ui-library'
import { Link } from 'react-router-dom'

import { AddBookForm } from '../components/AddBookForm/AddBookForm'
import { useBooks } from '../store/books'
import { GENRE_LABELS, STATUS_LABELS } from '../types'

import styles from './pages.module.css'

export function LibraryPage() {
  const books = useBooks()
  const [showForm, setShowForm] = useState(false)

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1 className={styles.title}>Моя коллекция</h1>
        <button
          className={showForm ? styles.buttonSecondary : styles.buttonPrimary}
          onClick={() => setShowForm((v) => !v)}
        >
          {showForm ? 'Отмена' : '+ Добавить книгу'}
        </button>
      </div>
      {showForm && <AddBookForm onAdded={() => setShowForm(false)} />}
      {books.length === 0 && <p className={styles.text}>Коллекция пуста. Добавьте первую книгу.</p>}
      <ul className={styles.list}>
        {books.map((b) => (
          <li key={b.id}>
            <Link to={`/book/${b.id}`}>
              <BookCard title={b.title} author={b.author} rating={b.rating} />
            </Link>
            <span className={styles.meta}>
              Жанр: {GENRE_LABELS[b.genre]} · Статус: {STATUS_LABELS[b.status]}
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}