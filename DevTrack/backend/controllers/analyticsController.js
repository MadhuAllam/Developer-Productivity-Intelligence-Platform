import Analytics from '../models/Analytics.js';
import User from '../models/User.js';
import { fetchGithubUser, fetchGithubRepos } from '../services/githubService.js';
import { fetchLeetcodeStats } from '../services/leetcodeService.js';
import { calculateProductivityScore } from '../services/productivityEngine.js';

export const getAnalytics = async (req, res) => {
    try {
        const { userId } = req.params;
        const user = await User.findById(userId);
        if (!user) return res.status(404).json({ message: 'User not found' });

        let githubStats = null;
        let leetcodeStats = null;

        if (user.githubUsername) {
            try {
                const [ghUser, ghRepos] = await Promise.all([
                    fetchGithubUser(user.githubUsername),
                    fetchGithubRepos(user.githubUsername)
                ]);
                let totalStars = 0;
                const languages = {};
                ghRepos.forEach(repo => {
                    totalStars += repo.stargazers_count;
                    if (repo.language) {
                        languages[repo.language] = (languages[repo.language] || 0) + 1;
                    }
                });
                githubStats = { profile: ghUser, stats: { totalStars, languages } };
            } catch (err) {
                console.error('GitHub fetch failed:', err.message);
            }
        }

        if (user.leetcodeUsername) {
            try {
                leetcodeStats = await fetchLeetcodeStats(user.leetcodeUsername);
            } catch (err) {
                console.error('LeetCode fetch failed:', err.message);
            }
        }

        const { score, insights, streak, weeklyReport } = calculateProductivityScore(githubStats, leetcodeStats);

        // Save to DB
        let analytics = await Analytics.findOne({ userId });
        if (!analytics) {
            analytics = new Analytics({ userId });
        }

        analytics.productivityScore = score;
        analytics.codingStreak = streak;
        analytics.weeklyReport = weeklyReport;
        analytics.updatedAt = Date.now();
        await analytics.save();

        res.status(200).json({
            score,
            insights,
            githubStats,
            leetcodeStats,
            analytics
        });

    } catch (error) {
        res.status(500).json({ message: 'Error generating analytics', error: error.message });
    }
};
