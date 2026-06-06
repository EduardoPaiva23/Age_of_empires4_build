import { Link } from 'react-router-dom'
import styles from './Navbar.module.css'

export default function Navbar({ searchQuery, onSearch }) {
  return (
    <nav className={styles.nav}>
      <Link to="/" className={styles.logo}>
        <span className={styles.logoIcon}>⚔</span>
        AOE4 <span className={styles.logoAccent}>GUIDE</span>
      </Link>

      {onSearch !== undefined && (
        <div className={styles.searchWrapper}>
          <span className={styles.searchIcon}>🔍</span>
          <input
            className={styles.searchInput}
            type="text"
            placeholder="Buscar civilização..."
            value={searchQuery}
            onChange={e => onSearch(e.target.value)}
          />
          {searchQuery && (
            <button className={styles.clearBtn} onClick={() => onSearch('')}>✕</button>
          )}
        </div>
      )}

      <div className={styles.navRight}>
        <Link to="/" className={styles.navLink}>Civilizações</Link>
      </div>
    </nav>
  )
}
