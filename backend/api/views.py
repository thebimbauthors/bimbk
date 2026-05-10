from rest_framework import viewsets
from .models import Article, Category, Magazine
from .serializers import ArticleSerializer, CategorySerializer, MagazineSerializer
from rest_framework.decorators import api_view
from rest_framework.response import Response
from django_filters.rest_framework import DjangoFilterBackend

@api_view(['GET'])
def hello_world(request):
    return Response({'message': 'Hello from Django!'})

class CategoryViewSet(viewsets.ModelViewSet):
    queryset = Category.objects.all()
    serializer_class = CategorySerializer

class ArticleViewSet(viewsets.ModelViewSet):
    queryset = Article.objects.all().order_by('-published_date')
    serializer_class = ArticleSerializer
    filter_backends = [DjangoFilterBackend]
    filterset_fields = ['category']

class MagazineViewSet(viewsets.ModelViewSet):
    queryset = Magazine.objects.all()
    serializer_class = MagazineSerializer

    def get_queryset(self):
        queryset = Magazine.objects.all()
        year = self.request.query_params.get('year')
        month = self.request.query_params.get('month')

        if year:
            queryset = queryset.filter(published_date__year=year)
        if month:
            queryset = queryset.filter(published_date__month=month)
            
        return queryset
