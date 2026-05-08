import { useState } from 'react';
import { Link } from 'react-router-dom';
import { HEROES, ROLE_META, ROLES, FACTIONS, TIERS } from '../data/heroes.js';

export default function HeroesPage() {
  const [search,  setSearch]  = useState('');
  const [role,    setRole]    = useState('');
  const [faction, setFaction] = useState('');
  const [tier,    setTier]    = useState('');

  const filtered = HEROES.filter(h =>
    (!search  || h.name.toLowerCase().includes(search.toLowerCase())) &&
    (!role    || h.role === role) &&
    (!faction || h.faction === faction) &&
    (!tier    || h.tier === tier)
  );

  return (
    <>
      <div className="hwg-page-header">
        <div className="hwg-container">
          <h1>Hero Database</h1>
          <p>All Hero Wars Web / Dominion Era heroes with tier ratings, builds and guides</p>
        </div>
      </div>
      <div className="hwg-section">
        <div className="hwg-container">
          <div style={{display:'flex',gap:8,flexWrap:'wrap',marginBottom:16}}>
            <input type="search" placeholder="Search heroes…" value={search} onChange={e=>setSearch(e.target.value)} style={{maxWidth:220,width:'auto'}} />
            <select value={role} onChange={e=>setRole(e.target.value)}>
              <option value="">All Roles</option>
              {ROLES.map(r=><option key={r} value={r} style={{textTransform:'capitalize'}}>{r.charAt(0).toUpperCase()+r.slice(1)}</option>)}
            </select>
            <select value={faction} onChange={e=>setFaction(e.target.value)}>
              <option value="">All Factions</option>
              {FACTIONS.map(f=><option key={f} value={f}>{f}</option>)}
            </select>
            <select value={tier} onChange={e=>setTier(e.target.value)}>
              <option value="">All Tiers</option>
              {TIERS.map(t=><option key={t} value={t}>Tier {t}</option>)}
            </select>
            {(search||role||faction||tier)&&<button onClick={()=>{setSearch('');setRole('');setFaction('');setTier('');}} className="hwg-btn hwg-btn--ghost" style={{padding:'8px 14px',fontSize:'.82rem'}}>Clear</button>}
          </div>
          <p style={{fontSize:'.82rem',color:'var(--color-text-muted)',marginBottom:24}}>Showing <strong style={{color:'var(--color-accent)'}}>{filtered.length}</strong> heroes</p>

          <div style={{display:'flex',flexWrap:'wrap',gap:16}}>
            {filtered.map(hero => {
              const meta = ROLE_META[hero.role] || {color:'#f5a623',icon:'⚔'};
              return (
                <div key={hero.id} className="hwg-hero-card" style={{flex:'0 0 98px'}}>
                  <div className="hero-role-wrap">
                    <div className="role-diamond-outer">
                      <div className="role-diamond-inner" style={{color:meta.color}}>{meta.icon}</div>
                    </div>
                  </div>
                  <Link to={`/heroes/${hero.id}`} style={{display:'contents'}}>
                    <div className="hero-card__inner">
                      <div className="hero-card__img"><div className="hero-card__placeholder">⚔</div></div>
                      <span className={`hwg-tier-badge tier-${hero.tier.toLowerCase()}`} style={{position:'absolute',bottom:30,right:4,zIndex:5}}>{hero.tier}</span>
                      <div className="hero-card__footer"><div className="hero-card__name">{hero.name}</div></div>
                    </div>
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
}
