import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import {
    ArrowLeft,
    Users,
    Plus,
    Github,
    Terminal,
    TrendingUp,
    Award,
    ChevronRight,
    Search
} from 'lucide-react';
import Navbar from '../components/Navbar';

export default function TeamDashboardPage() {
    const { user } = useAuth();
    const [teamName, setTeamName] = useState('');
    const [emails, setEmails] = useState('');
    const [teamData, setTeamData] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleCreateTeam = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const memberEmails = emails.split(',').map(e => e.trim());
            const res = await axios.post('http://localhost:5000/api/team/create', { name: teamName, memberEmails });
            // After creating, fetch the dashboard for that team
            const dashRes = await axios.get(`http://localhost:5000/api/team/${res.data._id}`);
            setTeamData(dashRes.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const team = teamData?.team || null;
    const analytics = teamData?.analytics || [];

    // Create leaderboard by mapping members to their score
    const leaderboard = team ? team.members.map(member => {
        const stats = analytics.find(a => a.userId === member._id);
        return {
            ...member,
            score: stats?.productivityScore || 0,
            streak: stats?.codingStreak || 0
        };
    }).sort((a, b) => b.score - a.score) : [];

    return (
        <div className="min-h-screen bg-darker pb-20">
            <Navbar />
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
                <div className="flex justify-between items-center mb-8">
                    <h1 className="text-3xl font-bold text-white flex items-center gap-3">
                        <Users className="text-primary w-8 h-8" />
                        Team Intelligence
                    </h1>
                </div>

                {!team ? (
                    <div className="max-w-2xl mx-auto">
                        <div className="bg-card border border-slate-800 p-8 rounded-3xl shadow-xl relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl"></div>
                            <h2 className="text-2xl font-bold mb-2 text-white">Scale Your Impact</h2>
                            <p className="text-slate-400 mb-8 text-sm">Create a team to compare productivity metrics and foster healthy competition.</p>

                            <form onSubmit={handleCreateTeam} className="space-y-6">
                                <div>
                                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Team Name</label>
                                    <input
                                        required
                                        className="w-full bg-slate-900 border border-slate-700/50 rounded-xl px-4 py-4 text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-primary/50 transition"
                                        value={teamName}
                                        onChange={e => setTeamName(e.target.value)}
                                        placeholder="Engineering Squad 01"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Members (Emails)</label>
                                    <textarea
                                        className="w-full bg-slate-900 border border-slate-700/50 rounded-xl px-4 py-4 text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-primary/50 transition h-32"
                                        value={emails}
                                        onChange={e => setEmails(e.target.value)}
                                        placeholder="alice@company.com, bob@company.com"
                                    />
                                    <p className="mt-2 text-[10px] text-slate-500">Separated by commas. Team creator is added automatically.</p>
                                </div>
                                <button
                                    disabled={loading}
                                    type="submit"
                                    className="w-full bg-primary hover:bg-indigo-600 text-white font-bold py-4 rounded-xl transition shadow-lg shadow-primary/25 flex items-center justify-center gap-2 group disabled:opacity-50"
                                >
                                    {loading ? 'Creating...' : (
                                        <>
                                            <Plus className="w-5 h-5 group-hover:scale-110 transition" />
                                            Initialize Team
                                        </>
                                    )}
                                </button>
                            </form>
                        </div>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* Team Leaderboard (Section 11) */}
                        <div className="lg:col-span-2 space-y-6">
                            <div className="bg-card border border-slate-800 p-8 rounded-3xl flex justify-between items-center relative overflow-hidden shadow-2xl">
                                <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-[100px]"></div>
                                <div className="relative z-10">
                                    <div className="inline-flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-widest mb-2">
                                        <TrendingUp className="w-4 h-4" /> Team Performance
                                    </div>
                                    <h2 className="text-4xl font-black text-white">{team.name}</h2>
                                </div>
                                <div className="relative z-10 flex gap-4">
                                    <div className="text-center bg-slate-900 border border-slate-800 px-6 py-4 rounded-2xl">
                                        <div className="text-2xl font-bold text-white">{team.members?.length}</div>
                                        <div className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Members</div>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-card border border-slate-800 rounded-3xl overflow-hidden shadow-xl">
                                <div className="px-8 py-6 border-b border-slate-800 flex justify-between items-center bg-slate-900/40">
                                    <h3 className="font-bold text-white flex items-center gap-2">
                                        <Award className="w-5 h-5 text-yellow-500" />
                                        Performance Leaderboard
                                    </h3>
                                    <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Ranked by Score</span>
                                </div>
                                <div className="divide-y divide-slate-800/50">
                                    {leaderboard.map((member, idx) => (
                                        <div key={member._id} className="px-8 py-6 flex items-center justify-between hover:bg-slate-800/30 transition group">
                                            <div className="flex items-center gap-6">
                                                <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-black text-xs ${idx === 0 ? 'bg-yellow-500/20 text-yellow-500 border border-yellow-500/30' :
                                                        idx === 1 ? 'bg-slate-400/20 text-slate-300 border border-slate-400/30' :
                                                            idx === 2 ? 'bg-orange-500/20 text-orange-400 border border-orange-500/30' :
                                                                'bg-slate-800 text-slate-500'
                                                    }`}>
                                                    {idx + 1}
                                                </div>
                                                <div className="flex items-center gap-4">
                                                    <div className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center font-bold text-sm text-slate-300 border border-slate-700">
                                                        {member.name.charAt(0)}
                                                    </div>
                                                    <div>
                                                        <div className="text-white font-bold text-base group-hover:text-primary transition">{member.name}</div>
                                                        <div className="text-xs text-slate-500 font-medium">{member.email}</div>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-8">
                                                <div className="text-right">
                                                    <div className="text-xs text-slate-500 font-bold uppercase tracking-widest mb-1">Streak</div>
                                                    <div className="text-sm font-bold text-orange-500 flex items-center gap-1">
                                                        <TrendingUp className="w-3.5 h-3.5" /> {member.streak}d
                                                    </div>
                                                </div>
                                                <div className="text-right min-w-[100px]">
                                                    <div className="text-xs text-slate-500 font-bold uppercase tracking-widest mb-1">Score</div>
                                                    <div className="text-2xl font-black text-white">{member.score}</div>
                                                </div>
                                                <ChevronRight className="w-5 h-5 text-slate-700 group-hover:text-primary group-hover:translate-x-1 transition" />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Recent Activity / Details Column */}
                        <div className="space-y-6">
                            <div className="bg-card border border-slate-800 p-6 rounded-3xl shadow-lg">
                                <h3 className="font-bold text-white mb-6 flex items-center gap-2">
                                    <Search className="w-5 h-5 text-primary" />
                                    Member Profiles
                                </h3>
                                <div className="space-y-4">
                                    {team.members?.map(member => (
                                        <div key={member._id} className="p-4 bg-slate-900 rounded-2xl border border-slate-800 hover:border-slate-700 transition">
                                            <div className="text-sm font-bold text-white mb-3">{member.name}</div>
                                            <div className="grid grid-cols-2 gap-2">
                                                <div className="flex items-center gap-2 text-[10px] text-slate-400 bg-slate-950 px-2 py-1.5 rounded-lg border border-slate-800">
                                                    <Github className="w-3 h-3" /> {member.githubUsername || 'N/A'}
                                                </div>
                                                <div className="flex items-center gap-2 text-[10px] text-slate-400 bg-slate-950 px-2 py-1.5 rounded-lg border border-slate-800">
                                                    <Terminal className="w-3 h-3" /> {member.leetcodeUsername || 'N/A'}
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="bg-gradient-to-br from-primary/20 to-secondary/10 border border-white/5 p-8 rounded-3xl relative overflow-hidden group">
                                <div className="relative z-10">
                                    <h4 className="text-white font-bold mb-2">Team Insights</h4>
                                    <p className="text-slate-400 text-sm leading-relaxed mb-6">
                                        Your team's average productivity score is <span className="text-primary font-bold">
                                            {leaderboard.length > 0 ? Math.round(leaderboard.reduce((acc, curr) => acc + curr.score, 0) / leaderboard.length) : 0}
                                        </span>. Keep it up!
                                    </p>
                                    <button className="text-xs font-bold text-primary uppercase tracking-widest flex items-center gap-1 group-hover:translate-x-1 transition">
                                        Export Reports <ArrowLeft className="w-3 h-3 rotate-180" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
