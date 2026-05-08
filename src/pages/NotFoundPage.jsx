import { Link } from 'react-router-dom';
import { Button } from '../components/ui';
import styles from './NotFoundPage.module.css';

export default function NotFoundPage() {
  return (
    <div className={`container ${styles.wrap}`}>
      <p className={styles.code}>404</p>
      <h1 className={styles.title}>Page Not Found</h1>
      <p className={styles.msg}>That page doesn't exist. It may have moved, or the URL might be wrong.</p>
      <Button to="/">Back to Homepage</Button>
    </div>
  );
}
