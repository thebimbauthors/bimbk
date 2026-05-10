from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import hello_world, ArticleViewSet, CategoryViewSet, MagazineViewSet
from .auth_views import send_otp, verify_otp, logout_view, check_auth, send_otp_email, verify_otp_email
from .subscription_views import subscribe, unsubscribe

router = DefaultRouter()
router.register(r'articles', ArticleViewSet)
router.register(r'categories', CategoryViewSet)
router.register(r'magazines', MagazineViewSet)

urlpatterns = [
    path('', include(router.urls)),
    path('hello/', hello_world, name='hello_world'),
    # Authentication endpoints
    path('auth/send-otp/', send_otp, name='send_otp'),
    path('auth/verify-otp/', verify_otp, name='verify_otp'),
    path('auth/send-otp-email/', send_otp_email, name='send_otp_email'),
    path('auth/verify-otp-email/', verify_otp_email, name='verify_otp_email'),
    path('auth/logout/', logout_view, name='logout'),
    path('auth/check/', check_auth, name='check_auth'),
    # Subscription endpoints
    path('subscribe/', subscribe, name='subscribe'),
    path('unsubscribe/', unsubscribe, name='unsubscribe'),
]
