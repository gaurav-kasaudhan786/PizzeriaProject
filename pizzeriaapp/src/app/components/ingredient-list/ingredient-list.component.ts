import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Ingredient } from '../../models/ingredient.model';

@Component({
  selector: 'app-ingredient-list',
  imports: [CommonModule],
  templateUrl: './ingredient-list.component.html',
  styleUrl: './ingredient-list.component.css'
})
export class IngredientListComponent {
  @Input() ingredient!: Ingredient;
  @Input() isSelected: boolean = false;
  @Output() toggle = new EventEmitter<string>();

  onToggle() {
    this.toggle.emit(this.ingredient._id);
  }
}
