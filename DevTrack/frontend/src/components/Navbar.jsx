import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Activity, LogOut } from 'lucide-react';

export default function Navbar() {
    const { user, logout } = useAuth();

    if (!user) return null;

    return (
        <nav className="border-b border-slate-800 bg-card/50 backdrop-blur-md sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    <div className="flex items-center gap-2">
                        <Activity className="text-primary w-6 h-6" />
                        <Link to="/dashboard" className="text-lg font-bold hover:text-primary transition">DevTrack</Link>
                    </div>
                    <div className="flex items-center gap-6">
                        <div className="hidden md:flex items-center gap-6 mr-4 border-r border-slate-700/50 pr-6">
                            <Link to="/dashboard" className="text-sm font-medium text-slate-400 hover:text-white transition">Dashboard</Link>
                            <Link to="/analytics" className="text-sm font-medium text-slate-400 hover:text-white transition">Analytics</Link>
                            <Link to="/team" className="text-sm font-medium text-slate-400 hover:text-white transition">Team</Link>
                            <Link to="/profile" className="text-sm font-medium text-slate-400 hover:text-white transition">Profile</Link>
                        </div>
                        <div className="flex items-center gap-3">
                            <span className="text-slate-300 text-sm hidden sm:block font-medium">{user.name}</span>
                            <button
                                onClick={logout}
                                className="p-2 text-slate-400 hover:text-red-400 hover:bg-slate-800 rounded-lg transition"
                                title="Logout"
                            >
                                <LogOut className="w-5 h-5" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </nav>
    );
}
