// src/components/layout/Footer.jsx
import { Link } from 'react-router-dom';

const DISCORD_URL = 'https://discord.gg/wtWb9U4';

const DiscordIcon = () => <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18"><path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057.101 18.08.114 18.1.132 18.11a19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03z"/></svg>;
const YoutubeIcon = () => <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>;

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer id="colophon" className="hwg-footer" role="contentinfo">
      <div className="hwg-footer__main">
        <div className="hwg-container hwg-footer__grid">

          {/* Brand */}
          <div className="footer-col footer-col--brand">
            <Link to="/" className="hwg-logo-text footer-logo-text" rel="home">
              <span className="logo-main">Hero Wars</span>
              <span className="logo-sub">GUIDE</span>
            </Link>
            <p className="footer-tagline">
              Your #1 source for Hero Wars guides, tier lists, news, and community resources.
            </p>
            <div className="footer-socials">
              <a href={DISCORD_URL} className="footer-social-link" target="_blank" rel="noopener noreferrer" aria-label="Discord"><DiscordIcon /></a>
              <a href="#" className="footer-social-link" target="_blank" rel="noopener noreferrer" aria-label="YouTube"><YoutubeIcon /></a>
            </div>
            <a href="https://herowars.com/" className="footer-play-btn" target="_blank" rel="noopener noreferrer">
              ▶ PLAY HERO WARS FREE
            </a>
          </div>

          {/* Navigate */}
          <div className="footer-col">
            <h4 className="footer-col__title">Navigate</h4>
            <ul className="footer-menu">
              {[['News','/news'],['Heroes','/heroes'],['Titans','/titans'],['Pets','/pets'],['Events','/events']].map(([l,t]) => (
                <li key={t}><Link to={t}>{l}</Link></li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div className="footer-col">
            <h4 className="footer-col__title">Resources</h4>
            <ul className="footer-menu">
              {[['Tier List','/tier-list'],['Guides','/guides'],['Item Database','/items'],['Beginners Guide','/guides/beginners']].map(([l,t]) => (
                <li key={t}><Link to={t}>{l}</Link></li>
              ))}
            </ul>
          </div>

          {/* About */}
          <div className="footer-col">
            <h4 className="footer-col__title">About</h4>
            <ul className="footer-menu">
              {[['About Us','/about'],['Contact','/contact'],['Privacy Policy','/privacy'],['Disclaimer','/disclaimer']].map(([l,t]) => (
                <li key={t}><Link to={t}>{l}</Link></li>
              ))}
            </ul>
          </div>

        </div>
      </div>

      <div className="hwg-footer__bottom">
        <div className="hwg-container hwg-footer__bottom-inner">
          <p className="footer-copyright">
            &copy; {year} Hero Wars Guide. All Rights Reserved. Not affiliated with Nexters Global.
          </p>
          <p className="footer-disclaimer">
            Hero Wars is a trademark of Nexters Global Ltd. All game content and materials are property of their respective owners.
          </p>
        </div>
      </div>
    </footer>
  );
}
