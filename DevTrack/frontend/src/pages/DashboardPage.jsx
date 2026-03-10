import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import {
    Activity,
    Flame,
    GitCommit,
    LayoutDashboard,
    Search,
    TrendingUp,
    Award,
    Calendar,
    Code
} from 'lucide-react';
import {
    PieChart,
    Pie,
    Cell,
    ResponsiveContainer,
    Tooltip,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid
} from 'recharts';
import Navbar from '../components/Navbar';

export default function DashboardPage() {
    const { user } = useAuth();
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDashboard = async () => {
            try {
                const res = await axios.get(`http://localhost:5000/api/analytics/${user.id}`);
                setData(res.data);
            } catch (err) {
                console.error('Error fetching dashboard', err);
            } finally {
                setLoading(false);
            }
        };
        if (user) fetchDashboard();
    }, [user]);

    if (loading) return (
        <div className="min-h-screen flex items-center justify-center">
            <div className="w-12 h-12 border-4 border-primary/30 border-t-primary rounded-full animate-spin"></div>
        </div>
    );

    const stats = data || {};
    const score = stats.score || 0;

    // Format language data for pie chart
    const pieData = stats.githubStats?.stats?.languages
        ? Object.entries(stats.githubStats.stats.languages).map(([name, value]) => ({ name, value }))
        : [];

    const COLORS = ['#6366f1', '#10b981', '#f59e0b', '#ec4899', '#8b5cf6'];

    return (
        <div className="min-h-screen bg-darker pb-20">
            <Navbar />

            {/* Main Content */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold mb-2 text-white">Dashboard Overview</h1>
                    <p className="text-slate-400">Welcome back, {user.name}. Here is your productivity summary.</p>
                </div>

                {/* Top KPIs */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    <div className="bg-card border border-slate-800 rounded-2xl p-6 relative overflow-hidden group hover:border-primary/50 transition">
                        <div className="absolute -right-4 -top-4 w-24 h-24 bg-primary/10 rounded-full blur-2xl group-hover:bg-primary/20 transition"></div>
                        <div className="flex items-center gap-4 mb-4">
                            <div className="p-3 bg-primary/20 text-primary rounded-xl">
                                <Activity className="w-6 h-6" />
                            </div>
                            <h3 className="text-slate-400 font-medium">Productivity Score</h3>
                        </div>
                        <div className="text-4xl font-bold text-white">{score}<span className="text-lg text-slate-500 font-normal">/100</span></div>
                    </div>

                    <div className="bg-card border border-slate-800 rounded-2xl p-6 relative overflow-hidden group hover:border-orange-500/50 transition">
                        <div className="absolute -right-4 -top-4 w-24 h-24 bg-orange-500/10 rounded-full blur-2xl group-hover:bg-orange-500/20 transition"></div>
                        <div className="flex items-center gap-4 mb-4">
                            <div className="p-3 bg-orange-500/20 text-orange-500 rounded-xl">
                                <Flame className="w-6 h-6" />
                            </div>
                            <h3 className="text-slate-400 font-medium">Coding Streak</h3>
                        </div>
                        <div className="text-4xl font-bold text-white">{stats.analytics?.codingStreak || 0} <span className="text-lg text-slate-500 font-normal">Days</span></div>
                    </div>

                    <div className="bg-card border border-slate-800 rounded-2xl p-6 relative overflow-hidden group hover:border-emerald-500/50 transition">
                        <div className="absolute -right-4 -top-4 w-24 h-24 bg-emerald-500/10 rounded-full blur-2xl group-hover:bg-emerald-500/20 transition"></div>
                        <div className="flex items-center gap-4 mb-4">
                            <div className="p-3 bg-emerald-500/20 text-emerald-500 rounded-xl">
                                <GitCommit className="w-6 h-6" />
                            </div>
                            <h3 className="text-slate-400 font-medium">Total Repos</h3>
                        </div>
                        <div className="text-4xl font-bold text-white">{stats.githubStats?.profile?.public_repos || 0}</div>
                    </div>

                    <div className="bg-card border border-slate-800 rounded-2xl p-6 relative overflow-hidden group hover:border-pink-500/50 transition">
                        <div className="absolute -right-4 -top-4 w-24 h-24 bg-pink-500/10 rounded-full blur-2xl group-hover:bg-pink-500/20 transition"></div>
                        <div className="flex items-center gap-4 mb-4">
                            <div className="p-3 bg-pink-500/20 text-pink-500 rounded-xl">
                                <Award className="w-6 h-6" />
                            </div>
                            <h3 className="text-slate-400 font-medium">Problems Solved</h3>
                        </div>
                        <div className="text-4xl font-bold text-white">{stats.leetcodeStats?.totalSolved || 0}</div>
                    </div>
                </div>

                {/* Charts & Insights */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="bg-card border border-slate-800 rounded-2xl p-6 col-span-1 lg:col-span-2">
                        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
                            <h3 className="text-xl font-bold text-white flex items-center gap-2">
                                <TrendingUp className="w-5 h-5 text-primary" />
                                AI Productivity Insights
                            </h3>
                            {stats.analytics?.weeklyReport && (
                                <div className="px-3 py-1.5 rounded-lg bg-primary/10 border border-primary/20 text-xs text-primary font-medium flex items-center gap-2">
                                    <Calendar className="w-3.5 h-3.5" />
                                    Weekly Report Available
                                </div>
                            )}
                        </div>

                        {stats.analytics?.weeklyReport && (
                            <div className="mb-6 p-5 rounded-xl bg-gradient-to-br from-primary/20 via-primary/5 to-transparent border border-primary/30 shadow-lg shadow-primary/5">
                                <div className="flex items-center gap-2 text-primary font-bold text-xs mb-2 uppercase tracking-widest">
                                    <Award className="w-4 h-4" />
                                    Latest Summary
                                </div>
                                <p className="text-slate-200 text-lg leading-relaxed italic">
                                    "{stats.analytics.weeklyReport}"
                                </p>
                            </div>
                        )}

                        {stats.insights?.length > 0 ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {stats.insights.map((insight, idx) => (
                                    <div key={idx} className="bg-slate-800/50 border border-slate-700/50 p-4 rounded-xl flex items-start gap-4 hover:border-primary/30 transition group">
                                        <div className="mt-1 p-2 bg-slate-900 rounded-lg group-hover:bg-primary/20 transition">
                                            <Code className="w-4 h-4 text-primary" />
                                        </div>
                                        <p className="text-slate-300 text-sm">{insight}</p>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-10 text-slate-500">Connect GitHub or LeetCode to see insights.</div>
                        )}

                        {(stats.leetcodeStats?.easySolved || stats.leetcodeStats?.mediumSolved || stats.leetcodeStats?.hardSolved) && (
                            <div className="mt-8 border-t border-slate-800 pt-8">
                                <h4 className="text-xs font-bold text-slate-500 mb-4 uppercase tracking-widest">LeetCode Difficulty Breakdown</h4>
                                <div className="flex gap-4">
                                    <div className="flex-1 bg-green-500/10 border border-green-500/20 p-4 rounded-xl text-center">
                                        <div className="text-green-500 text-2xl font-bold">{stats.leetcodeStats.easySolved}</div>
                                        <div className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">Easy</div>
                                    </div>
                                    <div className="flex-1 bg-yellow-500/10 border border-yellow-500/20 p-4 rounded-xl text-center">
                                        <div className="text-yellow-500 text-2xl font-bold">{stats.leetcodeStats.mediumSolved}</div>
                                        <div className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">Medium</div>
                                    </div>
                                    <div className="flex-1 bg-red-500/10 border border-red-500/20 p-4 rounded-xl text-center">
                                        <div className="text-red-500 text-2xl font-bold">{stats.leetcodeStats.hardSolved}</div>
                                        <div className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">Hard</div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="bg-card border border-slate-800 rounded-2xl p-6">
                        <h3 className="text-xl font-bold mb-6 text-white flex items-center gap-2">
                            <Code className="w-5 h-5 text-secondary" />
                            Languages
                        </h3>
                        {pieData.length > 0 ? (
                            <>
                                <div className="h-64">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <PieChart>
                                            <Pie
                                                data={pieData}
                                                cx="50%"
                                                cy="50%"
                                                innerRadius={60}
                                                outerRadius={80}
                                                paddingAngle={5}
                                                dataKey="value"
                                                stroke="none"
                                            >
                                                {pieData.map((entry, index) => (
                                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                                ))}
                                            </Pie>
                                            <Tooltip
                                                contentStyle={{ backgroundColor: '#0f172a', border: 'none', borderRadius: '12px', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.5)' }}
                                                itemStyle={{ color: '#f1f5f9' }}
                                            />
                                        </PieChart>
                                    </ResponsiveContainer>
                                </div>
                                <div className="space-y-3 mt-6">
                                    {pieData.slice(0, 5).map((entry, idx) => (
                                        <div key={entry.name} className="flex items-center justify-between group">
                                            <div className="flex items-center gap-2">
                                                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS[idx % COLORS.length] }}></span>
                                                <span className="text-sm text-slate-400 group-hover:text-white transition">{entry.name}</span>
                                            </div>
                                            <span className="text-xs font-mono text-slate-600 font-bold">{entry.value} repos</span>
                                        </div>
                                    ))}
                                </div>
                            </>
                        ) : (
                            <div className="text-center py-16 text-slate-500 text-sm italic">No language data found.</div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
