from django.db import models
from django.contrib.auth import get_user_model
from transactions.models import Category

User = get_user_model()

class Budget(models.Model):
    PERIOD_CHOICES = [
        ('monthly', 'Monthly'),
        ('yearly', 'Yearly'),
    ]
    
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='budgets')
    category = models.ForeignKey(Category, on_delete=models.CASCADE, related_name='budgets')
    amount = models.DecimalField(max_digits=10, decimal_places=2)
    period = models.CharField(max_length=10, choices=PERIOD_CHOICES, default='monthly')
    start_date = models.DateField()
    end_date = models.DateField()
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        unique_together = ['user', 'category', 'period', 'start_date']

    def __str__(self):
        return f"{self.category.name} Budget: {self.amount}"

    @property
    def spent_amount(self):
        from transactions.models import Transaction
        return Transaction.objects.filter(
            user=self.user,
            category=self.category,
            type='expense',
            date__gte=self.start_date,
            date__lte=self.end_date
        ).aggregate(models.Sum('amount'))['amount__sum'] or 0

    @property
    def remaining_amount(self):
        return self.amount - self.spent_amount

    @property
    def percentage_used(self):
        if self.amount == 0:
            return 0
        return min((self.spent_amount / self.amount) * 100, 100)
