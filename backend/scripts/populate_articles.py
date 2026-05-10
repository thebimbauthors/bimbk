import os
import django
import sys
from django.utils import timezone

# Add the project directory to the sys.path
sys.path.append('/Users/saurabhborkar/bimbk/backend')

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'backend.settings')
django.setup()

from api.models import Article, Category, Tag
from django.contrib.auth.models import User

def populate():
    # Get or create admin user
    # Ensure an admin user exists, e.g., by running `python manage.py createsuperuser`
    try:
        admin_user = User.objects.get(username='admin')
    except User.DoesNotExist:
        print("Admin user 'admin' not found. Please create one using `python manage.py createsuperuser`.")
        return

    # Create Categories
    tech_cat, _ = Category.objects.get_or_create(name='Technology', slug='technology')
    space_cat, _ = Category.objects.get_or_create(name='Space', slug='space')

    # Create Tags
    ai_tag, _ = Tag.objects.get_or_create(name='AI', slug='ai')
    mars_tag, _ = Tag.objects.get_or_create(name='Mars', slug='mars')

    articles_data = [
        {
            "title": "The Future of AI",
            "content": "<p>Artificial Intelligence is rapidly evolving...</p>",
            "author": admin_user,
            "category": tech_cat,
            "tags": [ai_tag],
            "image_url": "https://picsum.photos/seed/ai/800/600",
            "status": "published"
        },
        {
            "title": "Mars Colonization",
            "content": "<p>SpaceX plans to send humans to Mars...</p>",
            "author": admin_user,
            "category": space_cat,
            "tags": [mars_tag],
            "image_url": "https://picsum.photos/seed/mars/800/600",
            "status": "published"
        },
        {
            "title": "Quantum Computing",
            "content": "<p>Quantum computers will solve problems...</p>",
            "author": admin_user,
            "category": tech_cat,
            "tags": [ai_tag],
            "image_url": "https://picsum.photos/seed/quantum/800/600",
            "status": "published"
        }
    ]

    for data in articles_data:
        tags = data.pop('tags')
        article, created = Article.objects.get_or_create(
            title=data['title'],
            defaults=data
        )
        if created:
            article.tags.set(tags)
            print(f"Created article: {article.title}")
        else:
            print(f"Article already exists: {article.title}")

if __name__ == '__main__':
    populate()
