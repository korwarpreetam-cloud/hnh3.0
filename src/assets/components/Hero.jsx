import React from 'react';
import heroIllustration from '../hero-illustration.png';

const Hero = () => {
    return (
        <main className="flex-1 flex relative overflow-hidden">
            <div className="hero-left flex-1 flex flex-col justify-center pl-[80px] relative z-[5]">
                <div className="floating-text txt-1 font-inter text-[0.9rem] font-medium text-[#333] leading-[1.2] mb-[-10px] ml-[-20px]">
                    svjjnsvnk gvjei<br />wjvn<br />svkjkvjjgnbijt
                </div>

                <h1 className="hero-title font-indie text-[11rem] leading-[0.85] my-[10px] pointer-events-none">
                    <span className="block">Hear</span>
                    <span className="block pl-[20px] text-[#333]">N Heal</span>
                </h1>

                <div className="floating-text txt-2 font-inter text-[0.9rem] font-medium text-[#333] leading-[1.2] mt-[-10px] self-start ml-[200px]">
                    svjjnsvnk gvjei<br />wjvn<br />svkjkvjjgnbijt
                </div>

                <div className="cta-group flex gap-[30px] mt-[40px]">
                    <button className="btn btn-green w-[180px] h-[55px] rounded-[18px] border-4 border-black cursor-pointer shadow-[4px_4px_0px_#000] transition-all hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0px_#000] bg-[#b5e7a0]"></button>
                    <button className="btn btn-white w-[180px] h-[55px] rounded-[18px] border-4 border-black cursor-pointer shadow-[4px_4px_0px_#000] transition-all hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0px_#000] bg-white"></button>
                </div>
            </div>

            <div className="hero-right flex-[1.5] relative flex items-end justify-end">
                <img
                    src="https://www.brainfacts.org/-/media/Brainfacts2/Thinking-Sensing-and-Behaving/Thinking-and-Awareness/Article-Images/power-of-meditation-image.png"
                    alt="Hear N Heal Illustration"
                    className="hero-img-main w-[100%]vh h-[100%]vh object-contain object-right-bottom mr-[-10%] mb-[-5%]"
                />
            </div>
        </main>
    );
};

export default Hero;
