const mongoose = require("mongoose");

const lessonSchema = new mongoose.Schema({
  title: String,
  category: { type: String, enum: ["DSA","Math","SQL","Web","Logic"] },
  content: String,
  examples: Array,
  difficulty: { type: String, enum: ["Beginner","Intermediate","Advanced","Pro"] },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Lesson", lessonSchema);
