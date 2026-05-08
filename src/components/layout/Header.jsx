// src/components/layout/Header.jsx
import { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';

const NAV = [
  { label: 'News',     to: '/news' },
  { label: 'Heroes',   to: '/heroes', children: [
    { label: 'All Heroes', to: '/heroes' },
    { label: 'Titans',     to: '/titans' },
    { label: 'Pets',       to: '/pets' },
  ]},
  { label: 'Tier List', to: '/tier-list' },
  { label: 'Events',    to: '/events' },
  { label: 'Guides',    to: '/guides' },
  { label: 'Items',     to: '/items' },
];

const SearchIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="20" height="20">
    <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
  </svg>
);

export default function Header({ theme, onToggleTheme }) {
  const [scrolled,   setScrolled]   = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query,      setQuery]      = useState('');
  const inputRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  useEffect(() => {
    if (searchOpen) setTimeout(() => inputRef.current?.focus(), 50);
  }, [searchOpen]);

  const handleSearch = e => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/search?q=${encodeURIComponent(query.trim())}`);
      setSearchOpen(false);
      setQuery('');
    }
  };

  const closeAll = () => { setMobileOpen(false); };

  return (
    <header id="masthead" className={`hwg-header${scrolled ? ' scrolled' : ''}`} role="banner">
      <div className="hwg-container hwg-header__inner">

        {/* Logo */}
        <Link to="/" className="hwg-logo-text" rel="home" onClick={closeAll}>
          <span className="logo-main">Hero Wars</span>
          <span className="logo-sub">GUIDE</span>
        </Link>

        {/* Desktop Nav */}
        <nav id="site-navigation" className={`hwg-nav${mobileOpen ? ' open' : ''}`} role="navigation">
          <ul className="hwg-menu">
            {NAV.map(item => (
              <li key={item.label} className={item.children ? 'menu-item-has-children' : ''}>
                <NavLink
                  to={item.to}
                  className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
                  onClick={closeAll}
                >
                  {item.label}
                  {item.children && <span className="nav-arrow">▾</span>}
                </NavLink>
                {item.children && (
                  <ul className="hwg-dropdown">
                    {item.children.map(c => (
                      <li key={c.to}>
                        <NavLink to={c.to} className="nav-link" onClick={closeAll}>{c.label}</NavLink>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </nav>

        {/* Actions */}
        <div className="hwg-header__actions">
          <button
            className="hwg-icon-btn"
            aria-label="Search"
            onClick={() => setSearchOpen(s => !s)}
          >
            <SearchIcon />
          </button>
          <button
            className="hwg-icon-btn"
            aria-label="Toggle dark mode"
            title="Toggle dark/light mode"
            onClick={onToggleTheme}
          >
            {theme === 'dark' ? <span>🌙</span> : <span>☀️</span>}
          </button>
          <button
            className="hwg-mobile-toggle"
            aria-label="Open menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen(o => !o)}
          >
            <span /><span /><span />
          </button>
        </div>
      </div>

      {/* Search bar */}
      {searchOpen && (
        <div className="hwg-search-bar">
          <div className="hwg-container">
            <form role="search" onSubmit={handleSearch} className="hwg-search-form">
              <input
                ref={inputRef}
                type="search"
                className="hwg-search-input"
                placeholder="Search news, heroes, guides…"
                value={query}
                onChange={e => setQuery(e.target.value)}
                autoComplete="off"
              />
              <button type="submit" className="hwg-search-submit" aria-label="Search">
                <SearchIcon />
              </button>
              <button type="button" className="hwg-icon-btn" onClick={() => setSearchOpen(false)}>✕</button>
            </form>
          </div>
        </div>
      )}
    </header>
  );
}
