// SIN USO: se conserva por si acaso. El catálogo real se genera desde catalogo/ (scripts/build-catalog.mjs).
import { Product } from '../models/product.model';

const ENC: Product['tags'] = ['navidad', 'por-encargo'];

export const PRODUCTS: Product[] = [
  // Chocotones
  { id: 'chocoton-mini', name: 'Chocotón Mini', category: 'chocotones', description: 'Pequeño y esponjoso, con chocolate y frutas confitadas.', price: 25, size: '150 g', image: 'img/chocoton-mini.webp', emoji: '🍫', tags: ENC, available: true },
  { id: 'chocoton-mediano', name: 'Chocotón Mediano', category: 'chocotones', description: 'El ideal para compartir en la mesa navideña.', price: 60, size: '600 g', image: 'img/chocoton-mediano.webp', emoji: '🍫', tags: ENC, available: true },
  { id: 'chocoton-grande', name: 'Chocotón Grande', category: 'chocotones', description: 'Para reuniones grandes, con todo el sabor de la Navidad.', price: 85, size: '800 g', image: 'img/chocoton-grande.webp', emoji: '🍫', tags: ENC, available: true },
  { id: 'pack-navideno', name: 'Pack Navideño', category: 'chocotones', description: '1 chocotón mini + 1 mediano en cajita cuadrada blanca y café con lazo.', price: 80, image: 'img/chocoton-pack-navideno.webp', emoji: '🎁', tags: ENC, options: [{ label: 'Lazo', values: ['Rojo', 'Verde'] }], available: true },
  // Postres clásicos (sin precio por ahora)
  { id: 'postre-limon', name: 'Limón', category: 'postres', description: 'Fresco, cremoso y con el toque justo de dulzura.', price: null, image: 'img/postre-limon.webp', emoji: '🍮', available: true },
  { id: 'postre-maracuya', name: 'Maracuyá', category: 'postres', description: 'Un toque de maracuyá para una frescura natural.', price: null, image: 'img/postre-maracuya.webp', emoji: '🍮', available: true },
  { id: 'postre-oreo', name: 'Chocolate Oreo', category: 'postres', description: 'Suave mousse sobre base de galleta de chocolate, decorado con Oreo.', price: null, image: 'img/postre-chocolate-oreo.webp', emoji: '🍮', available: true },
  { id: 'postre-fresa', name: 'Fresa con Chocolate', category: 'postres', description: 'Mousse de fresa sobre base de chocolate, con ralladura de chocolate negro.', price: null, image: 'img/postre-fresa-chocolate.webp', emoji: '🍮', available: true },
  { id: 'postre-arroz', name: 'Arroz con Leche', category: 'postres', description: 'Tradicional, cremoso y con el sabor de casa.', price: null, image: 'img/postre-arroz-con-leche.webp', emoji: '🍮', available: true },
  { id: 'alfajores', name: 'Alfajores', category: 'postres', description: 'Clásicos, suaves y rellenos de dulce de leche.', price: null, image: 'img/alfajores.webp', emoji: '🍪', available: true },
  // Línea Light (sin precio por ahora; propuesto en comentario)
  { id: 'light-limon', name: 'Mousse Light de Limón', category: 'light', description: 'Alto en proteína, sin azúcar refinada.', price: null /* propuesto 16 */, size: '180 g', image: 'img/light-mousse-limon.webp', emoji: '🥣', nutrition: { protein: 16, kcal: 170 }, available: true },
  { id: 'light-oats', name: 'Overnight Oats Proteico', category: 'light', description: 'Avena con proteína, ideal post entrenamiento.', price: null /* propuesto 17 */, size: '200 g', image: 'img/light-overnight-oats.webp', emoji: '🥣', nutrition: { protein: 18, kcal: 210 }, available: true },
  { id: 'light-frutilla', name: 'Mousse Proteico de Frutilla', category: 'light', description: 'Ingredientes naturales y mucha proteína.', price: null /* propuesto 18 */, size: '190 g', image: 'img/light-mousse-frutilla.webp', emoji: '🥣', nutrition: { protein: 20, kcal: 180 }, available: true },
  { id: 'light-chocolate', name: 'Mousse Proteico de Chocolate', category: 'light', description: 'Chocolate intenso sin azúcar refinada.', price: null /* propuesto 18 */, size: '180 g', image: 'img/light-mousse-chocolate.webp', emoji: '🥣', nutrition: { protein: 19, kcal: 190 }, available: true },
  { id: 'light-pancakes', name: 'Pancakes Proteicos', category: 'light', description: 'Esponjosos, con 24 g de proteína.', price: null /* propuesto 20 */, size: '220 g', image: 'img/light-pancakes.webp', emoji: '🥞', nutrition: { protein: 24, kcal: 250 }, available: true },
];
