# 🚀 Guía de Instalación - Michelangelo's

## ✅ Proyecto Actualizado

El proyecto ha sido completamente configurado con el **menú real de Michelangelo's**:

### 📊 Contenido Implementado

- ✅ **9 Categorías**: Menú Ejecutivo, Asados, Entradas, Lasagna, Pastas, Pizzas Tradicionales, Pizzas Especiales, Bordes, Bebidas
- ✅ **40+ Productos**: Con precios reales en COP
- ✅ **Sistema de Tamaños**: Personal y Familiar para pizzas
- ✅ **Formato COP**: Precios en pesos colombianos ($32.500 COP)
- ✅ **Tema Tortugas Ninja**: Pizzas especiales (Leonardo, Rafael, Donatello, Michelangelo, etc.)

---

## 📦 Instalación

### Requisitos Previos
- Node.js 18+ 
- npm o yarn

### Pasos de Instalación

```bash
# 1. Navegar al proyecto
cd "/Users/octopus-ia/Proyectos/Octopus/Micheal agelo"

# 2. Instalar dependencias
npm install
# o
yarn install

# 3. Ejecutar en modo desarrollo
npm run dev
# o
yarn dev

# 4. Abrir en el navegador
# http://localhost:3000
```

---

## 🖼️ Imágenes de Productos

**IMPORTANTE**: Las imágenes de productos están referenciadas pero necesitan ser agregadas.

### Estructura de Carpetas para Imágenes

```
public/images/
├── menu-ejecutivo/
│   ├── pechuga-grille.jpg
│   ├── carne-encebollada.jpg
│   └── mojarra-roja.jpg
├── asados/
│   ├── cerdo.jpg
│   ├── carne.jpg
│   └── pollo.jpg
├── entradas/
│   ├── coctel-camarones.jpg
│   └── deditos-queso.jpg
├── lasagna/
│   ├── carne.jpg
│   ├── pollo.jpg
│   └── mixta.jpg
├── pastas/
│   ├── carbonara.jpg
│   └── camarones.jpg
├── pizzas-tradicionales/
│   ├── jamon-queso.jpg
│   ├── pepperoni.jpg
│   ├── hawaiana.jpg
│   └── ... (11 pizzas)
├── pizzas-especiales/
│   ├── michelangelo.jpg
│   ├── leonardo.jpg
│   ├── rafael.jpg
│   ├── donatello.jpg
│   └── ... (10 pizzas)
├── bordes/
│   ├── queso.jpg
│   └── queso-bocadillo.jpg
└── bebidas/
    ├── limonada-natural.jpg
    ├── michelada.jpg
    └── mojito.jpg
```

### Opciones para Imágenes

1. **Usar imágenes reales del restaurante**
2. **Descargar imágenes de stock** (Unsplash, Pexels)
3. **Usar placeholders temporales**: https://placehold.co/600x600/FF6B35/FFFFFF?text=Producto

---

## 🎨 Características Implementadas

### Sistema de Precios
- Productos con tamaño único muestran precio directo: **$25.000**
- Pizzas con tamaños muestran: **Desde $32.500**
- Modal permite seleccionar tamaño (Personal/Familiar)

### Carrito de Compras
- LocalStorage para persistencia
- Soporte para mismo producto en diferentes tamaños
- Formato de precios en COP
- Totales calculados automáticamente

### Filtros de Categoría
- 9 categorías organizadas
- Filtro "Todos" para ver todo el menú
- Contador de productos por categoría

### Badges
- ⭐ Popular (productos destacados)
- 🌱 Vegetariano
- 🔥 Picante

---

## 📝 Productos Destacados

### Pizzas Especiales Temáticas (Tortugas Ninja):
- **Michelangelo** (La súper especial) - $50.000 / $90.000
- **Leonardo** (Cerdo BBQ) - $43.500 / $86.000
- **Rafael** (Festival de carnes) - $50.000 / $83.000
- **Donatello** (Cuatro quesos) - $43.500 / $71.500
- **April O'Neil** (Mariscos) - $52.000 / $91.000
- **Maestro Splinter** (Camarones al ajillo) - $51.000 / $88.000

### Menú Ejecutivo:
- Pechuga al Grille - $25.000
- Carne Encebollada - $25.000
- Mojarra Roja - $35.000

---

## 🔧 Comandos Disponibles

```bash
# Desarrollo
npm run dev          # Inicia servidor de desarrollo

# Producción
npm run build        # Compila para producción
npm start            # Inicia servidor de producción

# Utilidades
npm run lint         # Verifica código
```

---

## 🚀 Próximos Pasos

1. **Agregar imágenes reales** de los productos
2. **Personalizar colores** si es necesario (tailwind.config.ts)
3. **Agregar más productos** si faltan en el menú
4. **Configurar backend** para pedidos reales
5. **Integrar WhatsApp** para pedidos
6. **Agregar Footer** con información de contacto
7. **Sistema de delivery** con zonas y costos

---

## 📞 Contacto

Para dudas sobre el proyecto, revisar **AGENTS.md** con la guía completa de desarrollo.

---

**Versión**: 1.0.0  
**Última actualización**: 2026-01-30  
**Estado**: ✅ Listo para desarrollo
