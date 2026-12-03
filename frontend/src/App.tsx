import { Routes, Route, Link } from 'react-router-dom'

import styles from './App.module.css'
import { ProtectedRoute } from './components/ProtectedRoute'
import { BookPage } from './pages/BookPage'
import { LibraryPage } from './pages/LibraryPage'
import { LoginPage } from './pages/LoginPage'
import { ProfilePage } from './pages/ProfilePage'
import { RecommendationsPage } from './pages/RecommendationsPage'

const isAuthenticated = false

export default function App() {
  return (
    <div>
      <nav className={styles.nav}>
        <Link to="/">Коллекция</Link>
        <Link to="/recommendations">Рекомендации</Link>
        <Link to="/profile">Профиль</Link>
        <Link to="/login">Вход</Link>
      </nav>
      <main className={styles.main}>
        <Routes>
          <Route path="/" element={<LibraryPage />} />
          <Route path="/book/:id" element={<BookPage />} />
          <Route path="/recommendations" element={<RecommendationsPage />} />
          <Route element={<ProtectedRoute isAuthenticated={isAuthenticated} />}>
            <Route path="/profile" element={<ProfilePage />} />
          </Route>
          <Route path="/login" element={<LoginPage />} />
          <Route path="*" element={<div><h1>404</h1><p>Страница не найдена</p></div>} />
        </Routes>
      </main>
    </div>
  )
}