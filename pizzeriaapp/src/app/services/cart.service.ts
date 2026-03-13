import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map, switchMap } from 'rxjs/operators';
import { Cart, CartItem } from '../models/cart.model';
import { Pizza } from '../models/pizza.model';
import { Ingredient } from '../models/ingredient.model';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private apiUrl = 'http://localhost:5000/api/cart';

  constructor(private http: HttpClient) { }

  getCart(): Observable<Cart> {
    return this.http.get<any[]>(this.apiUrl).pipe(
      map(response => {
        const cartData = response && response.length > 0 ? response[0] : null;
        return this.mapToFrontendCart(cartData);
      })
    );
  }

  addToCart(pizzaId: string, quantity: number): Observable<Cart> {
    return this.http.post<any>(`${this.apiUrl}/add`, { pizzaId, quantity }).pipe(
      switchMap(() => this.getCart())
    );
  }

  addIngredient(cartItemId: string, ingredientId: string): Observable<Cart> {
    return this.http.post<any>(`${this.apiUrl}/add-ingredient`, { cartItemId, ingredientId }).pipe(
      switchMap(() => this.getCart())
    );
  }

  removeFromCart(cartItemId: string): Observable<Cart> {
    return this.http.delete<any>(`${this.apiUrl}/remove/${cartItemId}`).pipe(
      switchMap(() => this.getCart())
    );
  }

  private mapToFrontendCart(backendCart: any): Cart {
    if (!backendCart || !backendCart.items) {
      return { items: [], totalPrice: 0 };
    }
    
    let cartTotal = 0;
    const mappedItems: CartItem[] = backendCart.items.map((item: any) => {
      const mappedPizza = item.pizzaId || {} as Pizza;
      const mappedIngredients = (item.extraIngredients || []).map((ext: any) => ext.ingredientId || {} as Ingredient);
      const itemTotal = item.totalPrice || 0;
      cartTotal += itemTotal;
      
      return {
        _id: item._id,
        pizza: mappedPizza,
        quantity: item.quantity,
        ingredients: mappedIngredients,
        itemTotal: itemTotal
      };
    });

    return {
      _id: backendCart._id,
      items: mappedItems,
      totalPrice: cartTotal
    };
  }
}
