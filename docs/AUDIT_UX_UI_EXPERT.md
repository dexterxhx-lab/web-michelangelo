# 🕵️ Informe de Auditoría UX/UI & Neuromarketing Gastronómico

**Fecha:** 5 de Febrero, 2026
**Proyecto:** Michelangelo's - Carta Digital
**Auditor:** Antigravity (IA Specialist)

---

## 1. Puntuación General: 88/100 🏆

> **Veredicto Ejecutivo:**
> La carta digital de Michelangelo's es un ejemplo sólido de "Dark Mode Elegance" con una base técnica moderna (Next.js + Framer Motion). La psicología de venta está bien implementada a nivel visual (fotos de alta calidad, precios claros), pero el "Cierre de Venta" (Upselling/Cross-selling) es pasivo. La interfaz es hermosa pero segura; le falta ese 10% de audacia para ser verdaderamente "Futurista/Cyberpunk". El Asistente IA es funcional pero reactivo.

---

## 2. Análisis de Fricción (Los 3 Asesinos de Venta)

Estas son las barreras invisibles que están impidiendo que el ticket promedio suba:

1.  **💀 El Filtro Silencioso (Menu Ejecutivo):**
    *   **Problema:** En `CategoryFilterBar.tsx`, si el usuario hace clic en "Almuerzos" fuera del horario (11am-3pm), *no pasa nada*. El clic se ignora silenciosamente.
    *   **Impacto:** Frustración inmediata. El usuario piensa que la app no funciona.
    *   **Solución:** Permitir el clic y mostrar un Toast/Modal: *"El menú ejecutivo descansa. Vuelve mañana a las 11:00 AM."* o deshabilitarlo visualmente con un candado.

2.  **📉 El "Add-to-Cart" es un Callejón sin Salida:**
    *   **Problema:** Al agregar un producto, aparece un Toast y ya. El flujo de compra se detiene.
    *   **Impacto:** Oportunidad perdida de Cross-selling instantáneo.
    *   **Solución:** Implementar un **"Upsell Popup"** inmediato: *"¡Excelente elección! ¿Deseas agregar una Limonada Natural por solo $10.000 más?"* antes de confirmar.

3.  **🤖 IA Pasiva:**
    *   **Problema:** El Chatbot espera a que le hablen (`isOpen` inicial es false, aunque tiene un saludo automático). El botón flotante es visible, pero no *interrumpe* positivamente.
    *   **Impacto:** La mayoría de usuarios ignorará al "mesero experto".
    *   **Solución:** Disparar un mensaje "Pop-up" del chat (burbuja de texto) después de 30 segundos de inactividad o si el usuario vacía el carrito: *"¿Te ayudo a elegir la mejor pizza para hoy?"*

---

## 3. Mejoras de "Diseño Futurista" (Cyberpunk/High-Tech) 🪐

Para pasar de "Sitio Web Moderno" a "Experiencia Inmersiva":

1.  **🔮 Glassmorphism Activo (Glass UI 2.0):**
    *   Ahora mismo hay `backdrop-blur`, pero falta profundidad.
    *   **Acción:** Agregar bordes brillantes sutiles (`border: 1px solid rgba(255,255,255,0.1)`) y reflejos de luz internos en las tarjetas de producto al hacer hover, simulando cristal holográfico.

2.  **✨ Cursor & Micro-interacciones Neón:**
    *   **Acción:** Reemplazar el cursor nativo con un "Glow Point" (punto de luz naranja) que ilumina los elementos cercanos (efecto flashlight).
    *   Hacer que los bordes de los botones "brillen" (pulse animation) rítmicamente, como si tuvieran energía propia.

3.  **🎬 Scroll Cinematográfico (Parallax):**
    *   **Acción:** Que las imágenes de las pizzas no solo aparezcan (`fade-in`), sino que *floten* con distinta velocidad al hacer scroll, creando sensación de profundidad 3D.

---

## 4. Auditoría del Asesor IA (Chatbot)

*   **Estado Actual:** `Chatbot.tsx` es robusto. Simula escritura (`isTyping`), tiene respuestas rápidas (`quickReplies`) y puede renderizar productos (`message.products`). ¡Excelente base!
*   **Debilidad:** Es un "Bot de Respuesta", no un "Vendedor".
*   **Optimización Neural:**
    *   **Feature Requerida:** **Context Awareness**. Si el usuario tiene una pizza de carnes en el carrito, el bot debería saberlo.
    *   **Prompt de Venta:** En lugar de "Hola", el saludo debería ser dinámico según la hora: *"¡Buenas noches! ¿Buscando algo para compartir o una cena para ti solo?"*

---

## 5. Próximos Pasos Recomendados (Action Plan)

1.  **Arreglar el filtro de Almuerzos** (UX Critical).
2.  **Implementar el "Upsell Modal"** tras agregar al carrito (Revenue Booster).
3.  **Agregar efectos de "Neon Glow"** en bordes de botones activos (Aesthetics).

---
*Fin del Informe de Auditoría*
