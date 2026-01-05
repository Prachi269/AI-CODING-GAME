const axios = require("axios");

exports.explainCode = async (problem, code, error) => {
  const response = await axios.post(
    "https://api.openai.com/v1/chat/completions",
    {
      model: "gpt-4",
      messages: [
        {
          role: "user",
          content: `Explain this coding mistake simply:\nProblem: ${problem}\nCode: ${code}\nError: ${error}`
        }
      ]
    },
    {
      headers: {
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`
      }
    }
  );

  return response.data.choices[0].message.content;
};
