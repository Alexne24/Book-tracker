import { BookCard } from '@book-tracker/ui-library'
import { Link } from 'react-router-dom'

export function LibraryPage() {
  return (
    <div>
      <h1>Моя коллекция</h1>
      <Link to="/book/1">
        <BookCard title="1984" author="Оруэлл" rating={5} />
      </Link>
      <p>Здесь будет список всех книг со статусами.</p>
    </div>
  )
}