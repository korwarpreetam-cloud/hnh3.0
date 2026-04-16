import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import AnimatedButton from './AnimatedButton';

const HeroV2 = () => {
    const bgUrl = "https://i.pinimg.com/1200x/1b/15/f7/1b15f70f10f81bd3ea9636a3fb8ab827.jpg";
    const { scrollY } = useScroll();

    // Scroll-linked background transformations
    const bgY = useTransform(scrollY, [0, 800], [0, -200]);
    const bgScale = useTransform(scrollY, [0, 800], [1.1, 0.9]); // Decreases size as scroll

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
        <main className="relative min-h-screen bg-[#f5f0e6] overflow-hidden flex flex-col justify-between pt-48 pb-16 px-8 md:px-12">
            {/* Background Image with Scroll-Linked Animation */}
            <motion.div
                className="absolute inset-0 z-0 brightness-[1.05] saturate-[0.9]"
                style={{
                    y: bgY,
                    scale: bgScale,
                    backgroundImage: `url(${bgUrl})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    backgroundRepeat: 'no-repeat',
                    opacity: 0.5
                }}
            >
                <img src={bgUrl} alt="" className="hidden" loading="lazy" />
            </motion.div>

            {/* Overlay Gradient: Warm light edges to blend with the image */}
            <div className="absolute inset-0 z-10 bg-gradient-to-br from-[#f5f0e6]/80 via-transparent to-[#f5f0e6]/80"></div>

            {/* Top Content Row */}
            <div className="relative z-20 flex flex-col md:flex-row justify-between items-start pt-12">
                {/* Main Title - Left Aligned */}
                <div className="max-w-2xl overflow-hidden">
                    <motion.h1
                        variants={slideUp}
                        initial="hidden"
                        animate="visible"
                        custom={0}
                        className="font-playfair text-[#2c2c2c] text-7xl md:text-[8rem] lg:text-[10rem] leading-[0.85] font-black uppercase tracking-tighter drop-shadow-sm"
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
                        className="text-[#d65a31] text-[10px] font-bold tracking-[0.3em] uppercase mb-4"
                    >
                        FREQUENCIES FOR THE SOUL
                    </motion.span>

                    <motion.p
                        variants={slideUp}
                        initial="hidden"
                        animate="visible"
                        custom={2}
                        className="text-[#2c2c2c]/80 font-inter text-lg md:text-xl leading-relaxed mb-10 font-medium"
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
                        <Link to="/sessions">
                            <AnimatedButton variant="primary" className="px-8 py-4 !bg-[#d65a31] !text-white border-transparent hover:!bg-[#c04e28]">
                                BOOK A SESSION
                            </AnimatedButton>
                        </Link>
                        <Link to="/modules">
                            <AnimatedButton variant="outline" className="px-8 py-4 border-[#2c2c2c]/20 !text-[#2c2c2c] hover:border-[#d65a31] hover:text-[#d65a31]">
                                VIEW MODULES
                            </AnimatedButton>
                        </Link>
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
                    <p className="text-[#2c2c2c]/50 text-[9px] font-inter leading-relaxed tracking-wider uppercase">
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
                    <p className="text-[#2c2c2c]/70 text-sm md:text-base font-medium mb-6 leading-relaxed">
                        A digital sanctuary dedicated to helping individuals find their resonance, restore their rhythm, and rediscover their inner silence.
                    </p>
                    <a href="#about">
                        <AnimatedButton variant="outline" className="px-6 py-2 border-[#2c2c2c]/20 !text-[#2c2c2c] hover:border-[#d65a31] hover:!text-[#d65a31]">
                            ABOUT SANCTUARY
                        </AnimatedButton>
                    </a>
                </motion.div>
            </div>

            {/* Decorative Accent */}
            <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-[#d65a31]/10 to-transparent pointer-events-none"></div>
        </main>
    );
};

export default HeroV2;
