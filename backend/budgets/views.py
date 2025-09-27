from rest_framework import generics, status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from django.db.models import Sum
from .models import Budget
from .serializers import BudgetSerializer, BudgetCreateSerializer

class BudgetListCreateView(generics.ListCreateAPIView):
    permission_classes = [IsAuthenticated]
    
    def get_serializer_class(self):
        if self.request.method == 'POST':
            return BudgetCreateSerializer
        return BudgetSerializer
    
    def get_queryset(self):
        return Budget.objects.filter(user=self.request.user)

class BudgetDetailView(generics.RetrieveUpdateDestroyAPIView):
    serializer_class = BudgetSerializer
    permission_classes = [IsAuthenticated]
    
    def get_queryset(self):
        return Budget.objects.filter(user=self.request.user)

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def budget_overview(request):
    user = request.user
    budgets = Budget.objects.filter(user=user)
    
    total_budget = budgets.aggregate(Sum('amount'))['amount__sum'] or 0
    total_spent = sum(budget.spent_amount for budget in budgets)
    total_remaining = total_budget - total_spent
    
    budget_data = []
    for budget in budgets:
        budget_data.append({
            'id': budget.id,
            'category': budget.category.name,
            'category_color': budget.category.color,
            'budgeted': float(budget.amount),
            'spent': float(budget.spent_amount),
            'remaining': float(budget.remaining_amount),
            'percentage': budget.percentage_used
        })
    
    return Response({
        'total_budget': float(total_budget),
        'total_spent': float(total_spent),
        'total_remaining': float(total_remaining),
        'budgets': budget_data
    })
