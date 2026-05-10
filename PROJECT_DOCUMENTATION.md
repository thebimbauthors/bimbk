# बिम्ब Magazine - Complete Development Documentation

**Version:** 1.0  
**Date:** November 24, 2025  
**Stack:** Django REST Framework + React (Vite)

---

## Table of Contents

1. [Project Overview](#project-overview)
2. [Architecture](#architecture)
3. [Features Implemented](#features-implemented)
4. [Installation & Setup](#installation--setup)
5. [Backend Documentation](#backend-documentation)
6. [Frontend Documentation](#frontend-documentation)
7. [Authentication System](#authentication-system)
8. [Analytics System](#analytics-system)
9. [Admin Panel](#admin-panel)
10. [API Reference](#api-reference)
11. [Deployment Guide](#deployment-guide)

---

## Project Overview

**बिम्ब Magazine** is a modern digital magazine platform built for Marathi literature, culture, and contemporary voices. The application features a content management system, OTP-based authentication, analytics tracking, and a beautiful magazine-style user interface.

### Technology Stack

**Backend:**
- Django 5.2.8
- Django REST Framework
- Django CKEditor (Rich Text Editor)
- Django Jazzmin (Admin UI)
- Django Filters
- SQLite Database

**Frontend:**
- React 18
- Vite (Build Tool)
- React Router DOM
- Axios (HTTP Client)
- CSS3 (Custom Styling)

---

## Architecture

### System Architecture

```
┌─────────────────────────────────────────────────┐
│                  Client Browser                  │
│              (React Frontend - Vite)             │
└───────────────────┬─────────────────────────────┘
                    │ HTTP/AJAX
                    ↓
┌─────────────────────────────────────────────────┐
│            Django REST Framework API             │
│  ┌──────────────────────────────────────────┐  │
│  │  Authentication (OTP Email Login)        │  │
│  │  Articles, Categories, Tags              │  │
│  │  Analytics Tracking                      │  │
│  └──────────────────────────────────────────┘  │
└───────────────────┬─────────────────────────────┘
                    │
                    ↓
┌─────────────────────────────────────────────────┐
│              SQLite Database                     │
│  - Users, Articles, Categories                  │
│  - OTP Codes, Site Visits, Article Views       │
└─────────────────────────────────────────────────┘
```

### Directory Structure

```
bimbk/
├── backend/
│   ├── api/
│   │   ├── models.py           # Database models
│   │   ├── views.py            # API views
│   │   ├── auth_views.py       # Authentication endpoints
│   │   ├── serializers.py      # DRF serializers
│   │   ├── admin.py            # Admin configuration
│   │   ├── urls.py             # API routes
│   │   └── static/
│   │       └── api/js/
│   │           └── transliteration.js  # Marathi input
│   ├── backend/
│   │   ├── settings.py         # Django settings
│   │   └── urls.py             # Main URL config
│   ├── manage.py
│   └── seed_data.py            # Sample data script
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx/css
│   │   │   ├── Hero.jsx/css
│   │   │   ├── Footer.jsx/css
│   │   │   ├── AdSpace.jsx/css
│   │   │   ├── ArticleList.jsx/css
│   │   │   ├── ArticleDetail.jsx/css
│   │   │   ├── CategoryPage.jsx
│   │   │   ├── About.jsx/css
│   │   │   ├── Contact.jsx/css
│   │   │   └── Login.jsx/css
│   │   ├── App.jsx/css
│   │   ├── main.jsx
│   │   └── index.css
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

---

## Features Implemented

### Content Management

✅ **Rich Text Editor (CKEditor)**
- WYSIWYG content editing
- Image uploads
- HTML formatting
- Marathi typing support with Ctrl+M shortcut

✅ **Category System**
- Multiple categories (Literature, Culture, History, Art, Poetry, Editorial)
- Category-based article organization
- Dedicated category pages
- Dynamic category navigation

✅ **Editorial Section**
- Prominent full-width featured editorial on homepage
- Single latest editorial display
- Special styling and prominence

✅ **Author Profiles**
- Bio, profile picture, contact email
- Author attribution on articles
- Linked to Django User model

✅ **Article Features**
- Featured images with URL fallback
- Publication status (Draft/Published)
- Tags for cross-categorization
- Rich content with embedded media

### User Interface

✅ **Modern Magazine Design**
- White background theme
- Image-dominated article cards with text overlay
- Responsive grid layout
- Full-width hero banner with literature imagery

✅ **Navigation**
- Sticky navbar with logo and auth buttons
- Mobile-responsive hamburger menu
- Footer with category and page links

✅ **Pages**
- Homepage with editorial and category sections
- Article detail pages
- Category-specific pages
- About page
- Contact page with form
- Login page

✅ **Advertisement Spaces**
- Sidebar ads (sticky, 300x250px)
- Banner ads (full-width, 728x90px)
- Inline ads between content sections
- Responsive ad hiding on mobile

### Authentication System

✅ **OTP-Based Email Login**
- Email-only registration (no passwords)
- 6-digit OTP codes
- 10-minute expiration
- Gmail SMTP integration
- Session-based authentication (24-hour sessions)

✅ **User Management**
- Automatic user creation on first login
- Session persistence
- Login/Logout functionality
- User email display in navbar

### Analytics & Tracking

✅ **Database Models**
- Site Visit tracking (IP, user agent, path, timestamp)
- Article View tracking (article, user, duration, IP)
- OTP Code logging

✅ **Admin Dashboard Integration**
- View all visits and analytics
- Filter by date, user, article
- Search capabilities
- Date hierarchy navigation

### Admin Panel

✅ **Django Jazzmin Theme**
- Modern, responsive admin interface
- Custom branding colors
- Improved usability

✅ **Marathi Typing**
- Google Input Tools integration
- Toggle with Ctrl+M
- Works in text fields and CKEditor
- Visual active state indicator

✅ **Content Management**
- Article CRUD operations
- Category and tag management
- Author profile management
- Featured image uploads
- Direct delete button for categories

✅ **Monitoring**
- OTP code verification status
- Site visit statistics
- Article view counts
- User analytics

---

## Installation & Setup

### Prerequisites

- Python 3.8+
- Node.js 16+
- npm or yarn
- Git

### Backend Setup

```bash
# Navigate to backend directory
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# On macOS/Linux:
source venv/bin/activate
# On Windows:
venv\Scripts\activate

# Install dependencies
pip install django djangorestframework django-cors-headers
pip install django-ckeditor pillow django-jazzmin django-filter

# Run migrations
python manage.py makemigrations
python manage.py migrate

# Create superuser
python manage.py createsuperuser

# Seed sample data
python seed_data.py

# Run development server
python manage.py runserver
```

### Frontend Setup

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Run development server
npm run dev
```

### Email Configuration

Edit `backend/backend/settings.py`:

```python
# Gmail SMTP Settings
EMAIL_HOST_USER = 'your-email@gmail.com'
EMAIL_HOST_PASSWORD = 'your-app-password'  # Get from Google
DEFAULT_FROM_EMAIL = 'बिम्ब Magazine <your-email@gmail.com>'
```

**To get Gmail App Password:**
1. Google Account → Security
2. Enable 2-Step Verification
3. App Passwords → Generate → Mail
4. Use generated password in settings

---

## Backend Documentation

### Database Models

#### Article Model
```python
class Article(models.Model):
    title = CharField(max_length=200)
    content = RichTextField()
    author = ForeignKey(User)
    category = ForeignKey(Category)
    tags = ManyToManyField(Tag)
    published_date = DateTimeField()
    featured_image = ImageField()
    image_url = URLField()  # Deprecated fallback
    status = CharField(choices=['draft', 'published'])
```

#### Category Model
```python
class Category(models.Model):
    name = CharField(max_length=100)
    slug = SlugField(unique=True)
```

#### Tag Model
```python
class Tag(models.Model):
    name = CharField(max_length=100)
    slug = SlugField(unique=True)
```

#### AuthorProfile Model
```python
class AuthorProfile(models.Model):
    user = OneToOneField(User)
    bio = TextField()
    contact_email = EmailField()
    profile_picture = ImageField()
```

#### OTPCode Model
```python
class OTPCode(models.Model):
    email = EmailField()
    code = CharField(max_length=6)  # Auto-generated
    created_at = DateTimeField()
    is_verified = BooleanField()
    expires_at = DateTimeField()  # +10 minutes
```

#### SiteVisit Model
```python
class SiteVisit(models.Model):
    timestamp = DateTimeField()
    ip_address = GenericIPAddressField()
    user_agent = TextField()
    user = ForeignKey(User, null=True)
    path = CharField(max_length=500)
```

#### ArticleView Model
```python
class ArticleView(models.Model):
    article = ForeignKey(Article)
    timestamp = DateTimeField()
    ip_address = GenericIPAddressField()
    user = ForeignKey(User, null=True)
    duration = IntegerField()  # seconds
```

### API Endpoints

#### Articles
- `GET /api/articles/` - List all published articles
- `GET /api/articles/:id/` - Get article detail
- Query params: `?category=<id>` - Filter by category

#### Categories
- `GET /api/categories/` - List all categories
- `GET /api/categories/:id/` - Get category detail

#### Authentication
- `POST /api/auth/send-otp/` - Send OTP to email
- `POST /api/auth/verify-otp/` - Verify OTP and login
- `POST /api/auth/logout/` - Logout user
- `GET /api/auth/check/` - Check auth status

---

## Frontend Documentation

### Component Hierarchy

```
App
├── Navbar (with auth state)
├── Hero (literature banner)
├── Routes
│   ├── ArticleList (homepage)
│   ├── ArticleDetail
│   ├── CategoryPage
│   ├── About
│   ├── Contact
│   └── Login
└── Footer
```

### Key Components

#### Navbar Component
- Displays logo (बिम्ब)
- Login/Logout buttons
- User email when authenticated
- Mobile responsive menu
- Navigation links

#### ArticleList Component
- Fetches categories and articles
- Editorial section (1 article, full-width)
- Category sections (3 articles each)
- Ad space integration
- Sidebar for ads
- Background image cards

#### Login Component
- Two-step process:
  1. Email input
  2. OTP verification
- Error and success messaging
- Auto-redirect after login
- Session persistence

#### AdSpace Component
- Reusable ad placeholder
- Types: sidebar, banner, inline
- Responsive hiding on mobile

### Routing

```javascript
/ - Homepage (ArticleList)
/article/:id - Article detail
/category/:id - Category page
/about - About page
/contact - Contact form
/login - Login page
```

### State Management

**Authentication State:**
- Stored in localStorage
- Keys: `user_email`, `user_id`
- Checked on component mount
- Cleared on logout

---

## Authentication System

### Login Flow

1. **User enters email** on `/login`
2. **Frontend** sends `POST /api/auth/send-otp/`
3. **Backend** generates 6-digit OTP
4. **Email sent** via Gmail SMTP
5. **User enters OTP** from email
6. **Frontend** sends `POST /api/auth/verify-otp/`
7. **Backend** validates OTP (not expired, not used)
8. **Session created** (24-hour duration)
9. **User redirected** to homepage
10. **Email displayed** in navbar

### Security Features

- OTP expires after 10 minutes
- One-time use codes
- Session-based auth (HTTP-only)
- CORS configuration
- Email verification required

---

## Analytics System

### Tracking Capabilities

**Site Visits:**
- IP address
- User agent
- Page path
- Timestamp
- Associated user (if logged in)

**Article Views:**
- Which article
- Reading duration
- IP address
- Timestamp
- Associated user (if logged in)

### Admin Dashboard

Access analytics at `/admin`:
- Site visits table with filters
- Article views by article
- Date hierarchy navigation
- Search by IP, user, article
- Export capabilities

---

## Admin Panel

**Access:** http://127.0.0.1:8000/admin

### Features

**Content Management:**
- Create/edit articles with rich text
- Upload featured images
- Manage categories and tags
- Author profile management

**Marathi Typing:**
- Press `Ctrl+M` to toggle
- Works in all text fields
- CKEditor integration
- Visual feedback

**Analytics:**
- View OTP codes and status
- Monitor site visits
- Track article views
- Filter and search data

**Customization:**
- Custom delete buttons
- Date filters
- Search functionality
- Jazzmin theme

---

## API Reference

### Authentication Endpoints

#### Send OTP
```
POST /api/auth/send-otp/
Content-Type: application/json

{
  "email": "user@example.com"
}

Response 200:
{
  "message": "OTP sent successfully",
  "email": "user@example.com"
}
```

#### Verify OTP
```
POST /api/auth/verify-otp/
Content-Type: application/json

{
  "email": "user@example.com",
  "code": "123456"
}

Response 200:
{
  "message": "Login successful",
  "email": "user@example.com",
  "user_id": 1
}
```

#### Logout
```
POST /api/auth/logout/

Response 200:
{
  "message": "Logged out successfully"
}
```

#### Check Auth
```
GET /api/auth/check/

Response 200 (authenticated):
{
  "authenticated": true,
  "email": "user@example.com",
  "user_id": 1
}

Response 200 (not authenticated):
{
  "authenticated": false
}
```

### Article Endpoints

#### List Articles
```
GET /api/articles/
GET /api/articles/?category=1

Response 200:
[
  {
    "id": 1,
    "title": "Article Title",
    "content": "<p>HTML content</p>",
    "author": {
      "id": 1,
      "username": "admin",
      "profile": {
        "bio": "Author bio",
        "profile_picture": "/media/authors/pic.jpg"
      }
    },
    "category": {
      "id": 1,
      "name": "Literature",
      "slug": "literature"
    },
    "tags": [...],
    "published_date": "2025-11-24T12:00:00Z",
    "featured_image": "/media/articles/image.jpg",
    "image_url": "https://...",
    "status": "published"
  }
]
```

### Category Endpoints

#### List Categories
```
GET /api/categories/

Response 200:
[
  {
    "id": 1,
    "name": "Literature",
    "slug": "literature"
  }
]
```

---

## Deployment Guide

### Backend Deployment

1. **Set DEBUG=False** in `settings.py`
2. **Configure ALLOWED_HOSTS**
3. **Set secure SECRET_KEY**
4. **Use PostgreSQL** instead of SQLite
5. **Configure static files** with WhiteNoise or S3
6. **Set up email service** (SendGrid/Mailgun for production)
7. **Run collectstatic**:
   ```bash
   python manage.py collectstatic
   ```

### Frontend Deployment

1. **Build production bundle**:
   ```bash
   npm run build
   ```
2. **Deploy to**:
   - Vercel (recommended)
   - Netlify
   - GitHub Pages
   - Custom server

3. **Update API URLs** to production backend

### Environment Variables

**Backend (.env):**
```
DEBUG=False
SECRET_KEY=your-secret-key
DATABASE_URL=postgresql://...
EMAIL_HOST_USER=your-email
EMAIL_HOST_PASSWORD=your-password
ALLOWED_HOSTS=yourdomain.com
```

**Frontend (.env):**
```
VITE_API_URL=https://api.yourdomain.com
```

---

## Troubleshooting

### Common Issues

**Blank Screen:**
- Check browser console for errors
- Verify all imports in components
- Check API endpoints are accessible

**OTP Not Sending:**
- Verify email configuration in settings
- Check Gmail app password is correct
- Ensure SMTP port 587 is open

**Images Not Loading:**
- Verify MEDIA_URL and MEDIA_ROOT settings
- Check file permissions
- Ensure Django serves media in development

**Admin Panel Not Loading:**
- Run `python manage.py collectstatic`
- Check `STATIC_URL` setting
- Verify Jazzmin is in INSTALLED_APPS

---

## Credits & License

**Developed by:** बिम्ब Magazine Team  
**Date:** November 2025  
**License:** MIT

**Technologies Used:**
- Django & DRF
- React & Vite
- CKEditor
- Jazzmin
- Google Input Tools

---

## Contact & Support

For issues, questions, or contributions, please contact the development team.

**End of Documentation**
