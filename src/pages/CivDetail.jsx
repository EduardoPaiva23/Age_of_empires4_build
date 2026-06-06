import { useEffect, useRef, useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import { getCivById } from '../data/index'
import styles from './CivDetail.module.css'

const NAV_ITEMS = [
  { id: 'historico', icon: '📜', label: 'Histórico' },
  { id: 'vantagens', icon: '⭐', label: 'Vantagens' },
  { id: 'builds', icon: '⚡', label: 'Top 3 Builds' },
  { id: 'estrategias', icon: '🎯', label: 'Estratégias' },
  { id: 'terreno', icon: '🗺', label: 'Terreno' },
]

const DIFF_CLASS = {
  'Iniciante': styles.diffEasy,
  'Intermediário': styles.diffMed,
  'Avançado': styles.diffHard,
}

export default function CivDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const civ = getCivById(id)
  const [activeSection, setActiveSection] = useState('historico')
  const sectionRefs = useRef({})

  useEffect(() => {
    if (!civ) return
    window.scrollTo(0, 0)
  }, [id])

  useEffect(() => {
    const observers = []

    NAV_ITEMS.forEach(({ id: sId }) => {
      const el = document.getElementById(sId)
      if (!el) return

      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveSection(sId)
        },
        { rootMargin: '-30% 0px -60% 0px', threshold: 0 }
      )
      obs.observe(el)
      observers.push(obs)
    })

    return () => observers.forEach(o => o.disconnect())
  }, [civ])

  if (!civ) {
    return (
      <>
        <Navbar />
        <div className={styles.notFound}>
          <div className={styles.notFoundIcon}>⚔</div>
          <h2>Civilização não encontrada</h2>
          <button onClick={() => navigate('/')} className={styles.backBtn}>
            ← Voltar para a lista
          </button>
        </div>
      </>
    )
  }

  const scrollTo = (sId) => {
    const el = document.getElementById(sId)
    if (!el) return
    const offset = 80
    const top = el.getBoundingClientRect().top + window.scrollY - offset
    window.scrollTo({ top, behavior: 'smooth' })
  }

  return (
    <>
      <Navbar />

      {/* HERO */}
      <div className={styles.hero}>
        <div className={styles.heroInner}>
          <Link to="/" className={styles.breadcrumb}>← Civilizações</Link>
          <div className={styles.heroContent}>
            <div className={styles.heroIcon}>{civ.icon}</div>
            <div className={styles.heroInfo}>
              <h1 className={styles.heroName}>{civ.name}</h1>
              <p className={styles.heroSub}>{civ.region} · {civ.era}</p>
              <div className={styles.heroTags}>
                {civ.playstyle.map(tag => (
                  <span key={tag} className={styles.heroTag}>{tag}</span>
                ))}
                {civ.type !== 'Base' && (
                  <span className={`${styles.heroTag} ${styles.heroTagVariant}`}>{civ.type}</span>
                )}
              </div>
            </div>
            <div className={styles.heroStats}>
              <div className={styles.heroStat}>
                <div className={styles.heroStatVal}>{civ.stats.attack}</div>
                <div className={styles.heroStatLabel}>Ataque</div>
              </div>
              <div className={styles.heroStat}>
                <div className={styles.heroStatVal}>{civ.stats.eco}</div>
                <div className={styles.heroStatLabel}>Eco</div>
              </div>
              <div className={styles.heroStat}>
                <div className={styles.heroStatVal}>{civ.stats.defense}</div>
                <div className={styles.heroStatLabel}>Defesa</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* LAYOUT PRINCIPAL */}
      <div className={styles.layout}>
        {/* SIDEBAR */}
        <aside className={styles.sidebar}>
          <nav className={styles.sideNav}>
            {NAV_ITEMS.map(item => (
              <button
                key={item.id}
                className={`${styles.navItem} ${activeSection === item.id ? styles.navItemActive : ''}`}
                onClick={() => scrollTo(item.id)}
              >
                <span className={styles.navIcon}>{item.icon}</span>
                <span>{item.label}</span>
              </button>
            ))}
          </nav>
        </aside>

        {/* CONTEÚDO */}
        <div className={styles.content}>

          {/* HISTÓRICO */}
          <section id="historico" className={styles.section} ref={el => sectionRefs.current.historico = el}>
            <div className={styles.sectionHead}>
              <span className={styles.sectionIcon}>📜</span>
              <div>
                <h2 className={styles.sectionTitle}>Contexto Histórico</h2>
                <p className={styles.sectionSub}>Origem e identidade da civilização</p>
              </div>
            </div>
            <p className={styles.historyText}>{civ.history}</p>
          </section>

          {/* VANTAGENS */}
          <section id="vantagens" className={styles.section}>
            <div className={styles.sectionHead}>
              <span className={styles.sectionIcon}>⭐</span>
              <div>
                <h2 className={styles.sectionTitle}>Top 3 Vantagens</h2>
                <p className={styles.sectionSub}>Pontos fortes no multiplayer</p>
              </div>
            </div>
            <div className={styles.advantages}>
              {civ.advantages.map((adv, i) => (
                <div key={i} className={styles.advantageItem}>
                  <span className={styles.advIcon}>{adv.icon}</span>
                  <div>
                    <div className={styles.advTitle}>{adv.title}</div>
                    <div className={styles.advDesc}>{adv.description}</div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* BUILDS */}
          <section id="builds" className={styles.section}>
            <div className={styles.sectionHead}>
              <span className={styles.sectionIcon}>⚡</span>
              <div>
                <h2 className={styles.sectionTitle}>Top 3 Builds Order</h2>
                <p className={styles.sectionSub}>Sequências de abertura mais usadas no competitivo</p>
              </div>
            </div>
            <div className={styles.builds}>
              {civ.builds.map((build, i) => (
                <div key={i} className={styles.buildCard}>
                  <div className={styles.buildHeader}>
                    <span className={styles.buildNum}>{i + 1}</span>
                    <span className={styles.buildName}>{build.name}</span>
                    <span className={`${styles.buildDiff} ${DIFF_CLASS[build.difficulty] || ''}`}>
                      {build.difficulty}
                    </span>
                  </div>
                  <p className={styles.buildSteps}>{build.steps}</p>
                  <div className={styles.buildGoal}>🎯 {build.goal}</div>
                </div>
              ))}
            </div>
          </section>

          {/* ESTRATÉGIAS */}
          <section id="estrategias" className={styles.section}>
            <div className={styles.sectionHead}>
              <span className={styles.sectionIcon}>🎯</span>
              <div>
                <h2 className={styles.sectionTitle}>Estratégias de Jogo</h2>
                <p className={styles.sectionSub}>Comportamento e decisões durante a partida</p>
              </div>
            </div>
            <div className={styles.strategies}>
              {civ.strategies.map((s, i) => (
                <div key={i} className={styles.strategyItem}>
                  <div className={styles.strategyNum}>{i + 1}</div>
                  <div>
                    <div className={styles.strategyName}>{s.name}</div>
                    <div className={styles.strategyDesc}>{s.description}</div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* TERRENO */}
          <section id="terreno" className={styles.section}>
            <div className={styles.sectionHead}>
              <span className={styles.sectionIcon}>🗺</span>
              <div>
                <h2 className={styles.sectionTitle}>Terrenos Favoráveis</h2>
                <p className={styles.sectionSub}>Mapas que potencializam ou prejudicam esta civ</p>
              </div>
            </div>

            <div className={styles.terrainGroup}>
              <div className={styles.terrainLabel}>✅ Favoráveis</div>
              <div className={styles.terrainGrid}>
                {civ.terrain.favorable.map((t, i) => (
                  <div key={i} className={styles.terrainItem}>
                    <span className={styles.terrainIcon}>{t.icon}</span>
                    <div>
                      <div className={styles.terrainName}>{t.name}</div>
                      <div className={styles.terrainDesc}>{t.description}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className={styles.terrainGroup}>
              <div className={`${styles.terrainLabel} ${styles.terrainLabelBad}`}>❌ Desfavoráveis</div>
              <div className={styles.terrainGrid}>
                {civ.terrain.unfavorable.map((t, i) => (
                  <div key={i} className={`${styles.terrainItem} ${styles.terrainItemBad}`}>
                    <span className={styles.terrainIcon}>{t.icon}</span>
                    <div>
                      <div className={`${styles.terrainName} ${styles.terrainNameBad}`}>{t.name}</div>
                      <div className={styles.terrainDesc}>{t.description}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

        </div>
      </div>
    </>
  )
}
