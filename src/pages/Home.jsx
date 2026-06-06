import { useState } from 'react'
import Navbar from '../components/Navbar'
import CivCard from '../components/CivCard'
import { civs } from '../data/index'
import styles from './Home.module.css'

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('')

  const filtered = civs.filter(civ =>
    civ.name.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <>
      <Navbar searchQuery={searchQuery} onSearch={setSearchQuery} />

      <div className={styles.hero}>
        <h1 className={styles.heroTitle}>
          Guia de Civilizações para <span>Multiplayer</span>
        </h1>
        <p className={styles.heroSub}>
          Builds, estratégias e dicas para dominar cada civ no competitivo
        </p>
      </div>

      <main className={styles.container}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionTitle}>
            {searchQuery
              ? `${filtered.length} resultado${filtered.length !== 1 ? 's' : ''} para "${searchQuery}"`
              : `Todas as civilizações — ${civs.length} civs`}
          </span>
        </div>

        {filtered.length > 0 ? (
          <div className={styles.grid}>
            {filtered.map(civ => (
              <CivCard key={civ.id} civ={civ} />
            ))}
          </div>
        ) : (
          <div className={styles.empty}>
            <div className={styles.emptyIcon}>⚔</div>
            <p>Nenhuma civilização encontrada para "<strong>{searchQuery}</strong>"</p>
            <button className={styles.clearSearch} onClick={() => setSearchQuery('')}>
              Limpar busca
            </button>
          </div>
        )}
      </main>
    </>
  )
}
