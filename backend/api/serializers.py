from rest_framework import serializers
from .models import Article, Category, Tag, AuthorProfile, Magazine
from django.contrib.auth.models import User

class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = ['id', 'name', 'slug']

# OTP Authentication Serializers
class OTPRequestSerializer(serializers.Serializer):
    phone_number = serializers.CharField(max_length=15)

class OTPVerifySerializer(serializers.Serializer):
    phone_number = serializers.CharField(max_length=15)
    code = serializers.CharField(max_length=6)

class OTPEmailRequestSerializer(serializers.Serializer):
    email = serializers.EmailField()

class OTPEmailVerifySerializer(serializers.Serializer):
    email = serializers.EmailField()
    code = serializers.CharField(max_length=6)

class TagSerializer(serializers.ModelSerializer):
    class Meta:
        model = Tag
        fields = ['id', 'name', 'slug']

class AuthorProfileSerializer(serializers.ModelSerializer):
    class Meta:
        model = AuthorProfile
        fields = ['bio', 'profile_picture']

class UserSerializer(serializers.ModelSerializer):
    profile = AuthorProfileSerializer(read_only=True)
    
    class Meta:
        model = User
        fields = ['id', 'username', 'first_name', 'last_name', 'profile']

class ArticleSerializer(serializers.ModelSerializer):
    author = UserSerializer(read_only=True)
    category = CategorySerializer(read_only=True)
    tags = TagSerializer(many=True, read_only=True)
    
    class Meta:
        model = Article
        fields = ['id', 'title', 'content', 'author', 'category', 'tags', 'published_date', 'featured_image', 'image_url', 'status']

# Newsletter Subscription Serializer
class SubscriptionSerializer(serializers.Serializer):
    email = serializers.EmailField()
    category_ids = serializers.ListField(
        child=serializers.IntegerField(),
        allow_empty=False
    )

# Magazine Serializer
class MagazineSerializer(serializers.ModelSerializer):
    class Meta:
        model = Magazine
        fields = ['id', 'title', 'issue_number', 'description', 'cover_image', 
                  'pdf_file', 'epub_file', 'published_date', 'is_featured', 'downloads']

