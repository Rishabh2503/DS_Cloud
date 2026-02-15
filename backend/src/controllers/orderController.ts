import { Response } from 'express';
import { asyncHandler, AuthRequest } from '../middleware/index';
import Order from '../models/Order';
import MenuItem from '../models/MenuItem';
import { ValidationError, NotFoundError } from '../utils/errors';

export const createOrder = asyncHandler(async (req: AuthRequest, res: Response) => {
  const { items, deliveryAddress, phone, paymentMethod } = req.body;

  // Validate items
  if (!items || items.length === 0) {
    throw new ValidationError('Order must contain at least one item');
  }

  let totalPrice = 0;
  const estimatedTime = new Date();
  let maxPrep = 0;

  // Validate menu items and calculate total
  for (const item of items) {
    const menuItem = await MenuItem.findById(item.menuItemId);
    if (!menuItem) {
      throw new NotFoundError(`Menu item ${item.menuItemId} not found`);
    }
    if (!menuItem.available) {
      throw new ValidationError(`${menuItem.name} is not available`);
    }

    totalPrice += menuItem.price * item.quantity;
    maxPrep = Math.max(maxPrep, menuItem.preparationTime);
  }

  estimatedTime.setMinutes(estimatedTime.getMinutes() + maxPrep + 30);

  const order = new Order({
    userId: req.userId,
    items,
    totalPrice,
    deliveryAddress,
    phone,
    paymentMethod,
    paymentStatus: paymentMethod === 'card' ? 'pending' : 'completed',
    estimatedDeliveryTime: estimatedTime,
  });

  await order.save();

  res.status(201).json({
    success: true,
    message: 'Order created successfully',
    data: order,
  });
});

export const getUserOrders = asyncHandler(async (req: AuthRequest, res: Response) => {
  const orders = await Order.find({ userId: req.userId })
    .populate('items.menuItemId')
    .sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    count: orders.length,
    data: orders,
  });
});

export const getOrderById = asyncHandler(async (req: AuthRequest, res: Response) => {
  const { id } = req.params;
  const order = await Order.findOne({
    _id: id,
    userId: req.userId,
  }).populate('items.menuItemId');

  if (!order) {
    throw new NotFoundError('Order not found');
  }

  res.status(200).json({
    success: true,
    data: order,
  });
});

export const updateOrderStatus = asyncHandler(async (req: AuthRequest, res: Response) => {
  const { id } = req.params;
  const { status } = req.body;

  const validStatuses = ['pending', 'confirmed', 'preparing', 'ready', 'delivered', 'cancelled'];
  if (!validStatuses.includes(status)) {
    throw new ValidationError('Invalid status');
  }

  const order = await Order.findByIdAndUpdate(id, { status }, { new: true });

  if (!order) {
    throw new NotFoundError('Order not found');
  }

  res.status(200).json({
    success: true,
    message: 'Order status updated',
    data: order,
  });
});

export const cancelOrder = asyncHandler(async (req: AuthRequest, res: Response) => {
  const { id } = req.params;
  const order = await Order.findOne({ _id: id, userId: req.userId });

  if (!order) {
    throw new NotFoundError('Order not found');
  }

  if (order.status !== 'pending') {
    throw new ValidationError('Can only cancel pending orders');
  }

  order.status = 'cancelled';
  await order.save();

  res.status(200).json({
    success: true,
    message: 'Order cancelled',
    data: order,
  });
});
