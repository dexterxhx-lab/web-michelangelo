'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import Image from 'next/image';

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
            {/* Full-screen brand presentation video (Animated WebP) */}
            <div className="relative w-full h-full">
                <Image
                    src="https://zgsqvaeapxjswiphklvh.supabase.co/storage/v1/object/public/Michelangelo/videos/hero-presentation.webp"
                    alt="Michelangelo's Presentation"
                    fill
                    className="object-cover"
                    priority
                    unoptimized
                />
            </div>
        </motion.div>
    );
}
