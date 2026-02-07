'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function Preloader() {
    const [isVisible, setIsVisible] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsVisible(false);
        }, 3000); // Extended to 3s to show full video
        return () => clearTimeout(timer);
    }, []);

    if (!isVisible) return null;

    return (
        <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            animate={{ opacity: isVisible ? 1 : 0 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black overflow-hidden"
        >
            {/* Full-screen brand presentation video */}
            <video
                autoPlay
                muted
                playsInline
                className="absolute inset-0 w-full h-full object-cover"
                src="https://zgsqvaeapxjswiphklvh.supabase.co/storage/v1/object/public/Michelangelo/videos/hero-presentation.webp"
            >
                <source
                    src="https://zgsqvaeapxjswiphklvh.supabase.co/storage/v1/object/public/Michelangelo/videos/hero-presentation.webp"
                    type="video/webp"
                />
            </video>
        </motion.div>
    );
}
