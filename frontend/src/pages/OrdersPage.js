import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useState } from 'react';
import { Layout } from '../components/layout/Layout';
import { useAuth } from '../hooks/useAuth';
import { orderService } from '../services/menuService';
import { formatPrice, formatDate } from '../utils/formatters';
export const OrdersPage = () => {
    const { isAuthenticated } = useAuth();
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    useEffect(() => {
        if (!isAuthenticated)
            return;
        const fetchOrders = async () => {
            try {
                const data = await orderService.getAll();
                setOrders(data);
            }
            catch (error) {
                console.error('Failed to fetch orders:', error);
            }
            finally {
                setLoading(false);
            }
        };
        fetchOrders();
    }, [isAuthenticated]);
    if (loading) {
        return (_jsx(Layout, { children: _jsx("div", { className: "max-w-7xl mx-auto px-4 py-12", children: _jsx("p", { children: "Loading orders..." }) }) }));
    }
    if (orders.length === 0) {
        return (_jsx(Layout, { children: _jsx("div", { className: "max-w-7xl mx-auto px-4 py-12 text-center", children: _jsx("p", { className: "text-xl text-gray-600", children: "No orders yet" }) }) }));
    }
    return (_jsx(Layout, { children: _jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12", children: [_jsx("h1", { className: "text-4xl font-bold mb-8", children: "Your Orders" }), _jsx("div", { className: "space-y-6", children: orders.map((order) => (_jsxs("div", { className: "bg-white rounded-lg shadow-md p-6", children: [_jsxs("div", { className: "flex justify-between items-start mb-4", children: [_jsxs("div", { children: [_jsxs("h3", { className: "text-lg font-bold", children: ["Order #", order._id.slice(-8)] }), _jsx("p", { className: "text-sm text-gray-600", children: formatDate(order.createdAt) })] }), _jsx("span", { className: `px-3 py-1 rounded-full text-sm font-semibold ${order.status === 'delivered'
                                            ? 'bg-green-100 text-green-800'
                                            : order.status === 'cancelled'
                                                ? 'bg-red-100 text-red-800'
                                                : 'bg-blue-100 text-blue-800'}`, children: order.status.charAt(0).toUpperCase() + order.status.slice(1) })] }), _jsxs("div", { className: "grid grid-cols-2 gap-4 mb-4 text-sm", children: [_jsxs("div", { children: [_jsx("p", { className: "text-gray-600", children: "Items" }), _jsxs("p", { className: "font-semibold", children: [order.items.length, " items"] })] }), _jsxs("div", { children: [_jsx("p", { className: "text-gray-600", children: "Total" }), _jsx("p", { className: "font-semibold", children: formatPrice(order.totalPrice) })] }), _jsxs("div", { children: [_jsx("p", { className: "text-gray-600", children: "Delivery Address" }), _jsx("p", { className: "font-semibold", children: order.deliveryAddress })] }), _jsxs("div", { children: [_jsx("p", { className: "text-gray-600", children: "Est. Delivery" }), _jsx("p", { className: "font-semibold", children: formatDate(order.estimatedDeliveryTime) })] })] }), _jsxs("div", { className: "border-t pt-4", children: [_jsx("h4", { className: "font-semibold mb-2", children: "Items:" }), _jsx("ul", { className: "text-sm space-y-1", children: order.items.map((item, idx) => (_jsxs("li", { className: "text-gray-700", children: [item.quantity, "x ", formatPrice(item.price)] }, idx))) })] })] }, order._id))) })] }) }));
};
