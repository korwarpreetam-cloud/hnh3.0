import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import FlowFieldBackground from './FlowFieldBackground';

const ModulesSection = () => {
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [searchTerm, setSearchTerm] = useState("");
    const [activeSearchTerm, setActiveSearchTerm] = useState("");
    const [selectedModule, setSelectedModule] = useState(null);
    const [guestModal, setGuestModal] = useState(false);

    const handleModuleSelect = async (module) => {
        const token = localStorage.getItem('hnh_token');
        if (token) {
            setSelectedModule(module); // Member mode, allow directly
            return;
        }

        // Guest mode intercept
        const guestToken = localStorage.getItem('hnh_guest_token');
        if (!guestToken) {
            setSelectedModule(module); 
            return;
        }

        try {
            const res = await fetch('http://localhost:8000/api/guest/check-access', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    guest_token: guestToken,
                    duration_predicted: parseInt(module.duration) || 5
                })
            });
            if (res.ok) {
                // Allowed
                setSelectedModule(module);
            } else if (res.status === 403) {
                // Denied due to limit
                setGuestModal(true);
            } else {
                setSelectedModule(module); // Fallback
            }
        } catch (e) {
            console.error("Guest access hit failed, allowing offline play", e);
            setSelectedModule(module);
        }
    };

    // Track session history for the dashboard
    const logSessionToDashboard = async (module) => {
        try {
            const token = localStorage.getItem('hnh_token');
            if (token) {
                // Real Async Backend API
                await fetch('http://localhost:8000/api/history/start', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
                    body: JSON.stringify({
                        title: module.title,
                        category: module.category,
                        mood_before: null
                    })
                }).catch(err => console.error("Tracking API failed", err));
            }

            // Fallback UI Local Storage
            const history = JSON.parse(localStorage.getItem('hnh_session_history') || '[]');
            const newEntry = {
                title: module.title,
                type: module.category,
                duration: module.duration,
                date: "Today",
                rawDate: new Date().getTime(),
                icon: module.category === "Soundscapes" ? "🎵" : 
                      module.category === "Breathwork" ? "🌬️" : "✨",
                color: "#86b973"
            };
            const updatedHistory = [newEntry, ...history].slice(0, 15);
            localStorage.setItem('hnh_session_history', JSON.stringify(updatedHistory));
        } catch (e) {
            console.error("Failed to save history", e);
        }
    };

    const handlePlayMusic = (module) => {
        logSessionToDashboard(module);
    };

    const modules = [
        {
            id: 1,
            title: "Mindful Breathing",
            category: "Breathwork",
            description: "Learn ancient breathing techniques to calm your nervous system and reduce stress.",
            duration: "15 min",
            level: "Beginner",
            image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?q=80&w=600&auto=format&fit=crop",
            audioSrc: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3"
        },
        {
            id: 2,
            title: "Sound Healing",
            category: "Soundscapes",
            description: "Experience the therapeutic power of frequency-based sound therapy.",
            duration: "20 min",
            level: "Intermediate",
            image: "https://images.unsplash.com/photo-1511295742364-917e70351634?q=80&w=600&auto=format&fit=crop",
            audioSrc: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
        },
        {
            id: 3,
            title: "Energy Alignment",
            category: "Meditation",
            description: "Balance your chakras and restore natural energy flow through guided meditation.",
            duration: "30 min",
            level: "Advanced",
            image: "https://images.unsplash.com/photo-1518005020951-eccb494ad742?q=80&w=600&auto=format&fit=crop",
            audioSrc: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3"
        },
        {
            id: 4,
            title: "Deep Relaxation",
            category: "Deep Sleep",
            description: "Progressive relaxation combined with visualization techniques.",
            duration: "25 min",
            level: "Beginner",
            image: "https://images.unsplash.com/photo-1542002107-1678149eb015?q=80&w=600&auto=format&fit=crop",
            audioSrc: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3"
        },
        {
            id: 5,
            title: "Ambient River Station",
            category: "Soundscapes",
            description: "Live streaming ambient river sounds for focus.",
            duration: "Live",
            level: "All Levels",
            image: "https://images.unsplash.com/photo-1436891620584-47fd0e565afb?q=80&w=600&auto=format&fit=crop"
        },
        {
            id: 6,
            title: "432Hz Miracle Station",
            category: "Soundscapes",
            description: "Continuous 432Hz algorithmic generated music.",
            duration: "Live",
            level: "All Levels",
            image: "https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=600&auto=format&fit=crop"
        },
        {
            id: 7,
            title: "Tibetan Bowls Station",
            category: "Soundscapes",
            description: "Authentic Tibetan singing bowl continuous stream.",
            duration: "Live",
            level: "All Levels",
            image: "https://images.unsplash.com/photo-1601058497548-f247dfe338d6?q=80&w=600&auto=format&fit=crop"
        },
        {
            id: 8,
            title: "Deep Space Station",
            category: "Soundscapes",
            description: "Ambient deep space resonance for deep work.",
            duration: "Live",
            level: "All Levels",
            image: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?q=80&w=600&auto=format&fit=crop",
            audioSrc: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3"
        },
        {
            id: 9,
            title: "Solfeggio Frequency Station",
            category: "Soundscapes",
            description: "Rotating Solfeggio frequencies live stream.",
            duration: "Live",
            level: "All Levels",
            image: "https://images.unsplash.com/photo-1518609878373-06d740f60d8b?q=80&w=600&auto=format&fit=crop",
            audioSrc: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3"
        }
    ];

    const categories = ["All", "Meditation", "Soundscapes", "Breathwork", "Neuro-Sync", "Deep Sleep"];

    const handleSearch = () => {
        setActiveSearchTerm(searchTerm.toLowerCase());
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
            handleSearch();
        }
    };

    const filteredModules = modules.filter(m => {
        const matchesCategory = selectedCategory === "All" || m.category === selectedCategory;
        const matchesSearch = activeSearchTerm === "" || 
                              m.title.toLowerCase().includes(activeSearchTerm) || 
                              m.description.toLowerCase().includes(activeSearchTerm);
        return matchesCategory && matchesSearch;
    });

    const heroImage = filteredModules.length > 0 ? filteredModules[0].image : modules[0].image;

    return (
        <section id="modules" className="min-h-screen bg-[#f5f0e6] text-[#2c2c2c] pb-32 flex flex-col relative overflow-hidden">
            {/* Hero Section */}
            <div className="relative w-full h-[60vh] min-h-[450px] bg-[#2c2c2c]">
                <img src={heroImage} alt="Hero" className="w-full h-full object-cover opacity-80" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#f5f0e6] via-[#f5f0e6]/40 to-transparent"></div>
                
                {/* Search Header */}
                <div className="absolute top-24 right-8 md:top-36 md:right-20 z-20 flex flex-col items-end gap-2">
                    <div className="relative group w-[250px] md:w-[300px]">
                        <input
                            type="text"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            onKeyDown={handleKeyDown}
                            placeholder="Search sessions..."
                            className="w-full bg-white/20 border border-[#2c2c2c]/20 backdrop-blur-md rounded-full px-5 py-2.5 text-[#2c2c2c] placeholder:text-[#2c2c2c]/50 focus:outline-none focus:border-[#2c2c2c] transition-all font-inter text-xs font-bold"
                        />
                        <button onClick={handleSearch} className="absolute right-4 top-1/2 -translate-y-1/2 text-[#2c2c2c]/50 hover:text-[#2c2c2c] transition-colors">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
                        </button>
                    </div>
                </div>

                {/* Top Corner Dropdown Mimic */}
                <div className="absolute top-32 left-8 md:top-36 md:left-20">
                    <div className="border border-[#2c2c2c]/30 text-[#2c2c2c] px-6 py-2 rounded-md font-bold text-xs uppercase tracking-widest backdrop-blur-md bg-white/20 hover:bg-white/40 cursor-pointer transition-colors shadow-sm">
                        {selectedCategory} <span className="ml-2 text-[8px]">▼</span>
                    </div>
                </div>

                {/* Bottom Hero Content */}
                <div className="absolute bottom-0 left-0 w-full px-8 md:px-20 pb-0">
                    <h1 className="text-6xl md:text-[100px] font-playfair font-black text-[#2c2c2c] leading-none mb-6 tracking-tighter">
                        {selectedCategory === "All" ? "Healing" : selectedCategory}
                    </h1>
                    
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 overflow-hidden">
                        {/* Fake Tabs mapping to categories */}
                        <div className="flex gap-8 overflow-x-auto pb-4 hide-scrollbar w-full md:w-auto text-[#2c2c2c]">
                            {categories.map((cat) => (
                                <button
                                    key={cat}
                                    onClick={() => setSelectedCategory(cat)}
                                    className={`text-[12px] font-bold uppercase tracking-[0.15em] shrink-0 transition-colors ${
                                        selectedCategory === cat
                                            ? 'text-[#2c2c2c] border-b-2 border-[#86b973] pb-1'
                                            : 'text-[#2c2c2c]/50 hover:text-[#2c2c2c] pb-1'
                                    }`}
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>

                        {/* Action Buttons */}
                        <div className="flex items-center gap-4 pb-4 shrink-0">
                            <button className="px-8 py-3 bg-[#86b973] text-white rounded-full font-bold text-[11px] uppercase tracking-wider shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all">
                                PLAY SESSION
                            </button>
                            <button className="w-11 h-11 rounded-full border border-[#2c2c2c]/20 flex items-center justify-center hover:bg-[#2c2c2c]/5 transition-colors text-[#2c2c2c]">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Grid Section */}
            <div className="px-8 md:px-20 pt-12">
                <div className="flex justify-between items-center mb-8">
                    <h2 className="text-xl md:text-2xl font-bold text-[#2c2c2c] font-inter">Curated Sessions</h2>
                    <div className="flex bg-[#2c2c2c]/5 rounded-md p-1 border border-[#2c2c2c]/10">
                        <button className="px-5 py-1.5 text-[11px] font-bold bg-white shadow-sm rounded text-[#2c2c2c]">Popular</button>
                        <button className="px-5 py-1.5 text-[11px] font-bold text-[#2c2c2c]/50 hover:text-[#2c2c2c]">New</button>
                    </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 gap-y-10">
                    {filteredModules.map((module) => (
                        <div key={module.id} className="group cursor-pointer flex flex-col" onClick={() => handleModuleSelect(module)}>
                            {/* Square Image Box */}
                            <div className="w-full aspect-square mb-4 overflow-hidden rounded-[4px] bg-[#2c2c2c]/5 relative shadow-sm border border-black/5">
                                <img src={module.image} alt={module.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-in-out" />
                                <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                    <div className="w-14 h-14 rounded-full bg-[#86b973] flex items-center justify-center text-white scale-75 group-hover:scale-100 transition-transform duration-300 shadow-xl">
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M5 3v18l15-9L5 3z"></path></svg>
                                    </div>
                                </div>
                            </div>
                            {/* Text Info */}
                            <h3 className="font-bold text-[#2c2c2c] text-sm md:text-[15px] truncate mb-0.5">{module.title}</h3>
                            <p className="text-[12px] font-medium text-[#2c2c2c]/50 truncate">{module.category}</p>
                            <p className="text-[10px] text-[#2c2c2c]/30 mt-1 uppercase tracking-wider">{module.duration}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Guest Limit Modal */}
            <AnimatePresence>
                {guestModal && (
                    <motion.div 
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[200] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
                    >
                        <motion.div 
                            initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 20 }}
                            className="bg-[#f5f0e6] p-10 rounded-xl shadow-2xl max-w-md w-full relative"
                        >
                            <button onClick={() => setGuestModal(false)} className="absolute top-4 right-4 text-[#2c2c2c]/50 hover:text-[#2c2c2c] font-bold text-lg">✕</button>
                            <h2 className="text-2xl font-playfair text-[#2c2c2c] mb-4 font-black">Pause and Reflect</h2>
                            <p className="text-[#2c2c2c]/70 font-inter mb-8 leading-relaxed text-sm">
                                You've reached the end of your free guest exploration. To continue listening and to unlock personalized tracking, recommendations, and unlimited sessions, sign in to your sanctuary.
                            </p>
                            <div className="flex flex-col gap-3">
                                <Link to="/login" className="w-full bg-[#86b973] shadow-md text-white border border-[#86b973] text-center p-3 rounded font-bold uppercase tracking-wider text-xs transition-colors hover:-translate-y-0.5 hover:shadow-lg">
                                    Unlock Your Journey
                                </Link>
                                <button onClick={() => setGuestModal(false)} className="w-full bg-transparent text-[#2c2c2c] text-center p-2 rounded font-bold uppercase tracking-wider text-xs opacity-60 hover:opacity-100 transition-opacity">
                                    Maybe Later
                                </button>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Bottom Sticky Player Widget */}
            <AnimatePresence>
                {selectedModule && (
                    <motion.div
                        initial={{ y: "100%" }}
                        animate={{ y: 0 }}
                        exit={{ y: "100%" }}
                        transition={{ type: "spring", stiffness: 350, damping: 30 }}
                        className="fixed bottom-0 left-0 w-full h-24 bg-[#1e1e1e] border-t border-white/10 shadow-[0_-10px_30px_rgba(0,0,0,0.2)] z-[100] flex items-center justify-between px-4 md:px-8"
                    >
                        {/* Currently Playing Info Section */}
                        <div className="flex items-center gap-4 w-1/4 min-w-[200px]">
                            <img src={selectedModule.image} alt="Playing" className="w-14 h-14 object-cover rounded shadow-md" />
                            <div className="flex flex-col">
                                <span className="text-white text-sm font-bold truncate pr-4">{selectedModule.title}</span>
                                <span className="text-white/50 text-[11px] truncate">{selectedModule.category}</span>
                            </div>
                        </div>

                        {/* Middle Audio Player Section */}
                        <div className="flex-1 flex justify-center max-w-2xl px-4">
                            {selectedModule.audioSrc ? (
                                <audio 
                                    autoPlay
                                    controls 
                                    className="w-full h-10 filter invert contrast-150 grayscale outline-none" 
                                    onPlay={() => handlePlayMusic(selectedModule)}
                                    src={selectedModule.audioSrc} 
                                />
                            ) : (
                                <div className="text-white/40 text-sm italic py-2 flex items-center gap-2">
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M10 9l-6 6v4h4l6-6m4-4l-4 4"/></svg>
                                    Audio stream fetching...
                                </div>
                            )}
                        </div>

                        {/* Right Tools & Extras */}
                        <div className="flex items-center justify-end gap-5 w-1/4 min-w-[150px] text-white/50">
                            <button className="hover:text-white transition-colors">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
                            </button>
                            <button className="hover:text-white transition-colors">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 5v14M5 12h14"/></svg>
                            </button>
                            <button className="hover:text-white transition-colors">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>
                            </button>
                            <button onClick={() => setSelectedModule(null)} className="hover:text-[#d65a31] ml-4 transition-colors">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6L6 18M6 6l12 12"/></svg>
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
};

export default ModulesSection;
