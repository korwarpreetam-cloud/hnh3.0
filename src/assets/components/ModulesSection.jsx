import { usePlayer } from './PlayerContext';
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import FlowFieldBackground from './FlowFieldBackground';

const ModulesSection = () => {
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [searchTerm, setSearchTerm] = useState("");
    const [activeSearchTerm, setActiveSearchTerm] = useState("");
    
    const [guestModal, setGuestModal] = useState(false);
    const [viewMode, setViewMode] = useState("explore");
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);
    const { playTrack } = usePlayer();

    // Playlist States
    const [playlists, setPlaylists] = useState([]);
    const [selectedPlaylist, setSelectedPlaylist] = useState(null); // Full detail object
    const [showCreateModal, setShowCreateModal] = useState(false);
    const [newPlaylistName, setNewPlaylistName] = useState("");
    const [newPlaylistDesc, setNewPlaylistDesc] = useState("");
    const [showAddSongModal, setShowAddSongModal] = useState(false);
    const [songToAdd, setSongToAdd] = useState(null);

    useEffect(() => {
        const token = localStorage.getItem('hnh_token');
        if (token) {
            fetchPlaylists();
        }
    }, []);

    const fetchPlaylists = async () => {
        try {
            const token = localStorage.getItem('hnh_token');
            const res = await fetch('http://localhost:8000/api/playlists', {
                headers: { 'Authorization': `Bearer ${token}` }
            });
            if (res.ok) {
                const data = await res.json();
                setPlaylists(data.playlists);
            }
        } catch (error) {
            console.error("Failed to fetch playlists:", error);
        }
    };

    const createPlaylist = async (e) => {
        e.preventDefault();
        try {
            const token = localStorage.getItem('hnh_token');
            const res = await fetch('http://localhost:8000/api/playlists', {
                method: 'POST',
                headers: { 
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json' 
                },
                body: JSON.stringify({ name: newPlaylistName, description: newPlaylistDesc })
            });
            if (res.ok) {
                setShowCreateModal(false);
                setNewPlaylistName("");
                setNewPlaylistDesc("");
                fetchPlaylists();
            }
        } catch (error) {
            console.error("Failed to create playlist:", error);
        }
    };

    const fetchPlaylistDetails = async (id) => {
        try {
            const token = localStorage.getItem('hnh_token');
            const res = await fetch(`http://localhost:8000/api/playlists/${id}`, {
                headers: { 'Authorization': `Bearer ${token}` }
            });
            if (res.ok) {
                const data = await res.json();
                setSelectedPlaylist(data);
                setViewMode("playlist_detail");
            }
        } catch (error) {
            console.error("Failed to fetch playlist details:", error);
        }
    };

    const addSongToPlaylist = async (playlistId) => {
        try {
            const token = localStorage.getItem('hnh_token');
            const res = await fetch(`http://localhost:8000/api/playlists/${playlistId}/songs`, {
                method: 'POST',
                headers: { 
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json' 
                },
                body: JSON.stringify({ song: {
                    id: songToAdd.id,
                    title: songToAdd.title,
                    artist: songToAdd.category,
                    image_url: songToAdd.image,
                    audio_url: songToAdd.audioSrc,
                    duration: songToAdd.duration
                }})
            });
            if (res.ok) {
                alert("Song added to playlist!");
                setShowAddSongModal(false);
                setSongToAdd(null);
                fetchPlaylists(); // update song counts
            }
        } catch (error) {
            console.error("Failed to add song:", error);
        }
    };

    const removeSongFromPlaylist = async (playlistId, songId) => {
        try {
            const token = localStorage.getItem('hnh_token');
            const res = await fetch(`http://localhost:8000/api/playlists/${playlistId}/songs/${songId}`, {
                method: 'DELETE',
                headers: { 'Authorization': `Bearer ${token}` }
            });
            if (res.ok) {
                fetchPlaylistDetails(playlistId);
                fetchPlaylists();
            }
        } catch (error) {
            console.error("Failed to remove song:", error);
        }
    };

    const deletePlaylist = async (playlistId) => {
        try {
            const token = localStorage.getItem('hnh_token');
            const res = await fetch(`http://localhost:8000/api/playlists/${playlistId}`, {
                method: 'DELETE',
                headers: { 'Authorization': `Bearer ${token}` }
            });
            if (res.ok) {
                setViewMode("library");
                fetchPlaylists();
            }
        } catch (error) {
            console.error("Failed to delete playlist:", error);
        }
    };

    const handleModuleSelect = async (module) => {
        const token = localStorage.getItem('hnh_token');
        if (token) {
            playTrack(module); // Member mode, allow directly
            return;
        }

        // Guest mode intercept
        const guestToken = localStorage.getItem('hnh_guest_token');
        if (!guestToken) {
            playTrack(module); 
            return;
        }

        try {
            const res = await fetch('http://localhost:8000/api/guest/check-access', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    guest_token: guestToken,
                    duration_predicted: parseInt(module.duration) || 5
                })
            });
            if (res.ok) {
                // Allowed
                playTrack(module);
            } else if (res.status === 403) {
                // Denied due to limit
                setGuestModal(true);
            } else {
                playTrack(module); // Fallback
            }
        } catch (e) {
            console.error("Guest access hit failed, allowing offline play", e);
            playTrack(module);
        }
    };

    // Track session history for the dashboard
    const logSessionToDashboard = async (module) => {
        try {
            const token = localStorage.getItem('hnh_token');
            if (token) {
                // Real Async Backend API
                await fetch('http://localhost:8000/api/history/start', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
                    body: JSON.stringify({
                        title: module.title,
                        category: module.category,
                        mood_before: null
                    })
                }).catch(err => console.error("Tracking API failed", err));
            }

            // Fallback UI Local Storage
            const history = JSON.parse(localStorage.getItem('hnh_session_history') || '[]');
            const newEntry = {
                title: module.title,
                type: module.category,
                duration: module.duration,
                date: "Today",
                rawDate: new Date().getTime(),
                icon: module.category === "Soundscapes" ? "🎵" : 
                      module.category === "Breathwork" ? "🌬️" : "✨",
                color: "#86b973"
            };
            const updatedHistory = [newEntry, ...history].slice(0, 15);
            localStorage.setItem('hnh_session_history', JSON.stringify(updatedHistory));
        } catch (e) {
            console.error("Failed to save history", e);
        }
    };

    const handlePlayMusic = (module) => {
        logSessionToDashboard(module);
    };

    const modules = [
        {
            id: 1,
            title: "Mindful Breathing",
            category: "Breathwork",
            description: "Learn ancient breathing techniques to calm your nervous system and reduce stress.",
            duration: "15 min",
            level: "Beginner",
            image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?q=80&w=600&auto=format&fit=crop",
            audioSrc: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3"
        },
        {
            id: 2,
            title: "Sound Healing",
            category: "Soundscapes",
            description: "Experience the therapeutic power of frequency-based sound therapy.",
            duration: "20 min",
            level: "Intermediate",
            image: "https://images.unsplash.com/photo-1511295742364-917e70351634?q=80&w=600&auto=format&fit=crop",
            audioSrc: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
        },
        {
            id: 3,
            title: "Energy Alignment",
            category: "Meditation",
            description: "Balance your chakras and restore natural energy flow through guided meditation.",
            duration: "30 min",
            level: "Advanced",
            image: "https://images.unsplash.com/photo-1518005020951-eccb494ad742?q=80&w=600&auto=format&fit=crop",
            audioSrc: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3"
        },
        {
            id: 4,
            title: "Deep Relaxation",
            category: "Deep Sleep",
            description: "Progressive relaxation combined with visualization techniques.",
            duration: "25 min",
            level: "Beginner",
            image: "https://images.unsplash.com/photo-1542002107-1678149eb015?q=80&w=600&auto=format&fit=crop",
            audioSrc: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3"
        },
        {
            id: 5,
            title: "Ambient River Station",
            category: "Soundscapes",
            description: "Live streaming ambient river sounds for focus.",
            duration: "Live",
            level: "All Levels",
            image: "https://images.unsplash.com/photo-1436891620584-47fd0e565afb?q=80&w=600&auto=format&fit=crop",
            audioSrc: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3"
        },
        {
            id: 6,
            title: "432Hz Miracle Station",
            category: "Soundscapes",
            description: "Continuous 432Hz algorithmic generated music.",
            duration: "Live",
            level: "All Levels",
            image: "https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=600&auto=format&fit=crop",
            audioSrc: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3"
        },
        {
            id: 7,
            title: "Tibetan Bowls Station",
            category: "Soundscapes",
            description: "Authentic Tibetan singing bowl continuous stream.",
            duration: "Live",
            level: "All Levels",
            image: "https://images.unsplash.com/photo-1601058497548-f247dfe338d6?q=80&w=600&auto=format&fit=crop",
            audioSrc: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3"
        },
        {
            id: 8,
            title: "Deep Space Station",
            category: "Soundscapes",
            description: "Ambient deep space resonance for deep work.",
            duration: "Live",
            level: "All Levels",
            image: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?q=80&w=600&auto=format&fit=crop",
            audioSrc: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3"
        },
        {
            id: 9,
            title: "Solfeggio Frequency Station",
            category: "Soundscapes",
            description: "Rotating Solfeggio frequencies live stream.",
            duration: "Live",
            level: "All Levels",
            image: "https://images.unsplash.com/photo-1518609878373-06d740f60d8b?q=80&w=600&auto=format&fit=crop",
            audioSrc: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3"
        }
    ];

    const categories = ["All", "Meditation", "Soundscapes", "Breathwork", "Neuro-Sync", "Deep Sleep"];

    const handleSearch = () => {
        setActiveSearchTerm(searchTerm.toLowerCase());
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
            handleSearch();
        }
    };

    const filteredModules = modules.filter(m => {
        const matchesCategory = selectedCategory === "All" || m.category === selectedCategory;
        const matchesSearch = activeSearchTerm === "" || 
                              m.title.toLowerCase().includes(activeSearchTerm) || 
                              m.description.toLowerCase().includes(activeSearchTerm);
        return matchesCategory && matchesSearch;
    });

    const heroImage = filteredModules.length > 0 ? filteredModules[0].image : modules[0].image;

    return (
        <section id="modules" className="min-h-screen bg-[#f5f0e6] text-[#2c2c2c] flex relative overflow-hidden">
            
            {/* Sidebar Toggle Button (Floating) */}
            <button 
                onClick={() => setIsSidebarOpen(!isSidebarOpen)} 
                className={`fixed top-20 z-[70] p-2 bg-[#1c1a17]/80 backdrop-blur-md text-white rounded-r-xl shadow-lg transition-all duration-300 ${isSidebarOpen ? "left-[260px]" : "left-0"}`}
                title="Toggle Sidebar"
            >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d={isSidebarOpen ? "M15 18l-6-6 6-6" : "M9 18l6-6-6-6"} /></svg>
            </button>

            {/* Sidebar (Apple Music Style) */}
            <aside className={`w-[260px] flex flex-col bg-[#1c1a17] text-[#f5f0e6] fixed top-0 bottom-0 left-0 overflow-y-auto hide-scrollbar z-[60] border-r border-[#1c1a17] transition-transform duration-300 ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"}`}>
                <div className="p-6 pt-20 flex flex-col gap-8">
                    {/* Search Field */}
                    <div className="relative w-full">
                        <svg className="absolute left-3 top-1/2 -translate-y-1/2 text-white/50" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
                        <input className="w-full bg-white/10 rounded-md pl-9 pr-3 py-1.5 text-[13px] text-white placeholder:text-white/40 focus:outline-none focus:bg-white/20 transition-colors" placeholder="Search" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} onKeyDown={handleKeyDown} />
                    </div>

                    {/* Main Nav */}
                    <nav className="flex flex-col gap-1">
                        <button onClick={() => setViewMode("explore")} className={`flex items-center gap-3 px-3 py-2 rounded-md font-bold text-[13px] transition-colors ${viewMode === "explore" ? "bg-[#f5f0e6] text-[#1c1a17]" : "text-white/70 hover:text-white hover:bg-white/5"}`}>
                            <svg width="18" height="18" viewBox="0 0 24 24" fill={viewMode === "explore" ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg> 
                            Home
                        </button>
                        <button className="flex items-center gap-3 px-3 py-2 text-white/70 hover:text-white hover:bg-white/5 rounded-md font-bold text-[13px]">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><path d="M3 9h18 M9 21V9"/></svg> 
                            New
                        </button>
                        <button className="flex items-center gap-3 px-3 py-2 text-white/70 hover:text-white hover:bg-white/5 rounded-md font-bold text-[13px]">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="2"/></svg> 
                            Radio
                        </button>
                    </nav>

                    {/* Library Nav */}
                    <div className="flex flex-col gap-1">
                        <h4 className="text-[11px] font-bold text-white/40 mb-1 px-3 tracking-wide">Library</h4>
                        <button className="flex items-center justify-start gap-3 px-3 py-1.5 text-white/70 hover:text-white hover:bg-white/5 rounded-md font-medium text-[13px]">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg> History
                        </button>
                    </div>

                    {/* Playlists Nav */}
                    <div className="flex flex-col gap-1 mt-4">
                        <h4 className="text-[11px] font-bold text-white/40 mb-1 px-3 tracking-wide">Playlists</h4>
                        {playlists.length > 0 ? playlists.map(pl => (
                            <button key={`side-${pl.id}`} onClick={() => fetchPlaylistDetails(pl.id)} className={`flex items-center justify-start gap-3 px-3 py-2 rounded-md font-medium text-[13px] transition-colors truncate ${viewMode === "playlist_detail" && selectedPlaylist?.id === pl.id ? "bg-[#f5f0e6] text-[#1c1a17]" : "text-white/70 hover:text-white hover:bg-white/5"}`}>
                                <svg className="shrink-0" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg> {pl.name}
                            </button>
                        )) : (
                            <button onClick={() => setViewMode("library")} className={`flex items-center justify-start gap-3 px-3 py-1.5 rounded-md font-medium text-[13px] transition-colors ${viewMode === "library" ? "bg-[#f5f0e6] text-[#1c1a17]" : "text-white/70 hover:text-white hover:bg-white/5"}`}>
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg> All Playlists
                            </button>
                        )}
                        <button onClick={() => setShowCreateModal(true)} className="flex items-center justify-start gap-3 px-3 py-2 mt-4 text-[#86b973] hover:bg-white/5 rounded-md font-bold text-[12px] uppercase">
                            <span className="text-lg leading-none mb-0.5">+</span> Create Playlist
                        </button>
                    </div>
                </div>
            </aside>

            {/* Main Wrapper Wrapper */}
            <div className={`flex-1 flex flex-col bg-[#f5f0e6] relative pb-32 overflow-hidden transition-all duration-300 ${isSidebarOpen ? "lg:ml-[260px]" : "ml-0"}`}>
                {/* Hero Section */}
                <div className="relative w-full h-[60vh] min-h-[450px] bg-[#2c2c2c]">
                <img src={heroImage} alt="Hero" className="w-full h-full object-cover opacity-80" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#f5f0e6] via-[#f5f0e6]/40 to-transparent"></div>
                
                {/* Search Header */}
                <div className="absolute top-24 right-8 md:top-36 md:right-20 z-20 flex flex-col items-end gap-2">
                    <div className="relative group w-[300px] md:w-[500px]">
                        <input
                            type="text"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            onKeyDown={handleKeyDown}
                            placeholder="Search sessions..."
                            className="w-full bg-white/20 border border-[#2c2c2c]/20 backdrop-blur-md rounded-full px-5 py-2.5 text-[#2c2c2c] placeholder:text-[#2c2c2c]/50 focus:outline-none focus:border-[#2c2c2c] transition-all font-inter text-xs font-bold"
                        />
                        <button onClick={handleSearch} className="absolute right-4 top-1/2 -translate-y-1/2 text-[#2c2c2c]/50 hover:text-[#2c2c2c] transition-colors">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
                        </button>
                    </div>
                </div>

                {/* Mobile Mode Toggles (Hidden on Desktop since Desktop has Sidebar) */}
                <div className="absolute top-32 left-8 flex lg:hidden gap-2 z-20">
                    <button 
                        onClick={() => setViewMode("explore")}
                        className={`px-6 py-2 rounded-md font-bold text-xs uppercase tracking-widest transition-colors shadow-sm backdrop-blur-md ${viewMode === "explore" ? "bg-[#2c2c2c] text-white border border-[#2c2c2c]" : "bg-white/20 border border-[#2c2c2c]/30 text-[#2c2c2c] hover:bg-white/40"}`}
                    >
                        Explore
                    </button>
                    <button 
                        onClick={() => setViewMode("library")}
                        className={`px-6 py-2 rounded-md font-bold text-xs uppercase tracking-widest transition-colors shadow-sm backdrop-blur-md ${viewMode !== "explore" ? "bg-[#2c2c2c] text-white border border-[#2c2c2c]" : "bg-white/20 border border-[#2c2c2c]/30 text-[#2c2c2c] hover:bg-white/40"}`}
                    >
                        My Library
                    </button>
                </div>

                {/* Bottom Hero Content */}
                <div className="absolute bottom-0 left-0 w-full px-8 md:px-20 pb-0">
                    <h1 className="text-6xl md:text-[100px] font-playfair font-black text-[#2c2c2c] leading-none mb-6 tracking-tighter">
                        {viewMode === "explore" ? (selectedCategory === "All" ? "Healing" : selectedCategory) : "Sanctuary"}
                    </h1>
                    
                    {viewMode === "explore" && (
                        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 overflow-hidden">
                            {/* Fake Tabs mapping to categories */}
                            <div className="flex gap-8 overflow-x-auto pb-4 hide-scrollbar w-full md:w-auto text-[#2c2c2c]">
                                {categories.map((cat) => (
                                    <button
                                        key={cat}
                                        onClick={() => setSelectedCategory(cat)}
                                        className={`text-[12px] font-bold uppercase tracking-[0.15em] shrink-0 transition-colors ${
                                            selectedCategory === cat
                                                ? 'text-[#2c2c2c] border-b-2 border-[#86b973] pb-1'
                                                : 'text-[#2c2c2c]/50 hover:text-[#2c2c2c] pb-1'
                                        }`}
                                    >
                                        {cat}
                                    </button>
                                ))}
                            </div>

                            {/* Action Buttons */}
                            <div className="flex items-center gap-4 pb-4 shrink-0">
                                <button onClick={() => handleModuleSelect(filteredModules[0] || modules[0])} className="px-8 py-3 bg-[#86b973] text-white rounded-full font-bold text-[11px] uppercase tracking-wider shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all">
                                    PLAY SESSION
                                </button>
                                <button onClick={() => handleModuleSelect(filteredModules[0] || modules[0])} className="w-11 h-11 rounded-full border border-[#2c2c2c]/20 flex items-center justify-center hover:bg-[#2c2c2c]/5 transition-colors text-[#2c2c2c]">
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Main Content Area based on View Mode */}
            {viewMode === "explore" ? (
                <div className="px-8 md:px-20 pt-12 overflow-hidden">
                    
                    {/* Top Picks Row (Large Cards) */}
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-2xl md:text-3xl font-bold text-[#2c2c2c] font-inter tracking-tight">Top Picks for You</h2>
                    </div>

                    <div className="flex overflow-x-auto gap-6 md:gap-8 pb-10 hide-scrollbar snap-x -mx-8 md:-mx-20 px-8 md:px-20" style={{ scrollPaddingLeft: 'var(--scroll-pad, 2rem)' }}>
                        {filteredModules.slice(0, 4).map((module) => (
                            <div key={`top-${module.id}`} className="snap-start shrink-0 cursor-pointer overflow-hidden rounded-[24px] group block relative w-[280px] h-[360px] md:w-[340px] md:h-[420px] shadow-[0_10px_40px_rgba(0,0,0,0.1)] border border-[#2c2c2c]/5" onClick={() => handleModuleSelect(module)}>
                                <img src={module.image} alt={module.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out" />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent mix-blend-multiply"></div>
                                
                                <div className="absolute top-5 right-5 flex justify-end">
                                    <span className="text-white/90 text-[10px] font-bold uppercase tracking-[0.2em] mix-blend-overlay">Featured</span>
                                </div>
                                <div className="absolute bottom-6 left-6 right-6 flex flex-col justify-end">
                                    <span className="text-white/60 text-[10px] font-black uppercase tracking-widest mb-1">{module.level}</span>
                                    <h3 className="font-playfair font-black text-white text-3xl md:text-4xl leading-[1.1] mb-3 drop-shadow-xl">{module.title}</h3>
                                    <p className="text-white/80 font-medium text-[13px] drop-shadow-md line-clamp-2 leading-relaxed">{module.description}</p>
                                </div>
                                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/10">
                                    <div className="w-16 h-16 backdrop-blur-md bg-white/20 border border-white/40 rounded-full flex items-center justify-center text-white scale-75 group-hover:scale-100 transition-transform duration-300 shadow-xl">
                                        <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="1"><path d="M5 3v18l15-9L5 3z" strokeLinejoin="round" strokeLinecap="round"></path></svg>
                                    </div>
                                </div>
                                <button title="Add to Playlist" onClick={(e) => { e.stopPropagation(); setSongToAdd(module); setShowAddSongModal(true); }} className="absolute bottom-5 right-5 w-8 h-8 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white hover:bg-white hover:text-black transition-colors opacity-0 group-hover:opacity-100 z-10 shadow-lg border border-white/30">
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 5v14M5 12h14"/></svg>
                                </button>
                            </div>
                        ))}
                    </div>

                    {/* Recently Played / Curated Row (Smaller standard cards) */}
                    <div className="flex justify-between items-center mb-6 mt-4">
                        <h2 className="text-xl md:text-2xl font-bold text-[#2c2c2c] font-inter tracking-tight flex items-center gap-1 group cursor-pointer">
                            Recently Played <svg className="group-hover:translate-x-1 transition-transform ml-1" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M9 18l6-6-6-6"/></svg>
                        </h2>
                    </div>

                    <div className="flex overflow-x-auto gap-5 md:gap-8 pb-12 hide-scrollbar snap-x -mx-8 md:-mx-20 px-8 md:px-20">
                        {filteredModules.map((module) => (
                            <div key={`recent-${module.id}`} className="snap-start shrink-0 group cursor-pointer flex flex-col w-[150px] md:w-[180px]" onClick={() => handleModuleSelect(module)}>
                                <div className="w-full aspect-square mb-4 overflow-hidden rounded-[16px] bg-[#2c2c2c]/5 relative shadow-sm border border-[#2c2c2c]/10 group-hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-shadow">
                                    <img src={module.image} alt={module.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-in-out" />
                                    <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex-col gap-2">
                                        <div className="w-12 h-12 backdrop-blur-md bg-white/20 border border-white/40 rounded-full flex items-center justify-center text-white scale-75 group-hover:scale-100 transition-transform duration-300 shadow-xl">
                                            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor"><path d="M5 3v18l15-9L5 3z"></path></svg>
                                        </div>
                                    </div>
                                    <button title="Add to Playlist" onClick={(e) => { e.stopPropagation(); setSongToAdd(module); setShowAddSongModal(true); }} className="absolute bottom-3 right-3 w-7 h-7 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white hover:bg-white hover:text-black transition-colors opacity-0 group-hover:opacity-100 z-10 shadow-lg border border-white/30">
                                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 5v14M5 12h14"/></svg>
                                    </button>
                                </div>
                                <h3 className="font-bold text-[#2c2c2c] text-sm md:text-[15px] truncate mb-0.5">{module.title}</h3>
                                <p className="text-[12px] font-medium text-[#2c2c2c]/50 truncate">{module.category}</p>
                            </div>
                        ))}
                    </div>
                </div>
            ) : viewMode === "library" ? (
                <div className="px-8 md:px-20 pt-12 min-h-[400px] w-full">
                    <div className="flex justify-between items-center mb-8">
                        <h2 className="text-xl md:text-3xl font-bold text-[#2c2c2c] font-inter">Your Library</h2>
                        <button onClick={() => setShowCreateModal(true)} className="px-5 py-2.5 text-[12px] font-bold bg-[#2c2c2c] hover:bg-black transition-colors text-white shadow-md rounded-full flex items-center gap-2">
                            <span className="text-lg leading-none mb-0.5">+</span> CREATE PLAYLIST
                        </button>
                    </div>

                    {playlists.length === 0 ? (
                        <div className="flex flex-col items-center justify-center py-24 text-[#2c2c2c]/40 border-2 border-dashed border-[#2c2c2c]/10 rounded-[24px]">
                            <div className="w-20 h-20 rounded-full bg-black/5 flex items-center justify-center mb-6">
                                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 18V5l12-2v13"></path><path d="M5 21V5"></path></svg>
                            </div>
                            <p className="font-playfair text-2xl font-bold mb-3 text-[#2c2c2c]">Your library is empty</p>
                            <p className="font-inter text-sm max-w-sm text-center">Create a playlist to curate your perfect sanctuary of healing frequencies.</p>
                            <button onClick={() => setShowCreateModal(true)} className="mt-8 px-6 py-3 bg-[#86b973] text-white rounded-full font-bold text-[12px] uppercase shadow-lg">Start Curating</button>
                        </div>
                    ) : (
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-6 gap-y-10">
                            {playlists.map((pl) => (
                                <div key={pl.id} className="group cursor-pointer flex flex-col" onClick={() => fetchPlaylistDetails(pl.id)}>
                                    <div className="w-full aspect-square mb-4 overflow-hidden rounded-[16px] bg-[#2c2c2c]/5 relative shadow-sm border border-[#2c2c2c]/10 group-hover:shadow-lg transition-shadow flex items-center justify-center">
                                        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="text-[#2c2c2c]/20"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
                                        <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg">
                                                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" className="text-[#2c2c2c]"><path d="M5 3v18l15-9L5 3z"></path></svg>
                                            </div>
                                        </div>
                                    </div>
                                    <h3 className="font-bold text-[#2c2c2c] text-[15px] truncate mb-0.5">{pl.name}</h3>
                                    <p className="text-[12px] font-medium text-[#2c2c2c]/50 truncate">{pl.song_count || 0} Tracks</p>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            ) : viewMode === "playlist_detail" && selectedPlaylist ? (
                <div className="px-8 md:px-20 pt-12 min-h-[400px] w-full">
                    <button onClick={() => setViewMode("library")} className="text-[12px] font-bold text-[#2c2c2c]/50 hover:text-[#2c2c2c] flex items-center gap-2 mb-8 uppercase tracking-widest">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
                        Back to Library
                    </button>
                    
                    <div className="flex flex-col md:flex-row gap-8 mb-12">
                        <div className="w-48 h-48 md:w-64 md:h-64 rounded-[20px] bg-[#2c2c2c]/5 border border-[#2c2c2c]/10 flex-shrink-0 flex items-center justify-center shadow-lg">
                             <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="text-[#2c2c2c]/20"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
                        </div>
                        <div className="flex flex-col justify-end pb-2">
                            <span className="text-[11px] font-bold uppercase tracking-widest text-[#2c2c2c]/50 mb-2">Playlist</span>
                            <h1 className="text-4xl md:text-6xl font-black font-playfair text-[#2c2c2c] mb-4">{selectedPlaylist.name}</h1>
                            <p className="text-[#2c2c2c]/70 md:text-lg mb-6">{selectedPlaylist.description || "A curated perfect soundscape."}</p>
                            <div className="flex items-center gap-4">
                                <button className="px-8 py-3 rounded-full bg-[#86b973] text-white font-bold text-[12px] uppercase tracking-wider shadow-md hover:shadow-lg transition-all" onClick={() => selectedPlaylist.songs.length > 0 && handleModuleSelect({
                                    audioSrc: selectedPlaylist.songs[0].audio_url,
                                    title: selectedPlaylist.songs[0].title,
                                    category: selectedPlaylist.songs[0].artist,
                                    image: selectedPlaylist.songs[0].image_url,
                                    id: selectedPlaylist.songs[0].id,
                                    duration: selectedPlaylist.songs[0].duration
                                })}>Play First Track</button>
                                <button onClick={() => deletePlaylist(selectedPlaylist.id)} className="px-6 py-3 rounded-full bg-red-100/50 text-red-500 font-bold text-[12px] uppercase tracking-wider hover:bg-red-100 transition-colors">Delete Playlist</button>
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-col w-full border-t border-[#2c2c2c]/10 pt-4">
                        {selectedPlaylist.songs && selectedPlaylist.songs.length > 0 ? (
                            selectedPlaylist.songs.map((song, idx) => (
                                <div key={song.id} className="flex items-center justify-between py-4 border-b border-[#2c2c2c]/5 hover:bg-[#2c2c2c]/5 px-4 rounded-xl transition-colors group cursor-pointer" onClick={() => handleModuleSelect({audioSrc: song.audio_url, title: song.title, category: song.artist, image: song.image_url, id: song.id, duration: song.duration})}>
                                    <div className="flex items-center gap-4">
                                        <span className="text-[#2c2c2c]/30 font-bold w-6">{idx + 1}</span>
                                        {song.image_url ? (
                                            <img src={song.image_url} alt={song.title} className="w-12 h-12 rounded-md object-cover shadow-sm" />
                                        ) : (
                                            <div className="w-12 h-12 rounded-md bg-[#2c2c2c]/10 flex items-center justify-center shadow-sm">
                                                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" className="text-[#2c2c2c]/30"><path d="M9 18V5l12-2v13"></path><path d="M5 21V5"></path></svg>
                                            </div>
                                        )}
                                        <div className="flex flex-col">
                                            <span className="font-bold text-[#2c2c2c] text-sm">{song.title}</span>
                                            <span className="text-[12px] text-[#2c2c2c]/60">{song.artist}</span>
                                        </div>
                                    </div>
                                    <button onClick={(e) => { e.stopPropagation(); removeSongFromPlaylist(selectedPlaylist.id, song.id); }} className="opacity-0 group-hover:opacity-100 p-2 text-[#2c2c2c]/40 hover:text-red-500 transition-all">
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6L6 18M6 6l12 12"/></svg>
                                    </button>
                                </div>
                            ))
                        ) : (
                            <div className="py-12 text-center text-[#2c2c2c]/50 font-bold">No tracks added to this playlist yet. Explore modules to add some!</div>
                        )}
                    </div>
                </div>
            ) : null}

            {/* Create Playlist Modal */}
            <AnimatePresence>
                {showCreateModal && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[600] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
                        <motion.div initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 20 }} className="bg-[#f5f0e6] p-8 rounded-[24px] shadow-2xl max-w-md w-full relative">
                            <button onClick={() => setShowCreateModal(false)} className="absolute top-5 right-5 text-[#2c2c2c]/50 hover:text-[#2c2c2c] text-xl font-bold">✕</button>
                            <h2 className="text-2xl font-bold font-inter mb-6 text-[#2c2c2c]">Create Playlist</h2>
                            <form onSubmit={createPlaylist} className="flex flex-col gap-4">
                                <div className="flex flex-col gap-1">
                                    <label className="text-[11px] font-bold uppercase tracking-widest text-[#2c2c2c]/60">Name</label>
                                    <input required value={newPlaylistName} onChange={(e) => setNewPlaylistName(e.target.value)} type="text" className="w-full bg-white text-[#2c2c2c] border border-[#2c2c2c]/10 rounded-lg p-3 outline-none focus:border-[#86b973]" placeholder="My Meditation Mix" />
                                </div>
                                <div className="flex flex-col gap-1">
                                    <label className="text-[11px] font-bold uppercase tracking-widest text-[#2c2c2c]/60">Description (Optional)</label>
                                    <textarea value={newPlaylistDesc} onChange={(e) => setNewPlaylistDesc(e.target.value)} className="w-full bg-white text-[#2c2c2c] border border-[#2c2c2c]/10 rounded-lg p-3 outline-none focus:border-[#86b973] resize-none h-24" placeholder="Description..."></textarea>
                                </div>
                                <button type="submit" className="mt-4 w-full bg-[#86b973] text-white py-3.5 rounded-xl font-bold text-sm uppercase tracking-wider hover:bg-[#729f61] transition-colors shadow-md">Create</button>
                            </form>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Add Song to Playlist Modal */}
            <AnimatePresence>
                {showAddSongModal && songToAdd && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[600] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
                        <motion.div initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 20 }} className="bg-[#f5f0e6] p-8 rounded-[24px] shadow-2xl max-w-sm w-full relative">
                            <button onClick={() => { setShowAddSongModal(false); setSongToAdd(null); }} className="absolute top-5 right-5 text-[#2c2c2c]/50 hover:text-[#2c2c2c] text-xl font-bold">✕</button>
                            <h2 className="text-xl font-bold font-inter mb-4 text-[#2c2c2c]">Add to Playlist</h2>
                            <div className="flex items-center gap-4 mb-6 p-3 bg-white rounded-xl shadow-sm border border-[#2c2c2c]/5">
                                <img src={songToAdd.image} className="w-12 h-12 rounded object-cover" />
                                <div className="flex flex-col overflow-hidden">
                                    <span className="font-bold text-sm text-[#2c2c2c] truncate">{songToAdd.title}</span>
                                    <span className="text-xs text-[#2c2c2c]/50 truncate">{songToAdd.category}</span>
                                </div>
                            </div>
                            
                            <h3 className="text-[11px] font-bold uppercase tracking-widest text-[#2c2c2c]/60 mb-3">Select Playlist</h3>
                            <div className="flex flex-col gap-2 max-h-60 overflow-y-auto hide-scrollbar">
                                {playlists.length > 0 ? playlists.map(pl => (
                                    <button key={pl.id} onClick={() => addSongToPlaylist(pl.id)} className="w-full text-left p-4 rounded-xl bg-white hover:bg-[#86b973] hover:text-white border border-[#2c2c2c]/5 transition-all font-bold text-[#2c2c2c] flex items-center justify-between group shadow-sm">
                                        {pl.name}
                                        <span className="opacity-0 group-hover:opacity-100 font-bold text-xl leading-none">+</span>
                                    </button>
                                )) : (
                                    <p className="text-sm text-[#2c2c2c]/50">No playlists available. Create one first!</p>
                                )}
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Guest Limit Modal */}
            <AnimatePresence>
                {guestModal && (
                    <motion.div 
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[300] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
                    >
                        <motion.div 
                            initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 20 }}
                            className="bg-[#f5f0e6] p-10 rounded-[32px] shadow-2xl max-w-md w-full relative border border-white/40"
                        >
                            <button onClick={() => setGuestModal(false)} className="absolute top-6 right-6 text-[#2c2c2c]/50 hover:text-[#2c2c2c] font-bold text-lg">✕</button>
                            <div className="w-12 h-12 bg-white rounded-full shadow-sm flex items-center justify-center mb-6">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#d65a31" strokeWidth="2.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                            </div>
                            <h2 className="text-3xl font-playfair text-[#2c2c2c] mb-4 font-black">Pause and Reflect</h2>
                            <p className="text-[#2c2c2c]/70 font-inter mb-8 leading-relaxed text-sm">
                                You've reached the end of your free guest exploration. To continue listening and to unlock personalized tracking, recommendations, and unlimited sessions, sign in to your sanctuary.
                            </p>
                            <div className="flex flex-col gap-3">
                                <Link to="/login" className="w-full bg-[#86b973] shadow-md text-white px-6 py-4 rounded-xl font-bold uppercase tracking-wider text-[11px] transition-all hover:-translate-y-0.5 hover:shadow-lg flex items-center justify-center gap-2">
                                    Unlock Your Journey <span className="text-lg leading-none">→</span>
                                </Link>
                                <button onClick={() => setGuestModal(false)} className="w-full bg-transparent text-[#2c2c2c] text-center p-3 rounded-xl font-bold uppercase tracking-wider text-[11px] opacity-60 hover:opacity-100 transition-opacity">
                                    Maybe Later
                                </button>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
            </div>
        </section>
    );
};

export default ModulesSection;
