export interface IngredientShort {
  _id: string;
  name: string;
}

export interface Pizza {
  _id: string;
  name: string;
  description: string;
  type: 'veg' | 'non-veg';
  price: number;
  image: string;
  ingredients: IngredientShort[];
}
