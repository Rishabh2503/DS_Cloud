import jwt from 'jsonwebtoken';
import { config } from '../config/environment';

export interface ITokenPayload {
  userId: string;
  email: string;
  role: string;
}

export const generateToken = (payload: ITokenPayload): string => {
  return jwt.sign(payload, config.jwtSecret as string, {
    expiresIn: config.jwtExpire,
  } as any);
};

export const verifyToken = (token: string): ITokenPayload | null => {
  try {
    const decoded = jwt.verify(token, config.jwtSecret) as ITokenPayload;
    return decoded;
  } catch (error) {
    return null;
  }
};

export const decodeToken = (token: string): ITokenPayload | null => {
  try {
    return jwt.decode(token) as ITokenPayload;
  } catch (error) {
    return null;
  }
};
