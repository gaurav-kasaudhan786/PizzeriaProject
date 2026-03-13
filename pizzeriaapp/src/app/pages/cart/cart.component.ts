import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartService } from '../../services/cart.service';
import { Cart } from '../../models/cart.model';
import { CartItemComponent } from '../../components/cart-item/cart-item.component';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-cart',
  imports: [CommonModule, CartItemComponent, RouterLink],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.css'
})
export class CartComponent implements OnInit {
  cart: Cart | null = null;
  loading = true;
  error = '';
  isCheckingOut = false;

  constructor(
    private cartService: CartService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadCart();
  }

  loadCart(): void {
    this.cartService.getCart().subscribe({
      next: (data) => {
        this.cart = data;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Failed to load cart. Please try again later.';
        this.loading = false;
        console.error(err);
      }
    });
  }

  onCustomize(cartItemId: string): void {
    this.router.navigate(['/build-pizza']);
  }

  onRemove(cartItemId: string): void {
    this.loading = true;
    this.cartService.removeFromCart(cartItemId).subscribe({
      next: (data) => {
        this.cart = data;
        this.loading = false;
      },
      error: (err) => {
        console.error('Failed to remove item', err);
        alert('Failed to remove item from cart.');
        this.loading = false;
      }
    });
  }

  checkout(): void {
    this.isCheckingOut = true;
    setTimeout(() => {
      alert('Order Placed Successfully! Your delicious pizza is on its way.');
      this.isCheckingOut = false;
      this.router.navigate(['/']);
    }, 2000);
  }
}
