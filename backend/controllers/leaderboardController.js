const User = require("../models/User");

exports.getLeaderboard = async (req, res) => {
  const leaderboard = await User.find().sort({ xp: -1 }).limit(10);
  res.json(leaderboard);
};
