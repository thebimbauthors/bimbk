# Frontend File Import Reference

After reorganization, here's how to import components:

## Common Components
```javascript
import Navbar from './components/common/Navbar/Navbar';
import Footer from './components/common/Footer/Footer';
import AdSpace from './components/common/AdSpace/AdSpace';
```

## Magazine Components
```javascript
import MagazineViewer from './components/magazine/MagazineViewer/MagazineViewer';
import MagazineCover from './components/magazine/MagazineCover/MagazineCover';
import AdvancedPdfViewer from './components/magazine/AdvancedPdfViewer/AdvancedPdfViewer';
```

## Pages
```javascript
import Hero from './pages/HomePage/Hero';
import ArticleList from './pages/ArticlesPage/ArticleList';
import ArticleDetail from './pages/ArticlesPage/ArticleDetail';
import CategoryPage from './pages/ArticlesPage/CategoryPage';
import About from './pages/AboutPage/About';
import Contact from './pages/ContactPage/Contact';
import Magazines from './pages/MagazinesPage/Magazines';
import Login from './pages/AuthPage/Login';
import Subscribe from './pages/AuthPage/Subscribe';
```

## Context & Utilities
```javascript
import { useLanguage } from './context/LanguageContext';
import translations from './utils/translations';
import './styles/index.css';
import './styles/App.css';
```

## Service Layer (Future)
```javascript
import { fetchArticles, fetchMagazines } from './services/api';
```

## Quick Migration Guide

### If you have old imports:
```javascript
// OLD
import Navbar from './Navbar';

// NEW
import Navbar from './components/common/Navbar/Navbar';
```

### If you're creating a new component:
1. Determine the category (common, magazine, article, or page)
2. Create a folder in the appropriate location
3. Add your component file and CSS in that folder
4. Import using the new path structure
