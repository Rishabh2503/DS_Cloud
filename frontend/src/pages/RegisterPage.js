import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Layout } from '../components/layout/Layout';
import { Button } from '../components/common/Button';
import { Input } from '../components/common/Input';
import { useAuthStore } from '../stores/authStore';
export const RegisterPage = () => {
    const navigate = useNavigate();
    const { register, isLoading, error: storeError } = useAuthStore();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        password: '',
        confirmPassword: '',
        address: '',
        city: '',
        pincode: '',
    });
    const [errors, setErrors] = useState({});
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
        if (errors[name]) {
            setErrors((prev) => ({ ...prev, [name]: '' }));
        }
    };
    const validate = () => {
        const newErrors = {};
        if (!formData.name)
            newErrors.name = 'Name is required';
        if (!formData.email)
            newErrors.email = 'Email is required';
        if (!formData.phone || formData.phone.length !== 10)
            newErrors.phone = 'Valid 10-digit phone is required';
        if (!formData.password)
            newErrors.password = 'Password is required';
        if (formData.password !== formData.confirmPassword)
            newErrors.confirmPassword = 'Passwords do not match';
        if (!formData.address)
            newErrors.address = 'Address is required';
        if (!formData.city)
            newErrors.city = 'City is required';
        if (!formData.pincode || formData.pincode.length !== 6)
            newErrors.pincode = 'Valid 6-digit pincode is required';
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };
    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validate())
            return;
        try {
            await register({
                name: formData.name,
                email: formData.email,
                phone: formData.phone,
                password: formData.password,
                address: formData.address,
                city: formData.city,
                pincode: formData.pincode,
                role: 'customer',
            });
            navigate('/menu');
        }
        catch (error) {
            console.error('Registration failed:', error);
        }
    };
    return (_jsx(Layout, { children: _jsx("div", { className: "min-h-screen bg-gray-50 py-12 px-4", children: _jsxs("div", { className: "max-w-md mx-auto bg-white rounded-lg shadow-md p-8", children: [_jsx("h2", { className: "text-3xl font-bold text-center mb-6", children: "Create Account" }), storeError && (_jsx("div", { className: "bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4", children: storeError })), _jsxs("form", { onSubmit: handleSubmit, className: "space-y-4", children: [_jsx(Input, { label: "Full Name", type: "text", name: "name", value: formData.name, onChange: handleChange, error: errors.name }), _jsx(Input, { label: "Email", type: "email", name: "email", value: formData.email, onChange: handleChange, error: errors.email }), _jsx(Input, { label: "Phone", type: "tel", name: "phone", value: formData.phone, onChange: handleChange, placeholder: "10-digit number", error: errors.phone }), _jsx(Input, { label: "Address", type: "text", name: "address", value: formData.address, onChange: handleChange, error: errors.address }), _jsx(Input, { label: "City", type: "text", name: "city", value: formData.city, onChange: handleChange, error: errors.city }), _jsx(Input, { label: "Pincode", type: "text", name: "pincode", value: formData.pincode, onChange: handleChange, placeholder: "6-digit code", error: errors.pincode }), _jsx(Input, { label: "Password", type: "password", name: "password", value: formData.password, onChange: handleChange, error: errors.password }), _jsx(Input, { label: "Confirm Password", type: "password", name: "confirmPassword", value: formData.confirmPassword, onChange: handleChange, error: errors.confirmPassword }), _jsx(Button, { type: "submit", variant: "primary", size: "lg", isLoading: isLoading, className: "w-full", children: "Create Account" })] }), _jsxs("p", { className: "text-center mt-4", children: ["Already have an account?", ' ', _jsx("a", { href: "/login", className: "text-primary-500 hover:text-primary-600 font-semibold", children: "Login" })] })] }) }) }));
};
