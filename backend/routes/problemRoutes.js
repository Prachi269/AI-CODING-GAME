const router = require("express").Router();
const controller = require("../controllers/problemController");
const protect = require("../middlewares/authMiddleware");

router.post("/", protect, controller.createProblem);
router.get("/", controller.getProblems);
router.get("/:id", controller.getProblem);

module.exports = router;
