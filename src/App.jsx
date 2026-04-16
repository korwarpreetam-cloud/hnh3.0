import React, { useState, useEffect, Suspense, lazy } from 'react';
import { Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import HeaderV2 from './assets/components/HeaderV2';
import Footer from './assets/components/Footer';
import { PlayerProvider } from './assets/components/PlayerContext';

// Lazy load components
const HeroV2 = lazy(() => import('./assets/components/HeroV2'));
const AboutSection = lazy(() => import('./assets/components/AboutSection'));
const HealingStories = lazy(() => import('./assets/components/HealingStories'));
const PracticesSection = lazy(() => import('./assets/components/PracticesSection'));
const ModulesSection = lazy(() => import('./assets/components/ModulesSection'));
const SessionsSection = lazy(() => import('./assets/components/SessionsSection'));
const Login = lazy(() => import('./assets/components/Login'));
const ProfileDashboard = lazy(() => import('./assets/components/ProfileDashboard'));
const EditProfile = lazy(() => import('./assets/components/EditProfile'));

const PageWrapper = ({ children }) => (
    <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -20 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
        {children}
    </motion.div>
);

const ProtectedRoute = ({ children }) => {
    const token = localStorage.getItem('hnh_token');
    return token ? children : <Navigate to="/login" replace />;
};

const LoadingScreen = () => (
    <div className="fixed inset-0 bg-[#f5f0e6] flex items-center justify-center z-[100]">
        <motion.div
            animate={{ scale: [1, 1.2, 1], rotate: [0, 180, 360] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-12 h-12 border-2 border-[#86b973] rounded-lg flex items-center justify-center"
        >
            <span className="text-[#86b973] font-bold text-xl font-playfair">H</span>
        </motion.div>
    </div>
);

function App() {
    const location = useLocation();
    const { pathname, hash } = location;

    useEffect(() => {
        if (!hash) {
            window.scrollTo(0, 0);
        } else {
            const id = hash.replace('#', '');
            const element = document.getElementById(id);
            if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
            }
        }
    }, [pathname, hash]);

    const isLoginPage = pathname === '/login';

    useEffect(() => {
        // Initialize simple guest token
        if (!localStorage.getItem('hnh_guest_token')) {
            localStorage.setItem('hnh_guest_token', 'guest_' + Math.random().toString(36).substr(2, 9));
        }
    }, []);

    return (
        <PlayerProvider>
            <div className="w-full min-h-screen bg-[#f5f0e6] overflow-x-hidden flex flex-col relative">
                {!isLoginPage && <HeaderV2 />}
                <Suspense fallback={<LoadingScreen />}>
                    <AnimatePresence mode="wait">
                        <Routes location={location} key={pathname}>
                            <Route path="/" element={
                                <PageWrapper>
                                    <HeroV2 />
                                    <AboutSection />
                                    <div id="practices" className="pb-32">
                                        <PracticesSection theme="dark" />
                                    </div>
                                    <HealingStories theme="light" />
                                </PageWrapper>
                            } />
                            <Route path="/modules" element={
                                <PageWrapper>
                                    <ModulesSection />
                                </PageWrapper>
                            } />
                            <Route path="/sessions" element={
                                <PageWrapper>
                                    <SessionsSection />
                                </PageWrapper>
                            } />
                            <Route path="/login" element={
                                <PageWrapper>
                                    <Login />
                                </PageWrapper>
                            } />
                            <Route path="/profile" element={
                                <ProtectedRoute>
                                    <PageWrapper>
                                        <ProfileDashboard />
                                    </PageWrapper>
                                </ProtectedRoute>
                            } />
                            <Route path="/edit-profile" element={
                                <ProtectedRoute>
                                    <PageWrapper>
                                        <EditProfile />
                                    </PageWrapper>
                                </ProtectedRoute>
                            } />
                        </Routes>
                    </AnimatePresence>
                </Suspense>
                {!isLoginPage && <Footer />}
            </div>
        </PlayerProvider>
    );
}

export default App;
