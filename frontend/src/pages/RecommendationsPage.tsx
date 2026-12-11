import { BookCard } from '@book-tracker/ui-library'
import { Link } from 'react-router-dom'

import { useBooks } from '../store/books'
import { GENRE_LABELS, STATUS_LABELS } from '../types'
import type { Genre } from '../types'

import styles from './pages.module.css'

export function RecommendationsPage() {
  const books = useBooks()

  const favoriteGenres = new Set<Genre>(
    books.filter((b) => b.rating >= 4).map((b) => b.genre)
  )

  const recommendations = books.filter(
    (b) => favoriteGenres.has(b.genre) && b.status !== 'done' && b.rating < 4
  )

  if (favoriteGenres.size === 0) {
    return (
      <div className={styles.page}>
        <h1 className={styles.title}>Рекомендации</h1>
        <p className={styles.text}>
          Поставьте высокую оценку (4–5) прочитанным книгам — и здесь появятся
          рекомендации по их жанрам.
        </p>
      </div>
    )
  }

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Рекомендации</h1>
      <p className={styles.text}>
        Жанры, которые вам нравятся:{' '}
        {[...favoriteGenres].map((g) => GENRE_LABELS[g]).join(', ')}
      </p>
      {recommendations.length === 0 && (
        <p className={styles.text}>
          Пока нет новых книг в любимых жанрах. Добавьте книги в коллекцию.
        </p>
      )}
      <ul className={styles.list}>
        {recommendations.map((b) => (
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