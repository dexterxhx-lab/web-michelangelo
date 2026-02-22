import { Product, CategoryType } from '@/types';
import { products, categories } from '@/data/products';
import { Locale } from '@/lib/i18n';

// Tipos para el chatbot
export interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
  products?: Product[];
  quickReplies?: QuickReply[];
}

export interface QuickReply {
  id: string;
  label: string;
  value: string;
  icon?: string;
}

export interface ChatContext {
  preferences: {
    dietary?: 'vegetarian' | 'none';
    spicy?: boolean;
    budget?: 'low' | 'medium' | 'high';
    people?: number;
  };
  viewedProducts: string[];
  cartItems: string[];
  currentCategory?: CategoryType;
}

// Motor de recomendaciones inteligente
export class ChatbotEngine {
  private context: ChatContext;
  private locale: Locale;

  constructor(locale: Locale = 'es') {
    this.locale = locale;
    this.context = {
      preferences: {},
      viewedProducts: [],
      cartItems: []
    };
  }

  // Actualizar contexto
  updateContext(updates: Partial<ChatContext>) {
    this.context = { ...this.context, ...updates };
  }

  // Procesar mensaje del usuario
  processMessage(userMessage: string): Message {
    const lowerMessage = userMessage.toLowerCase();

    // Detectar intenciones
    if (this.isGreeting(lowerMessage)) {
      return this.generateGreeting();
    }

    if (this.isAskingForRecommendation(lowerMessage)) {
      return this.generateRecommendation();
    }

    if (this.isAskingAboutVegetarian(lowerMessage)) {
      return this.showVegetarianOptions();
    }

    if (this.isAskingAboutPopular(lowerMessage)) {
      return this.showPopularProducts();
    }

    if (this.isAskingForPeople(lowerMessage)) {
      const people = this.extractNumberOfPeople(lowerMessage);
      return this.recommendForPeople(people);
    }

    if (this.isAskingAboutCategory(lowerMessage)) {
      const category = this.detectCategory(lowerMessage);
      return this.showCategoryProducts(category);
    }

    if (this.isAskingAboutPrice(lowerMessage)) {
      return this.showBudgetOptions();
    }

    if (this.isAskingAboutDelivery(lowerMessage)) {
      return this.answerDeliveryQuestion();
    }

    if (this.isAskingAboutHours(lowerMessage)) {
      return this.answerHoursQuestion();
    }

    // Búsqueda por keywords
    const searchResults = this.searchProducts(lowerMessage);
    if (searchResults.length > 0) {
      return this.showSearchResults(searchResults);
    }

    // No entendió, ofrecer opciones
    return this.generateHelpOptions();
  }

  // Detección de intenciones
  private isGreeting(msg: string): boolean {
    const greetings = ['hola', 'buenas', 'hello', 'hi', 'hey'];
    return greetings.some(g => msg.includes(g));
  }

  private isAskingForRecommendation(msg: string): boolean {
    const keywords = ['recomienda', 'sugiere', 'que pido', 'recommend', 'suggest', 'no sé'];
    return keywords.some(k => msg.includes(k));
  }

  private isAskingAboutVegetarian(msg: string): boolean {
    const keywords = ['vegetariano', 'vegetarian', 'sin carne', 'veggie'];
    return keywords.some(k => msg.includes(k));
  }

  private isAskingAboutPopular(msg: string): boolean {
    const keywords = ['popular', 'vendido', 'favorito', 'best seller', 'más pedido'];
    return keywords.some(k => msg.includes(k));
  }

  private isAskingForPeople(msg: string): boolean {
    const keywords = ['persona', 'people', 'para', 'somos'];
    return keywords.some(k => msg.includes(k));
  }

  private isAskingAboutCategory(msg: string): boolean {
    const keywords = ['pizza', 'pasta', 'lasagna', 'asado', 'parrilla', 'bebida'];
    return keywords.some(k => msg.includes(k));
  }

  private isAskingAboutPrice(msg: string): boolean {
    const keywords = ['precio', 'costo', 'cuanto', 'barato', 'economico', 'price', 'cheap'];
    return keywords.some(k => msg.includes(k));
  }

  private isAskingAboutDelivery(msg: string): boolean {
    const keywords = ['delivery', 'domicilio', 'envío', 'entregar', 'llevar'];
    return keywords.some(k => msg.includes(k));
  }

  private isAskingAboutHours(msg: string): boolean {
    const keywords = ['horario', 'abierto', 'cerrado', 'hora', 'hours', 'open'];
    return keywords.some(k => msg.includes(k));
  }

  // Extractores
  private extractNumberOfPeople(msg: string): number {
    const numbers = msg.match(/\d+/);
    return numbers ? parseInt(numbers[0]) : 2;
  }

  private detectCategory(msg: string): CategoryType | null {
    if (msg.includes('pizza') && msg.includes('especial')) return 'pizzas-especiales';
    if (msg.includes('pizza')) return 'pizzas-tradicionales';
    if (msg.includes('pasta')) return 'pastas';
    if (msg.includes('lasagna') || msg.includes('lasaña')) return 'lasagna';
    if (msg.includes('asado') || msg.includes('parrilla') || msg.includes('carne')) return 'asados';
    if (msg.includes('entrada')) return 'entradas';
    if (msg.includes('bebida')) return 'bebidas';
    if (msg.includes('menu') || msg.includes('ejecutivo')) return 'menu-ejecutivo';
    return null;
  }

  // Generadores de respuestas
  private generateGreeting(): Message {
    const texts = {
      es: '¡Hola! 👋 Soy tu asistente virtual de Michelangelo\'s. Estoy aquí para ayudarte a encontrar el plato perfecto. ¿Qué te gustaría ordenar hoy?',
      en: 'Hello! 👋 I\'m your Michelangelo\'s virtual assistant. I\'m here to help you find the perfect dish. What would you like to order today?'
    };

    return {
      id: Date.now().toString(),
      text: texts[this.locale],
      sender: 'bot',
      timestamp: new Date(),
      quickReplies: [
        { id: '1', label: this.locale === 'es' ? '🍕 Pizzas' : '🍕 Pizzas', value: 'pizzas' },
        { id: '2', label: this.locale === 'es' ? '🍝 Pastas' : '🍝 Pasta', value: 'pastas' },
        { id: '3', label: this.locale === 'es' ? '🥩 Parrilla' : '🥩 Grill', value: 'parrilla' },
        { id: '4', label: this.locale === 'es' ? '💡 Sorpréndeme' : '💡 Surprise me', value: 'recommend' }
      ]
    };
  }

  private generateRecommendation(): Message {
    const hour = new Date().getHours();
    let recommended: Product[] = [];

    // Recomendación basada en hora
    if (hour >= 12 && hour < 15) {
      // Almuerzo: Menú ejecutivo
      recommended = products.filter(p => p.category === 'menu-ejecutivo').slice(0, 3);
    } else if (hour >= 18 && hour < 22) {
      // Cena: Pizzas familiares y combos
      recommended = products.filter(p => 
        p.category === 'pizzas-especiales' && p.popular
      ).slice(0, 3);
    } else {
      // Fuera de horario pico: Populares
      recommended = products.filter(p => p.popular).slice(0, 3);
    }

    const texts = {
      es: `¡Claro! Basado en la hora actual, te recomiendo estos platos populares:`,
      en: `Sure! Based on the current time, I recommend these popular dishes:`
    };

    return {
      id: Date.now().toString(),
      text: texts[this.locale],
      sender: 'bot',
      timestamp: new Date(),
      products: recommended,
      quickReplies: [
        { id: '1', label: this.locale === 'es' ? '👀 Ver más' : '👀 See more', value: 'more' },
        { id: '2', label: this.locale === 'es' ? '🔍 Otra cosa' : '🔍 Something else', value: 'other' }
      ]
    };
  }

  private showVegetarianOptions(): Message {
    const vegetarianProducts = products.filter(p => p.vegetarian).slice(0, 4);

    const texts = {
      es: `¡Excelente elección! 🌱 Tenemos ${vegetarianProducts.length} opciones vegetarianas deliciosas:`,
      en: `Excellent choice! 🌱 We have ${vegetarianProducts.length} delicious vegetarian options:`
    };

    return {
      id: Date.now().toString(),
      text: texts[this.locale],
      sender: 'bot',
      timestamp: new Date(),
      products: vegetarianProducts
    };
  }

  private showPopularProducts(): Message {
    const popularProducts = products.filter(p => p.popular).slice(0, 4);

    const texts = {
      es: `🏆 Estos son los favoritos de nuestros clientes:`,
      en: `🏆 These are our customers' favorites:`
    };

    return {
      id: Date.now().toString(),
      text: texts[this.locale],
      sender: 'bot',
      timestamp: new Date(),
      products: popularProducts
    };
  }

  private recommendForPeople(numPeople: number): Message {
    let recommended: Product[] = [];
    let text = '';

    if (numPeople <= 2) {
      // Pizzas personales o platos individuales
      recommended = products.filter(p => 
        p.sizes.some(s => s.size === 'small' || s.size === 'unico')
      ).slice(0, 3);
      text = this.locale === 'es' 
        ? `Para ${numPeople} persona${numPeople > 1 ? 's' : ''}, te recomiendo:`
        : `For ${numPeople} person${numPeople > 1 ? 's' : ''}, I recommend:`;
    } else if (numPeople <= 4) {
      // Pizzas familiares
      recommended = products.filter(p => 
        p.category === 'pizzas-tradicionales' || p.category === 'pizzas-especiales'
      ).slice(0, 3);
      text = this.locale === 'es'
        ? `Perfecto para ${numPeople} personas, prueba estas opciones:`
        : `Perfect for ${numPeople} people, try these options:`;
    } else {
      // Combos grandes o múltiples pizzas
      recommended = products.filter(p => 
        p.category === 'pizzas-especiales' || p.category === 'lasagna'
      ).slice(0, 3);
      text = this.locale === 'es'
        ? `Para un grupo de ${numPeople}, te sugiero combinar:`
        : `For a group of ${numPeople}, I suggest combining:`;
    }

    return {
      id: Date.now().toString(),
      text,
      sender: 'bot',
      timestamp: new Date(),
      products: recommended
    };
  }

  private showCategoryProducts(category: CategoryType | null): Message {
    if (!category) return this.generateHelpOptions();

    const categoryProducts = products.filter(p => p.category === category).slice(0, 4);
    const categoryInfo = categories.find(c => c.id === category);

    const text = this.locale === 'es'
      ? `${categoryInfo?.icon} ${categoryInfo?.name} - ${categoryInfo?.description}`
      : `${categoryInfo?.icon} ${categoryInfo?.name} - ${categoryInfo?.description}`;

    return {
      id: Date.now().toString(),
      text,
      sender: 'bot',
      timestamp: new Date(),
      products: categoryProducts
    };
  }

  private showBudgetOptions(): Message {
    // Productos ordenados por precio
    const budget = [...products].sort((a, b) => 
      a.sizes[0].price - b.sizes[0].price
    ).slice(0, 4);

    const texts = {
      es: '💰 Aquí tienes opciones con excelente relación calidad-precio:',
      en: '💰 Here are options with excellent value for money:'
    };

    return {
      id: Date.now().toString(),
      text: texts[this.locale],
      sender: 'bot',
      timestamp: new Date(),
      products: budget
    };
  }

  private answerDeliveryQuestion(): Message {
    const texts = {
      es: '🚚 ¡Sí, hacemos domicilios!\n\n✓ Envío gratis en compras mayores a $80.000\n✓ Tiempo estimado: 30-45 minutos\n✓ Cobertura: Cartagena centro y alrededores\n\n¿Te gustaría ver el menú?',
      en: '🚚 Yes, we deliver!\n\n✓ Free shipping on orders over $80,000\n✓ Estimated time: 30-45 minutes\n✓ Coverage: Cartagena downtown and surroundings\n\nWould you like to see the menu?'
    };

    return {
      id: Date.now().toString(),
      text: texts[this.locale],
      sender: 'bot',
      timestamp: new Date(),
      quickReplies: [
        { id: '1', label: this.locale === 'es' ? '📖 Ver menú' : '📖 See menu', value: 'menu' },
        { id: '2', label: this.locale === 'es' ? '🍕 Pizzas' : '🍕 Pizzas', value: 'pizzas' }
      ]
    };
  }

  private answerHoursQuestion(): Message {
    const texts = {
      es: '🕐 Nuestro horario:\n\n📅 Lunes a Jueves: 12:00 PM - 10:00 PM\n📅 Viernes a Domingo: 12:00 PM - 11:00 PM\n\n¿Qué te gustaría ordenar?',
      en: '🕐 Our hours:\n\n📅 Monday to Thursday: 12:00 PM - 10:00 PM\n📅 Friday to Sunday: 12:00 PM - 11:00 PM\n\nWhat would you like to order?'
    };

    return {
      id: Date.now().toString(),
      text: texts[this.locale],
      sender: 'bot',
      timestamp: new Date(),
      quickReplies: [
        { id: '1', label: this.locale === 'es' ? '🍕 Ver pizzas' : '🍕 See pizzas', value: 'pizzas' },
        { id: '2', label: this.locale === 'es' ? '💡 Recomiéndame' : '💡 Recommend', value: 'recommend' }
      ]
    };
  }

  private searchProducts(query: string): Product[] {
    return products.filter(p => 
      p.name.toLowerCase().includes(query) ||
      p.description.toLowerCase().includes(query) ||
      p.ingredients?.some(i => i.toLowerCase().includes(query))
    ).slice(0, 4);
  }

  private showSearchResults(results: Product[]): Message {
    const texts = {
      es: `🔍 Encontré ${results.length} resultado${results.length > 1 ? 's' : ''} para ti:`,
      en: `🔍 I found ${results.length} result${results.length > 1 ? 's' : ''} for you:`
    };

    return {
      id: Date.now().toString(),
      text: texts[this.locale],
      sender: 'bot',
      timestamp: new Date(),
      products: results
    };
  }

  private generateHelpOptions(): Message {
    const texts = {
      es: 'Puedo ayudarte con:\n\n• Recomendaciones personalizadas\n• Buscar por categoría\n• Opciones vegetarianas\n• Info de delivery\n• Horarios\n\n¿Qué te gustaría saber?',
      en: 'I can help you with:\n\n• Personalized recommendations\n• Search by category\n• Vegetarian options\n• Delivery info\n• Hours\n\nWhat would you like to know?'
    };

    return {
      id: Date.now().toString(),
      text: texts[this.locale],
      sender: 'bot',
      timestamp: new Date(),
      quickReplies: [
        { id: '1', label: this.locale === 'es' ? '💡 Recomiéndame' : '💡 Recommend', value: 'recommend' },
        { id: '2', label: this.locale === 'es' ? '🍕 Ver pizzas' : '🍕 See pizzas', value: 'pizzas' },
        { id: '3', label: this.locale === 'es' ? '🌱 Vegetariano' : '🌱 Vegetarian', value: 'vegetarian' },
        { id: '4', label: this.locale === 'es' ? '🚚 Delivery' : '🚚 Delivery', value: 'delivery' }
      ]
    };
  }
}
