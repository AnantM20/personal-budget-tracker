from django.urls import path
from . import views

urlpatterns = [
    path('', views.TransactionListCreateView.as_view(), name='transaction-list-create'),
    path('<int:pk>/', views.TransactionDetailView.as_view(), name='transaction-detail'),
    path('categories/', views.CategoryListCreateView.as_view(), name='category-list-create'),
    path('summary/', views.financial_summary, name='financial-summary'),
    path('trends/', views.monthly_trends, name='monthly-trends'),
]
