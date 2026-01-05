const mongoose = require("mongoose");

const problemSchema = new mongoose.Schema({
  title: String,

  description: String, // project description / task

  category: {
    type: String,
    enum: ["Web", "DSA", "SQL", "Math", "Logic"]
  },

  subCategory: String, 
  // e.g. "HTML & CSS", "C++ Arrays", "SQL SELECT"

  difficulty: {
    type: String,
    enum: ["Beginner", "Intermediate", "Advanced", "Pro"]
  },

  projectType: {
    type: String,
    enum: ["Practice", "Challenge", "Daily", "Game"],
    default: "Practice"
  },

  languagesSupported: [String],
  // ["html", "css"] | ["cpp"] | ["java"] | ["sql"]

  estimatedTime: Number, // minutes (used in UI)

  guidanceLevel: {
    type: String,
    enum: ["High", "Medium", "Low"]
  },

  starterCode: Object, 
  // { cpp: "", java: "", sql: "" }

  testCases: Array, 
  // only for DSA / SQL

}, { timestamps: true });

module.exports = mongoose.model("Problem", problemSchema);
