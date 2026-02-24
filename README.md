<div align="center">

# 🍕 Michelangelo's Pizzería

### Sistema de Menú Digital & E-commerce con IA — Cartagena de Indias 🇨🇴

[![Vercel](https://img.shields.io/badge/Deploy-Vercel-black?style=for-the-badge&logo=vercel)](https://web-michelangelo.vercel.app)
[![Next.js](https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=next.js)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.3-3178C6?style=for-the-badge&logo=typescript)](https://typescriptlang.org)
[![Supabase](https://img.shields.io/badge/Supabase-PostgreSQL-3ECF8E?style=for-the-badge&logo=supabase)](https://supabase.com)

**🔗 [Ver Demo en Vivo](https://web-michelangelo.vercel.app)**

</div>

---

## 📋 Descripción del Proyecto

Aplicación web full-stack de **producción real** para Michelangelo's Pizzería en Cartagena de Indias, Colombia. Combina e-commerce, pagos en línea y un asistente de ventas con inteligencia artificial.

Los clientes pueden **ver el menú en tiempo real**, **agregar al carrito**, **pagar con tarjeta** (Wompi/Bancolombia) y **chatear con un asistente IA** que conoce el menú completo y puede hacer recomendaciones de venta personalizadas.

---

## 🏗️ Arquitectura del Sistema

```
┌─────────────────────────────────────────────────────────────────┐
│                      FRONTEND (Next.js 15)                      │
│  Hero (video) ─► Menú SSR ─► Carrito ─► Checkout ─► Pago      │
│  Chatbot IA ─► Admin Dashboard ─► Tracking de Órdenes          │
└──────────────────────────┬──────────────────────────────────────┘
                           │ App Router / Server Actions
┌──────────────────────────▼──────────────────────────────────────┐
│                    API LAYER (Node.js Runtime)                   │
│  POST /api/chat       — GPT-4o Mini + RAG streaming             │
│  POST /api/webhooks/wompi — Confirmación pagos HMAC-SHA256      │
│  Server Action createOrder — Checkout completo                  │
└──────────┬────────────────┬──────────────────┬──────────────────┘
           │                │                  │
┌──────────▼──────┐ ┌───────▼──────┐ ┌────────▼────────┐
│   SUPABASE      │ │   OPENAI     │ │   WOMPI         │
│  PostgreSQL     │ │  GPT-4o Mini │ │  Pagos Colombia │
│  pgvector RAG   │ │  Embeddings  │ │  Webhooks       │
│  Storage CDN    │ │  1536 dims   │ │  HMAC-SHA256    │
└─────────────────┘ └──────────────┘ └────────┬────────┘
                                               │ Webhook
                                    ┌──────────▼────────┐
                                    │  BULLMQ + Redis   │
                                    │  Retry 3x exponen │
                                    │  Worker FUDO POS  │
                                    └───────────────────┘
```

---

## 🛠️ Stack Técnico

### Core
| Tecnología | Versión | Rol |
|---|---|---|
| **Next.js** | 15.5 | Framework — App Router, SSR, ISR, Server Actions, Streaming |
| **React** | 18.3 | UI — RSC + Client Components |
| **TypeScript** | 5.3 | Tipado 100% en frontend y backend |
| **Node.js** | 20 LTS | Runtime para BullMQ, Redis, APIs |

### Estilos & Animaciones
| Tecnología | Rol |
|---|---|
| **Tailwind CSS** 3.4 | Sistema de diseño con tokens personalizados (Fuego/Oro/Carbón) |
| **Framer Motion** 11 | Animaciones hero, carrito drawer, transiciones |
| **next-themes** 0.4 | Toggle claro/oscuro persistente |

### Backend & Integraciones
| Tecnología | Rol |
|---|---|
| **Supabase PostgreSQL** | Base de datos principal (órdenes) |
| **Supabase Storage** | CDN para imágenes de productos y video hero |
| **Supabase pgvector** | BD vectorial para búsqueda semántica RAG |
| **Supabase Realtime** | Actualización en vivo del panel admin |
| **OpenAI GPT-4o Mini** | Modelo del chatbot de ventas |
| **OpenAI text-embedding-3-small** | Embeddings vectoriales 1536 dims |
| **Wompi** | Pasarela de pagos oficial Bancolombia |
| **BullMQ + Redis** | Cola de jobs con retry exponencial |
| **Zustand** 5 | Estado global — carrito + preferencias |
| **Sentry** | Monitoring y error tracking en producción |

---

## 🧩 Funcionalidades

### 🎬 1. Hero Premium con Video
- Video a pantalla completa desde Supabase Storage (CDN)
- Animaciones Framer Motion + tema Fuego/Oro/Carbón
- Logo centrado + CTA con scroll suave al menú

### 🍕 2. Menú con Server-Side Rendering
- **ISR:** inventario revalidado automáticamente cada 5 minutos
- Filtro de categorías horizontal — estado en URL (`?category=pizzas`)
- **React Suspense + Streaming:** skeleton animado mientras carga (sin pantalla en blanco)
- Imágenes optimizadas con `next/image`

### 🛒 3. Carrito de Compras
- Sidebar animado con Framer Motion
- Estado global con Zustand + persistencia en localStorage
- Actualización de cantidades en tiempo real + cálculo de totales

### 💳 4. Checkout & Pagos Wompi
Flujo completo de pago:
```
Cliente → Server Action createOrder
  ├── 1. INSERT orden en Supabase (status: pending_payment)
  ├── 2. Crear Wompi Payment Link (único, single-use)
  ├── 3. Encolar job BullMQ (pendiente de confirmación)
  └── 4. Redirigir al cliente a Wompi
            ↓ Pago exitoso
  Wompi POST /api/webhooks/wompi (firmado HMAC-SHA256)
  ├── UPDATE orden en Supabase (status: payment_confirmed)
  └── Activar worker BullMQ → Enviar a POS FUDO
```

### 🤖 5. Chatbot de Ventas IA con RAG
Pipeline de inteligencia artificial completo:
```
Pregunta del usuario
  ├── text-embedding-3-small → Vector [1536 dims]
  ├── Supabase pgvector match_products() → Top 4 productos similares
  ├── GPT-4o Mini recibe: System Prompt + Contexto Menú + Historial
  └── Respuesta en Streaming (SSE) — token a token
```
- **RAG garantiza que el modelo NUNCA invente precios o ingredientes**
- Rate limiting: 20 mensajes/min por usuario
- Historial de conversación (10 turnos)
- Personalidad de vendedor en español colombiano

### 📊 6. Admin Dashboard en Tiempo Real
- KPIs: pedidos del día, ingresos, en proceso, tasa de fallo
- Órdenes en tiempo real via **Supabase Realtime subscriptions**
- Estado de servicios (Supabase, GPT, Wompi, Redis, FUDO)

### 🔁 7. Infraestructura de Colas BullMQ
- Tolerancia a fallos de FUDO API con retry automático
- Backoff exponencial: 2s → 4s → 8s
- Jobs idempotentes (no se duplican con IDs fijos)

---

## 🔐 Seguridad

| Medida | Implementación |
|---|---|
| Validación de Webhooks | HMAC-SHA256 — Wompi no puede ser suplantado |
| Secretos en servidor | `.env.local` excluido de git, claves solo en API routes |
| Server Actions | El checkout se ejecuta en servidor — nunca expone claves |
| Rate Limiting | Máx. 20 req/min en chatbot |
| RLS | Supabase Row Level Security en BD |
| Idempotencia | BullMQ usa IDs fijos — sin órdenes duplicadas |

---

## ⚡ Performance

| Técnica | Beneficio |
|---|---|
| ISR (`revalidate: 300`) | Menú estático + refresco automático |
| React Suspense + Streaming | Skeleton inmediato — 0 pantallas en blanco |
| RSC (React Server Components) | 70%+ del menú sin JS en cliente |
| `next/image` | WebP, lazy loading, tamaños automáticos |
| Zustand | Estado mínimo en cliente |
| Lazy BullMQ | Redis solo conecta al usar checkout |

**Build Output:** ~215 kB JS compartido, ~6 kB por página adicional.

---

## 🚀 Instalación Local

```bash
# 1. Clonar
git clone https://github.com/<usuario>/web-michelangelo.git
cd web-michelangelo

# 2. Instalar dependencias
npm install --legacy-peer-deps

# 3. Variables de entorno
cp .env.example .env.local
# Completar con tus credenciales de Supabase, OpenAI y Wompi

# 4. Desarrollo
npm run dev
```

Abrir [http://localhost:3000](http://localhost:3000) en el navegador.

---

## 🔑 Variables de Entorno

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

# Wompi (pagos — sandbox o production)
WOMPI_ENV=sandbox
WOMPI_PUBLIC_KEY=
WOMPI_PRIVATE_KEY=

# Redis (opcional para colas BullMQ)
# REDIS_URL=redis://localhost:6379
```

---

## 📁 Estructura del Proyecto

```
src/
├── app/                    # Next.js App Router
│   ├── page.tsx            # Home: Hero + Menú ISR (RSC)
│   ├── admin/              # Dashboard admin con Realtime
│   ├── checkout/           # Flujo de pago + Server Action createOrder
│   ├── orders/             # Tracking de pedidos
│   └── api/
│       ├── chat/           # POST — GPT-4o + RAG streaming
│       └── webhooks/wompi/ # POST — Confirmación HMAC de pagos
├── components/
│   ├── layout/             # Navbar, Hero, ClientProviders
│   ├── products/           # MenuGrid, ProductCard, MenuHorizontalSSR
│   ├── cart/               # CartDrawer (Framer Motion)
│   └── chat/               # Chatbot UI
├── services/               # Integraciones externas
│   ├── supabase.service.ts
│   ├── rag.service.ts      # Búsqueda semántica pgvector
│   ├── wompi.service.ts    # Payment links + HMAC WebHook
│   └── fudo.service.ts     # POS API (stub)
├── server/                 # Solo servidor, nunca al cliente
│   ├── queues/             # BullMQ order queue
│   └── workers/            # Worker FUDO con retry exponencial
└── store/                  # Zustand (carrito + preferencias)
```

---

## 🎨 Sistema de Diseño — "Fuego/Oro/Carbón"

| Token | Color | Uso |
|---|---|---|
| `--color-fuego` | `#E8420E` | Acento principal, CTAs |
| `--color-oro` | `#D4A017` | Highlights, precios |
| `--color-carbon` | `#1A1A1A` | Fondo oscuro (dark mode) |
| `--color-crema` | `#F5F0E8` | Fondo claro (light mode) |

**Tipografía:** Montserrat (display) + Inter (body) via Google Fonts.

---

## 🔮 Roadmap

| Versión | Funcionalidad | Estado |
|---|---|---|
| v2.0 | Hero video + SSR menú + Chatbot + Checkout + Admin | ✅ **Actual** |
| v2.1 | Integración FUDO API real | 🔜 |
| v2.2 | Notificaciones WhatsApp (YCloud) | 🔜 |
| v2.3 | Omnichannel — Deep links web ↔ Bot WhatsApp | 📋 |
| v3.0 | Auth de admin con Supabase Auth | 📋 |

---

## 🧑‍💻 Skills Demostrados

- ✅ **Next.js 15 avanzado** — RSC, Server Actions, ISR, Streaming, Suspense
- ✅ **TypeScript** estricto en todo el stack
- ✅ **Backend resiliente** — BullMQ, workers, retry con backoff exponencial
- ✅ **IA / RAG** — Pipeline completo con embeddings vectoriales + búsqueda semántica
- ✅ **Pagos en línea** — Wompi integration real con webhooks HMAC-SHA256
- ✅ **Supabase** — PostgreSQL, Storage, pgvector, Realtime
- ✅ **UI Premium** — Framer Motion, Tailwind Design System
- ✅ **DevOps** — Vercel CI/CD, Sentry monitoring
- ✅ **Seguridad** — webhook verification, rate limiting, RLS

---

## 📞 Restaurante

**📍** Cra. 3 #47-10, Getsemaní, Cartagena de Indias  
**📞** [+57 320 573 85 88](https://wa.me/573205738588)  
**📱** [@pizzeriamichelangeloctg](https://instagram.com/pizzeriamichelangeloctg)

---

<div align="center">

Hecho con ❤️ y mucha pizza 🍕 | © 2026 Michelangelo's Pizzería

</div>
