// src/components/ui/Sidebar.jsx
import { Link } from 'react-router-dom';
import { POSTS, EVENTS } from '../../data/posts.js';
import { HEROES } from '../../data/heroes.js';
import Countdown from './Countdown.jsx';

const DiscordIcon = () => <svg viewBox="0 0 24 24" fill="currentColor" width="22" height="22"><path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057.101 18.08.114 18.1.132 18.11a19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03z"/></svg>;
const YoutubeIcon = () => <svg viewBox="0 0 24 24" fill="currentColor" width="22" height="22"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>;

// Random hero for spotlight
const spotlightHero = HEROES[Math.floor(Math.random() * HEROES.length)];

export default function Sidebar() {
  const nextEvent = EVENTS[0];

  return (
    <aside className="hwg-sidebar" role="complementary" aria-label="Sidebar">

      {/* Latest Posts */}
      <div className="hwg-widget">
        <h3 className="widget-title">LATEST POSTS</h3>
        <div className="widget-body">
          <ul className="sidebar-post-list">
            {POSTS.slice(0, 5).map(post => (
              <li key={post.id}>
                <Link to={`/guides/${post.slug}`} className="sidebar-post-link">
                  <div className="sidebar-post-thumb">
                    {post.image
                      ? <img src={post.image} alt={post.title} loading="lazy" />
                      : <div style={{width:'100%',height:'100%',background:'var(--color-card-hover)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:'1.2rem'}}>📰</div>
                    }
                  </div>
                  <div>
                    <time className="sidebar-post-date">{post.date}</time>
                    <span className="sidebar-post-title">{post.title}</span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Join Community */}
      <div className="hwg-widget">
        <h3 className="widget-title">JOIN THE COMMUNITY</h3>
        <div className="sidebar-community-btns">
          <a href="https://discord.gg/wtWb9U4" className="community-btn community-btn--discord" target="_blank" rel="noopener noreferrer">
            <DiscordIcon /> <span>Discord</span>
          </a>
          <a href="#" className="community-btn community-btn--youtube" target="_blank" rel="noopener noreferrer">
            <YoutubeIcon /> <span>YouTube</span>
          </a>
        </div>
      </div>

      {/* Play CTA */}
      <div className="hwg-widget">
        <a href="https://herowars.com/" className="sidebar-play-btn" target="_blank" rel="noopener noreferrer">
          PLAY HERO WARS
        </a>
      </div>

      {/* Hero Spotlight */}
      <div className="hwg-widget">
        <h3 className="widget-title">HERO SPOTLIGHT</h3>
        <div className="widget-body">
          <Link to={`/heroes/${spotlightHero.id}`} style={{display:'flex',gap:12,alignItems:'center',textDecoration:'none',color:'inherit'}}>
            <div style={{width:56,height:56,borderRadius:8,background:'linear-gradient(180deg,#1a2a50,#080e1a)',border:'1px solid rgba(212,136,26,.5)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:'1.6rem',flexShrink:0}}>
              ⚔
            </div>
            <div>
              <div style={{fontFamily:'var(--font-heading)',fontWeight:700,color:'var(--color-heading)',fontSize:'.95rem'}}>{spotlightHero.name}</div>
              <span className={`hwg-tier-badge tier-${spotlightHero.tier.toLowerCase()}`} style={{marginTop:4,display:'inline-flex'}}>{spotlightHero.tier}</span>
              {' '}
              <span style={{fontSize:'.72rem',color:'var(--color-text-muted)',textTransform:'capitalize'}}>{spotlightHero.role}</span>
            </div>
          </Link>
        </div>
      </div>

      {/* Active Event Countdown */}
      {nextEvent && (
        <div className="hwg-widget">
          <h3 className="widget-title">ACTIVE EVENT</h3>
          <div className="widget-body">
            <Link to={`/events/${nextEvent.slug}`} style={{display:'block',textDecoration:'none',color:'inherit'}}>
              <div style={{fontFamily:'var(--font-heading)',fontWeight:700,color:'var(--color-heading)',fontSize:'.95rem',marginBottom:8}}>{nextEvent.title}</div>
              <Countdown endDate={nextEvent.endDate} label="Ends in:" />
            </Link>
          </div>
        </div>
      )}

    </aside>
  );
}
