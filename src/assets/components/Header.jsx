import React from 'react';

const Header = () => {
    return (
        <header className="relative w-full h-[160px] bg-[#f9cbcb] rounded-[40px] border-4 border-black px-[60px] flex items-center justify-between mb-5 bg-[url('data:image/svg+xml,%3Csvg_xmlns=%27http://www.w3.org/2000/svg%27_width=%27100%27_height=%2720%27_viewBox=%270_0_100_20%27%3E%3Cpath_d=%27M0_10_Q25_0_50_10_T100_10%27_fill=%27none%27_stroke=%27%23f4b4b4%27_stroke-width=%272%27/%3E%3C/svg%3E')] bg-repeat-x bg-[center_20%]">
            <div className="logo-text font-indie text-[2.2rem] leading-none font-bold">
                Hear <br /> N Heal
            </div>
            <div className="nav-items flex gap-[25px]">
                <div className="nav-item w-[140px] h-[45px] bg-white rounded-[12px] border-[3px] border-black"></div>
                <div className="nav-item w-[140px] h-[45px] bg-white rounded-[12px] border-[3px] border-black"></div>
                <div className="nav-item w-[140px] h-[45px] bg-white rounded-[12px] border-[3px] border-black"></div>
                <div className="nav-item w-[140px] h-[45px] bg-white rounded-[12px] border-[3px] border-black"></div>
            </div>
        </header>
    );
};

export default Header;
