import OpenAI from "openai";
import dotenv from "dotenv";

dotenv.config();

const client = new OpenAI({
  apiKey: process.env.GROQ_API_KEY,
  baseURL: "https://api.groq.com/openai/v1",
});

export const streamAI = async (message) => {
  return await client.chat.completions.create({
    model: "llama-3.3-70b-versatile",
    stream: true,

    messages: [
      {
        role: "system",
        content: `
You are DSA Mentor AI.

Always:
- Explain step by step
- Give C++ code
- Mention Time Complexity
- Mention Space Complexity
- Mention Interview Tips
`,
      },
      {
        role: "user",
        content: message,
      },
    ],
  });
};