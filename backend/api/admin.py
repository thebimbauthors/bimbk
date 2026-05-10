from django.contrib import admin
from .models import Article, Category, Tag, AuthorProfile, OTPCode, SiteVisit, ArticleView, Subscription, Magazine

from django.utils.html import format_html
from django.urls import reverse

@admin.register(Category)
class CategoryAdmin(admin.ModelAdmin):
    list_display = ('name', 'slug', 'delete_button')
    prepopulated_fields = {'slug': ('name',)}

    def delete_button(self, obj):
        return format_html('<a class="button" href="{}">Delete</a>', reverse('admin:api_category_delete', args=[obj.pk]))
    delete_button.short_description = 'Delete'
    delete_button.allow_tags = True

@admin.register(Tag)
class TagAdmin(admin.ModelAdmin):
    prepopulated_fields = {'slug': ('name',)}

@admin.register(AuthorProfile)
class AuthorProfileAdmin(admin.ModelAdmin):
    list_display = ('user', 'bio', 'contact_email')

@admin.register(Article)
class ArticleAdmin(admin.ModelAdmin):
    list_display = ('title', 'author', 'status', 'published_date')
    search_fields = ('title', 'content')
    list_filter = ('status', 'published_date', 'author', 'category')
    filter_horizontal = ('tags',)

    class Media:
        js = ('api/js/transliteration.js',)

# OTP and Analytics Admin
@admin.register(OTPCode)
class OTPCodeAdmin(admin.ModelAdmin):
    list_display = ('phone_number', 'code', 'created_at', 'is_verified', 'expires_at')
    list_filter = ('is_verified', 'created_at')
    search_fields = ('phone_number', 'code')
    readonly_fields = ('created_at', 'expires_at', 'code')

@admin.register(SiteVisit)
class SiteVisitAdmin(admin.ModelAdmin):
    list_display = ('ip_address', 'user', 'path', 'timestamp')
    list_filter = ('timestamp', 'user')
    search_fields = ('ip_address', 'path', 'user__username')
    readonly_fields = ('timestamp',)
    date_hierarchy = 'timestamp'

@admin.register(ArticleView)
class ArticleViewAdmin(admin.ModelAdmin):
    list_display = ('article', 'user', 'ip_address', 'duration', 'timestamp')
    list_filter = ('timestamp', 'article')
    search_fields = ('article__title', 'user__username', 'ip_address')
    readonly_fields = ('timestamp',)
    date_hierarchy = 'timestamp'

# Newsletter Subscription Admin
@admin.register(Subscription)
class SubscriptionAdmin(admin.ModelAdmin):
    list_display = ('email', 'get_topics', 'subscribed_at', 'is_active')
    list_filter = ('is_active', 'subscribed_at', 'categories')
    search_fields = ('email',)
    filter_horizontal = ('categories',)
    readonly_fields = ('subscribed_at',)
    date_hierarchy = 'subscribed_at'
    
    def get_topics(self, obj):
        return ', '.join([cat.name for cat in obj.categories.all()])
    get_topics.short_description = 'Subscribed Topics'

# Magazine Archive Admin
@admin.register(Magazine)
class MagazineAdmin(admin.ModelAdmin):
    list_display = ('title', 'issue_number', 'published_date', 'is_featured', 'downloads', 'has_pdf', 'has_epub')
    list_filter = ('is_featured', 'published_date')
    search_fields = ('title', 'issue_number', 'description')
    readonly_fields = ('created_at', 'downloads')
    date_hierarchy = 'published_date'
    
    def has_pdf(self, obj):
        return bool(obj.pdf_file)
    has_pdf.boolean = True
    has_pdf.short_description = 'PDF'
    
    def has_epub(self, obj):
        return bool(obj.epub_file)
    has_epub.boolean = True
    has_epub.short_description = 'EPUB'
