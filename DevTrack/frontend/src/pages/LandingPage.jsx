import { Link } from 'react-router-dom';
import { Activity, Github, Terminal, ArrowRight } from 'lucide-react';

export default function LandingPage() {
    return (
        <div className="relative min-h-screen overflow-hidden">
            {/* Background decoration */}
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/20 blur-[100px] rounded-full"></div>
            <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-secondary/20 blur-[100px] rounded-full"></div>

            <nav className="relative z-10 flex justify-between items-center px-8 py-6 max-w-7xl mx-auto">
                <div className="flex items-center gap-2">
                    <Activity className="text-primary w-8 h-8" />
                    <span className="text-xl font-bold tracking-tight">DevTrack</span>
                </div>
                <div className="flex items-center gap-4">
                    <Link to="/login" className="text-slate-300 hover:text-white transition">Login</Link>
                    <Link to="/register" className="bg-primary hover:bg-indigo-600 text-white px-5 py-2.5 rounded-full font-medium transition shadow-lg shadow-primary/25">Get Started</Link>
                </div>
            </nav>

            <main className="relative z-10 flex flex-col items-center justify-center pt-32 pb-20 px-4 text-center">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800/50 border border-slate-700/50 text-sm mb-8 text-primary font-medium">
                    <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                    </span>
                    Next-Gen Productivity Intelligence
                </div>

                <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-8 max-w-4xl bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
                    Visualize Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Engineering</span> Impact
                </h1>

                <p className="text-xl text-slate-400 max-w-2xl mb-12">
                    Connect your GitHub and LeetCode profiles to instantly generate powerful insights, track your coding streaks, and get your developer productivity score.
                </p>

                <div className="flex flex-wrap items-center justify-center gap-4">
                    <Link to="/register" className="group flex items-center gap-2 bg-white text-darker px-8 py-4 rounded-full font-semibold hover:bg-slate-100 transition shadow-xl">
                        Start Tracking Free
                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </Link>
                    <a href="#features" className="flex items-center gap-2 bg-slate-800/80 text-white px-8 py-4 rounded-full font-semibold hover:bg-slate-700 transition border border-slate-700/50">
                        View Features
                    </a>
                </div>

                <div className="mt-24 w-full max-w-5xl rounded-2xl border border-slate-800 bg-card/50 backdrop-blur-sm p-4 shadow-2xl overflow-hidden relative">
                    <div className="absolute inset-0 bg-gradient-to-t from-darker to-transparent z-10 rounded-2xl"></div>
                    <div className="grid grid-cols-3 gap-4 opacity-50 relative z-0">
                        <div className="h-32 bg-slate-800/50 rounded-xl"></div>
                        <div className="h-32 bg-slate-800/50 rounded-xl"></div>
                        <div className="h-32 bg-slate-800/50 rounded-xl"></div>
                        <div className="col-span-2 h-48 bg-slate-800/50 rounded-xl"></div>
                        <div className="h-48 bg-slate-800/50 rounded-xl"></div>
                    </div>
                </div>
            </main>
        </div>
    );
}
