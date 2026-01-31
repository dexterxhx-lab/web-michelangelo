import { Product, Category } from '@/types';

export const categories: Category[] = [
  {
    id: 'menu-ejecutivo',
    name: 'Menú Ejecutivo',
    icon: '🍽️',
    description: 'Platos completos con sopa, arroz, ensalada y granos'
  },
  {
    id: 'asados',
    name: 'Asados',
    icon: '🥩',
    description: 'Carnes a la plancha con guarniciones'
  },
  {
    id: 'entradas',
    name: 'Entradas',
    icon: '🍤',
    description: 'Aperitivos para compartir'
  },
  {
    id: 'lasagna',
    name: 'Lasagna',
    icon: '🧀',
    description: 'Lasagnas gratinadas con recetas caseras'
  },
  {
    id: 'pastas',
    name: 'Pastas',
    icon: '🍝',
    description: 'Pastas frescas con salsas especiales'
  },
  {
    id: 'pizzas-tradicionales',
    name: 'Pizzas Tradicionales',
    icon: '🍕',
    description: 'Clásicas pizzas artesanales'
  },
  {
    id: 'pizzas-especiales',
    name: 'Pizzas Especiales',
    icon: '⭐',
    description: 'Creaciones exclusivas de la casa'
  },
  {
    id: 'bordes',
    name: 'Bordes Rellenos',
    icon: '🥖',
    description: 'Complementos para tus pizzas'
  },
  {
    id: 'bebidas',
    name: 'Bebidas',
    icon: '🍹',
    description: 'Refrescos, cócteles y más'
  }
];

export const products: Product[] = [
  // MENÚ EJECUTIVO
  {
    id: 'menu-pechuga-grille',
    name: 'Pechuga al Grille / Champiñones',
    description: 'Pechuga jugosa acompañada con arroz, ensalada fresca, granos y sopa del día',
    sizes: [{ size: 'unico', price: 25000 }],
    image: '/images/menu-ejecutivo/pechuga-grille.jpg',
    category: 'menu-ejecutivo',
    ingredients: ['Pechuga de pollo', 'Champiñones', 'Arroz', 'Ensalada', 'Granos', 'Sopa'],
    popular: true
  },
  {
    id: 'menu-carne-encebollada',
    name: 'Carne Encebollada',
    description: 'Carne tierna con cebolla caramelizada, arroz, ensalada, granos y sopa',
    sizes: [{ size: 'unico', price: 25000 }],
    image: '/images/menu-ejecutivo/carne-encebollada.jpg',
    category: 'menu-ejecutivo',
    ingredients: ['Carne de res', 'Cebolla', 'Arroz', 'Ensalada', 'Granos', 'Sopa']
  },
  {
    id: 'menu-mojarra-roja',
    name: 'Mojarra Roja',
    description: 'Mojarra frita acompañada con arroz con coco, ensalada, patacones y sopa',
    sizes: [{ size: 'unico', price: 35000 }],
    image: '/images/menu-ejecutivo/mojarra-roja.jpg',
    category: 'menu-ejecutivo',
    ingredients: ['Mojarra', 'Arroz con coco', 'Ensalada', 'Patacones', 'Sopa'],
    popular: true
  },

  // ASADOS
  {
    id: 'asado-cerdo',
    name: 'Cerdo a la Plancha',
    description: 'Carne de cerdo jugosa a la plancha con papas al vapor y ensalada fresca',
    sizes: [{ size: 'unico', price: 35000 }],
    image: '/images/asados/cerdo.jpg',
    category: 'asados',
    ingredients: ['Cerdo', 'Papas al vapor', 'Ensalada']
  },
  {
    id: 'asado-carne',
    name: 'Carne a la Plancha',
    description: 'Carne de res término al gusto con papas al vapor y ensalada',
    sizes: [{ size: 'unico', price: 35000 }],
    image: '/images/asados/carne.jpg',
    category: 'asados',
    ingredients: ['Carne de res', 'Papas al vapor', 'Ensalada'],
    popular: true
  },
  {
    id: 'asado-pollo',
    name: 'Pollo a la Plancha',
    description: 'Pechuga de pollo a la plancha con papas al vapor y ensalada',
    sizes: [{ size: 'unico', price: 35000 }],
    image: '/images/asados/pollo.jpg',
    category: 'asados',
    ingredients: ['Pollo', 'Papas al vapor', 'Ensalada']
  },

  // ENTRADAS
  {
    id: 'entrada-coctel-camarones',
    name: 'Cóctel de Camarones',
    description: 'Camarones frescos en salsa especial acompañados con chips de plátano',
    sizes: [{ size: 'unico', price: 25000 }],
    image: '/images/entradas/coctel-camarones.jpg',
    category: 'entradas',
    ingredients: ['Camarones', 'Salsa especial', 'Chips de plátano'],
    popular: true
  },
  {
    id: 'entrada-deditos-queso',
    name: 'Deditos de Queso y Bocadillo',
    description: 'Crujientes deditos rellenos de queso y bocadillo',
    sizes: [{ size: 'unico', price: 12000 }],
    image: '/images/entradas/deditos-queso.jpg',
    category: 'entradas',
    ingredients: ['Queso', 'Bocadillo', 'Masa crujiente']
  },

  // LASAGNA
  {
    id: 'lasagna-carne',
    name: 'Lasagna de Carne',
    description: 'Capas de pasta con salsa de carne molida y queso gratinado',
    sizes: [{ size: 'unico', price: 35000 }],
    image: '/images/lasagna/carne.jpg',
    category: 'lasagna',
    ingredients: ['Pasta', 'Carne molida', 'Salsa de tomate', 'Queso mozarella'],
    popular: true
  },
  {
    id: 'lasagna-pollo',
    name: 'Lasagna de Pollo',
    description: 'Lasagna con pollo desmechado y queso gratinado',
    sizes: [{ size: 'unico', price: 35000 }],
    image: '/images/lasagna/pollo.jpg',
    category: 'lasagna',
    ingredients: ['Pasta', 'Pollo desmechado', 'Salsa bechamel', 'Queso']
  },
  {
    id: 'lasagna-mixta',
    name: 'Lasagna Mixta',
    description: 'Combinación perfecta de carne y pollo con queso gratinado',
    sizes: [{ size: 'unico', price: 35000 }],
    image: '/images/lasagna/mixta.jpg',
    category: 'lasagna',
    ingredients: ['Pasta', 'Carne', 'Pollo', 'Queso mozarella']
  },

  // PASTAS
  {
    id: 'pasta-carbonara',
    name: 'Pasta a la Carbonara',
    description: 'Pasta cremosa con salsa blanca y tocineta crujiente',
    sizes: [{ size: 'unico', price: 30000 }],
    image: '/images/pastas/carbonara.jpg',
    category: 'pastas',
    ingredients: ['Pasta', 'Salsa blanca', 'Tocineta', 'Parmesano'],
    popular: true
  },
  {
    id: 'pasta-camarones',
    name: 'Pasta con Camarones',
    description: 'Pasta en salsa especial con camarones salteados',
    sizes: [{ size: 'unico', price: 35000 }],
    image: '/images/pastas/camarones.jpg',
    category: 'pastas',
    ingredients: ['Pasta', 'Camarones', 'Salsa especial', 'Ajo'],
    popular: true
  },

  // PIZZAS TRADICIONALES
  {
    id: 'pizza-jamon-queso',
    name: 'Jamón y Queso',
    description: 'Clásica pizza con jamón y abundante queso mozarella',
    sizes: [
      { size: 'small', price: 32500 },
      { size: 'large', price: 56500 }
    ],
    image: '/images/pizzas-tradicionales/jamon-queso.jpg',
    category: 'pizzas-tradicionales',
    ingredients: ['Jamón', 'Queso mozarella', 'Salsa de tomate']
  },
  {
    id: 'pizza-pepperoni',
    name: 'Pepperoni',
    description: 'Pizza con rodajas de pepperoni y queso mozarella',
    sizes: [
      { size: 'small', price: 36000 },
      { size: 'large', price: 66000 }
    ],
    image: '/images/pizzas-tradicionales/pepperoni.jpg',
    category: 'pizzas-tradicionales',
    ingredients: ['Pepperoni', 'Queso mozarella', 'Salsa de tomate'],
    popular: true
  },
  {
    id: 'pizza-maiz-tocineta',
    name: 'Maíz Tocineta',
    description: 'Pizza con maíz dulce, tocineta crujiente y queso',
    sizes: [
      { size: 'small', price: 39000 },
      { size: 'large', price: 65000 }
    ],
    image: '/images/pizzas-tradicionales/maiz-tocineta.jpg',
    category: 'pizzas-tradicionales',
    ingredients: ['Maíz', 'Tocineta', 'Queso mozarella']
  },
  {
    id: 'pizza-pollo-vegetales',
    name: 'Pollo Vegetales',
    description: 'Pizza con pollo, champiñones, pimentón, cebolla y maíz',
    sizes: [
      { size: 'small', price: 41000 },
      { size: 'large', price: 68000 }
    ],
    image: '/images/pizzas-tradicionales/pollo-vegetales.jpg',
    category: 'pizzas-tradicionales',
    ingredients: ['Pollo', 'Champiñones', 'Pimentón', 'Cebolla', 'Maíz']
  },
  {
    id: 'pizza-hawaiana',
    name: 'Hawaiana',
    description: 'La clásica combinación de jamón, piña y queso',
    sizes: [
      { size: 'small', price: 33500 },
      { size: 'large', price: 54500 }
    ],
    image: '/images/pizzas-tradicionales/hawaiana.jpg',
    category: 'pizzas-tradicionales',
    ingredients: ['Jamón', 'Piña', 'Queso mozarella']
  },
  {
    id: 'pizza-bocadillo-queso',
    name: 'Bocadillo Queso',
    description: 'Única combinación de bocadillo y queso mozarella',
    sizes: [
      { size: 'small', price: 30000 },
      { size: 'large', price: 51000 }
    ],
    image: '/images/pizzas-tradicionales/bocadillo-queso.jpg',
    category: 'pizzas-tradicionales',
    ingredients: ['Bocadillo', 'Queso mozarella']
  },
  {
    id: 'pizza-pollo-champinones',
    name: 'Pollo Champiñones',
    description: 'Pizza con pollo tierno y champiñones frescos',
    sizes: [
      { size: 'small', price: 39000 },
      { size: 'large', price: 67000 }
    ],
    image: '/images/pizzas-tradicionales/pollo-champinones.jpg',
    category: 'pizzas-tradicionales',
    ingredients: ['Pollo', 'Champiñones', 'Queso mozarella']
  },
  {
    id: 'pizza-pollo-cabano',
    name: 'Pollo Cabano',
    description: 'Pizza con pollo y rodajas de cabano',
    sizes: [
      { size: 'small', price: 41000 },
      { size: 'large', price: 68000 }
    ],
    image: '/images/pizzas-tradicionales/pollo-cabano.jpg',
    category: 'pizzas-tradicionales',
    ingredients: ['Pollo', 'Cabano', 'Queso mozarella']
  },
  {
    id: 'pizza-hawaiana-especial',
    name: 'Hawaiana Especial',
    description: 'Hawaiana mejorada con jamón, tocineta, piña y queso',
    sizes: [
      { size: 'small', price: 35000 },
      { size: 'large', price: 65000 }
    ],
    image: '/images/pizzas-tradicionales/hawaiana-especial.jpg',
    category: 'pizzas-tradicionales',
    ingredients: ['Jamón', 'Tocineta', 'Piña', 'Queso mozarella']
  },
  {
    id: 'pizza-pepperoni-jamon-cabano',
    name: 'Pepperoni Jamón Cabano',
    description: 'Triple carne: pepperoni, jamón y cabano',
    sizes: [
      { size: 'small', price: 40000 },
      { size: 'large', price: 69000 }
    ],
    image: '/images/pizzas-tradicionales/pepperoni-jamon-cabano.jpg',
    category: 'pizzas-tradicionales',
    ingredients: ['Pepperoni', 'Jamón', 'Cabano', 'Queso mozarella']
  },
  {
    id: 'pizza-pollo-chorizo',
    name: 'Pollo Chorizo',
    description: 'Pizza con pollo y chorizo especiado',
    sizes: [
      { size: 'small', price: 39000 },
      { size: 'large', price: 67000 }
    ],
    image: '/images/pizzas-tradicionales/pollo-chorizo.jpg',
    category: 'pizzas-tradicionales',
    ingredients: ['Pollo', 'Chorizo', 'Queso mozarella']
  },

  // PIZZAS ESPECIALES (Tortugas Ninja themed!)
  {
    id: 'pizza-april-oneil',
    name: "April O'Neil",
    description: 'Pizza de mariscos con camarones, pulpo, mejillones, pimentones y cebolla',
    sizes: [
      { size: 'small', price: 52000 },
      { size: 'large', price: 91000 }
    ],
    image: '/images/pizzas-especiales/april-oneil.jpg',
    category: 'pizzas-especiales',
    ingredients: ['Camarones', 'Pulpo', 'Mejillones', 'Pimentón', 'Cebolla'],
    popular: true
  },
  {
    id: 'pizza-maestro-splinter',
    name: 'Maestro Splinter',
    description: 'Camarones al ajillo con tocineta, cebolla y champiñones',
    sizes: [
      { size: 'small', price: 51000 },
      { size: 'large', price: 88000 }
    ],
    image: '/images/pizzas-especiales/maestro-splinter.jpg',
    category: 'pizzas-especiales',
    ingredients: ['Camarones al ajillo', 'Tocineta', 'Cebolla', 'Champiñones'],
    popular: true
  },
  {
    id: 'pizza-kawabonga',
    name: 'Kawabonga',
    description: 'Cebolla caramelizada al vino tinto con tocineta crujiente',
    sizes: [
      { size: 'small', price: 43500 },
      { size: 'large', price: 78000 }
    ],
    image: '/images/pizzas-especiales/kawabonga.jpg',
    category: 'pizzas-especiales',
    ingredients: ['Cebolla caramelizada', 'Vino tinto', 'Tocineta']
  },
  {
    id: 'pizza-nueva-york',
    name: 'Nueva York',
    description: 'Pollo en salsa BBQ con pimentón, maíz y cebolla',
    sizes: [
      { size: 'small', price: 43500 },
      { size: 'large', price: 78000 }
    ],
    image: '/images/pizzas-especiales/nueva-york.jpg',
    category: 'pizzas-especiales',
    ingredients: ['Pollo BBQ', 'Pimentón', 'Maíz', 'Cebolla']
  },
  {
    id: 'pizza-anashi',
    name: 'Anashi',
    description: 'Carne molida con tomate, cebolla, maíz, nachos y jalapeños',
    sizes: [
      { size: 'small', price: 45000 },
      { size: 'large', price: 75000 }
    ],
    image: '/images/pizzas-especiales/anashi.jpg',
    category: 'pizzas-especiales',
    ingredients: ['Carne molida', 'Tomate', 'Cebolla', 'Maíz', 'Nachos', 'Jalapeño'],
    spicy: true
  },
  {
    id: 'pizza-casey-jones',
    name: 'Casey Jones',
    description: 'Pollo y chorizo en salsa ranch con orégano y parmesano',
    sizes: [
      { size: 'small', price: 47000 },
      { size: 'large', price: 82000 }
    ],
    image: '/images/pizzas-especiales/casey-jones.jpg',
    category: 'pizzas-especiales',
    ingredients: ['Pollo', 'Chorizo', 'Salsa ranch', 'Orégano', 'Parmesano']
  },
  {
    id: 'pizza-leonardo',
    name: 'Leonardo',
    description: 'Cerdo en salsa BBQ con cabano y maíz',
    sizes: [
      { size: 'small', price: 43500 },
      { size: 'large', price: 86000 }
    ],
    image: '/images/pizzas-especiales/leonardo.jpg',
    category: 'pizzas-especiales',
    ingredients: ['Cerdo BBQ', 'Cabano', 'Maíz']
  },
  {
    id: 'pizza-rafael',
    name: 'Rafael',
    description: 'Festival de carnes: pepperoni, tocineta, jamón, cabano y pollo',
    sizes: [
      { size: 'small', price: 50000 },
      { size: 'large', price: 83000 }
    ],
    image: '/images/pizzas-especiales/rafael.jpg',
    category: 'pizzas-especiales',
    ingredients: ['Pepperoni', 'Tocineta', 'Jamón', 'Cabano', 'Pollo'],
    popular: true
  },
  {
    id: 'pizza-donatello',
    name: 'Donatello',
    description: 'Cuatro quesos: azul, parmesano, tilsit y mozarella',
    sizes: [
      { size: 'small', price: 43500 },
      { size: 'large', price: 71500 }
    ],
    image: '/images/pizzas-especiales/donatello.jpg',
    category: 'pizzas-especiales',
    ingredients: ['Queso azul', 'Parmesano', 'Tilsit', 'Mozarella'],
    vegetarian: true
  },
  {
    id: 'pizza-michelangelo',
    name: 'Michelangelo',
    description: 'La súper especial: pepperoni, tocineta, cabano, jamón, pollo y pimentón',
    sizes: [
      { size: 'small', price: 50000 },
      { size: 'large', price: 90000 }
    ],
    image: '/images/pizzas-especiales/michelangelo.jpg',
    category: 'pizzas-especiales',
    ingredients: ['Pepperoni', 'Tocineta', 'Cabano', 'Jamón', 'Pollo', 'Pimentón'],
    popular: true
  },

  // BORDES
  {
    id: 'borde-queso',
    name: 'Borde de Queso',
    description: 'Borde relleno de queso derretido',
    sizes: [
      { size: 'small', price: 14000 },
      { size: 'large', price: 16000 }
    ],
    image: '/images/bordes/queso.jpg',
    category: 'bordes',
    ingredients: ['Queso mozarella']
  },
  {
    id: 'borde-queso-bocadillo',
    name: 'Borde Queso + Bocadillo',
    description: 'Borde mixto con queso y bocadillo',
    sizes: [
      { size: 'small', price: 15000 },
      { size: 'large', price: 17000 }
    ],
    image: '/images/bordes/queso-bocadillo.jpg',
    category: 'bordes',
    ingredients: ['Queso', 'Bocadillo']
  },

  // BEBIDAS
  {
    id: 'bebida-limonada-natural',
    name: 'Limonada Natural',
    description: 'Refrescante limonada natural',
    sizes: [{ size: 'unico', price: 10000 }],
    image: '/images/bebidas/limonada-natural.jpg',
    category: 'bebidas',
    ingredients: ['Limón', 'Agua', 'Azúcar']
  },
  {
    id: 'bebida-limonada-cerezada',
    name: 'Limonada de Cerezada',
    description: 'Limonada con toque de cereza',
    sizes: [{ size: 'unico', price: 12000 }],
    image: '/images/bebidas/limonada-cerezada.jpg',
    category: 'bebidas',
    ingredients: ['Limón', 'Cerezada', 'Hielo']
  },
  {
    id: 'bebida-michelada',
    name: 'Michelada',
    description: 'Cerveza preparada con limón y especias',
    sizes: [{ size: 'unico', price: 14000 }],
    image: '/images/bebidas/michelada.jpg',
    category: 'bebidas',
    ingredients: ['Cerveza', 'Limón', 'Sal', 'Especias'],
    popular: true
  },
  {
    id: 'bebida-mojito-clasico',
    name: 'Mojito Clásico',
    description: 'Refrescante mojito con hierbabuena',
    sizes: [{ size: 'unico', price: 25000 }],
    image: '/images/bebidas/mojito.jpg',
    category: 'bebidas',
    ingredients: ['Ron', 'Hierbabuena', 'Limón', 'Soda']
  }
];
