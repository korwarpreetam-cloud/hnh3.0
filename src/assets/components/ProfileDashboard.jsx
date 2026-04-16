import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';

// ─── Animated counter hook ───────────────────────────────────────────────────
const useAnimatedCounter = (end, duration = 1800, start = 0) => {
    const [count, setCount] = useState(start);
    const [triggered, setTriggered] = useState(false);
    const ref = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => { if (entry.isIntersecting && !triggered) setTriggered(true); },
            { threshold: 0.3 }
        );
        if (ref.current) observer.observe(ref.current);
        return () => observer.disconnect();
    }, [triggered]);

    useEffect(() => {
        if (!triggered) return;
        let frame;
        const startTime = performance.now();
        const animate = (now) => {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.round(start + (end - start) * eased));
            if (progress < 1) frame = requestAnimationFrame(animate);
        };
        frame = requestAnimationFrame(animate);
        return () => cancelAnimationFrame(frame);
    }, [triggered, end, duration, start]);

    return [count, ref];
};

// ─── Sample data ─────────────────────────────────────────────────────────────
const USER_DATA = {
    name: "Sarah Mathews",
    initials: "SM",
    email: "sarah@email.com",
    joined: "April 2024",
    role: "Healing Journey Member",
    tags: ["Anxiety", "Sleep", "Stress Relief"],
    sessions: 31,
    minutes: 1420,
    streak: 16,
    mood: "Calm",
    wellnessScore: 78,
    moodBalance: 65,
    weeklyData: [3, 0, 2, 4, 1, 3, 2],
    weeklyMood: [70, 40, 80, 90, 60, 85, 78],
    recentSessions: [
        { title: "Sound Healing", type: "Soundscapes", duration: "20 min", date: "Today", icon: "🎵", color: "#a78bfa" },
        { title: "Mindful Breathing", type: "Breathwork", duration: "15 min", date: "Yesterday", icon: "🌬️", color: "#60a5fa" },
        { title: "Energy Alignment", type: "Meditation", duration: "30 min", date: "Apr 13", icon: "✨", color: "#facc15" },
        { title: "Private Sound Healing", type: "Online Session", duration: "60 min", date: "Apr 12", icon: "💻", color: "#f8b4c9" },
        { title: "Ambient River Station", type: "Soundscapes", duration: "Live", date: "Apr 11", icon: "🌊", color: "#86b973" },
    ],
    milestones: [
        { title: "First Session", desc: "Completed your first healing", icon: "🌱", done: true },
        { title: "7-Day Streak", desc: "Consistent healing for a week", icon: "🔥", done: true },
        { title: "Sound Explorer", desc: "Tried 5+ healing soundscapes", icon: "🎵", done: true },
        { title: "30-Day Streak", desc: "Heal consistently for a month", icon: "🌙", done: false, progress: 53, current: 16, total: 30 },
        { title: "Master Healer", desc: "Complete 50 sessions", icon: "⭐", done: false, progress: 62, current: 31, total: 50 },
    ],
};

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const MOODS = [
    { emoji: "😌", label: "Calm" },
    { emoji: "😊", label: "Happy" },
    { emoji: "😢", label: "Sad" },
    { emoji: "😤", label: "Stressed" },
    { emoji: "😴", label: "Tired" },
    { emoji: "🌟", label: "Energized" },
    { emoji: "😰", label: "Anxious" },
    { emoji: "💪", label: "Motivated" },
];

const DEFAULT_MOOD_LOG = [
    { mood: "😌 Calm", note: "Feeling centered after morning session", date: "Today, 9:14 AM" },
    { mood: "😤 Stressed", note: "Tough day at work, needed grounding", date: "Yesterday, 7:45 PM" },
    { mood: "🌟 Energized", note: "Amazing energy meditation!", date: "Apr 13, 8:00 AM" },
];

// ─── Stat Card ───────────────────────────────────────────────────────────────
const StatCard = ({ icon, value, label, trend, color, delay }) => (
    <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        whileHover={{ y: -6, boxShadow: '0 20px 40px rgba(0,0,0,0.08)' }}
        className="bg-white rounded-2xl p-6 shadow-md border border-black/5 flex flex-col gap-3 min-w-[200px] flex-1 cursor-default transition-all duration-300"
    >
        <div className="w-10 h-10 rounded-xl flex items-center justify-center text-lg" style={{ background: `${color}18`, color }}>
            {icon}
        </div>
        <div className="text-3xl font-bold text-[#2c2c2c] font-inter tracking-tight">{value}</div>
        <div className="text-[11px] font-bold text-[#2c2c2c]/50 uppercase tracking-[0.15em]">{label}</div>
        <div className="flex items-center gap-1.5 text-[10px] font-bold text-[#86b973] mt-auto">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
                <path d="M7 17l9.2-9.2M17 17V7H7" />
            </svg>
            {trend}
        </div>
    </motion.div>
);

// ─── Bar Chart ───────────────────────────────────────────────────────────────
const BarChart = ({ data, moodData }) => {
    const max = Math.max(...data, 1);
    return (
        <div className="flex flex-col gap-2 mt-4">
            <div className="flex items-end justify-between gap-3 h-40 px-2">
                {data.map((val, i) => (
                    <div key={i} className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
                        <motion.div
                            initial={{ height: 0 }}
                            whileInView={{ height: `${(val / max) * 100}%` }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 * i, duration: 0.8, ease: 'easeOut' }}
                            className="w-full rounded-t-lg bg-[#86b973] min-h-[4px] relative group cursor-pointer"
                        >
                            <div className="absolute -top-7 left-1/2 -translate-x-1/2 bg-[#2c2c2c] text-white text-[10px] font-bold px-2 py-0.5 rounded-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                                {val} sessions
                            </div>
                        </motion.div>
                        <motion.div
                            initial={{ height: 0 }}
                            whileInView={{ height: `${(moodData[i] / 100) * 100}%` }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 * i + 0.05, duration: 0.8, ease: 'easeOut' }}
                            className="w-full rounded-t-lg bg-[#d65a31]/30 min-h-[2px] relative group cursor-pointer"
                        >
                            <div className="absolute -top-7 left-1/2 -translate-x-1/2 bg-[#2c2c2c] text-white text-[10px] font-bold px-2 py-0.5 rounded-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                                Mood {moodData[i]}%
                            </div>
                        </motion.div>
                    </div>
                ))}
            </div>
            <div className="flex justify-between px-2">
                {DAYS.map(d => (
                    <span key={d} className="flex-1 text-center text-[10px] font-bold text-[#2c2c2c]/40 uppercase tracking-wider">{d}</span>
                ))}
            </div>
        </div>
    );
};

// ─── Wellness Ring ───────────────────────────────────────────────────────────
const WellnessRing = ({ score, moodBalance }) => {
    const circumference1 = 2 * Math.PI * 50;
    const circumference2 = 2 * Math.PI * 38;
    const [animScore, ringRef] = useAnimatedCounter(score, 2000);

    return (
        <div ref={ringRef} className="flex flex-col items-center gap-4">
            <div className="relative w-44 h-44">
                <svg viewBox="0 0 120 120" className="w-full h-full">
                    <circle cx="60" cy="60" r="50" fill="none" stroke="#86b973" strokeWidth="12" opacity="0.1" />
                    <motion.circle
                        cx="60" cy="60" r="50" fill="none" stroke="#86b973" strokeWidth="12"
                        strokeLinecap="round"
                        strokeDasharray={circumference1}
                        initial={{ strokeDashoffset: circumference1 }}
                        whileInView={{ strokeDashoffset: circumference1 - (circumference1 * score / 100) }}
                        viewport={{ once: true }}
                        transition={{ duration: 2, ease: 'easeOut' }}
                        transform="rotate(-90 60 60)"
                    />
                    <circle cx="60" cy="60" r="38" fill="none" stroke="#d65a31" strokeWidth="8" opacity="0.1" />
                    <motion.circle
                        cx="60" cy="60" r="38" fill="none" stroke="#d65a31" strokeWidth="8"
                        strokeLinecap="round"
                        strokeDasharray={circumference2}
                        initial={{ strokeDashoffset: circumference2 }}
                        whileInView={{ strokeDashoffset: circumference2 - (circumference2 * moodBalance / 100) }}
                        viewport={{ once: true }}
                        transition={{ duration: 2, delay: 0.3, ease: 'easeOut' }}
                        transform="rotate(-90 60 60)"
                    />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-4xl font-bold text-[#2c2c2c] font-inter">{animScore}</span>
                    <span className="text-[10px] font-bold text-[#2c2c2c]/40 tracking-wider">/ 100</span>
                </div>
            </div>
            <div className="flex gap-6 text-[11px] font-bold text-[#2c2c2c]/50">
                <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-[#86b973]"></span> Healing
                </div>
                <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-[#d65a31]"></span> Mood
                </div>
            </div>
        </div>
    );
};

// ─── Mood Modal ──────────────────────────────────────────────────────────────
const MoodModal = ({ isOpen, onClose, onSave }) => {
    const [selected, setSelected] = useState(null);
    const [note, setNote] = useState('');

    const handleSave = () => {
        if (!selected) return;
        const now = new Date();
        const h = now.getHours();
        const m = String(now.getMinutes()).padStart(2, '0');
        const ampm = h >= 12 ? 'PM' : 'AM';
        onSave({
            mood: `${selected.emoji} ${selected.label}`,
            note: note || 'No note',
            date: `Today, ${h % 12 || 12}:${m} ${ampm}`
        });
        setSelected(null);
        setNote('');
        onClose();
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[200] flex items-center justify-center p-4"
                    onClick={onClose}
                >
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 20 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl"
                        onClick={e => e.stopPropagation()}
                    >
                        <h3 className="text-2xl font-playfair font-bold text-[#2c2c2c] mb-6">How are you feeling?</h3>
                        <div className="grid grid-cols-4 gap-3 mb-6">
                            {MOODS.map(m => (
                                <motion.button
                                    key={m.label}
                                    whileHover={{ scale: 1.1 }}
                                    whileTap={{ scale: 0.95 }}
                                    onClick={() => setSelected(m)}
                                    className={`flex flex-col items-center gap-1 p-3 rounded-2xl border-2 transition-all duration-200 ${selected?.label === m.label
                                        ? 'border-[#86b973] bg-[#86b973]/10 shadow-md'
                                        : 'border-transparent bg-[#f5f0e6]/50 hover:bg-[#f5f0e6]'
                                        }`}
                                >
                                    <span className="text-2xl">{m.emoji}</span>
                                    <span className="text-[9px] font-bold text-[#2c2c2c]/60 uppercase tracking-wider">{m.label}</span>
                                </motion.button>
                            ))}
                        </div>
                        <textarea
                            value={note}
                            onChange={e => setNote(e.target.value)}
                            placeholder="Optional note about your day…"
                            className="w-full px-4 py-3 bg-[#f5f0e6]/60 border border-transparent rounded-xl focus:border-[#86b973] focus:bg-white outline-none transition-all duration-300 text-sm font-inter resize-none h-20 mb-6"
                        />
                        <div className="flex gap-3">
                            <button
                                onClick={onClose}
                                className="flex-1 py-3 rounded-xl border border-black/10 text-[#2c2c2c]/60 font-bold text-sm hover:bg-black/5 transition-all duration-300"
                            >
                                Cancel
                            </button>
                            <motion.button
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                onClick={handleSave}
                                className="flex-1 py-3 rounded-xl bg-[#86b973] text-white font-bold text-sm shadow-lg hover:shadow-[#86b973]/30 transition-all duration-300"
                            >
                                Save Entry
                            </motion.button>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};


// ═══════════════════════════════════════════════════════════════════════════════
// MAIN COMPONENT
// ═══════════════════════════════════════════════════════════════════════════════
const ProfileDashboard = () => {
    const navigate = useNavigate();
    const [moodModalOpen, setMoodModalOpen] = useState(false);
    const [moodLog, setMoodLog] = useState(() => {
        const stored = localStorage.getItem('hnh_mood_log');
        return stored ? JSON.parse(stored) : DEFAULT_MOOD_LOG;
    });

    const [isEditingProfile, setIsEditingProfile] = useState(false);
    const [editedName, setEditedName] = useState("");
    const [recentSessions, setRecentSessions] = useState(USER_DATA.recentSessions);
    const [milestones, setMilestones] = useState(USER_DATA.milestones);
    const [stats, setStats] = useState({ 
        sessions: USER_DATA.sessions, 
        minutes: USER_DATA.minutes, 
        streak: USER_DATA.streak,
        mood: USER_DATA.mood,
        score: USER_DATA.wellnessScore
    });

    // Check if logged in and load profile data
    const [user, setUser] = useState(null);
    useEffect(() => {
        const token = localStorage.getItem('hnh_token');
        const storedUser = localStorage.getItem('hnh_user');
        const profileDetails = localStorage.getItem('hnh_profile_details');
        
        if (!token || !storedUser) {
            navigate('/login');
            return;
        }
        
        const parsedUser = JSON.parse(storedUser);
        if (profileDetails) {
            parsedUser.name = JSON.parse(profileDetails).name || parsedUser.name;
        }

        const hnhDataRaw = localStorage.getItem('hnh_user_data');
        if (hnhDataRaw) {
            const hnhData = JSON.parse(hnhDataRaw);
            parsedUser.avatar = hnhData.avatar || parsedUser.avatar;
            parsedUser.name = hnhData.name || parsedUser.name;
        }
        
        setUser(parsedUser);
        setEditedName(parsedUser.name || USER_DATA.name);
        
        // Load dynamically tracked sessions via API or Fallback
        const fetchDashboardData = async () => {
            if (!token) return;
            try {
                const headers = { 'Authorization': `Bearer ${token}` };
                
                const res = await fetch('http://localhost:8000/api/dashboard/all', { headers });
                if (res.ok) {
                    const data = await res.json();
                    
                    // Summary
                    setStats(prev => ({ 
                        ...prev, 
                        sessions: data.summary.sessionsCompleted, 
                        minutes: data.summary.minutesHealed, 
                        streak: data.summary.streak,
                        mood: data.summary.moodToday,
                        score: data.summary.wellnessScore
                    }));
                    
                    // Weekly Data
                    if (data.weeklyData) USER_DATA.weeklyData = data.weeklyData;
                    
                    // Recent Sessions
                    if (data.recentSessions && data.recentSessions.length > 0) {
                        setRecentSessions(data.recentSessions);
                    }
                    
                    // Mood logs
                    if(data.moodLogs && data.moodLogs.length > 0) {
                        setMoodLog(data.moodLogs);
                    }
                    
                    // Milestones
                    if (data.milestones && data.milestones.length > 0) {
                        const formattedMilestones = data.milestones.map(m => ({
                            title: m.name,
                            desc: m.description,
                            done: m.achieved,
                            icon: m.achieved ? "⭐" : "🌱"
                        }));
                        setMilestones(formattedMilestones);
                    }
                }
            } catch (e) {
                console.error("API error, falling back to local", e);
                // Fallback to local storage logic
                const historyJson = localStorage.getItem('hnh_session_history');
                if (historyJson) {
                    try {
                        const history = JSON.parse(historyJson);
                        if (history && history.length > 0) {
                            setRecentSessions(history);
                            const totalMins = history.reduce((acc, curr) => {
                                const str = curr.duration || "20";
                                const minMatch = str.match(/\d+/);
                                return acc + (minMatch ? parseInt(minMatch[0]) : 20);
                            }, 0);
                            setStats(prev => ({ ...prev, sessions: history.length, minutes: totalMins }));
                        }
                    } catch (e) {
                        console.error("Could not parse history", e);
                    }
                }
            }
        };
        
        fetchDashboardData();
    }, [navigate]);

    const handleSaveProfile = () => {
        const updatedUser = { ...user, name: editedName };
        setUser(updatedUser);
        localStorage.setItem('hnh_profile_details', JSON.stringify({ name: editedName }));
        setIsEditingProfile(false);
    };

    const handleMoodSave = async (entry) => {
        const updated = [entry, ...moodLog];
        setMoodLog(updated);
        localStorage.setItem('hnh_mood_log', JSON.stringify(updated));

        // Sync with API
        const token = localStorage.getItem('hnh_token');
        if (token) {
            try {
                await fetch('http://localhost:8000/api/history/mood', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
                    body: JSON.stringify({ mood: entry.mood, note: entry.note })
                });
            } catch(e) { console.error("Mood API failed", e); }
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('hnh_token');
        localStorage.removeItem('hnh_user');
        navigate('/login');
    };

    const displayName = user?.name || USER_DATA.name;
    const displayInitials = displayName.split(' ').map(n => n?.[0]).join('').substring(0, 2).toUpperCase() || 'U';

    // Animated counters
    const [sessions, sessRef] = useAnimatedCounter(stats.sessions);
    const [minutes, minRef] = useAnimatedCounter(stats.minutes);
    const [streak, strRef] = useAnimatedCounter(stats.streak);

    return (

        <div className="min-h-screen w-full bg-gradient-to-br from-[#f8f6f0] to-[#e8e4da] overflow-x-hidden font-inter relative">
            {/* Background Grain/Mesh */}
            <div className="fixed inset-0 pointer-events-none z-0 opacity-40 mix-blend-overlay" style={{backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")'}}></div>
            <div className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute top-[-10%] right-[-5%] w-[50%] h-[50%] bg-[#f2e6cb]/40 rounded-full blur-[120px]" />
                <div className="absolute bottom-[-10%] left-[-5%] w-[40%] h-[40%] bg-[#e3eedc]/40 rounded-full blur-[100px]" />
            </div>

            <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12 pt-32 pb-20">
                {/* Header Area */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 gap-4">
                    <div>
                        <h1 className="text-4xl md:text-5xl font-playfair font-black text-[#2c2c2c] tracking-tight">Welcome in, {displayName.split(' ')[0]}</h1>
                        <p className="text-[#2c2c2c]/50 text-sm mt-2 font-medium">Your personal wellness metrics and journey.</p>
                    </div>
                    {/* Top Stats Mini */}
                    <div className="flex bg-white/60 backdrop-blur-md rounded-full px-6 py-3 gap-8 shadow-sm border border-white/80">
                        <div className="flex items-center gap-3">
                            <div className="text-2xl font-playfair font-bold text-[#2c2c2c]">{stats.sessions}</div>
                            <div className="text-[10px] uppercase tracking-wider font-bold text-[#2c2c2c]/40 leading-tight">Total<br/>Sessions</div>
                        </div>
                        <div className="w-px h-8 bg-[#2c2c2c]/10"></div>
                        <div className="flex items-center gap-3">
                            <div className="text-2xl font-playfair font-bold text-[#2c2c2c]">{stats.streak}</div>
                            <div className="text-[10px] uppercase tracking-wider font-bold text-[#2c2c2c]/40 leading-tight">Day<br/>Streak</div>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
                    {/* ── LEFT COLUMN: Profile ── */}
                    <div className="xl:col-span-1 flex flex-col gap-6">
                        {/* Profile Card */}
                        <motion.div 
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="bg-white/70 backdrop-blur-xl rounded-[32px] p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-white flex flex-col items-center text-center relative"
                        >
                            <div className="relative z-10 w-32 h-32 rounded-full bg-white p-1.5 shadow-xl shrink-0 mb-4 mt-6">
                                <div className="w-full h-full rounded-full bg-[#2c2c2c] flex items-center justify-center text-white text-4xl font-playfair font-black relative overflow-hidden">
                                    <div className="absolute inset-0 bg-gradient-to-tr from-transparent to-white/20"></div>
                                    {user?.avatar ? (
                                        <img src={user.avatar} alt={displayName} className="w-full h-full object-cover absolute inset-0 z-10" />
                                    ) : (
                                        <span className="relative z-10">{displayInitials}</span>
                                    )}
                                </div>
                            </div>
                            
                            {isEditingProfile ? (
                                <div className="flex flex-col items-center gap-2 w-full">
                                    <input 
                                        type="text" 
                                        value={editedName} 
                                        onChange={(e) => setEditedName(e.target.value)}
                                        className="w-full text-center font-playfair text-xl font-bold text-[#2c2c2c] border-b-2 border-[#86b973] bg-transparent outline-none pb-1"
                                        autoFocus
                                    />
                                    <div className="flex gap-2 w-full mt-2">
                                        <button onClick={handleSaveProfile} className="flex-1 py-2 text-[10px] font-bold bg-[#86b973] text-white rounded-xl">SAVE</button>
                                        <button onClick={() => setIsEditingProfile(false)} className="flex-1 py-2 text-[10px] font-bold border border-[#2c2c2c]/10 text-[#2c2c2c]/60 rounded-xl">CANCEL</button>
                                    </div>
                                </div>
                            ) : (
                                <>
                                    <h2 className="text-xl font-playfair font-black text-[#2c2c2c]">{displayName}</h2>
                                    <p className="text-[#2c2c2c]/50 text-xs font-bold uppercase tracking-widest mt-1">{USER_DATA.role}</p>
                                </>
                            )}
                            
                            <div className="w-full mt-6 flex justify-center pt-6 border-t border-[#2c2c2c]/5">
                                <span className="bg-[#86b973] text-white text-xs font-bold px-4 py-2 rounded-full uppercase tracking-wider shadow-sm flex items-center gap-2">
                                    <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="10"/></svg>
                                    Active Member
                                </span>
                            </div>
                        </motion.div>

                        {/* Menus / Meta list */}
                        <motion.div 
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className="bg-white/70 backdrop-blur-xl rounded-[32px] p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-white"
                        >
                            <div className="flex flex-col gap-4">
                                <Link to="/edit-profile" className="flex items-center justify-between p-3 rounded-2xl hover:bg-white transition-colors group">
                                    <div className="flex items-center gap-3 text-[#2c2c2c]/70 font-bold text-sm">
                                        <div className="w-8 h-8 rounded-full bg-[#f2e6cb] flex items-center justify-center text-[#2c2c2c]"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 20h9M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg></div>
                                        Edit Profile
                                    </div>
                                    <span className="text-[#2c2c2c]/30 group-hover:text-[#2c2c2c] transition-colors">→</span>
                                </Link>
                                <button onClick={() => setMoodModalOpen(true)} className="flex items-center justify-between p-3 rounded-2xl hover:bg-white transition-colors group">
                                    <div className="flex items-center gap-3 text-[#2c2c2c]/70 font-bold text-sm">
                                        <div className="w-8 h-8 rounded-full bg-[#e3eedc] flex items-center justify-center text-[#2c2c2c]"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><path d="M14 2v6h6"/><path d="M12 18v-6"/><path d="M9 15h6"/></svg></div>
                                        Log Mood
                                    </div>
                                    <span className="text-[#2c2c2c]/30 group-hover:text-[#2c2c2c] transition-colors">→</span>
                                </button>
                                <button onClick={handleLogout} className="flex items-center justify-between p-3 rounded-2xl hover:bg-white transition-colors group">
                                    <div className="flex items-center gap-3 text-[#d65a31]/80 font-bold text-sm">
                                        <div className="w-8 h-8 rounded-full bg-[#d65a31]/10 flex items-center justify-center text-[#d65a31]"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/></svg></div>
                                        Logout
                                    </div>
                                    <span className="text-[#d65a31]/30 group-hover:text-[#d65a31] transition-colors">→</span>
                                </button>
                            </div>
                        </motion.div>
                    </div>

                    {/* ── RIGHT COLUMN: Grid Dashboard ── */}
                    <div className="xl:col-span-3 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        
                        {/* Progress Chart */}
                        <motion.div 
                            ref={minRef}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="md:col-span-2 bg-white/70 backdrop-blur-xl rounded-[32px] p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-white flex flex-col justify-between"
                        >
                            <div className="flex justify-between items-start mb-6">
                                <div>
                                    <h3 className="text-sm font-bold text-[#2c2c2c]/50 uppercase tracking-widest mb-1">Progress</h3>
                                    <div className="flex items-baseline gap-2 text-[#2c2c2c]">
                                        <span className="text-4xl md:text-5xl font-playfair font-black">{minRef ? minutes : stats.minutes}</span>
                                        <span className="text-sm font-bold text-[#2c2c2c]/50 uppercase tracking-wider">Minutes</span>
                                    </div>
                                </div>
                                <div className="bg-[#f0c341]/20 text-[#2c2c2c] px-4 py-1.5 rounded-full text-[10px] font-bold flex items-center gap-1 shadow-sm">
                                    <span className="w-2 h-2 rounded-full bg-[#f0c341]"></span> This Week
                                </div>
                            </div>
                            
                            <div className="w-full h-32 flex items-end gap-3 px-2">
                                {USER_DATA.weeklyData.map((val, i) => (
                                    <div key={i} className="flex-1 flex flex-col items-center gap-2 group cursor-pointer h-full justify-end">
                                        <div className="absolute opacity-0 group-hover:opacity-100 -translate-y-8 bg-[#2c2c2c] text-white text-[10px] font-bold px-2 py-1 rounded transition-opacity">
                                            {val}x
                                        </div>
                                        <div 
                                            className="w-full rounded-t-[8px] bg-[#2c2c2c] min-h-[4px] relative transition-all duration-500 group-hover:bg-[#86b973]"
                                            style={{ height: `${Math.max((val / 5) * 100, 5)}%` }}
                                        ></div>
                                        <span className="text-[10px] font-bold text-[#2c2c2c]/40 uppercase tracking-widest">{DAYS[i]}</span>
                                    </div>
                                ))}
                            </div>
                        </motion.div>

                        {/* Wellness Ring / Time Tracker */}
                        <motion.div 
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="bg-white/70 backdrop-blur-xl rounded-[32px] p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-white flex flex-col items-center justify-between"
                        >
                            <div className="w-full flex justify-between items-start">
                                <h3 className="text-sm font-bold text-[#2c2c2c]/50 uppercase tracking-widest">Wellness</h3>
                                <div className="w-8 h-8 rounded-full bg-white shadow-sm flex items-center justify-center text-[#2c2c2c]/30">↗</div>
                            </div>

                            <div className="flex-1 flex items-center justify-center my-4">
                                <WellnessRing score={stats.score} moodBalance={USER_DATA.moodBalance} />
                            </div>

                            <div className="flex gap-4 w-full mt-4">
                                <div className="flex-1 flex flex-col items-center p-3 rounded-2xl bg-white shadow-sm hover:shadow-md transition-shadow cursor-pointer">
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2c2c2c" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                                </div>
                                <div className="flex-1 flex flex-col items-center p-3 rounded-2xl bg-[#2c2c2c] shadow-sm hover:shadow-md transition-shadow cursor-pointer">
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5"><path d="M10 9v6m4-6v6"/></svg>
                                </div>
                            </div>
                        </motion.div>

                        {/* Recent Activity / Agenda */}
                        <motion.div 
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            className="md:col-span-2 bg-white/70 backdrop-blur-xl rounded-[32px] p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-white flex flex-col"
                        >
                            <div className="flex justify-between items-center mb-6 border-b border-[#2c2c2c]/5 pb-4">
                                <h3 className="font-playfair text-[#2c2c2c] text-xl font-bold">Recent Journey</h3>
                                <div className="flex gap-2">
                                    {['Sep', 'Oct', 'Nov'].map((m) => (
                                        <button key={m} className={"text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider " + (m === 'Nov' ? 'bg-[#2c2c2c] text-white' : 'text-[#2c2c2c]/40 hover:bg-white')}>{m}</button>
                                    ))}
                                </div>
                            </div>

                            <div className="flex flex-col gap-3">
                                {recentSessions.slice(0, 3).map((session, i) => (
                                    <div key={i} className="flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-2xl bg-white hover:shadow-md border border-transparent hover:border-[#2c2c2c]/5 transition-all group">
                                        <div className="flex items-center gap-4">
                                            <span className="text-xs font-bold text-[#2c2c2c]/40 w-16 uppercase tracking-wider">{session.date}</span>
                                            <div className="flex bg-[#2c2c2c] text-white text-[10px] font-bold rounded-full px-4 py-2 items-center gap-2">
                                                {session.title}
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-4 mt-3 sm:mt-0 ml-20 sm:ml-0">
                                            <span className="text-[10px] font-bold text-[#2c2c2c]/40 uppercase tracking-widest">{session.type}</span>
                                            <div className="w-8 h-8 rounded-full overflow-hidden border border-white bg-[#f2e6cb] flex items-center justify-center -ml-2 text-sm z-10 relative">
                                                {session.icon}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>

                        {/* Onboarding / Milestones (Dark Card) */}
                        <motion.div 
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.3 }}
                            className="bg-[#2c2c2c] rounded-[32px] p-8 shadow-2xl flex flex-col relative overflow-hidden"
                        >
                            {/* Inner glow accent */}
                            <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-[40px]"></div>

                            <div className="flex justify-between items-center mb-8 relative z-10">
                                <h3 className="font-playfair text-white text-xl font-bold">Milestones</h3>
                                <span className="text-3xl font-playfair font-black text-white/20">
                                    {milestones.filter(m => m.done).length}<span className="text-lg">/{milestones.length}</span>
                                </span>
                            </div>

                            <div className="flex flex-col gap-4 relative z-10 flex-1 justify-center max-h-[300px] overflow-y-auto pr-2" style={{ scrollbarWidth: 'thin', scrollbarColor: '#444 transparent' }}>
                                {milestones.map((m, i) => (
                                    <div key={i} className="flex items-center gap-4 group">
                                        <div className={"w-10 h-10 rounded-2xl flex items-center justify-center text-lg " + (m.done ? 'bg-[#86b973] text-white shadow-[#86b973]/30 shadow-lg' : 'bg-white/5 text-white/30 border border-white/10')}>
                                            {m.done ? "✓" : m.icon}
                                        </div>
                                        <div className="flex-1">
                                            <h4 className={"text-sm font-bold truncate " + (m.done ? 'text-white' : 'text-white/60')}>{m.title}</h4>
                                            <p className="text-[10px] text-white/30 font-medium truncate mt-0.5">{m.desc}</p>
                                        </div>
                                        <div className={"w-4 h-4 rounded-full border-2 " + (m.done ? 'border-[#86b973] bg-[#86b973]' : 'border-white/20')}></div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    </div>
                </div>

                {/* Mood Modal */}
                <MoodModal isOpen={moodModalOpen} onClose={() => setMoodModalOpen(false)} onSave={handleMoodSave} />
            </div>
        </div>
    );
};

export default ProfileDashboard;
