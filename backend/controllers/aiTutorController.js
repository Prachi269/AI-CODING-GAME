const { explainCode } = require("../services/aiService");

exports.getHint = async (req, res) => {
  const { problem, code, error } = req.body;
  const hint = await explainCode(problem, code, error);
  res.json({ hint });
};
