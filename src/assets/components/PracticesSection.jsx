import React from 'react';
import { motion } from 'framer-motion';

const PracticesSection = () => {
    const cards = [
        {
            title: "Healing Library",
            description: "High-fidelity audio visualizers with categories organized by Life Challenge. Add tracks to your daily ritual.",
            position: "left"
        },
        {
            title: "Remote Healing",
            description: "Secure video rooms for Reiki sessions. Integrated payments and practitioner cards with verified ratings.",
            position: "right"
        },
        {
            title: "Growth Tracker",
            description: "Track 'Minutes Healed' and 'Mood Shifts'. Private journaling integration to process post-session thoughts effectively.",
            position: "left"
        }
    ];

    return (
        <>
            {/* First Section: Centered Heading */}
            <section className="min-h-[80vh] bg-[#f5f0e6] px-8 md:px-20 pt-32 pb-12 flex flex-col items-center justify-center relative">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                    viewport={{ once: true }}
                    className="text-center"
                >
                    <h1 className="font-playfair text-[#2c2c2c] text-6xl md:text-9xl font-black leading-[0.95] tracking-tight">
                        Clean.<br />
                        Clinical.<br />
                        <span className="italic font-light">Holistic.</span>
                    </h1>
                </motion.div>

                {/* Scroll Indicator */}
                <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2">
                    <div className="w-6 h-10 border-2 border-[#2c2c2c]/30 rounded-full flex items-start justify-center p-2">
                        <motion.div
                            animate={{ y: [0, 12, 0] }}
                            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                            className="w-1.5 h-1.5 bg-[#2c2c2c]/50 rounded-full"
                        />
                    </div>
                </div>
            </section>

            {/* Card Sections - Alternating Left/Right */}
            <div className="flex flex-col gap-0">
                {cards.map((card, index) => (
                    <section
                        key={index}
                        className="min-h-[70vh] bg-[#f5f0e6] px-8 md:px-20 py-12 flex items-center relative"
                    >
                        {/* Vertical Line */}
                        <div className="absolute left-1/2 top-0 bottom-0 w-px bg-[#2c2c2c]/10" />

                        {/* Navigation Dots */}
                        <div className="absolute right-8 top-1/2 transform -translate-y-1/2 flex flex-col gap-3">
                            {cards.map((_, i) => (
                                <div
                                    key={i}
                                    className={`w-2 h-2 rounded-full ${i === index ? 'bg-[#2c2c2c]' : 'bg-[#2c2c2c]/30'}`}
                                />
                            ))}
                        </div>

                        {/* Card */}
                        <motion.div
                            initial={{
                                opacity: 0,
                                y: 80
                            }}
                            whileInView={{
                                opacity: 1,
                                y: 0
                            }}
                            transition={{
                                duration: 0.9,
                                ease: [0.22, 1, 0.36, 1],
                                delay: 0.2
                            }}
                            viewport={{ once: true, amount: 0.3 }}
                            className={`max-w-md bg-white/60 backdrop-blur-sm border border-[#2c2c2c]/10 rounded-3xl p-8 shadow-lg ${card.position === 'left'
                                ? 'ml-0 md:ml-20'
                                : 'ml-auto mr-0 md:mr-20'
                                }`}
                        >
                            <h3 className="font-playfair text-[#2c2c2c] text-3xl md:text-4xl font-bold mb-4">
                                {card.title}
                            </h3>
                            <p className="text-[#2c2c2c]/80 text-base leading-relaxed mb-6 font-inter">
                                {card.description}
                            </p>
                            {/* Image placeholder */}
                            <div className="w-full h-48 bg-[#e8e3d6] rounded-2xl overflow-hidden flex items-center justify-center">
                                <span className="text-[#2c2c2c]/50 text-sm">Image: {card.title}</span>
                            </div>
                        </motion.div>

                        {/* Circle indicator on the line */}
                        <div className={`absolute left-1/2 transform -translate-x-1/2 ${card.position === 'left' ? 'top-1/3' : 'top-1/2'
                            }`}>
                            <div className="w-3 h-3 rounded-full border-2 border-[#2c2c2c]/50 bg-[#f5f0e6]" />
                        </div>
                    </section>
                ))}
            </div>
        </>
    );
};

export default PracticesSection;
