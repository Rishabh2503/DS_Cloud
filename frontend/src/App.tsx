import React from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate
} from 'react-router-dom';
import { useAuth } from './hooks/useAuth';
import { HomePage } from './pages/HomePage';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { MenuPage } from './pages/MenuPage';
import { CartPage } from './pages/CartPage';
// import { OrdersPage } from './pages/OrdersPage';

interface ProtectedRouteProps {
  element: React.ReactNode;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ element }) => {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? element : <Navigate to='/login' />;
};

function App() {
  return (
    <Router>
      <Routes>
        <Route
          path='/'
          element={<HomePage />}
        />
        <Route
          path='/login'
          element={<LoginPage />}
        />
        <Route
          path='/register'
          element={<RegisterPage />}
        />
        <Route
          path='/menu'
          element={<MenuPage />}
        />
        <Route
          path='/cart'
          element={<ProtectedRoute element={<CartPage />} />}
        />
        {/* <Route
          path='/orders'
          element={<ProtectedRoute element={<OrdersPage />} />}
        /> */}
        <Route
          path='*'
          element={<Navigate to='/' />}
        />
      </Routes>
    </Router>
  );
}

export default App;
