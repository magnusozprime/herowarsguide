// src/pages/HomePage.jsx
import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Play, ChevronDown, ChevronLeft, ChevronRight, Search } from 'lucide-react';
import { HEROES, TIERS, TIER_COLORS, getHeroesByTier } from '../data/heroes';
import { POSTS } from '../data/posts';
import { SITE } from '../data/config';
import { Button, SectionHeading, HeroCard, PostCard, TierBadge } from '../components/ui';
import styles from './HomePage.module.css';

/* ── Banner ─────────────────────────────────────────── */
function Banner() {
  return (
    <section className={styles.banner}>
      <div className={styles.bannerBg} />
      <div className={styles.bannerOverlay} />
      <div className={`container ${styles.bannerContent}`}>
        <p className={styles.eyebrow}>
          <span className={styles.eyebrowLine} />
          The Ultimate Community Resource
          <span className={styles.eyebrowLine} />
        </p>
        <h1 className={styles.bannerHeading}>
          Ultimate Hero Wars <span>Guide</span>
        </h1>
        <p className={styles.bannerSub}>
          Hero Wars Calendar, News, Hero Guides, Tier Lists & more — updated daily.
        </p>
        <div className={styles.bannerCtas}>
          <Button to="/heroes">Use Tools</Button>
          <Button to="/guides" variant="outline">Latest News</Button>
          <Button to="/events" variant="ghost">Active Events</Button>
        </div>
        <a href="#heroes" className={styles.scrollChevron} aria-label="Scroll down">
          <ChevronDown size={36} />
        </a>
      </div>
    </section>
  );
}

/* ── Hero Carousel ──────────────────────────────────── */
function HeroCarousel() {
  const carouselRef = useRef(null);
  const [query, setQuery]   = useState('');
  const [role,  setRole]    = useState('');

  const roles = [...new Set(HEROES.map(h => h.role))].sort();
  const filtered = HEROES.filter(h => {
    const matchName = !query || h.name.toLowerCase().includes(query.toLowerCase());
    const matchRole = !role  || h.role === role;
    return matchName && matchRole;
  });

  const scroll = (dir) => {
    carouselRef.current?.scrollBy({ left: dir * 340, behavior: 'smooth' });
  };

  return (
    <section className={`section ${styles.heroesSection}`} id="heroes">
      <div className="container">
        <SectionHeading
          title="Find a <span>Character</span>"
          subtitle="Browse all heroes in Hero Wars Web / Dominion Era"
          link="/heroes"
          linkLabel="View All Heroes"
        />
        <div className={styles.carouselControls}>
          <div className={styles.carouselSearch}>
            <Search size={14} className={styles.searchIcon} />
            <input
              type="search"
              placeholder="Search hero…"
              value={query}
              onChange={e => setQuery(e.target.value)}
            />
          </div>
          <select value={role} onChange={e => setRole(e.target.value)} className={styles.roleFilter}>
            <option value="">All Roles</option>
            {roles.map(r => <option key={r} value={r}>{r}</option>)}
          </select>
        </div>
        <div className={styles.carouselWrapper}>
          <button className={`${styles.carouselBtn} ${styles.prev}`} onClick={() => scroll(-1)} aria-label="Previous">
            <ChevronLeft size={18} />
          </button>
          <div className={styles.carousel} ref={carouselRef}>
            {filtered.map(hero => <HeroCard key={hero.id} hero={hero} />)}
            {filtered.length === 0 && (
              <p style={{ color: 'var(--color-text-muted)', padding: '24px 0' }}>No heroes match.</p>
            )}
          </div>
          <button className={`${styles.carouselBtn} ${styles.next}`} onClick={() => scroll(1)} aria-label="Next">
            <ChevronRight size={18} />
          </button>
        </div>
        <div style={{ textAlign: 'center', marginTop: 32 }}>
          <Button to="/heroes" variant="outline">View All Heroes</Button>
        </div>
      </div>
    </section>
  );
}

/* ── News Grid ──────────────────────────────────────── */
function NewsGrid() {
  return (
    <section className={`section section--alt`} id="news">
      <div className="container">
        <SectionHeading
          title="Latest <span>News</span>"
          subtitle="Guides, updates, and tier list changes"
          link="/guides"
          linkLabel="All Articles"
        />
        <div className={styles.newsGrid}>
          {POSTS.slice(0, 6).map(post => <PostCard key={post.id} post={post} />)}
        </div>
        <div style={{ textAlign: 'center', marginTop: 32 }}>
          <Button to="/guides" variant="outline">View All Articles</Button>
        </div>
      </div>
    </section>
  );
}

/* ── Events ─────────────────────────────────────────── */
function Events() {
  const eventPosts = POSTS.filter(p => p.category === 'Events');
  return (
    <section className={`section`} id="events">
      <div className="container">
        <SectionHeading
          title="Active <span>Events</span>"
          subtitle="Current and upcoming Hero Wars events"
          link="/events"
          linkLabel="All Events"
        />
        <div className={styles.eventsGrid}>
          {eventPosts.length > 0 ? eventPosts.map(post => (
            <Link to={`/guides/${post.slug}`} key={post.id} className={styles.eventCard}>
              <div className={styles.eventThumb} />
              <div className={styles.eventBody}>
                <p className={styles.eventLabel}>Event</p>
                <h3 className={styles.eventTitle}>{post.title}</h3>
                <p className={styles.eventExcerpt}>{post.excerpt}</p>
              </div>
            </Link>
          )) : (
            <p style={{ color: 'var(--color-text-muted)', gridColumn: '1/-1' }}>
              No active events right now. Check back soon!
            </p>
          )}
        </div>
      </div>
    </section>
  );
}

/* ── Tier List Preview ──────────────────────────────── */
function TierPreview() {
  return (
    <section className={`section section--alt`} id="tier-list">
      <div className="container">
        <SectionHeading
          title="Hero <span>Tier List</span>"
          subtitle="S-tier picks for the current meta"
          link="/tier-list"
          linkLabel="Full Tier List"
        />
        <div className={styles.tierPreview}>
          {TIERS.slice(0, 4).map(tier => {
            const heroes = getHeroesByTier(tier);
            const colors = TIER_COLORS[tier];
            return (
              <div key={tier} className={styles.tierRow}>
                <span
                  className={styles.tierLabel}
                  style={{ background: colors.bg, color: colors.text }}
                >
                  {tier}
                </span>
                <div className={styles.tierHeroes}>
                  {heroes.map(hero => (
                    <Link
                      key={hero.id}
                      to={`/heroes/${hero.id}`}
                      className={styles.tierThumb}
                      title={hero.name}
                    >
                      {hero.img
                        ? <img src={hero.img} alt={hero.name} loading="lazy" />
                        : <span>{hero.name.slice(0,3)}</span>
                      }
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
        <div style={{ textAlign: 'center', marginTop: 32 }}>
          <Button to="/tier-list">View Full Tier List</Button>
        </div>
      </div>
    </section>
  );
}

/* ── Newsletter ─────────────────────────────────────── */
function Newsletter() {
  const [email,   setEmail]   = useState('');
  const [status,  setStatus]  = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    // Placeholder — wire to Mailchimp / ConvertKit / etc. later
    setTimeout(() => {
      setStatus('success');
      setEmail('');
      setLoading(false);
    }, 800);
  };

  return (
    <section className={styles.newsletter}>
      <div className="container">
        <div className={styles.newsletterInner}>
          <div className={styles.newsletterText}>
            <h2 className={styles.newsletterTitle}>Stay <span>Updated</span></h2>
            <p className={styles.newsletterSub}>
              Get Hero Wars news, tier list updates, and event alerts straight to your inbox.
            </p>
          </div>
          <form className={styles.newsletterForm} onSubmit={handleSubmit}>
            <div className={styles.newsletterGroup}>
              <input
                type="email"
                placeholder="Your email address"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
                className={styles.newsletterInput}
                aria-label="Email address"
              />
              <Button type="submit" disabled={loading}>
                {loading ? '…' : 'Subscribe'}
              </Button>
            </div>
            {status === 'success' && (
              <p className={styles.successMsg}>You're in! Welcome to the guild.</p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}

/* ── HomePage ───────────────────────────────────────── */
export default function HomePage() {
  return (
    <>
      <Banner />
      <HeroCarousel />
      <NewsGrid />
      <Events />
      <TierPreview />
      <Newsletter />
    </>
  );
}
