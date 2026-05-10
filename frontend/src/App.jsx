/**
 * @fileoverview Main App component - Handles routing and main application layout
 * @module App
 */

import { Routes, Route } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';

// Common Components
import Navbar from './components/common/Navbar/Navbar';
import Footer from './components/common/Footer/Footer';

// Pages
import Hero from './pages/HomePage/Hero';
import ArticleList from './pages/ArticlesPage/ArticleList';
import ArticleDetail from './pages/ArticlesPage/ArticleDetail';
import CategoryPage from './pages/ArticlesPage/CategoryPage';
import About from './pages/AboutPage/About';
import Contact from './pages/ContactPage/Contact';
import Magazines from './pages/MagazinesPage/Magazines';
import Subscribe from './pages/AuthPage/Subscribe';
import Login from './pages/AuthPage/Login';

// Styles
import './styles/App.css';

/**
 * App - Root application component
 * 
 * Provides:
 * - Language context for i18n throughout the app
 * - Main routing configuration
 * - Common layout structure (Navbar, Hero, Footer)
 * 
 * @component
 * @returns {JSX.Element} The main application component
 * 
 * @example
 * <App />
 */
function App() {
  return (
    <LanguageProvider>
      <div className="app-container">
        {/* Main Navigation */}
        <Navbar />

        {/* Page Routes */}
        <Routes>
          <Route path="/" element={<><Hero /><ArticleList /></>} />
          <Route path="/article/:id" element={<ArticleDetail />} />
          <Route path="/category/:id" element={<CategoryPage />} />
          <Route path="/magazines" element={<Magazines />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/subscribe" element={<Subscribe />} />
          <Route path="/login" element={<Login />} />
        </Routes>

        {/* Footer */}
        <Footer />
      </div>
    </LanguageProvider>
  );
}

export default App;
