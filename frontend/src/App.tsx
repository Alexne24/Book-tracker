import { Link, Route, Routes } from 'react-router-dom'

import styles from './App.module.css'
import { ProtectedRoute } from './components/ProtectedRoute'
import { BookPage } from './pages/BookPage'
import { LibraryPage } from './pages/LibraryPage'
import { LoginPage } from './pages/LoginPage'
import { ProfilePage } from './pages/ProfilePage'
import { RecommendationsPage } from './pages/RecommendationsPage'
import { logout, useAuthState } from './store/auth'

export default function App() {
  const { authed, name } = useAuthState()

  return (
    <div>
      <nav className={styles.nav}>
        {authed && (
          <>
            <Link to="/">Коллекция</Link>
            <Link to="/recommendations">Рекомендации</Link>
            <Link to="/profile">Профиль</Link>
          </>
        )}
        {authed ? (
          <span className={styles.userBox}>
            <span className={styles.userName}>{name || 'пользователь'}</span>
            <button className={styles.linkButton} onClick={logout}>
              Выйти
            </button>
          </span>
        ) : (
          <Link to="/login">Вход</Link>
        )}
      </nav>
      <main className={styles.main}>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route element={<ProtectedRoute isAuthenticated={authed} />}>
            <Route path="/" element={<LibraryPage />} />
            <Route path="/book/:id" element={<BookPage />} />
            <Route path="/recommendations" element={<RecommendationsPage />} />
            <Route path="/profile" element={<ProfilePage />} />
          </Route>
          <Route
            path="*"
            element={
              <div>
                <h1>404</h1>
                <p>Страница не найдена</p>
              </div>
            }
          />
        </Routes>
      </main>
    </div>
  )
}