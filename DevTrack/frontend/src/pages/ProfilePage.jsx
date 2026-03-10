import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { ArrowLeft, User, Github, Terminal } from 'lucide-react';

export default function ProfilePage() {
    const { user } = useAuth();
    const [profile, setProfile] = useState(null);

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const res = await axios.get('http://localhost:5000/api/user/profile');
                setProfile(res.data);
            } catch (err) {
                console.error(err);
            }
        };
        fetchProfile();
    }, []);

    if (!profile) return <div className="p-20 text-center text-slate-400">Loading Profile...</div>;

    return (
        <div className="min-h-screen bg-darker">
            <Navbar />
            <div className="max-w-3xl mx-auto p-8">
                <h1 className="text-3xl font-bold mb-8 text-white text-center">Your Profile</h1>

                <div className="bg-card border border-slate-800 p-8 rounded-3xl space-y-6">
                    <div className="flex items-center gap-4 mb-8">
                        <div className="w-20 h-20 bg-primary/20 text-primary rounded-full flex items-center justify-center">
                            <User className="w-10 h-10" />
                        </div>
                        <div>
                            <h2 className="text-2xl font-bold text-white">{profile.name}</h2>
                            <p className="text-slate-400">{profile.email}</p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="bg-slate-900/50 border border-slate-700 p-5 rounded-2xl flex items-center gap-4">
                            <Github className="text-slate-400 w-8 h-8" />
                            <div>
                                <p className="text-xs text-slate-500 uppercase tracking-widest font-semibold mb-1">GitHub Account</p>
                                <p className="text-white font-medium">{profile.githubUsername || 'Not connected'}</p>
                            </div>
                        </div>
                        <div className="bg-slate-900/50 border border-slate-700 p-5 rounded-2xl flex items-center gap-4">
                            <Terminal className="text-yellow-500 w-8 h-8" />
                            <div>
                                <p className="text-xs text-slate-500 uppercase tracking-widest font-semibold mb-1">LeetCode Account</p>
                                <p className="text-white font-medium">{profile.leetcodeUsername || 'Not connected'}</p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-slate-900/50 border border-slate-700 p-5 rounded-2xl mt-6">
                        <div className="flex justify-between items-center">
                            <div>
                                <p className="text-white font-medium">Role</p>
                                <p className="text-sm text-slate-400 capitalize">{profile.role}</p>
                            </div>
                            <div className="bg-primary/20 text-primary px-3 py-1 rounded-full text-xs font-semibold uppercase">
                                {profile.role}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
