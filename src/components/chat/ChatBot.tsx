'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Send, Sparkles } from 'lucide-react';
import { ChatbotEngine, Message } from '@/lib/chatbot';
import { Locale } from '@/lib/i18n';
import { Product } from '@/types';
import Image from 'next/image';
import { formatPrice } from '@/lib/cart';

interface ChatBotProps {
  locale?: Locale;
  onAddToCart?: (product: Product) => void;
}

export default function ChatBot({ locale = 'es', onAddToCart }: ChatBotProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showProactiveBubble, setShowProactiveBubble] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const chatEngine = useRef(new ChatbotEngine(locale));
  const inactivityTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Scroll al final cuando hay nuevos mensajes
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Mensaje de bienvenida al abrir
  useEffect(() => {
    if (isOpen && messages.length === 0) {
      setTimeout(() => {
        const greeting = chatEngine.current.processMessage('hola');
        setMessages([greeting]);
      }, 500);
    }
  }, [isOpen]);

  // Actualizar locale del bot
  useEffect(() => {
    chatEngine.current = new ChatbotEngine(locale);
  }, [locale]);

  // Proactive message after 30 seconds of inactivity
  useEffect(() => {
    if (!isOpen && !showProactiveBubble) {
      inactivityTimerRef.current = setTimeout(() => {
        setShowProactiveBubble(true);
      }, 30000); // 30 seconds
    }

    return () => {
      if (inactivityTimerRef.current) {
        clearTimeout(inactivityTimerRef.current);
      }
    };
  }, [isOpen, showProactiveBubble]);

  const handleOpenChat = () => {
    setIsOpen(true);
    setShowProactiveBubble(false);
  };

  const handleSendMessage = () => {
    if (!inputText.trim()) return;

    // Agregar mensaje del usuario
    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputText,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsTyping(true);

    // Simular delay de respuesta del bot
    setTimeout(() => {
      const botResponse = chatEngine.current.processMessage(inputText);
      setMessages(prev => [...prev, botResponse]);
      setIsTyping(false);
    }, 800);
  };

  const handleQuickReply = (value: string) => {
    handleSendMessage();
    setInputText(value);
    setTimeout(() => {
      handleSendMessage();
    }, 100);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <>
      {/* Proactive Message Bubble */}
      <AnimatePresence>
        {showProactiveBubble && !isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.8 }}
            className="fixed bottom-40 right-6 z-30 max-w-xs"
          >
            <div className="bg-gradient-to-br from-[#1A1A1A] to-[#2C2C2C] text-white p-4 rounded-2xl shadow-2xl border border-primary/30 relative">
              <button
                onClick={() => setShowProactiveBubble(false)}
                className="absolute -top-2 -right-2 w-6 h-6 bg-gray-700 hover:bg-gray-600 rounded-full flex items-center justify-center text-xs"
              >
                ×
              </button>
              <p className="text-sm">
                👋 ¿Necesitas ayuda para elegir? ¡Pregúntame lo que quieras!
              </p>
              <button
                onClick={handleOpenChat}
                className="mt-2 w-full bg-primary hover:bg-primary-hover text-white text-sm py-2 px-4 rounded-lg transition-colors"
              >
                Abrir chat
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Botón flotante para abrir chat */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={handleOpenChat}
            className="fixed bottom-24 right-6 z-30 bg-gradient-to-br from-primary to-primary-light text-white p-4 rounded-full shadow-primary-hover group"
          >
            <Sparkles className="w-6 h-6" />

            {/* Badge "Nuevo" */}
            <span className="absolute -top-1 -right-1 bg-secondary text-text-dark px-2 py-0.5 rounded-full text-xs font-bold">
              IA
            </span>

            {/* Tooltip */}
            <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-text-dark text-white px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
              {locale === 'es' ? '¡Pregúntame lo que quieras!' : 'Ask me anything!'}
            </span>

            {/* Pulse animation */}
            <span className="absolute inset-0 rounded-full bg-primary animate-ping opacity-20"></span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Ventana de chat */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.3 }}
            className="fixed bottom-6 right-6 z-50 w-[380px] h-[600px] bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-primary to-primary-light text-white p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white/20 backdrop-blur rounded-full flex items-center justify-center">
                  <Sparkles className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold">
                    {locale === 'es' ? 'Asistente IA' : 'AI Assistant'}
                  </h3>
                  <p className="text-xs text-white/80">
                    {locale === 'es' ? 'En línea • Responde en segundos' : 'Online • Responds in seconds'}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-2 hover:bg-white/20 rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Mensajes */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-[#1A1A1B] custom-scrollbar">
              {messages.map((message) => (
                <div key={message.id}>
                  {/* Mensaje de texto */}
                  <div
                    className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[80%] rounded-2xl px-4 py-2 ${message.sender === 'user'
                        ? 'bg-primary text-white'
                        : 'bg-gray-800/50 text-white shadow-soft border border-gray-700/50'
                        }`}
                    >
                      <p className="text-sm whitespace-pre-line">{message.text}</p>
                    </div>
                  </div>

                  {/* Productos recomendados */}
                  {message.products && message.products.length > 0 && (
                    <div className="mt-3 space-y-2">
                      {message.products.map((product) => (
                        <motion.div
                          key={product.id}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          className="bg-white rounded-xl p-3 shadow-soft hover:shadow-medium transition-shadow cursor-pointer"
                        >
                          <div className="flex gap-3">
                            <div className="relative w-16 h-16 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0">
                              <Image
                                src={product.image}
                                alt={product.name}
                                fill
                                sizes="64px"
                                className="object-cover"
                              />
                            </div>
                            <div className="flex-1 min-w-0">
                              <h4 className="font-semibold text-sm text-text-dark truncate">
                                {product.name}
                              </h4>
                              <p className="text-xs text-text-muted line-clamp-1">
                                {product.description}
                              </p>
                              <div className="flex items-center justify-between mt-1">
                                <span className="text-sm font-bold text-primary">
                                  {formatPrice(product.sizes[0].price)}
                                </span>
                                {onAddToCart && (
                                  <button
                                    onClick={() => onAddToCart(product)}
                                    className="text-xs bg-primary/10 text-primary px-3 py-1 rounded-full hover:bg-primary hover:text-white transition-colors"
                                  >
                                    {locale === 'es' ? 'Agregar' : 'Add'}
                                  </button>
                                )}
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  )}

                  {/* Quick replies */}
                  {message.quickReplies && message.quickReplies.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {message.quickReplies.map((reply) => (
                        <button
                          key={reply.id}
                          onClick={() => handleQuickReply(reply.value)}
                          className="bg-white text-text-dark px-3 py-2 rounded-full text-xs font-medium shadow-soft hover:shadow-medium hover:bg-primary hover:text-white transition-all"
                        >
                          {reply.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}

              {/* Indicador de escritura */}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-white rounded-2xl px-4 py-3 shadow-soft">
                    <div className="flex gap-1">
                      <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                      <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                      <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                    </div>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="p-4 border-t border-gray-200 bg-white">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder={locale === 'es' ? 'Escribe tu pregunta...' : 'Type your question...'}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-sm"
                />
                <button
                  onClick={handleSendMessage}
                  disabled={!inputText.trim()}
                  className="bg-gradient-to-br from-primary to-primary-light text-white p-3 rounded-full hover:shadow-primary transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Send className="w-5 h-5" />
                </button>
              </div>
              <p className="text-xs text-text-muted text-center mt-2">
                {locale === 'es' ? 'IA puede cometer errores. Verifica información importante.' : 'AI can make mistakes. Check important information.'}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
