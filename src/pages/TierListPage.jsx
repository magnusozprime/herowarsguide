import { TIERS, TIER_COLORS, getHeroesByTier } from '../data/heroes';
import { PageHeader, TierBadge } from '../components/ui';
import { Link } from 'react-router-dom';
import styles from './TierListPage.module.css';

export default function TierListPage() {
  return (
    <>
      <PageHeader title="Hero Tier List" subtitle={`Last updated: ${new Date().toLocaleDateString('en-US',{month:'long',day:'numeric',year:'numeric'})}`} breadcrumbs={[{label:'Home',path:'/'},{label:'Tier List'}]} />
      <div className="section container">
        {TIERS.map(tier => {
          const heroes = getHeroesByTier(tier);
          const colors = TIER_COLORS[tier];
          if (!heroes.length) return null;
          return (
            <div key={tier} className={styles.row}>
              <div className={styles.label} style={{ background: colors.bg, color: colors.text }}>{tier}</div>
              <div className={styles.heroes}>
                {heroes.map(hero => (
                  <Link key={hero.id} to={`/heroes/${hero.id}`} className={styles.thumb} title={hero.name}>
                    {hero.img
                      ? <img src={hero.img} alt={hero.name} loading="lazy" />
                      : <span>{hero.name.slice(0,4)}</span>
                    }
                    <p className={styles.thumbName}>{hero.name}</p>
                  </Link>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
