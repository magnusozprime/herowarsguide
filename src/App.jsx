// src/App.jsx
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { useTheme } from './hooks/useTheme.js';
import Topbar   from './components/layout/Topbar.jsx';
import Header   from './components/layout/Header.jsx';
import Footer   from './components/layout/Footer.jsx';
import HomePage     from './pages/HomePage.jsx';
import HeroesPage   from './pages/HeroesPage.jsx';
import TierListPage from './pages/TierListPage.jsx';
import NewsPage     from './pages/NewsPage.jsx';
import EventsPage   from './pages/EventsPage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

function BackToTop() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const fn = () => setVisible(window.scrollY > 400);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);
  if (!visible) return null;
  return (
    <button
      className="hwg-back-to-top"
      aria-label="Back to top"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" width="20" height="20">
        <path d="m18 15-6-6-6 6"/>
      </svg>
    </button>
  );
}

function Layout({ children, theme, toggleTheme }) {
  return (
    <>
      <Topbar />
      <Header theme={theme} onToggleTheme={toggleTheme} />
      <main role="main">{children}</main>
      <Footer />
      <BackToTop />
    </>
  );
}

export default function App() {
  const { theme, toggle } = useTheme();

  return (
    <BrowserRouter>
      <ScrollToTop />
      <Layout theme={theme} toggleTheme={toggle}>
        <Routes>
          <Route path="/"          element={<HomePage />} />
          <Route path="/heroes"    element={<HeroesPage />} />
          <Route path="/tier-list" element={<TierListPage />} />
          <Route path="/news"      element={<NewsPage />} />
          <Route path="/guides"    element={<NewsPage />} />
          <Route path="/events"    element={<EventsPage />} />
          <Route path="*"          element={<NotFoundPage />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
