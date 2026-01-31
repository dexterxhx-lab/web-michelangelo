// Información del restaurante
export const RESTAURANT_INFO = {
  name: "Michelangelo's",
  tagline: "Sabor Auténtico Italiano",
  address: "Cra. 3 #47-10, Cartagena de Indias, Bolívar",
  phone: "320 573 85 88",
  whatsapp: "573205738588", // Formato internacional sin espacios
  email: "contacto@michelangeloctg.com", // Ajustar si tienen uno real
  
  // Redes sociales
  social: {
    instagram: {
      handle: "@pizzeriamichelangeloctg",
      url: "https://instagram.com/pizzeriamichelangeloctg"
    },
    facebook: {
      name: "Pizzeria Michelangelo",
      url: "https://facebook.com/pizzeriamichelangelo"
    }
  },
  
  // Horarios (ajustar según corresponda)
  schedule: {
    weekdays: "Lunes a Jueves: 12:00 PM - 10:00 PM",
    weekend: "Viernes a Domingo: 12:00 PM - 11:00 PM"
  },
  
  // Google Maps
  googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Cra.+3+47-10+Cartagena+de+Indias",
  
  // Coordenadas aproximadas de Cartagena (centro histórico)
  coordinates: {
    lat: 10.4236,
    lng: -75.5517
  }
};

// Mensajes de WhatsApp predeterminados
export const WHATSAPP_MESSAGES = {
  general: "Hola! Me gustaría hacer un pedido en Michelangelo's 🍕",
  orderFromCart: (items: string, total: string) => 
    `Hola! Quiero hacer el siguiente pedido:\n\n${items}\n\nTotal: ${total}\n\n¿Está disponible?`,
};
