import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import AnimatedButton from './AnimatedButton';

const HeaderV2 = ({ theme, toggleTheme }) => {
    return (
        <header className="absolute top-0 left-0 z-50 w-full px-12 md:px-20 py-10 flex justify-between items-center bg-transparent">
            {/* Logo/Brand */}
            <div className="flex items-center gap-3 scale-125 origin-left">
                <div className="w-10 h-10 bg-black/10 dark:bg-white/20 rounded-md flex items-center justify-center backdrop-blur-sm border border-black/20 dark:border-white/30 transition-colors duration-500">
                    <span className="text-black dark:text-white font-bold text-xl">H</span>
                </div>
                <h2 className="font-playfair text-2xl font-bold text-black dark:text-white tracking-tight transition-colors duration-500">Hear n Heal</h2>
            </div>

            {/* Navigation Pill */}
            <nav className="hidden lg:flex items-center bg-white/40 dark:bg-black/40 backdrop-blur-xl rounded-full px-12 py-4 border border-black/10 dark:border-white/20 gap-12 scale-110 shadow-lg dark:shadow-none transition-all duration-500">
                {['ABOUT', 'MODULES', 'SESSIONS', 'PRACTICES'].map((item) => (
                    <a
                        key={item}
                        href={`#${item.toLowerCase()}`}
                        className="text-[12px] font-inter font-bold tracking-[0.2em] text-black/60 dark:text-white/70 hover:text-black dark:hover:text-white transition-colors"
                    >
                        {item}
                    </a>
                ))}
                <div className="flex gap-1.5 ml-2">
                    <span className="w-2 h-2 rounded-full bg-black/40 dark:bg-white/50"></span>
                    <span className="w-2 h-2 rounded-full bg-black/10 dark:bg-white/20"></span>
                </div>
            </nav>

            {/* Right Side Actions */}
            <div className="flex items-center gap-6">
                {/* Theme Toggle Button */}
                <button
                    onClick={toggleTheme}
                    className="relative w-12 h-12 rounded-full flex items-center justify-center bg-black/5 dark:bg-white/10 hover:bg-black/10 dark:hover:bg-white/20 border border-black/10 dark:border-white/20 transition-all duration-500"
                >
                    <AnimatePresence mode="wait">
                        {theme === 'dark' ? (
                            <motion.span
                                key="sun"
                                initial={{ rotate: -90, opacity: 0 }}
                                animate={{ rotate: 0, opacity: 1 }}
                                exit={{ rotate: 90, opacity: 0 }}
                                className="text-white text-xl"
                            >
                                ☀️
                            </motion.span>
                        ) : (
                            <motion.span
                                key="moon"
                                initial={{ rotate: -90, opacity: 0 }}
                                animate={{ rotate: 0, opacity: 1 }}
                                exit={{ rotate: 90, opacity: 0 }}
                                className="text-black text-xl"
                            >
                                🌙
                            </motion.span>
                        )}
                    </AnimatePresence>
                </button>

                {/* Login Button */}
                <div className="scale-100 origin-right">
                    <AnimatedButton variant="primary" className="px-6 py-2.5 !text-[11px] flex items-center gap-2">
                        LOGIN <span className="text-xl">→</span>
                    </AnimatedButton>
                </div>
            </div>
        </header>
    );
};

export default HeaderV2;

