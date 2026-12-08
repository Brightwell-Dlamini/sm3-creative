/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ServicesPage from './pages/ServicesPage';
import ProjectsPage from './pages/ProjectsPage';
import WorkflowPage from './pages/WorkflowPage';
import ContactPage from './pages/ContactPage';
import PrivacyPage from './pages/PrivacyPage';
import AdminPage from './pages/AdminPage';
import { AnimatePresence } from 'motion/react';
import WhatsAppWidget from './components/WhatsAppWidget';
import SEO from './components/SEO';

// Scroll to top on route change
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function SiteLayout({ isDark, toggleTheme }: { isDark: boolean; toggleTheme: () => void }) {
  return (
    <>
      <Navbar isDark={isDark} toggleTheme={toggleTheme} />
      <main className="bg-white dark:bg-zinc-950 transition-colors duration-300 min-h-screen">
        <AnimatePresence mode="wait">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/workflow" element={<WorkflowPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/privacy" element={<PrivacyPage />} />
          </Routes>
        </AnimatePresence>
      </main>
      <Footer />
      <WhatsAppWidget />
    </>
  );
}

export default function App() {
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem('theme');
    if (saved) return saved === 'dark';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDark]);

  const toggleTheme = () => setIsDark(prev => !prev);

  return (
    <Router>
      <ScrollToTop />
      <SEO />
      <div className={`min-h-screen ${isDark ? 'dark' : ''} selection:bg-brand-blue selection:text-white transition-colors duration-300`}>
        <Routes>
          <Route path="/admin/*" element={<AdminPage />} />
          <Route path="*" element={<SiteLayout isDark={isDark} toggleTheme={toggleTheme} />} />
        </Routes>
      </div>
    </Router>
  );
}
