import { Router } from 'express';
import {
  createOrder,
  getUserOrders,
  getOrderById,
  updateOrderStatus,
  cancelOrder,
} from '../controllers/orderController';
import { authenticate, authorize } from '../middleware/auth';

const router = Router();

// Protected routes (customer)
router.post('/', authenticate, createOrder);
router.get('/', authenticate, getUserOrders);
router.get('/:id', authenticate, getOrderById);
router.delete('/:id', authenticate, cancelOrder);

// Admin routes
router.patch('/:id/status', authenticate, authorize(['admin']), updateOrderStatus);

export default router;
