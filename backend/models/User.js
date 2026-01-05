const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  username: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  xp: { type: Number, default: 0 },
  level: { type: Number, default: 1 },
  streak: { type: Number, default: 0 },
  completedProblems: [{ type: mongoose.Schema.Types.ObjectId, ref: "Problem" }],
  coins: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now },
  completedProblems: [{
  problemId: mongoose.Schema.Types.ObjectId,
  completedAt: Date,
  languageUsed: String
}],

inProgressProblems: [{
  problemId: mongoose.Schema.Types.ObjectId,
  lastCode: String,
  language: String
}],

});

module.exports = mongoose.model("User", userSchema);
