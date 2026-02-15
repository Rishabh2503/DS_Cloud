# CloudKitchen - Cloud Kitchen Ordering System

A modern, full-stack cloud kitchen ordering application built with React, TypeScript, Node.js, and MongoDB. Perfect for starting a food delivery service or cloud kitchen business.

## Features

✅ **User Authentication** - Secure registration and login
✅ **Menu Management** - Browse and filter food items by category
✅ **Shopping Cart** - Add/remove items with real-time updates
✅ **Order Tracking** - Real-time order status updates
✅ **Payment Integration** - Stripe payment gateway ready
✅ **Real-time Notifications** - Socket.io for live updates
✅ **Responsive Design** - Works on desktop, tablet, and mobile
✅ **Modern UI** - Built with Tailwind CSS for beautiful design

## Tech Stack

### Frontend
- **Framework**: React 18 with TypeScript
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **HTTP Client**: Axios
- **Routing**: React Router v6
- **Build Tool**: Vite

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT (JSON Web Tokens)
- **Real-time**: Socket.io
- **Payment**: Stripe API
- **Validation**: Custom middleware

## Project Structure

```
cloud-kitchen-app/
├── frontend/                 # React frontend
│   ├── src/
│   │   ├── components/      # Reusable React components
│   │   ├── pages/           # Page components
│   │   ├── stores/          # Zustand stores (state management)
│   │   ├── services/        # API services
│   │   ├── hooks/           # Custom hooks
│   │   ├── types/           # TypeScript types
│   │   ├── utils/           # Utility functions
│   │   ├── App.tsx          # Root component
│   │   └── main.tsx         # Entry point
│   ├── package.json
│   ├── tsconfig.json
│   ├── vite.config.ts
│   └── tailwind.config.js
│
├── backend/                  # Express backend
│   ├── src/
│   │   ├── config/          # Configuration files
│   │   ├── controllers/     # Route controllers
│   │   ├── models/          # Mongoose models
│   │   ├── routes/          # API routes
│   │   ├── services/        # Business logic
│   │   ├── middleware/      # Custom middleware
│   │   ├── types/           # TypeScript interfaces
│   │   ├── utils/           # Utility functions
│   │   └── index.ts         # Server entry point
│   ├── package.json
│   ├── tsconfig.json
│   └── .env.example
│
└── README.md
```

## Installation & Setup

### Prerequisites
- Node.js (v18 or higher)
- MongoDB (local or Atlas cloud)
- npm or yarn

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file (copy from `.env.example`):
```bash
cp .env.example .env
```

4. Update `.env` with your configuration:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/cloud-kitchen
JWT_SECRET=your_secret_key_here
CORS_ORIGIN=http://localhost:3000
```

5. Start the backend:
```bash
npm run dev
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file (copy from `.env.example`):
```bash
cp .env.example .env
```

4. Update `.env`:
```
VITE_API_URL=http://localhost:5000/api
VITE_STRIPE_PUBLISHABLE_KEY=your_stripe_key
```

5. Start the frontend:
```bash
npm run dev
```

The frontend will run on `http://localhost:3000`

## Available Scripts

### Backend
- `npm run dev` - Start development server with hot reload
- `npm run build` - Build TypeScript to JavaScript
- `npm start` - Run production build
- `npm run lint` - Run ESLint
- `npm test` - Run tests

### Frontend
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run format` - Format code with Prettier

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile (protected)

### Menu Items
- `GET /api/menu` - Get all menu items
- `GET /api/menu/:id` - Get menu item details

### Orders
- `POST /api/orders` - Create new order (protected)
- `GET /api/orders` - Get user orders (protected)
- `GET /api/orders/:id` - Get order details (protected)
- `PATCH /api/orders/:id` - Update order status (admin)

## Deployment

### Frontend (Vercel)
1. Push code to GitHub
2. Connect repository to Vercel
3. Set environment variables
4. Deploy with one click

### Backend (Azure or Heroku)
1. Create account on Azure/Heroku
2. Connect GitHub repository
3. Set environment variables
4. Deploy automatically on push

## Database Setup

### Using MongoDB Atlas (Cloud)
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create free tier cluster
3. Get connection string
4. Add to `.env`:
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/cloud-kitchen
```

### Using Local MongoDB
1. Install MongoDB locally
2. Start MongoDB service
3. Use default connection string in `.env`

## Best Practices Implemented

✅ **Code Organization** - Clear separation of concerns
✅ **Type Safety** - Full TypeScript support
✅ **Error Handling** - Comprehensive error middleware
✅ **Authentication** - JWT-based secure authentication
✅ **Validation** - Input validation on both client & server
✅ **API Security** - CORS, rate limiting ready
✅ **State Management** - Zustand for lightweight state
✅ **Component Reusability** - Composable components
✅ **Responsive Design** - Mobile-first approach
✅ **Performance** - Code splitting, lazy loading ready

## Future Enhancements

- [ ] Real-time order notifications with Socket.io
- [ ] Payment processing with Stripe
- [ ] Order history and ratings
- [ ] Admin dashboard
- [ ] Kitchen staff interface
- [ ] Advanced analytics
- [ ] Multi-language support
- [ ] Push notifications
- [ ] Order scheduling
- [ ] Loyalty program

## Troubleshooting

### MongoDB Connection Issues
- Ensure MongoDB is running
- Check connection string in `.env`
- Verify IP whitelist on MongoDB Atlas

### CORS Errors
- Check `CORS_ORIGIN` in backend `.env`
- Ensure frontend URL matches

### Port Already in Use
```bash
# Kill process on port 5000
lsof -ti:5000 | xargs kill -9

# Kill process on port 3000
lsof -ti:3000 | xargs kill -9
```

## Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

MIT License - feel free to use this project for your business

## Support

For issues and questions, please create an issue on GitHub or contact support.

---

**Built with ❤️ for cloud kitchens**
