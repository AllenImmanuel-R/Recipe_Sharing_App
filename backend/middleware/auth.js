const User = require('../models/User');

const protect = async (req, res, next) => {
  try {
    const userId = req.headers.authorization;
    
    if (!userId) {
      return res.status(401).json({ message: 'Not authorized, no user ID' });
    }

    // Get user from ID
    const user = await User.findById(userId).select('-password');
    if (!user) {
      return res.status(401).json({ message: 'Not authorized, user not found' });
    }

    req.user = user;
    next();
  } catch (error) {
    console.error(error);
    res.status(401).json({ message: 'Not authorized' });
  }
};

module.exports = { protect }; 