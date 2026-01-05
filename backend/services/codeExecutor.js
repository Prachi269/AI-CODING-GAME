const axios = require("axios");

const JUDGE0_URL = "https://judge0-ce.p.rapidapi.com/submissions";
const HEADERS = {
  "Content-Type": "application/json",
  "X-RapidAPI-Key": process.env.JUDGE0_API_KEY,
  "X-RapidAPI-Host": "judge0-ce.p.rapidapi.com"
};

const languageMap = {
  javascript: 63,
  python: 71,
  cpp: 54,
  c: 50,
  java: 62
};

exports.executeCode = async ({ code, language, testCases, type }) => {

  /* ===============================
     1️⃣ HTML / CSS PROJECTS
  =============================== */
  if (language === "html" || language === "css") {
    return {
      output: "HTML/CSS project saved",
      passed: true
    };
  }

  /* ===============================
     2️⃣ SQL PRACTICE
  =============================== */
  if (language === "sql") {
    // No execution here, just validation
    if (!code.toLowerCase().includes("select")) {
      return {
        output: "Invalid SQL query",
        passed: false
      };
    }

    return {
      output: "SQL query validated",
      passed: true
    };
  }

  /* ===============================
     3️⃣ DSA / CODING PROBLEMS
  =============================== */
  let allPassed = true;
  let outputs = [];

  for (let tc of testCases) {
    const sourceCode = `
${code}

${tc.input}
`;

    const response = await axios.post(
      `${JUDGE0_URL}?base64_encoded=false&wait=true`,
      {
        source_code: sourceCode,
        language_id: languageMap[language]
      },
      { headers: HEADERS }
    );

    const userOutput = response.data.stdout?.trim();
    const expectedOutput = tc.output.trim();

    const passed = userOutput === expectedOutput;
    if (!passed) allPassed = false;

    outputs.push({
      input: tc.input,
      expected: expectedOutput,
      got: userOutput,
      passed
    });
  }

  return {
    output: outputs,
    passed: allPassed
  };
};
