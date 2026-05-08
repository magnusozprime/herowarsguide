import { Link } from 'react-router-dom';
import { HEROES, TIERS } from '../data/heroes.js';

export default function TierListPage() {
  return (
    <>
      <div className="hwg-page-header">
        <div className="hwg-container">
          <h1>Hero Wars Tier List</h1>
          <p>Best heroes ranked for PvP, PvE and Grand Arena — current Dominion Era meta</p>
        </div>
      </div>
      <div className="hwg-section">
        <div className="hwg-container">
          <table className="hwg-tier-table">
            <thead>
              <tr>
                <th style={{width:52}}>Tier</th>
                <th>Hero</th>
                <th>Role</th>
                <th>PvP</th>
                <th>PvE</th>
                <th>Overall</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {HEROES.sort((a,b)=>TIERS.indexOf(a.tier)-TIERS.indexOf(b.tier)).map(hero=>(
                <tr key={hero.id}>
                  <td style={{textAlign:'center'}}><span className={`hwg-tier-badge tier-${hero.tier.toLowerCase()}`}>{hero.tier}</span></td>
                  <td>
                    <div className="tier-hero-info">
                      <div className="tier-hero-avatar">⚔</div>
                      <div><div className="tier-hero-name">{hero.name}</div><div className="tier-hero-role" style={{textTransform:'capitalize'}}>{hero.role}</div></div>
                    </div>
                  </td>
                  <td style={{textTransform:'capitalize',color:'var(--color-text-muted)',fontSize:'.82rem'}}>{hero.role}</td>
                  <td><span className="tier-rating">{hero.pvp}/10</span></td>
                  <td><span className="tier-rating">{hero.pve}/10</span></td>
                  <td><span className="tier-rating">{hero.overall}/10</span></td>
                  <td><Link to={`/heroes/${hero.id}`} className="hwg-btn hwg-btn--ghost" style={{padding:'5px 12px',fontSize:'.72rem'}}>Guide →</Link></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
