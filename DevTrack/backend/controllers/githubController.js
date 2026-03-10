import { fetchGithubUser, fetchGithubRepos, fetchGithubCommits } from '../services/githubService.js';
import Repository from '../models/Repository.js';

export const getGithubStats = async (req, res) => {
    try {
        const { username } = req.params;

        // Fetch user and repos
        const [user, repos] = await Promise.all([
            fetchGithubUser(username),
            fetchGithubRepos(username)
        ]);

        // Aggregate languages, stars, forks
        let totalStars = 0;
        let totalForks = 0;
        const languages = {};

        // Detailed commit fetch (for MVP we'll estimate or limit to save API calls)
        // To avoid hitting rate limits instantly with 100+ repos, we just use repo stats

        repos.forEach(repo => {
            totalStars += repo.stargazers_count;
            totalForks += repo.forks_count;
            if (repo.language) {
                languages[repo.language] = (languages[repo.language] || 0) + 1;
            }
        });

        res.status(200).json({
            profile: {
                followers: user.followers,
                public_repos: user.public_repos,
                avatar_url: user.avatar_url,
                html_url: user.html_url
            },
            stats: {
                totalStars,
                totalForks,
                languages
            },
            repos: repos.map(r => ({
                id: r.id,
                name: r.name,
                stars: r.stargazers_count,
                language: r.language
            }))
        });

    } catch (error) {
        res.status(500).json({ message: 'Error fetching GitHub stats', error: error.message });
    }
};
