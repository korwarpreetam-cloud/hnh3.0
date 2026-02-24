import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import AnimatedButton from './AnimatedButton';

const HeaderV2 = ({ isDark }) => {
    const textColor = isDark ? "text-white" : "text-[#2c2c2c]";
    const borderColor = isDark ? "border-white/10" : "border-black/10";
    const navBg = isDark ? "bg-white/10" : "bg-[#f5f0e6]/50";
    const logoBg = isDark ? "bg-white/10" : "bg-black/5";

    return (
        <header className="absolute top-0 left-0 z-50 w-full px-12 md:px-20 py-10 flex justify-between items-center bg-transparent">
            {/* Logo/Brand */}
            <Link to="/" className="flex items-center gap-3 scale-125 origin-left cursor-pointer">
                <div className={`w-10 h-10 ${logoBg} rounded-md flex items-center justify-center backdrop-blur-sm border ${borderColor} transition-colors duration-500`}>
                    <span className={`${textColor} font-bold text-xl`}>H</span>
                </div>
                <h2 className={`font-playfair text-2xl font-bold ${textColor} tracking-tight transition-colors duration-500`}>Hear n Heal</h2>
            </Link>

            {/* Navigation Pill */}
            <nav className={`hidden lg:flex items-center ${navBg} backdrop-blur-xl rounded-full px-12 py-4 border ${borderColor} gap-12 scale-110 shadow-sm transition-all duration-500`}>
                {['HOME', 'ABOUT', 'MODULES', 'SESSIONS', 'PRACTICES'].map((item) => (
                    <Link
                        key={item}
                        to={item === 'HOME' ? '/' : (item === 'MODULES' ? '/modules' : `/#${item.toLowerCase()}`)}
                        className={`text-[12px] font-inter font-bold tracking-[0.2em] ${isDark ? "text-white/60 hover:text-white" : "text-[#2c2c2c]/60 hover:text-[#d65a31]"} transition-all duration-300`}
                    >
                        <motion.span
                            whileHover={{ scale: 1.1, x: 2 }}
                            className="inline-block"
                        >
                            {item}
                        </motion.span>
                    </Link>
                ))}
                <div className="flex gap-1.5 ml-2">
                    <span className={`w-2 h-2 rounded-full ${isDark ? "bg-white/20" : "bg-[#d65a31]/80"}`}></span>
                    <span className={`w-2 h-2 rounded-full ${isDark ? "bg-white/10" : "bg-[#2c2c2c]/10"}`}></span>
                </div>
            </nav>

            {/* Right Side Actions */}
            <div className="flex items-center gap-6">
                {/* Login Button */}
                <Link to="/login" className="scale-100 origin-right">
                    <AnimatedButton variant="primary" className={`px-6 py-2.5 !bg-[#b5e7a0] !text-[#2c2c2c] !text-[11px] font-bold flex items-center gap-2 hover:!bg-white transition-all duration-300`}>
                        LOGIN <span className="text-xl">→</span>
                    </AnimatedButton>
                </Link>
            </div>
        </header>
    );
};

export default HeaderV2;
