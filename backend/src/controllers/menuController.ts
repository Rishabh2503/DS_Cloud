import { Response } from 'express';
import { asyncHandler, AuthRequest } from '../middleware/index';
import MenuItem from '../models/MenuItem';

export const getAllMenuItems = asyncHandler(async (req: AuthRequest, res: Response) => {
  const { category } = req.query;

  const filter = category ? { category, available: true } : { available: true };
  const items = await MenuItem.find(filter).sort({ category: 1, name: 1 });

  res.status(200).json({
    success: true,
    count: items.length,
    data: items,
  });
});

export const getMenuItemById = asyncHandler(async (req: AuthRequest, res: Response) => {
  const { id } = req.params;
  const item = await MenuItem.findById(id);

  if (!item) {
    res.status(404).json({
      success: false,
      message: 'Menu item not found',
    });
    return;
  }

  res.status(200).json({
    success: true,
    data: item,
  });
});

export const createMenuItem = asyncHandler(async (req: AuthRequest, res: Response) => {
  const item = new MenuItem(req.body);
  await item.save();

  res.status(201).json({
    success: true,
    message: 'Menu item created',
    data: item,
  });
});

export const updateMenuItem = asyncHandler(async (req: AuthRequest, res: Response) => {
  const { id } = req.params;
  const item = await MenuItem.findByIdAndUpdate(id, req.body, { new: true });

  if (!item) {
    res.status(404).json({
      success: false,
      message: 'Menu item not found',
    });
    return;
  }

  res.status(200).json({
    success: true,
    message: 'Menu item updated',
    data: item,
  });
});

export const deleteMenuItem = asyncHandler(async (req: AuthRequest, res: Response) => {
  const { id } = req.params;
  const item = await MenuItem.findByIdAndDelete(id);

  if (!item) {
    res.status(404).json({
      success: false,
      message: 'Menu item not found',
    });
    return;
  }

  res.status(200).json({
    success: true,
    message: 'Menu item deleted',
  });
});
