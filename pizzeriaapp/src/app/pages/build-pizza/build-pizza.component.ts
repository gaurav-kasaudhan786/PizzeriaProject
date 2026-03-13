import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IngredientService } from '../../services/ingredient.service';
import { CartService } from '../../services/cart.service';
import { Ingredient } from '../../models/ingredient.model';
import { Cart } from '../../models/cart.model';
import { IngredientListComponent } from '../../components/ingredient-list/ingredient-list.component';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-build-pizza',
  imports: [CommonModule, IngredientListComponent, FormsModule],
  templateUrl: './build-pizza.component.html',
  styleUrl: './build-pizza.component.css'
})
export class BuildPizzaComponent implements OnInit {
  ingredients: Ingredient[] = [];
  cart: Cart | null = null;
  selectedCartItemId: string = '';
  loading = true;
  error = '';
  successMessage = '';

  constructor(
    private ingredientService: IngredientService,
    private cartService: CartService,
    public router: Router
  ) {}

  ngOnInit(): void {
    this.loadData();
  }

  loadData(): void {
    this.ingredientService.getIngredients().subscribe({
      next: (data) => {
        this.ingredients = data;
        this.loadCart();
      },
      error: (err) => {
        this.error = 'Failed to load ingredients.';
        this.loading = false;
        console.error(err);
      }
    });
  }

  loadCart(): void {
    this.cartService.getCart().subscribe({
      next: (data) => {
        this.cart = data;
        if (this.cart && this.cart.items.length > 0) {
          this.selectedCartItemId = this.cart.items[0]._id;
        }
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Failed to load cart. Make sure you have added a pizza first.';
        this.loading = false;
        console.error(err);
      }
    });
  }

  onToggleIngredient(ingredientId: string): void {
    if (!this.selectedCartItemId) {
      alert('Please select a pizza from your cart first!');
      return;
    }

    this.cartService.addIngredient(this.selectedCartItemId, ingredientId).subscribe({
      next: (updatedCart) => {
        this.cart = updatedCart;
        this.successMessage = 'Ingredient added successfully!';
        setTimeout(() => this.successMessage = '', 3000);
      },
      error: (err) => {
        console.error('Failed to update ingredient', err);
        alert('Failed to update ingredient.');
      }
    });
  }

  isSelected(ingredientId: string): boolean {
    if (!this.cart || !this.selectedCartItemId) return false;
    
    const selectedItem = this.cart.items.find(item => item._id === this.selectedCartItemId);
    if (!selectedItem) return false;

    return selectedItem.ingredients.some(ing => ing._id === ingredientId);
  }
}
