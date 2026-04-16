import React from 'react';
import { motion } from 'framer-motion';

const SessionsSection = () => {
    const sessions = [
        {
            id: 1,
            title: "Private Sound Healing",
            type: "Online Session",
            duration: "60 mins",
            instructor: "Elena R.",
            price: "$85",
            description: "A personalized 1-on-1 sound healing session using a live stream of crystal bowls.",
            image: "https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=600&auto=format&fit=crop"
        },
        {
            id: 2,
            title: "Guided Breathwork",
            type: "Online Session",
            duration: "45 mins",
            instructor: "Marcus T.",
            price: "$60",
            description: "Deep somatic breathwork journey to release trapped emotions and anxiety.",
            image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?q=80&w=600&auto=format&fit=crop"
        },
        {
            id: 3,
            title: "Reiki Energy Healing",
            type: "Online Session",
            duration: "60 mins",
            instructor: "Sarah M.",
            price: "$95",
            description: "Distance Reiki session focused on clearing blockages and energy balancing.",
            image: "https://images.unsplash.com/photo-1518005020951-eccb494ad742?q=80&w=600&auto=format&fit=crop"
        }
    ];

    return (
        <section className="min-h-screen bg-[#f5f0e6] text-[#2c2c2c] px-8 md:px-20 py-32 flex flex-col items-center relative overflow-hidden">
            {/* Background elements */}
            <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-[#b5e7a0]/10 rounded-full blur-[150px] pointer-events-none" />
            <div className="absolute bottom-[-10%] left-[-10%] w-[60%] h-[60%] bg-[#d65a31]/5 rounded-full blur-[150px] pointer-events-none" />

            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                className="w-full max-w-4xl text-center mb-20 relative z-10"
            >
                <h1 className="font-playfair text-6xl md:text-8xl font-black tracking-tighter mb-4 text-[#2c2c2c]">
                    SESSIONS
                </h1>
                <p className="font-playfair italic text-2xl md:text-3xl text-[#2c2c2c]/40 mb-8">
                    Online & Interactive
                </p>
                <p className="font-inter text-[#2c2c2c]/60 max-w-2xl mx-auto text-lg leading-relaxed">
                    Book your personalized 1-on-1 virtual sessions with our master healers and transform your energy from the comfort of your home.
                </p>
            </motion.div>

            <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 relative z-10 mb-20">
                {sessions.map((session, index) => (
                    <motion.div
                        key={session.id}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
                        viewport={{ once: true }}
                        className="bg-white rounded-[32px] p-6 shadow-xl border border-black/5 hover:-translate-y-2 transition-transform duration-500 flex flex-col"
                    >
                        <div className="w-full h-48 rounded-2xl overflow-hidden mb-6 relative">
                            <img src={session.image} alt={session.title} className="w-full h-full object-cover" />
                            <div className="absolute top-4 right-4 bg-black/30 backdrop-blur-md px-3 py-1 rounded-full border border-white/20">
                                <span className="text-[10px] font-bold text-white uppercase tracking-wider">{session.type}</span>
                            </div>
                        </div>

                        <div className="flex justify-between items-start mb-4">
                            <div>
                                <h3 className="font-playfair text-2xl font-bold text-[#2c2c2c]">{session.title}</h3>
                                <p className="text-[12px] font-bold text-[#86b973] uppercase tracking-wider mt-1">with {session.instructor}</p>
                            </div>
                            <span className="text-xl font-bold text-[#2c2c2c]">{session.price}</span>
                        </div>

                        <p className="text-[#2c2c2c]/60 text-sm mb-8 leading-relaxed flex-1">
                            {session.description}
                        </p>

                        <div className="flex items-center justify-between mt-auto">
                            <span className="text-[11px] font-bold text-[#2c2c2c]/40 uppercase tracking-wider flex items-center gap-2">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>
                                {session.duration}
                            </span>
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="px-6 py-2.5 bg-[#86b973] text-white text-[11px] font-bold uppercase tracking-wider rounded-xl shadow-md hover:shadow-lg transition-all"
                            >
                                Book Session
                            </motion.button>
                        </div>
                    </motion.div>
                ))}
            </div>
            
            <div className="mt-12 text-center text-[#2c2c2c]/30 text-sm font-medium">
                Need help deciding? Contact our support team for a free consultation.
            </div>
        </section>
    );
};

export default SessionsSection;
