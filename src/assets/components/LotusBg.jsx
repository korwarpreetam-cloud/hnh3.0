import React from 'react';

const LotusBg = () => {
    return (
        <div className="lotus-bg absolute bottom-[-40px] left-[-20px] w-[450px] opacity-[0.15] z-[1] pointer-events-none">
            <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
                <path fill="none" stroke="black" strokeWidth="1" d="M100,180 Q130,150 150,110 T150,40 Q130,70 100,100 Q70,70 50,40 T50,110 Q70,150 100,180" />
                <path fill="none" stroke="black" strokeWidth="1" d="M100,100 Q140,80 180,100 T140,140 Q100,120 100,100" />
                <path fill="none" stroke="black" strokeWidth="1" d="M100,100 Q60,80 20,100 T60,140 Q100,120 100,100" />
            </svg>
        </div>
    );
};

export default LotusBg;
