import axios from 'axios';

// Using a well-known community LeetCode stats API
const LEETCODE_API_URL = 'https://leetcode-stats-api.herokuapp.com';

export const fetchLeetcodeStats = async (username) => {
    try {
        const response = await axios.get(`${LEETCODE_API_URL}/${username}`);
        if (response.data.status !== 'success') {
            throw new Error(response.data.message || 'LeetCode API error');
        }
        return response.data;
    } catch (error) {
        throw new Error('Error fetching LeetCode stats');
    }
};
