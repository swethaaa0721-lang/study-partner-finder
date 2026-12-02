
const User = require('../models/User');

// Register new user
const registerUser = async (req, res) => {
    try {
        const { name, email, password, subject, skills } = req.body;

        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(400).json({
                message: 'User already exists'
            });
        }

        const user = await User.create({
            name,
            email,
            password,
            subject,
            skills
        });

        res.status(201).json({
            message: 'User registered successfully',
            user
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Get all users
const getUsers = async (req, res) => {
    try {
        const users = await User.find().select('-password');

        res.status(200).json(users);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

module.exports = { registerUser, getUsers };
