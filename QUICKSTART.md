# Quick Start Guide

## Prerequisites
- Node.js v18+
- MongoDB (local or Atlas)
- npm/yarn
- Git

## 5-Minute Setup

### Step 1: Clone and Install
```bash
cd cloud-kitchen-app

# Install all dependencies
npm run install-all
```

### Step 2: Configure Database
```bash
# Backend directory
cd backend

# Copy environment file
cp .env.example .env

# Edit .env with your MongoDB URI
# Default: MONGODB_URI=mongodb://localhost:27017/cloud-kitchen
```

### Step 3: Start Both Servers
```bash
# From root directory
npm run dev
```

Or separately:
```bash
# Terminal 1 - Backend
cd backend && npm run dev

# Terminal 2 - Frontend
cd frontend && npm run dev
```

### Step 4: Access Application
- Frontend: http://localhost:3000
- Backend: http://localhost:5000
- Health Check: http://localhost:5000/health

## First Time Users

1. Click "Register" on homepage
2. Fill in your details
3. Create account
4. Browse menu items
5. Add items to cart (coming soon)

## Important Files to Modify

### Backend
- `backend/src/config/environment.ts` - Configuration
- `backend/src/models/` - Database schemas
- `backend/src/routes/` - API endpoints
- `backend/.env` - Environment variables

### Frontend
- `frontend/src/pages/` - Page components
- `frontend/src/components/` - Reusable components
- `frontend/src/stores/` - State management
- `frontend/tailwind.config.js` - Styling

## Troubleshooting

| Issue | Solution |
|-------|----------|
| Port in use | Change port in .env or kill process |
| MongoDB error | Install MongoDB or use Atlas |
| CORS error | Check CORS_ORIGIN in backend .env |
| Module not found | Run `npm install` in respective directory |

## Common Commands

```bash
# Backend only
npm run start-backend

# Frontend only
npm run start-frontend

# Build for production
npm run build-all

# Lint code
cd backend && npm run lint
cd frontend && npm run lint
```

## Next Steps

1. ✅ Setup complete
2. 📦 Add more menu items
3. 💳 Integrate Stripe payment
4. 🔔 Setup real-time notifications
5. 📊 Add admin dashboard
6. 🚀 Deploy to production

Enjoy building! 🎉
