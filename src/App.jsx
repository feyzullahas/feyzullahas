import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, useSearchParams } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import Home from './pages/Home';
import AboutPage from './pages/AboutPage';
import ExperiencePage from './pages/ExperiencePage';
import ProjectsPage from './pages/ProjectsPage';
import SkillsPage from './pages/SkillsPage';
import CVPage from './pages/CVPage';
import ContactPage from './pages/ContactPage';
import { LanguageProvider } from './context/LanguageContext';
import './App.css';

const AppContent = () => {
  const location = useLocation();
  const isHome = location.pathname === '/';
  const [params, setParams] = useSearchParams();
  const [preference, setPreference] = useState(() => {
    try {
      return localStorage.getItem('theme') === 'dark';
    } catch {
      return false;
    }
  });
  const dark = params.has('tema') ? params.get('tema') === 'koyu' : preference;

  const toggleTheme = () => {
    setPreference(!dark);
    try {
      localStorage.setItem('theme', dark ? 'light' : 'dark');
    } catch {
      // Depolama kapalıysa tercih bu oturumda geçerli kalır.
    }
    if (params.has('tema')) {
      const next = new URLSearchParams(params);
      next.delete('tema');
      setParams(next, { replace: true });
    }
  };

  return (
    <div className="app" data-theme={dark ? 'dark' : 'light'}>
      <Header dark={dark} onToggleTheme={toggleTheme} />
      <main className={`main-content ${isHome ? '' : 'main-content-page'}`}>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/hakkimda" element={<AboutPage />} />
          <Route path="/deneyim" element={<ExperiencePage />} />
          <Route path="/projeler" element={<ProjectsPage />} />
          <Route path="/beceriler" element={<SkillsPage />} />
          <Route path="/cv" element={<CVPage />} />
          <Route path="/iletisim" element={<ContactPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
};

function App() {
  return (
    <LanguageProvider>
      <Router>
        <AppContent />
      </Router>
    </LanguageProvider>
  );
}

export default App;
