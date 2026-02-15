import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export const Input = ({ label, error, ...props }) => {
    return (_jsxs("div", { className: "w-full", children: [label && _jsx("label", { className: "block text-sm font-medium text-gray-700 mb-2", children: label }), _jsx("input", { className: `w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 ${error ? 'border-red-500' : 'border-gray-300'}`, ...props }), error && _jsx("p", { className: "text-red-500 text-sm mt-1", children: error })] }));
};
