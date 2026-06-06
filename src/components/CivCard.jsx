import { useNavigate } from 'react-router-dom'
import styles from './CivCard.module.css'

const tierColors = {
  S: styles.tierS,
  A: styles.tierA,
  B: styles.tierB,
  C: styles.tierC,
}

const tagStyles = [styles.tagBlue, styles.tagGreen, styles.tagOrange, styles.tagPurple]

export default function CivCard({ civ }) {
  const navigate = useNavigate()

  return (
    <article className={styles.card} onClick={() => navigate(`/civ/${civ.id}`)}>
      <span className={`${styles.tierBadge} ${tierColors[civ.tier] || styles.tierB}`}>
        Tier {civ.tier}
      </span>

      {civ.type !== 'Base' && (
        <span className={styles.typeBadge}>{civ.type}</span>
      )}

      <div className={styles.header}>
        <div className={styles.icon}>{civ.icon}</div>
        <div>
          <div className={styles.name}>{civ.name}</div>
          <div className={styles.region}>{civ.region}</div>
        </div>
      </div>

      <div className={styles.tags}>
        {civ.playstyle.map((tag, i) => (
          <span key={tag} className={`${styles.tag} ${tagStyles[i % tagStyles.length]}`}>
            {tag}
          </span>
        ))}
      </div>

      <div className={styles.stats}>
        <div className={styles.stat}>
          <div className={styles.statVal}>{civ.stats.attack}</div>
          <div className={styles.statLabel}>Ataque</div>
        </div>
        <div className={styles.stat}>
          <div className={styles.statVal}>{civ.stats.eco}</div>
          <div className={styles.statLabel}>Eco</div>
        </div>
        <div className={styles.stat}>
          <div className={styles.statVal}>{civ.stats.defense}</div>
          <div className={styles.statLabel}>Defesa</div>
        </div>
      </div>
    </article>
  )
}
