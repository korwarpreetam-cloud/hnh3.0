import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const testimonials = [
    {
        id: 1,
        name: "Michael Ross",
        role: "Tech Founder",
        short: "As a CEO, I'm emotionally drained...",
        full: "As a CEO, I'm emotionally drained and time-poor. The deep focus tools here are a game changer for my mental clarity and decision making in high-pressure environments.",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1000&auto=format&fit=crop",
        gridClass: "col-span-1 row-span-3" // Large Tall Vertical (Left)
    },
    {
        id: 2,
        name: "Sarah Jenkins",
        role: "University Student",
        short: "I was overwhelmed by exam anxiety...",
        full: "I was overwhelmed by exam anxiety and peer pressure. Hear n Heal gave me the quick relief I needed to sleep again and find my center during the hardest semester of my life.",
        image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1000&auto=format&fit=crop",
        gridClass: "col-span-2 row-span-1" // Top center (Wide/Large)
    },
    {
        id: 3,
        name: "David Chen",
        role: "Professional Athlete",
        short: "Recovery is more than physical...",
        full: "Recovery is more than physical; it's mental. Using these frequencies post-game has halved my perceived stress levels and improved my deep sleep quality significantly.",
        image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1000&auto=format&fit=crop",
        gridClass: "col-span-1 row-span-1" // Top right (Square)
    },
    {
        id: 4,
        name: "Elena Rodriguez",
        role: "Yoga Instructor",
        short: "The purity of sound here is unmatched...",
        full: "The purity of sound here is unmatched. I've integrated these programs into my advanced classes, and the feedback from my students has been transformative.",
        image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1000&auto=format&fit=crop",
        gridClass: "col-span-1 row-span-1" // Middle right (Square)
    },
    {
        id: 5,
        name: "James Wilson",
        role: "Creative Director",
        short: "A digital sanctuary for my busy mind...",
        full: "A digital sanctuary for my busy mind. When I hit a creative block, I put on the 432Hz sessions and the ideas start flowing again within minutes.",
        image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=1000&auto=format&fit=crop",
        gridClass: "col-span-2 row-span-2" // Bottom center (Large)
    },
    {
        id: 6,
        name: "Maya Patel",
        role: "Mental Health Advocate",
        short: "Finally, a science-backed approach...",
        full: "Finally, a science-backed approach to sound healing that actually respects the complexity of the human nervous system. This is the future of digital wellness.",
        image: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?q=80&w=1000&auto=format&fit=crop",
        gridClass: "col-span-1 row-span-1" // Bottom right (Square)
    }
];

const HealingStories = ({ theme }) => {
    const [hoveredIndex, setHoveredIndex] = useState(null);

    return (
        <section id="testimonials" className="relative h-screen bg-[#fdfcf0] dark:bg-black flex flex-col items-center justify-center overflow-hidden transition-colors duration-1000">
            {/* Page Border Gradients */}
            <div className={`absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-red-600/40 to-transparent z-50 ${theme === 'light' ? 'opacity-20' : 'opacity-100'}`}></div>
            <div className={`absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-orange-600/40 to-transparent z-50 ${theme === 'light' ? 'opacity-20' : 'opacity-100'}`}></div>
            <div className={`absolute top-0 left-0 w-[2px] h-full bg-gradient-to-b from-transparent via-red-600/20 to-transparent z-50 ${theme === 'light' ? 'opacity-20' : 'opacity-100'}`}></div>
            <div className={`absolute top-0 right-0 w-[2px] h-full bg-gradient-to-b from-transparent via-orange-600/20 to-transparent z-50 ${theme === 'light' ? 'opacity-20' : 'opacity-100'}`}></div>

            {/* Dynamic Background Gradient on Hover */}
            <div
                className={`absolute inset-0 z-0 transition-opacity duration-1000 ease-in-out pointer-events-none ${hoveredIndex !== null ? 'opacity-100' : 'opacity-0'}`}
                style={{
                    background: theme === 'dark'
                        ? 'radial-gradient(circle at center, rgba(220, 38, 38, 0.1) 0%, rgba(249, 115, 22, 0.05) 30%, transparent 70%)'
                        : 'radial-gradient(circle at center, rgba(220, 38, 38, 0.08) 0%, rgba(249, 115, 22, 0.03) 30%, transparent 70%)'
                }}
            />

            {/* Fog/Cloud effect at top */}
            <div className="absolute top-0 left-0 w-full h-[150px] z-30 pointer-events-none select-none">
                <div className={`absolute inset-0 bg-gradient-to-t from-transparent ${theme === 'dark' ? 'via-black/30 to-black' : 'via-[#fdfcf0]/30 to-[#fdfcf0]'} transition-all duration-700`}></div>
                <motion.div
                    animate={{
                        x: [-100, 100],
                        opacity: [0.05, 0.2, 0.05]
                    }}
                    transition={{
                        duration: 18,
                        repeat: Infinity,
                        ease: "linear"
                    }}
                    className="absolute top-0 left-[-20%] w-[140%] h-full opacity-30 pointer-events-none"
                    style={{
                        backgroundImage: `radial-gradient(ellipse at center, ${theme === 'dark' ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.03)'} 0%, transparent 70%)`,
                        filter: 'blur(70px)'
                    }}
                />
            </div>

            <div className="w-[85%] max-w-[1400px] relative z-10 flex flex-col items-center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1.2, ease: "easeOut" }}
                    viewport={{ once: true }}
                    className="text-center mb-10"
                >
                    <span className="text-[#86b973] dark:text-[#b5e7a0] text-[10px] font-bold tracking-[0.5em] uppercase transition-colors duration-500">VOICES OF RESONANCE</span>
                    <h2 className="font-playfair text-black dark:text-white text-5xl md:text-7xl font-black mt-2 transition-colors duration-500">
                        Healing <span className={`italic font-medium ${theme === 'dark' ? 'text-white/40' : 'text-black/20'}`}>Stories</span>
                    </h2>
                </motion.div>

                {/* Grid Container */}
                <div className="grid grid-cols-1 md:grid-cols-4 grid-rows-3 gap-4 w-full h-[70vh] max-h-[700px]">
                    {testimonials.map((item, index) => (
                        <TestimonialCard
                            key={item.id}
                            item={item}
                            index={index}
                            theme={theme}
                            onHover={() => setHoveredIndex(index)}
                            onLeave={() => setHoveredIndex(null)}
                        />
                    ))}
                </div>
            </div>

            {/* Fog/Cloud effect at bottom */}
            <div className="absolute bottom-0 left-0 w-full h-[150px] z-30 pointer-events-none select-none">
                <div className={`absolute inset-0 bg-gradient-to-b from-transparent ${theme === 'dark' ? 'via-black/30 to-black' : 'via-[#fdfcf0]/30 to-[#fdfcf0]'} transition-all duration-700`}></div>
            </div>
        </section>
    );
};

const TestimonialCard = ({ item, index, theme, onHover, onLeave }) => {
    const [isHovered, setIsHovered] = useState(false);

    const handleMouseEnter = () => {
        setIsHovered(true);
        onHover();
    };

    const handleMouseLeave = () => {
        setIsHovered(false);
        onLeave();
    };

    // Determine unique starting positions for each card to simulate "gathering"
    const getInitialProps = (idx) => {
        const base = { opacity: 0, filter: "blur(20px)", scale: 0.9 };
        switch (idx) {
            case 0: return { ...base, x: -150 }; // Left
            case 1: return { ...base, y: -100 }; // Top
            case 2: return { ...base, x: 150, y: -100 }; // Top-Right
            case 3: return { ...base, x: 150 }; // Right
            case 4: return { ...base, y: 150 }; // Bottom
            case 5: return { ...base, x: 150, y: 100 }; // Bottom-Right
            default: return { ...base, y: 50 };
        }
    };

    return (
        <motion.div
            initial={getInitialProps(index)}
            whileInView={{ x: 0, y: 0, opacity: 1, filter: "blur(0px)", scale: 1 }}
            transition={{
                duration: 1.8,
                delay: index * 0.12,
                ease: [0.25, 1, 0.5, 1]
            }}
            viewport={{ once: false, amount: 0.1 }}
            className={`relative rounded-2xl overflow-hidden group cursor-pointer ${item.gridClass} ${theme === 'dark' ? 'bg-white/5 border-white/10' : 'bg-black/5 border-black/10 shadow-lg'} border transition-all duration-500`}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
        >
            <img
                src={item.image}
                alt={item.name}
                className={`absolute inset-0 w-full h-full object-cover grayscale ${theme === 'dark' ? 'opacity-40' : 'opacity-60'} group-hover:grayscale-0 group-hover:opacity-70 transition-all duration-1000 group-hover:scale-105`}
            />

            {/* Gradient Overlay Theme Accent */}
            <div className={`absolute inset-0 bg-gradient-to-t ${theme === 'dark' ? 'from-black via-black/40' : 'from-[#fdfcf0] via-[#fdfcf0]/40'} to-transparent opacity-95 transition-all duration-700`}></div>
            <div className="absolute inset-0 bg-gradient-to-br from-red-600/0 via-orange-600/0 to-red-500/0 group-hover:from-red-600/20 group-hover:via-orange-600/10 group-hover:to-red-500/5 transition-all duration-1000"></div>

            {/* Content Container */}
            <div className="absolute inset-0 p-5 flex flex-col justify-end">
                <div className="relative z-10 transition-all duration-500 transform">
                    <motion.div
                        animate={{ y: isHovered ? -12 : 0 }}
                        className="flex flex-col gap-1"
                    >
                        <div className="flex items-center gap-2">
                            <div className={`h-[1px] w-4 ${theme === 'dark' ? 'bg-[#b5e7a0]/50' : 'bg-[#86b973]/50'}`}></div>
                            <span className={`${theme === 'dark' ? 'text-[#b5e7a0]' : 'text-[#86b973]'} text-[8px] font-bold tracking-widest uppercase`}>{item.role}</span>
                        </div>
                        <h3 className={`${theme === 'dark' ? 'text-white' : 'text-black'} font-playfair text-lg font-bold leading-tight transition-colors duration-500`}>{item.name}</h3>

                        <AnimatePresence mode="wait">
                            {!isHovered ? (
                                <motion.p
                                    key="short"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    className={`${theme === 'dark' ? 'text-white/50' : 'text-black/50'} text-[10px] italic font-inter line-clamp-1 transition-colors duration-500`}
                                >
                                    "{item.short}"
                                </motion.p>
                            ) : (
                                <motion.p
                                    key="full"
                                    initial={{ opacity: 0, y: 8 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: 8 }}
                                    className={`${theme === 'dark' ? 'text-white/80' : 'text-black/80'} text-[10px] font-inter leading-tight transition-colors duration-500`}
                                >
                                    "{item.full}"
                                </motion.p>
                            )}
                        </AnimatePresence>
                    </motion.div>
                </div>
            </div>

            {/* Decorative Stars */}
            <div className={`absolute top-4 left-5 flex gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-500`}>
                {[...Array(5)].map((_, i) => (
                    <span key={i} className={`${theme === 'dark' ? 'text-[#b5e7a0]' : 'text-[#86b973]'} text-[8px]`}>★</span>
                ))}
            </div>
        </motion.div>
    );
};

export default HealingStories;
