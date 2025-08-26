import { Product } from '@/store/cartStore'

export const mockProducts: Product[] = [
  {
    id: '1',
    name: 'iPhone 15 Pro',
    price: 4299,
    image: 'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=500&h=500&fit=crop&crop=center',
    description: 'El iPhone más avanzado con chip A17 Pro y cámara de 48MP. Diseño de titanio premium con resistencia superior.',
    category: 'Smartphones',
    stock: 15
  },
  {
    id: '2',
    name: 'MacBook Air M3',
    price: 5599,
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500&h=500&fit=crop&crop=center',
    description: 'Laptop ultradelgada con chip M3, pantalla de 13.6" y hasta 18 horas de batería. Perfecta para productividad.',
    category: 'Laptops',
    stock: 8
  },
  {
    id: '3',
    name: 'AirPods Pro (3ra Gen)',
    price: 1099,
    image: 'https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=500&h=500&fit=crop&crop=center',
    description: 'Auriculares inalámbricos con cancelación activa de ruido y audio espacial personalizado.',
    category: 'Audio',
    stock: 25
  },
  {
    id: '4',
    name: 'iPad Pro 12.9"',
    price: 4699,
    image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=500&h=500&fit=crop&crop=center',
    description: 'Tablet profesional con chip M2, pantalla Liquid Retina XDR y compatibilidad con Apple Pencil.',
    category: 'Tablets',
    stock: 12
  },
  {
    id: '5',
    name: 'Apple Watch Ultra 2',
    price: 3399,
    image: 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=500&h=500&fit=crop&crop=center',
    description: 'Smartwatch resistente con GPS de precisión dual y batería de hasta 36 horas.',
    category: 'Wearables',
    stock: 20
  },
  {
    id: '6',
    name: 'Sony WH-1000XM5',
    price: 1699,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop&crop=center',
    description: 'Auriculares premium con cancelación de ruido líder en la industria y sonido Hi-Fi.',
    category: 'Audio',
    stock: 18
  },
  {
    id: '7',
    name: 'Samsung Galaxy S24 Ultra',
    price: 5199,
    image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=500&h=500&fit=crop&crop=center',
    description: 'Smartphone flagship con S Pen integrado, cámara de 200MP y pantalla Dynamic AMOLED 2X.',
    category: 'Smartphones',
    stock: 10
  },
  {
    id: '8',
    name: 'Nintendo Switch OLED',
    price: 1499,
    image: 'https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=500&h=500&fit=crop&crop=center',
    description: 'Consola híbrida con pantalla OLED de 7", colores vibrantes y audio mejorado.',
    category: 'Gaming',
    stock: 30
  },
  {
    id: '9',
    name: 'Dell XPS 13',
    price: 4299,
    image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500&h=500&fit=crop&crop=center',
    description: 'Ultrabook premium con procesador Intel de 13va gen, pantalla InfinityEdge y diseño compacto.',
    category: 'Laptops',
    stock: 6
  },
  {
    id: '10',
    name: 'Logitech MX Master 3S',
    price: 429,
    image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500&h=500&fit=crop&crop=center',
    description: 'Mouse inalámbrico ergonómico con sensor de 8000 DPI y rueda de desplazamiento MagSpeed.',
    category: 'Accesorios',
    stock: 40
  },
  {
    id: '11',
    name: 'Samsung 27" 4K Monitor',
    price: 1929,
    image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500&h=500&fit=crop&crop=center',
    description: 'Monitor 4K UHD de 27" con tecnología HDR10 y conectividad USB-C para máxima productividad.',
    category: 'Monitores',
    stock: 14
  },
  {
    id: '12',
    name: 'Kindle Paperwhite',
    price: 599,
    image: 'https://images.unsplash.com/photo-1481487196290-c152efe083f5?w=500&h=500&fit=crop&crop=center',
    description: 'E-reader con pantalla de 6.8", resistente al agua y luz ajustable para lectura cómoda.',
    category: 'Accesorios',
    stock: 35
  }
]

// Función para obtener productos por categoría
export const getProductsByCategory = (category: string): Product[] => {
  return mockProducts.filter(product => product.category === category)
}

// Función para obtener producto por ID
export const getProductById = (id: string): Product | undefined => {
  return mockProducts.find(product => product.id === id)
}

// Función para obtener productos destacados (los 6 primeros)
export const getFeaturedProducts = (): Product[] => {
  return mockProducts.slice(0, 6)
}

// Función para obtener todas las categorías únicas
export const getCategories = (): string[] => {
  const categories = mockProducts.map(product => product.category || 'Sin categoría')
  return [...new Set(categories)]
}
