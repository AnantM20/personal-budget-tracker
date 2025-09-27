from django.contrib import admin
from .models import Transaction, Category

@admin.register(Category)
class CategoryAdmin(admin.ModelAdmin):
    list_display = ('name', 'type', 'user', 'color')
    list_filter = ('type', 'user')
    search_fields = ('name', 'user__email')

@admin.register(Transaction)
class TransactionAdmin(admin.ModelAdmin):
    list_display = ('description', 'amount', 'type', 'category', 'user', 'date')
    list_filter = ('type', 'category', 'date')
    search_fields = ('description', 'user__email')
    date_hierarchy = 'date'
