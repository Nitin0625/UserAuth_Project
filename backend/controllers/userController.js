const SubUser = require('../models/SubUser');


exports.getUsers = async (req, res) => {
    try {
        const users = await SubUser.find({ createdBy: req.userId });
        res.json(users);
    } catch (err) {
        console.error('Error fetching users:', err.message);
        res.status(500).json({ message: 'Server error' });
    }
};


exports.createUser = async (req, res) => {
    try {
        const { name, email, phone, address, age } = req.body;
        if (!name || !email) {
            return res.status(400).json({ message: 'Missing required fields' });
        }

        const exists = await SubUser.findOne({ email, createdBy: req.userId });
        if (exists) {
            return res.status(400).json({ message: 'Email already in use' });
        }

        const user = new SubUser({ name, email, phone, address, age, createdBy: req.userId });
        await user.save();
        res.json(user);
    } catch (err) {
        console.error('Error creating sub-user:', err.message);
        res.status(500).json({ message: 'Server error' });
    }
};

exports.updateUser = async (req, res) => {
    try {
        const { name, email, phone, address, age } = req.body;

        const exists = await SubUser.findOne({ email, _id: { $ne: req.params.id }, createdBy: req.userId });
        if (exists) {
            return res.status(400).json({ message: 'Email already in use' });
        }

        const user = await SubUser.findOneAndUpdate(
            { _id: req.params.id, createdBy: req.userId },
            { name, email, phone, address, age },
            { new: true }
        );

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        res.json(user);
    } catch (err) {
        console.error('Error updating sub-user:', err.message);
        res.status(500).json({ message: 'Server error' });
    }
};


exports.deleteUser = async (req, res) => {
    try {
        const user = await SubUser.findOneAndDelete({ _id: req.params.id, createdBy: req.userId });
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        res.json({ message: 'User deleted' });
    } catch (err) {
        console.error('Error deleting sub-user:', err.message);
        res.status(500).json({ message: 'Server error' });
    }
};
