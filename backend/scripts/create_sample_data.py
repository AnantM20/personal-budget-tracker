#!/usr/bin/env python
"""
Sample data creation script for Budget Tracker
Run this script to populate the database with sample data for testing
"""

import os
import sys
import django
from datetime import datetime, timedelta
from decimal import Decimal

# Add the parent directory to the path so we can import Django settings
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'budget_tracker.settings')
django.setup()

from django.contrib.auth import get_user_model
from transactions.models import Category, Transaction
from budgets.models import Budget

User = get_user_model()

def create_sample_data():
    """Create sample data for testing the application"""
    
    # Create a test user
    user, created = User.objects.get_or_create(
        email='demo@example.com',
        defaults={
            'username': 'demo',
            'first_name': 'Demo',
            'last_name': 'User',
        }
    )
    if created:
        user.set_password('demo123')
        user.save()
        print(f"Created user: {user.email}")
    else:
        print(f"User already exists: {user.email}")

    # Create sample categories
    income_categories = [
        {'name': 'Salary', 'type': 'income', 'color': '#10B981', 'icon': 'briefcase'},
        {'name': 'Freelance', 'type': 'income', 'color': '#3B82F6', 'icon': 'laptop'},
        {'name': 'Investments', 'type': 'income', 'color': '#8B5CF6', 'icon': 'trending-up'},
    ]
    
    expense_categories = [
        {'name': 'Food & Dining', 'type': 'expense', 'color': '#EF4444', 'icon': 'utensils'},
        {'name': 'Transportation', 'type': 'expense', 'color': '#F59E0B', 'icon': 'car'},
        {'name': 'Shopping', 'type': 'expense', 'color': '#EC4899', 'icon': 'shopping-bag'},
        {'name': 'Entertainment', 'type': 'expense', 'color': '#6366F1', 'icon': 'film'},
        {'name': 'Bills & Utilities', 'type': 'expense', 'color': '#059669', 'icon': 'zap'},
        {'name': 'Healthcare', 'type': 'expense', 'color': '#DC2626', 'icon': 'heart'},
        {'name': 'Education', 'type': 'expense', 'color': '#7C3AED', 'icon': 'book'},
    ]
    
    all_categories = income_categories + expense_categories
    created_categories = {}
    
    for cat_data in all_categories:
        category, created = Category.objects.get_or_create(
            name=cat_data['name'],
            user=user,
            defaults={
                'type': cat_data['type'],
                'color': cat_data['color'],
                'icon': cat_data['icon'],
            }
        )
        created_categories[cat_data['name']] = category
        if created:
            print(f"Created category: {category.name}")

    # Create sample transactions for the last 6 months
    today = datetime.now().date()
    start_date = today - timedelta(days=180)
    
    sample_transactions = [
        # Income transactions
        {'description': 'Monthly Salary', 'amount': 5000, 'type': 'income', 'category': 'Salary'},
        {'description': 'Freelance Project', 'amount': 1200, 'type': 'income', 'category': 'Freelance'},
        {'description': 'Stock Dividends', 'amount': 150, 'type': 'income', 'category': 'Investments'},
        
        # Expense transactions
        {'description': 'Grocery Shopping', 'amount': 120, 'type': 'expense', 'category': 'Food & Dining'},
        {'description': 'Restaurant Dinner', 'amount': 85, 'type': 'expense', 'category': 'Food & Dining'},
        {'description': 'Gas Station', 'amount': 45, 'type': 'expense', 'category': 'Transportation'},
        {'description': 'Uber Ride', 'amount': 25, 'type': 'expense', 'category': 'Transportation'},
        {'description': 'Online Shopping', 'amount': 200, 'type': 'expense', 'category': 'Shopping'},
        {'description': 'Movie Tickets', 'amount': 30, 'type': 'expense', 'category': 'Entertainment'},
        {'description': 'Electricity Bill', 'amount': 150, 'type': 'expense', 'category': 'Bills & Utilities'},
        {'description': 'Internet Bill', 'amount': 80, 'type': 'expense', 'category': 'Bills & Utilities'},
        {'description': 'Doctor Visit', 'amount': 200, 'type': 'expense', 'category': 'Healthcare'},
        {'description': 'Online Course', 'amount': 99, 'type': 'expense', 'category': 'Education'},
    ]
    
    # Create transactions for each month
    for month_offset in range(6):
        transaction_date = today - timedelta(days=30 * month_offset)
        
        for trans_data in sample_transactions:
            # Add some randomness to amounts
            import random
            amount_variation = random.uniform(0.8, 1.2)
            adjusted_amount = Decimal(str(trans_data['amount'] * amount_variation)).quantize(Decimal('0.01'))
            
            transaction = Transaction.objects.create(
                user=user,
                category=created_categories[trans_data['category']],
                amount=adjusted_amount,
                description=f"{trans_data['description']} - {transaction_date.strftime('%B')}",
                type=trans_data['type'],
                date=transaction_date
            )
            
        print(f"Created transactions for {transaction_date.strftime('%B %Y')}")

    # Create sample budgets
    current_month_start = today.replace(day=1)
    current_month_end = (current_month_start + timedelta(days=32)).replace(day=1) - timedelta(days=1)
    
    sample_budgets = [
        {'category': 'Food & Dining', 'amount': 500},
        {'category': 'Transportation', 'amount': 200},
        {'category': 'Shopping', 'amount': 300},
        {'category': 'Entertainment', 'amount': 150},
        {'category': 'Bills & Utilities', 'amount': 400},
        {'category': 'Healthcare', 'amount': 300},
    ]
    
    for budget_data in sample_budgets:
        budget, created = Budget.objects.get_or_create(
            user=user,
            category=created_categories[budget_data['category']],
            period='monthly',
            start_date=current_month_start,
            defaults={
                'amount': budget_data['amount'],
                'end_date': current_month_end,
            }
        )
        if created:
            print(f"Created budget for {budget.category.name}: ${budget.amount}")

    print("\n✅ Sample data creation completed!")
    print(f"📧 Login with: demo@example.com")
    print(f"🔑 Password: demo123")

if __name__ == '__main__':
    create_sample_data()
