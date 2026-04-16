import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const EditProfile = () => {
    const navigate = useNavigate();
    
    const [profile, setProfile] = useState({
        name: "Aarav Sharma",
        email: "aarav.sharma@example.com",
        phone: "+91 98765 43210",
        bio: "Seeking peace and balance through daily practice.",
        avatar: "https://ui-avatars.com/api/?name=Aarav+Sharma&background=86b973&color=fff&size=150"
    });

    const [isSaving, setIsSaving] = useState(false);
    const [saved, setSaved] = useState(false);

    // Mock fetch initial data
    useEffect(() => {
        const hnhData = localStorage.getItem('hnh_user_data');
        if (hnhData) {
            const parsed = JSON.parse(hnhData);
            setProfile(prev => ({
                ...prev,
                name: parsed.name || prev.name,
                email: parsed.email || prev.email
            }));
        }
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setProfile(prev => ({ ...prev, [name]: value }));
        setSaved(false);
    };

    const handleSave = (e) => {
        e.preventDefault();
        setIsSaving(true);
        setTimeout(() => {
            // Update local storage to persist the name across the app
            const hnhData = JSON.parse(localStorage.getItem('hnh_user_data') || '{}');
            hnhData.name = profile.name;
            hnhData.email = profile.email;
            if (profile.avatar) {
                hnhData.avatar = profile.avatar;
            }
            localStorage.setItem('hnh_user_data', JSON.stringify(hnhData));
            
            setIsSaving(false);
            setSaved(true);
            setTimeout(() => setSaved(false), 3000);
        }, 1000);
    };

    const handlePhotoUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setProfile(prev => ({
                    ...prev,
                    avatar: reader.result
                }));
            };
            reader.readAsDataURL(file);
        }
    };

    return (
        <div className="min-h-screen w-full bg-[#f5f0e6] pt-32 pb-20 px-6 font-inter text-[#2c2c2c]">
            <div className="max-w-3xl mx-auto">
                {/* Header */}
                <div className="flex items-center gap-4 mb-10">
                    <button onClick={() => navigate('/profile')} className="w-10 h-10 rounded-full border border-[#2c2c2c]/10 flex items-center justify-center hover:bg-white transition-colors">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
                    </button>
                    <h1 className="text-4xl font-playfair font-black">Edit Profile</h1>
                </div>

                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white/80 backdrop-blur-xl border border-[#2c2c2c]/5 rounded-[32px] p-8 md:p-12 shadow-sm"
                >
                    <form onSubmit={handleSave}>
                        {/* Avatar Section */}
                        <div className="flex flex-col sm:flex-row items-center gap-8 mb-12 pb-10 border-b border-[#2c2c2c]/10">
                            <div className="relative group">
                                <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-white shadow-xl">
                                    <img src={profile.avatar} alt="Avatar" className="w-full h-full object-cover" />
                                </div>
                                <label 
                                    className="absolute bottom-0 right-0 w-10 h-10 bg-[#2c2c2c] text-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform cursor-pointer"
                                >
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path><circle cx="12" cy="13" r="4"></circle></svg>
                                    <input type="file" accept="image/*" onChange={handlePhotoUpload} className="hidden" />
                                </label>
                            </div>
                            <div className="text-center sm:text-left">
                                <h3 className="text-lg font-bold">Profile Photo</h3>
                                <p className="text-sm text-[#2c2c2c]/50 mt-1 mb-4">Upload a high-res image. JPG or PNG format.</p>
                                <label className="px-5 py-2 text-xs font-bold uppercase tracking-wider border border-[#2c2c2c]/20 rounded-full hover:bg-[#2c2c2c] hover:text-white transition-colors cursor-pointer inline-block">
                                    Change Photo
                                    <input type="file" accept="image/*" onChange={handlePhotoUpload} className="hidden" />
                                </label>
                            </div>
                        </div>

                        {/* Fields */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
                            <div className="flex flex-col gap-2">
                                <label className="text-xs font-bold uppercase tracking-widest text-[#2c2c2c]/50 ml-1">Full Name</label>
                                <input 
                                    required
                                    type="text" 
                                    name="name"
                                    value={profile.name}
                                    onChange={handleChange}
                                    className="w-full bg-[#f5f0e6] border border-transparent focus:border-[#86b973] rounded-2xl px-5 py-4 outline-none font-medium transition-colors"
                                />
                            </div>
                            <div className="flex flex-col gap-2">
                                <label className="text-xs font-bold uppercase tracking-widest text-[#2c2c2c]/50 ml-1">Email Address</label>
                                <input 
                                    required
                                    type="email" 
                                    name="email"
                                    value={profile.email}
                                    onChange={handleChange}
                                    className="w-full bg-[#f5f0e6] border border-transparent focus:border-[#86b973] rounded-2xl px-5 py-4 outline-none font-medium transition-colors"
                                />
                            </div>
                            <div className="flex flex-col gap-2">
                                <label className="text-xs font-bold uppercase tracking-widest text-[#2c2c2c]/50 ml-1">Phone Number</label>
                                <input 
                                    type="tel" 
                                    name="phone"
                                    value={profile.phone}
                                    onChange={handleChange}
                                    className="w-full bg-[#f5f0e6] border border-transparent focus:border-[#86b973] rounded-2xl px-5 py-4 outline-none font-medium transition-colors"
                                />
                            </div>
                            <div className="flex flex-col gap-2 md:col-span-2">
                                <label className="text-xs font-bold uppercase tracking-widest text-[#2c2c2c]/50 ml-1">Bio / Intention</label>
                                <textarea 
                                    name="bio"
                                    value={profile.bio}
                                    onChange={handleChange}
                                    rows="3"
                                    className="w-full bg-[#f5f0e6] border border-transparent focus:border-[#86b973] rounded-2xl px-5 py-4 outline-none font-medium transition-colors resize-none"
                                />
                            </div>
                        </div>

                        {/* Actions */}
                        <div className="flex justify-end items-center gap-4 pt-6 border-t border-[#2c2c2c]/10">
                            {saved && <span className="text-[#86b973] font-bold text-sm">Changes saved successfully! ✓</span>}
                            <button type="button" onClick={() => navigate('/profile')} className="px-6 py-3 font-bold text-sm text-[#2c2c2c]/60 hover:text-[#2c2c2c]">Cancel</button>
                            <button type="submit" disabled={isSaving} className="px-8 py-3 bg-[#86b973] hover:bg-[#729f61] text-white rounded-xl font-bold uppercase tracking-wider text-xs shadow-md hover:shadow-lg transition-all disabled:opacity-50 flex items-center gap-2">
                                {isSaving ? (
                                    <><svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" className="opacity-25" /><path d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" fill="currentColor" className="opacity-75" /></svg> Saving...</>
                                ) : "Save Profile"}
                            </button>
                        </div>
                    </form>
                </motion.div>
            </div>
        </div>
    );
};

export default EditProfile;
