import { useState } from 'react';
import { POSTS, CATEGORIES } from '../data/posts';
import { PageHeader, PostCard, EmptyState } from '../components/ui';
import styles from './GuidesPage.module.css';

export default function GuidesPage() {
  const [cat, setCat] = useState('');
  const filtered = cat ? POSTS.filter(p => p.category === cat) : POSTS;
  return (
    <>
      <PageHeader title="Guides & News" subtitle="Hero Wars guides, tier lists, event breakdowns and more." breadcrumbs={[{label:'Home',path:'/'},{label:'Guides'}]} />
      <div className="section container">
        <div className={styles.catBar}>
          <button className={`${styles.catBtn} ${!cat ? styles.active : ''}`} onClick={() => setCat('')}>All</button>
          {CATEGORIES.map(c => (
            <button key={c} className={`${styles.catBtn} ${cat===c ? styles.active : ''}`} onClick={() => setCat(c)}>{c}</button>
          ))}
        </div>
        {filtered.length > 0
          ? <div className={styles.grid}>{filtered.map(p => <PostCard key={p.id} post={p} />)}</div>
          : <EmptyState title="No posts in this category yet" />
        }
      </div>
    </>
  );
}
