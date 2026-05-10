import os
import django
from django.utils import timezone
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'backend.settings')
django.setup()

from django.contrib.auth.models import User
from api.models import Category, Article, AuthorProfile

def seed():
    # Create Admin User if not exists
    if not User.objects.filter(username='admin').exists():
        User.objects.create_superuser('admin', 'admin@example.com', 'admin')
        print("Created admin user.")
    
    admin_user = User.objects.get(username='admin')
    
    # Ensure Author Profile exists
    if not hasattr(admin_user, 'profile'):
        AuthorProfile.objects.create(user=admin_user, bio="Editor in Chief")

    # Add Editorial category first
    editorial_category, created = Category.objects.get_or_create(
        name="Editorial",
        defaults={'slug': 'editorial'}
    )
    if created:
        print("Created category: Editorial")
    
    # Create 3 editorial articles
    for i in range(1, 4):
        title = f"Editorial {i}: Vision for बिम्ब Magazine"
        if not Article.objects.filter(title=title).exists():
            Article.objects.create(
                title=title,
                content=f"<p>This is an important editorial piece discussing the vision and direction of <strong>बिम्ब</strong> magazine. Our editorial stance on literature, culture, and society shapes the content we publish.</p><p>We believe in preserving and promoting Marathi literature while embracing contemporary voices.</p>",
                author=admin_user,
                category=editorial_category,
                status='published',
                published_date=timezone.now(),
                image_url=f"https://picsum.photos/800/600?random={i}"
            )
            print(f"  Created editorial: {title}")

    categories = [
        "Literature",
        "Culture",
        "History",
        "Art",
        "Poetry"
    ]

    image_topics = {
        "Literature": "book",
        "Culture": "culture",
        "History": "ancient",
        "Art": "art",
        "Poetry": "nature"
    }

    for cat_name in categories:
        category, created = Category.objects.get_or_create(
            name=cat_name,
            defaults={'slug': cat_name.lower()}
        )
        if created:
            print(f"Created category: {cat_name}")
        
        # Create 3 articles for each category
        for i in range(1, 4):
            title = f"{cat_name} Article {i}"
            if not Article.objects.filter(title=title).exists():
                # Calculate unique image number
                img_num = hash(f"{cat_name}{i}") % 100
                Article.objects.create(
                    title=title,
                    content=f"<p>This is a sample article for <strong>{cat_name}</strong>. It explores the depths of {cat_name.lower()} in the modern world.</p>",
                    author=admin_user,
                    category=category,
                    status='published',
                    published_date=timezone.now(),
                    image_url=f"https://picsum.photos/800/600?random={img_num}"
                )
                print(f"  Created article: {title}")

if __name__ == '__main__':
    seed()
    print("Seeding complete.")
