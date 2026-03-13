import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartItem } from '../../models/cart.model';

@Component({
  selector: 'app-cart-item',
  imports: [CommonModule],
  templateUrl: './cart-item.component.html',
  styleUrl: './cart-item.component.css'
})
export class CartItemComponent {
  @Input() item!: CartItem;
  @Output() customize = new EventEmitter<string>();
  @Output() remove = new EventEmitter<string>();

  onCustomize() {
    this.customize.emit(this.item._id);
  }

  onRemove() {
    this.remove.emit(this.item._id);
  }
}
