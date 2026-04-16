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
        
        setUser(parsedUser);
        setEditedName(parsedUser.name || USER_DATA.name);
        
        // Load dynamically tracked sessions via API or Fallback
        const fetchDashboardData = async () => {
            if (!token) return;
            try {
                const headers = { 'Authorization': `Bearer ${token}` };
                
                // Fetch summary
                const sumRes = await fetch('http://localhost:8000/api/dashboard/summary', { headers });
                if (sumRes.ok) {
                    const data = await sumRes.json();
                    setStats(prev => ({ 
                        ...prev, 
                        sessions: data.sessionsCompleted, 
                        minutes: data.minutesHealed, 
                        streak: data.streak,
                        mood: data.moodToday,
                        score: data.wellnessScore
                    }));
                }

                // Fetch activity chart data
                const actRes = await fetch('http://localhost:8000/api/dashboard/weekly-activity', { headers });
                if (actRes.ok) {
                    const data = await actRes.json();
                    USER_DATA.weeklyData = data.weeklyData || USER_DATA.weeklyData;
                }
                
                // Fetch recent
                const recRes = await fetch('http://localhost:8000/api/dashboard/recent-sessions', { headers });
                if (recRes.ok) {
                    const data = await recRes.json();
                    if(data.sessions.length > 0) setRecentSessions(data.sessions);
                }
                
                // Fetch mood logs
                const moodRes = await fetch('http://localhost:8000/api/dashboard/mood-logs', { headers });
                if (moodRes.ok) {
                    const data = await moodRes.json();
                    if(data.logs.length > 0) {
                        const formattedLogs = data.logs.map(m => ({ mood: m.mood, note: m.note, date: m.date }));
                        setMoodLog(formattedLogs);
                    }
                }
                
                // Fetch milestones
                const mileRes = await fetch('http://localhost:8000/api/dashboard/milestones', { headers });
                if (mileRes.ok) {
                    const data = await mileRes.json();
                    if(data.milestones && data.milestones.length > 0) {
                        // Map backend format to UI format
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
        <div className="min-h-screen w-full bg-[#f5f0e6] overflow-x-hidden">
            {/* ── Background Decorations ── */}
            <div className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute top-[-20%] right-[-10%] w-[60%] h-[60%] bg-[#b5e7a0]/10 rounded-full blur-[150px]" />
                <div className="absolute bottom-[-20%] left-[-10%] w-[50%] h-[50%] bg-[#d65a31]/5 rounded-full blur-[150px]" />
            </div>

            {/* ── Profile Hero ── */}
            <section className="relative pt-36 pb-16 px-8 md:px-20">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                    className="max-w-6xl mx-auto bg-white rounded-[32px] p-8 md:p-12 shadow-xl border border-black/5 flex flex-col md:flex-row items-center gap-8 relative z-10"
                >
                    {/* Avatar */}
                    <div className="relative flex-shrink-0">
                        <div className="w-24 h-24 md:w-28 md:h-28 rounded-full bg-gradient-to-br from-[#86b973] to-[#b5e7a0] flex items-center justify-center shadow-lg">
                            <span className="text-3xl md:text-4xl font-bold text-white font-playfair">{displayInitials}</span>
                        </div>
                        <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ delay: 0.5, type: 'spring' }}
                            className="absolute -bottom-1 -right-1 bg-[#86b973] text-white text-[9px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1 shadow-md"
                        >
                            <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor"><path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                            VERIFIED
                        </motion.div>
                    </div>

                    {/* Info */}
                    <div className="flex-1 text-center md:text-left">
                        {isEditingProfile ? (
                            <div className="flex items-center gap-3 mb-2 justify-center md:justify-start">
                                <input 
                                    type="text" 
                                    value={editedName} 
                                    onChange={(e) => setEditedName(e.target.value)}
                                    className="font-playfair text-2xl md:text-3xl font-bold text-[#2c2c2c] border-b-2 border-[#86b973] bg-transparent outline-none pb-1"
                                    autoFocus
                                />
                                <button onClick={handleSaveProfile} className="text-[10px] font-bold bg-[#86b973] text-white px-3 py-1.5 rounded-md tracking-wider">SAVE</button>
                                <button onClick={() => setIsEditingProfile(false)} className="text-[10px] font-bold border border-[#2c2c2c]/20 text-[#2c2c2c]/60 px-3 py-1.5 rounded-md tracking-wider hover:bg-black/5">CANCEL</button>
                            </div>
                        ) : (
                            <h1 className="text-3xl md:text-4xl font-playfair font-bold text-[#2c2c2c] mb-1">{displayName}</h1>
                        )}
                        <p className="text-[#2c2c2c]/50 font-inter text-sm mb-1">{USER_DATA.role}</p>
                        <p className="text-[10px] font-bold text-[#2c2c2c]/30 uppercase tracking-[0.2em] mb-4">Member since {USER_DATA.joined}</p>
                        <div className="flex gap-2 justify-center md:justify-start flex-wrap">
                            {USER_DATA.tags.map(tag => (
                                <span key={tag} className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#f5f0e6] text-[#2c2c2c]/60 border border-black/5">
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="flex flex-col gap-3 flex-shrink-0">
                        <motion.button
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.97 }}
                            onClick={() => setIsEditingProfile(true)}
                            className="px-6 py-3 rounded-xl bg-[#2c2c2c] text-white text-[11px] font-bold uppercase tracking-[0.15em] flex items-center gap-2 shadow-lg hover:shadow-xl transition-all duration-300"
                        >
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                                <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" />
                                <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" />
                            </svg>
                            Edit Profile
                        </motion.button>
                        <motion.button
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.97 }}
                            onClick={handleLogout}
                            className="px-6 py-3 rounded-xl border border-[#d65a31]/30 text-[#d65a31] text-[11px] font-bold uppercase tracking-[0.15em] hover:bg-[#d65a31]/5 transition-all duration-300"
                        >
                            Logout
                        </motion.button>
                    </div>
                </motion.div>
            </section>

            {/* ── Dashboard Title ── */}
            <section className="px-8 md:px-20 mb-8 relative z-10">
                <div className="max-w-6xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <h2 className="text-4xl md:text-5xl font-playfair font-bold text-[#2c2c2c]">
                            Your <em className="font-normal italic">Healing Dashboard</em>
                        </h2>
                        <p className="text-[#2c2c2c]/50 font-inter mt-2">Track your personal wellness journey</p>
                    </motion.div>
                </div>
            </section>

            {/* ── Stats Row ── */}
            <section className="px-8 md:px-20 mb-8 relative z-10">
                <div className="max-w-6xl mx-auto flex flex-wrap gap-4">
                    <div ref={sessRef} className="flex-1 min-w-[200px]">
                        <StatCard icon="▶" value={sessions} label="Sessions Completed" trend="+3 this week" color="#86b973" delay={0} />
                    </div>
                    <div ref={minRef} className="flex-1 min-w-[200px]">
                        <StatCard icon="⏱" value={minutes.toLocaleString()} label="Minutes Healed" trend="+45 this week" color="#a78bfa" delay={0.1} />
                    </div>
                    <div ref={strRef} className="flex-1 min-w-[200px]">
                        <StatCard icon="⚡" value={streak} label="Day Streak 🔥" trend="Personal best!" color="#d65a31" delay={0.2} />
                    </div>
                    <StatCard icon="😌" value={stats.mood} label="Mood Today" trend="vs past trends" color="#86b973" delay={0.3} />
                </div>
            </section>

            {/* ── Charts Row ── */}
            <section className="px-8 md:px-20 mb-8 relative z-10">
                <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Bar Chart */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="bg-white rounded-2xl p-6 shadow-md border border-black/5 lg:col-span-1"
                    >
                        <div className="flex justify-between items-center mb-2">
                            <h3 className="font-playfair font-bold text-lg text-[#2c2c2c]">Weekly Activity</h3>
                            <div className="flex items-center gap-3 text-[10px] font-bold text-[#2c2c2c]/40">
                                <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-[#86b973]"></span>Sessions</span>
                                <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-[#d65a31]/40"></span>Mood</span>
                            </div>
                        </div>
                        <BarChart data={USER_DATA.weeklyData} moodData={USER_DATA.weeklyMood} />
                    </motion.div>

                    {/* Wellness Ring */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="bg-white rounded-2xl p-6 shadow-md border border-black/5 flex flex-col items-center justify-center"
                    >
                        <h3 className="font-playfair font-bold text-lg text-[#2c2c2c] mb-4 self-start">Wellness Score</h3>
                        <WellnessRing score={stats.score} moodBalance={USER_DATA.moodBalance} />
                    </motion.div>

                    {/* Milestones */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="bg-white rounded-2xl p-6 shadow-md border border-black/5"
                    >
                        <h3 className="font-playfair font-bold text-lg text-[#2c2c2c] mb-4">Journey Milestones</h3>
                        <div className="flex flex-col gap-3">
                            {milestones.map((m, i) => (
                                <motion.div
                                    key={m.title}
                                    initial={{ opacity: 0, x: -10 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.1 * i, duration: 0.4 }}
                                    className={`flex items-center gap-3 p-3 rounded-xl transition-all duration-300 ${m.done ? 'bg-[#86b973]/10' : 'bg-[#f5f0e6]/50'
                                        }`}
                                >
                                    <span className="text-xl flex-shrink-0">{m.icon}</span>
                                    <div className="flex-1 min-w-0">
                                        <h4 className="text-sm font-bold text-[#2c2c2c] truncate">{m.title}</h4>
                                        <p className="text-[10px] text-[#2c2c2c]/40 truncate">{m.desc}</p>
                                    </div>
                                    {m.done ? (
                                        <div className="w-6 h-6 rounded-full bg-[#86b973] flex items-center justify-center flex-shrink-0">
                                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round"><path d="M5 13l4 4L19 7" /></svg>
                                        </div>
                                    ) : (
                                        <div className="flex items-center gap-2 flex-shrink-0">
                                            <div className="w-16 h-1.5 bg-black/5 rounded-full overflow-hidden">
                                                <motion.div
                                                    initial={{ width: 0 }}
                                                    whileInView={{ width: `${m.progress}%` }}
                                                    viewport={{ once: true }}
                                                    transition={{ duration: 1, delay: 0.3 }}
                                                    className="h-full bg-[#d65a31]/60 rounded-full"
                                                />
                                            </div>
                                            <span className="text-[9px] font-bold text-[#2c2c2c]/40">{m.current}/{m.total}</span>
                                        </div>
                                    )}
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* ── Lower Row ── */}
            <section className="px-8 md:px-20 pb-20 relative z-10">
                <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Recent Sessions */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="bg-white rounded-2xl p-6 shadow-md border border-black/5"
                    >
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="font-playfair font-bold text-lg text-[#2c2c2c]">Recent Sessions</h3>
                            <span className="text-[10px] font-bold text-[#86b973] uppercase tracking-wider cursor-pointer hover:text-[#2c2c2c] transition-colors">See All →</span>
                        </div>
                        <div className="flex flex-col gap-2">
                            {recentSessions.map((s, i) => (
                                <motion.div
                                    key={s.title + i}
                                    initial={{ opacity: 0, x: -10 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.08 * i, duration: 0.4 }}
                                    whileHover={{ x: 4, backgroundColor: '#faf8f3' }}
                                    className="flex items-center gap-4 p-3 rounded-xl cursor-pointer transition-all duration-200"
                                >
                                    <div className="w-10 h-10 rounded-xl flex items-center justify-center text-lg flex-shrink-0" style={{ background: `${s.color}20` }}>
                                        {s.icon}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <h4 className="text-sm font-bold text-[#2c2c2c] truncate">{s.title}</h4>
                                        <span className="text-[10px] text-[#2c2c2c]/40 font-bold">{s.type} • {s.duration}</span>
                                    </div>
                                    <span className="text-[10px] font-bold text-[#2c2c2c]/30 flex-shrink-0">{s.date}</span>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Mood Journal */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="bg-white rounded-2xl p-6 shadow-md border border-black/5"
                    >
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="font-playfair font-bold text-lg text-[#2c2c2c]">Mood Journal</h3>
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={() => setMoodModalOpen(true)}
                                className="px-4 py-2 rounded-xl bg-[#86b973] text-white text-[10px] font-bold uppercase tracking-wider shadow-md hover:shadow-lg transition-all duration-300"
                            >
                                + Log Mood
                            </motion.button>
                        </div>
                        <div className="flex flex-col gap-2 max-h-80 overflow-y-auto pr-1" style={{ scrollbarWidth: 'thin', scrollbarColor: '#e0ddd6 transparent' }}>
                            <AnimatePresence>
                                {moodLog.map((entry, i) => (
                                    <motion.div
                                        key={entry.date + entry.mood}
                                        initial={{ opacity: 0, y: -10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -10 }}
                                        transition={{ delay: 0.05 * i, duration: 0.3 }}
                                        className="flex items-start gap-3 p-3 rounded-xl bg-[#f5f0e6]/40 hover:bg-[#f5f0e6] transition-all duration-200"
                                    >
                                        <span className="text-2xl flex-shrink-0">{entry.mood.split(' ')[0]}</span>
                                        <div className="flex-1 min-w-0">
                                            <div className="text-sm font-bold text-[#2c2c2c]">{entry.mood}</div>
                                            <p className="text-[11px] text-[#2c2c2c]/50 mt-0.5">{entry.note}</p>
                                            <span className="text-[9px] font-bold text-[#2c2c2c]/30 uppercase tracking-wider mt-1 block">{entry.date}</span>
                                        </div>
                                    </motion.div>
                                ))}
                            </AnimatePresence>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Mood Modal */}
            <MoodModal isOpen={moodModalOpen} onClose={() => setMoodModalOpen(false)} onSave={handleMoodSave} />
        </div>
    );
};

export default ProfileDashboard;
