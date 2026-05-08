import { POSTS } from '../data/posts';
import { PageHeader, PostCard, EmptyState } from '../components/ui';
import styles from './GuidesPage.module.css';

export default function EventsPage() {
  const events = POSTS.filter(p => p.category === 'Events');
  return (
    <>
      <PageHeader title="Active Events" subtitle="Current and upcoming Hero Wars events — strategies and rewards." breadcrumbs={[{label:'Home',path:'/'},{label:'Events'}]} />
      <div className="section container">
        {events.length > 0
          ? <div className={styles.grid}>{events.map(p => <PostCard key={p.id} post={p} />)}</div>
          : <EmptyState title="No active events right now" message="Check back soon for the next Hero Wars event guide." />
        }
      </div>
    </>
  );
}
