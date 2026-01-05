const mongoose = require("mongoose");

const dailyQuestSchema = new mongoose.Schema({
  date: String,
  problemId: { type: mongoose.Schema.Types.ObjectId, ref: "Problem" },
  rewardXP: Number
});

module.exports = mongoose.model("DailyQuest", dailyQuestSchema);
