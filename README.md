# 🍕 Michelangelo's - Pizzería Cartagena

Sitio web profesional para Michelangelo's, la mejor pizzería italiana de Cartagena de Indias.

**📍 Ubicación:** Cra. 3 #47-10, Cartagena de Indias, Bolívar  
**📞 Pedidos:** 320 573 85 88  
**📱 Instagram:** [@pizzeriamichelangeloctg](https://instagram.com/pizzeriamichelangeloctg)

## 🎨 Características

- ✨ Diseño moderno inspirado en Buddha Pizza
- 🎭 Animaciones fluidas con Framer Motion
- 🛒 Carrito de compras con LocalStorage
- 📱 Completamente responsive
- ⚡ Next.js 14 + TypeScript
- 🎨 Tailwind CSS con diseño personalizado
- 🔍 Filtros por categoría

## 🚀 Instalación

```bash
# Instalar dependencias
npm install

# Modo desarrollo
npm run dev

# Compilar para producción
npm run build

# Ejecutar en producción
npm start
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

## 📁 Estructura del Proyecto

```
src/
├── app/                    # Páginas Next.js
│   ├── layout.tsx         # Layout principal
│   └── page.tsx           # Página de inicio
├── components/
│   ├── cart/              # Componentes del carrito
│   ├── layout/            # Header, Footer, Navbar
│   ├── products/          # Cards, Modal, Filtros
│   └── ui/                # Componentes base (Button, Badge, Toast)
├── data/
│   └── products.ts        # Datos de productos y categorías
├── lib/
│   └── cart.ts            # Utilidades del carrito
├── styles/
│   └── globals.css        # Estilos globales
└── types/
    └── index.ts           # TypeScript types
docs/                       # Documentación del proyecto
├── archive/               # Documentación histórica
└── ...                    # Guías de despliegue y configuración
```

## 🎨 Sistema de Diseño

### Colores Principales
- **Primary**: `#FF6B35` - Naranja energético
- **Secondary**: `#FFD23F` - Amarillo dorado
- **Accent**: `#00A896` - Verde zen
- **Background**: `#FFF9F0` - Beige cálido

### Tipografía
- **Títulos**: Montserrat (700-800)
- **Texto**: Inter (400-600)

## 📦 Tecnologías

- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- Framer Motion
- Lucide Icons

## 🔄 Próximas Funcionalidades

- [ ] Backend con API de pedidos
- [ ] Pasarela de pagos
- [ ] Sistema de delivery con zonas
- [ ] Panel de administración
- [ ] Integración con WhatsApp

## 📝 Notas

Proyecto desarrollado de manera organizada siguiendo las mejores prácticas de desarrollo web moderno.
