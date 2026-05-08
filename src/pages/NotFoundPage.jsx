import { Link } from 'react-router-dom';
export default function NotFoundPage() {
  return (
    <div className="hwg-section" style={{textAlign:'center',padding:'96px 0'}}>
      <div className="hwg-container">
        <div className="hwg-404">
          <div className="hwg-404__code">404</div>
          <h1 style={{marginBottom:16}}>Page Not Found</h1>
          <p style={{color:'var(--color-text-muted)',marginBottom:32}}>That page doesn't exist or may have moved.</p>
          <Link to="/" className="hwg-btn hwg-btn--primary">Back to Homepage</Link>
        </div>
      </div>
    </div>
  );
}
