import { motion, useScroll, useTransform } from 'framer-motion';
import AnimatedButton from './AnimatedButton';

const HeroV2 = ({ theme }) => {
    const bgUrl = "https://i.pinimg.com/1200x/05/0d/2d/050d2d4bd16f73acf9d2293c1555d216.jpg";
    const { scrollY } = useScroll();

    // Scroll-linked background transformations
    const bgY = useTransform(scrollY, [0, 800], [0, -200]);
    const bgScale = useTransform(scrollY, [0, 800], [1.1, 0.9]); // Decreases size as scroll
    const opacity = useTransform(scrollY, [0, 400], [1, 0]);

    // Animation variants for text
    const slideUp = {
        hidden: { opacity: 0, y: 50 },
        visible: (i) => ({
            opacity: 1,
            y: 0,
            transition: {
                delay: 0.2 + (i * 0.1),
                duration: 0.8,
                ease: [0.215, 0.61, 0.355, 1],
            }
        })
    };

    return (
        <main className="relative min-h-screen bg-[#fdfcf0] dark:bg-black overflow-hidden flex flex-col justify-between pt-48 pb-16 px-8 md:px-12 transition-colors duration-700">
            {/* Background Image with Scroll-Linked Animation */}
            <motion.div
                style={{
                    y: bgY,
                    scale: bgScale,
                    backgroundImage: `url(${bgUrl})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    backgroundRepeat: 'no-repeat',
                    opacity: theme === 'dark' ? 0.8 : 0.95
                }}
                className={`absolute inset-0 z-0 transition-all duration-700 ${theme === 'dark' ? 'brightness-[0.4]' : 'brightness-[1.1] saturate-[0.8]'} `}
            >
                <img src={bgUrl} alt="" className="hidden" loading="lazy" />
            </motion.div>

            {/* Overlay Gradient */}
            <div className={`absolute inset-0 z-10 transition-all duration-700 ${theme === 'dark'
                ? 'bg-gradient-to-br from-black via-transparent to-black/80'
                : 'bg-gradient-to-br from-[#fdfcf0]/90 via-[#fdfcf0]/20 to-[#fdfcf0]/90'
                }`}></div>

            {/* Top Content Row */}
            <div className="relative z-20 flex flex-col md:flex-row justify-between items-start pt-12">
                {/* Main Title - Left Aligned */}
                <div className="max-w-2xl overflow-hidden">
                    <motion.h1
                        variants={slideUp}
                        initial="hidden"
                        animate="visible"
                        custom={0}
                        className="font-playfair text-black/90 dark:text-white text-7xl md:text-[8rem] lg:text-[10rem] leading-[0.85] font-black uppercase tracking-tighter drop-shadow-2xl transition-colors duration-500"
                    >
                        HEAR &<br />HEAL
                    </motion.h1>
                </div>

                {/* Right Side Content */}
                <div className="mt-12 md:mt-24 md:max-w-md text-right flex flex-col items-end">
                    <motion.span
                        variants={slideUp}
                        initial="hidden"
                        animate="visible"
                        custom={1}
                        className="text-[#86b973] dark:text-[#b5e7a0] text-[10px] font-bold tracking-[0.3em] uppercase mb-4 transition-colors duration-500"
                    >
                        FREQUENCIES FOR THE SOUL
                    </motion.span>

                    <motion.p
                        variants={slideUp}
                        initial="hidden"
                        animate="visible"
                        custom={2}
                        className="text-black/70 dark:text-white/80 font-inter text-lg md:text-xl leading-relaxed mb-10 font-medium transition-colors duration-500"
                    >
                        Our mission is to nurture inner peace through structured frequency programs designed for balance, clarity, and emotional release.
                    </motion.p>

                    <motion.div
                        variants={slideUp}
                        initial="hidden"
                        animate="visible"
                        custom={3}
                        className="flex gap-4"
                    >
                        <AnimatedButton variant="primary" className="px-8 py-4">
                            BOOK A SESSION
                        </AnimatedButton>
                        <AnimatedButton variant="secondary" className="px-8 py-4">
                            VIEW MODULES
                        </AnimatedButton>
                    </motion.div>
                </div>
            </div>

            {/* Bottom Content Row */}
            <div className="relative z-20 flex flex-col md:flex-row justify-between items-end mt-auto pt-20">
                <motion.div
                    variants={slideUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    custom={4}
                    className="max-w-xs mb-8 md:mb-0"
                >
                    <p className="text-black/30 dark:text-white/40 text-[9px] font-inter leading-relaxed tracking-wider uppercase transition-colors duration-500">
                        WE BRIDGING THE GAP BETWEEN MODERN ANXIETY AND HOLISTIC FREQUENCY HEALING.
                    </p>
                </motion.div>

                <motion.div
                    variants={slideUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    custom={5}
                    className="flex flex-col items-center md:items-end text-center md:text-right max-w-lg"
                >
                    <p className="text-black/60 dark:text-white/60 text-sm md:text-base font-medium mb-6 leading-relaxed transition-colors duration-500">
                        A digital sanctuary dedicated to helping individuals find their resonance, restore their rhythm, and rediscover their inner silence.
                    </p>
                    <AnimatedButton variant="outline" className="px-6 py-2">
                        ABOUT SANCTUARY
                    </AnimatedButton>
                </motion.div>
            </div>

            {/* Decorative Accent */}
            <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-[#b5e7a0]/10 to-transparent pointer-events-none"></div>
        </main>
    );
};

export default HeroV2;

