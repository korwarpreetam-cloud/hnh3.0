import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import AnimatedButton from './AnimatedButton';
import loginHero from '../login_hero.png';

const Login = () => {
    return (
        <div className="min-h-screen w-full flex items-center justify-center bg-[#f5f0e6] p-4 md:p-8 lg:p-12 relative overflow-hidden">
            {/* Background decorative elements */}
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-[#b5e7a0]/20 rounded-full blur-[120px]" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-[#d65a31]/10 rounded-full blur-[120px]" />

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="w-full max-w-6xl bg-white rounded-[32px] overflow-hidden shadow-2xl flex flex-col md:flex-row min-h-[700px] relative z-10"
            >
                {/* Back Button */}
                <Link
                    to="/"
                    className="absolute top-8 left-8 z-20 flex items-center gap-2 text-[#2c2c2c]/60 hover:text-[#2c2c2c] transition-all duration-300 group"
                >
                    <div className="w-8 h-8 rounded-full border border-[#2c2c2c]/10 flex items-center justify-center group-hover:border-[#2c2c2c]/30 group-hover:bg-black/5 transition-all duration-300">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" />
                        </svg>
                    </div>
                    <span className="text-[11px] font-bold uppercase tracking-widest">Back to Home</span>
                </Link>

                {/* Left Side - Form */}
                <div className="w-full md:w-[45%] p-8 md:p-12 lg:p-16 flex flex-col justify-center pt-24 md:pt-16">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2, duration: 0.6 }}
                    >
                        <h1 className="text-4xl md:text-5xl font-playfair font-bold text-[#2c2c2c] mb-2">
                            Create your account
                        </h1>
                        <p className="text-[#2c2c2c]/60 mb-8 font-inter">Join our community of healing and sound.</p>

                        <button className="w-full flex items-center justify-center gap-3 py-3.5 border border-[#2c2c2c]/10 rounded-xl hover:bg-black/5 transition-all duration-300 mb-8 group">
                            <svg className="w-5 h-5" viewBox="0 0 24 24">
                                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" />
                                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                            </svg>
                            <span className="font-inter font-semibold text-[#2c2c2c]">Sign up with Google</span>
                        </button>

                        <div className="relative mb-8">
                            <div className="absolute inset-0 flex items-center">
                                <div className="w-full border-t border-[#2c2c2c]/10"></div>
                            </div>
                            <div className="relative flex justify-center text-xs uppercase">
                                <span className="bg-white px-4 text-[#2c2c2c]/40 font-inter">Or continue with</span>
                            </div>
                        </div>

                        <form className="space-y-6">
                            <div>
                                <label className="block text-sm font-semibold text-[#2c2c2c]/70 mb-2 ml-1" htmlFor="email">
                                    Email
                                </label>
                                <input
                                    type="email"
                                    id="email"
                                    placeholder="name@email.com"
                                    className="w-full px-5 py-4 bg-[#f8f7f4] border border-transparent rounded-xl focus:border-[#b5e7a0] focus:bg-white outline-none transition-all duration-300 font-inter"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-[#2c2c2c]/70 mb-2 ml-1" htmlFor="password">
                                    Password
                                </label>
                                <input
                                    type="password"
                                    id="password"
                                    placeholder="••••••••"
                                    className="w-full px-5 py-4 bg-[#f8f7f4] border border-transparent rounded-xl focus:border-[#b5e7a0] focus:bg-white outline-none transition-all duration-300 font-inter"
                                />
                            </div>
                            <div className="pt-2">
                                <AnimatedButton
                                    type="submit"
                                    variant="primary"
                                    className="w-full !rounded-xl !py-4 shadow-lg hover:shadow-[#b5e7a0]/20 transition-all duration-500"
                                >
                                    Create account
                                </AnimatedButton>
                            </div>
                        </form>

                        <p className="mt-8 text-center text-[#2c2c2c]/60 font-inter">
                            Already have an account?{' '}
                            <Link to="/login" className="text-[#2c2c2c] font-bold hover:text-[#b5e7a0] transition-colors duration-300 underline underline-offset-4">
                                Log in
                            </Link>
                        </p>
                    </motion.div>
                </div>

                {/* Right Side - Image */}
                <div className="hidden md:block w-[55%] relative p-6">
                    <div className="w-full h-full relative rounded-[24px] overflow-hidden">
                        <motion.img
                            initial={{ scale: 1.1, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ duration: 1.2 }}
                            src={loginHero}
                            alt="Login Hero"
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent flex flex-col justify-end p-12">
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.6, duration: 0.8 }}
                                className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20"
                            >
                                <p className="text-white text-lg font-playfair mb-2">
                                    "Sound is the medicine of the future."
                                </p>
                                <div className="flex items-center gap-2">
                                    <div className="w-2 h-2 rounded-full bg-[#b5e7a0]"></div>
                                    <span className="text-white/80 text-sm font-inter tracking-wider">PREMIUM EXPERIENCE</span>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default Login;
