import React, { createContext, useContext, useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const PlayerContext = createContext();

export const usePlayer = () => useContext(PlayerContext);

export const PlayerProvider = ({ children }) => {
    const [currentTrack, setCurrentTrack] = useState(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [progress, setProgress] = useState(0);
    const [isMaximized, setIsMaximized] = useState(false);
    const [isRepeating, setIsRepeating] = useState(false);
    const audioRef = useRef(new Audio());

    useEffect(() => {
        const audio = audioRef.current;
        
        const handleTimeUpdate = () => {
            if (audio.duration) {
                setProgress((audio.currentTime / audio.duration) * 100);
            }
        };

        const handleEnded = () => {
            if (!isRepeating) {
                setIsPlaying(false);
                setProgress(0);
            }
        };

        const handlePlay = () => setIsPlaying(true);
        const handlePause = () => setIsPlaying(false);

        audio.addEventListener('timeupdate', handleTimeUpdate);
        audio.addEventListener('ended', handleEnded);
        audio.addEventListener('play', handlePlay);
        audio.addEventListener('pause', handlePause);

        return () => {
            audio.removeEventListener('timeupdate', handleTimeUpdate);
            audio.removeEventListener('ended', handleEnded);
            audio.removeEventListener('play', handlePlay);
            audio.removeEventListener('pause', handlePause);
        };
    }, [isRepeating]);

    useEffect(() => {
        if (currentTrack?.audioSrc) {
            audioRef.current.src = currentTrack.audioSrc;
            audioRef.current.loop = isRepeating;
            audioRef.current.play().catch(e => console.error("Autoplay prevented:", e));
            setIsPlaying(true);
        } else if (currentTrack) {
            audioRef.current.pause();
            audioRef.current.src = '';
            setIsPlaying(true); // For live stream simulation
        }
    }, [currentTrack]);

    const playTrack = (track) => {
        setCurrentTrack(track);
        setIsMaximized(true);
    };

    const togglePlayPause = () => {
        if (isPlaying) {
            audioRef.current.pause();
            setIsPlaying(false);
        } else {
            audioRef.current.play().catch(e => console.error(e));
            setIsPlaying(true);
        }
    };

    const closePlayer = () => {
        audioRef.current.pause();
        setCurrentTrack(null);
        setIsPlaying(false);
    };

    const toggleRepeat = (e) => {
        if(e) e.stopPropagation();
        const nextState = !isRepeating;
        setIsRepeating(nextState);
        audioRef.current.loop = nextState;
    };

    const addToPlaylist = (e) => {
        if(e) e.stopPropagation();
        alert("Added to your personal playlist!");
    };

    const seek = (e) => {
        const bounds = e.currentTarget.getBoundingClientRect();
        const percent = (e.clientX - bounds.left) / bounds.width;
        if (audioRef.current.duration) {
            audioRef.current.currentTime = percent * audioRef.current.duration;
            setProgress(percent * 100);
        }
    };

    return (
        <PlayerContext.Provider value={{
            currentTrack,
            isPlaying,
            progress,
            isMaximized,
            isRepeating,
            setIsMaximized,
            playTrack,
            togglePlayPause,
            closePlayer,
            toggleRepeat,
            addToPlaylist,
            seek
        }}>
            {children}
            <GlobalPlayerUI />
        </PlayerContext.Provider>
    );
};

const GlobalPlayerUI = () => {
    const { currentTrack, isPlaying, progress, isMaximized, isRepeating, setIsMaximized, togglePlayPause, closePlayer, toggleRepeat, addToPlaylist, seek } = usePlayer();

    if (!currentTrack) return null;

    return (
        <AnimatePresence>
            {isMaximized ? (
                /* Maximized UI (From ModulesSection) */
                <motion.div
                    key="maximized"
                    layout
                    initial={{ opacity: 0, scale: 0.98, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.98, y: 20 }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    className="fixed inset-0 z-[500] flex flex-col items-center justify-between p-4 md:p-8 overflow-hidden bg-black"
                >
                    <div className="absolute inset-0 z-0 opacity-60 blur-[80px] scale-125 transform-gpu saturate-150 mix-blend-screen" style={{ backgroundImage: `url(${currentTrack.image})`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1a1512] via-[#1a1512]/60 to-transparent z-0"></div>

                    <div className="w-full relative z-10 flex justify-between items-center px-4 pt-4">
                        <span className="text-white/80 font-inter text-[10px] font-bold uppercase tracking-[0.2em] bg-white/10 px-6 py-2.5 rounded-full border border-white/10 backdrop-blur-md">
                            Now Experience
                        </span>
                        <div className="flex items-center gap-3">
                            <button onClick={() => setIsMaximized(false)} className="w-12 h-12 rounded-full border border-white/20 bg-white/10 flex items-center justify-center text-white hover:bg-white/20 hover:scale-105 transition-all backdrop-blur-md" title="Minimize">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M4 14h6v6M20 10h-6V4M14 10l7-7M10 14l-7 7"/></svg>
                            </button>
                            <button onClick={closePlayer} className="w-12 h-12 rounded-full border border-white/20 bg-white/10 flex items-center justify-center text-white hover:bg-white/20 hover:scale-105 transition-all backdrop-blur-md" title="Close">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M18 6L6 18M6 6l12 12"/></svg>
                            </button>
                        </div>
                    </div>

                    <div className="flex-1 flex items-center justify-center w-full relative z-10 my-8">
                        <div className="w-[300px] md:w-[480px] aspect-square rounded-[32px] md:rounded-[48px] overflow-hidden shadow-[0_30px_60px_rgba(0,0,0,0.6)] border border-white/20 relative">
                            <img src={currentTrack.image} alt={currentTrack.title} className="w-full h-full object-cover" />
                        </div>
                    </div>

                    <div className="w-full max-w-4xl relative z-10 pb-4">
                        <div className="w-full bg-[#2a2420]/60 backdrop-blur-2xl border border-white/10 rounded-[40px] p-8 md:p-10 shadow-2xl flex flex-col items-center gap-8 md:flex-row md:gap-12">
                            <div className="flex-1 text-center md:text-left min-w-0">
                                <h2 className="text-3xl md:text-4xl font-playfair font-black text-white mb-2 truncate">{currentTrack.title}</h2>
                                <p className="text-white/50 text-sm md:text-base font-inter font-medium tracking-wide">{currentTrack.category} • {currentTrack.duration}</p>
                            </div>

                            <div className="flex-[2] w-full flex flex-col gap-6">
                                {/* Custom progress bar */}
                                <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden cursor-pointer backdrop-blur-md border border-white/5 shadow-inner" onClick={seek}>
                                    <div className="h-full bg-gradient-to-r from-[#86b973] to-[#b5e7a0] relative" style={{ width: `${progress}%` }}>
                                        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 bg-white rounded-full shadow-[0_0_10px_rgba(255,255,255,0.5)]"></div>
                                    </div>
                                </div>
                                <div className="flex justify-center gap-8 items-center">
                                    <button onClick={toggleRepeat} className={`transition-colors ${isRepeating ? 'text-[#86b973]' : 'text-white/60 hover:text-white'}`}><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="17 1 21 5 17 9"></polyline><path d="M3 11V9a4 4 0 0 1 4-4h14"></path><polyline points="7 23 3 19 7 15"></polyline><path d="M21 13v2a4 4 0 0 1-4 4H3"></path></svg></button>
                                    <button onClick={togglePlayPause} className="w-16 h-16 rounded-full bg-white text-black flex items-center justify-center hover:scale-105 transition-transform shadow-xl">
                                        {isPlaying ? (
                                            <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>
                                        ) : (
                                            <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" className="ml-1.5"><polygon points="5 3 19 12 5 21 5 3"/></svg>
                                        )}
                                    </button>
                                    <button onClick={addToPlaylist} className="text-white/60 hover:text-[#86b973] transition-colors"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 5v14M5 12h14"/></svg></button>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            ) : (
                /* Minimized UI - Full Width as requested by User */
                <motion.div
                    key="minimized"
                    layout
                    initial={{ opacity: 0, y: 100 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 100 }}
                    transition={{ duration: 0.4, ease: "easeOut" }}
                    onClick={() => setIsMaximized(true)}
                    className="fixed bottom-0 left-0 z-[500] w-full h-[72px] bg-[#1a1a1a]/95 backdrop-blur-2xl border-t border-white/10 flex items-center justify-between px-4 md:px-8 cursor-pointer hover:bg-[#222] transition-colors"
                >
                    {/* Left Controls */}
                    <div className="flex items-center gap-4 text-[#a0a0a0]">
                        <button onClick={(e)=>{e.stopPropagation();}} className="hover:text-white transition-colors hidden md:block"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M16 3h5v5M4 20L21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/></svg></button>
                        <button onClick={(e)=>{e.stopPropagation();}} className="hover:text-white transition-colors"><svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><polygon points="19 20 9 12 19 4 19 20"></polygon><line x1="5" y1="19" x2="5" y2="5" stroke="currentColor" strokeWidth="2"></line></svg></button>
                        <button onClick={(e)=>{e.stopPropagation(); togglePlayPause()}} className="text-white mx-2 hover:scale-110 transition-transform">
                            {isPlaying ? (
                                <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>
                            ) : (
                                <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"/></svg>
                            )}
                        </button>
                        <button onClick={(e)=>{e.stopPropagation();}} className="hover:text-white transition-colors"><svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 4 15 12 5 20 5 4"></polygon><line x1="19" y1="5" x2="19" y2="19" stroke="currentColor" strokeWidth="2"></line></svg></button>
                        <button onClick={toggleRepeat} className={`transition-colors hidden md:block ${isRepeating ? 'text-[#86b973]' : 'hover:text-white'}`}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="17 1 21 5 17 9"></polyline><path d="M3 11V9a4 4 0 0 1 4-4h14"></path><polyline points="7 23 3 19 7 15"></polyline><path d="M21 13v2a4 4 0 0 1-4 4H3"></path></svg></button>
                    </div>

                    {/* Middle: Album Art & Title */}
                    <div className="flex items-center justify-center flex-1 mx-4 max-w-sm md:max-w-xl relative group">
                        <div className="relative w-12 h-12 mr-4 shrink-0 rounded-lg overflow-hidden shadow-md">
                            <img src={currentTrack.image} className="w-full h-full object-cover" />
                        </div>
                        <div className="flex flex-col flex-1 min-w-0">
                            <h4 className="text-white font-bold text-sm truncate font-inter">{currentTrack.title}</h4>
                            <p className="text-[#a0a0a0] text-xs truncate">{currentTrack.category} — {currentTrack.duration}</p>
                        </div>
                        
                        {/* Progress Bar (Full width over the title area) */}
                        <div className="absolute -bottom-3 left-0 w-full h-[3px] bg-white/10 rounded-full overflow-hidden" onClick={(e) => { e.stopPropagation(); seek(e); }}>
                            <div className="h-full bg-[#86b973] transition-all duration-150 ease-linear" style={{ width: `${progress}%` }}></div>
                        </div>
                    </div>

                    {/* Right Controls */}
                    <div className="flex items-center gap-4 text-[#a0a0a0]">
                        <button onClick={addToPlaylist} className="hover:text-[#86b973] transition-colors" title="Add to Playlist"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 5v14M5 12h14"/></svg></button>
                        <button onClick={(e)=>{e.stopPropagation();}} className="hover:text-[#ff4d4d] transition-colors hidden md:block"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="7" width="20" height="15" rx="2" ry="2"></rect><polyline points="17 2 12 7 7 2"></polyline></svg></button>
                        <div className="flex items-center gap-2 mx-2 hover:text-white cursor-pointer hidden md:flex" onClick={(e)=>e.stopPropagation()}>
                            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path></svg>
                        </div>
                        <button onClick={(e)=>{e.stopPropagation(); closePlayer();}} className="hover:text-white transition-colors" title="Close"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg></button>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};
