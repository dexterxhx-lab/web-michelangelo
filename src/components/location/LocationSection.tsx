'use client';

import { motion } from 'framer-motion';
import { MapPin, Clock, Phone, Navigation, ExternalLink } from 'lucide-react';

// Restaurant location data
const locationData = {
    name: "Michelangelo's Pizzas",
    address: "Cra. 3 #47-10",
    city: "Cartagena de Indias",
    state: "Bolívar",
    country: "Colombia",
    phone: "320 573 85 88",
    hours: [
        { days: "Lunes - Domingo", time: "6:00 PM - 11:00 PM" }
    ],
    coordinates: {
        lat: 10.4236,
        lng: -75.5472
    },
    googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Cra.+3+%2347-10+Cartagena+de+Indias+Colombia",
    // Google Maps embed URL (free, no API key required)
    embedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3924.0!2d-75.5472!3d10.4236!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTDCsDI1JzI1LjAiTiA3NcKwMzInNTAuMCJX!5e0!3m2!1ses!2sco!4v1707160000000"
};

// Delivery zone areas
const deliveryZones = [
    { name: "Centro Histórico", time: "20-30 min" },
    { name: "Bocagrande", time: "25-35 min" },
    { name: "Manga", time: "30-40 min" },
    { name: "Getsemaní", time: "15-25 min" },
];

export default function LocationSection() {
    return (
        <section id="ubicacion" className="relative py-16 bg-gradient-to-b from-[#0D0D0D] to-[#1A1A1A] overflow-hidden">
            {/* Background decorative elements */}
            <div className="absolute inset-0 opacity-5">
                <div className="absolute top-0 left-0 w-96 h-96 bg-primary rounded-full blur-[150px]" />
                <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary rounded-full blur-[150px]" />
            </div>

            <div className="container mx-auto px-4 relative z-10">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-12"
                >
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                            Encuéntranos
                        </span>
                    </h2>
                    <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                        Visítanos en el corazón de Cartagena o pide a domicilio
                    </p>
                </motion.div>

                <div className="grid lg:grid-cols-2 gap-8 items-start">
                    {/* Map Container */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="relative rounded-2xl overflow-hidden shadow-2xl border border-[#C68E5F]/20"
                    >
                        {/* Google Maps Embed */}
                        <div className="aspect-video w-full bg-gray-900">
                            <iframe
                                src={locationData.embedUrl}
                                width="100%"
                                height="100%"
                                style={{ border: 0 }}
                                allowFullScreen
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                title="Ubicación de Michelangelo's Pizzas"
                                className="w-full h-full min-h-[300px] md:min-h-[400px]"
                            />
                        </div>

                        {/* Open in Google Maps button */}
                        <a
                            href={locationData.googleMapsUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-sm text-gray-900 px-4 py-2 rounded-full flex items-center gap-2 hover:bg-white transition-all shadow-lg text-sm font-medium"
                        >
                            <Navigation className="w-4 h-4" />
                            Cómo llegar
                            <ExternalLink className="w-3 h-3" />
                        </a>
                    </motion.div>

                    {/* Info Cards */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                        className="space-y-6"
                    >
                        {/* Address Card */}
                        <div className="bg-gradient-to-br from-[#1A1A1A] to-[#2C2C2C] rounded-2xl p-6 border border-[#C68E5F]/20 shadow-xl">
                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center flex-shrink-0">
                                    <MapPin className="w-6 h-6 text-primary" />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-white mb-2">Dirección</h3>
                                    <p className="text-gray-300 text-lg">{locationData.address}</p>
                                    <p className="text-gray-400">{locationData.city}, {locationData.state}</p>
                                    <p className="text-gray-500 text-sm">{locationData.country}</p>
                                </div>
                            </div>
                        </div>

                        {/* Hours Card */}
                        <div className="bg-gradient-to-br from-[#1A1A1A] to-[#2C2C2C] rounded-2xl p-6 border border-[#C68E5F]/20 shadow-xl">
                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 bg-secondary/20 rounded-xl flex items-center justify-center flex-shrink-0">
                                    <Clock className="w-6 h-6 text-secondary" />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-white mb-2">Horario</h3>
                                    {locationData.hours.map((schedule, index) => (
                                        <div key={index} className="flex justify-between items-center">
                                            <span className="text-gray-300">{schedule.days}</span>
                                            <span className="text-primary font-semibold">{schedule.time}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Phone Card */}
                        <div className="bg-gradient-to-br from-[#1A1A1A] to-[#2C2C2C] rounded-2xl p-6 border border-[#C68E5F]/20 shadow-xl">
                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 bg-green-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
                                    <Phone className="w-6 h-6 text-green-500" />
                                </div>
                                <div className="flex-1">
                                    <h3 className="text-xl font-bold text-white mb-2">Contacto</h3>
                                    <a
                                        href={`tel:+57${locationData.phone.replace(/\s/g, '')}`}
                                        className="text-2xl font-bold text-green-500 hover:text-green-400 transition-colors"
                                    >
                                        {locationData.phone}
                                    </a>
                                    <p className="text-gray-500 text-sm mt-1">Pedidos y reservas</p>
                                </div>
                            </div>
                        </div>

                        {/* Delivery Zones */}
                        <div className="bg-gradient-to-br from-primary/10 to-secondary/10 rounded-2xl p-6 border border-primary/30">
                            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                                <span className="text-2xl">🛵</span>
                                Zonas de Entrega
                            </h3>
                            <div className="grid grid-cols-2 gap-3">
                                {deliveryZones.map((zone, index) => (
                                    <motion.div
                                        key={zone.name}
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        whileInView={{ opacity: 1, scale: 1 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: index * 0.1 }}
                                        className="bg-black/30 rounded-lg p-3 text-center"
                                    >
                                        <p className="text-white font-medium text-sm">{zone.name}</p>
                                        <p className="text-primary text-xs">{zone.time}</p>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* CTA Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.5 }}
                    className="mt-12 text-center"
                >
                    <a
                        href={`https://wa.me/57${locationData.phone.replace(/\s/g, '')}?text=Hola!%20Quiero%20hacer%20un%20pedido`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-3 bg-green-600 hover:bg-green-500 text-white px-8 py-4 rounded-full font-bold text-lg transition-all shadow-lg hover:shadow-green-500/25 hover:scale-105"
                    >
                        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                        </svg>
                        Pedir por WhatsApp
                    </a>
                </motion.div>
            </div>
        </section>
    );
}
