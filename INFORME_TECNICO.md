# 🍕 Michelangelo's Pizzería — Informe Técnico Completo

> **Proyecto:** Web Menu & E-commerce | **Versión:** 2.0 | **Estado:** Producción  
> **URL:** [web-michelangelo.vercel.app](https://web-michelangelo.vercel.app)  
> **Autor:** Developer | **Año:** 2026

---

## 📋 Descripción General

**Michelangelo's Pizzería** es una aplicación web full-stack de producción para una pizzería italiana en Cartagena de Indias, Colombia. Es un sistema completo de menú digital + e-commerce con inteligencia artificial integrada, diseñada y construida completamente desde cero.

La aplicación permite a los clientes:
- **Ver el menú** en tiempo real (productos, precios, descripciones, imágenes desde Supabase Storage)
- **Agregar al carrito** y personalizar pedidos
- **Pagar en línea** con tarjeta o efectivo a través de Wompi (pasarela oficial de Bancolombia)
- **Chatear con un asistente IA** que conoce el menú, precios y puede hacer recomendaciones

El negocio gestiona todo desde un **panel de administración** con KPIs en tiempo real, órdenes activas y estado del sistema.

---

## 🏗️ Arquitectura del Sistema

```
┌─────────────────────────────────────────────────────────────────┐
│                      FRONTEND (Next.js 15)                      │
│  Hero (video) ─► Menú SSR ─► Carrito ─► Checkout ─► Pago      │
│  Chatbot IA ─► Admin Dashboard ─► Tracking de Órdenes          │
└──────────────────────────┬──────────────────────────────────────┘
                           │ Next.js App Router / Server Actions
┌──────────────────────────▼──────────────────────────────────────┐
│                    API LAYER (Node.js Runtime)                   │
│  POST /api/chat       — GPT-4o Mini + RAG streaming             │
│  POST /api/webhooks/wompi — Confirmación de pagos HMAC-SHA256   │
│  Server Action createOrder — Checkout completo                  │
└──────────┬────────────────┬──────────────────┬──────────────────┘
           │                │                  │
┌──────────▼──────┐ ┌───────▼──────┐ ┌────────▼────────┐
│   SUPABASE      │ │   OPENAI     │ │   WOMPI         │
│  PostgreSQL +   │ │  GPT-4o Mini │ │  Pagos Colombia │
│  pgvector +     │ │  Embeddings  │ │  HMAC-SHA256    │
│  Storage        │ │  3-small     │ │  Webhooks       │
└─────────────────┘ └──────────────┘ └────────┬────────┘
                                               │ Webhook
                                    ┌──────────▼────────┐
                                    │  BULLMQ (Redis)   │
                                    │  Retry 3x exponen.│
                                    │  Worker FUDO API  │
                                    └───────────────────┘
```

---

## 🛠️ Stack Técnico Completo

### Core Framework
| Tecnología | Versión | Rol en el Proyecto |
|---|---|---|
| **Next.js** | 15.5 | Framework principal — App Router, SSR, ISR, Server Actions, API Routes |
| **React** | 18.3 | UI Library — RSC (React Server Components) + Client Components |
| **TypeScript** | 5.3 | 100% tipado estático en frontend y backend |
| **Node.js** | 20 LTS | Runtime para BullMQ, Redis, API Routes complejas |

### Estilos & Animaciones
| Tecnología | Uso |
|---|---|
| **Tailwind CSS** 3.4 | Sistema de diseño completo con tokens personalizados (Fuego/Oro/Carbón) |
| **Framer Motion** 11 | Animaciones de hero, drawer del carrito, transiciones de páginas |
| **next-themes** 0.4 | Toggle claro/oscuro persistente en localStorage |
| **Google Fonts** | Montserrat (display) + Inter (body) |

### Estado Global
| Tecnología | Uso |
|---|---|
| **Zustand** 5 | Store del carrito (ítems, totales) y preferencias (idioma, tema) |
| **localStorage** | Persistencia del carrito entre sesiones |

### Backend & APIs
| Tecnología | Uso |
|---|---|
| **Supabase PostgreSQL** | Base de datos principal (órdenes, embeddings) |
| **Supabase Storage** | CDN para imágenes de productos y video hero |
| **Supabase pgvector** | Base de datos vectorial para búsqueda semántica RAG |
| **OpenAI GPT-4o Mini** | Modelo de lenguaje del chatbot de ventas |
| **OpenAI text-embedding-3-small** | Generación de embeddings vectoriales (1536 dims) |
| **Wompi** | Pasarela de pagos oficial Colombia — tarjeta + PSE |
| **BullMQ + Redis** | Cola de jobs resiliencia — envío a FUDO con retry exponencial |
| **Sentry** | Monitoring y error tracking en producción |

### Herramientas de Desarrollo
| Tecnología | Uso |
|---|---|
| **ESLint + Next.js** | Linting y calidad de código |
| **Vercel** | CI/CD y hosting en edge |
| **Vercel CLI** | Deploy desde terminal |
| **GitHub** | Control de versiones |

---

## 🧩 Funcionalidades Detalladas

### 1. 🎬 Hero Premium con Video a Pantalla Completa
**Archivo:** `src/components/layout/Hero.tsx`  
- Video de fondo a pantalla completa cargado desde **Supabase Storage** (no en el repositorio)
- Logo centrado con animación Framer Motion
- Temática visual **"Fuego/Oro/Carbón"** — paleta de color exclusiva del restaurante
- Botón CTA que hace scroll suave al menú
- Completamente responsive (mobile/tablet/desktop)

### 2. 🍕 Menú Interactivo con Server-Side Rendering
**Archivos:** `src/components/products/MenuGrid.tsx`, `MenuHorizontalSSR.tsx`  
- **ISR (Incremental Static Regeneration):** el inventario se revalida automáticamente cada 5 minutos
- Filtro de categorías horizontal con la URL como estado (`?category=pizzas`)
- **React Suspense + Streaming:** el menú muestra un skeleton animado mientras carga, sin bloquear la UI
- Imágenes de productos desde **Supabase Storage** con `next/image` optimizado
- Precio en COP con formato colombiano

### 3. 🛒 Carrito de Compras con Drawer Animado
**Archivos:** `src/components/cart/CartDrawer.tsx`, `src/store/`  
- Sidebar deslizable animado con **Framer Motion**
- Gestión de estado global con **Zustand**
- Persistencia automática en **localStorage** — el carrito sobrevive al reload
- Actualización de cantidades en tiempo real
- Cálculo de subtotal, gastos de envío y total

### 4. 💳 Checkout y Pasarela de Pagos
**Archivos:** `src/app/checkout/`, `src/services/wompi.service.ts`  
- Formulario de checkout con validación en servidor (Next.js Server Action)
- Integración con **Wompi** (pasarela oficial de **Bancolombia**)
- Flujo:
  1. Cliente llena datos → Server Action `createOrder` se ejecuta
  2. Se crea la orden en **Supabase** con status `pending_payment`
  3. Se genera un **Wompi Payment Link** único y de un solo uso
  4. Se encola un job en **BullMQ** para enviar el pedido a FUDO
  5. El cliente es redirigido a la página de pago de Wompi
  6. Wompi notifica el resultado via **Webhook HMAC-SHA256**
  7. El worker de BullMQ se activa y envía el pedido al sistema POS

### 5. 🤖 Chatbot de Ventas IA con RAG
**Archivos:** `src/app/api/chat/route.ts`, `src/services/rag.service.ts`  
**La funcionalidad más compleja del sistema:**

```
Cliente escribe: "¿Qué pizza recomiendas para 4 personas?"
      ↓
1. OpenAI text-embedding-3-small → Convierte la pregunta en vector [1536 dims]
      ↓
2. Supabase pgvector match_products() → Busca los 4 productos más similares
      ↓
3. GPT-4o Mini recibe: System Prompt + Contexto del Menú (RAG) + Historial
      ↓
4. Respuesta en streaming (SSE) → el texto aparece token a token
```

**Características del chatbot:**
- **RAG (Retrieval Augmented Generation):** el modelo accede solo a información real del menú, nunca inventa precios
- **Streaming en tiempo real** — respuesta token a token como ChatGPT
- **Rate limiting:** máximo 20 requests por usuario por minuto
- **Historial de conversación:** recuerda los últimos 10 turnos
- **Personalidad definida:** asistente de ventas en español colombiano con toques italianos
- **Estrategia de upsell** embebida en el system prompt

### 6. 📊 Panel de Administración en Tiempo Real
**Archivo:** `src/app/admin/page.tsx`  
- Dashboard con **6 KPIs en tiempo real:** pedidos del día, ingresos, en proceso, completados, fallidos, total
- Lista de órdenes recientes con estado visual (en cola, pagado, entregado, cancelado) 
- **Suscripción Realtime de Supabase** — las órdenes se actualizan automáticamente sin reload
- Estado del sistema (Supabase, RAG, GPT, Wompi, FUDO, Redis)
- Acciones rápidas (sync RAG, ver logs, estado BullMQ)

### 7. 🔁 Infraestructura de Colas con BullMQ
**Archivos:** `src/server/queues/`, `src/server/workers/`  
- **Tolerancia a fallos:** si FUDO API falla, el job se reintenta automáticamente 3 veces
- **Backoff exponencial:** 2s → 4s → 8s entre reintentos
- **Idempotencia:** cada job tiene un ID fijo (`fudo-{orderId}`) — no se duplica
- **Patrón:** el job se encola al crear la orden pero solo se ejecuta al recibir confirmación de pago de Wompi

---

## 📐 Arquitectura de Componentes

```
src/
├── app/                         # App Router (Next.js 15)
│   ├── layout.tsx               # Root layout con ThemeProvider, Navbar, Footer
│   ├── page.tsx                 # Home: Hero + Menú filtrado por categoría (RSC)
│   ├── admin/page.tsx           # Dashboard Admin (Client Component)
│   ├── checkout/
│   │   ├── page.tsx             # Formulario de datos y resumen
│   │   ├── actions.ts           # Server Action: createOrder → Wompi → BullMQ
│   │   └── success/page.tsx     # Confirmación de pago
│   ├── orders/page.tsx          # Tracking de pedidos
│   └── api/
│       ├── chat/route.ts        # POST — GPT-4o + RAG streaming
│       └── webhooks/wompi/      # POST — Confirmación HMAC de pagos
│
├── components/
│   ├── layout/
│   │   ├── Hero.tsx             # Video hero + CTA
│   │   ├── Navbar.tsx           # Barra de navegación (logo, carrito, tema, idioma)
│   │   └── ClientProviders.tsx  # Providers del lado del cliente (theme, zustand)
│   ├── products/
│   │   ├── MenuGrid.tsx         # Grid de productos (RSC)
│   │   ├── MenuHorizontalSSR.tsx # Filtro de categorías horizontal
│   │   ├── ProductCard.tsx      # Tarjeta de producto con animación
│   │   └── ProductModal.tsx     # Modal de detalle del producto
│   ├── cart/
│   │   └── CartDrawer.tsx       # Sidebar del carrito
│   └── chat/                    # Chatbot IA
│
├── services/                    # Capa de integración con APIs externas
│   ├── supabase.service.ts      # Singleton de clientes Supabase
│   ├── rag.service.ts           # Búsqueda semántica pgvector
│   ├── wompi.service.ts         # Payment links + verificación webhooks
│   └── fudo.service.ts          # Integración POS (stub)
│
├── server/                      # Lógica de servidor (nunca llega al cliente)
│   ├── redis.ts                 # Configuración de conexión Redis/BullMQ
│   ├── queues/order.queue.ts    # Definición de la cola de órdenes
│   ├── workers/fudo.worker.ts   # Worker que envía pedidos a FUDO
│   └── rateLimit.ts             # Rate limiting para la API de chat
│
└── store/
    ├── useMenuStore.ts          # Preferencias de menú (categoría, idioma)
    └── index.ts                 # Store del carrito (Zustand)
```

---

## 🔐 Seguridad y Buenas Prácticas

| Medida | Implementación |
|---|---|
| **Validación de Webhooks** | HMAC-SHA256 para verificar que los pagos de Wompi son auténticos |
| **Variables de entorno** | Todos los secretos en `.env.local` (excluido de git) |
| **Server Actions** | El checkout se ejecuta en servidor — nunca expone claves en el cliente |
| **Rate Limiting** | Máximo 20 mensajes/min en el chatbot para prevenir abuso |
| **RLS (Row Level Security)** | Supabase protege el acceso a la BD a nivel de fila |
| **Service Role Key** | La clave admin de Supabase solo se usa en API routes del servidor |
| **Idempotencia de Jobs** | BullMQ usa IDs fijos para evitar órdenes duplicadas |

---

## ⚡ Optimizaciones de Rendimiento

| Técnica | Impacto |
|---|---|
| **ISR (revalidate: 300s)** | El menú se sirve estático pero se refresca cada 5 min |
| **React Suspense + Streaming** | El usuario ve INMEDIATAMENTE un skeleton, no una pantalla en blanco |
| **`next/image`** | Imágenes optimizadas automáticamente (WebP, lazy loading, tamaños) |
| **RSC (React Server Components)** | El 70%+ del código de menú se ejecuta en servidor — 0 JS en cliente |
| **Zustand** | Estado mínimo en cliente — solo lo imprescindible (carrito, tema) |
| **Lazy loading de BullMQ** | Las conexiones a Redis solo se crean cuando se usa el checkout |
| **GPT-4o Mini** | Balance costo-rendimiento óptimo para chat en producción |
| **text-embedding-3-small** | Vector de 1536 dims — el más eficiente en costo de OpenAI |

---

## 🌐 Despliegue

- **Plataforma:** [Vercel](https://vercel.com) — CDN global con edge caching
- **URL Producción:** https://web-michelangelo.vercel.app
- **CI/CD:** Deploy via Vercel CLI (preparado para auto-deploy con GitHub)
- **Build:** Next.js production build optimizado (SSG + SSR + ISR)

---

## 📊 Métricas del Proyecto

| Métrica | Valor |
|---|---|
| **Líneas de código** | ~3,500 líneas TypeScript/TSX |
| **Componentes React** | 25+ componentes (Server + Client) |
| **API Routes** | 3 endpoints (chat, webhook, check) |
| **Servicios externos** | 4 (Supabase, OpenAI, Wompi, FUDO) |
| **Páginas** | 8 rutas (/, /admin, /checkout, /checkout/success, /orders, /api/...) |
| **First Load JS** | ~215 kB shared + ~6 kB por página |
| **Tamaño del repo** | ~39 MB (sin node_modules, con assets) |

---

## 🔮 Roadmap Técnico

| Sprint | Funcionalidad | Estado |
|---|---|---|
| v1.0 | Menú estático + carrito básico | ✅ |
| v2.0 | Hero video + SSR + Chatbot IA + Checkout + Admin | ✅ **Actual** |
| v2.1 | Integración FUDO API real (credenciales) | 🔜 |
| v2.2 | Notificaciones WhatsApp post-pago (YCloud) | 🔜 |
| v2.3 | Deep links web → bot de WhatsApp (Omnichannel) | 🔜 |
| v3.0 | Auth real de admin (Supabase Auth) + Panel de inventario | 🔜 |
| v3.1 | PWA + notificaciones push | 📋 |

---

## 🧑‍💻 Habilidades Demostradas

Este proyecto evidencia dominio de:

- ✅ **Next.js 15 avanzado**: App Router, RSC, Server Actions, ISR, Streaming, Suspense
- ✅ **TypeScript** estricto en frontend, API routes y servicios de backend
- ✅ **Arquitectura backend**: colas de mensajes (BullMQ), workers, retry con backoff exponencial
- ✅ **IA / LLMs**: Pipeline RAG completo con embeddings vectoriales y búsqueda semántica
- ✅ **Pagos en línea**: integración real con Wompi (Colombia), webhooks firmados con HMAC-SHA256
- ✅ **Supabase**: PostgreSQL, Storage, pgvector, Realtime subscriptions
- ✅ **Diseño Premium**: animaciones con Framer Motion, sistema de diseño Tailwind personalizado
- ✅ **DevOps básico**: deploy en Vercel, variables de entorno, monitoring con Sentry
- ✅ **Seguridad**: validación de webhooks, rate limiting, separación de claves servidor/cliente
- ✅ **UX/Performance**: Suspense boundaries, Image optimization, streaming SSE

---

## 📞 Contacto

Desarrollado como proyecto end-to-end — de diseño a producción — para Michelangelo's Pizzería, Cartagena de Indias 🇨🇴.

> *Este informe técnico refleja el estado real del código en producción al **24 de febrero de 2026**.*
