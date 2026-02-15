import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './hooks/useAuth';
import { HomePage } from './pages/HomePage';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { MenuPage } from './pages/MenuPage';
import { CartPage } from './pages/CartPage';
const ProtectedRoute = ({ element }) => {
    const { isAuthenticated } = useAuth();
    return isAuthenticated ? element : _jsx(Navigate, { to: '/login' });
};
function App() {
    return (_jsx(Router, { children: _jsxs(Routes, { children: [_jsx(Route, { path: '/', element: _jsx(HomePage, {}) }), _jsx(Route, { path: '/login', element: _jsx(LoginPage, {}) }), _jsx(Route, { path: '/register', element: _jsx(RegisterPage, {}) }), _jsx(Route, { path: '/menu', element: _jsx(MenuPage, {}) }), _jsx(Route, { path: '/cart', element: _jsx(ProtectedRoute, { element: _jsx(CartPage, {}) }) }), _jsx(Route, { path: '*', element: _jsx(Navigate, { to: '/' }) })] }) }));
}
export default App;
