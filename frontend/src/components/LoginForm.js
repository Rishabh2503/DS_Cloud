import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from './common/Button';
import { Input } from './common/Input';
import { useAuthStore } from '../stores/authStore';
export const LoginForm = () => {
    const navigate = useNavigate();
    const { login, isLoading, error } = useAuthStore();
    const [formData, setFormData] = useState({ email: '', password: '' });
    const [validationErrors, setValidationErrors] = useState({});
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
        if (validationErrors[name]) {
            setValidationErrors((prev) => ({ ...prev, [name]: '' }));
        }
    };
    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await login(formData.email, formData.password);
            navigate('/menu');
        }
        catch (error) {
            console.error('Login failed:', error);
        }
    };
    return (_jsxs("form", { onSubmit: handleSubmit, className: "space-y-4", children: [error && (_jsx("div", { className: "bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded", children: error })), _jsx(Input, { label: "Email", type: "email", name: "email", value: formData.email, onChange: handleChange, error: validationErrors.email, required: true }), _jsx(Input, { label: "Password", type: "password", name: "password", value: formData.password, onChange: handleChange, error: validationErrors.password, required: true }), _jsx(Button, { type: "submit", variant: "primary", size: "lg", isLoading: isLoading, className: "w-full", children: "Login" })] }));
};
