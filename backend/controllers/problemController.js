const Problem = require("../models/Problem");

exports.createProblem = async (req, res) => {
  const problem = await Problem.create(req.body);
  res.json(problem);
};

exports.getProblems = async (req, res) => {
  const filter = {};

  if (req.query.category) filter.category = req.query.category;
  if (req.query.difficulty) filter.difficulty = req.query.difficulty;
  if (req.query.projectType) filter.projectType = req.query.projectType;
  if (req.query.language)
    filter.languagesSupported = req.query.language;

  const problems = await Problem.find(filter);
  res.json(problems);
};


exports.getProblem = async (req, res) => {
  const problem = await Problem.findById(req.params.id);
  res.json(problem);
};
