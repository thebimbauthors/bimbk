from django.db import models
from django.contrib.auth.models import User
from ckeditor.fields import RichTextField
from ckeditor_uploader.fields import RichTextUploadingField
from django.utils import timezone
import random
import string
from datetime import timedelta

class Category(models.Model):
    name = models.CharField(max_length=100)
    slug = models.SlugField(unique=True)

    def __str__(self):
        return self.name

    class Meta:
        verbose_name_plural = "Categories"

class Tag(models.Model):
    name = models.CharField(max_length=100)
    slug = models.SlugField(unique=True)

    def __str__(self):
        return self.name

class AuthorProfile(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='profile')
    bio = models.TextField(blank=True)
    contact_email = models.EmailField(blank=True, null=True)
    profile_picture = models.ImageField(upload_to='authors/', blank=True, null=True)

    def __str__(self):
        return self.user.username

class Article(models.Model):
    STATUS_CHOICES = (
        ('draft', 'Draft'),
        ('published', 'Published'),
    )

    title = models.CharField(max_length=200)
    content = RichTextUploadingField()
    author = models.ForeignKey(User, on_delete=models.CASCADE)
    category = models.ForeignKey(Category, on_delete=models.SET_NULL, null=True, blank=True)
    tags = models.ManyToManyField(Tag, blank=True)
    published_date = models.DateTimeField(auto_now_add=True)
    featured_image = models.ImageField(upload_to='articles/', blank=True, null=True)
    status = models.CharField(max_length=10, choices=STATUS_CHOICES, default='draft')
    
    # Keep image_url for backward compatibility if needed, or remove it. 
    # Let's keep it but make it optional and deprecated.
    image_url = models.URLField(blank=True, null=True, help_text="Deprecated: Use featured_image instead")

    def __str__(self):
        return self.title

# OTP Authentication Model
class OTPCode(models.Model):
    CHANNEL_CHOICES = [
        ('sms', 'SMS'),
        ('email', 'Email')
    ]
    
    phone_number = models.CharField(max_length=15, blank=True, null=True)
    email = models.EmailField(blank=True, null=True)
    channel = models.CharField(max_length=10, choices=CHANNEL_CHOICES, default='sms')
    code = models.CharField(max_length=6)
    created_at = models.DateTimeField(auto_now_add=True)
    is_verified = models.BooleanField(default=False)
    expires_at = models.DateTimeField()

    def save(self, *args, **kwargs):
        if not self.code:
            self.code = ''.join(random.choices(string.digits, k=6))
        if not self.expires_at:
            self.expires_at = timezone.now() + timedelta(minutes=10)
        super().save(*args, **kwargs)

    def is_valid(self):
        return not self.is_verified and timezone.now() < self.expires_at

    def __str__(self):
        return f"{self.phone_number} - {self.code}"

    class Meta:
        ordering = ['-created_at']


# Analytics Models
class SiteVisit(models.Model):
    timestamp = models.DateTimeField(auto_now_add=True)
    ip_address = models.GenericIPAddressField(null=True, blank=True)
    user_agent = models.TextField(blank=True)
    user = models.ForeignKey(User, on_delete=models.SET_NULL, null=True, blank=True)
    path = models.CharField(max_length=500)

    def __str__(self):
        return f"{self.ip_address} - {self.timestamp}"

    class Meta:
        ordering = ['-timestamp']

class ArticleView(models.Model):
    article = models.ForeignKey(Article, on_delete=models.CASCADE, related_name='views')
    timestamp = models.DateTimeField(auto_now_add=True)
    ip_address = models.GenericIPAddressField(null=True, blank=True)
    user = models.ForeignKey(User, on_delete=models.SET_NULL, null=True, blank=True)
    duration = models.IntegerField(default=0, help_text="Time spent in seconds")

    def __str__(self):
        return f"{self.article.title} - {self.timestamp}"

    class Meta:
        ordering = ['-timestamp']

# Newsletter Subscription Model
class Subscription(models.Model):
    email = models.EmailField(unique=True)
    categories = models.ManyToManyField(Category, blank=True)
    subscribed_at = models.DateTimeField(auto_now_add=True)
    is_active = models.BooleanField(default=True)

    def __str__(self):
        return f"{self.email} - {self.categories.count()} topics"

    class Meta:
        ordering = ['-subscribed_at']

# Magazine Archive Model
class Magazine(models.Model):
    title = models.CharField(max_length=200)
    issue_number = models.CharField(max_length=50, help_text="e.g., Vol 1 Issue 2, Jan 2025")
    description = models.TextField(blank=True)
    cover_image = models.ImageField(upload_to='magazine_covers/', blank=True, null=True)
    pdf_file = models.FileField(upload_to='magazines/pdf/', blank=True, null=True, help_text="PDF version")
    epub_file = models.FileField(upload_to='magazines/epub/', blank=True, null=True, help_text="EPUB version")
    published_date = models.DateField()
    created_at = models.DateTimeField(auto_now_add=True)
    is_featured = models.BooleanField(default=False)
    downloads = models.IntegerField(default=0)

    def __str__(self):
        return f"{self.title} - {self.issue_number}"

    class Meta:
        ordering = ['-published_date']
        verbose_name_plural = "Magazine Issues"

