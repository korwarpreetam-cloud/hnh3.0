import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const AboutSection = () => {
    const sectionRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start end", "end start"]
    });

    // Scroll-linked transformations for the image
    const imageScale = useTransform(scrollYProgress, [0, 0.5], [0.7, 1]);
    const imageY = useTransform(scrollYProgress, [0, 0.5], [150, 0]);
    const imageOpacity = useTransform(scrollYProgress, [0, 0.3], [0, 1]);

    // Scroll-linked transformations for the text
    const textScale = useTransform(scrollYProgress, [0, 0.5], [0.85, 1]);
    const textY = useTransform(scrollYProgress, [0, 0.5], [100, 0]);
    const textOpacity = useTransform(scrollYProgress, [0, 0.4], [0, 1]);

    return (
        <section
            id="about"
            ref={sectionRef}
            className="dark relative min-h-screen bg-black flex flex-col lg:flex-row items-stretch overflow-hidden"
        >
            {/* Fog/Cloud effect at top for smooth transition from previous page */}
            <div className="absolute top-[-50px] left-0 w-full h-[200px] z-30 pointer-events-none select-none">
                <div className="absolute inset-0 bg-gradient-to-t from-transparent to-black"></div>
                <motion.div
                    animate={{
                        x: [100, -100],
                        opacity: [0.1, 0.3, 0.1]
                    }}
                    transition={{
                        duration: 12,
                        repeat: Infinity,
                        ease: "linear"
                    }}
                    className="absolute top-0 left-[-20%] w-[140%] h-full opacity-40 pointer-events-none"
                    style={{
                        backgroundImage: `radial-gradient(ellipse at center, rgba(0,0,0,0.05) 0%, transparent 70%)`,
                        filter: 'blur(50px)'
                    }}
                />
            </div>

            {/* Background Decorative Elements */}
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#86b973]/5 rounded-full blur-[120px] pointer-events-none"></div>
            <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-[#86b973]/10 rounded-full blur-[150px] pointer-events-none"></div>

            {/* Main Content Wrapper */}
            <div className="w-full h-full flex flex-col lg:flex-row items-stretch relative z-10">
                {/* Image Side - 40% Width, 100% Height on Desktop */}
                <motion.div
                    style={{ scale: imageScale, y: imageY, opacity: imageOpacity }}
                    className="w-full lg:w-[40%] h-[60vh] lg:h-screen relative overflow-hidden group"
                >
                    <img
                        src="https://i.pinimg.com/736x/ac/8e/61/ac8e61c1b3b21fd2a2662c7885e9dda2.jpg"
                        alt="Frequency Healing"
                        className="w-full h-full object-cover grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-1000 ease-in-out scale-110 group-hover:scale-100"
                    />

                    {/* Hover Reddish-Orange Gradient Overlay - INCREASED OPACITY */}
                    <div className="absolute inset-0 bg-gradient-to-r from-orange-600/0 via-red-600/0 to-orange-500/0 group-hover:from-orange-600/40 group-hover:via-red-600/30 group-hover:to-orange-500/10 transition-all duration-1000 pointer-events-none"></div>

                    {/* Gradient Fade at the end/bottom of the image */}
                    <div className="absolute bottom-0 left-0 w-full h-[30%] bg-gradient-to-t from-black via-black/40 to-transparent"></div>
                    {/* Side Blend */}
                    <div className="absolute inset-0 bg-gradient-to-r from-black/20 via-transparent to-transparent hidden lg:block"></div>
                </motion.div>

                {/* Text Content Side - 60% Width on Desktop */}
                <motion.div
                    style={{ scale: textScale, y: textY, opacity: textOpacity }}
                    className="w-full lg:w-[60%] flex flex-col justify-center px-8 md:px-24 py-20 relative"
                >
                    {/* Floating Glow on Right Side */}
                    <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[300px] h-full bg-gradient-to-l from-red-600/5 to-transparent pointer-events-none blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-1000"></div>

                    <div className="max-w-xl">
                        <div>
                            <span className="text-[#86b973] text-[10px] font-bold tracking-[0.4em] uppercase">THE PHILOSOPHY</span>
                            <h2 className="font-playfair text-white text-5xl md:text-7xl font-black mt-4 leading-tight">
                                Harmony is the <br />
                                <span className="italic font-medium text-white/30">Heart of Healing</span>
                            </h2>
                        </div>

                        <motion.p
                            initial={{ opacity: 0, y: 80 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 1.2, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
                            viewport={{ once: true, margin: "-100px" }}
                            className="text-white/60 font-inter text-lg leading-relaxed mt-8"
                        >
                            We believe that sound is more than just perception; it's a vibration that interacts with the very core of our being. Our sanctuary uses precisely tuned frequencies to realign the body's natural resonance.
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 60 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 1.2, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
                            viewport={{ once: true, margin: "-100px" }}
                            className="grid grid-cols-1 sm:grid-cols-2 gap-8 mt-12"
                        >
                            <div className="p-6 bg-white/5 rounded-2xl border border-white/5 hover:border-[#86b973]/30 transition-all group">
                                <h4 className="text-white font-bold text-sm tracking-widest uppercase mb-2 group-hover:text-[#86b973] transition-colors duration-500">Restorative</h4>
                                <p className="text-white/40 text-xs leading-relaxed transition-colors duration-500">Systematic approach to nervous system regulation through sound.</p>
                            </div>
                            <div className="p-6 bg-white/5 rounded-2xl border border-white/5 hover:border-[#86b973]/30 transition-all group">
                                <h4 className="text-white font-bold text-sm tracking-widest uppercase mb-2 group-hover:text-[#86b973] transition-colors duration-500">Immersive</h4>
                                <p className="text-white/40 text-xs leading-relaxed transition-colors duration-500">Spatial audio environments designed for deep meditative states.</p>
                            </div>
                        </motion.div>

                        <div className="mt-16 inline-flex items-center gap-6 p-6 bg-white/5 border border-white/10 rounded-2xl backdrop-blur-xl transition-all duration-700">
                            <span className="text-[#86b973] font-playfair text-4xl font-bold transition-colors duration-500">432Hz</span>
                            <div className="h-10 w-[1px] bg-white/20 transition-colors duration-500"></div>
                            <p className="text-white/40 text-[10px] uppercase tracking-widest transition-colors duration-500">The Miracle Tone<br />for deep resonance</p>
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Decorative Accent */}
            <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-[#86b973]/10 to-transparent pointer-events-none"></div>

            {/* Fog/Cloud effect at bottom for smooth transition to next page */}
            <div className="absolute bottom-[-50px] left-0 w-full h-[300px] z-30 pointer-events-none select-none">
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/40 to-black"></div>
                <motion.div
                    animate={{
                        x: [-100, 100],
                        opacity: [0.1, 0.3, 0.1]
                    }}
                    transition={{
                        duration: 15,
                        repeat: Infinity,
                        ease: "linear"
                    }}
                    className="absolute bottom-0 left-[-20%] w-[140%] h-full opacity-60 contrast-125 saturate-0 pointer-events-none"
                    style={{
                        backgroundImage: `radial-gradient(ellipse at center, rgba(0,0,0,0.1) 0%, transparent 70%)`,
                        filter: 'blur(60px)'
                    }}
                />
            </div>
        </section>
    );
};

export default AboutSection;
