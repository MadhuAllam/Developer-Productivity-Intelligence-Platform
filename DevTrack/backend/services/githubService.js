import axios from 'axios';

const GITHUB_API_URL = 'https://api.github.com';

const getHeaders = () => {
    const headers = {};
    if (process.env.GITHUB_TOKEN) {
        headers.Authorization = `token ${process.env.GITHUB_TOKEN}`;
    }
    return headers;
};

export const fetchGithubUser = async (username) => {
    try {
        const response = await axios.get(`${GITHUB_API_URL}/users/${username}`, { headers: getHeaders() });
        return response.data;
    } catch (error) {
        throw new Error('Error fetching GitHub user');
    }
};

export const fetchGithubRepos = async (username) => {
    try {
        const response = await axios.get(`${GITHUB_API_URL}/users/${username}/repos?per_page=100`, { headers: getHeaders() });
        return response.data;
    } catch (error) {
        throw new Error('Error fetching GitHub repositories');
    }
};

export const fetchGithubCommits = async (username, repo) => {
    try {
        const response = await axios.get(`${GITHUB_API_URL}/repos/${username}/${repo}/commits`, { headers: getHeaders() });
        return response.data;
    } catch (error) {
        // Some repositories might be empty
        return [];
    }
};
