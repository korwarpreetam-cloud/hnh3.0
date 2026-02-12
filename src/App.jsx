import React, { useState, useEffect } from 'react';
import HeaderV2 from './assets/components/HeaderV2';
import HeroV2 from './assets/components/HeroV2';
import AboutSection from './assets/components/AboutSection';
import HealingStories from './assets/components/HealingStories';
import PracticesSection from './assets/components/PracticesSection';

function App() {
    return (
        <div className="w-full min-h-screen bg-black overflow-x-hidden flex flex-col relative">
            <HeaderV2 />
            <HeroV2 />
            <AboutSection />
            <HealingStories theme="light" />
            <PracticesSection theme="dark" />
        </div>
    );
}

export default App;
