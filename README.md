# Bimb Magazine - Project Documentation

A full-stack web application for a Konkani language magazine, featuring article management, magazine archives with an interactive flipbook viewer, and multilingual support.

## 🏗️ Project Structure

### Frontend (`/frontend`)

```
src/
├── components/           # Reusable UI components
│   ├── common/          # Shared components used across the app
│   │   ├── Navbar/      # Navigation bar with language toggle
│   │   ├── Footer/      # Site footer
│   │   └── AdSpace/     # Advertisement placeholder component
│   │
│   ├── magazine/        # Magazine-specific components
│   │   ├── MagazineViewer/     # Flipbook PDF viewer with dual-page spread
│   │   ├── MagazineCover/      # Magazine cover display component
│   │   └── AdvancedPdfViewer/  # Alternative PDF viewer (fallback)
│   │
│   └── article/         # Article-specific components (future expansion)
│
├── pages/               # Full page components (correspond to routes)
│   ├── HomePage/        # Landing page with Hero banner
│   ├── ArticlesPage/    # Article listing, detail, and category views
│   ├── MagazinesPage/   # Magazine archive with filters
│   ├── AboutPage/       # About the magazine
│   ├── ContactPage/     # Contact form
│   └── AuthPage/        # Login and subscription modals
│
├── context/             # React Context providers
│   └── LanguageContext.jsx  # i18n language management (English/Konkani)
│
├── services/            # API service layer
│   └── api.js           # Axios configuration and API calls
│
├── utils/               # Utility functions and constants
│   ├── translations.js  # Translation strings for EN/Konkani
│   ├── constants.js     # App-wide constants (API URLs, etc.)
│   └── helpers.js       # Helper functions
│
├── hooks/               # Custom React hooks (future)
├── styles/              # Global styles
│   ├── index.css        # Global CSS reset and base styles
│   └── App.css          # App-level styles
│
├── assets/              # Static assets (images, icons)
├── App.jsx              # Main app component with routing
└── main.jsx             # Application entry point
```

### Backend (`/backend`)

```
backend/
├── api/                 # Main Django app
│   ├── migrations/      # Database migrations
│   ├── models.py        # Data models (Article, Magazine, Category, etc.)
│   ├── serializers.py   # DRF serializers for API
│   ├── views.py         # API views and endpoints
│   ├── urls.py          # API route definitions
│   └── admin.py         # Django admin configuration
│
├── backend/             # Project configuration
│   ├── settings.py      # Django settings (CORS, DB, etc.)
│   ├── urls.py          # Root URL configuration
│   └── wsgi.py          # WSGI server config
│
├── scripts/             # Utility scripts
│   ├── seed_data.py     # Populate database with sample data
│   ├── populate_articles.py  # Import articles
│   └── create_superuser.py   # Create admin user
│
├── media/               # User-uploaded files (PDFs, images)
└── manage.py            # Django management script
```

## 📋 Key Components Guide

### Navigation & Layout

- **`Navbar`** (`components/common/Navbar/`)
  - Language toggle (English ⇄ Konkani)
  - Subscribe button
  - Responsive hamburger menu
  
- **`Footer`** (`components/common/Footer/`)
  - Site links and copyright
  
- **`Hero`** (`pages/HomePage/`)
  - Banner displayed on all pages

### Magazine Features

- **`MagazineViewer`** (`components/magazine/MagazineViewer/`)
  - **Flipbook Mode**: 3D page-turning effect with dual-page spread
  - **Scroll Mode**: Native browser PDF viewer (iframe)
  - Navigation arrows for page flipping
  - PDF.js integration with blob loading for CORS compatibility
  - Worker configuration for PDF rendering

- **`Magazines`** (`pages/MagazinesPage/`)
  - Magazine archive with year/month filters
  - Card-based grid layout
  - Download options (PDF/EPUB)
  - Click to open in viewer

### Articles

- **`ArticleList`** (`pages/ArticlesPage/`)
  - Category-based article filtering
  - Editorial section
  - Responsive grid layout

- **`ArticleDetail`** (`pages/ArticlesPage/`)
  - Full article view with rich text content
  - Author info and tags

### Utilities

- **`LanguageContext`** (`context/`)
  - Provides `t()` function for translations
  - `toggleLanguage()` to switch between EN/Konkani
  - Used throughout the app via `useLanguage()` hook

- **`translations.js`** (`utils/`)
  - Translation key-value pairs for both languages

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- Python 3.10+
- pip and venv

### Frontend Setup
```bash
cd frontend
npm install
npm run dev
```
Access at: `http://localhost:5173`

### Backend Setup
```bash
cd backend
python3 -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```
Access admin at: `http://127.0.0.1:8000/admin`

### Initial Data
```bash
# Create admin user
python scripts/create_superuser.py

# Seed sample data
python scripts/seed_data.py
```

## 🔧 Configuration

### API Endpoint
Frontend communicates with backend at: `http://127.0.0.1:8000`

To change this, update:
- `frontend/src/utils/constants.js` (future)
- Current hardcoded URLs in component files

### CORS Settings
Configured in `/backend/backend/settings.py`:
```python
CORS_ALLOW_ALL_ORIGINS = True  # For development only!
```

## 📝 Code Documentation

All components include comprehensive JSDoc comments:
- `@fileoverview` - File purpose
- `@component` - React component description
- `@param` - Function parameters
- `@returns` - Return values
- `@example` - Usage examples

Example:
```javascript
/**
 * MagazineViewer - Interactive PDF viewer with flipbook animation
 * 
 * @component
 * @param {Object} props - Component props
 * @param {Object} props.magazine - Magazine object with pdf_file URL
 * @param {Function} props.onClose - Callback when viewer is closed
 * 
 * @example
 * <MagazineViewer magazine={selectedMagazine} onClose={handleClose} />
 */
```

## 🎨 Styling

- Component-specific CSS files colocated with components
- Global styles in `src/styles/`
- CSS custom properties for theming
- Responsive design with media queries

## 🌐 Internationalization (i18n)

Supported languages:
- English (`en`)
- Konkani (`kok`)

Adding new translations:
1. Add key-value pairs to `utils/translations.js`
2. Use `t('translation_key')` in components
3. Access via `useLanguage()` hook

## 📦 Key Dependencies

### Frontend
- **React 19** - UI framework
- **React Router** - Client-side routing
- **axios** - HTTP client
- **react-pdf** - PDF rendering
- **react-pageflip** - Flipbook animation

### Backend
- **Django 5.2** - Web framework
- **Django REST Framework** - API
- **django-cors-headers** - CORS support
- **CKEditor** - Rich text editing

## 🐛 Troubleshooting

### PDF Viewer Issues
- If PDFs don't load, check browser console for worker errors
- Ensure `pdfjs-dist` version matches worker version
- Clear cache: `rm -rf node_modules/.vite && npm run dev`

### CORS Errors
- Verify backend `CORS_ALLOW_ALL_ORIGINS = True`
- Check frontend is accessing correct backend URL
- Restart backend server after settings changes

## 📄 License

[Add your license here]

## 👥 Contributors

[Add contributors here]
