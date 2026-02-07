# 🤖 Guía para Agentes IA - Proyecto Michelangelo's

## 📋 Contexto del Proyecto

**Nombre**: Michelangelo's
**Tipo**: Sitio web profesional de restaurante italiano
**Stack**: Next.js 14 + TypeScript + Tailwind CSS + Framer Motion
**Inspiración**: Buddha Pizza (Odesa, UA)

## 🎯 Principios de Organización

### ⚠️ REGLA #1: NO REGUEROS
- Todo código debe estar en su carpeta correspondiente
- No crear archivos sueltos en la raíz sin propósito
- Mantener estructura de carpetas limpia y lógica

### 📁 Estructura Obligatoria

```
src/
├── app/              → Rutas Next.js (solo layout y pages)
├── components/       → Componentes React organizados por función
│   ├── cart/        → Todo relacionado con carrito
│   ├── layout/      → Header, Footer, Navbar
│   ├── products/    → Cards, Modal, Filtros de productos
│   └── ui/          → Componentes base reutilizables
├── data/            → Datos estáticos (productos, categorías)
├── lib/             → Utilidades y funciones auxiliares
├── styles/          → CSS global y temas
└── types/           → TypeScript types y interfaces
```

## 🎨 Sistema de Diseño

### Paleta de Colores
```css
--primary: #FF6B35        /* Naranja (CTAs, precios) */
--primary-light: #FF8C5A  /* Hover states */
--secondary: #FFD23F      /* Amarillo (badges, highlights) */
--accent: #00A896         /* Verde (success, vegetariano) */
--bg-main: #FFF9F0        /* Fondo principal */
--text-dark: #2D3142      /* Texto principal */
--text-muted: #6B7280     /* Texto secundario */
```

### Tipografía
- **Montserrat**: Títulos y CTAs (600-800)
- **Inter**: Cuerpo de texto (400-600)

### Espaciado
- Padding componentes: `p-4` / `p-6` / `p-8`
- Gaps en grids: `gap-4` / `gap-6`
- Margins entre secciones: `mb-8` / `mb-12` / `mb-16`

### Bordes
- Cards: `rounded-xl` (20px)
- Modals: `rounded-2xl` (24px)
- Buttons: `rounded-full` (completamente redondeado)

### Sombras
- Soft: `shadow-soft` → Hover inicial
- Medium: `shadow-medium` → Estados intermedios
- Lift: `shadow-lift` → Hover final de cards
- Primary: `shadow-primary` → Botones principales

## 🔧 Componentes Clave

### ProductCard
- Debe tener hover lift (`-translate-y-2`)
- Imagen con zoom en hover (`scale-110`)
- Badges en top-right
- Precio destacado en primary color
- Botón "Agregar" con icono ShoppingCart

### Modales
- Siempre con overlay blur (`backdrop-blur-sm`)
- Animación `slide-up` desde abajo
- Botón X en top-right
- Bloquear scroll del body cuando está abierto

### Carrito
- Drawer desde la derecha
- Animación spring (`type: 'spring', damping: 30`)
- LocalStorage para persistencia
- Contador animado con bounce

## 🎭 Animaciones Estándar

### Framer Motion Patterns

```jsx
// Fade in on mount
initial={{ opacity: 0, y: 20 }}
animate={{ opacity: 1, y: 0 }}
transition={{ duration: 0.4 }}

// Card hover
whileHover={{ scale: 1.05 }}
whileTap={{ scale: 0.95 }}

// Modal entry
initial={{ opacity: 0, y: 40 }}
animate={{ opacity: 1, y: 0 }}
exit={{ opacity: 0, y: 40 }}
transition={{ duration: 0.4, ease: [0.165, 0.84, 0.44, 1] }}
```

## 📝 Convenciones de Código

### Nombres de Archivos
- Componentes: `PascalCase.tsx` (ej: `ProductCard.tsx`)
- Utilidades: `camelCase.ts` (ej: `cart.ts`)
- Datos: `camelCase.ts` (ej: `products.ts`)

### Props de Componentes
```typescript
// Siempre definir interfaces para props
interface ComponentProps {
  // Props requeridas primero
  requiredProp: string;
  
  // Props opcionales después con ?
  optionalProp?: number;
  
  // Callbacks con on prefix
  onAction: () => void;
}
```

### Estado del Carrito
```typescript
// Siempre usar cartUtils para operaciones
import { cartUtils } from '@/lib/cart';

// Obtener carrito
const cart = cartUtils.getCart();

// Agregar item
const updated = cartUtils.addItem(product);

// Actualizar cantidad
cartUtils.updateQuantity(id, quantity);
```

## 🚨 Errores Comunes a Evitar

1. ❌ No usar `<img>` → ✅ Usar `<Image>` de Next.js
2. ❌ Hardcodear rutas → ✅ Usar `@/` alias
3. ❌ CSS inline extenso → ✅ Usar Tailwind classes
4. ❌ useState sin tipo → ✅ Siempre tipar con TypeScript
5. ❌ Componentes gigantes → ✅ Separar en subcomponentes
6. ❌ Estilos sin sistema → ✅ Seguir design tokens

## 🔄 Flujo de Trabajo Recomendado

1. **Leer este archivo primero** antes de hacer cambios
2. **Identificar la carpeta correcta** para el nuevo código
3. **Seguir convenciones** de nombres y estructura
4. **Reutilizar componentes** existentes cuando sea posible
5. **Probar cambios** antes de considerar completo

## 📦 Dependencias Críticas

```json
{
  "next": "^14.1.0",
  "react": "^18.2.0",
  "framer-motion": "^11.0.3",
  "lucide-react": "^0.321.0",
  "tailwindcss": "^3.4.1",
  "typescript": "^5.3.3"
}
```

## 🎯 Objetivos del Proyecto

- ✅ Diseño profesional y moderno
- ✅ Experiencia de usuario fluida
- ✅ Código limpio y organizado
- ✅ Performance optimizado
- ✅ Totalmente responsive
- ✅ Accesible (ARIA labels cuando sea necesario)

## 💡 Tips para Extender

### Agregar Nueva Categoría
1. Actualizar `CategoryType` en `types/index.ts`
2. Agregar categoría en `data/products.ts`
3. Agregar productos con esa categoría

### Agregar Nuevo Componente
1. Determinar función (cart/product/layout/ui)
2. Crear en carpeta correspondiente
3. Seguir convenciones de props
4. Exportar desde index si es necesario

### Modificar Estilos
1. Usar Tailwind cuando sea posible
2. Si es color/spacing nuevo → agregar a `tailwind.config.ts`
3. Estilos globales solo en `globals.css`

---

**Última actualización**: 2026-01-30
**Mantenedor**: Equipo Octopus IA
