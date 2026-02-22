'use client'

/**
 * ChatBot — Shell RAG-ready
 *
 * FASE 1: UI shell con estado local de mensajes.
 *         ChatbotEngine ELIMINADO (era estático con ifs).
 *
 * FASE 4: Reemplazar el fetch stub por /api/ai/chat (GPT-4o + pgvector RAG).
 *
 * Skill: frontend-design — animación GPU-accelerated, gold glow, CLS=0.
 * Skill: ui-ux-pro-max — sans emojis como íconos, cursor-pointer, contrast ≥4.5:1.
 */

import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageCircle, X, Send, Sparkles, Bot } from 'lucide-react'

interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}

const WELCOME_MESSAGE: Message = {
  id: 'welcome',
  role: 'assistant',
  content: '¡Hola! Soy el asistente de Michelangelo\'s. ¿En qué puedo ayudarte hoy? Puedo recomendarte pizzas, informarte sobre ingredientes o ayudarte a elegir el tamaño perfecto.',
  timestamp: new Date(),
}

export default function ChatBot() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [showBubble, setShowBubble] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const bubbleTimer = useRef<ReturnType<typeof setTimeout>>()

  // Proactive bubble after 30s
  useEffect(() => {
    bubbleTimer.current = setTimeout(() => setShowBubble(true), 30_000)
    return () => clearTimeout(bubbleTimer.current)
  }, [])

  // Auto-scroll to latest message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isTyping])

  // Welcome message on first open
  useEffect(() => {
    if (isOpen && messages.length === 0) {
      setTimeout(() => setMessages([WELCOME_MESSAGE]), 400)
    }
    if (isOpen) inputRef.current?.focus()
  }, [isOpen, messages.length])

  const handleOpen = () => {
    setIsOpen(true)
    setShowBubble(false)
    clearTimeout(bubbleTimer.current)
  }

  const sendMessage = async () => {
    const text = input.trim()
    if (!text || isTyping) return

    const userMsg: Message = {
      id: `u-${Date.now()}`,
      role: 'user',
      content: text,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMsg])
    setInput('')
    setIsTyping(true)

    try {
      /**
       * ──────────────────────────────────────────────────────────────────────
       * FASE 4 TODO: Replace stub with streaming RAG endpoint:
       *
       * const res = await fetch('/api/ai/chat', {
       *   method: 'POST',
       *   body: JSON.stringify({ message: text }),
       * })
       * const reader = res.body!.getReader()
       * // stream chunks into assistant message...
       * ──────────────────────────────────────────────────────────────────────
       */

      // Fase 1 stub — simula latencia de API
      await new Promise((r) => setTimeout(r, 900))
      const assistantMsg: Message = {
        id: `a-${Date.now()}`,
        role: 'assistant',
        content: 'Estoy en modo de configuración. En breve estaré conectado con nuestro menú en tiempo real para darte las mejores recomendaciones. 🍕',
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, assistantMsg])
    } finally {
      setIsTyping(false)
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  return (
    <>
      {/* Proactive bubble */}
      <AnimatePresence>
        {showBubble && !isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.9 }}
            className="fixed bottom-40 right-6 z-30 max-w-[260px]"
          >
            <div className="bg-bg-elevated border border-primary/30 text-text-primary px-4 py-3 rounded-2xl shadow-gold-glow relative">
              <button
                onClick={() => setShowBubble(false)}
                className="absolute -top-2 -right-2 w-5 h-5 bg-bg-card border border-border rounded-full flex items-center justify-center text-text-muted hover:text-text-primary cursor-pointer transition-colors"
                aria-label="Cerrar"
              >
                <X className="w-3 h-3" />
              </button>
              <p className="text-sm font-body leading-snug">
                ¿Te ayudo a elegir la pizza perfecta?
              </p>
              <button
                onClick={handleOpen}
                className="mt-2 w-full text-xs py-1.5 bg-primary text-bg-main font-semibold rounded-lg cursor-pointer hover:bg-primary-light transition-colors"
              >
                Abrir asistente
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating trigger button */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleOpen}
            aria-label="Abrir asistente IA"
            className="fixed bottom-24 right-6 z-30 w-14 h-14 bg-primary rounded-full shadow-gold-glow
                       flex items-center justify-center cursor-pointer
                       hover:bg-primary-light transition-colors duration-200"
            style={{ willChange: 'transform' }}
          >
            <Sparkles className="w-6 h-6 text-bg-main" />
            {/* IA badge */}
            <span className="absolute -top-1 -right-1 px-1.5 py-0.5 bg-accent text-white text-[10px] font-mono font-bold rounded-full">
              IA
            </span>
            {/* Pulse ring */}
            <span className="absolute inset-0 rounded-full bg-primary animate-ping opacity-20 pointer-events-none" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat window — GPU-accelerated slide (Antigravity: CLS=0) */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="fixed bottom-6 right-6 z-50 w-[360px] h-[560px] bg-bg-elevated border border-border
                       rounded-2xl shadow-2xl flex flex-col overflow-hidden"
            style={{ willChange: 'transform, opacity' }}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-bg-card">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center">
                  <Bot className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-display text-sm text-text-primary leading-tight">Asistente Michelangelo</p>
                  <p className="text-[11px] text-text-muted font-mono">En línea · RAG GPT-4o</p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                aria-label="Cerrar"
                className="w-8 h-8 rounded-full hover:bg-border flex items-center justify-center cursor-pointer transition-colors"
              >
                <X className="w-4 h-4 text-text-muted" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 scrollbar-thin scrollbar-track-bg-card scrollbar-thumb-border">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  {msg.role === 'assistant' && (
                    <div className="w-6 h-6 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center mr-2 mt-1 flex-shrink-0">
                      <Bot className="w-3 h-3 text-primary" />
                    </div>
                  )}
                  <div
                    className={`max-w-[82%] rounded-2xl px-3.5 py-2.5 text-sm font-body leading-relaxed ${msg.role === 'user'
                        ? 'bg-primary text-bg-main rounded-tr-sm'
                        : 'bg-bg-card border border-border text-text-primary rounded-tl-sm'
                      }`}
                  >
                    {msg.content}
                  </div>
                </div>
              ))}

              {/* Typing indicator */}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="w-6 h-6 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center mr-2 mt-1 flex-shrink-0">
                    <Bot className="w-3 h-3 text-primary" />
                  </div>
                  <div className="bg-bg-card border border-border rounded-2xl rounded-tl-sm px-4 py-3">
                    <div className="flex gap-1 items-center h-4">
                      {[0, 150, 300].map((delay, i) => (
                        <div
                          key={i}
                          className="w-1.5 h-1.5 rounded-full bg-primary animate-bounce"
                          style={{ animationDelay: `${delay}ms` }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="px-4 py-3 border-t border-border bg-bg-card">
              <div className="flex gap-2 items-center">
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Escribe tu pregunta..."
                  className="flex-1 bg-bg-elevated border border-border text-text-primary placeholder:text-text-muted
                             text-sm font-body px-4 py-2.5 rounded-xl
                             focus:outline-none focus:ring-1 focus:ring-primary/50 focus:border-primary/50
                             transition-colors"
                />
                <button
                  onClick={sendMessage}
                  disabled={!input.trim() || isTyping}
                  aria-label="Enviar mensaje"
                  className="w-10 h-10 rounded-xl bg-primary text-bg-main flex items-center justify-center cursor-pointer
                             hover:bg-primary-light transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
