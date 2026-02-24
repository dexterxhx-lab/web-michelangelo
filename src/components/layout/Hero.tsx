'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

// Professional SVG Icons for floating ingredients
const CheeseIcon = ({ className }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <defs>
            <linearGradient id="cheese-gradient-hero" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FFC107" />
                <stop offset="100%" stopColor="#FF9800" />
            </linearGradient>
        </defs>
        <path d="M4 18L12 4l8 14H4z" strokeLinejoin="round" fill="url(#cheese-gradient-hero)" fillOpacity="0.3" stroke="#FFC107" />
        <circle cx="9" cy="12" r="1.5" fill="#FFC107" opacity="0.8" />
        <circle cx="14" cy="14" r="1.5" fill="#FFC107" opacity="0.8" />
        <circle cx="11" cy="16" r="1" fill="#FFC107" opacity="0.6" />
    </svg>
);

const TomatoIcon = ({ className }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <defs>
            <linearGradient id="tomato-gradient-hero" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#FF5722" />
                <stop offset="100%" stopColor="#D32F2F" />
            </linearGradient>
        </defs>
        <circle cx="12" cy="14" r="8" fill="url(#tomato-gradient-hero)" fillOpacity="0.4" stroke="#FF5722" />
        <path d="M12 6c-1.5-2-3-3-3-3s2-1 3 0c1-1 3 0 3 0s-1.5 1-3 3z" fill="#4CAF50" stroke="#4CAF50" strokeLinecap="round" />
    </svg>
);

const BasilIcon = ({ className }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <defs>
            <linearGradient id="basil-gradient-hero" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#66BB6A" />
                <stop offset="100%" stopColor="#2E7D32" />
            </linearGradient>
        </defs>
        <path d="M12 22V10" stroke="#4CAF50" strokeWidth="2" strokeLinecap="round" />
        <path d="M12 10c-4 0-6-3-6-6h12c0 3-2 6-6 6z" fill="url(#basil-gradient-hero)" fillOpacity="0.4" stroke="#4CAF50" />
        <path d="M8 12c-3 1-5 4-5 4s3 0 5-2" fill="url(#basil-gradient-hero)" fillOpacity="0.3" stroke="#4CAF50" strokeLinecap="round" />
        <path d="M16 12c3 1 5 4 5 4s-3 0-5-2" fill="url(#basil-gradient-hero)" fillOpacity="0.3" stroke="#4CAF50" strokeLinecap="round" />
    </svg>
);

const OliveIcon = ({ className }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <defs>
            <linearGradient id="olive-gradient-hero" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#8BC34A" />
                <stop offset="100%" stopColor="#558B2F" />
            </linearGradient>
        </defs>
        <ellipse cx="12" cy="14" rx="6" ry="8" fill="url(#olive-gradient-hero)" fillOpacity="0.4" stroke="#8BC34A" />
        <ellipse cx="12" cy="12" rx="2" ry="3" fill="#D32F2F" fillOpacity="0.8" stroke="#C62828" />
        <path d="M10 4c1-2 4-2 4 0" stroke="#558B2F" strokeWidth="2" strokeLinecap="round" />
    </svg>
);

const MushroomIcon = ({ className }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <defs>
            <linearGradient id="mushroom-gradient-hero" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#BCAAA4" />
                <stop offset="100%" stopColor="#8D6E63" />
            </linearGradient>
        </defs>
        <path d="M12 12c-5 0-9-3-9-6s4-4 9-4 9 1 9 4-4 6-9 6z" fill="url(#mushroom-gradient-hero)" fillOpacity="0.5" stroke="#8D6E63" />
        <path d="M9 12v8c0 1 1 2 3 2s3-1 3-2v-8" fill="#EFEBE9" stroke="#8D6E63" />
        <circle cx="8" cy="8" r="1" fill="#EFEBE9" opacity="0.6" />
        <circle cx="14" cy="6" r="1.5" fill="#EFEBE9" opacity="0.6" />
    </svg>
);

const GarlicIcon = ({ className }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <defs>
            <linearGradient id="garlic-gradient-hero" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FAFAFA" />
                <stop offset="100%" stopColor="#E0E0E0" />
            </linearGradient>
        </defs>
        <path d="M12 4c-1-2-2-2-2-2s-3 2-3 6c0 3 2 6 5 8 3-2 5-5 5-8 0-4-3-6-3-6s-1 0-2 2z" fill="url(#garlic-gradient-hero)" fillOpacity="0.6" stroke="#BDBDBD" />
        <path d="M10 8c0 4 2 6 2 8" stroke="#BDBDBD" strokeLinecap="round" />
        <path d="M14 8c0 4-2 6-2 8" stroke="#BDBDBD" strokeLinecap="round" />
    </svg>
);

// Flame Icon for brand identity
const FlameIcon = ({ className }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none">
        <defs>
            <linearGradient id="flame-hero" x1="0%" y1="100%" x2="0%" y2="0%">
                <stop offset="0%" stopColor="#FF6F00" />
                <stop offset="50%" stopColor="#FF9800" />
                <stop offset="100%" stopColor="#FFC107" />
            </linearGradient>
        </defs>
        <path
            d="M12 2C10 4 8 6 8 9c0 1.5 0.5 3 2 4-1 0-2-1-2-3 0-1 0.5-2 1-3-2 2-3 4-3 6 0 4 3 7 6 7s6-3 6-7c0-3-2-6-4-8-0.5 1.5-1 2.5-2 3z"
            fill="url(#flame-hero)"
            stroke="#E65100"
            strokeWidth="0.5"
        />
    </svg>
);

export default function Hero() {
    // Floating animation for ingredients
    const floatingVariants = {
        animate: {
            y: [-15, 15, -15],
            rotate: [-8, 8, -8],
            transition: {
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut"
            }
        }
    };

    // Glow pulse animation
    const glowVariants = {
        animate: {
            scale: [1, 1.1, 1],
            opacity: [0.3, 0.6, 0.3],
            transition: {
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut"
            }
        }
    };

    return (
        <section className="relative h-[calc(100dvh-64px)] md:h-screen w-full flex items-center justify-center overflow-hidden bg-black">
            {/* Background Image / Animated Webp */}
            <div className="absolute inset-0 z-0">
                <Image
                    src="https://zgsqvaeapxjswiphklvh.supabase.co/storage/v1/object/public/Michelangelo/videos/hero-presentation.webp"
                    alt="Background Presentation"
                    fill
                    className="object-cover opacity-60"
                    priority
                    unoptimized
                />
            </div>

            {/* Enhanced gradient background - Adjusted for video visibility */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-black/60 z-0" />

            {/* Animated glow orbs */}
            <motion.div
                variants={glowVariants}
                animate="animate"
                className="absolute top-1/4 left-1/4 w-64 h-64 bg-accent-fire/10 rounded-full blur-[100px] z-0"
            />
            <motion.div
                variants={glowVariants}
                animate="animate"
                style={{ animationDelay: '1.5s' }}
                className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-gold-light/10 rounded-full blur-[100px] z-0"
            />

            {/* Central Logo with Flame */}
            <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
                className="relative z-10 text-center flex flex-col items-center"
            >
                {/* Logo container con proporciones acordes al logo completo */}
                <div className="relative w-[320px] h-[320px] md:w-[500px] md:h-[500px] mx-auto">
                    {/* Outer glow Oficial Fuego */}
                    <motion.div
                        animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.5, 0.3] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="absolute inset-0 bg-gradient-to-br from-accent-fire/20 to-gold-light/20 rounded-full blur-3xl"
                    />

                    {/* Restaurant Logo */}
                    <motion.div
                        animate={{ scale: [1, 1.02, 1] }}
                        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                        className="relative w-full h-full flex items-center justify-center"
                    >
                        <Image
                            src="https://zgsqvaeapxjswiphklvh.supabase.co/storage/v1/object/public/Michelangelo/images/logo-processed.png"
                            alt="Michelangelo's Pizzas - Fuego. Técnica. Sabor."
                            fill
                            className="object-contain drop-shadow-2xl"
                            priority
                        />
                    </motion.div>
                </div>

                {/* Call to Action Button / Scroll Indicator */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.5 }}
                    className="mt-12 md:mt-8 flex flex-col items-center justify-center gap-3"
                >
                    <span className="text-gold font-body uppercase tracking-[0.2em] text-sm opacity-80">
                        Descubre el Sabor
                    </span>
                    {/* Flecha animada sutil para incitar el scroll */}
                    <motion.div
                        animate={{ y: [0, 8, 0] }}
                        transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                        className="w-0.5 h-12 bg-gradient-to-b from-primary to-transparent"
                    />
                </motion.div>
            </motion.div>
        </section>
    );
}
