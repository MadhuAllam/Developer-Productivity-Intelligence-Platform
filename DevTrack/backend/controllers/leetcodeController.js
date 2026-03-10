import { fetchLeetcodeStats } from '../services/leetcodeService.js';

export const getLeetcodeStats = async (req, res) => {
    try {
        const { username } = req.params;

        const stats = await fetchLeetcodeStats(username);

        res.status(200).json({
            totalSolved: stats.totalSolved,
            easySolved: stats.easySolved,
            mediumSolved: stats.mediumSolved,
            hardSolved: stats.hardSolved,
            ranking: stats.ranking,
            contributionPoints: stats.contributionPoints
        });

    } catch (error) {
        res.status(500).json({ message: 'Error fetching LeetCode stats', error: error.message });
    }
};
