import User from '../models/User';
import { generateToken } from '../utils/jwt';
import { ValidationError, ConflictError, UnauthorizedError } from '../utils/errors';
import { IUser, IAuthResponse } from '../types/index';

export class AuthService {
  async register(userData: IUser): Promise<IAuthResponse> {
    const { email, password } = userData;

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      throw new ConflictError('Email already registered');
    }

    // Validate password strength
    if (!password || password.length < 6) {
      throw new ValidationError('Password must be at least 6 characters long');
    }

    // Create new user
    const user = new User(userData);
    await user.save();

    const token = generateToken({
      userId: user._id?.toString() || '',
      email: user.email,
      role: user.role,
    });

    // Return user without password
    const userObj = user.toObject();
    delete (userObj as any).password;

    return {
      token,
      user: userObj as Omit<IUser, 'password'>,
    };
  }

  async login(email: string, password: string): Promise<IAuthResponse> {
    // Validate inputs
    if (!email || !password) {
      throw new ValidationError('Please provide email and password');
    }

    // Find user and include password field
    const user = await User.findOne({ email }).select('+password');
    if (!user) {
      throw new UnauthorizedError('Invalid credentials');
    }

    // Compare password
    const isPasswordValid = await user.comparePassword(password);
    if (!isPasswordValid) {
      throw new UnauthorizedError('Invalid credentials');
    }

    const token = generateToken({
      userId: user._id?.toString() || '',
      email: user.email,
      role: user.role,
    });

    // Return user without password
    const userObj = user.toObject();
    delete (userObj as any).password;

    return {
      token,
      user: userObj as Omit<IUser, 'password'>,
    };
  }

  async getProfile(userId: string): Promise<Omit<IUser, 'password'>> {
    const user = await User.findById(userId);
    if (!user) {
      throw new UnauthorizedError('User not found');
    }

    const userObj = user.toObject();
    delete (userObj as any).password;
    return userObj as Omit<IUser, 'password'>;
  }
}

export default new AuthService();
