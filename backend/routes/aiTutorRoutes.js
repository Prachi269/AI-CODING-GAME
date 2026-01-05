const router = require("express").Router();
const protect = require("../middlewares/authMiddleware");
const { getHint } = require("../controllers/aiTutorController");

router.post("/hint", protect, getHint);

module.exports = router;
