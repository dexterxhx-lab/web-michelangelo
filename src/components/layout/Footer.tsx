'use client';

import { MapPin, Phone, Instagram, Facebook, Clock } from 'lucide-react';
import { RESTAURANT_INFO } from '@/lib/constants';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-text-dark text-white mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Columna 1: Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-primary to-primary-light rounded-full flex items-center justify-center text-2xl">
                🍕
              </div>
              <div>
                <h3 className="text-2xl font-bold">{RESTAURANT_INFO.name}</h3>
                <p className="text-sm text-gray-400">{RESTAURANT_INFO.tagline}</p>
              </div>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">
              Pizzas artesanales, pastas frescas y lo mejor de la cocina italiana 
              en el corazón de Cartagena.
            </p>
          </div>

          {/* Columna 2: Contacto */}
          <div>
            <h4 className="text-lg font-bold mb-4">Contacto</h4>
            <div className="space-y-3">
              <a 
                href={RESTAURANT_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 text-gray-300 hover:text-primary transition-colors group"
              >
                <MapPin className="w-5 h-5 flex-shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
                <span className="text-sm">{RESTAURANT_INFO.address}</span>
              </a>

              <a 
                href={`tel:+57${RESTAURANT_INFO.phone.replace(/\s/g, '')}`}
                className="flex items-center gap-3 text-gray-300 hover:text-primary transition-colors group"
              >
                <Phone className="w-5 h-5 group-hover:scale-110 transition-transform" />
                <span className="text-sm">{RESTAURANT_INFO.phone}</span>
              </a>

              <div className="flex items-start gap-3 text-gray-300">
                <Clock className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <div className="text-sm">
                  <p>{RESTAURANT_INFO.schedule.weekdays}</p>
                  <p>{RESTAURANT_INFO.schedule.weekend}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Columna 3: Redes Sociales */}
          <div>
            <h4 className="text-lg font-bold mb-4">Síguenos</h4>
            <div className="space-y-3">
              <a 
                href={RESTAURANT_INFO.social.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-gray-300 hover:text-primary transition-colors group"
              >
                <Instagram className="w-5 h-5 group-hover:scale-110 transition-transform" />
                <span className="text-sm">{RESTAURANT_INFO.social.instagram.handle}</span>
              </a>

              <a 
                href={RESTAURANT_INFO.social.facebook.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-gray-300 hover:text-primary transition-colors group"
              >
                <Facebook className="w-5 h-5 group-hover:scale-110 transition-transform" />
                <span className="text-sm">{RESTAURANT_INFO.social.facebook.name}</span>
              </a>
            </div>

            {/* Botón CTA */}
            <a
              href={`https://wa.me/${RESTAURANT_INFO.whatsapp}?text=${encodeURIComponent("Hola! Me gustaría hacer un pedido en Michelangelo's 🍕")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-full font-semibold transition-all hover:scale-105"
            >
              <Phone className="w-5 h-5" />
              Pide por WhatsApp
            </a>
          </div>
        </div>

        {/* Línea divisoria */}
        <div className="border-t border-gray-700 pt-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
            <p>
              © {currentYear} {RESTAURANT_INFO.name}. Todos los derechos reservados.
            </p>
            <p>
              Hecho con ❤️ en Cartagena de Indias
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
