const DailyQuest = require("../models/DailyQuest");

exports.getDailyQuest = async (req, res) => {
  const today = new Date().toISOString().slice(0,10);
  const quest = await DailyQuest.findOne({ date: today });
  res.json(quest);
};
