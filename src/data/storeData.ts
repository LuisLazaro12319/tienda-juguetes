export type CategoryId = 'todo' | 'toystory' | 'marvel' | 'kpop' | 'armables' | 'peluches' | 'regalos';

export interface ColorVariant {
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  name: string;
  subtitle: string;
  category: Exclude<CategoryId, 'todo'>;
  tags: CategoryId[];
  price: number;
  oldPrice?: number;
  badge?: string;
  badgeTone?: 'red' | 'green' | 'gold';
  image: string;
  editions: string[];
  colors: ColorVariant[];
  ageLabel: string;
  description: string;
  rating: string;
}

export interface BagItem {
  key: string;
  product: Product;
  edition: string;
  colorName: string;
  quantity: number;
  giftWrap: boolean;
}

export const FREE_SHIPPING_THRESHOLD = 65000;
export const HOLIDAY_COUPON_CODE = 'NAVIDAD15';
export const HOLIDAY_DISCOUNT_RATE = 0.15;

export const CATEGORIES: Array<{ id: CategoryId; label: string }> = [
  { id: 'todo', label: 'Todo Juguetes' },
  { id: 'toystory', label: 'Toy Story' },
  { id: 'marvel', label: 'Marvel & Héroes' },
  { id: 'kpop', label: 'K-Pop & Kawaii' },
  { id: 'armables', label: 'Armables & Robots' },
  { id: 'peluches', label: 'Peluches' },
  { id: 'regalos', label: 'Packs Regalo' },
];

export const PRODUCTS: Product[] = [
  {
    id: 'spider-hero-deluxe',
    name: 'Figura Spider-Hero Articulada',
    subtitle: 'Trío rojo & azul posable + base',
    category: 'marvel',
    tags: ['todo', 'marvel', 'regalos'],
    price: 38900,
    oldPrice: 48000,
    badge: '-19%',
    badgeTone: 'red',
    image: 'images/spiderman.webp',
    editions: ['Estándar', 'Deluxe', 'Pack x2'],
    colors: [
      { name: 'Rojo & Azul', hex: '#DC2626' },
      { name: 'Iron Dorado', hex: '#D97706' },
      { name: 'Traje Negro', hex: '#18181B' },
    ],
    ageLabel: '+6 años / Colección',
    description:
      'Figura de superhéroe armable y posable en más de 100 posiciones, ideal para jugar, coleccionar y exhibir. El regalo número 1 para fans de los héroes.',
    rating: '5.0',
  },
  {
    id: 'kpop-lightstick-pack',
    name: 'Lightstick K-Pop LED + Photocards',
    subtitle: 'Luz LED cálida + 8 cards holográficas',
    category: 'kpop',
    tags: ['todo', 'kpop', 'regalos'],
    price: 44900,
    oldPrice: 55000,
    badge: 'FUROR K-POP',
    badgeTone: 'green',
    image: 'images/toy-kpop.jpg',
    editions: ['Set Fan', 'Lightstick', 'VIP Box'],
    colors: [
      { name: 'Violeta Idol', hex: '#9333EA' },
      { name: 'Rosa Pastel', hex: '#F472B6' },
      { name: 'Blanco Perla', hex: '#E2E8F0' },
    ],
    ageLabel: 'K-Pop Fan • Todas las edades',
    description:
      'Lightstick con 7 modos de iluminación LED sincronizable, correa de muñeca y sobre sorpresa con 8 photocards holográficas + stickers.',
    rating: '5.0',
  },
  {
    id: 'iron-mech-led',
    name: 'Figura Iron-Man Armadura Metalizada',
    subtitle: 'Articulada + acabado rojo & oro',
    category: 'marvel',
    tags: ['todo', 'marvel', 'regalos'],
    price: 46500,
    oldPrice: 56000,
    badge: 'TOP VENTAS',
    badgeTone: 'gold',
    image: 'images/toy-iron.jpg',
    editions: ['Clásico', 'Ed. LED'],
    colors: [
      { name: 'Rojo & Oro', hex: '#B91C1C' },
      { name: 'Plata Stealth', hex: '#64748B' },
    ],
    ageLabel: '+6 años / Marvel',
    description:
      'Acabado pintura metalizada premium con luz LED real en pecho y casco, propulsores desmontables y caja ilustrada lista para regalar.',
    rating: '4.9',
  },
  {
    id: 'peluche-kawaii-idol',
    name: 'Peluche Kawaii Osito 35 cm',
    subtitle: 'Felpa ultra suave + accesorios',
    category: 'kpop',
    tags: ['todo', 'kpop', 'peluches', 'regalos'],
    price: 27900,
    oldPrice: 34500,
    badge: '-20%',
    badgeTone: 'red',
    image: 'images/toy-plush.jpg',
    editions: ['35 cm', '50 cm XL'],
    colors: [
      { name: 'Rosa Bunny', hex: '#FB7185' },
      { name: 'Lila Star', hex: '#C084FC' },
      { name: 'Crema Bear', hex: '#FDE68A' },
    ],
    ageLabel: '+3 años • Hipoalergénico',
    description:
      'Peluche estilo K-Pop / Kawaii con relleno súper esponjoso soft-touch, gorrito desmontable y mini tarjetero coleccionable.',
    rating: '5.0',
  },
  {
    id: 'mecha-bloques-robot',
    name: 'Robot Armable con Ruedas 540 Piezas',
    subtitle: 'Bloques encastrables + motor',
    category: 'armables',
    tags: ['todo', 'armables', 'marvel'],
    price: 35900,
    oldPrice: 43900,
    badge: 'NUEVO',
    badgeTone: 'green',
    image: 'images/toy-robot.jpg',
    editions: ['540 pzs', 'Pack + Base'],
    colors: [
      { name: 'Rojo Mecha', hex: '#EF4444' },
      { name: 'Azul Cyber', hex: '#2563EB' },
    ],
    ageLabel: '+7 años • Creatividad',
    description:
      'Desafío de construcción de bloques encastrables de alta precisión: arma tu propio robot con ruedas, sensores y motor. Estimula la lógica y la creatividad.',
    rating: '4.8',
  },
  {
    id: 'box-oso-navidad',
    name: 'Oso Teddy Navidad & Gift Box',
    subtitle: 'Con bufanda tejida + caja de regalo',
    category: 'peluches',
    tags: ['todo', 'peluches', 'regalos'],
    price: 31500,
    oldPrice: 39000,
    badge: 'GIFT BOX',
    badgeTone: 'gold',
    image: 'images/toy-bear.jpg',
    editions: ['Mediano', 'Gigante'],
    colors: [
      { name: 'Miel & Rojo', hex: '#D97706' },
      { name: 'Blanco Polar', hex: '#F1F5F9' },
    ],
    ageLabel: 'Todas las edades',
    description:
      'El clásico infaltable bajo el árbol de Navidad: oso de peluche suave con bufanda navideña, presentado en caja decorada con tarjeta para dedicar.',
    rating: '4.9',
  },
  {
    id: 'buzz-lightyear-espacial',
    name: 'Buzz Lightyear Guardián Espacial',
    subtitle: 'Alas desplegables + luces y sonidos',
    category: 'toystory',
    tags: ['todo', 'toystory', 'regalos'],
    price: 45900,
    oldPrice: 54900,
    badge: 'TOY STORY',
    badgeTone: 'green',
    image: 'images/buzz.avif',
    editions: ['Estándar', 'Con Sonido'],
    colors: [
      { name: 'Blanco & Verde', hex: '#16A34A' },
      { name: 'Violeta Galaxia', hex: '#7E22CE' },
    ],
    ageLabel: '+4 años • Articulado',
    description:
      'Figura de acción Buzz Lightyear con casco retráctil, alas desplegables y detalles originales. Ideal para fans de Toy Story.',
    rating: '5.0',
  },
  {
    id: 'woody-comisario-clasico',
    name: 'Woody Comisario Toy Story',
    subtitle: 'Sombrero desmontable + cuerda parlante',
    category: 'toystory',
    tags: ['todo', 'toystory', 'regalos'],
    price: 43900,
    oldPrice: 52000,
    badge: 'CLÁSICO',
    badgeTone: 'gold',
    image: 'images/woody.webp',
    editions: ['Estándar', 'Ed. Deluxe'],
    colors: [
      { name: 'Clásico Vaquero', hex: '#CA8A04' },
    ],
    ageLabel: '+4 años • Colección',
    description:
      'Muñeco del Comisario Woody con sombrero de vaquero, chaleco de tela y cuerpo flexible listo para vivir aventuras.',
    rating: '4.9',
  },
  {
    id: 'rex-dinosaurio-toy-story',
    name: 'Rex Dinosaurio Toy Story',
    subtitle: 'Mandíbula y cola articuladas',
    category: 'toystory',
    tags: ['todo', 'toystory', 'regalos'],
    price: 34900,
    oldPrice: 41900,
    badge: 'NUEVO',
    badgeTone: 'green',
    image: 'images/rex.webp',
    editions: ['Mediano', 'Grande'],
    colors: [
      { name: 'Verde Dino', hex: '#15803D' },
    ],
    ageLabel: '+3 años • Resistente',
    description:
      'El simpático T-Rex verde de Toy Story con brazos, patas y mandíbula móvil. Súper resistente para jugar todos los días.',
    rating: '4.8',
  },
  {
    id: 'tiro-al-blanco-toy-story',
    name: 'Tiro al Blanco Toy Story',
    subtitle: 'Caballito suave con montura y estribos',
    category: 'toystory',
    tags: ['todo', 'toystory', 'peluches', 'regalos'],
    price: 37900,
    oldPrice: 44900,
    badge: 'FAVORITO',
    badgeTone: 'red',
    image: 'images/tiro-al-blanco.png',
    editions: ['Clásico', 'Pack c/ Woody'],
    colors: [
      { name: 'Marrón & Crema', hex: '#92400E' },
    ],
    ageLabel: '+3 años • Suave',
    description:
      'El fiel compañero de Woody: Tiro al Blanco con textura súper suave, montura detallada y postura firme para jugar o decorar.',
    rating: '5.0',
  },
];

export function formatARS(amount: number): string {
  return `$${Math.round(amount).toLocaleString('es-AR')}`;
}
