// Valores fijos: un union type evita errores como "adventure" o "Aventura" en los datos
export type Category = 'Adventure' | 'Culture' | 'Food' | 'Wellness' | 'Nature';

export const CATEGORIES: Category[] = ['Adventure', 'Culture', 'Food', 'Wellness', 'Nature'];

export interface Experience {
  id: string;            
  title: string;
  description: string;
  category: Category;
  destination: {
    city: string;
    country: string;     
  };
  price: number;         
  rating: number;        
  imageUrl: string;
}