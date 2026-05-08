// src/components/layout/Navbar.jsx
import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, Moon, Sun, Play, Menu, X, ChevronDown } from 'lucide-react';
import { NAV, SITE } from '../../data/config';
import { useTheme } from '../../hooks/useTheme';
import styles from './Navbar.module.css';

export default function Navbar() {
  const { isDark, toggle } = useTheme();
  const [scrolled,    setScrolled]    = useState(false);
  const [mobileOpen,  setMobileOpen]  = useState(false);
  const [searchOpen,  setSearchOpen]  = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeDropdown, setActiveDropdown] = useState(null);
  const location = useLocation();
  const searchRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setActiveDropdown(null);
  }, [location]);

  useEffect(() => {
    if (searchOpen) setTimeout(() => searchRef.current?.focus(), 50);
  }, [searchOpen]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  const isActive = (path) =>
    location.pathname === path || location.pathname.startsWith(path + '/');

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
      <div className={`container ${styles.inner}`}>

        {/* Logo */}
        <Link to="/" className={styles.logo}>
          <span className={styles.logoMain}>{SITE.name.split(' ').slice(0,2).join(' ')}</span>
          <span className={styles.logoSub}>Guide</span>
        </Link>

        {/* Desktop Nav */}
        <nav className={styles.nav} aria-label="Primary navigation">
          <ul className={styles.menu}>
            {NAV.map(item => (
              <li
                key={item.path}
                className={`${styles.menuItem} ${item.children ? styles.hasChildren : ''}`}
                onMouseEnter={() => item.children && setActiveDropdown(item.path)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <Link
                  to={item.path}
                  className={`${styles.navLink} ${isActive(item.path) ? styles.active : ''}`}
                >
                  {item.label}
                  {item.children && <ChevronDown size={12} className={styles.chevron} />}
                </Link>
                {item.children && activeDropdown === item.path && (
                  <ul className={styles.dropdown}>
                    {item.children.map(child => (
                      <li key={child.path}>
                        <Link to={child.path} className={styles.dropdownLink}>{child.label}</Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </nav>

        {/* Actions */}
        <div className={styles.actions}>
          <button
            className={styles.iconBtn}
            onClick={() => setSearchOpen(o => !o)}
            aria-label="Search"
            aria-expanded={searchOpen}
          >
            <Search size={18} />
          </button>
          <button
            className={styles.iconBtn}
            onClick={toggle}
            aria-label="Toggle theme"
          >
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <a
            href={SITE.playUrl}
            className={styles.playBtn}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Play size={11} fill="currentColor" />
            {SITE.playLabel}
          </a>
          <button
            className={`${styles.mobileToggle} ${mobileOpen ? styles.open : ''}`}
            onClick={() => setMobileOpen(o => !o)}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Search bar */}
      {searchOpen && (
        <div className={styles.searchBar}>
          <div className="container">
            <form
              className={styles.searchForm}
              onSubmit={e => {
                e.preventDefault();
                if (searchQuery.trim()) {
                  window.location.href = `/search?q=${encodeURIComponent(searchQuery)}`;
                }
              }}
            >
              <Search size={18} className={styles.searchIcon} />
              <input
                ref={searchRef}
                type="search"
                className={styles.searchInput}
                placeholder="Search heroes, guides, news…"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
              />
              <button
                type="button"
                className={styles.searchClose}
                onClick={() => { setSearchOpen(false); setSearchQuery(''); }}
                aria-label="Close search"
              >
                <X size={18} />
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Mobile Nav */}
      <div className={`${styles.mobileNav} ${mobileOpen ? styles.mobileOpen : ''}`}>
        <nav>
          <ul className={styles.mobileMenu}>
            {NAV.map(item => (
              <li key={item.path}>
                <Link to={item.path} className={styles.mobileLink}>{item.label}</Link>
                {item.children && (
                  <ul className={styles.mobileSub}>
                    {item.children.map(child => (
                      <li key={child.path}>
                        <Link to={child.path} className={styles.mobileSubLink}>{child.label}</Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
          <div className={styles.mobileActions}>
            <a href={SITE.playUrl} className={`${styles.playBtn} ${styles.playBtnFull}`} target="_blank" rel="noopener noreferrer">
              <Play size={12} fill="currentColor" /> {SITE.playLabel}
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
