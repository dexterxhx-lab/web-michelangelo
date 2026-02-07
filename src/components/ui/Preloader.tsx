'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import Image from 'next/image';

export default function Preloader() {
    const [isVisible, setIsVisible] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsVisible(false);
        }, 1500); // Reduced to 1.5s
        return () => clearTimeout(timer);
    }, []);

    if (!isVisible) return null;

    return (
        <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            animate={{ opacity: isVisible ? 1 : 0 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black"
        >
            <div className="relative flex flex-col items-center justify-center">
                {/* Simple Pizza Emoji Animation */}
                <motion.div
                    animate={{
                        scale: [1, 1.1, 1],
                        opacity: [1, 0.8, 1],
                    }}
                    transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                    className="relative w-64 h-64 mb-6"
                >
                    <Image
                        src="https://zgsqvaeapxjswiphklvh.supabase.co/storage/v1/object/public/Michelangelo/images/logo-processed.png"
                        alt="Loading..."
                        fill
                        className="object-contain"
                        priority
                    />
                </motion.div>

                <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="text-white font-condensed tracking-[0.3em] text-lg uppercase opacity-80 font-bold"
                >
                    Cargando...
                </motion.p>
            </div>
        </motion.div>
    );
}
