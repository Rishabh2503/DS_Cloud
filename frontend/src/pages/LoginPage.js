import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Layout } from '../components/layout/Layout';
import { LoginForm } from '../components/LoginForm';
export const LoginPage = () => {
    return (_jsx(Layout, { children: _jsx("div", { className: "min-h-screen bg-gray-50 py-12 px-4", children: _jsxs("div", { className: "max-w-md mx-auto bg-white rounded-lg shadow-md p-8", children: [_jsx("h2", { className: "text-3xl font-bold text-center mb-6", children: "Login" }), _jsx(LoginForm, {}), _jsxs("p", { className: "text-center mt-4", children: ["Don't have an account?", ' ', _jsx("a", { href: "/register", className: "text-primary-500 hover:text-primary-600 font-semibold", children: "Register" })] })] }) }) }));
};
