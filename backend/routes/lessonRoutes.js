const router = require("express").Router();
const protect = require("../middlewares/authMiddleware");
const {
  createLesson,
  getLessons
} = require("../controllers/lessonController");

router.post("/", protect, createLesson);
router.get("/", getLessons);

module.exports = router;
