export interface MenuItem {
  _id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  available: boolean;
  preparationTime: number;
}

export interface CartItem {
  menuItemId: string;
  quantity: number;
  price: number;
  specialInstructions?: string;
  menuItem?: MenuItem;
}

export interface Order {
  _id: string;
  userId: string;
  items: CartItem[];
  totalPrice: number;
  status: 'pending' | 'confirmed' | 'preparing' | 'ready' | 'delivered' | 'cancelled';
  deliveryAddress: string;
  phone: string;
  paymentMethod: 'card' | 'cash';
  paymentStatus: 'pending' | 'completed' | 'failed';
  estimatedDeliveryTime: string;
  createdAt: string;
}

export interface User {
  _id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  pincode: string;
  role: 'customer' | 'admin' | 'kitchen';
}

export interface AuthResponse {
  token: string;
  user: User;
}
