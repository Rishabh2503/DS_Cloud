import mongoose, { Schema, Document } from 'mongoose';
import { IMenuItem } from '../types/index';

interface IMenuItemDocument extends Omit<IMenuItem, '_id'>, Document {}

const menuItemSchema = new Schema<IMenuItemDocument>(
  {
    name: {
      type: String,
      required: [true, 'Please provide a menu item name'],
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Please provide a description'],
    },
    price: {
      type: Number,
      required: [true, 'Please provide a price'],
      min: 0,
    },
    category: {
      type: String,
      required: [true, 'Please provide a category'],
      enum: ['appetizers', 'mains', 'sides', 'desserts', 'beverages'],
    },
    image: {
      type: String,
      default: '',
    },
    available: {
      type: Boolean,
      default: true,
    },
    preparationTime: {
      type: Number,
      required: true,
      min: 5,
    },
  },
  { timestamps: true }
);

export default mongoose.model<IMenuItemDocument>('MenuItem', menuItemSchema);
