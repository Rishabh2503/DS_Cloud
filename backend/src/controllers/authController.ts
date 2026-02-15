import { Response } from 'express';
import { asyncHandler, AuthRequest } from '../middleware/index';
import authService from '../services/authService';
import { IUser } from '../types/index';

export const register = asyncHandler(async (req: AuthRequest, res: Response) => {
  const userData: IUser = req.body;
  const result = await authService.register(userData);

  res.status(201).json({
    success: true,
    message: 'User registered successfully',
    data: result,
  });
});

export const login = asyncHandler(async (req: AuthRequest, res: Response) => {
  const { email, password } = req.body;
  const result = await authService.login(email, password);

  res.status(200).json({
    success: true,
    message: 'Login successful',
    data: result,
  });
});

export const getProfile = asyncHandler(async (req: AuthRequest, res: Response) => {
  const userId = req.userId;
  const user = await authService.getProfile(userId!);

  res.status(200).json({
    success: true,
    data: user,
  });
});
