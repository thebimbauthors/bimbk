#!/bin/bash
# Script to reorganize frontend files into proper folder structure

cd "$(dirname "$0")"

# Move common components
mv src/Footer.jsx src/components/common/Footer/ 2>/dev/null
mv src/Footer.css src/components/common/Footer/ 2>/dev/null
mv src/AdSpace.jsx src/components/common/AdSpace/ 2>/dev/null
mv src/AdSpace.css src/components/common/AdSpace/ 2>/dev/null

# Move magazine components
mv src/MagazineViewer.jsx src/components/magazine/MagazineViewer/ 2>/dev/null
mv src/MagazineViewer.css src/components/magazine/MagazineViewer/ 2>/dev/null
mv src/MagazineCover.jsx src/components/magazine/MagazineCover/ 2>/dev/null
mv src/AdvancedPdfViewer.jsx src/components/magazine/AdvancedPdfViewer/ 2>/dev/null
mv src/AdvancedPdfViewer.css src/components/magazine/AdvancedPdfViewer/ 2>/dev/null

# Move page components
# Home
mv src/Hero.jsx src/pages/HomePage/ 2>/dev/null
mv src/Hero.css src/pages/HomePage/ 2>/dev/null

# Articles
mv src/ArticleList.jsx src/pages/ArticlesPage/ 2>/dev/null
mv src/ArticleList.css src/pages/ArticlesPage/ 2>/dev/null
mv src/ArticleDetail.jsx src/pages/ArticlesPage/ 2>/dev/null
mv src/ArticleDetail.css src/pages/ArticlesPage/ 2>/dev/null
mv src/CategoryPage.jsx src/pages/ArticlesPage/ 2>/dev/null

# Magazines
mv src/Magazines.jsx src/pages/MagazinesPage/ 2>/dev/null
mv src/Magazines.css src/pages/MagazinesPage/ 2>/dev/null

# About
mv src/About.jsx src/pages/AboutPage/ 2>/dev/null
mv src/About.css src/pages/AboutPage/ 2>/dev/null

# Contact
mv src/Contact.jsx src/pages/ContactPage/ 2>/dev/null
mv src/Contact.css src/pages/ContactPage/ 2>/dev/null

# Auth
mv src/Login.jsx src/pages/AuthPage/ 2>/dev/null
mv src/Login.css src/pages/AuthPage/ 2>/dev/null
mv src/Subscribe.jsx src/pages/AuthPage/ 2>/dev/null
mv src/Subscribe.css src/pages/AuthPage/ 2>/dev/null

# Move utilities
mv src/translations.js src/utils/ 2>/dev/null

# Move global styles
mv src/index.css src/styles/ 2>/dev/null
mv src/App.css src/styles/ 2>/dev/null

echo "File reorganization complete!"
