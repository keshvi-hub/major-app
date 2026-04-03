const u_service = require('../services/userService');
const User = require('../models/userModel');

const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({ message: "Email and password are required" });
        }
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        if (password != user.password) {
            return res.status(401).json({ message: "Invalid password" });
        }
        res.status(200).json({
            message: "Login successful",
            user: { id: user._id, username: user.username, email: user.email, mobileno: user.mobileno }
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const registerUser = async (req, res) => {
    try {
        const newUser = await u_service.add(req.body);
        res.status(200).json({ message: "registered successfully", data: newUser });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
}

const getAllUsers = async (req, res) => {
    try {
        const all = await u_service.get();
        res.status(200).json({ message: "all users", data: all });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
}

module.exports = { registerUser, getAllUsers, loginUser }
