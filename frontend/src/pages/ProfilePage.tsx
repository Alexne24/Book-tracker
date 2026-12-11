import styles from './pages.module.css'

export function ProfilePage() {
  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Профиль</h1>
      <p className={styles.text}>Статистика чтения появится позже.</p>
    </div>
  )
}