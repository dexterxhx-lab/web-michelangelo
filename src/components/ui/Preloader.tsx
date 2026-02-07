'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { useEffect, useState } from 'react';

export default function Preloader() {
    const [isVisible, setIsVisible] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsVisible(false);
        }, 2500); // Wait 2.5s to show animation
        return () => clearTimeout(timer);
    }, []);

    if (!isVisible) return null;

    return (
        <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            animate={{ opacity: isVisible ? 1 : 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black"
        >
            <div className="relative w-64 h-64 md:w-80 md:h-80 flex flex-col items-center justify-center">
                {/* Glow Effect behind */}
                <div className="absolute inset-0 bg-primary/20 blur-[60px] rounded-full animate-pulse"></div>

                {/* Authentic Preloader GIF */}
                <div className="relative z-10 w-full h-full">
                    {/* Using unoptimized for GIF to animate */}
                    <img
                        src="https://buddhapizza.od.ua/img/buddha_preloader_short.gif"
                        alt="Loading..."
                        className="w-full h-full object-contain"
                    />
                </div>

                <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="text-white font-condensed tracking-[0.2em] text-sm mt-4 uppercase opacity-70"
                >
                    Cargando el Zen...
                </motion.p>
            </div>
        </motion.div>
    );
}
