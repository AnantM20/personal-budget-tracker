from django.contrib import admin
from .models import Budget

@admin.register(Budget)
class BudgetAdmin(admin.ModelAdmin):
    list_display = ('category', 'amount', 'period', 'user', 'start_date', 'end_date')
    list_filter = ('period', 'category__type', 'user')
    search_fields = ('category__name', 'user__email')
    date_hierarchy = 'start_date'
