import React, { useState } from 'react';
import { motion } from 'framer-motion';
import FlowFieldBackground from './FlowFieldBackground';

const ModulesSection = () => {
    const [selectedCategory, setSelectedCategory] = useState("All");

    const categories = ["All", "Meditation", "Soundscapes", "Breathwork", "Neuro-Sync", "Deep Sleep"];

    const modules = [
        {
            id: 1,
            title: "Mindful Breathing",
            category: "Breathwork",
            description: "Learn ancient breathing techniques to calm your nervous system and reduce stress.",
            duration: "15 min",
            level: "Beginner",
            image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?q=80&w=600&auto=format&fit=crop"
        },
        {
            id: 2,
            title: "Sound Healing",
            category: "Soundscapes",
            description: "Experience the therapeutic power of frequency-based sound therapy.",
            duration: "20 min",
            level: "Intermediate",
            image: "https://images.unsplash.com/photo-1511295742364-917e70351634?q=80&w=600&auto=format&fit=crop"
        },
        {
            id: 3,
            title: "Energy Alignment",
            category: "Meditation",
            description: "Balance your chakras and restore natural energy flow through guided meditation.",
            duration: "30 min",
            level: "Advanced",
            image: "https://images.unsplash.com/photo-1518005020951-eccb494ad742?q=80&w=600&auto=format&fit=crop"
        },
        {
            id: 4,
            title: "Deep Relaxation",
            category: "Deep Sleep",
            description: "Progressive relaxation combined with visualization techniques.",
            duration: "25 min",
            level: "Beginner",
            image: "https://images.unsplash.com/photo-1542002107-1678149eb015?q=80&w=600&auto=format&fit=crop"
        }
    ];

    const filteredModules = selectedCategory === "All"
        ? modules
        : modules.filter(m => m.category === selectedCategory);

    return (
        <section id="modules" className="min-h-screen bg-[#f5f0e6] text-[#2c2c2c] px-8 md:px-20 py-32 flex flex-col items-center relative overflow-hidden">
            {/* Background Particles (Flow Field) */}
            <FlowFieldBackground />

            {/* Background Decorative Elements */}
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#86b973]/5 rounded-full blur-[120px] pointer-events-none z-0"></div>
            <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-[#d65a31]/5 rounded-full blur-[150px] pointer-events-none z-0"></div>

            {/* Main Header Area */}
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                className="w-full max-w-4xl text-center mb-16 relative z-10"
            >
                <h1 className="font-playfair text-7xl md:text-9xl font-black tracking-tighter mb-2 text-[#2c2c2c]">
                    HEAL
                </h1>
                <p className="font-playfair italic text-2xl md:text-3xl text-[#2c2c2c]/40 mb-8">
                    Modules
                </p>

                <p className="font-inter text-[#2c2c2c]/60 text-sm md:text-base max-w-xl mx-auto mb-12 tracking-wide leading-relaxed">
                    With 432Hz + Deep Resonance + Brainwave Entrainment <br className="hidden md:block" />
                    to create stunning transformations in your mental state.
                </p>

                {/* Search Bar Container */}
                <div className="w-full max-w-2xl mx-auto mb-10">
                    <div className="relative group">
                        <textarea
                            placeholder="Describe your current state or need..."
                            className="w-full bg-white/40 border border-[#2c2c2c]/10 backdrop-blur-md rounded-2xl p-6 h-32 text-[#2c2c2c] placeholder:text-[#2c2c2c]/20 focus:outline-none focus:border-[#2c2c2c]/40 transition-all resize-none font-inter text-lg"
                        />
                        <div className="absolute bottom-4 right-4 text-[10px] text-[#2c2c2c]/20 font-mono tracking-tighter">
                            Press ⌘+Enter to search
                        </div>
                    </div>
                </div>

                {/* Category Selection */}
                <div className="flex flex-col items-center gap-6 mb-12">
                    <span className="text-[10px] font-bold tracking-[0.3em] text-[#2c2c2c]/30 uppercase">SELECT TYPE</span>
                    <div className="flex flex-wrap justify-center gap-3">
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setSelectedCategory(cat)}
                                className={`px-6 py-2 rounded-xl text-xs font-semibold transition-all duration-300 border ${selectedCategory === cat
                                    ? "bg-[#2c2c2c] border-[#2c2c2c] text-white shadow-lg"
                                    : "bg-white/40 border-[#2c2c2c]/5 text-[#2c2c2c]/40 hover:border-[#2c2c2c]/20 hover:text-[#2c2c2c]"
                                    }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Main Action Button */}
                <motion.button
                    whileHover={{ scale: 1.05, backgroundColor: "#75a363" }}
                    whileTap={{ scale: 0.95 }}
                    className="px-12 py-4 bg-[#86b973] text-white rounded-xl font-bold text-sm transition-all shadow-lg shadow-[#86b973]/20 uppercase tracking-widest overflow-hidden relative group"
                >
                    <span className="relative z-10">Search Modules</span>
                    <div className="absolute inset-0 bg-black/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                </motion.button>
            </motion.div>

            {/* Modules Grid (Filtered) - Updated to Stacked Style */}
            <div className="w-full max-w-6xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12 relative z-10 mt-12 mb-32">
                {filteredModules.map((module, index) => (
                    <motion.div
                        key={module.id}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
                        viewport={{ once: true }}
                        className="flex flex-col group cursor-pointer"
                    >
                        {/* Stacked Image Effect */}
                        <div className="relative aspect-[4/3] mb-6">
                            {/* Back Cards */}
                            <div className="absolute inset-x-8 -top-3 h-full bg-black/5 rounded-2xl scale-95 origin-bottom rotate-[-3deg] group-hover:rotate-[-6deg] transition-transform duration-500"></div>
                            <div className="absolute inset-x-4 -top-1.5 h-full bg-black/5 rounded-2xl scale-100 origin-bottom rotate-[2deg] group-hover:rotate-[4deg] transition-transform duration-500"></div>

                            {/* Main Card */}
                            <div className="absolute inset-0 bg-[#e8e3d6] rounded-2xl overflow-hidden border border-[#2c2c2c]/5 shadow-sm">
                                <img
                                    src={module.image}
                                    alt={module.title}
                                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                                <div className="absolute top-4 right-4">
                                    <span className="text-[10px] font-inter font-bold text-white/90 bg-black/20 backdrop-blur-sm border border-white/10 px-3 py-1 rounded-full uppercase tracking-tighter">
                                        {module.level}
                                    </span>
                                </div>
                            </div>
                        </div>

                        <div className="flex justify-between items-start px-1">
                            <div>
                                <span className="text-[9px] font-bold text-[#86b973] tracking-[0.2em] uppercase mb-1 block">{module.category}</span>
                                <h3 className="font-playfair text-xl font-bold text-[#2c2c2c] group-hover:text-[#86b973] transition-colors">{module.title}</h3>
                                <div className="flex items-center gap-3 mt-1.5">
                                    <span className="text-[9px] font-bold text-[#2c2c2c]/40 uppercase tracking-tight">{module.duration}</span>
                                    <span className="w-1 h-1 rounded-full bg-[#2c2c2c]/20"></span>
                                    <button className="text-[9px] font-bold text-[#2c2c2c]/60 hover:text-[#2c2c2c] transition-colors uppercase tracking-[0.1em] flex items-center gap-1 group/btn">
                                        START SESSION <span className="text-[14px] group-hover/btn:translate-x-1 transition-transform inline-block">→</span>
                                    </button>
                                </div>
                            </div>
                            <button className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-black/5 transition-colors mt-2">
                                <div className="flex flex-col gap-0.5">
                                    <div className="w-0.5 h-0.5 rounded-full bg-[#2c2c2c]/40"></div>
                                    <div className="w-0.5 h-0.5 rounded-full bg-[#2c2c2c]/40"></div>
                                    <div className="w-0.5 h-0.5 rounded-full bg-[#2c2c2c]/40"></div>
                                </div>
                            </button>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Bottom Credits */}
            <div className="mt-auto pb-12 flex items-center gap-6 text-[10px] text-[#2c2c2c]/20 font-medium tracking-wide">
                <span>HEAR N HEAL</span>
                <span>•</span>
                <span>CURATED BY AI</span>
                <span>•</span>
                <span>432HZ COMPLIANT</span>
            </div>
        </section>
    );
};

export default ModulesSection;
