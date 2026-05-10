from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
from api.models import Subscription, Category
from api.serializers import SubscriptionSerializer

@api_view(['POST'])
def subscribe(request):
    """Subscribe user to newsletter with selected topics"""
    serializer = SubscriptionSerializer(data=request.data)
    
    if serializer.is_valid():
        email = serializer.validated_data['email']
        category_ids = serializer.validated_data['category_ids']
        
        # Get or create subscription
        subscription, created = Subscription.objects.get_or_create(
            email=email,
            defaults={'is_active': True}
        )
        
        # Clear existing categories and add new ones
        subscription.categories.clear()
        categories = Category.objects.filter(id__in=category_ids)
        subscription.categories.add(*categories)
        subscription.is_active = True
        subscription.save()
        
        category_names = [cat.name for cat in categories]
        
        return Response({
            'message': 'Successfully subscribed!',
            'email': email,
            'topics': category_names
        }, status=status.HTTP_200_OK if not created else status.HTTP_201_CREATED)
    
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

@api_view(['POST'])
def unsubscribe(request):
    """Unsubscribe user from newsletter"""
    email = request.data.get('email')
    
    if not email:
        return Response({'error': 'Email is required'}, status=status.HTTP_400_BAD_REQUEST)
    
    try:
        subscription = Subscription.objects.get(email=email)
        subscription.is_active = False
        subscription.save()
        
        return Response({
            'message': 'Successfully unsubscribed'
        }, status=status.HTTP_200_OK)
    except Subscription.DoesNotExist:
        return Response({
            'error': 'Email not found in subscribers'
        }, status=status.HTTP_404_NOT_FOUND)
