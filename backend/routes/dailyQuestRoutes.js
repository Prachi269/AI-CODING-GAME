const router = require("express").Router();
const { getDailyQuest } = require("../controllers/dailyQuestController");

router.get("/", getDailyQuest);

module.exports = router;
