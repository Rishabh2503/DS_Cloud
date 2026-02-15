import api from './api';
export const menuService = {
    getAll: async (category) => {
        const params = category ? { category } : {};
        const response = await api.get('/menu', { params });
        return response.data.data;
    },
    getById: async (id) => {
        const response = await api.get(`/menu/${id}`);
        return response.data.data;
    },
};
export const orderService = {
    create: async (orderData) => {
        const response = await api.post('/orders', orderData);
        return response.data.data;
    },
    getAll: async () => {
        const response = await api.get('/orders');
        return response.data.data;
    },
    getById: async (id) => {
        const response = await api.get(`/orders/${id}`);
        return response.data.data;
    },
    cancel: async (id) => {
        const response = await api.delete(`/orders/${id}`);
        return response.data.data;
    },
};
