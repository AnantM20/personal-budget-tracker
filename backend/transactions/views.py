from rest_framework import generics, status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from django.db.models import Sum, Q
from django.utils import timezone
from datetime import datetime, timedelta
from .models import Transaction, Category
from .serializers import TransactionSerializer, TransactionCreateSerializer, CategorySerializer

class TransactionListCreateView(generics.ListCreateAPIView):
    permission_classes = [IsAuthenticated]
    
    def get_serializer_class(self):
        if self.request.method == 'POST':
            return TransactionCreateSerializer
        return TransactionSerializer
    
    def get_queryset(self):
        queryset = Transaction.objects.filter(user=self.request.user)
        
        # Filter by type
        transaction_type = self.request.query_params.get('type')
        if transaction_type:
            queryset = queryset.filter(type=transaction_type)
        
        # Filter by date range
        start_date = self.request.query_params.get('start_date')
        end_date = self.request.query_params.get('end_date')
        if start_date:
            queryset = queryset.filter(date__gte=start_date)
        if end_date:
            queryset = queryset.filter(date__lte=end_date)
        
        # Filter by category
        category = self.request.query_params.get('category')
        if category:
            queryset = queryset.filter(category_id=category)
        
        return queryset

class TransactionDetailView(generics.RetrieveUpdateDestroyAPIView):
    serializer_class = TransactionSerializer
    permission_classes = [IsAuthenticated]
    
    def get_queryset(self):
        return Transaction.objects.filter(user=self.request.user)

class CategoryListCreateView(generics.ListCreateAPIView):
    serializer_class = CategorySerializer
    permission_classes = [IsAuthenticated]
    
    def get_queryset(self):
        return Category.objects.filter(user=self.request.user)
    
    def perform_create(self, serializer):
        serializer.save(user=self.request.user)

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def financial_summary(request):
    user = request.user
    
    # Get current month data
    now = timezone.now()
    current_month_start = now.replace(day=1, hour=0, minute=0, second=0, microsecond=0)
    
    # Calculate totals
    total_income = Transaction.objects.filter(
        user=user, 
        type='income',
        date__gte=current_month_start
    ).aggregate(Sum('amount'))['amount__sum'] or 0
    
    total_expenses = Transaction.objects.filter(
        user=user, 
        type='expense',
        date__gte=current_month_start
    ).aggregate(Sum('amount'))['amount__sum'] or 0
    
    balance = total_income - total_expenses
    
    # Get expense breakdown by category
    expense_categories = Transaction.objects.filter(
        user=user,
        type='expense',
        date__gte=current_month_start
    ).values('category__name', 'category__color').annotate(
        total=Sum('amount')
    ).order_by('-total')
    
    # Get recent transactions
    recent_transactions = Transaction.objects.filter(user=user)[:5]
    recent_transactions_data = TransactionSerializer(recent_transactions, many=True).data
    
    return Response({
        'total_income': total_income,
        'total_expenses': total_expenses,
        'balance': balance,
        'expense_categories': list(expense_categories),
        'recent_transactions': recent_transactions_data
    })

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def monthly_trends(request):
    user = request.user
    
    # Get last 6 months data
    end_date = timezone.now().date()
    start_date = end_date - timedelta(days=180)
    
    monthly_data = []
    current_date = start_date.replace(day=1)
    
    while current_date <= end_date:
        next_month = (current_date.replace(day=28) + timedelta(days=4)).replace(day=1)
        
        income = Transaction.objects.filter(
            user=user,
            type='income',
            date__gte=current_date,
            date__lt=next_month
        ).aggregate(Sum('amount'))['amount__sum'] or 0
        
        expenses = Transaction.objects.filter(
            user=user,
            type='expense',
            date__gte=current_date,
            date__lt=next_month
        ).aggregate(Sum('amount'))['amount__sum'] or 0
        
        monthly_data.append({
            'month': current_date.strftime('%Y-%m'),
            'income': float(income),
            'expenses': float(expenses),
            'balance': float(income - expenses)
        })
        
        current_date = next_month
    
    return Response(monthly_data)
