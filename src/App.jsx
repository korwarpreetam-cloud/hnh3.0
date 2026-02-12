import React, { useState, useEffect } from 'react';
import HeaderV2 from './assets/components/HeaderV2';
import HeroV2 from './assets/components/HeroV2';
import AboutSection from './assets/components/AboutSection';
import HealingStories from './assets/components/HealingStories';
import PracticesSection from './assets/components/PracticesSection';

function App() {
    const [theme, setTheme] = useState('dark');

    const toggleTheme = () => {
        setTheme(prev => prev === 'dark' ? 'light' : 'dark');
    };

    return (
        <div className={`${theme} w-full min-h-screen bg-[#fdfcf0] dark:bg-black overflow-x-hidden flex flex-col relative transition-colors duration-700`}>
            <HeaderV2 theme={theme} toggleTheme={toggleTheme} />
            <HeroV2 theme={theme} />
            <AboutSection theme={theme} />
            <HealingStories theme={theme} />
            <PracticesSection theme={theme} />
        </div>
    );
}

export default App;
