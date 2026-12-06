export type Category = 'chocotones' | 'postres' | 'light';

export interface Product {
  id: string;
  name: string;
  category: Category;
  description: string;
  /** Bs. `null` = "Precio por confirmar". */
  price: number | null;
  size?: string;
  image: string;
  emoji?: string;
  tags?: ('navidad' | 'por-encargo' | 'nuevo')[];
  options?: { label: string; values: string[] }[];
  nutrition?: { protein: number; kcal: number };
  available: boolean;
}
