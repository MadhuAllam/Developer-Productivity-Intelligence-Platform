import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import { Activity } from 'lucide-react';

export default function RegisterPage() {
    const [formData, setFormData] = useState({
        name: '', email: '', password: '', githubUsername: '', leetcodeUsername: ''
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            const { data } = await axios.post('http://localhost:5000/api/auth/register', formData);
            login(data.user, data.token);
            navigate('/dashboard');
        } catch (err) {
            setError(err.response?.data?.message || 'Registration failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
            <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-secondary/10 blur-[120px] rounded-full pointer-events-none"></div>

            <div className="w-full max-w-md bg-card/80 backdrop-blur-xl p-8 rounded-3xl border border-slate-700/50 shadow-2xl relative z-10 my-8">
                <div className="flex justify-center mb-6">
                    <Activity className="text-secondary w-12 h-12" />
                </div>
                <h2 className="text-3xl font-bold text-center mb-2">Create Account</h2>
                <p className="text-slate-400 text-center mb-6">Start tracking your developer productivity</p>

                {error && <div className="bg-red-500/10 border border-red-500/50 text-red-500 px-4 py-3 rounded-xl mb-6 text-sm">{error}</div>}

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-slate-300 mb-2">Full Name</label>
                        <input
                            name="name"
                            required
                            className="w-full bg-slate-900/50 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-secondary focus:border-transparent transition"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="John Doe"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-300 mb-2">Email Address</label>
                        <input
                            name="email"
                            type="email"
                            required
                            className="w-full bg-slate-900/50 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-secondary focus:border-transparent transition"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="you@example.com"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-300 mb-2">Password</label>
                        <input
                            name="password"
                            type="password"
                            required
                            className="w-full bg-slate-900/50 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-secondary focus:border-transparent transition"
                            value={formData.password}
                            onChange={handleChange}
                            placeholder="••••••••"
                        />
                    </div>
                    <div className="pt-2 border-t border-slate-700/50">
                        <label className="block text-sm font-medium text-slate-300 mb-2">GitHub Username (Optional)</label>
                        <input
                            name="githubUsername"
                            className="w-full bg-slate-900/50 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-secondary focus:border-transparent transition"
                            value={formData.githubUsername}
                            onChange={handleChange}
                            placeholder="octocat"
                        />
                    </div>
                    <div className="pb-2">
                        <label className="block text-sm font-medium text-slate-300 mb-2">LeetCode Username (Optional)</label>
                        <input
                            name="leetcodeUsername"
                            className="w-full bg-slate-900/50 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-secondary focus:border-transparent transition"
                            value={formData.leetcodeUsername}
                            onChange={handleChange}
                            placeholder="coder123"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-secondary hover:bg-emerald-600 text-white font-medium py-3 rounded-xl transition shadow-lg shadow-secondary/25 disabled:opacity-70 flex justify-center mt-2"
                    >
                        {loading ? <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></div> : "Register"}
                    </button>
                </form>

                <p className="text-center mt-6 text-sm text-slate-400">
                    Already have an account? <Link to="/login" className="text-secondary hover:text-emerald-400 font-medium">Log in</Link>
                </p>
            </div>
        </div>
    );
}
