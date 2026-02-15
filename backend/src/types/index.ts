export interface IUser {
  _id?: string;
  name: string;
  email: string;
  phone: string;
  password?: string;
  address: string;
  city: string;
  pincode: string;
  role: 'customer' | 'admin' | 'kitchen';
  createdAt?: Date;
  updatedAt?: Date;
}

export interface IMenuItem {
  _id?: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  available: boolean;
  preparationTime: number;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface IOrderItem {
  menuItemId: string;
  quantity: number;
  price: number;
  specialInstructions?: string;
}

export interface IOrder {
  _id?: string;
  userId: string;
  items: IOrderItem[];
  totalPrice: number;
  status: 'pending' | 'confirmed' | 'preparing' | 'ready' | 'delivered' | 'cancelled';
  deliveryAddress: string;
  phone: string;
  paymentMethod: 'card' | 'cash';
  paymentStatus: 'pending' | 'completed' | 'failed';
  estimatedDeliveryTime: Date;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface IAuthResponse {
  token: string;
  user: Omit<IUser, 'password'>;
}
