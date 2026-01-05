const router = require("express").Router();
const protect = require("../middlewares/authMiddleware");
const { submitCode } = require("../controllers/submissionController");

router.post("/", protect, submitCode);

module.exports = router;
