import React from 'react';
import { motion } from 'framer-motion';

const BannerCarousel = () => {
    return (
        <div className="relative h-screen w-full overflow-hidden flex items-center justify-center font-sans">
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1 }}
                className="absolute inset-0 w-full h-full"
            >
                {/* Background Image with Visual Enhancement */}
                <img
                    src="/video.jpg"
                    alt="Bir Billing Adventure"
                    className="absolute w-full h-full object-cover z-0 contrast-110 saturate-110"
                />

                {/* Subtle Overlay to manage Opacity/Cinematic look */}
                <div className="absolute inset-0 bg-black/20 z-10" />
            </motion.div>

            {/* Brand Name Overlay */}
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.5 }}
                className="relative z-20 text-center px-4"
            >
                <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold text-white drop-shadow-2xl">
                    <span className="bg-gradient-to-r from-sky-400 via-blue-500 to-cyan-400 bg-clip-text text-transparent">
                        Bir Billing
                    </span>
                </h1>
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 1 }}
                    className="mt-4 text-xl md:text-2xl text-white/90 font-light tracking-wide"
                >
                    Adventure Awaits
                </motion.p>
            </motion.div>
        </div>
    );
};

export default BannerCarousel;