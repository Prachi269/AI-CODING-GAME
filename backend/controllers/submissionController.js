const Submission = require("../models/Submission");
const Problem = require("../models/Problem");
const { executeCode } = require("../services/codeExecutor");

exports.submitCode = async (req, res) => {
  try {
    const { problemId, code, language, timeTaken } = req.body;

    // 1️⃣ Fetch problem
    const problem = await Problem.findById(problemId);
    if (!problem) {
      return res.status(404).json({ message: "Problem not found" });
    }

    // 2️⃣ Execute code (DSA / SQL / HTML)
    const result = await executeCode({
      code,
      language,
      testCases: problem.testCases || [],
      type: problem.type // dsa | sql | html | css
    });

    // 3️⃣ Save submission
    const submission = await Submission.create({
      userId: req.user._id,
      problemId,
      code,
      language,
      result: result.passed ? "Accepted" : "Failed",
      timeTaken,
      output: result.output
    });

    // 4️⃣ Send response
    res.json({
      success: true,
      verdict: submission.result,
      output: result.output
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Submission failed" });
  }
};
