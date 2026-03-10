import Team from '../models/Team.js';
import User from '../models/User.js';
import Analytics from '../models/Analytics.js';

export const createTeam = async (req, res) => {
    try {
        const { name, memberEmails } = req.body;

        // Find users by email
        const members = await User.find({ email: { $in: memberEmails } });
        const memberIds = members.map(m => m._id);

        // Add creator to member list if not there
        if (!memberIds.includes(req.user.id)) {
            memberIds.push(req.user.id);
        }

        const team = new Team({
            name,
            owner: req.user.id,
            members: memberIds
        });
        await team.save();

        const populatedTeam = await Team.findById(team._id).populate('members', 'name email githubUsername leetcodeUsername');
        res.status(201).json(populatedTeam);
    } catch (error) {
        res.status(500).json({ message: 'Error creating team', error: error.message });
    }
};

export const getTeamDashboard = async (req, res) => {
    try {
        const team = await Team.findById(req.params.teamId).populate('members', 'name email githubUsername leetcodeUsername');
        if (!team) return res.status(404).json({ message: 'Team not found' });

        // Fetch analytics for all members to build a leaderboard
        const memberIds = team.members.map(m => m._id);
        const analytics = await Analytics.find({ userId: { $in: memberIds } });

        res.status(200).json({
            team,
            analytics
        });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};
