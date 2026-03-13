import { Pizza } from './pizza.model';
import { Ingredient } from './ingredient.model';

export interface CartItem {
  _id: string;
  pizza: Pizza;
  quantity: number;
  ingredients: Ingredient[];
  itemTotal: number;
}

export interface Cart {
  _id?: string;
  items: CartItem[];
  totalPrice: number;
}
