import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PizzaService } from '../../services/pizza.service';
import { CartService } from '../../services/cart.service';
import { Pizza } from '../../models/pizza.model';
import { PizzaCardComponent } from '../../components/pizza-card/pizza-card.component';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-order-pizza',
  imports: [CommonModule, PizzaCardComponent, RouterLink],
  templateUrl: './order-pizza.component.html',
  styleUrl: './order-pizza.component.css'
})
export class OrderPizzaComponent implements OnInit {
  pizzas: Pizza[] = [];
  loading = true;
  error = '';
  successMessage = '';

  constructor(
    private pizzaService: PizzaService,
    private cartService: CartService
  ) {}

  ngOnInit(): void {
    this.loadPizzas();
  }

  loadPizzas(): void {
    this.pizzaService.getPizzas().subscribe({
      next: (data) => {
        this.pizzas = data;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Failed to load pizzas. Please try again later.';
        this.loading = false;
        console.error(err);
      }
    });
  }

  onAddToCart(pizzaId: string): void {
    this.cartService.addToCart(pizzaId, 1).subscribe({
      next: () => {
        this.successMessage = 'Pizza added to cart successfully!';
        setTimeout(() => this.successMessage = '', 3000);
      },
      error: (err) => {
        console.error('Failed to add to cart', err);
        alert('Failed to add pizza to cart.');
      }
    });
  }
}
