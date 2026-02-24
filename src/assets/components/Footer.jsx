import React from 'react';

const Footer = () => {
    return (
        <footer className="bg-[#2c2c2c] py-16 px-8 md:px-20">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-[#b5e7a0] rounded-md flex items-center justify-center">
                        <span className="text-[#2c2c2c] font-bold text-xl">H</span>
                    </div>
                    <h2 className="font-playfair text-2xl font-bold text-white tracking-tight">Hear n Heal</h2>
                </div>

                <div className="flex gap-10 flex-wrap justify-center">
                    <a href="/" className="text-white/50 hover:text-[#b5e7a0] font-inter font-bold text-[10px] transition-colors uppercase tracking-[0.2em]">Home</a>
                    <a href="/modules" className="text-white/50 hover:text-[#b5e7a0] font-inter font-bold text-[10px] transition-colors uppercase tracking-[0.2em]">Modules</a>
                    <a href="#sessions" className="text-white/50 hover:text-[#b5e7a0] font-inter font-bold text-[10px] transition-colors uppercase tracking-[0.2em]">Sessions</a>
                    <a href="#practices" className="text-white/50 hover:text-[#b5e7a0] font-inter font-bold text-[10px] transition-colors uppercase tracking-[0.2em]">Practices</a>
                </div>

                <div className="text-white/30 font-inter text-[9px] font-bold tracking-[0.3em] uppercase">
                    © 2026 HEAR N HEAL. ALL RIGHTS RESERVED.
                </div>
            </div>
        </footer>
    );
};

export default Footer;
