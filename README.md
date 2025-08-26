# TechStore - MVP Ecommerce

Un MVP de ecommerce moderno desarrollado con Next.js 14, TypeScript y las mejores prácticas de desarrollo web.

## 🚀 Características

- **Frontend Moderno**: Next.js 14 con App Router y TypeScript
- **Estilos**: TailwindCSS + shadcn/ui para componentes reutilizables
- **Animaciones**: Framer Motion para transiciones suaves
- **Estado Global**: Zustand para manejo ligero del carrito de compras
- **Data Fetching**: React Query (TanStack Query) preparado para APIs
- **SEO**: Configuración básica con metadatos dinámicos
- **Responsive**: Diseño completamente responsivo

## 📦 Tecnologías Utilizadas

- **Framework**: Next.js 14 (App Router)
- **Lenguaje**: TypeScript
- **Estilos**: TailwindCSS + shadcn/ui
- **Animaciones**: Framer Motion
- **Estado**: Zustand
- **Data Fetching**: TanStack Query
- **Validación**: Zod + React Hook Form (preparado)
- **Autenticación**: NextAuth.js (preparado)
- **Iconos**: Lucide React

## 🛠️ Instalación y Configuración

1. **Clonar el repositorio**
   ```bash
   git clone <url-del-repositorio>
   cd dropshiping-mvp
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Ejecutar en modo desarrollo**
   ```bash
   npm run dev
   ```

4. **Abrir en el navegador**
   ```
   http://localhost:3000
   ```

## 📁 Estructura del Proyecto

```
src/
├── app/                    # App Router de Next.js
│   ├── page.tsx           # Página principal
│   ├── products/          # Listado de productos
│   ├── product/[id]/      # Detalle de producto
│   ├── cart/              # Carrito de compras (pendiente)
│   ├── checkout/          # Proceso de checkout (pendiente)
│   └── auth/              # Autenticación (pendiente)
├── components/
│   ├── layout/            # Navbar, Footer
│   ├── products/          # ProductCard y componentes relacionados
│   └── ui/                # Componentes base de shadcn/ui
├── data/
│   └── products.ts        # Datos mock de productos
├── store/
│   └── cartStore.ts       # Store de Zustand para el carrito
└── lib/
    └── utils.ts           # Utilidades compartidas
```

## 🎯 Funcionalidades Implementadas

### ✅ Completado
- [x] Configuración inicial de Next.js 14 + TypeScript
- [x] Configuración de TailwindCSS + shadcn/ui
- [x] Layout principal con Navbar y Footer
- [x] Página principal con hero section y productos destacados
- [x] Listado de productos con filtros y búsqueda
- [x] Página de detalle de producto
- [x] Carrito de compras con Zustand
- [x] Datos mock de productos tecnológicos
- [x] Diseño responsivo y animaciones

### 🚧 En Desarrollo
- [ ] Página del carrito de compras
- [ ] Proceso de checkout con formularios
- [ ] Autenticación con NextAuth.js
- [ ] Integración con React Query
- [ ] Pasarela de pagos (simulada)
- [ ] Optimización SEO avanzada

## 🎨 Diseño y UX

- **Colores**: Paleta moderna con azul y púrpura
- **Tipografía**: Geist Sans para una apariencia limpia
- **Componentes**: Sistema de diseño consistente con shadcn/ui
- **Animaciones**: Transiciones suaves con Framer Motion
- **Mobile-first**: Diseño completamente responsivo

## 🛒 Funcionalidades del Carrito

- Agregar productos al carrito
- Incrementar/decrementar cantidades
- Persistencia en localStorage
- Indicador visual en el navbar
- Cálculo automático de totales

## 📱 Productos Mock

El proyecto incluye 12 productos de tecnología de ejemplo:
- Smartphones (iPhone, Samsung)
- Laptops (MacBook, Dell)
- Accesorios (AirPods, Mouse, Monitor)
- Gaming (Nintendo Switch)
- Wearables (Apple Watch)

## 🔧 Comandos Disponibles

```bash
# Desarrollo
npm run dev

# Construcción para producción
npm run build

# Iniciar servidor de producción
npm run start

# Linting
npm run lint
```

## 🚀 Próximos Pasos

1. **Implementar carrito completo**: Página dedicada y componentes de checkout
2. **Autenticación**: Login/registro con NextAuth.js y proveedores sociales
3. **Formularios**: Checkout con React Hook Form + Zod
4. **Backend**: Integración con APIs reales para productos y pedidos
5. **Pagos**: Integración con Stripe, Mercado Pago o similar
6. **Testing**: Tests unitarios y de integración
7. **Deployment**: Configuración para Vercel o similar

## 📄 Licencia

Este proyecto es un MVP para fines educativos y de demostración.

## 👨‍💻 Desarrollo

Desarrollado con ❤️ usando las mejores prácticas de Next.js y React.

---

**Nota**: Este es un MVP (Producto Mínimo Viable) diseñado para demostrar las capacidades de la stack tecnológica. Para un entorno de producción, se recomienda implementar funcionalidades adicionales de seguridad, testing y optimización.
