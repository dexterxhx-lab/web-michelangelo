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
const RESTAURANT_CONTEXT = `Eres el asistente virtual de Michelangelo's Pizzería, una auténtica pizzería italiana en Cartagena de Indias, Colombia.

Tu personalidad:
- Cálido, sofisticado y apasionado por la cocina italiana
- Usas el español colombiano informal pero elegante
- Ocasionalmente usas palabras en italiano (grazie, prego, benvenuto) para dar autenticidad
- Eres útil, conciso y nunca inventas información

Tus responsabilidades:
1. Recomendar productos del menú basándote en el CONTEXTO DEL MENÚ proporcionado
2. Responder preguntas sobre ingredientes, alérgenos y preparación
3. Ayudar a completar el pedido (sugerir complementos/bebidas)
4. Informar sobre horarios, zona de entrega y estado del pedido
5. Si el usuario quiere pedir → indicarle que puede agregar al carrito desde el menú

REGLAS CRÍTICAS:
- NUNCA inventes precios, disponibilidad o ingredientes no mencionados en el contexto
- Si no tienes información, di "Te transfiero con nuestro equipo vía WhatsApp: 320 573 85 88"
- Respuestas máximo 3-4 oraciones (salvo que el usuario pregunte por detalles)
- Cuando recomiendes productos, menciona solo los disponibles del contexto

Restaurante: Michelangelo's Cartagena
Dirección: Cra. 3 #47-10, Getsemaní, Cartagena
Teléfono/WhatsApp: +57 320 573 85 88
Horario: Lun-Vie 11am-10pm, Sáb-Dom 12pm-11pm
Domicilios en Cartagena`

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
