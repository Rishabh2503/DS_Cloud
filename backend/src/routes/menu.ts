import { Router } from 'express';
import {
  getAllMenuItems,
  getMenuItemById,
  createMenuItem,
  updateMenuItem,
  deleteMenuItem,
} from '../controllers/menuController';
import { authenticate, authorize } from '../middleware/auth';

const router = Router();

// Public routes
router.get('/', getAllMenuItems);
router.get('/:id', getMenuItemById);

// Admin only routes
router.post('/', authenticate, authorize(['admin']), createMenuItem);
router.patch('/:id', authenticate, authorize(['admin']), updateMenuItem);
router.delete('/:id', authenticate, authorize(['admin']), deleteMenuItem);

export default router;
