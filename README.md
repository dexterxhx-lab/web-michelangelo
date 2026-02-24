# 🍕 Michelangelo's — Web Menu & Ordering

Sitio web profesional para **Michelangelo's Pizzas**, Cartagena de Indias 🇨🇴.  
Menú interactivo en línea con carrito de compras, checkout y panel de administración.

**📍 Ubicación:** Cra. 3 #47-10, Cartagena de Indias, Bolívar  
**📞 WhatsApp:** [+57 320 573 85 88](https://wa.me/573205738588)  
**📱 Instagram:** [@pizzeriamichelangeloctg](https://instagram.com/pizzeriamichelangeloctg)

---

## 🚀 Funcionalidades

- **Hero Premium** — video a pantalla completa con logo centrado y temática Fuego/Oro/Carbón
- **Menú interactivo SSR** — categorías horizontales con filtro en URL, renderizado del lado del servidor
- **Carrito de compras** — sidebar deslizable con persistencia en localStorage
- **Checkout** — formulario de pedido con integración Wompi (pagos Colombia)
- **Chatbot IA** — asistente GPT-4o para recomendaciones y consultas del menú
- **Panel de administración** — gestión de pedidos y configuración
- **Modo claro/oscuro** — toggle persistente con `next-themes`
- **Bilingüe ES/EN** — selector de idioma integrado
- **ISR** — revalidación automática del inventario cada 5 minutos

---

## 🛠️ Stack Técnico

| Tecnología | Versión | Uso |
|---|---|---|
| Next.js | 15 | Framework principal (App Router, RSC, ISR) |
| React | 18 | UI |
| TypeScript | 5 | Tipado estático |
| Tailwind CSS | 3 | Estilos |
| Framer Motion | 11 | Animaciones |
| Zustand | 5 | Estado global del carrito y preferencias |
| Supabase | 2 | Storage (imágenes, videos) y base de datos |
| OpenAI GPT-4o | — | Chatbot de asistencia al cliente |
| Wompi | — | Pasarela de pagos (Colombia) |
| Lucide React | — | Iconografía |

---

## ⚙️ Instalación Local

```bash
# 1. Clonar el repositorio
git clone https://github.com/<tu-usuario>/web-michelangelo.git
cd web-michelangelo

# 2. Instalar dependencias
npm install

# 3. Configurar variables de entorno
cp .env.example .env.local
# Completar los valores en .env.local

# 4. Iniciar modo desarrollo
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

---

## 🔑 Variables de Entorno

Crear un archivo `.env.local` con las siguientes variables:

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_KEY=

# OpenAI
OPENAI_API_KEY=

# App
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_WHATSAPP_NUMBER=573205738588

# Wompi (pagos Colombia)
WOMPI_ENV=sandbox
WOMPI_PUBLIC_KEY=
WOMPI_PRIVATE_KEY=
```

Para despliegue en Vercel, configurar estas mismas variables en el dashboard del proyecto.

---

## 📁 Estructura del Proyecto

```
src/
├── app/                     # Páginas y rutas (App Router)
│   ├── layout.tsx           # Layout raíz con providers
│   ├── page.tsx             # Home (Hero + Menú)
│   ├── admin/               # Panel de administración
│   ├── checkout/            # Flujo de pago
│   ├── orders/              # Seguimiento de pedidos
│   └── api/                 # API Routes (chat, checkout, orders)
├── components/
│   ├── cart/                # CartDrawer, CartItem, CartButton
│   ├── layout/              # Navbar, Hero, Footer, ClientProviders
│   ├── products/            # MenuGrid, ProductCard, ProductModal, MenuHorizontalSSR
│   └── ui/                  # Componentes base reutilizables
├── contexts/                # React Context (Cart)
├── i18n/                    # Traducciones ES/EN
├── lib/                     # Utilidades (timeUtils, etc.)
├── server/                  # Lógica de servidor (Supabase admin)
├── services/                # Integraciones externas (fudoService, etc.)
├── store/                   # Zustand stores (cart, menu, preferences)
├── styles/                  # globals.css
└── types/                   # TypeScript types
```

---

## 🚢 Despliegue en Vercel

```bash
# Instalar Vercel CLI
npm i -g vercel

# Deploy (primera vez — seguir prompts interactivos)
vercel

# Deploy a producción
vercel --prod
```

Configurar en Vercel Dashboard → Settings → Environment Variables todas las variables de `.env.local`.

---

## 🎨 Sistema de Diseño — "Fuego/Oro/Carbón"

| Token | Color | Uso |
|---|---|---|
| `--color-fuego` | `#E8420E` | Acento principal, botones CTA |
| `--color-oro` | `#D4A017` | Highlights, precios |
| `--color-carbon` | `#1A1A1A` | Fondo oscuro |
| `--color-crema` | `#F5F0E8` | Fondo claro |

**Tipografía:** Montserrat (títulos) + Inter (cuerpo) via Google Fonts.

---

## 🔮 Roadmap

- [ ] Integración FUDO API (sistema POS real)
- [ ] Notificaciones WhatsApp post-pago (YCloud)
- [ ] Deep links web → bot de WhatsApp
- [ ] Gestión de stock en tiempo real
- [ ] PWA / app móvil

---

## 📝 Licencia

Proyecto privado — © 2026 Michelangelo's Pizzas, Cartagena de Indias.
