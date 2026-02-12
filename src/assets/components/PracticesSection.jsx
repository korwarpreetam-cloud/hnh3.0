import React from 'react';
import { motion } from 'framer-motion';
import AnimatedButton from './AnimatedButton';

const PracticesSection = ({ theme }) => {
    const practices = [
        {
            id: '01',
            title: "Breathwork",
            description: "Guided rhythmic breathing techniques to oxygenate the body and calm the nervous system.",
            image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?q=80&w=1000&auto=format&fit=crop"
        },
        {
            id: '02',
            title: "Sound Bath",
            description: "Deep immersion in frequency-tuned singing bowls and harmonic vibrations for cellular rest.",
            image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=1000&auto=format&fit=crop"
        },
        {
            id: '03',
            title: "Meditative Flow",
            description: "Slow-motion movement patterns synchronized with 432Hz ambient soundscapes.",
            image: "https://images.unsplash.com/photo-1599447421416-3414500d18a5?q=80&w=1000&auto=format&fit=crop"
        },
        {
            id: '04',
            title: "Frequency Therapy",
            description: "Precision-targeted audio frequencies designed to resonance with specific emotional states.",
            image: "https://images.unsplash.com/photo-1515377905703-c475d933e880?q=80&w=1000&auto=format&fit=crop"
        }
    ];

    return (
        <section id="practices" className={`relative h-screen ${theme === 'dark' ? 'dark bg-black' : 'bg-white'} overflow-hidden transition-colors duration-1000 flex flex-col items-center justify-center px-12 md:px-24`}>
            {/* Top Page transition (Fog from previous) */}
            <div className="absolute top-0 left-0 w-full h-[200px] z-20 pointer-events-none">
                <div className={`absolute inset-0 bg-gradient-to-t from-transparent ${theme === 'dark' ? 'to-black' : 'to-white'}`}></div>
            </div>

            <div className="w-full max-w-[1400px] flex flex-col gap-16 relative z-10">
                {/* Header Section */}
                <div className="flex flex-col md:flex-row justify-between items-end gap-8">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        viewport={{ once: false }}
                        className="max-w-xl"
                    >
                        <span className="text-[#86b973] dark:text-[#b5e7a0] text-[10px] font-bold tracking-[0.5em] uppercase">CURATED EXPERIENCES</span>
                        <h2 className="font-playfair text-black dark:text-white text-5xl md:text-8xl font-black mt-4 leading-none">
                            Our <br />
                            <span className={`italic font-medium ${theme === 'dark' ? 'text-white/40' : 'text-black/20'}`}>Practices</span>
                        </h2>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
                        className="max-w-xs text-right hidden md:block"
                    >
                        <p className="text-black/40 dark:text-white/40 text-xs uppercase tracking-widest leading-relaxed">
                            Each module is scientifically measured to align with your neural rhythms, fostering a state of effortless flow and deep silence.
                        </p>
                    </motion.div>
                </div>

                {/* Practices Grid */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 w-full h-[400px]">
                    {practices.map((practice, index) => (
                        <motion.div
                            key={practice.id}
                            initial={{ opacity: 0, y: 100 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 1.5, delay: index * 0.2, ease: [0.25, 1, 0.5, 1] }}
                            viewport={{ once: false }}
                            className="group relative h-full rounded-2xl overflow-hidden cursor-pointer"
                        >
                            {/* Background Image */}
                            <div className="absolute inset-0 transition-transform duration-1000 group-hover:scale-110">
                                <img
                                    src={practice.image}
                                    className={`w-full h-full object-cover grayscale transition-all duration-1000 group-hover:grayscale-0 ${theme === 'dark' ? 'brightness-[0.4]' : 'brightness-[1.1] saturate-[0.8]'}`}
                                    alt={practice.title}
                                />
                                <div className={`absolute inset-0 bg-gradient-to-t ${theme === 'dark' ? 'from-black via-black/40' : 'from-white via-white/40'} to-transparent transition-colors duration-700`}></div>
                            </div>

                            {/* Content */}
                            <div className="absolute inset-0 p-8 flex flex-col justify-between border border-transparent hover:border-[#86b973]/30 dark:hover:border-[#b5e7a0]/30 rounded-2xl transition-all duration-700">
                                <span className={`text-[#86b973] dark:text-[#b5e7a0] font-playfair text-4xl font-bold opacity-30 group-hover:opacity-100 transition-opacity duration-700`}>{practice.id}</span>

                                <div className="transform translate-y-8 group-hover:translate-y-0 transition-transform duration-700">
                                    <h4 className="text-black dark:text-white font-playfair text-2xl font-bold mb-3">{practice.title}</h4>
                                    <p className="text-black/0 dark:text-white/0 group-hover:text-black/60 dark:group-hover:text-white/60 text-[11px] leading-tight transition-all duration-700 overflow-hidden max-h-0 group-hover:max-h-20">
                                        {practice.description}
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Custom Decorative Line */}
                <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: '100%' }}
                    transition={{ duration: 2, ease: "easeInOut" }}
                    className="h-[1px] bg-gradient-to-r from-transparent via-[#86b973]/50 dark:via-[#b5e7a0]/50 to-transparent opacity-50"
                />
            </div>

            {/* Bottom transition gradient */}
            <div className="absolute bottom-0 left-0 w-full h-[100px] bg-gradient-to-b from-transparent to-black/10 transition-colors duration-1000"></div>
        </section>
    );
};

export default PracticesSection;
