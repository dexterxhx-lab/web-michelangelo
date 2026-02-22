'use client'

/**
 * ChatBot v3 — RAG + GPT-4o Streaming
 *
 * Skill: frontend-design — Luxury Italian Dark, panel conversacional lateral
 * Skill: ui-ux-pro-max — streaming tokens, auto-scroll, typing indicator,
 *        quick replies, GPU animations, cursor-pointer
 *
 * Features:
 * - Streaming text directo del API route /api/chat
 * - Contexto de conversación (historial de 10 turnos)
 * - Quick replies de onboarding
 * - Auto-scroll al último mensaje
 * - Proactive bubble al entrar a la página
 */

import { useState, useRef, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  MessageCircle, X, Send, Bot, User, Loader2,
  ChevronRight, ShoppingBag
} from 'lucide-react'
import { useCartStore } from '@/store/cart.store'

interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  streaming?: boolean
}

const QUICK_REPLIES = [
  '¿Cuáles son las pizzas más populares?',
  '¿Tienen opciones vegetarianas?',
  '¿Cuánto tiempo tarda el domicilio?',
  '¿Cuál es tu recomendación del día?',
]

const PROACTIVE_DELAY_MS = 4_000

export default function ChatBot() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [showProactive, setShowProactive] = useState(false)
  const [showQuickReplies, setShowQuickReplies] = useState(true)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const abortRef = useRef<AbortController | null>(null)
  const itemCount = useCartStore((s) => s.getItemCount())

  // Proactive bubble after delay
  useEffect(() => {
    const timer = setTimeout(() => setShowProactive(true), PROACTIVE_DELAY_MS)
    return () => clearTimeout(timer)
  }, [])

  // Auto-scroll
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  // Focus input when open
  useEffect(() => {
    if (isOpen) setTimeout(() => inputRef.current?.focus(), 200)
  }, [isOpen])

  const handleOpen = () => {
    setIsOpen(true)
    setShowProactive(false)
    // Mensaje de bienvenida si no hay historial
    if (messages.length === 0) {
      setMessages([{
        id: 'welcome',
        role: 'assistant',
        content: '¡Benvenuto! 🍕 Soy el asistente de Michelangelo\'s. ¿En qué puedo ayudarte? Puedo recomendarte del menú, informarte sobre ingredientes o ayudarte con tu pedido.',
      }])
    }
  }

  const sendMessage = useCallback(async (text: string) => {
    if (!text.trim() || isLoading) return
    setShowQuickReplies(false)

    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: text.trim(),
    }

    const assistantMsg: Message = {
      id: (Date.now() + 1).toString(),
      role: 'assistant',
      content: '',
      streaming: true,
    }

    setMessages((prev) => [...prev, userMsg, assistantMsg])
    setInput('')
    setIsLoading(true)

    // Build history (exclude streaming/empty messages)
    const history = messages
      .filter((m) => m.content && !m.streaming)
      .map((m) => ({ role: m.role, content: m.content }))

    try {
      abortRef.current = new AbortController()
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text.trim(), history }),
        signal: abortRef.current?.signal,
      })

      if (!res.ok || !res.body) {
        throw new Error(`Error ${res.status}`)
      }

      // ─── Streaming read ─────────────────────────────────
      const reader = res.body.getReader()
      const decoder = new TextDecoder()
      let accumulated = ''

      while (true) {
        const { done, value } = await reader.read()
        if (done) break
        accumulated += decoder.decode(value, { stream: true })
        const snapshot = accumulated

        setMessages((prev) =>
          prev.map((m) =>
            m.id === assistantMsg.id
              ? { ...m, content: snapshot, streaming: true }
              : m
          )
        )
      }

      // Mark streaming done
      setMessages((prev) =>
        prev.map((m) =>
          m.id === assistantMsg.id
            ? { ...m, streaming: false }
            : m
        )
      )
    } catch (err: unknown) {
      if (err instanceof Error && err.name === 'AbortError') return
      setMessages((prev) =>
        prev.map((m) =>
          m.id === assistantMsg.id
            ? {
              ...m,
              content: 'Lo sentimos, hubo un error. Llámanos al 320 573 85 88 🍕',
              streaming: false,
            }
            : m
        )
      )
    } finally {
      setIsLoading(false)
    }
  }, [isLoading, messages])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    sendMessage(input)
  }

  const handleClose = () => {
    abortRef.current?.abort()
    setIsOpen(false)
  }

  return (
    <>
      {/* ─── Proactive Bubble ─── */}
      <AnimatePresence>
        {showProactive && !isOpen && (
          <motion.div
            key="proactive"
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="fixed bottom-24 right-6 z-30 max-w-[220px]"
          >
            <div className="bg-bg-card border border-border rounded-2xl px-4 py-3 shadow-xl">
              <p className="font-body text-sm text-text-primary leading-snug">
                🍕 ¿Buscas algo en especial? ¡Pregúntame!
              </p>
              <div className="absolute -bottom-2 right-6 w-4 h-4 bg-bg-card border-r border-b border-border rotate-45" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ─── FAB ─── */}
      <motion.button
        id="chatbot-fab"
        onClick={handleOpen}
        whileTap={{ scale: 0.9 }}
        aria-label="Abrir chat"
        className="fixed bottom-6 right-6 z-30 w-14 h-14 bg-primary text-bg-main rounded-full
                   shadow-2xl shadow-primary/30 flex items-center justify-center cursor-pointer
                   hover:bg-primary-light transition-colors duration-200"
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.span key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}>
              <X className="w-6 h-6" />
            </motion.span>
          ) : (
            <motion.span key="bot" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
              <MessageCircle className="w-6 h-6" />
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>

      {/* ─── Chat Panel ─── */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="chat-panel"
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: 'spring', damping: 28, stiffness: 280 }}
            className="fixed bottom-24 right-6 z-30 w-full max-w-sm flex flex-col
                       bg-bg-elevated border border-border rounded-2xl shadow-2xl overflow-hidden"
            style={{ height: '480px', willChange: 'transform, opacity' }}
          >
            {/* Header */}
            <div className="flex items-center gap-3 px-4 py-3 border-b border-border bg-bg-card">
              <div className="w-9 h-9 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center flex-shrink-0">
                <Bot className="w-5 h-5 text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-body text-sm font-semibold text-text-primary">Michelangelo AI</p>
                <p className="font-mono text-[10px] text-green-500">● En línea</p>
              </div>
              {itemCount > 0 && (
                <div className="flex items-center gap-1 px-2 py-1 bg-primary/10 border border-primary/20 rounded-lg">
                  <ShoppingBag className="w-3.5 h-3.5 text-primary" />
                  <span className="font-mono text-xs text-primary">{itemCount}</span>
                </div>
              )}
              <button onClick={handleClose} aria-label="Cerrar chat" className="text-text-muted hover:text-text-primary transition-colors cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 scrollbar-thin scrollbar-track-transparent scrollbar-thumb-border">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex gap-2 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
                >
                  {msg.role === 'assistant' && (
                    <div className="w-6 h-6 rounded-full bg-primary/10 border border-primary/30 flex-shrink-0 flex items-center justify-center mt-0.5">
                      <Bot className="w-3.5 h-3.5 text-primary" />
                    </div>
                  )}
                  <div
                    className={`max-w-[80%] px-3 py-2 rounded-2xl font-body text-sm leading-relaxed
                      ${msg.role === 'user'
                        ? 'bg-primary text-bg-main rounded-tr-sm'
                        : 'bg-bg-card border border-border text-text-primary rounded-tl-sm'
                      }`}
                  >
                    {msg.content || (msg.streaming && (
                      <span className="flex items-center gap-1">
                        <Loader2 className="w-3 h-3 animate-spin text-text-muted" />
                        <span className="text-text-muted text-xs">Pensando...</span>
                      </span>
                    ))}
                    {msg.streaming && msg.content && (
                      <span className="inline-block w-0.5 h-4 bg-primary ml-0.5 animate-pulse" />
                    )}
                  </div>
                  {msg.role === 'user' && (
                    <div className="w-6 h-6 rounded-full bg-bg-card border border-border flex-shrink-0 flex items-center justify-center mt-0.5">
                      <User className="w-3.5 h-3.5 text-text-muted" />
                    </div>
                  )}
                </div>
              ))}

              {/* Quick Replies */}
              {showQuickReplies && messages.length > 0 && !isLoading && (
                <div className="space-y-1 pt-1">
                  {QUICK_REPLIES.map((qr) => (
                    <button
                      key={qr}
                      onClick={() => sendMessage(qr)}
                      className="flex items-center gap-1 w-full text-left px-3 py-1.5 rounded-xl
                                 bg-bg-card border border-border text-xs font-body text-text-muted
                                 hover:text-text-primary hover:border-primary/30 transition-colors cursor-pointer"
                    >
                      <ChevronRight className="w-3 h-3 flex-shrink-0 text-primary/70" />
                      {qr}
                    </button>
                  ))}
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <form onSubmit={handleSubmit} className="p-3 border-t border-border bg-bg-card flex gap-2">
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Pregúntame algo..."
                disabled={isLoading}
                className="flex-1 bg-bg-elevated border border-border text-text-primary placeholder:text-text-muted
                           font-body text-sm px-3 py-2 rounded-xl focus:outline-none focus:ring-1 focus:ring-primary/50
                           focus:border-primary/50 transition-colors disabled:opacity-50"
              />
              <button
                type="submit"
                disabled={isLoading || !input.trim()}
                aria-label="Enviar"
                className="w-9 h-9 flex-shrink-0 flex items-center justify-center bg-primary text-bg-main
                           rounded-xl cursor-pointer hover:bg-primary-light transition-colors
                           disabled:opacity-40 disabled:cursor-not-allowed"
              >
                {isLoading
                  ? <Loader2 className="w-4 h-4 animate-spin" />
                  : <Send className="w-4 h-4" />
                }
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
