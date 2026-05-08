// src/pages/HomePage.jsx
import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import Particles from '../components/ui/Particles.jsx';
import Sidebar from '../components/ui/Sidebar.jsx';
import Countdown from '../components/ui/Countdown.jsx';
import { HEROES, ROLE_META } from '../data/heroes.js';
import { POSTS, EVENTS, NEWS_TABS } from '../data/posts.js';

/* ── 1. Hero Banner ─────────────────────────────────────────── */
function HeroBanner() {
  const heading = 'Ultimate Hero Wars Guide';
  const words   = heading.split(' ');
  const last2   = words.splice(-2).join(' ');
  const plain   = words.join(' ');

  return (
    <section className="hwg-hero-banner" id="bannerSection">
      <div className="hero-banner__bg" />
      <Particles />
      <div className="hwg-container hero-banner__content">
        <p className="hero-banner__eyebrow">The Ultimate Community Resource</p>
        <h1 className="hero-banner__heading">
          {plain} <span>{last2}</span>
        </h1>
        <p className="hero-banner__subheading">
          Hero Wars Calendar, News, Hero Guides, Tier Lists &amp; more — updated daily by the community.
        </p>
        <div className="hero-banner__ctas">
          <Link to="/heroes" className="hwg-btn hwg-btn--primary">USE TOOLS</Link>
          <Link to="/news"   className="hwg-btn hwg-btn--outline">LATEST NEWS</Link>
          <Link to="/events" className="hwg-btn hwg-btn--ghost">ACTIVE EVENTS</Link>
        </div>
      </div>
    </section>
  );
}

/* ── 2. Hero Carousel ───────────────────────────────────────── */
function HeroesSection() {
  const carouselRef = useRef(null);
  const scroll = dir => carouselRef.current?.scrollBy({ left: dir * 320, behavior: 'smooth' });

  return (
    <section className="hwg-heroes-section hwg-section" id="heroes">
      <div className="hwg-container">
        <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',marginBottom:18}}>
          <div style={{display:'flex',alignItems:'center',gap:10,fontFamily:'var(--font-heading)',fontSize:'1.1rem',fontWeight:700,letterSpacing:'.08em',textTransform:'uppercase',color:'var(--color-heading)'}}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" width="20" height="20" style={{color:'var(--color-text-muted)'}}><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
            FIND A CHARACTER
          </div>
          <Link to="/heroes" style={{fontFamily:'var(--font-heading)',fontSize:'.9rem',fontWeight:700,letterSpacing:'.06em',textTransform:'uppercase',color:'var(--color-heading)'}}>
            FILTER BY ROLE ▾
          </Link>
        </div>

        <div style={{position:'relative'}}>
          <button className="carousel-arrow carousel-prev" onClick={() => scroll(-1)} aria-label="Previous">‹</button>

          <div className="heroes-carousel" ref={carouselRef}>
            {HEROES.slice(0, 20).map(hero => {
              const role = hero.role.toLowerCase();
              const meta = ROLE_META[role] || { color: '#f5a623', icon: '⚔' };
              return (
                <div key={hero.id} className="hwg-hero-card">
                  <div className="hero-role-wrap">
                    <div className="role-diamond-outer">
                      <div className="role-diamond-inner" style={{color: meta.color}}>
                        {meta.icon}
                      </div>
                    </div>
                  </div>
                  <Link to={`/heroes/${hero.id}`} style={{display:'contents'}}>
                    <div className="hero-card__inner">
                      <div className="hero-card__img">
                        <div className="hero-card__placeholder">⚔</div>
                      </div>
                      <span className={`hwg-tier-badge tier-${hero.tier.toLowerCase()}`}
                        style={{position:'absolute',bottom:30,right:4,zIndex:5}}>
                        {hero.tier}
                      </span>
                      <div className="hero-card__footer">
                        <div className="hero-card__name">{hero.name}</div>
                      </div>
                    </div>
                  </Link>
                </div>
              );
            })}
          </div>

          <button className="carousel-arrow carousel-next" onClick={() => scroll(1)} aria-label="Next">›</button>
        </div>

        <div style={{textAlign:'center',marginTop:28}}>
          <Link to="/heroes" className="hwg-btn hwg-btn--primary">VIEW ALL HEROES</Link>
        </div>
      </div>
    </section>
  );
}

/* ── 3. News + Sidebar ──────────────────────────────────────── */
function NewsSection() {
  const [activeTab, setActiveTab] = useState('all');
  const filtered = activeTab === 'all' ? POSTS : POSTS.filter(p => p.cat_slug === activeTab);

  return (
    <section className="hwg-section" id="news">
      <div className="hwg-container">
        <div className="hwg-content-sidebar">
          {/* Main */}
          <main role="main">
            <div style={{marginBottom:22}}>
              <h2 className="hwg-section-title" style={{display:'block'}}>Latest News</h2>
            </div>

            {/* Tabs */}
            <div className="hwg-news-tabs" role="tablist">
              {NEWS_TABS.map(tab => (
                <button
                  key={tab.key}
                  className={`news-tab-btn${activeTab === tab.key ? ' active' : ''}`}
                  onClick={() => setActiveTab(tab.key)}
                  role="tab"
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* News items - horizontal layout */}
            <div className="hwg-news-feed">
              {filtered.slice(0, 3).map(post => (
                <Link key={post.id} to={`/guides/${post.slug}`} className="hwg-news-item">
                  <div className="news-item__thumb">
                    {post.image
                      ? <img src={post.image} alt={post.title} loading="lazy" />
                      : <div className="news-item__thumb-placeholder">post thumbnail</div>
                    }
                    <span className="news-item__cat-badge">{post.category}</span>
                  </div>
                  <div className="news-item__body">
                    <time className="news-item__date">{post.date}</time>
                    <h3 className="news-item__title">{post.title}</h3>
                    <p className="news-item__excerpt">{post.excerpt}</p>
                    <span className="news-item__read-more">Read more →</span>
                  </div>
                </Link>
              ))}
            </div>

            <div style={{textAlign:'center',marginTop:24}}>
              <Link to="/news" className="hwg-btn hwg-btn--primary">ALL NEWS &amp; UPDATES</Link>
            </div>
          </main>

          {/* Sidebar */}
          <Sidebar />
        </div>
      </div>
    </section>
  );
}

/* ── 4. Active Events ───────────────────────────────────────── */
function EventsSection() {
  return (
    <section className="hwg-section" id="events">
      <div className="hwg-container">
        <div style={{textAlign:'center',marginBottom:28}}>
          <h2 className="hwg-section-title">Active Events</h2>
          <p className="hwg-section-subtitle">Hero Wars Calendar — Live event countdowns &amp; schedules</p>
        </div>

        <div className="hwg-events-list">
          {EVENTS.map(ev => (
            <Link key={ev.id} to={`/events/${ev.slug}`} className="hwg-event-card">
              <div className="event-card__image">
                {ev.image
                  ? <img src={ev.image} alt={ev.title} loading="lazy" />
                  : <div className="event-card__image-placeholder">🗓</div>
                }
              </div>
              <div className="event-card__body">
                {ev.type && <div className="event-card__type">{ev.type}</div>}
                <div className="event-card__title">{ev.title}</div>
                {ev.endDate && <Countdown endDate={ev.endDate} label="Ends in:" />}
              </div>
            </Link>
          ))}
        </div>

        <div style={{textAlign:'center',marginTop:24}}>
          <Link to="/events" className="hwg-btn hwg-btn--outline">ALL EVENTS</Link>
        </div>
      </div>
    </section>
  );
}

/* ── 5. Tier List Teaser ────────────────────────────────────── */
function TierSection() {
  const displayed = HEROES.slice(0, 8);

  return (
    <section className="hwg-section" id="tier" style={{background:'var(--color-bg-2)'}}>
      <div className="hwg-container">
        <div style={{textAlign:'center',marginBottom:28}}>
          <h2 className="hwg-section-title">Hero Tier List</h2>
          <p className="hwg-section-subtitle">Best heroes ranked for PvP, PvE and Grand Arena</p>
        </div>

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
            {displayed.map(hero => (
              <tr key={hero.id}>
                <td style={{textAlign:'center'}}>
                  <span className={`hwg-tier-badge tier-${hero.tier.toLowerCase()}`}>{hero.tier}</span>
                </td>
                <td>
                  <div className="tier-hero-info">
                    <div className="tier-hero-avatar">⚔</div>
                    <div>
                      <div className="tier-hero-name">{hero.name}</div>
                      <div className="tier-hero-role" style={{textTransform:'capitalize'}}>{hero.role}</div>
                    </div>
                  </div>
                </td>
                <td style={{textTransform:'capitalize',color:'var(--color-text-muted)',fontSize:'.82rem'}}>{hero.role}</td>
                <td><span className="tier-rating">{hero.pvp}/10</span></td>
                <td><span className="tier-rating">{hero.pve}/10</span></td>
                <td><span className="tier-rating">{hero.overall}/10</span></td>
                <td>
                  <Link to={`/heroes/${hero.id}`} className="hwg-btn hwg-btn--ghost" style={{padding:'5px 12px',fontSize:'.72rem'}}>
                    Guide →
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div style={{textAlign:'center',marginTop:24}}>
          <Link to="/tier-list" className="hwg-btn hwg-btn--primary">SEE FULL TIER LIST</Link>
        </div>
      </div>
    </section>
  );
}

/* ── 6. Newsletter ──────────────────────────────────────────── */
function Newsletter() {
  const [email, setEmail]   = useState('');
  const [done,  setDone]    = useState(false);

  const handleSubmit = e => {
    e.preventDefault();
    if (email) { setDone(true); setEmail(''); }
  };

  return (
    <section className="hwg-newsletter-bar">
      <div className="hwg-container hwg-newsletter-bar__inner">
        <div className="newsletter-bar__text">
          <h3>Stay in the Loop</h3>
          <p>Get the latest Hero Wars news, guides, and tier list updates delivered to your inbox.</p>
        </div>
        <form className="hwg-newsletter-form" onSubmit={handleSubmit} noValidate>
          <div className="newsletter-form__group">
            <input
              type="email"
              className="newsletter-input"
              placeholder="Enter your email address…"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
            />
            <button type="submit" className="newsletter-submit-btn">SUBSCRIBE</button>
          </div>
          <p className="newsletter-form__notice">
            {done ? '✓ You\'re subscribed!' : 'No spam. Unsubscribe anytime.'}
          </p>
        </form>
      </div>
    </section>
  );
}

/* ── Page ───────────────────────────────────────────────────── */
export default function HomePage() {
  return (
    <>
      <HeroBanner />
      <HeroesSection />
      <hr className="hwg-divider" />
      <NewsSection />
      <hr className="hwg-divider" />
      <EventsSection />
      <hr className="hwg-divider" />
      <TierSection />
      <Newsletter />
    </>
  );
}
