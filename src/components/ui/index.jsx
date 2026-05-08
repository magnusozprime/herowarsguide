// src/components/ui/index.jsx
import { Link } from 'react-router-dom';
import { ChevronRight, Star } from 'lucide-react';
import { TIER_COLORS } from '../../data/heroes';
import styles from './UI.module.css';

/* ── Button ──────────────────────────────────────────────── */
export function Button({ children, variant = 'primary', as: Tag = 'button', to, href, className = '', ...props }) {
  const cls = `${styles.btn} ${styles[`btn--${variant}`]} ${className}`;
  if (to)   return <Link to={to} className={cls} {...props}>{children}</Link>;
  if (href) return <a href={href} className={cls} target="_blank" rel="noopener noreferrer" {...props}>{children}</a>;
  return <Tag className={cls} {...props}>{children}</Tag>;
}

/* ── Section Heading ─────────────────────────────────────── */
export function SectionHeading({ title, subtitle, link, linkLabel = 'View All' }) {
  return (
    <div className={styles.sectionHeading}>
      <div>
        <h2 className={styles.sectionTitle} dangerouslySetInnerHTML={{ __html: title }} />
        {subtitle && <p className={styles.sectionSub}>{subtitle}</p>}
      </div>
      {link && (
        <Link to={link} className={styles.sectionLink}>
          {linkLabel} <ChevronRight size={14} />
        </Link>
      )}
    </div>
  );
}

/* ── Tier Badge ──────────────────────────────────────────── */
export function TierBadge({ tier, size = 'md' }) {
  const colors = TIER_COLORS[tier] || { bg: '#444', text: '#fff' };
  return (
    <span
      className={`${styles.tierBadge} ${styles[`tierBadge--${size}`]}`}
      style={{ background: colors.bg, color: colors.text }}
    >
      {tier}
    </span>
  );
}

/* ── Hero Card ───────────────────────────────────────────── */
export function HeroCard({ hero }) {
  return (
    <Link to={`/heroes/${hero.id}`} className={styles.heroCard}>
      <div className={styles.heroCardImg}>
        {hero.img
          ? <img src={hero.img} alt={hero.name} loading="lazy" decoding="async" />
          : <div className={styles.heroCardPlaceholder}><span>{hero.name.slice(0,3)}</span></div>
        }
        <TierBadge tier={hero.tier} size="sm" />
      </div>
      <div className={styles.heroCardFooter}>
        <span className={styles.heroCardName}>{hero.name}</span>
        <span className={styles.heroCardRole}>{hero.role}</span>
      </div>
    </Link>
  );
}

/* ── Post Card ───────────────────────────────────────────── */
export function PostCard({ post, showExcerpt = true }) {
  return (
    <article className={styles.postCard}>
      <Link to={`/guides/${post.slug}`} className={styles.postCardThumb} tabIndex={-1}>
        {post.img
          ? <img src={post.img} alt={post.title} loading="lazy" decoding="async" />
          : <div className={styles.postCardPlaceholderImg} aria-hidden="true" />
        }
      </Link>
      <div className={styles.postCardBody}>
        <Link to={`/guides/${post.slug}`} className={styles.postCardCat}>{post.category}</Link>
        <h3 className={styles.postCardTitle}>
          <Link to={`/guides/${post.slug}`}>{post.title}</Link>
        </h3>
        {showExcerpt && <p className={styles.postCardExcerpt}>{post.excerpt}</p>}
        <span className={styles.postCardDate}>{new Date(post.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
      </div>
    </article>
  );
}

/* ── Star Rating ─────────────────────────────────────────── */
export function StarRating({ score, max = 10 }) {
  const stars = Math.round((score / max) * 5);
  return (
    <span className={styles.starRating} title={`${score}/${max}`}>
      {[...Array(5)].map((_, i) => (
        <Star key={i} size={12} fill={i < stars ? 'currentColor' : 'none'} className={i < stars ? styles.starFilled : styles.starEmpty} />
      ))}
      <span className={styles.starScore}>{score}</span>
    </span>
  );
}

/* ── Empty State ─────────────────────────────────────────── */
export function EmptyState({ title = 'Nothing here yet', message = '' }) {
  return (
    <div className={styles.emptyState}>
      <p className={styles.emptyTitle}>{title}</p>
      {message && <p className={styles.emptyMsg}>{message}</p>}
    </div>
  );
}

/* ── Page Header ─────────────────────────────────────────── */
export function PageHeader({ title, subtitle, breadcrumbs }) {
  return (
    <div className={styles.pageHeader}>
      <div className="container">
        {breadcrumbs && (
          <nav className={styles.breadcrumb} aria-label="Breadcrumb">
            {breadcrumbs.map((b, i) => (
              <span key={i}>
                {i > 0 && <span className={styles.breadSep}>›</span>}
                {b.path ? <Link to={b.path}>{b.label}</Link> : <span>{b.label}</span>}
              </span>
            ))}
          </nav>
        )}
        <h1 className={styles.pageTitle}>{title}</h1>
        {subtitle && <p className={styles.pageSub}>{subtitle}</p>}
      </div>
    </div>
  );
}
