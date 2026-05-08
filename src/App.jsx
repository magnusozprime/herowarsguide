// src/App.jsx
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar   from './components/layout/Navbar';
import Footer   from './components/layout/Footer';
import HomePage     from './pages/HomePage';
import HeroesPage   from './pages/HeroesPage';
import GuidesPage   from './pages/GuidesPage';
import TierListPage from './pages/TierListPage';
import EventsPage   from './pages/EventsPage';
import NotFoundPage from './pages/NotFoundPage';
import './styles/globals.css';

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <main>
        <Routes>
          <Route path="/"          element={<HomePage />} />
          <Route path="/heroes"    element={<HeroesPage />} />
          <Route path="/guides"    element={<GuidesPage />} />
          <Route path="/news"      element={<GuidesPage />} />
          <Route path="/tier-list" element={<TierListPage />} />
          <Route path="/events"    element={<EventsPage />} />
          <Route path="/items"     element={<NotFoundPage />} />
          <Route path="/titans"    element={<NotFoundPage />} />
          <Route path="/pets"      element={<NotFoundPage />} />
          <Route path="*"          element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  );
}
