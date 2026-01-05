const express = require("express");
require("dotenv").config();
const connectDB = require("./config/db");
const cors = require("cors");
connectDB();
const app = express();
app.use(cors({
  origin: "http://localhost:5173", // frontend URL
  credentials: true
}));

app.use(express.json());


app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/problems", require("./routes/problemRoutes"));
app.use("/api/lessons", require("./routes/lessonRoutes"));
app.use("/api/submit", require("./routes/submissionRoutes"));
app.use("/api/daily-quest", require("./routes/dailyQuestRoutes"));
app.use("/api/ai", require("./routes/aiTutorRoutes"));
app.use("/api/leaderboard", require("./routes/leaderboardRoutes"));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
