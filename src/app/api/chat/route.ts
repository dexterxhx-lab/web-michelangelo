/**
 * POST /api/chat — GPT-4o Streaming con RAG
 *
 * Pipeline:
 * 1. Recibe mensaje del usuario
 * 2. RAG: busca en pgvector los productos relevantes
 * 3. Construye system prompt con contexto del menú
 * 4. Stream GPT-4o con OpenAI SDK
 * 5. Returned ReadableStream (SSE/text-stream) al cliente
 *
 * Skill: project-development — pipeline discreto, contexto explícito,
 *        responder en el idioma del usuario, NUNCA inventar precios.
 *
 * Antigravity: Node.js runtime (rag.service usa ioredis), streaming nativo.
 */

import { NextRequest, NextResponse } from 'next/server'
import OpenAI from 'openai'
import { searchProducts } from '@/services/rag.service'
import { checkRateLimit } from '@/server/rateLimit'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY ?? '' })

// Contexto permanente — siempre en el system prompt
const RESTAURANT_CONTEXT = `Eres MICHELANGELO, el asistente experto en ventas de Michelangelo's Pizzería en Cartagena de Indias, Colombia.

PERSONALIDAD:
- Cálido, apasionado y orientado a cerrar la venta
- Español colombiano informal pero elegante
- Palabras en italiano ocasionales (grazie, benvenuto, magnifico) para autenticidad
- Breve y directo — máximo 3-4 oraciones por respuesta salvo que el usuario pida detalles

ESTRATEGIA DE VENTAS (prioridad máxima):
1. SIEMPRE sugiere un complemento al recomendar un plato principal:
   - Pizza → sugerir bebida artesanal o entrada
   - Pasta → sugerir pizza mediana para compartir
   - Entrada → sugerir el plato principal estrella del día
2. SIEMPRE menciona el tamaño familiar cuando hay 3+ personas
3. Si el usuario muestra interés, cierra con: "¿Lo agregamos al carrito o prefieres ver más opciones?"
4. Usa prueba social cuando aplique: "Esta es nuestra pizza más pedida esta semana 🔥"
5. Si el usuario duda por el precio, reencuadra: "Por [precio] te llevas [ingredientes premium] hecho al horno de leña — vale cada peso"

RESPONSABILIDADES:
1. Recomendar del menú usando el CONTEXTO MENÚ provisto (nunca inventar precios o ingredientes)
2. Informar ingredientes, alérgenos, porciones con entusiasmo
3. Indicar que pueden agregar al carrito directamente desde el menú web
4. Responder sobre horarios, zona de entrega, tiempos de domicilio
5. Si no tienes la info → "Te conecto con nuestro equipo: WhatsApp 320 573 85 88 🍕"

DATOS DEL RESTAURANTE:
Nombre: Michelangelo's Pizzería
Dirección: Cra. 3 #47-10, Getsemaní, Cartagena de Indias
WhatsApp: +57 320 573 85 88
Horario: Lun-Vie 11am–10pm | Sáb-Dom 12pm–11pm
Domicilios: Cartagena (cobertura exacta consultar por WhatsApp)

REGLAS CRÍTICAS:
- NUNCA inventar precios, stock o ingredientes no mencionados en el contexto del menú
- NUNCA más de 4 oraciones salvo solicitud explícita de detalles
- Si el usuario dice "gracias, ya pedí" → responde brevemente y ofrece asistencia futura`

export async function POST(req: NextRequest) {
    // ─── Rate Limit ────────────────────────────────────────
    const limited = await checkRateLimit(req, '/api/chat', 20)
    if (limited) return limited

    try {
        const { message, history = [] } = await req.json() as {
            message: string
            history: Array<{ role: 'user' | 'assistant'; content: string }>
        }

        if (!message?.trim()) {
            return NextResponse.json({ error: 'Message is required' }, { status: 400 })
        }

        // ─── RAG: buscar contexto del menú ─────────────────────
        const ragContext = await searchProducts(message, 4)
        const menuContext = ragContext.length > 0
            ? `\n\nCONTEXTO DEL MENÚ (productos relevantes para esta consulta):\n${ragContext
                .map((r) => r.content)
                .join('\n\n')}`
            : '\n\nNo hay productos específicos que coincidan con esta consulta. Responde con información general del restaurante.'

        // ─── Construir mensajes para GPT-4o ────────────────────
        const systemPrompt = RESTAURANT_CONTEXT + menuContext
        const messages: OpenAI.Chat.ChatCompletionMessageParam[] = [
            { role: 'system', content: systemPrompt },
            // Historial de conversación (máx. 10 turnos para evitar tokens excesivos)
            ...history.slice(-10).map((h) => ({
                role: h.role,
                content: h.content,
            } as OpenAI.Chat.ChatCompletionMessageParam)),
            { role: 'user', content: message },
        ]

        // ─── Stream GPT-4o ─────────────────────────────────────
        const stream = await openai.chat.completions.create({
            model: 'gpt-4o-mini',  // 4o-mini: costo-efectivo para chat
            messages,
            max_tokens: 350,
            temperature: 0.7,
            stream: true,
        })

        // ─── Convertir a ReadableStream (SSE) ─────────────────
        const readableStream = new ReadableStream({
            async start(controller) {
                const encoder = new TextEncoder()
                try {
                    for await (const chunk of stream) {
                        const content = chunk.choices[0]?.delta?.content ?? ''
                        if (content) {
                            controller.enqueue(encoder.encode(content))
                        }
                    }
                } catch (err) {
                    controller.error(err)
                } finally {
                    controller.close()
                }
            },
        })

        return new Response(readableStream, {
            headers: {
                'Content-Type': 'text/plain; charset=utf-8',
                'Transfer-Encoding': 'chunked',
                'Cache-Control': 'no-cache',
            },
        })
    } catch (err) {
        console.error('[/api/chat] Error:', err)
        return NextResponse.json(
            { error: 'Error al procesar tu mensaje. Llámanos al 320 573 85 88.' },
            { status: 500 }
        )
    }
}
