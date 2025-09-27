# Personal Budget Tracker - Developed by Anant Mulay

A comprehensive budget tracking application built with **React frontend** and **Django REST API backend**, featuring professional dark blue and red gradient design with D3.js data visualizations.

## 🚀 Features

- **🔐 Authentication**: Secure JWT-based login and registration system
- **📊 Dashboard**: Financial summary with interactive D3.js charts and data visualization
- **💰 Transaction Management**: Complete CRUD operations for income and expense tracking
- **🎯 Budget Management**: Set and monitor spending limits with visual progress indicators
- **📈 Data Visualization**: Interactive charts using D3.js and Recharts
- **🎨 Professional Design**: Dark theme with blue-red gradients inspired by modern financial apps
- **📱 Responsive**: Mobile-first design that works on all devices
- **🔍 Advanced Filtering**: Search and filter transactions by date, category, and type

## 🎯 Demo Credentials

- **Email**: `demo@example.com`
- **Password**: `demo@123`

## 🏗️ Architecture

### Frontend (React + Vite)
- **Framework**: React 18 with Vite for fast development
- **Styling**: Tailwind CSS v4 with custom design system
- **Charts**: D3.js and Recharts for data visualization
- **State Management**: React Context API with hooks
- **HTTP Client**: Axios with interceptors for token management
- **Forms**: React Hook Form for form validation
- **Routing**: React Router v6
- **UI Components**: Custom components with professional design

### Backend (Django REST Framework)
- **Framework**: Django 4.2 with Django REST Framework
- **Authentication**: JWT tokens with refresh mechanism
- **Database**: PostgreSQL (configurable)
- **API**: RESTful API with comprehensive endpoints
- **CORS**: Configured for frontend integration
- **Admin**: Django admin interface for data management

## 📁 Project Structure

\`\`\`
budget-tracker/
├── frontend/                 # React Frontend
│   ├── src/
│   │   ├── components/      # React components
│   │   │   ├── auth/        # Authentication components
│   │   │   ├── dashboard/   # Dashboard components
│   │   │   ├── transactions/# Transaction management
│   │   │   ├── budgets/     # Budget management
│   │   │   └── layout/      # Layout components
│   │   ├── contexts/        # React contexts
│   │   ├── services/        # API services
│   │   └── index.css        # Global styles
│   ├── package.json
│   └── vite.config.js
└── backend/                 # Django Backend
    ├── budget_tracker/      # Django project
    ├── accounts/            # User management app
    ├── transactions/        # Transaction management app
    ├── budgets/            # Budget management app
    ├── scripts/            # Database scripts
    ├── requirements.txt
    └── manage.py
\`\`\`

## 🛠️ Setup Instructions

### Prerequisites
- Node.js 18+ and npm
- Python 3.9+
- PostgreSQL (optional, SQLite works for development)

### Backend Setup (Django)

1. **Navigate to backend directory**
   \`\`\`bash
   cd backend
   \`\`\`

2. **Create virtual environment**
   \`\`\`bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   \`\`\`

3. **Install dependencies**
   \`\`\`bash
   pip install -r requirements.txt
   \`\`\`

4. **Configure environment variables**
   \`\`\`bash
   cp .env.example .env
   # Edit .env with your database credentials
   \`\`\`

5. **Run migrations**
   \`\`\`bash
   python manage.py makemigrations
   python manage.py migrate
   \`\`\`

6. **Create superuser**
   \`\`\`bash
   python manage.py createsuperuser
   \`\`\`

7. **Load sample data (optional)**
   \`\`\`bash
   python scripts/create_sample_data.py
   \`\`\`

8. **Start Django server**
   \`\`\`bash
   python manage.py runserver
   \`\`\`

### Frontend Setup (React)

1. **Navigate to frontend directory**
   \`\`\`bash
   cd frontend
   \`\`\`

2. **Install dependencies**
   \`\`\`bash
   npm install
   \`\`\`

3. **Start development server**
   \`\`\`bash
   npm run dev
   \`\`\`

4. **Open browser**
   \`\`\`
   http://localhost:3000
   \`\`\`

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/register/` - User registration
- `POST /api/auth/login/` - User login
- `POST /api/auth/token/refresh/` - Refresh JWT token
- `GET /api/auth/profile/` - Get user profile

### Transactions
- `GET /api/transactions/` - List transactions (with filtering)
- `POST /api/transactions/` - Create transaction
- `GET /api/transactions/{id}/` - Get transaction details
- `PUT /api/transactions/{id}/` - Update transaction
- `DELETE /api/transactions/{id}/` - Delete transaction
- `GET /api/transactions/summary/` - Financial summary
- `GET /api/transactions/trends/` - Monthly trends data

### Categories
- `GET /api/transactions/categories/` - List categories
- `POST /api/transactions/categories/` - Create category

### Budgets
- `GET /api/budgets/` - List budgets
- `POST /api/budgets/` - Create budget
- `GET /api/budgets/{id}/` - Get budget details
- `PUT /api/budgets/{id}/` - Update budget
- `DELETE /api/budgets/{id}/` - Delete budget
- `GET /api/budgets/overview/` - Budget overview with analytics

## 🎨 Design System

### Color Palette
- **Primary**: Dark Blue (`hsl(220, 100%, 20%)`)
- **Secondary**: Red (`hsl(0, 84%, 60%)`)
- **Background**: Dark (`hsl(222, 84%, 5%)`)
- **Cards**: Gradient dark (`hsl(222, 84%, 8%)`)
- **Success**: Green (`hsl(142, 76%, 36%)`)
- **Warning**: Yellow (`hsl(47, 96%, 53%)`)

### Typography
- **Font Family**: Inter (Google Fonts)
- **Weights**: 300, 400, 500, 600, 700

### Components
- **Glass morphism effects** with backdrop blur
- **Gradient borders** and backgrounds
- **Smooth animations** and transitions
- **Card hover effects** with elevation
- **Professional button styles** with gradients

## 📊 Data Models

### User Model (Extended)
\`\`\`python
class User(AbstractUser):
    email = models.EmailField(unique=True)
    first_name = models.CharField(max_length=30)
    last_name = models.CharField(max_length=30)
    profile_picture = models.ImageField(upload_to='profiles/', blank=True)
\`\`\`

### Transaction Model
\`\`\`python
class Transaction(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    category = models.ForeignKey(Category, on_delete=models.CASCADE)
    amount = models.DecimalField(max_digits=10, decimal_places=2)
    description = models.CharField(max_length=255)
    type = models.CharField(max_length=10, choices=[('income', 'Income'), ('expense', 'Expense')])
    date = models.DateField()
\`\`\`

### Budget Model
\`\`\`python
class Budget(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    category = models.ForeignKey(Category, on_delete=models.CASCADE)
    amount = models.DecimalField(max_digits=10, decimal_places=2)
    period = models.CharField(max_length=10, choices=[('monthly', 'Monthly'), ('yearly', 'Yearly')])
    start_date = models.DateField()
    end_date = models.DateField()
\`\`\`

## 🔧 Configuration

### Environment Variables

**Backend (.env)**
\`\`\`env
SECRET_KEY=your-secret-key-here
DEBUG=True
DB_NAME=budget_tracker
DB_USER=postgres
DB_PASSWORD=your-password
DB_HOST=localhost
DB_PORT=5432
\`\`\`

**Frontend**
\`\`\`env
VITE_API_URL=http://localhost:8000/api
\`\`\`

## 🚀 Deployment

### Backend (Django)
1. Set `DEBUG=False` in production
2. Configure proper database (PostgreSQL recommended)
3. Set up static file serving
4. Configure CORS for your domain
5. Use gunicorn for production server

### Frontend (React)
1. Build the application: `npm run build`
2. Deploy to Vercel, Netlify, or any static hosting
3. Update API URL to production backend

## 🧪 Testing

### Sample Data
Run the sample data script to populate the database:
\`\`\`bash
python backend/scripts/create_sample_data.py
\`\`\`

This creates:
- Demo user account
- Sample categories for income and expenses
- 6 months of transaction history
- Sample budgets for current month

## 🎯 Key Features Implemented

- ✅ **Complete Authentication System** with JWT tokens
- ✅ **Professional Dashboard** with financial summary cards
- ✅ **Interactive D3.js Charts** for expense analysis and trends
- ✅ **Full Transaction Management** with CRUD operations
- ✅ **Advanced Filtering** by date, category, type, and search
- ✅ **Budget Management** with visual progress indicators
- ✅ **Responsive Design** with mobile-first approach
- ✅ **Dark Theme** with professional gradient design
- ✅ **Real-time Data Updates** with optimistic UI updates
- ✅ **Form Validation** with comprehensive error handling
- ✅ **Loading States** and smooth animations

## 🛡️ Security Features

- JWT token authentication with refresh mechanism
- CORS configuration for secure cross-origin requests
- Input validation and sanitization
- Protected routes and API endpoints
- Secure password hashing
- SQL injection prevention through Django ORM

## 📱 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions:
1. Check the documentation
2. Review the sample data script
3. Ensure all environment variables are set correctly
4. Verify Django server is running on port 8000
5. Check browser console for any errors

---

**Developed by Anant Mulay ❤️ Built with React, Django**
