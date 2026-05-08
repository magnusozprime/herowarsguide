// src/pages/HeroesPage.jsx
import { useState } from 'react';
import { HEROES, ROLES, FACTIONS, TIERS } from '../data/heroes';
import { PageHeader, HeroCard, TierBadge, EmptyState, Button } from '../components/ui';
import styles from './HeroesPage.module.css';

export default function HeroesPage() {
  const [search,  setSearch]  = useState('');
  const [role,    setRole]    = useState('');
  const [faction, setFaction] = useState('');
  const [tier,    setTier]    = useState('');

  const filtered = HEROES.filter(h => {
    const matchSearch  = !search  || h.name.toLowerCase().includes(search.toLowerCase());
    const matchRole    = !role    || h.role === role;
    const matchFaction = !faction || h.faction === faction;
    const matchTier    = !tier    || h.tier === tier;
    return matchSearch && matchRole && matchFaction && matchTier;
  });

  const reset = () => { setSearch(''); setRole(''); setFaction(''); setTier(''); };

  return (
    <>
      <PageHeader
        title="Hero Database"
        subtitle="All Hero Wars heroes with stats, guides, builds and tier rankings."
        breadcrumbs={[{ label: 'Home', path: '/' }, { label: 'Heroes' }]}
      />
      <div className="section container">
        <div className={styles.filters}>
          <input
            type="search"
            placeholder="Search heroes…"
            value={search}
            onChange={e => setSearch(e.target.value)}
            className={styles.searchInput}
          />
          <select value={role}    onChange={e => setRole(e.target.value)}    className={styles.select}>
            <option value="">All Roles</option>
            {ROLES.map(r => <option key={r} value={r}>{r}</option>)}
          </select>
          <select value={faction} onChange={e => setFaction(e.target.value)} className={styles.select}>
            <option value="">All Factions</option>
            {FACTIONS.map(f => <option key={f} value={f}>{f}</option>)}
          </select>
          <select value={tier}    onChange={e => setTier(e.target.value)}    className={styles.select}>
            <option value="">All Tiers</option>
            {TIERS.map(t => <option key={t} value={t}>Tier {t}</option>)}
          </select>
          {(search || role || faction || tier) && (
            <button onClick={reset} className={styles.clearBtn}>Clear</button>
          )}
          <span className={styles.count}>{filtered.length} heroes</span>
        </div>
        {filtered.length > 0
          ? <div className={styles.grid}>{filtered.map(h => <HeroCard key={h.id} hero={h} />)}</div>
          : <EmptyState title="No heroes match your filters" message="Try adjusting or clearing your filters." />
        }
      </div>
    </>
  );
}
