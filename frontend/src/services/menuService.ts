import api from './api';
import { MenuItem, Order } from '../types';

export const menuService = {
  getAll: async (category?: string) => {
    const params = category ? { category } : {};
    const response = await api.get<{ success: boolean; data: MenuItem[] }>('/menu', { params });
    return response.data.data;
  },

  getById: async (id: string) => {
    const response = await api.get<{ success: boolean; data: MenuItem }>(`/menu/${id}`);
    return response.data.data;
  },
};

export const orderService = {
  create: async (orderData: any) => {
    const response = await api.post<{ success: boolean; data: Order }>('/orders', orderData);
    return response.data.data;
  },

  getAll: async () => {
    const response = await api.get<{ success: boolean; data: Order[] }>('/orders');
    return response.data.data;
  },

  getById: async (id: string) => {
    const response = await api.get<{ success: boolean; data: Order }>(`/orders/${id}`);
    return response.data.data;
  },

  cancel: async (id: string) => {
    const response = await api.delete<{ success: boolean; data: Order }>(`/orders/${id}`);
    return response.data.data;
  },
};
