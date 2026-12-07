import { BookCard } from '@book-tracker/ui-library'
import { Link } from 'react-router-dom'

import { useBooks } from '../store/books'
import { STATUS_LABELS } from '../types'

import styles from './pages.module.css'

export function RecommendationsPage() {
  const books = useBooks()
  const wantToRead = books.filter((b) => b.status === 'want')
  const topRated = [...books]
    .filter((b) => b.rating > 0)
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 5)
  const hasAny = wantToRead.length > 0 || topRated.length > 0

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Рекомендации</h1>
      {!hasAny && (
        <p className={styles.text}>
          Пока нечего рекомендовать. Добавьте книги в{' '}
          <Link to="/">коллекцию</Link> — подборки появятся здесь.
        </p>
      )}

      {wantToRead.length > 0 && (
        <section>
          <h2 className={styles.subtitle}>Хочу прочитать</h2>
          <ul className={styles.list}>
            {wantToRead.map((b) => (
              <li key={b.id}>
                <Link to={`/book/${b.id}`}>
                  <BookCard title={b.title} author={b.author} rating={b.rating} />
                </Link>
                <span className={styles.meta}>Статус: {STATUS_LABELS[b.status]}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {topRated.length > 0 && (
        <section>
          <h2 className={styles.subtitle}>Лучшие по рейтингу</h2>
          <ul className={styles.list}>
            {topRated.map((b) => (
              <li key={b.id}>
                <Link to={`/book/${b.id}`}>
                  <BookCard title={b.title} author={b.author} rating={b.rating} />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  )
}