'use client';

import { AnimatePresence } from 'framer-motion';
import Preloader from './Preloader';

export default function PreloaderWrapper() {
    return (
        <AnimatePresence mode="wait">
            <Preloader />
        </AnimatePresence>
    );
}
